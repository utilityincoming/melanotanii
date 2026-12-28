import test from 'node:test';
import assert from 'node:assert/strict';
import { auditEvidence } from '../scripts/evidence.mjs';

const url = 'https://pubmed.ncbi.nlm.nih.gov/123';
const source = { label: 'Paper', url };
const article = { collection: 'articles', path: 'a.md', data: { sources: [source] }, body: url + '/#results' };
const record = { collection: 'records', path: 'r.md', data: { sourceUrl: url, sourceDate: '2024' } };
const scan = options => auditEvidence({
  entries: [article, record], overrides: {}, ledger: [], today: '2026-12-28', ...options,
});

test('shared references collapse, query parameters survive and drafts stay out', () => {
  const result = scan({ entries: [article, record, { ...article, body: url + '?v=2' },
    { ...article, data: { draft: true, sources: [{ url: 'bad' }] } }] });
  assert.equal(result.sources, 2);
  assert.deepEqual(result.undated, [url + '?v=2']);
  assert.deepEqual(result.errors, []);
});

test('canonical collisions within explicit lists and overrides are errors', () => {
  const result = scan({
    entries: [{ ...article, data: { sources: [source, { ...source, url: url + '/#x' }] } }],
    overrides: { [url]: {}, [url + '/']: {} },
  });
  assert.equal(result.errors.length, 2);
  assert.match(result.errors[0], /a.md: duplicate/);
});

test('reject broken metadata while allowing compatible partial dates', () => {
  const ledger = [['[1]', 'Title', url, '2024-03-01', '2024-02-29']];
  assert.deepEqual(scan({ ledger, overrides: { [url]: { date: '2024-02' } } }).warnings, []);
  const result = scan({ ledger, overrides: { [url]: { date: '2023-02-29', pmid: '321' } },
    entries: [{ ...record, data: { sourceUrl: 'file:///tmp' } }] });
  assert.equal(result.errors.length, 3);
  assert.match(result.errors.join(' '), /PMID/);
  assert.match(result.errors.join(' '), /invalid source date/);
});

test('conflicting dates, unused overrides and future ledger checks are advisory', () => {
  const result = scan({ ledger: [['[1]', 'Title', url, '2027-01-01', '2025']],
    overrides: { 'https://example.org': {} } });
  assert.deepEqual(result.errors, []);
  assert.equal(result.warnings.length, 3);
  assert.match(result.warnings[0], /r.md/);
});

test('UTC lookahead includes day 30, stays due through event day and skips drafts', () => {
  const scheduled = { ...record, data: { ...record.data, status: 'scheduled',
    checkFrom: new Date('2027-01-27'), eventDate: '2027-02-01' } };
  const entries = [scheduled, { ...scheduled, data: { ...scheduled.data, draft: true } }];
  for (const [today, expected] of [['2026-12-27', []], ['2026-12-28', ['UPCOMING']],
    ['2027-01-27', ['DUE']], ['2027-02-01', ['DUE']], ['2027-02-02', ['OVERDUE']]]) {
    assert.deepEqual(scan({ entries, today }).reviews.map(r => r.state), expected);
  }
  assert.throws(() => scan({ today: '2027-02-29' }), /YYYY-MM-DD/);
});

test('ledger dates and editorial notes cannot inflate catalog coverage', () => {
  const ledger = [['[1]', 'Title', url, '2024-03-01', '2024-02-29']];
  const entries = [article];
  assert.deepEqual(scan({ entries, ledger }).needsDateReview, [url]);
  const dateNote = 'Only a review date is available.';
  const result = scan({ entries, ledger, overrides: { [url + '/']: { dateNote } } });
  assert.deepEqual(result.undated, [url]);
  assert.deepEqual(result.dateNotes, { [url]: dateNote });
  assert.deepEqual(result.needsDateReview, []);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(scan({ entries, ledger, overrides: { [url]: { date: '2024' } } }).undated, []);
});

test('reject empty date notes and notes on dated sources', () => {
  for (const patch of [{ dateNote: ' ' }, { dateNote: 'Unknown', date: '2024' }]) {
    assert.match(scan({ entries: [article], overrides: { [url]: patch } }).errors[0], /dateNote/);
  }
  assert.match(scan({ overrides: { [url]: { dateNote: 'Unknown' } } }).errors[0], /dateNote/);
});

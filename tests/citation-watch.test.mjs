import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLink, classify, publicIPv4, scan } from '../scripts/citation-http.mjs';
import { auditEvidence } from '../scripts/evidence.mjs';

const url = 'https://example.org/paper';
const redirect = location => ({ status: 301, location });

test('collect canonical citations with provenance, excluding drafts and unused overrides', () => {
  const targets = new Map();
  const article = { collection: 'articles', path: 'a.md', data: { sources: [{ url, label: 'Paper' }] }, body: url + '/#results' };
  auditEvidence({
    today: '2026-12-28', targets,
    entries: [article, { ...article, path: 'draft.md', data: { draft: true } },
      { collection: 'records', path: 'r.md', data: { sourceUrl: url }, body: url + '?v=2' }],
    overrides: { 'https://example.org/unused': {} },
    ledger: [['[1]', 'Ledger', url + '/ledger', '2026-01-01', '2025']],
  });
  assert.deepEqual([...targets.keys()], [url, url + '?v=2', url + '/ledger']);
  assert.deepEqual([...targets.get(url)], ['a.md', 'r.md']);
});

test('separate missing, restricted, temporary and uncertain HTTP results', () => {
  assert.deepEqual([200, 404, 410, 403, 429, 503, 400].map(classify),
    ['reachable', 'missing', 'missing', 'restricted', 'rate-limited', 'temporary', 'review']);
});

test('follow relative redirects without retaining signed queries and preserve terminal failures', async () => {
  for (const [status, state] of [[200, 'redirected'], [410, 'missing']]) {
    const row = await checkLink(url, u => u.href === url ? redirect('/new?token=private') : { status });
    assert.equal(row.state, state);
    assert.deepEqual(row.hops.map(h => h.status), [301, status]);
    assert.ok(!JSON.stringify(row).includes('private'));
  }
});

test('bound redirects and reject invalid or unsafe destinations before transport', async () => {
  for (const location of ['http://example.org', 'https://127.0.0.1', 'https://[::1]', 'https://a:b@example.org', 'https://example.org:9000']) {
    const result = await checkLink(url, () => redirect(location));
    assert.equal(result.state, 'skipped');
    assert.equal(result.hops.length, 1);
  }
  assert.equal((await checkLink(url, () => redirect('#same'))).reason, 'loop');
  assert.equal((await checkLink(url, () => redirect('https://['))).reason, 'invalid location');
  assert.equal((await checkLink(url, u => redirect(u.pathname + 'a'))).hops.length, 6);
  assert.ok(publicIPv4('8.8.8.8'));
  for (const ip of ['127.0.0.1', '10.0.0.1', '169.254.169.254', '192.168.0.1', '::1']) assert.ok(!publicIPv4(ip));
});

test('host backoff and network failures leave unrelated sources checkable', async () => {
  const targets = new Map([url, url + '/next', 'https://example.net/', 'https://example.com/'].map(u => [u, new Set(['a.md'])]));
  let calls = 0;
  const rows = await scan(targets, u => {
    calls++;
    if (u.hostname === 'example.net') throw Object.assign(new Error(), { code: 'ABORT_ERR' });
    return { status: u.href === url ? 429 : 200 };
  }, () => {});
  assert.equal(calls, 3);
  assert.deepEqual(rows.map(r => r.state), ['rate-limited', 'skipped', 'network-error', 'reachable']);
});

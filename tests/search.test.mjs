import { documentRole } from '../src/lib/document-role.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { words, indexText, explainMatch, searchQuery } from '../src/lib/search.ts';
import { connection } from '../src/lib/search-links.ts';

test('search normalizes scientific aliases, receptor notation and accents', () => {
  for (const [a, b] of [
    ['MT-II', 'Melanotan 2'], ['PT‑141', 'bremelanotide'], ['Vyleesi', 'PT141'],
    ['Scenesse', 'afamelanotide'], ['MC-1R', 'melanocortin 1 receptor'],
    ['Hrubý', 'Hruby'], ['Food and Drug Administration', 'FDA'], ['PMID: 6777774', '6777774'],
  ]) assert.deepEqual(words(a), words(b));
  assert.equal(indexText('<!-- draft --> [Paper](https://example.com) <svg>figure</svg>'), 'paper');
});

test('require every term, prefer titles and preserve compound and PMID boundaries', () => {
  const rank = (q, title, body = '', sources = '') =>
    explainMatch(searchQuery(q), new Set(words(title)), new Set(words(body)), new Set(words(sources)), new Set())?.rank ?? -1;
  assert.equal(rank('Melanotan I', 'Melanotan II'), -1);
  assert.equal(rank('MC1R', 'MC4R'), -1);
  assert.equal(rank('677777', '', '', '6777774'), -1);
  assert.equal(rank('MC1R FDA', 'MC1R'), -1);
  assert.ok(rank('MC1R FDA', 'MC1R', '', 'FDA') > 0);
  assert.ok(rank('FDA', 'FDA') > rank('FDA', '', 'FDA'));
  assert.ok(rank('FDA', '', 'FDA') > rank('FDA', '', '', 'FDA'));
});

test('shared entities refine cross-strand links only with a shared citation', () => {
  const article = (href, strand, text, url) => ({ href, strand, text, sources: [{ url, title: 'Study' }] });
  const row = article('a', 'market', 'mc4r', 'x');
  const others = [row, article('b', 'mission', 'mc4r', 'y'), article('c', 'market', 'mc4r', 'x')];
  assert.equal(connection(row, others), undefined);
  const match = connection(row, [...others, article('d', 'mission', 'mc1r', 'x'), article('e', 'approval', 'mc4r', 'x')]);
  assert.equal(match.other.href, 'e');
  assert.equal(match.entity, 'MC4R');
  assert.equal(match.shared[0].url, 'x');
});

test('match explanations follow the winning field for each normalized term', () => {
  const result = explainMatch(searchQuery('PT-141 Hruby MC1R'), new Set(['bremelanotide']),
    new Set(['bremelanotide', 'hruby']), new Set(['mc1r']), new Set());
  assert.deepEqual(result, { rank: 7, reasons: ['Title · bremelanotide', 'Page text · hruby', 'Citation title · MC1R'], papers: [] });
});

test('explicit PMID queries require a complete citation identifier, including in mixed searches', () => {
  const run = q => explainMatch(searchQuery(q), new Set(['mc1r']), new Set(['677777', '2026']),
    new Set(['2026']), new Set(['6777774']));
  assert.equal(run('PMID 677777'), null);
  assert.equal(run('PMID: 2026'), null);
  assert.ok(run('2026'));
  assert.deepEqual(run('MC1R PMID: 6777774').papers, ['6777774']);
  assert.equal(run('MC4R PMID 6777774'), null);
});

test('a shared PMID counts once across alternate URLs and retains other shared documents', () => {
  const source = (url, pmid = null) => ({ url, title: 'Identical label', pmid });
  const row = { href: 'a', strand: 'mission', text: '', sources: [source('one', '42'), source('document')] };
  const other = { href: 'b', strand: 'market', text: '', sources: [
    source('alternate', '42'), source('one', '42'), source('document'), source('unrelated', '43'),
  ] };
  assert.deepEqual(connection(row, [other]).shared.map(s => s.url), ['one', 'document']);
});

test('document roles do not generalize by hostname or PubMed indexing', () => {
  assert.equal(documentRole('https://www.ema.europa.eu/en/medicines/human/EPAR/scenesse#overview'), 'Primary document');
  assert.equal(documentRole('https://www.clinuvel.com/wp-content/uploads/2019/10/FDA-GRANTS-MARKETING-APPROVAL-FOR-SCENESSE.pdf'), 'Company disclosure');
  assert.equal(documentRole('https://www.bbc.com/news/uk-england-lancashire-22284433'), 'News coverage');
  assert.equal(documentRole('https://www.ema.europa.eu/en/other'), 'Record source');
  assert.equal(documentRole('https://pubmed.ncbi.nlm.nih.gov/6777774/'), 'Record source');
});

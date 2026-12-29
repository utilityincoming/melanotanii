import test from 'node:test';
import assert from 'node:assert/strict';
import { words, indexText, matchRank } from '../src/lib/search.ts';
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
    matchRank(words(q), new Set(words(title)), new Set(words(body)), new Set(words(sources)));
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

import assert from 'node:assert/strict';
import test from 'node:test';
import { articleLinks, pickRelated } from '../src/lib/related-reading.ts';

const article = (id, links = [], cluster = 'history', strand = 'mission', date = 1) =>
  ({ id, strand, cluster, date, links: new Set(links) });
const ids = items => items.map(item => item.id);

test('article connections are distinct local article IDs, including nested slugs', () => {
  const links = articleLinks([
    '[first](/articles/a/)', '<a href="/articles/a/#note">duplicate</a>',
    '[second](https://melanotanii.com/articles/sub/b/?ref=test)',
    '[archive](/articles/)', '[record](/record/other/)', '[offsite](https://other.org/articles/c/)',
    '<!-- [removed](/articles/d/) -->', '`[example](/articles/e/)`',
  ].join('\n'));
  assert.deepEqual([...links], ['a', 'sub/b']);
  assert.equal(articleLinks().size, 0);
});

test('return paths outrank recency and prefer an article not already linked in the body', () => {
  const current = article('a', ['b']);
  const pool = [current, article('b', ['a']), article('c', ['a']), article('d'), article('e', [], 'history', 'mission', 9)];
  const sources = new Map([['a', ['shared']], ['d', ['shared']]]);
  for (const order of [pool, pool.toReversed()]) {
    assert.deepEqual(ids(pickRelated(current, order, sources).sameStrand), ['c', 'b', 'd']);
  }
});

test('use the topic cluster before a recency fallback and break ties by ID', () => {
  const current = article('a');
  const pool = [article('z', [], 'science', 'mission', 5), article('c'), article('b'), current];
  assert.deepEqual(ids(pickRelated(current, pool, new Map()).sameStrand), ['b', 'c', 'z']);
});

test('cross-strand links require a common source, rank by overlap and stop at two', () => {
  const current = article('a', ['unrelated']);
  const pool = ['unrelated', 'z', 'b', 'c'].map(id => article(id, ['a'], 'culture', 'market'));
  const sources = new Map([['a', ['1', '2']], ['z', ['1', '2']], ['b', ['1']], ['c', ['2']]]);
  const result = pickRelated(current, pool, sources);
  assert.deepEqual(ids(result.crossStrand), ['z', 'b']);
  assert.deepEqual(result.sameStrand, []);
  assert.deepEqual(pickRelated(current, pool, new Map()).crossStrand, []);
});

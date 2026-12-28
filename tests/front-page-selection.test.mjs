import assert from 'node:assert/strict';
import test from 'node:test';
import { clusters } from '../src/data/clusters.ts';
import { selectFrontPage } from '../src/lib/front-page.ts';

const article = (id, day, cluster = 'history', draft = false) => ({
  id, data: { cluster, pubDate: new Date(Date.UTC(2026, 0, day)), draft },
});
const ids = items => items.map(a => a.id);

test('same-day ties across the Latest cutoff and strand slots ignore collection order', () => {
  const batch = [...'hgfedcba'].map(id => article(id, 2));
  batch.push(article('newest', 3), article('draft', 4, 'history', true));
  for (const input of [batch, batch.toReversed()]) {
    const page = selectFrontPage(Object.freeze(input));
    assert.deepEqual(ids(page.latest), ['newest', 'a', 'b', 'c']);
    assert.deepEqual(ids(page.articlesForStrand('mission')), ['d', 'e', 'f']);
  }
});

test('prefer leads in cluster order, then fill from the same strand without repeating Latest', () => {
  const history = article(clusters.history.lead, 1);
  const science = article(clusters.science.lead, 2, 'science');
  const batch = [
    ...[9, 8, 7, 6].map(day => article('recent-' + day, day)),
    article('market', 5, 'culture'), article('essay', 4), article('older', 3),
    history, science, article(clusters.culture.lead, 1, 'culture', true),
  ];
  const page = selectFrontPage(batch);
  assert.deepEqual(ids(page.articlesForStrand('mission')), [history.id, science.id, 'essay']);
  assert.deepEqual(ids(page.articlesForStrand('market')), ['market']);
  assert.deepEqual(page.articlesForStrand('approval'), []);

  const promoted = selectFrontPage(batch.map(a => a === history ? article(history.id, 10) : a));
  assert.equal(promoted.latest[0].id, history.id);
  assert.deepEqual(ids(promoted.articlesForStrand('mission')), [science.id, 'recent-6', 'essay']);
});

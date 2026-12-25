import assert from 'node:assert/strict';
import test from 'node:test';
import { articleSourceErrors, unsourcedArticles } from '../src/lib/article-source-check.mjs';

test('a published article needs an external source unless it is allowlisted', () => {
  const published = new Map([['sourced', true], ['older', false], ['new', false]]);
  assert.deepEqual(articleSourceErrors(published, ['older']), [
    '/articles/new/: no external source in the article body or source list',
  ]);
});

test('the allowlist can only shrink', () => {
  const published = new Map([['fixed', true], ['older', false]]);
  assert.deepEqual(articleSourceErrors(published, ['older']), []);
  assert.deepEqual(articleSourceErrors(published, ['older', 'fixed', 'gone']), [
    'unsourcedArticles: fixed now links to an external source; remove it',
    'unsourcedArticles: gone is not a published article; remove it',
  ]);
  assert.deepEqual(articleSourceErrors(published, ['older', 'older']), ['unsourcedArticles: duplicate slug']);
  // The 18 articles left when the check was added. Lower this as they gain sources.
  assert.ok(unsourcedArticles.length <= 18);
});

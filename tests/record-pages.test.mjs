import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { recordArticleResolver } from '../src/lib/record-articles.ts';

test('exact IDs win over path aliases regardless of collection order', () => {
  const articles = ['story', 'articles/story', 'story/index', 'custom'].map(id => ({
    id, data: { cluster: 'culture' },
  }));
  articles[3].filePath = 'src/content/articles/Story/index.md';
  for (const order of [articles, articles.toReversed()]) {
    const resolve = recordArticleResolver(order);
    for (const article of articles) {
      const refs = [article.id, `/articles/${article.id}/`];
      assert.deepEqual(resolve(refs).relatedArticles, [article]);
    }
    assert.deepEqual(resolve(['Story/index.md']).relatedArticles, [articles[3]]);
  }
});

test('ambiguous source aliases and draft-only references are omitted', () => {
  const resolve = recordArticleResolver([
    { id: 'one', filePath: 'src/content/articles/Old Name.md', data: { cluster: 'culture' } },
    { id: 'two', filePath: 'src/content/articles/old-name/index.md', data: { cluster: 'culture' } },
    { id: 'held', data: { draft: true, cluster: 'culture' } },
  ]);
  assert.deepEqual(resolve(['old-name', 'held']), { cardStrand: 'mission', relatedArticles: [] });
  assert.equal(resolve(['src\\content\\articles\\Old Name.md']).relatedArticles[0].id, 'one');
});

test('card strand skips unpublished refs and yields to a declared strand', () => {
  const resolve = recordArticleResolver([
    { id: 'held', data: { draft: true, cluster: 'history' } },
    { id: 'live', data: { cluster: 'next-agonist' } },
  ]);
  assert.equal(resolve(['held', 'live']).cardStrand, 'approval');
  assert.equal(resolve(['held']).cardStrand, 'mission');
  assert.equal(resolve(['held'], 'approval').cardStrand, 'approval');
  assert.equal(resolve(['live'], 'market').cardStrand, 'market');
});

// Build a disposable site so fixtures never enter the publication or its dist.
test('record references, nested cards and article metadata', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'record-pages-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const item of ['src', 'public', 'scripts', 'astro.config.mjs', 'package.json', 'vercel.json']) {
    cpSync(item, join(cwd, item), { recursive: true });
  }
  // Astro expects imported .astro components to resolve inside the project.
  cpSync('node_modules', join(cwd, 'node_modules'), {
    recursive: true, verbatimSymlinks: true,
    filter: file => !/^node_modules\/\.(astro|vite)/.test(file),
  });
  const read = file => readFileSync(join(cwd, 'dist', file), 'utf8');
  const write = (file, body) => writeFileSync(join(cwd, 'src/content', file), body);
  function run(script, expected = 0) {
    const result = spawnSync('npm', ['run', script], { cwd, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
    const log = result.stdout + result.stderr;
    assert.equal(result.status, expected, log.slice(-2000));
    return log;
  }

  mkdirSync(join(cwd, 'src/content/articles/fixture'));
  const description = 'This temporary article verifies record links, title limits and metadata in an isolated static site build.';
  const article = (length) => `---
title: "Fixture article"
slug: fixture/canonical
serpTitle: "${'A'.repeat(length)}"
description: "${description}"
answer: "A short answer with a literal </script> tag."
pubDate: 2026-01-01
cluster: culture
sources:
  - label: "Fixture source"
    url: "https://example.org/source"
---
[Draft reference](/record/fixture-draft/) [Mixed reference](/record/fixture-mixed/) and [live reference](/record/fixture-live/).
`;
  write('articles/fixture/private.md', `---
title: "Unpublished fixture"
description: "${description}"
pubDate: 2026-01-01
cluster: culture
draft: true
---
`);
  for (const [key, refs] of [
    ['draft', ['fixture/private', 'missing']],
    ['mixed', ['fixture/private', '/articles/fixture/canonical/']],
    ['live', ['fixture/original', '/articles/fixture/canonical/', 'fixture/private']],
  ]) {
    write(`records/fixture-${key}.md`, `---
title: "Fixture record ${key}"
when: "January 1, 2026"
eventDate: ${key === 'mixed' ? '2099-01-01' : '2026-01-01'}
filedDate: 2026-01-01
authority: "Temporary test authority"
jurisdiction: us
sourceUrl: "https://example.org/"
sourceLabel: "Fixture for checking record references and generated article metadata"
related: ${JSON.stringify(refs)}
---
`);
  }

  write('articles/fixture/original.md', article(53));
  assert.match(run('titles:check', 1), /src\/content\/articles\/fixture\/original\.md: serpTitle 53 chars \(>52\)/);
  assert.match(run('build', 1), /serpTitle.*52/);
  const longHeadline = article(52).replace('Fixture article', 'B'.repeat(72));
  write('articles/fixture/original.md', longHeadline.replace(/^serpTitle:.*$/m, ''));
  assert.match(run('titles:check', 1), /original\.md: title 72 chars \(>62\)/);
  write('articles/fixture/original.md', longHeadline);
  run('titles:check');
  run('build');
  const draft = read('record/fixture-draft/index.html');
  assert.match(draft, /Fixture record draft · The mission/);
  assert.doesNotMatch(draft, /fixture\/private|Related reading/);
  const mixed = read('record/fixture-mixed/index.html');
  // The draft ref comes first; the strand follows the published article.
  assert.match(mixed, /Fixture record mixed · The gray market/);
  assert.ok(mixed.includes('href="/articles/fixture/canonical/"'));
  assert.doesNotMatch(mixed, /fixture\/private/);
  const live = read('record/fixture-live/index.html');
  assert.match(live, /Fixture record live · The gray market/);
  assert.equal(live.match(/href="\/articles\/fixture\/canonical\/"/g)?.length, 1);
  assert.doesNotMatch(live, /fixture\/private/);
  assert.ok(existsSync(join(cwd, 'dist/og/fixture/canonical.png')));
  assert.ok(!existsSync(join(cwd, 'dist/og/fixture/private.png')));
  const html = read('articles/fixture/canonical/index.html');
  assert.ok(html.includes(`<title>${'A'.repeat(52)}</title>`));
  const llms = read('llms.txt');
  const inline = [...llms.matchAll(/\]\(https:\/\/melanotanii\.com\/record\/([^/]+)\/\)/g)];
  assert.equal(inline.length, 15);
  assert.equal(inline[0][1], 'fixture-mixed');
  assert.equal(new Set(inline.map(match => match[1])).size, 15);
  assert.ok(llms.indexOf('[All record entries](https://melanotanii.com/record/)') > inline.at(-1).index);
  run('seo:check');

  // Corrupt only the disposable output to prove the audit detects regressions.
  const archive = read('articles/index.html');
  const fixtureHref = 'href="/articles/fixture/canonical/"';
  assert.ok(archive.includes(fixtureHref));
  writeFileSync(join(cwd, 'dist/articles/index.html'), archive.replaceAll(fixtureHref, 'href="#top"'));
  writeFileSync(join(cwd, 'dist/articles/fixture/canonical/index.html'),
    html.replace(/<title>.*?<\/title>/, `<title>${'C'.repeat(71)}</title>`)
      .replace('href="https://example.org/source"', 'href="/sources/"'));
  const extraLinks = '<li><a href="/articles/fixture/canonical/">Duplicate</a></li>' +
    '<li><a href="/articles/fixture/private/">Draft</a></li>';
  writeFileSync(join(cwd, 'dist/record/fixture-live/index.html'),
    live.replace(/(<ul class="related-list"[^>]*>)/, `$1${extraLinks}`));
  writeFileSync(join(cwd, 'dist/og/fixture/canonical.png'), 'truncated');
  rmSync(join(cwd, 'dist/og/record-fixture-live.png'));
  const otherArticle = html.match(/href="(\/articles\/(?!fixture\/)[^"]+\/)"/)?.[1];
  assert.ok(otherArticle);
  writeFileSync(join(cwd, 'dist/record/fixture-mixed/index.html'),
    mixed.replace('href="/articles/fixture/canonical/"', `href="${otherArticle}"`));
  writeFileSync(join(cwd, 'dist/llms.txt'),
    llms.replace(inline[0][0], inline[1][0]).replace('[All record entries]', '[Wrong label]'));
  const failures = run('seo:check', 1);
  assert.ok(failures.includes('/articles/fixture/canonical/: no followable link from /articles/'), failures);
  assert.match(failures, /src\/content\/articles\/fixture\/original\.md: <title> 71 chars \(>62\)/);
  assert.doesNotMatch(failures, /fixture\/canonical\/: .*<title>/);
  assert.match(failures, /fixture\/canonical\/: no external source/);
  assert.match(failures, /fixture-mixed\/: unexpected related article/);
  assert.match(failures, /fixture-mixed\/: missing related article/);
  assert.match(failures, /llms.txt: expected the latest 15/);
  assert.match(failures, /llms.txt: missing archive link/);
  assert.match(failures, /invalid or unpublished related article \/articles\/fixture\/private\//);
  assert.match(failures, /duplicate related article \/articles\/fixture\/canonical\//);
  assert.match(failures, /expected a 1200×630 PNG at \/og\/fixture\/canonical.png/);
  assert.match(failures, /missing card \/og\/record-fixture-live.png/);
});

import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from 'astro/markdown';
import { articlePageTitle, articleTitleMax, recordPageTitle, serpTitleMax, titleMax } from '../src/lib/seo-bounds.mjs';

let checked = 0;
let failures = 0;
for (const collection of ['articles', 'records']) {
  const cwd = join('src', 'content', collection);
  for (const file of globSync('**/*.md', { cwd }).sort()) {
    const path = join(cwd, file);
    const { frontmatter } = parseFrontmatter(readFileSync(path, 'utf8'));
    const { title, serpTitle } = frontmatter;
    checked++;
    function fail(message) {
      console.error(`${path}: ${message}`);
      failures++;
    }

    if (typeof title !== 'string' || !title.trim()) {
      fail('missing title');
      continue;
    }
    if (serpTitle !== undefined) {
      if (typeof serpTitle !== 'string' || !serpTitle.trim()) {
        fail('empty serpTitle');
        continue;
      }
      if (serpTitle.length > serpTitleMax) {
        fail(`serpTitle ${serpTitle.length} chars (>${serpTitleMax}): ${serpTitle}`);
        continue;
      }
    }

    // A long H1 can have a separate search line. Records shorten their titles for search.
    const article = collection === 'articles';
    const line = article ? articlePageTitle(frontmatter) : recordPageTitle(title);
    const limit = article ? articleTitleMax : titleMax;
    if (line.length > limit) fail(`title ${line.length} chars (>${limit}): ${line}`);
  }
}
console.log(`${checked} content files checked, ${failures} title issues`);
if (failures) process.exitCode = 1;

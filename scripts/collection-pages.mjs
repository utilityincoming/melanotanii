// The sitemap integration and the post-build audit run outside astro:content.
import { globSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { slug } from 'github-slugger';
import { parseFrontmatter } from 'astro/markdown';

export function collectionPages() {
  const pages = new Map();
  for (const [collection, prefix] of [['articles', 'articles'], ['records', 'record']]) {
    const cwd = resolve('src/content', collection);
    for (const file of globSync('**/*.md', { cwd })) {
      const { frontmatter: data } = parseFrontmatter(readFileSync(resolve(cwd, file), 'utf8'));
      // Match Astro's glob loader, including nested index files and explicit slugs.
      const id = data.slug ?? file.slice(0, -3).split(sep).map(part => slug(part)).join('/').replace(/\/index$/, '');
      const date = collection === 'articles' ? data.updatedDate ?? data.pubDate : data.eventDate;
      pages.set(new URL(`/${prefix}/${id}/`, 'https://melanotanii.com').pathname, {
        id,
        filePath: `src/content/${collection}/${file}`,
        related: data.related,
        draft: data.draft === true,
        answer: data.answer,
        scheduled: collection === 'records' && data.status === 'scheduled',
        lastmod: new Date(date).toISOString(),
      });
    }
  }
  return pages;
}

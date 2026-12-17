// The sitemap integration and the post-build audit run outside astro:content.
import { globSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { slug } from 'github-slugger';
import { parseFrontmatter } from 'astro/markdown';

const iso = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? undefined : date.toISOString();
};

export function collectionPages() {
  const pages = new Map();
  for (const [collection, prefix] of [['articles', 'articles'], ['records', 'record']]) {
    const cwd = resolve('src/content', collection);
    for (const file of globSync('**/*.md', { cwd })) {
      const { frontmatter: data } = parseFrontmatter(readFileSync(resolve(cwd, file), 'utf8'));
      // Match Astro's glob loader, including nested index files and explicit slugs.
      const id = data.slug ?? file.slice(0, -3).split(sep).map(part => slug(part)).join('/').replace(/\/index$/, '');
      // The page's own dates, never a record's event date.
      const date = data.updatedDate ?? (collection === 'articles' ? data.pubDate : data.filedDate);
      pages.set(new URL(`/${prefix}/${id}/`, 'https://melanotanii.com').pathname, {
        id,
        filePath: `src/content/${collection}/${file}`,
        related: data.related,
        draft: data.draft === true,
        answer: data.answer,
        scheduled: collection === 'records' && data.status === 'scheduled',
        // A missing date is left for the content schema to report by file name.
        lastmod: iso(date),
        eventDate: collection === 'records' ? iso(data.eventDate) : undefined,
      });
    }
  }
  return pages;
}

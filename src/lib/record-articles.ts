import type { CollectionEntry } from 'astro:content';
import { slug } from 'github-slugger';
import { clusterStrand, type Strand } from '../data/clusters.ts';

type Article = CollectionEntry<'articles'>;

function articleKey(value: string) {
  return value.trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '');
}

export function recordArticleResolver(articles: Article[]) {
  const canonical = new Map<string, Article>();
  const aliases = new Map<string, Article | undefined>();

  function alias(key: string, article: Article) {
    // Do not let collection iteration order select an ambiguous source path.
    if (!key) return;
    if (!aliases.has(key)) aliases.set(key, article);
    else if (aliases.get(key) !== article) aliases.set(key, undefined);
  }

  for (const article of articles) {
    if (article.data.draft) continue;
    canonical.set(articleKey(article.id), article);
    if (article.data.slug) alias(articleKey(article.data.slug), article);
    if (article.filePath) {
      // Astro uses an explicit slug as the id. Retain both the raw source
      // path and the id Astro would have generated without that slug.
      const file = articleKey(article.filePath).replace(/^src\/content\/articles\//, '');
      const stem = file.replace(/\.md$/, '');
      alias(file, article);
      alias(stem, article);
      alias(stem.split('/').map(part => slug(part)).join('/').replace(/\/index$/, ''), article);
    }
  }

  function resolve(value: string) {
    const ref = value.trim().replaceAll('\\', '/');
    const key = articleKey(ref.replace(/^\/articles\/|^src\/content\/articles\//, ''));
    const exact = canonical.get(key) ?? aliases.get(key);
    if (exact || aliases.has(key)) return exact;
    const short = (ref.startsWith('articles/') ? key.slice('articles/'.length) : key).replace(/\.md$/, '');
    return canonical.get(short) ?? aliases.get(short);
  }

  return (ids: string[] = []) => {
    const matches = ids.map(resolve);
    const first = matches[0];
    const cardStrand: Strand = first ? clusterStrand(first.data.cluster) : 'mission';
    return {
      relatedArticles: [...new Set(matches.filter(article => article !== undefined))],
      cardStrand,
    };
  };
}

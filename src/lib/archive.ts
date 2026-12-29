import { getCollection } from 'astro:content';
import { clusterStrand } from '../data/clusters';
import { recordArticleResolver } from './record-articles';
import { buildSourceCatalog } from './source-registry';
import { indexText } from './search';

// Search and the scientific directory share publication rules and citation identities.
export async function archiveRows(tokenize = indexText) {
  const now = Date.now();
  const articles = await getCollection('articles', ({ data }) => !data.draft && +data.pubDate <= now);
  const records = await getCollection('records', ({ data }) => !data.draft && +data.filedDate <= now);
  const resolve = recordArticleResolver(articles);
  const { sources } = buildSourceCatalog(
    articles.map(({ id, body, data }) => ({ id, body, ...data })),
    records.map(({ id, body, data }) => ({ id, body, ...data })),
  );
  return [
    ...articles.map(({ id, body, data }) => ({
      href: `/articles/${id}/`, title: data.title, summary: data.description,
      document: null, date: data.pubDate, kind: 'article', strand: clusterStrand(data.cluster),
      text: tokenize([data.title, data.serpTitle, data.description, data.answer, body,
        ...(data.faq?.flatMap(f => [f.q, f.a]) ?? [])].join(' ')),
      sources: sources.filter(s => s.articleIds.includes(id)),
    })),
    ...records.map(({ id, body, data }) => ({
      href: `/record/${id}/`, title: data.title, summary: [data.authority, data.when].join(' · '),
      document: { url: data.sourceUrl, title: data.sourceLabel, date: data.sourceDate },
      date: data.filedDate, kind: data.status,
      strand: resolve(data.related, data.strand).cardStrand,
      text: tokenize([data.title, data.authority, data.when, body].join(' ')),
      sources: sources.filter(s => s.recordIds.includes(id)),
    })),
  ].sort((a, b) => +b.date - +a.date || a.href.localeCompare(b.href));
}

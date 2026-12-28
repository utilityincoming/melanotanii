import type { Strand } from '../data/clusters.ts';

// Only article-body Markdown and HTML links supply editorial connections.
// Ignore examples in code and comments. Nested article slugs are valid.
export function articleLinks(body = ''): Set<string> {
  const text = body.replace(/<!--[\s\S]*?-->|```[\s\S]*?```|`[^`\n]*`/g, '');
  const links = text.matchAll(/(?:\]\(\s*|<a\b[^>]*?\bhref\s*=\s*["'])(?:https:\/\/melanotanii\.com)?\/articles\/([a-z0-9_-]+(?:\/[a-z0-9_-]+)*)\/?(?=[?#"')\s])/gi);
  return new Set([...links].map(match => match[1]));
}

interface Candidate {
  id: string;
  strand: Strand;
  cluster: string;
  date: number;
  links: ReadonlySet<string>;
}

export function pickRelated<T extends Candidate>(
  current: T,
  pool: readonly T[],
  urlsByArticle: ReadonlyMap<string, readonly string[]>,
) {
  const sources = new Set(urlsByArticle.get(current.id));
  const ranked = pool.filter(item => item.id !== current.id).map(item => {
    const linked = current.links.has(item.id);
    // Prefer a new route back to an article that references this one.
    const inbound = item.links.has(current.id) ? (linked ? 1 : 2) : 0;
    const shared = (urlsByArticle.get(item.id) ?? []).filter(url => sources.has(url)).length;
    return { item, inbound, shared, linked, sameCluster: item.cluster === current.cluster };
  });

  type Match = typeof ranked[number];
  const newest = (a: Match, b: Match) =>
    b.item.date - a.item.date || (a.item.id < b.item.id ? -1 : a.item.id > b.item.id ? 1 : 0);

  const sameStrand = ranked.filter(row => row.item.strand === current.strand)
    .sort((a, b) => b.inbound - a.inbound || b.shared - a.shared ||
      Number(b.linked) - Number(a.linked) || Number(b.sameCluster) - Number(a.sameCluster) ||
      newest(a, b))
    .slice(0, 3).map(row => row.item);

  // Editorial links alone never qualify a cross-strand recommendation.
  const crossStrand = ranked.filter(row => row.item.strand !== current.strand && row.shared > 0)
    .sort((a, b) => b.shared - a.shared || newest(a, b))
    .slice(0, 2).map(row => row.item);
  return { sameStrand, crossStrand };
}

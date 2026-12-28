import { clusters, clustersByStrand, clusterStrand, type Cluster, type Strand } from '../data/clusters.ts';

type Article = {
  id: string;
  data: { cluster: Cluster; pubDate: Date; draft?: boolean };
};

export function selectFrontPage<T extends Article>(all: readonly T[]) {
  // Collection order is not guaranteed. Compare IDs directly so same-day
  // picks are independent of the build machine's locale.
  const published = all.filter(a => !a.data.draft).sort((a, b) =>
    b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
    (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );
  const latest = published.slice(0, 4);
  const remaining = published.slice(4);

  function articlesForStrand(key: Strand): T[] {
    const items = remaining.filter(a => clusterStrand(a.data.cluster) === key);
    const byId = new Map(items.map(a => [a.id, a]));
    const leads = clustersByStrand[key].map(c => clusters[c].lead);
    return [...new Set([...leads, ...byId.keys()])]
      .flatMap(id => byId.get(id) ?? [])
      .slice(0, 3);
  }

  return { latest, articlesForStrand };
}

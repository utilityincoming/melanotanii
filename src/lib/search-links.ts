import type { SourceRecord } from './source-registry';

const names = new Map(Object.entries({
  afamelanotide: 'afamelanotide', bremelanotide: 'bremelanotide',
  setmelanotide: 'setmelanotide', resomelagon: 'resomelagon',
  mc1r: 'MC1R', mc2r: 'MC2R', mc3r: 'MC3R', mc4r: 'MC4R', mc5r: 'MC5R',
}));

type Citation = SourceRecord;
type Entry = { href: string; strand: string; text: string; sources: Citation[] };

function identity(source: Citation) {
  return source.pmid && /^\d+$/.test(source.pmid) ? 'pmid:' + source.pmid : source.url;
}

// Rows arrive newest first. Break ties in that same order. A shared term
// can refine a link, but can never establish a connection on its own.
export function connection<T extends Entry>(row: T, articles: T[]) {
  const keys = new Set(row.sources.map(identity));
  const terms = row.text.split(' ').filter(word => names.has(word));
  return articles.flatMap(other => {
    if (row.href === other.href || row.strand === other.strand) return [];
    const unique = new Map(other.sources.map(source => [identity(source), source]));
    const shared = [...unique.values()].filter(source => keys.has(identity(source)));
    if (!shared.length) return [];
    const tokens = new Set(other.text.split(' '));
    const entity = names.get(terms.find(word => tokens.has(word)) ?? '');
    return [{ other, shared, entity }];
  }).sort((a, b) => Number(!!b.entity) - Number(!!a.entity) || b.shared.length - a.shared.length)[0];
}

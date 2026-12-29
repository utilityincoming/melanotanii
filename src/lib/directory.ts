import { indexText } from './search.ts';
import type { archiveRows } from './archive';

export const categories = ['Compounds', 'Receptors', 'Researchers', 'Regulators'] as const;
type Category = typeof categories[number];
type Row = Awaited<ReturnType<typeof archiveRows>>[number];
type Subject = { name: string; slug: string; group: Category; terms: string[] };

function subject(group: Category, slug: string, name: string, ...aliases: string[]): Subject {
  return { group, slug, name, terms: aliases.length ? aliases : [name] };
}

// Explicit keys keep permanent URLs independent of spelling or display changes.
// Researcher surnames are index terms, not authorship attributions.
export const subjects = [
  subject('Compounds', 'afamelanotide', 'Afamelanotide', 'Afamelanotide', 'Scenesse'),
  subject('Compounds', 'bremelanotide', 'Bremelanotide', 'Bremelanotide', 'PT-141', 'Vyleesi'),
  subject('Compounds', 'dersimelagon', 'Dersimelagon'),
  subject('Compounds', 'melanotan-i', 'Melanotan I', 'Melanotan I', 'MT-I'),
  subject('Compounds', 'melanotan-ii', 'Melanotan II', 'Melanotan II', 'MT-II'),
  subject('Compounds', 'setmelanotide', 'Setmelanotide', 'Setmelanotide', 'Imcivree'),
  ...[1, 2, 3, 4, 5].map(n => subject('Receptors', `mc${n}r`, `MC${n}R`, `MC${n}R`, `melanocortin ${n} receptor`)),
  subject('Researchers', 'mac-hadley', 'Mac Hadley', 'Hadley'),
  subject('Researchers', 'victor-hruby', 'Victor Hruby', 'Hruby'),
  subject('Regulators', 'ema', 'EMA', 'EMA', 'European Medicines Agency'),
  subject('Regulators', 'fda', 'FDA', 'FDA', 'Food and Drug Administration'),
  subject('Regulators', 'mhra', 'MHRA'),
  subject('Regulators', 'tga', 'TGA', 'TGA', 'Therapeutic Goods Administration'),
];

// Bare MT1 and MT2 can also denote melatonin receptors. Only accept
// unambiguous Roman numerals or the full compound name in this directory.
export function directoryText(value: string) {
  return indexText(value.replace(/\bmt[\s‐‑–-]*[12]\b/gi, ' '));
}

// Prefer an introduction over a passing mention in the newest story.
// Resolve within the eligible pages so an unpublished lead cannot leak.
const introductions: Record<string, string> = {
  'mac-hadley': '/articles/where-melanotan-came-from/',
  'victor-hruby': '/articles/before-the-receptor/',
  'melanotan-i': '/articles/melanotan-1-vs-melanotan-2/',
  'melanotan-ii': '/articles/where-melanotan-came-from/',
  afamelanotide: '/articles/scenesse/',
  dersimelagon: '/articles/dersimelagon/',
  setmelanotide: '/articles/one-hormone-five-receptors/',
  ema: '/record/2014-12-22-scenesse-eu/',
  mhra: '/articles/the-enforcement-map/',
  tga: '/articles/the-enforcement-map/',
};

export function directory(rows: Row[], selection = subjects) {
  const sources = [...new Map(rows.flatMap(row => row.sources.map(s => [s.url, s] as const))).values()];
  const entries = selection.map(item => {
    const keys = new Set(item.terms.map(indexText));
    const mentions = (text: string) => text.split(' ').some(word => keys.has(word));
    const pages = rows.filter(row => mentions(row.text));
    const citations = sources.filter(source => mentions(directoryText(source.title)));
    const featured = pages.find(row => row.href === introductions[item.slug])
      ?? pages.find(row => mentions(directoryText(row.title)))
      ?? pages.find(row => item.group === 'Receptors' && row.href === '/articles/one-hormone-five-receptors/')
      ?? pages[0];
    if (!featured) throw new Error(`No published mentions for ${item.name}`);
    return { ...item, pages, featured, citations };
  });
  return entries.map(entry => {
    const related = entries.filter(other => other !== entry).map(other => ({
      name: other.name, slug: other.slug,
      count: other.pages.filter(page => entry.pages.includes(page)).length,
    })).filter(other => other.count > 0).sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug)).slice(0, 4);
    return { ...entry, related };
  });
}

export type DirectoryEntry = ReturnType<typeof directory>[number];

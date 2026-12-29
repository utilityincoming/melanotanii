// Normalize the same way at build time and in the search page. Boundaries
// matter here: Melanotan I and Melanotan II must never share a token.
export function words(value: string) {
  const text = value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
    .replace(/α/g, 'alpha').replace(/β/g, 'beta')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\b(?:melanotan|mt) *(?:ii|2)\b/g, 'melanotanii')
    .replace(/\b(?:melanotan|mt) *(?:i|1)\b/g, 'melanotani')
    .replace(/\b(?:pt *141|vyleesi)\b/g, 'bremelanotide')
    .replace(/\bscenesse\b/g, 'afamelanotide')
    .replace(/\bimcivree\b/g, 'setmelanotide')
    .replace(/\b(?:mc *([1-5]) *r|melanocortin *([1-5]) *receptor)\b/g, 'mc$1$2r')
    .replace(/\bfood and drug administration\b/g, 'fda')
    .replace(/\btherapeutic goods administration\b/g, 'tga')
    .replace(/\beuropean medicines agency\b/g, 'ema')
    .replace(/\bpmid *(?=\d)/g, '');
  return [...new Set(text.trim().split(/\s+/).filter(Boolean))];
}

export function indexText(text: string) {
  return words(text.replace(/<!--[\s\S]*?-->|<(svg|script|style)\b[^>]*>[\s\S]*?<\/\1>|<[^>]+>/gi, ' ')
    .replace(/https?:\/\/[^\s)]+/g, ' ')).join(' ');
}

// Keep the evidence for each term alongside the score. An explicit PMID
// must match a citation identifier, even when the same number occurs in prose.
export function searchQuery(value: string) {
  const identifiers = new Set([...value.matchAll(/\bpmid\s*:?\s*(\d+)\b/gi)].map(match => match[1]));
  return { terms: words(value), identifiers };
}

function tokenMatch(term: string, tokens: Set<string>) {
  if (tokens.has(term)) return term;
  if (term.length < 3 || /\d/.test(term) || term === 'melanotani') return;
  for (const token of tokens) if (token.startsWith(term)) return token;
}

const fields = [
  ['Title', 4], ['Page text', 2], ['Citation title', 1],
] as const;

export function explainMatch(
  query: ReturnType<typeof searchQuery>, title: Set<string>, body: Set<string>,
  citations: Set<string>, pmids: Set<string>,
) {
  const tokens = [title, body, citations];
  const reasons: string[] = [];
  const papers: string[] = [];
  let rank = 0;
  for (const term of query.terms) {
    if (pmids.has(term)) {
      papers.push(term);
      rank++;
      continue;
    }
    if (query.identifiers.has(term)) return null;
    const field = tokens.findIndex(set => tokenMatch(term, set) !== undefined);
    if (field < 0) return null;
    const [label, weight] = fields[field];
    const matched = tokenMatch(term, tokens[field])!;
    const name = matched === 'melanotani' ? 'Melanotan I' : matched === 'melanotanii' ? 'Melanotan II'
      : /^(mc[1-5]r|fda|ema|mhra|tga)$/.test(matched) ? matched.toUpperCase() : matched;
    reasons.push(label + ' · ' + name);
    rank += weight;
  }
  return { rank, reasons, papers };
}

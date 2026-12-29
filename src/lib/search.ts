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

export function matchRank(query: string[], title: Set<string>, body: Set<string>, citations: Set<string>) {
  let rank = 0;
  for (const term of query) {
    const matches = (tokens: Set<string>) => tokens.has(term) ||
      (term.length >= 3 && !/\d/.test(term) && term !== 'melanotani' &&
        [...tokens].some(token => token.startsWith(term)));
    if (matches(title)) rank += 4;
    else if (matches(body)) rank += 2;
    else if (matches(citations)) rank++;
    else return -1;
  }
  return rank;
}

import { globSync, readFileSync } from 'node:fs';
import { parseFrontmatter } from 'astro/markdown';

const banned = /\b(?:it['’]s worth noting|delve|landscape|in today['’]s world|the world of|unpack|at the end of the day|not just\b[^.!?]{1,100}?\bbut)\b/gi;
const tan = /\b(?:(?:not|isn['’]t|aren['’]t) (?:be |for )?(?:(?:a|the|an) )?(?:(?:general-public|cosmetic|over-the-counter) )?(?:tan(?:ning)?\b|cosmetic\b)|neither (?:is|drug is) (?:a |an )?(?:over-the-counter )?(?:cosmetic|tan(?:ning)?\b))/gi;
const count = (text, pattern) => [...text.matchAll(pattern)].length;
let checked = 0;
let failed = 0;

for (const file of globSync('src/content/articles/**/*.md').sort()) {
  const { frontmatter: data, rawFrontmatter, content } = parseFrontmatter(readFileSync(file, 'utf8'));
  if (data.draft) continue;
  if (!data.title) throw new Error(`Missing article frontmatter in ${file}`);
  const fields = [data.title, data.serpTitle, data.description, data.answer,
    ...(data.faq ?? []).flatMap(({ q, a }) => [q, a]), content];
  const prose = fields.filter(Boolean).join('\n').replace(/<!--[\s\S]*?-->|<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/[^\s<)]+/g, '')
    .replace(/&(?:mdash|#8212|#x2014);/gi, '—').replace(/&[a-z#\d]+;/gi, ' ')
    .replace(/\s+/g, ' ');
  const words = count(prose, /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu);
  const dashes = count(prose, /—/g);
  const references = count(prose, /\bthis (?:file|page)\b/gi);
  const fileRefs = count(prose, /\bthis file\b/gi);
  const turns = count(prose, /\b(?:here is|is the point)\b/gi);
  const negatives = count(prose, tan);
  const bannedTerms = [...prose.matchAll(banned)].map(([match]) => match);
  // A per-kilogram trial figure converted into one person's amount is a dose.
  bannedTerms.push(...[...prose.matchAll(/\bfor an? \d+[- ]?(?:kg|kilogram)\b/gi)].map(([match]) => match));
  // Editors identify aphorisms in context. A marker belongs beside the sentence.
  const sections = content.split(/^#{1,6}\s/m).map(section => count(section, /<!--\s*aphorism\s*-->/gi));
  const [headline, faq = ''] = rawFrontmatter.split(/^faq:/m);
  sections[0] += count(headline, /# aphorism\s*$/gm);
  sections.push(count(faq, /# aphorism\s*$/gm));
  const aphorisms = sections.reduce((a, b) => a + b, 0);
  const over = dashes * 1000 > words * 12 || references > 1 || fileRefs || turns > 1 ||
    negatives > 1 || bannedTerms.length || aphorisms > 2 || sections.some(n => n > 1);
  if (over) failed++;
  checked++;
  console.log(`${over ? 'FAIL' : 'PASS'} ${file} · dashes ${dashes}/${words} words (max ${Math.floor(words * .012)}), tan ${negatives}, references ${references} (file ${fileRefs}), turns ${turns}, marked aphorisms ${aphorisms}, banned ${bannedTerms.join(', ') || 0}`);
}
console.log(`${checked} published articles, ${failed} above budget`);
process.exitCode = failed ? 1 : 0;

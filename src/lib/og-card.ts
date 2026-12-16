import { daybookPath } from './daybook.ts';
import { cardHeadline } from './card-headline.mjs';
import satori, { type Font } from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { families, palette, pigments } from '../data/visual.ts';
import type { Strand } from '../data/clusters';

const font = (file: string) => readFileSync(join(process.cwd(), 'src/assets/fonts', file));
const spectral = font('Spectral-SemiBold.ttf');
const alpha = font('SerifAlpha.ttf');
const archivo = font('Archivo-SemiBold.ttf');

export interface OgCardInput {
  title: string;
  threadLabel: string;
  strand: Strand;
}

function titleSize(title: string): number {
  if (title.length > 86) return 50;
  if (title.length > 64) return 58;
  if (title.length > 44) return 66;
  return 74;
}

function strandRule(strand: Strand) {
  const accent = palette[strand];
  const marks = {
    mission: `<path d="M1 25H152C220 25 247 9 333 9H376" fill="none" stroke="${accent}" stroke-width="5"/><circle cx="382" cy="9" r="6" fill="${palette.paper}" stroke="${accent}" stroke-width="3.5"/>`,
    market: pigments.map((fill, index) => `<rect x="${index * 64}" y="14" width="64" height="7" fill="${fill}"/>`).join(''),
    approval: `<path d="M6 5H105C160 5 179 17 238 17H384M6 29H105C160 29 179 17 238 17" fill="none" stroke="${accent}" stroke-width="3.5"/><g fill="${accent}"><circle cx="6" cy="5" r="4"/><circle cx="6" cy="29" r="4"/></g>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 392 34">${marks[strand]}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

const daybook = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="${daybookPath}" fill="${palette.ink}"/></svg>`,
).toString('base64')}`;

const fonts: Font[] = [
  { name: families.display, data: spectral, weight: 600, style: 'normal' },
  { name: families.alpha, data: alpha, weight: 600, style: 'normal' },
  { name: families.body, data: archivo, weight: 600, style: 'normal' },
];

const headlineWidth = 1006;
const headlineHeight = 300;

async function packLines(words: string[], size: number) {
  const style = {
    fontFamily: families.display, fontSize: size, fontWeight: 600,
    letterSpacing: -1.2, whiteSpace: 'nowrap',
    flexShrink: 0,
  };
  const probeRow = (text: string) => ({ type: 'div', props: { style, children: text } });
  const column = {
    display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: headlineWidth,
  };
  async function measure(texts: string[]) {
    const probe = {
      type: 'div', props: { id: 'probe', style: column, children: texts.map(probeRow) },
    };
    const boxes: { width: number; height: number }[] = [];
    await satori(probe as Parameters<typeof satori>[0], {
      fonts, width: headlineWidth, embedFont: false,
      onNodeDetected(node) {
        if (node.props.id !== 'probe') boxes.push(node);
      },
    });
    return boxes;
  }
  // Measure complete phrases together so kerning and rounding match the PNG.
  const phrases: { start: number; end: number; text: string }[] = [];
  for (let start = 0; start < words.length; start++) {
    for (let end = start + 1; end <= words.length; end++) {
      phrases.push({ start, end, text: words.slice(start, end).join(' ') });
    }
  }
  const boxes = await measure(phrases.map(phrase => phrase.text));
  const lineHeight = Math.ceil(boxes[0].height) + 6;
  const rowStyle = { ...style, height: lineHeight, lineHeight: `${lineHeight}px` };

  // Prefer keeping a numbered name or a quantity and its unit together.
  // These are soft penalties, so they never force another line or smaller type.
  function breakCost(end: number) {
    if (end === words.length) return 0;
    const last = words[end - 1];
    const next = words[end];
    const numberedName = /^[A-Z]/.test(last) && /^(?:I{1,3}|\d+)\b/.test(next);
    const quantity = /\d$/.test(last) && /^(?:mg|g|ml)\b/i.test(next);
    if (numberedName || quantity || /^[—–]$/.test(next)) return headlineWidth ** 2;
    // Allow roughly three em of extra space to avoid dangling short words.
    if (/^(?:a|an|the|its|your|their|and|or)$/i.test(last)) return (3 * size) ** 2;
    return 0;
  }

  // Each prefix keeps its shortest layout. Within that line count, avoid
  // single-word endings, then minimise the sum of squared unused widths.
  type Layout = { lines: string[]; orphan: boolean; cost: number };
  const best: (Layout | undefined)[] = [{ lines: [], orphan: false, cost: 0 }];
  for (const [i, { start, end, text }] of phrases.entries()) {
    const prefix = best[start];
    const width = boxes[i].width;
    if (!prefix || width > headlineWidth) continue;
    const count = prefix.lines.length + 1;
    if (count * lineHeight > headlineHeight) continue;
    const orphan = end === words.length && start > 0 && end === start + 1;
    const cost = prefix.cost + (headlineWidth - width) ** 2 + breakCost(end);
    const current = best[end];
    if (current && current.lines.length < count) continue;
    if (current && current.lines.length === count) {
      if (orphan && !current.orphan) continue;
      if (orphan === current.orphan && cost >= current.cost) continue;
    }
    best[end] = { lines: [...prefix.lines, text], orphan, cost };
  }
  const lines = best[words.length]?.lines;
  if (!lines) return;
  const height = lines.length * lineHeight;
  return {
    type: 'div',
    props: {
      id: 'headline',
      children: lines.map(text => ({
        type: 'div', props: { 'data-headline-line': true, style: rowStyle, children: text },
      })),
      style: { ...column, height, flexShrink: 0, marginTop: 38, marginLeft: 4 },
    },
  };
}

async function fitHeadline(title: string, initialSize?: number) {
  let headline = cardHeadline(title);
  let size = initialSize ?? titleSize(headline);
  while (headline) {
    const block = await packLines(headline.split(' '), size);
    if (block) return { headline: block, size };
    if (size > 50) size -= 8;
    else headline = cardHeadline(title, headline.length - 1);
  }
  throw new Error('A share card needs a headline');
}

export async function renderOgCard(input: OgCardInput): Promise<Buffer> {
  return renderCard(input);
}

async function renderCard(input: OgCardInput, retrySize?: number): Promise<Buffer> {
  const { title, threadLabel, strand } = input;
  const { headline, size } = await fitHeadline(title, retrySize);
  const accent = palette[strand];
  const tree = {
    type: 'div',
    props: {
      style: {
        display: 'flex', flexDirection: 'column', width: 1200, height: 630,
        padding: 58, backgroundColor: palette.paper, color: palette.ink, fontFamily: families.display,
      },
      children: [
        { type: 'div', props: { style: { fontFamily: families.body, fontSize: 24, letterSpacing: 3, color: accent, textTransform: 'uppercase' }, children: threadLabel } },
        { type: 'img', props: { src: strandRule(strand), width: 392, height: 34, style: { marginTop: 20 } } },
        headline,
        { type: 'div', props: { id: 'footer', style: {
          display: 'flex', position: 'absolute', bottom: 58, left: 58, right: 58,
          paddingTop: 18, borderTop: `2px solid ${accent}`, alignItems: 'baseline', justifyContent: 'space-between',
        }, children: [
          { type: 'div', props: {
            id: 'pigment-rule',
            style: { display: 'flex', position: 'absolute', left: 0, right: 0, top: -14, height: 4 },
            children: pigments.map(backgroundColor => ({
              type: 'div', props: { style: { flex: 1, backgroundColor } },
            })),
          } },
          { type: 'div', props: { style: { display: 'flex', alignItems: 'center', fontSize: 36 }, children: [
            { type: 'img', props: { src: daybook, width: 34, height: 34, style: { marginRight: 8 } } },
            { type: 'span', props: { children: 'Tan Lines' } },
          ] } },
          { type: 'div', props: { style: { fontFamily: families.body, fontSize: 21, color: palette.soft }, children: 'melanotanii.com' } },
        ] } },
      ],
    },
  };
  // Astro prerenders every card during the CI build. Check the final layout,
  // not the packer's intended positions or the word measurement pass.
  const rows: { top: number; height: number }[] = [];
  let headlineBottom = Infinity;
  let footerTop = 0;
  let pigmentTop = 0;
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200, height: 630,
    fonts,
    onNodeDetected(node) {
      if (node.props['data-headline-line']) rows.push(node);
      if (node.props.id === 'headline') headlineBottom = node.top + node.height;
      if (node.props.id === 'pigment-rule') pigmentTop = node.top;
      if (node.props.id === 'footer') footerTop = node.top;
    },
  });
  if (rows.length !== headline.props.children.length) {
    throw new Error(`Missing share-card headline row: ${title}`);
  }
  for (const [index, row] of rows.entries()) {
    const previous = rows[index - 1];
    if (previous && (row.top <= previous.top || row.top < previous.top + previous.height)) {
      throw new Error(`Overlapping share-card rows at ${previous.top} and ${row.top}: ${title}`);
    }
    headlineBottom = Math.max(headlineBottom, row.top + row.height);
  }
  // The pigment rule sits above the footer text. Both need clearance.
  if (headlineBottom >= Math.min(footerTop, pigmentTop)) {
    if (retrySize === undefined) return renderCard(input, size - 8);
    const obstacle = headlineBottom >= footerTop ? 'footer' : 'rule';
    throw new Error(`Share-card ${obstacle} collision: ${title}`);
  }
  return Buffer.from(new Resvg(svg).render().asPng());
}

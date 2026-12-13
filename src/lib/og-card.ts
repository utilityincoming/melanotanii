import { daybookPath } from './daybook';
import { cardHeadline } from './card-headline.mjs';
import satori, { type Font } from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { families, palette, pigments } from '../data/visual';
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
    mission: `<path d="M1 24H152C220 24 247 5 333 5H378" fill="none" stroke="${accent}" stroke-width="3"/><circle cx="384" cy="5" r="4" fill="${palette.paper}" stroke="${accent}" stroke-width="2.5"/>`,
    market: pigments.map((fill, index) => `<rect x="${index * 64}" y="13" width="64" height="9" fill="${fill}"/>`).join(''),
    approval: `<path d="M6 5H105C160 5 179 17 238 17H384M6 29H105C160 29 179 17 238 17" fill="none" stroke="${accent}" stroke-width="3"/><g fill="${accent}"><circle cx="6" cy="5" r="4"/><circle cx="6" cy="29" r="4"/></g>`,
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

// Measure whole words with the same fonts and layout engine as the final PNG.
// A flex item stays intact even when Satori would break at punctuation.
async function fitHeadline(title: string) {
  let headline = cardHeadline(title);
  let size = titleSize(headline);
  while (headline) {
    const style = {
      display: 'flex', flexWrap: 'wrap', width: headlineWidth,
      fontFamily: families.display, fontSize: size, lineHeight: 1.1, fontWeight: 600,
      letterSpacing: -0.8, columnGap: size * 0.24,
      wordBreak: 'normal', overflowWrap: 'break-word',
    };
    const children = headline.split(/\s+/u).map(word => ({
      type: 'div', props: { style: { whiteSpace: 'nowrap', flexShrink: 0 }, children: word },
    }));
    const block = { type: 'div', props: { style, children } };
    let fits = true;
    await satori(block as Parameters<typeof satori>[0], {
      fonts, width: headlineWidth, embedFont: false,
      onNodeDetected(node) {
        if (node.height > headlineHeight || node.width > headlineWidth) fits = false;
      },
    });
    if (fits) {
      return {
        type: 'div',
        props: {
          children,
          style: { ...style, marginTop: 38, marginLeft: 4, maxHeight: headlineHeight },
        },
      };
    }
    if (size > 50) size -= 8;
    else headline = cardHeadline(title, headline.length - 1);
  }
  throw new Error('A share card needs a headline');
}

export async function renderOgCard({ title, threadLabel, strand }: OgCardInput): Promise<Buffer> {
  const headline = await fitHeadline(title);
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
        { type: 'div', props: { style: {
          display: 'flex', position: 'absolute', bottom: 58, left: 58, right: 58,
          paddingTop: 18, borderTop: `2px solid ${accent}`, alignItems: 'baseline', justifyContent: 'space-between',
        }, children: [
          { type: 'div', props: { style: { display: 'flex', alignItems: 'center', fontSize: 36 }, children: [
            { type: 'img', props: { src: daybook, width: 34, height: 34, style: { marginRight: 8 } } },
            { type: 'span', props: { children: 'Tan Lines' } },
          ] } },
          { type: 'div', props: { style: { fontFamily: families.body, fontSize: 21, color: palette.soft }, children: 'melanotanii.com' } },
        ] } },
      ],
    },
  };
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200, height: 630,
    fonts,
  });
  return Buffer.from(new Resvg(svg).render().asPng());
}

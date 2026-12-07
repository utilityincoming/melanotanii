import { daybookPath } from './daybook';
import { cardHeadline } from './card-headline.mjs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { palette, pigments } from '../data/visual';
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

export async function renderOgCard({ title, threadLabel, strand }: OgCardInput): Promise<Buffer> {
  const headline = cardHeadline(title);
  const size = titleSize(headline);
  const accent = palette[strand];
  const tree = {
    type: 'div',
    props: {
      style: {
        display: 'flex', flexDirection: 'column', width: 1200, height: 630,
        padding: 58, backgroundColor: palette.paper, color: palette.ink, fontFamily: 'Spectral',
      },
      children: [
        { type: 'div', props: { style: { fontFamily: 'Archivo', fontSize: 24, letterSpacing: 3, color: accent, textTransform: 'uppercase' }, children: threadLabel } },
        { type: 'img', props: { src: strandRule(strand), width: 392, height: 34, style: { marginTop: 20 } } },
        { type: 'div', props: { style: {
          marginTop: 38, marginLeft: 4, maxWidth: 1006, maxHeight: 300, lineClamp: Math.floor(300 / (1.1 * size)), fontSize: size, lineHeight: 1.1,
          letterSpacing: -0.8, fontWeight: 600,
        }, children: headline } },
        { type: 'div', props: { style: {
          display: 'flex', position: 'absolute', bottom: 58, left: 58, right: 58,
          paddingTop: 18, borderTop: `2px solid ${accent}`, alignItems: 'baseline', justifyContent: 'space-between',
        }, children: [
          { type: 'div', props: { style: { display: 'flex', alignItems: 'center', fontSize: 36 }, children: [
            { type: 'img', props: { src: daybook, width: 34, height: 34, style: { marginRight: 8 } } },
            { type: 'span', props: { children: 'Tan Lines' } },
          ] } },
          { type: 'div', props: { style: { fontFamily: 'Archivo', fontSize: 21, color: palette.soft }, children: 'melanotanii.com' } },
        ] } },
      ],
    },
  };
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200, height: 630,
    fonts: [
      { name: 'Spectral', data: spectral, weight: 600, style: 'normal' },
      { name: 'SerifAlpha', data: alpha, weight: 600, style: 'normal' },
      { name: 'Archivo', data: archivo, weight: 600, style: 'normal' },
    ],
  });
  return Buffer.from(new Resvg(svg).render().asPng());
}

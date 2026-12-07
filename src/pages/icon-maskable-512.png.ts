import { Resvg } from '@resvg/resvg-js';
import { palette, pigments } from '../data/visual';

// The field can bleed under any OS mask. Both pale cuts fit inside the
// centred 40%-radius safe circle, including their four outer corners.
export function GET() {
  const bands = pigments.map((fill, index) =>
    `<rect x="${index * 86}" width="86" height="512" fill="${fill}"/>`,
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
    ${bands}
    <path d="M269 94h59v324h-59z M349 154h20v204h-20z" fill="${palette.paper}"/>
  </svg>`;
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
    headers: { 'Content-Type': 'image/png' },
  });
}

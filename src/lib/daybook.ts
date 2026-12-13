import { palette } from '../data/visual.ts';

// The disc and two pages share a 64-unit grid. The four-unit fold stays
// one pixel wide in the 16px favicon.
export const daybookPath = 'M32 4a12 12 0 1 1 0 24 12 12 0 1 1 0-24Z M4 24c11 0 19 4 26 11v22C21 50 15 47 4 47Z M60 24c-11 0-19 4-26 11v22c9-7 15-10 26-10Z';

// The maskable drawing has a larger disc, a wider fold and raised page
// shoulders. Keep every contour inside the 25.6-unit safe radius.
const maskablePath = [
  'M32 9a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19Z',
  'M11 25c8 0 14 4 19 10v18c-6-5-12-8-19-9Z',
  'M53 25c-8 0-14 4-19 10v18c6-5 12-8 19-9Z',
].join(' ');

export function daybookIcon(size: number, maskable = false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    <title>Tan Lines</title>
    <rect width="64" height="64" rx="${maskable ? 0 : 9}" fill="${palette.ink}"/>
    <path d="${maskable ? maskablePath : daybookPath}" fill="${palette.paper}"/>
  </svg>`;
}

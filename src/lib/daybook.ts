import { palette } from '../data/visual.ts';

// The disc and two pages share a 64-unit grid. The four-unit fold stays
// one pixel wide in the 16px favicon.
export const daybookPath = 'M32 4a12 12 0 1 1 0 24 12 12 0 1 1 0-24Z M4 24c11 0 19 4 26 11v22C21 50 15 47 4 47Z M60 24c-11 0-19 4-26 11v22c9-7 15-10 26-10Z';

export function daybookIcon(size: number, maskable = false) {
  // Scaling around the centre keeps both page tips within the mask safe zone.
  const transform = maskable ? 'translate(9.6 9.6) scale(.7)' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    <title>Tan Lines</title>
    <rect width="64" height="64" rx="${maskable ? 0 : 9}" fill="${palette.ink}"/>
    <path d="${daybookPath}" transform="${transform}" fill="${palette.paper}"/>
  </svg>`;
}

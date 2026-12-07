import { Resvg } from '@resvg/resvg-js';
import { daybookIcon } from '../lib/daybook';

export function GET() {
  const png = new Resvg(daybookIcon(512, true)).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}

import { daybookIcon } from '../lib/daybook';

export function GET() {
  return new Response(daybookIcon(64), { headers: { 'Content-Type': 'image/svg+xml' } });
}

import { palette } from '../data/visual';

// At 32px the fold spans three pixels, with an extra half pixel around the sun.
export function GET() {
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <title>Tan Lines</title>
    <rect width="32" height="32" rx="4.5" fill="${palette.ink}"/>
    <g fill="${palette.paper}">
      <circle cx="16" cy="8" r="6" stroke="${palette.paper}"/>
      <path d="M2 12Q10 12 14.5 17.5V28Q9 23.5 2 23.5Z M30 12Q22 12 17.5 17.5V28Q23 23.5 30 23.5Z"/>
    </g>
  </svg>`;
  return new Response(icon, { headers: { 'Content-Type': 'image/svg+xml' } });
}

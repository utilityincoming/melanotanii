import { palette } from '../data/visual';

export function GET() {
  const manifest = {
  "name": "Tan Lines · melanotanii.com",
  "short_name": "Tan Lines",
  "description": "The unvarnished history of Melanotan II and the melanocortin drug class.",
  "start_url": "/",
  "display": "standalone",
  "background_color": palette.paper,
  "theme_color": palette.paper,
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
};
  return Response.json(manifest, { headers: { 'Content-Type': 'application/manifest+json' } });
}

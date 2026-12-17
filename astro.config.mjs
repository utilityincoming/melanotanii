import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { collectionPages } from './scripts/collection-pages.mjs';

const entries = collectionPages();
const commercial = /\/(product|products|cart|shop|checkout|privacy-policy|refund-policy|lander|about-us|contact-us|shipping-policy|category|melatropin|my-account)(\/|$)/i;

export default defineConfig({
  site: 'https://melanotanii.com',
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel(),
  // The layout loads Analytics once. Serve its module from self under the site's CSP.
  vite: { build: { assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined } },
  integrations: [
    sitemap({
      filter: (page) => !commercial.test(page) && !page.includes('/og/'),
      serialize(item) {
        const entry = entries.get(new URL(item.url).pathname);
        if (entry?.draft || entry?.scheduled) return undefined;
        return entry ? { ...item, lastmod: entry.lastmod } : item;
      },
    }),
  ],
});

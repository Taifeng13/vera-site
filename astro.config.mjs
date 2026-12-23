// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import process from 'node:process';

// Production domain: senkpsy.ru. Set SITE_URL when building for production;
// the sitemap and canonical URLs need it.
const site = process.env.SITE_URL || 'https://www.senkpsy.ru';

export default defineConfig({
  site,
  output: 'static',
  // build.format 'file' reproduces the current site's URLs exactly
  // (index.html, individual-therapy.html, ...), so existing links keep working.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  fonts: [
    {
      name: 'Playfair Display',
      cssVariable: '--font-display',
      provider: fontProviders.fontsource(),
      weights: [500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Manrope',
      cssVariable: '--font-body',
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
});

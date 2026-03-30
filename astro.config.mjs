import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://powerstation.guide',
  integrations: [
    preact(),
    tailwind(),
    // sitemap() — disabled due to version incompatibility; static sitemap.xml in public/ is used instead
  ],
  output: 'static',
});

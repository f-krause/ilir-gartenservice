import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL ?? 'https://felixkrause.github.io';
const base = process.env.PUBLIC_BASE_PATH ?? '/ilir-gartenservice';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap()]
});

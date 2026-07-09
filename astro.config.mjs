import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL ?? 'https://www.ilir-gartenservice.com';
const base = process.env.PUBLIC_BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      // /leistungen and /kontakt are noindex redirect stubs — keep them out of the sitemap.
      filter: (page) => !/\/(leistungen|kontakt)\/?$/.test(page),
    }),
  ],
});

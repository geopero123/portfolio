// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Required for canonical URLs, OG tags and the sitemap to be absolute.
  site: 'https://madebygio.dev',

  integrations: [sitemap()],

  build: {
    // Emit /projects/foo/index.html so URLs have no trailing-slash ambiguity.
    format: 'directory'
  }
});

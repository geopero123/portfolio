// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Required for canonical URLs, OG tags and the sitemap to be absolute.
  site: 'https://madebygio.dev',

  // /ken is a private present, so it stays out of search.
  integrations: [sitemap({ filter: (page) => !page.includes('/ken/') })],

  // Fonts must stay real files: the site's font-src policy blocks inlined data: fonts.
  vite: { build: { assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined) } },

  build: {
    // Emit /projects/foo/index.html so URLs have no trailing-slash ambiguity.
    format: 'directory'
  }
});

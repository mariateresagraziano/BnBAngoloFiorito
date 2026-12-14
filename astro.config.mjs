// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import { defaultLang, languages, langs } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.bnbangolofiorito.com',
  integrations: [
    icon(),
    // sitemap-index.xml con le versioni linguistiche collegate (hreflang); esclusa la 404
    sitemap({
      i18n: { defaultLocale: defaultLang, locales: languages },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  // Foto di DatoCMS: scaricate e ottimizzate durante la build
  image: { domains: ['www.datocms-assets.com'] },
  i18n: {
    defaultLocale: defaultLang,
    locales: langs,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

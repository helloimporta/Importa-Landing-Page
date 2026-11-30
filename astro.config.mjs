// @ts-check
import { defineConfig } from 'astro/config';

import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import { defaultLocale, locales } from './src/i18n.ts';

// https://astro.build/config
export default defineConfig({
  adapter: node({ mode: 'standalone' }),
  site: process.env.SITE_URL || 'https://importa.pro',
  redirects: {
    '/legal': { status: 301, destination: '/en/legal/' },
    '/privacy': { status: 301, destination: '/en/privacy/' },
  },
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()]
  }
});

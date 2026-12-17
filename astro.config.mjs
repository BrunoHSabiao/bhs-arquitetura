// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: o site fica em https://brunnindogral.github.io/bhs-arquitetura/
// Para usar domínio próprio (ex.: bhsarquitetura.com.br), veja o README:
//   site: 'https://bhsarquitetura.com.br' e base: '/'
export default defineConfig({
  site: 'https://brunnindogral.github.io',
  base: '/bhs-arquitetura',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt-br',
        locales: { 'pt-br': 'pt-BR', en: 'en', es: 'es', it: 'it', fr: 'fr', el: 'el' },
      },
    }),
  ],
});

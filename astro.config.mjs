import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Dominio público: SITE_URL, o el de producción de Vercel, o el de la demo.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null) ||
  'https://automotriz-rojas-web.vercel.app';

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => !page.includes('/administrar') })],
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://automotrizrojas.cl',
  vite: {
    plugins: [tailwindcss()],
  },
});

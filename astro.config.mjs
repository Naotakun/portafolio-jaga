// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://naotakun.github.io/portafolio-jaga/',
  base: '/portafolio-jaga',
  vite: {
    plugins: [tailwindcss()],
  },
});

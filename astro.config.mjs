// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import netlify from '@astrojs/netlify/static'; // o functions si usás SSR

export default defineConfig({
  adapter: netlify(),
  integrations: [tailwind()],
});

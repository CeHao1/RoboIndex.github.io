import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fly-pigth.github.io',
  base: '/RoboIndex.github.io',
  integrations: [sitemap()],
  output: 'static',
});

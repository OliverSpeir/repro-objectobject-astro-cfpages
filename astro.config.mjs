// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import solidJs from '@astrojs/solid-js';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'cloudflare'
  }),
  integrations: [mdx(), solidJs()],
  trailingSlash: 'never',
    prefetch: {
    prefetchAll: true,
  },
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      external: ['node:crypto', 'node:path', 'node:fs/promises', 'node:url'],
    }
  },
});
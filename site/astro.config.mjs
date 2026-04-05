import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://claudecodeunlocked.com',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});

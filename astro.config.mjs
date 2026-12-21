import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { format: 'file' },
  outDir: './.build',
  compressHTML: false,
  devToolbar: { enabled: false }
});

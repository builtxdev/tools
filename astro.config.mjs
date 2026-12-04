// Local playground for working on the tools. The real pages live on builtx.dev/tools.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  srcDir: './playground',
  vite: { plugins: [tailwindcss()] },
});

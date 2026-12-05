import { defineConfig } from 'astro/config';

// Sitio estático: el HTML sale completo del build, sin JS obligatorio.
export default defineConfig({
  build: { inlineStylesheets: 'auto' },
});

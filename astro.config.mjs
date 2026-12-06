import { defineConfig } from 'astro/config';

// Sitio estático: el HTML sale completo del build, sin JS obligatorio.
// site: la dirección pública, para las URL canónicas, el sitemap y las vistas previas al compartir.
// Netlify define URL al publicar: es el dominio principal del sitio (si se conecta un dominio propio,
// pasa a ser ese, sin tocar nada acá). En desarrollo se usa localhost.
// format 'file': genera escribinos.html, que Netlify sirve en /escribinos sin redirigir a /escribinos/.
export default defineConfig({
  site: process.env.URL || 'http://localhost:4321',
  trailingSlash: 'never',
  build: { inlineStylesheets: 'auto', format: 'file' },
});

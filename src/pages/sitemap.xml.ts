import type { APIRoute } from 'astro';
import { paginas } from '../config/paginas';

/* Sitemap: lista las páginas que se pueden indexar. lastmod = fecha del build. */
export const GET: APIRoute = ({ site }) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .filter((p) => p.indexar)
    .map((p) => `  <url><loc>${new URL(p.ruta, site).href}</loc><lastmod>${hoy}</lastmod><priority>${p.prioridad.toFixed(1)}</priority></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

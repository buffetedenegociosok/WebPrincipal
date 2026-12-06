import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { paginas } from '../config/paginas';

/* llms.txt (llmstxt.org): resumen en texto plano para asistentes de IA (ChatGPT, Claude, Perplexity…).
   Les evita deducir quiénes somos a partir de un diseño animado. Todo sale de los textos de la página:
   si cambia el sitio, cambia esto. */
export const GET: APIRoute = ({ site: base }) => {
  const url = (r: string) => new URL(r, base).href;
  const body = `# ${site.nombre}

> ${site.nombre} es un ${site.seo.resumen}, Argentina. ${site.cinta}.

Creemos que las pymes que lograron un buen producto o servicio merecen tener a la tecnología como aliada para crecer. Trabajamos para pymes que ya tienen algo bueno y quieren que su presencia digital lo demuestre: que su cliente viva el producto o el servicio desde el celular, no solo que lo vea.

## Servicios

${site.seo.servicios.map((s) => `- **${s.nombre}**: ${s.descripcion}`).join('\n')}
- **Entornos digitales interactivos** (próximamente): experiencias para que el cliente viva el producto antes de comprarlo.

## Cómo trabajamos

1. Te escuchamos: interiorizamos el flujo por el que pasa tu cliente, sus sensaciones y frustraciones.
2. La diseñamos: entendemos el valor de tu producto y diseñamos una experiencia que se lo acerque a tu cliente.
3. La armamos: la construimos para que tu cliente la viva, no solo la lea.

## Páginas

${paginas.filter((p) => p.indexar).map((p) => `- [${p.nombre}](${url(p.ruta)}): ${p.resumen}`).join('\n')}

## Contacto

- Formulario: ${url('/escribinos')}
- Zona: ${site.ciudad}. Atendemos en español.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

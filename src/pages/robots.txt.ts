import type { APIRoute } from 'astro';

/* Buscadores y asistentes de IA: todos pueden leer el sitio.
   Los rastreadores de IA se nombran uno por uno para que quede explícito que son bienvenidos.
   Para no ceder contenido al entrenamiento de modelos pero seguir apareciendo en sus respuestas,
   cambiar "Allow: /" por "Disallow: /" solo en GPTBot, ClaudeBot, Google-Extended, Applebot-Extended y CCBot.
   En las vistas previas de Netlify se bloquea todo: solo se indexa el sitio publicado. */
const busquedaIA = ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'DuckAssistBot', 'MistralAI-User'];
const entrenamientoIA = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent'];

export const GET: APIRoute = ({ site }) => {
  const preview = !!process.env.CONTEXT && process.env.CONTEXT !== 'production';
  const body = preview
    ? 'User-agent: *\nDisallow: /\n'
    : [
        'User-agent: *',
        'Allow: /',
        '',
        '# Buscadores con IA (citan y enlazan el sitio en sus respuestas)',
        ...busquedaIA.map((b) => `User-agent: ${b}`),
        'Allow: /',
        '',
        '# Entrenamiento de modelos de IA',
        ...entrenamientoIA.map((b) => `User-agent: ${b}`),
        'Allow: /',
        '',
        `Sitemap: ${new URL('/sitemap.xml', site).href}`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

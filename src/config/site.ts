/** Único lugar para el nombre, el menú y los textos que se repiten. */
export const site = {
  nombre: 'Buffete',
  ciudad: 'CABA, Argentina',
  /* SEO y buscadores con IA. La descripción repite lo que la página dice (servicios de "Qué hacemos"):
     Google y los asistentes la usan como resumen y desconfían si no coincide con el contenido. */
  seo: {
    title: 'Buffete · Experiencias digitales para pymes que hacen algo bueno',
    description:
      'Rediseño de páginas web y consultoría de experiencia de marca digital para pymes de CABA. Diseñamos para que tu cliente viva tu producto o servicio desde el celular.',
    /* Una frase que dice qué es Buffete, para el H1 de la portada (lo leen buscadores y lectores de pantalla). */
    resumen: 'estudio de experiencias digitales para pymes de CABA',
    imagen: '/og.jpg',           // 1200 × 630, vista previa al compartir el enlace
    imagenAlt: 'Buffete: experiencias digitales para pymes que hacen algo bueno. Grabado de Newton descomponiendo la luz con un prisma.',
    servicios: [
      { nombre: 'Rediseño de páginas web', descripcion: 'Tomamos la web que ya tenés y la volvemos clara, cálida y pensada para el celular. Incluye diagnóstico, diseño y desarrollo.' },
      { nombre: 'Consultoría de experiencia de marca digital', descripcion: 'Miramos cada lugar donde tu cliente te encuentra, de la web a los mensajes, y definimos qué tiene que sentir en cada uno. Incluye auditoría, recorrido del cliente y estrategia.' },
    ],
    /* CONFIRMAR: perfiles públicos (Instagram, LinkedIn…). Sumarlos ayuda a Google y a las IAs a reconocer la marca. */
    perfiles: [] as string[],
  },
  /* Los tres botones del encabezado (modelo 1). Rutas absolutas: sirven desde cualquier página.
     Portafolio y Escribinos tienen página propia. CONFIRMAR: Menú (todavía sin desplegable) sigue yendo a Cómo. */
  menu: [
    { label: 'Portafolio', href: '/portafolio' },
    { label: 'Menú', href: '/#como' },
    { label: 'Escribinos', href: '/escribinos' },
  ],
  /* Texto que corre al pie del héroe (modelo 1). */
  cinta: 'Diseño una experiencia para que tu cliente la viva, no solo la vea',
};

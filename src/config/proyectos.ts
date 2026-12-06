/** Proyectos del portafolio (/portafolio). El orden de la lista es el orden del carrusel.
 *  CONFIRMAR: todo lo que está entre corchetes es un lugar reservado; se reemplaza por datos reales de cada caso.
 *  imagen: ruta dentro de /public (por ejemplo '/proyectos/nombre.webp'), proporción 2:1, mínimo 2432 × 1216.
 *  Sin imagen se ve un panel de color con la leyenda "Imagen del proyecto" (o la de leyenda). */
export type Proyecto = {
  id: string;            // va en la URL: /portafolio#<id>
  nombre: string;
  rubro: string;
  experiencia: string;
  resultado: string;
  texto: string;         // dos líneas como máximo en escritorio
  imagen?: string;
  imagenMovil?: string;  // opcional, para pantallas de menos de 1024 px: proporción 4:3, mínimo 1216 × 912 (ahí el panel es 4:3 y la 2:1 se recorta por los costados)
  alt?: string;          // obligatorio si hay imagen: qué se ve, no "captura de pantalla"
  caso?: string;         // destino del botón: una URL externa dice "Ver el sitio" y abre en pestaña nueva; una interna, "Ver el caso". Sin destino no hay botón
  tinte: string;         // fondo del panel mientras no haya imagen
  boton?: string;        // texto propio del botón (si no, "Ver el sitio" o "Ver el caso")
  leyenda?: string;      // texto del panel sin imagen (si no, "Imagen del proyecto")
  demo?: string;         // sitio que se puede usar dentro del panel (solo escritorio). Solo si el sitio permite mostrarse en otra página (sin X-Frame-Options ni frame-ancestors)
};

export const proyectos: Proyecto[] = [
  {
    id: 'vandu',
    nombre: 'Vandú',
    rubro: 'Comunidad de F1 · CABA',
    experiencia: 'Comunidad con eventos en vivo',
    resultado: '[Dato real del caso]',
    texto: 'Una comunidad para ver cada Gran Premio en pantalla grande. La web cuenta el domingo vuelta a vuelta y lleva a sumarse a la grilla.',
    imagen: '/proyectos/vandu.webp',
    imagenMovil: '/proyectos/vandu-movil.webp',
    alt: 'Portada de Vandú en escritorio: el título "Se apagan las luces. ¿Estás?" sobre fondo azul noche, el botón "Sumarme a la grilla 2027" y una foto de vasos con el logo 22 y papas fritas en la barra.',
    caso: 'https://vandu22.vercel.app',
    demo: 'https://vandu22.vercel.app',
    tinte: '#001B48',
  },
  /* Cierre del carrusel: invita a ser el próximo proyecto y lleva a Escribinos. */
  {
    id: 'el-tuyo',
    nombre: '¿El próximo? Es el tuyo.',
    rubro: 'Excelencia',
    experiencia: 'La más creativa de la historia',
    resultado: 'Tus clientes atraviesan una experiencia real, ligada a lo que vendés.',
    texto: 'Un diseño pensado para crear una experiencia y vender tu producto o servicio agregándole valor.',
    caso: '/escribinos',
    boton: 'Escribinos',
    leyenda: 'Tu proyecto, acá',
    tinte: '#6B2BFF',
  },
];

/** false mientras quede algún dato entre corchetes: la página no se indexa ni entra al sitemap,
 *  para que Google y las IAs no guarden textos de relleno. Se vuelve true sola al completar los casos. */
export const portafolioListo = proyectos.every((p) =>
  ![p.nombre, p.rubro, p.resultado, p.texto].some((t) => t.includes('[')));

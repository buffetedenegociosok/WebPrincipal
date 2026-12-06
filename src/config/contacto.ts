/** Flujo "Escribinos" (/escribinos): textos y opciones de las 4 fases.
 *  Diseño: lienzo Golden Circle, tablero "Contacto" (página 1). */
export const contacto = {
  /* Envío: Netlify Forms. Netlify detecta el formulario "contacto" al publicar, guarda cada mensaje
     y avisa por mail (el destinatario se configura en el panel de Netlify, no acá).
     El mensaje se manda desde la página, sin abrir ninguna app de la persona. En desarrollo el envío se simula. */
  formulario: 'contacto',
  /* CONFIRMAR: plazo de respuesta que se promete en la pantalla final. */
  plazo: '[en menos de 48 h hábiles]',
  maxMensaje: 600,

  fases: ['Tu negocio', 'Qué necesitás', 'Tu mensaje', 'Tus datos'],
  preguntas: [
    { titulo: '¿Qué tipo de negocio tenés?', ayuda: 'Elegí la que más se parezca. No hace falta que sea exacta.' },
    { titulo: '¿En qué te podemos ayudar?', ayuda: 'Podés marcar más de una. Si no sabés, también vale.' },
    { titulo: 'Contanos qué hacés', ayuda: 'Con dos o tres líneas alcanza. Si preferís, lo hablamos después.' },
    { titulo: '¿A dónde te escribimos?', ayuda: 'Revisá lo que nos contaste y dejanos tu email para responderte.' },
  ],
  negocios: [
    { label: 'Vendo productos', ayuda: 'Tienda, catálogo, envíos' },
    { label: 'Ofrezco servicios', ayuda: 'Turnos, reservas, consultas' },
    { label: 'Productos y servicios', ayuda: 'Vendés y también atendés' },
    { label: 'Otra cosa', ayuda: 'Lo contás en la fase 3' },
  ],
  /* Los mismos servicios de "Qué hacemos" (What.astro). El último excluye a los demás. */
  servicios: [
    { label: 'Rediseño de páginas web', ayuda: 'Tu web, clara y pensada para el celular' },
    { label: 'Consultoría de experiencia de marca digital', ayuda: 'Qué siente tu cliente en cada lugar' },
    { label: 'Entornos digitales interactivos', ayuda: 'Que viva tu producto antes de comprarlo' },
    { label: 'Todavía no lo sé', ayuda: 'Lo pensamos juntos' },
  ],
};

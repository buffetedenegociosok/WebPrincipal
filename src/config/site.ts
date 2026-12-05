/** Único lugar para el nombre, el menú y los textos que se repiten. */
export const site = {
  nombre: 'Buffete',
  ciudad: 'CABA, Argentina',
  seo: {
    title: 'Buffete · Experiencias digitales para pymes que hacen algo bueno',
    description:
      'Diseñamos una experiencia para que tu cliente viva tu producto o servicio desde el celular: catálogo con pago y envío, o reserva online con seña. Pymes de CABA.',
  },
  /* Los tres botones del encabezado (modelo 1). */
  menu: [
    { label: 'Por qué', href: '#porque' },
    { label: 'Cómo', href: '#como' },
    { label: 'Servicios', href: '#que' },
  ],
  /* Canal de contacto (mailto: o WhatsApp). Vacío = el botón queda sin destino (#contacto) hasta diseñar el flujo. CONFIRMAR */
  contacto: '',
  /* Texto que corre al pie del héroe (modelo 1). */
  cinta: 'Diseño una experiencia para que tu cliente la viva, no solo la vea',
};

/** Páginas públicas: alimentan sitemap.xml y llms.txt. Al sumar una página, agregarla acá. */
import { portafolioListo } from './proyectos';

export const paginas = [
  { ruta: '/', nombre: 'Inicio', resumen: 'Qué nos mueve, cómo trabajamos y qué hacemos.', prioridad: 1, indexar: true },
  { ruta: '/escribinos', nombre: 'Escribinos', resumen: 'Formulario de contacto en cuatro preguntas cortas; respondemos por email.', prioridad: 0.8, indexar: true },
  { ruta: '/portafolio', nombre: 'Portafolio', resumen: 'Proyectos realizados para pymes, uno por vez.', prioridad: 0.7, indexar: portafolioListo },
];

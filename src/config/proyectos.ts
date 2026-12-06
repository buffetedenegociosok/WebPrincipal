/** Proyectos del portafolio (/portafolio). El orden de la lista es el orden del carrusel.
 *  CONFIRMAR: todo lo que está entre corchetes es un lugar reservado; se reemplaza por datos reales de cada caso.
 *  imagen: ruta dentro de /public (por ejemplo '/proyectos/nombre.webp'), proporción 2:1, mínimo 2432 × 1216.
 *  Sin imagen se ve un panel de color con la leyenda "Imagen del proyecto". */
export type Proyecto = {
  id: string;            // va en la URL: /portafolio#<id>
  nombre: string;
  rubro: string;
  experiencia: 'Catálogo con pago y envío' | 'Reserva online con seña';
  resultado: string;
  texto: string;         // dos líneas como máximo en escritorio
  imagen?: string;
  alt?: string;          // obligatorio si hay imagen: qué se ve, no "captura de pantalla"
  caso?: string;         // destino de "Ver el caso"; sin destino el botón no se muestra
  tinte: string;         // fondo del panel mientras no haya imagen
};

export const proyectos: Proyecto[] = [
  {
    id: 'proyecto-1',
    nombre: '[Nombre del proyecto 1]',
    rubro: '[Rubro · barrio]',
    experiencia: 'Catálogo con pago y envío',
    resultado: '[Dato real del caso]',
    texto: '[Qué vendía, qué cambió y cómo lo vive hoy su cliente desde el celular.]',
    tinte: '#2B1A5C',
  },
  {
    id: 'proyecto-2',
    nombre: '[Nombre del proyecto 2]',
    rubro: '[Rubro · barrio]',
    experiencia: 'Reserva online con seña',
    resultado: '[Dato real del caso]',
    texto: '[El problema del turno, la seña y cómo reserva hoy su cliente en tres toques.]',
    tinte: '#2F3A12',
  },
  {
    id: 'proyecto-3',
    nombre: '[Nombre del proyecto 3]',
    rubro: '[Rubro · barrio]',
    experiencia: 'Catálogo con pago y envío',
    resultado: '[Dato real del caso]',
    texto: '[Para quién es, qué decidimos y por qué. Una idea por línea.]',
    tinte: '#26262E',
  },
];

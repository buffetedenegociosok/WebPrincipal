# NewtonPrisma — componente para Astro

Ilustración animada: la luz entra por la derecha, pega en el prisma y se abre en franjas violeta (#6B2BFF) y lima (#C6FF3D) hasta el biombo. Todo sobre una hoja arrancada de un libro, con fondo transparente.

## Instalación

1. Copiá la carpeta `newton-prisma` dentro de `src/components/` de tu proyecto:

   ```
   src/components/newton-prisma/
   ├── NewtonPrisma.astro
   ├── assets/          ← las 6 capas en WebP (1380 px y 900 px)
   └── extras/          ← imagen fija opcional (no la usa el componente)
   ```

2. Usalo en cualquier página o layout:

   ```astro
   ---
   import NewtonPrisma from '../components/newton-prisma/NewtonPrisma.astro';
   ---
   <NewtonPrisma />
   ```

No necesita dependencias ni integraciones: solo Astro (probado con Astro 7; funciona desde Astro 3).

## Opciones

| Prop     | Por defecto | Qué hace |
|----------|-------------|----------|
| `loop`   | `false`     | Sin `loop`: se reproduce una vez al entrar en pantalla y queda encendida (con el polvo flotando y la luz respirando). Con `loop`: repite el ciclo completo cada 8 s. |
| `eager`  | `false`     | Carga las imágenes de inmediato. Usalo si el bloque está arriba de todo en la página (hero). |
| `alt`    | descripción de la escena | Texto alternativo para lectores de pantalla. |
| `sizes`  | `(min-width: 1380px) 1380px, 100vw` | Ajustalo si el bloque ocupa menos ancho que la pantalla, para que el navegador baje la versión de 900 px. Ej.: `sizes="(min-width: 900px) 50vw, 100vw"`. |
| `class`  | —           | Clase propia para posicionarlo o limitar su ancho. |

Ejemplos:

```astro
<NewtonPrisma loop />
<NewtonPrisma eager class="hero-ilustracion" />
```

## Cómo se comporta

- **Ancho:** ocupa el 100 % del contenedor (máximo 1380 px) y mantiene la proporción 1380 × 937. No hace falta darle alto.
- **Arranque:** la animación empieza cuando el bloque entra en pantalla, y se pausa sola cuando sale, para ahorrar batería.
- **Movimiento reducido:** si la persona tiene activado "reducir movimiento" en su sistema, se muestra la escena completa sin animar.
- **Sin JavaScript:** también se ve la escena completa, quieta.
- **View Transitions / `<ClientRouter />`:** compatible.
- **Peso:** unos 615 KB en pantallas grandes y unos 285 KB en celulares (versión de 900 px). Las imágenes van con hash en el nombre, así que el navegador las guarda en caché.

## Orden de capas (por si querés tocar el CSS)

De abajo hacia arriba: `fondo` → `reflejo` (screen) → `espectro` → `impacto` → `polvo` (screen) → `rayo`.
Las capas `espectro` e `impacto` ya traen la mezcla con el fondo aplicada: no las muevas respecto de él.

## Extra

`extras/fotograma-estatico.webp` es la escena completa en una sola imagen. Sirve para redes sociales, una vista previa al compartir el enlace (og:image) o un lugar donde no quieras animación.

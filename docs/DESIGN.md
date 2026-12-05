# Design System — Buffete de negocios digitales (nombre por definir)

Estado: v0, borrador. Todo es hipótesis hasta que alguien pague una seña. Vista previa en vivo: `designs/design-system-20261122/preview.html`.

## Product Context
- **What this is:** presencia digital de un buffete de negocios digitales que ayuda a pymes argentinas a ordenar pedidos o turnos que hoy llegan por WhatsApp e Instagram, con cobro online. Se vende con seña paga antes de construir.
- **Who it's for:** dueños y dueñas de pymes de CABA que venden productos o servicios por mensaje y no tienen un canal propio para recibir y cobrar. Llegan desde el celular, por un link en un mensaje directo.
- **Space/industry:** servicios digitales para pymes (estudios y agencias boutique, partners de Tiendanube, freelancers).
- **Project type:** marketing site de una sola página, formulario de diagnóstico, tarjeta de oferta y plantillas de entregables.
- **Memorable thing:** orden con impacto. Se nota desde el primer segundo y se lee con claridad.

## Aesthetic Direction
- **Direction:** híbrido suizo-editorial, "un diario suizo con volumen". Orden y seriedad de lo editorial, impacto visual del estilo suizo.
- **Decoration level:** intencional. Filetes finos, secciones numeradas, bloques de color pleno. Sin texturas, sin gradientes, sin sombras decorativas.
- **Mood:** serio y cercano a la vez. Se siente firme (estructura), útil (cifras y claridad) y lindo (color y movimiento).
- **Arquetipos (peso visual):** Sabio 60% (base seria, claridad, criterio), Cuidador 25% (tono, microcopy, estados, animaciones suaves), Mago 15% (acentos, bloques de color, llamados a la acción).
- **Anti frialdad:** si algo se siente frío se resuelve con color, escala o movimiento, no con adornos.
- **Reference sites (mirados el 2026-11-22):** mejordigital.com.ar (héroe oscuro con foto, Poppins y Source Sans 3, botón lima-amarillo apagado, bloques violeta oscuro) y daniladigital.com.ar (modo oscuro, Figtree y Plus Jakarta Sans, palabras clave en cursiva serif). Ninguno usa titulares a escala de póster ni estructura de diario: ahí está la diferencia. Mejor Digital comparte parte del territorio violeta y lima, con tonos más apagados.

## Typography
Máximo 2 familias, elegidas por el usuario. Estilo "Swiss editorial revival": una sans neutra y apretada para títulos y texto, y una serif editorial que solo aparece en tamaños grandes. Cambiada el 2026-12-04 (antes Bricolage Grotesque más Syne).
- **Display/Hero y títulos:** Hanken Grotesk, peso 600, tracking -0.045em, interlineado 0.92. Titulares grandes alineados a la izquierda. Es la grotesca neutra del sistema: sobria y fácil de leer.
- **Body y UI:** Hanken Grotesk, pesos 400 y 500, interlineado 1.55. Etiquetas: 600, mayúsculas, 12 px, espaciado .12em. Numeración chica (01, 02) también en Hanken.
- **Voz y decoración:** Newsreader (regular e itálica). Para la palabra resaltada del titular (itálica, a 1.1em), la bajada, las cifras grandes, los precios, los títulos de "Firme, útil y lindo" y las citas. Tiene eje de tamaño óptico (6 a 72), así que se adapta al tamaño.
- **Regla de accesibilidad:** la serif solo va en texto grande (desde 1.35rem). El texto chico, los botones y los campos van siempre en Hanken Grotesk.
- **Data/Tables:** Hanken Grotesk. Cifras destacadas en Newsreader.
- **Code:** no aplica.
- **Loading:** `https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@100..900&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&display=swap` (verificado). Para producción conviene alojarlas propias.
- **Probadas y descartadas:** Archivo e Instrument Serif; Bricolage Grotesque más Syne (la mezcla elegida antes); Fraunces, Unbounded, Schibsted Grotesk con Source Serif 4, y Geist con Bodoni Moda (los trazos finos de Bodoni cuestan en textos chicos).
- **Excluidas a propósito:** Inter, Inter Tight, Poppins, Space Grotesk (sobreusadas) y las tipografías de los estudios relevados (Poppins, Source Sans 3, Figtree, Plus Jakarta Sans).
- **Scale:**
  | Nivel | Tamaño | Uso |
  |---|---|---|
  | Display | `clamp(3rem, 12.5vw, 8.5rem)` | Titular de héroe, Hanken 600; la palabra resaltada va en Newsreader itálica a 1.1em |
  | Cifra grande | `clamp(5rem, 21vw, 14rem)` | Números protagonistas en bloques de color, Newsreader 400 |
  | H1 | `clamp(2.5rem, 8vw, 6rem)` | Titulares de sección |
  | H2 | `clamp(1.9rem, 5vw, 3.4rem)` | Subtítulos grandes, Hanken 600 |
  | H3 | `1.25rem` a `1.5rem` | Títulos de pasos y tarjetas, Hanken 600 |
  | Bajada | `clamp(1.35rem, 2.8vw, 1.9rem)` | Newsreader 400 |
  | Body | `1.0625rem` | Lectura, Hanken |
  | Small | `0.875rem` a `0.9375rem` | Apoyo |
  | Micro | `0.75rem` | Etiquetas |

## Color
- **Approach:** base neutra con dos acentos usados en bloques y en una palabra por titular. Un acento principal por vista.
- **Regla central:** cada acento va solo sobre el fondo donde se lee. Lima nunca como texto sobre blanco. Violeta base (#6B2BFF) nunca como texto sobre gris oscuro.
- **Tokens, modo claro (`:root`, `[data-theme="light"]`):**
  `--bg #FFFFFF`, `--surface #F6F6F8`, `--border #E4E4E9` (divisores decorativos), `--border-input #8B8B96`, `--text #0B0B0B`, `--text-2 #5B5B66`, `--cta #6B2BFF`, `--on-cta #FFFFFF`, `--highlight #C6FF3D`, `--on-highlight #0B0B0B`, `--link #6B2BFF`, `--focus #6B2BFF`.
- **Tokens, modo oscuro (`[data-theme="dark"]`, y `prefers-color-scheme` si no hay elección manual):**
  `--bg #16161A`, `--surface #1E1E24`, `--border #2E2E36`, `--border-input #6E6E7A`, `--text #F4F4F6`, `--text-2 #A8A8B3`, `--cta #C6FF3D`, `--on-cta #0B0B0B`, `--highlight #6B2BFF`, `--on-highlight #FFFFFF`, `--link #A78BFF`, `--focus #C6FF3D`.
- **Semantic (texto):** claro: success #0F7B3F, warning #8A5300, error #C62828, info #6B2BFF. Oscuro: success #5FD38D, warning #F5B544, error #FF7A70, info #A78BFF.
- **Roles por modo:** la acción principal es violeta con texto blanco en claro y lima con texto oscuro en oscuro. El resaltador es lima con texto negro en claro y violeta con texto blanco en oscuro. Los bloques a pantalla completa usan `--cta` de fondo y `--on-cta` de texto.
- **Contrastes medidos (fórmula WCAG 2, 2026-11-22):** texto principal 19,7 (claro) y 16,4 (oscuro); texto secundario 6,7 y 7,7; blanco sobre violeta 6,2; negro sobre lima 16,7; link violeta 6,2 (claro) y A78BFF 6,7 (oscuro); bordes de campo 3,4 y 3,6 (mínimo 3 para componentes). Colores de estado entre 5,4 y 9,9.
- **No usar:** lima como texto sobre blanco (1,2), violeta base como texto sobre gris oscuro (2,9), gradientes, negro puro como fondo del modo oscuro.
- **Dark mode:** rediseñado, no invertido. Fondo gris oscuro #16161A y las superficies suben de claridad.

## Spacing
- **Base unit:** 8 px.
- **Density:** amplia. Mucho aire.
- **Scale:** 2xs(2) xs(4) sm(8) md(16) lg(24) xl(32) 2xl(48) 3xl(64). Secciones: `clamp(3rem, 8vw, 7rem)`.

## Layout
- **Approach:** grilla disciplinada de 12 columnas con asimetría deliberada (por ejemplo, la bajada arranca en la columna 6).
- **Grid:** 4 columnas en móvil, 8 en tableta, 12 desde 861 px. Gutter `clamp(.75rem, 2vw, 1.5rem)`.
- **Max content width:** 1280 px. Los bloques de color van a sangre.
- **Border radius:** bloques y tarjetas 0, controles 6 px, etiquetas 9999 px. Nada de esquinas redondeadas uniformes.
- **Estructura editorial:** secciones numeradas (01, 02, 03), filetes de 2 px entre bloques, bajadas bajo los titulares, cifras con pie de dato, citas destacadas.
- **Móvil primero:** el titular gigante tiene que caber sin desbordar. Botón fijo "Quiero mi diagnóstico" abajo, ancho completo. Áreas táctiles de al menos 44 px (controles de 48 px).

## Motion
- **Approach:** intencional. Una animación protagonista por pantalla (el héroe). El resto, sutil.
- **Easing:** `cubic-bezier(.2, .7, .2, 1)` para entradas, ease-out en general.
- **Duration:** micro 100 ms, short 200 ms, medium 300 a 400 ms, long hasta 600 a 800 ms solo en el héroe.
- **Patrones:** titular que entra por línea, resaltador que se pinta de izquierda a derecha, contadores que suben hasta la cifra, botón que se rellena con el color del resaltador al pasar el cursor.
- **Reduced motion:** con `prefers-reduced-motion` todo aparece estático.
- **No hacer:** parallax pesado ni efectos que castiguen el celular.

## Accessibility
- Contraste AA en ambos modos, medido y reportado. Titulares grandes también con AA.
- Anillo de foco visible de 3 px con `--focus`, con 3 px de separación.
- Estados completos: hover, foco, activo, deshabilitado, carga, error.
- No usar solo el color para comunicar algo.

## Voice
Español rioplatense, voseo, sentence case, sin signos de exclamación de más. Cálido y directo. Errores que dicen qué pasó y qué hacer ("Falta algún número. Ponelo con código de área y te escribimos."). Estados vacíos como invitación, no como disculpa.

## No hacer
Gradientes decorativos, más de dos colores de acento, testimonios o casos inventados (todavía no hay clientes), muro de logos inventado, fotos de stock genéricas, estadísticas inventadas, diseño de portal de noticias (se usan los recursos editoriales, no el layout), texto de color donde no se lee.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-11-22 | Sistema inicial creado con /design-consultation | Parte del brief `prompt-ui-kit-hibrido.md`, la paleta medida y el relevamiento de dos estudios argentinos |
| 2026-11-22 | Frase de lo memorable: "orden con impacto" | Elegida por el usuario |
| 2026-11-22 | Archivo más Instrument Serif; se descartan Inter Tight y Hanken Grotesk | Inter Tight es de la familia Inter (sobreusada); máximo 2 familias, el cuerpo va en Archivo |
| 2026-11-22 | Sin reseñas ni muro de logos | No hay clientes todavía; la confianza se apoya en cifras de la oferta, método y garantía |
| 2026-11-22 | Colores de estado, escala de espaciado, radios y grilla elegidos por el agente y medidos | No venían del brief; el usuario los vio en la vista previa |
| 2026-11-22 | Vista previa en HTML en lugar de mockups con IA | El generador de imágenes necesita una clave de OpenAI y no está configurada |
| 2026-11-22 | Tipografía cambiada a Bricolage Grotesque (títulos y cuerpo) más Syne (decoración); salen Archivo e Instrument Serif | El usuario no estaba conforme con la tipografía de títulos y decoración y pidió una decoración gráfica que llame la atención. Se probaron Fraunces, Bricolage, Syne y Unbounded; eligió la mezcla Bricolage más Syne (ver `designs/tipografia-20261122/`) |
| 2026-11-22 | Cuerpo y botones pasan de Archivo a Bricolage | Para quedar en 2 familias, como pedía el brief. Revisado en capturas, sin prueba de lectura larga |
| 2026-12-04 | Tipografía cambiada a Hanken Grotesk (títulos y texto) más Newsreader (voz y decoración); salen Bricolage Grotesque y Syne | El usuario pidió el estilo "Swiss editorial revival" con máximo dos familias y la opción más recomendada y de mejor accesibilidad. Se compararon Hanken más Newsreader, Schibsted más Source Serif 4, y Geist más Bodoni Moda; eligió la primera |
| 2026-12-04 | La serif solo va en tamaños grandes (desde 1.35rem) | Accesibilidad: el texto chico, los botones y los campos quedan siempre en la sans |

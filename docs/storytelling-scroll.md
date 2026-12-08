# Scroll storytelling — plan de animación

*2026-12-05. Se ejecuta por pasos; cada paso se revisa antes de seguir.*

## 1. El hilo de la historia

La tesis está en la cinta: **"que tu cliente la viva, no solo la vea"**. Cada sección es un capítulo de esa frase:

| Capítulo | Sección | Lo que cuenta | Pregunta que deja abierta |
| --- | --- | --- | --- |
| Promesa | Hero (cinta) | Ver no alcanza: hay que vivirlo | ¿Por qué importa? |
| Creencia + problema | Porque + Productos/Servicios | Tenés algo bueno; cuando no se vive, perdés | ¿Y cómo se arregla? |
| Método | Nos enfocamos en conocerte + Cómo | Escuchar → diseñar → armar | ¿Qué me llevo concretamente? |
| Oferta | Qué hacemos + CTA | Tres servicios, uno que viene | Contanos qué hacés |
| Cierre | Footer + Newton | Una luz se abre en espectro: tu producto, vivido | (vuelve al principio) |

Regla: **cada sección termina con una tensión y la siguiente arranca resolviéndola.** La animación tiene que hacer visible esa costura, no esconderla.

## 2. Tres conectores que atraviesan toda la página

1. **El violeta que crece.** El violeta es el color de "nosotros". Ocupa 2 columnas en Porque, se expande a todo el ancho en Cómo y vuelve a ser un acento (resaltados) en Qué hacemos. El crecimiento se liga al scroll: el usuario ve que el mismo bloque "toma la palabra".
2. **La línea de 2 px.** Ya es parte del sistema (título de Porque, pie de las tarjetas, pasos, filas de servicios). Cada una se dibuja de izquierda a derecha al entrar. Es el hilo literal que une capítulos (Gestalt: continuidad).
3. **La palabra resaltada llega última.** En cada sección la frase entra primero y el resaltado (`.hl`, `em`) se pinta después. El ojo termina siempre en la idea clave: aliada → a todos lados → a medida → interactivos → lo pensamos juntos (efecto Von Restorff, con un solo resaltado por pantalla).

Además: **el menú marca dónde estás** (Por qué / Cómo / Servicios pasa a lima). Es el índice de la historia y da orientación sin agregar nada nuevo.

## 3. Sección por sección

### Paso 1 — Hero → Porque
- **Entrada del hero:** la cinta sube desde abajo con máscara (600 ms, ease-out-expo) al cargar. Sólo una vez.
- **Conector:** al hacer scroll, la cinta se acelera levemente y baja su opacidad, mientras el bloque violeta de Porque sube como un telón (clip-path ligado al scroll).

### Paso 2 — Porque (creencia y problema)
- "Porque" entra con máscara; la línea bajo el título se dibuja.
- La creencia entra en 2–3 líneas escalonadas (70 ms); **"aliada"** recibe el fondo violeta al final (barrido scaleX desde la izquierda, 400 ms).
- Tarjetas lima: Productos y luego Servicios (escalonadas 120 ms). Primero la promesa (texto serif); el `em` aparece último.
- **La línea del pie** de Productos y Servicios se dibuja después de la promesa (sin leyenda: "Cuando no pasa" se sacó a pedido del usuario).
- La columna de puntos ya reacciona al mouse; no se toca.

### Paso 3 — Porque → Cómo
- **Conector principal:** el violeta de Porque (columnas 1–2) se expande al ancho completo en la banda de Cómo, ligado al scroll. "Nos enfocamos en conocerte" llega después de Productos y Servicios.

### Paso 4 — Cómo (método)
- "Cómo creamos / y diseñamos / a medida": tres líneas que suben con máscara; **"a medida"** se pinta en lima al final.
- Los pasos 01 → 02 → 03 se revelan en secuencia: primero la línea, luego el número serif, luego título y texto. Es un proceso: tiene que leerse como uno (posición serial).

### Paso 5 — Cómo → Qué hacemos
- **Conector:** la línea del paso 03 ("para que la viva, no solo la lea") continúa en la primera línea de la lista de servicios. Las líneas de las filas se dibujan una tras otra: el método se convierte en oferta.

### Paso 6 — Qué hacemos + CTA (el pico)
- Título y deck; **"lo demuestre"** aparece último.
- Filas: línea → etiqueta → título → texto, escalonadas. "Lo que viene" entra con su etiqueta lima e **"interactivos"** resaltado.
- CTA: "Contanos qué hacés." entra y después **"Lo pensamos juntos."** El botón entra al final y tiene feedback al apretar (`scale(.97)` en `:active`, flecha que se mueve 4 px en hover).

### Paso 7 — Cierre
- La cinta vuelve a entrar como en el hero: se cierra el círculo (regla del pico y el final).
- Newton: el grabado entra con fade + escala .96 → 1 la primera vez que se ve. Ya tiene su propia animación interna; no se agrega más.

## 4. Reglas técnicas

| Tema | Decisión |
| --- | --- |
| Motor | Sin librerías. `IntersectionObserver` para las entradas (se disparan una vez). CSS scroll-driven (`animation-timeline: view()`) para los conectores ligados al scroll, dentro de `@supports`; sin soporte, el conector queda en su estado final. |
| Propiedades | Sólo `transform`, `opacity` y `clip-path`. Nada de animar alto, ancho ni márgenes. |
| Easing | Entradas: ease-out-quart / expo. Movimiento ligado al scroll: `linear` (lo maneja el scroll). Hover: `ease`. Nunca ease-in. |
| Duración | Es marketing: 500–700 ms en titulares, 400 ms en resaltados, 200 ms en hover y botones. Escalonado de 60–120 ms. |
| Repetición | Las entradas no se repiten al volver a subir: leer dos veces la misma animación cansa. |
| Sin JS | El contenido se ve completo. Los estados ocultos sólo existen bajo `html.js` y `prefers-reduced-motion: no-preference`. |
| Movimiento reducido | Sin animaciones de entrada ni conectores: todo visible de entrada. La cinta ya tiene pausa (WCAG 2.2.2). |
| Táctil | Los hover sólo en `@media (hover: hover) and (pointer: fine)`. |
| Scroll-jacking | No. No se fija ni se secuestra el scroll; la persona controla el ritmo. |

## 5. Hecho (2026-12-05)

- **Hero:** sin animación de entrada, decisión del usuario. Botones más suaves: el relleno sube desde abajo en el menú y en "Escribinos", la flecha avanza 4 px y los botones ceden al apretar (`scale(.97)`). Los hover sólo aplican con mouse.
- **Porque:** escena con tramo fijo de 210svh en escritorio (≥1024 × 720); el usuario la pidió más lenta, y después que se quede un poco más. La columna lima está de fondo desde el principio. Orden: columna Porque → "aliada" → Productos → Servicios, y en cada tarjeta la línea de 2 px (sin leyenda), y al final suben las fotos. Todo termina en .84: el último tramo queda quieto, y la ruedita sigue con tope hasta que la escena sale entera, para que el paso a Cómo sea tranquilo. En celular, tableta y pantallas bajas cada bloque entra una vez.
- **Motor:** `src/scripts/scene.ts` + `data-t="desde,hasta"` + `--t` registrada en `base.css`. Sirve para las próximas escenas.
- **Punto de control:** git, tag `punto-porque` (hero + Porque). Para volver: `git checkout punto-porque -- src`.
- **Cómo:** escena con tramo fijo de 120svh. "Nos enfocamos en conocerte" sube → la franja violeta entra de derecha a izquierda (pedido del usuario) → las tres líneas suben con máscara → "a medida" se pinta en lima → pasos 01, 02 y 03 (primero la línea, después el texto).
- **Qué hacemos (2026-12-07, pedido del usuario):** escena con tramo fijo de 100svh, el más corto, para no demorar el contacto. Sólo queda fija si la sección entra entera en la pantalla (hoy: 1920×1080 en adelante); en notebooks de 1024–1440 de ancho mide más que la pantalla y queda en modo reveal. Título con máscara → deck ("lo demuestre" al final) → filas (línea y después texto; la línea de cierre con la última) → "interactivos" → "Contanos qué hacés." → "Lo pensamos juntos." → botón.
- **Tope de velocidad** (pedido del usuario: con scroll brusco no se apreciaba): las animaciones de escena avanzan como mucho 1100 px de recorrido por segundo (`scene.ts`, `MAX_PX_PER_S`); dentro de las escenas fijas la ruedita y el trackpad tienen el mismo tope y una cola de media pantalla (`scroll-cap.ts`). Teclado, barra y tacto no se tocan. Esto reemplaza la regla "sin scroll-jacking" de la sección 4, sólo dentro de las escenas fijas.
- Interludios con frase puente: propuestos, sin decidir.

## 6. Orden de ejecución

0. Base: tokens de easing, `scripts/reveal.ts`, utilidades CSS (`.rv`, `.rv-line`, `.rv-rule`, `.rv-hl`), scroll-spy del menú.
1. Hero → Porque · 2. Porque · 3. Porque → Cómo · 4. Cómo · 5. Cómo → Qué hacemos · 6. Qué hacemos + CTA · 7. Cierre.

## Portafolio (/portafolio)

- **Llegada (una vez):** el título sube por su máscara (720 ms, expo); la imagen se descubre de abajo hacia arriba con un leve zoom 1,06 → 1 (840 ms, +120 ms); las flechas se levantan (+160 ms); el panel lima entra último (640 ms, quart, +280 ms). Orden de lectura: qué es → cómo se ve → detalles.
- **Cambio de proyecto, con dirección:** el viejo queda debajo; el título viejo sale hacia arriba (480 ms) mientras el nuevo sube (640 ms, +80 ms). La imagen nueva barre desde el lado de la flecha tocada (720 ms, expo) y los tres bloques de detalles llegan desde ese lado, escalonados 60 ms. Un clic durante la transición la termina al instante (no se encolan).
- **Flechas:** con mouse, el ícono se adelanta 8 px hacia donde va; al apretar cede (`scale(.92)`).
- Código: `src/styles/portfolio.css` (sección Animación) y el script de `src/components/Portfolio.astro`.

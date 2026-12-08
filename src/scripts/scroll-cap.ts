/* Tope de velocidad del scroll dentro de las escenas fijas (Porque, Cómo).
   Sólo con mouse o trackpad (ruedita), sólo en escritorio con escenas en modo pin y movimiento permitido.
   Dentro de una escena, la ruedita no mueve la página directo: el desplazamiento se acumula y se
   aplica a no más de MAX_PX_PER_S, con una cola corta para que al soltar no siga de largo.
   Fuera de las escenas, el teclado, la barra y el tacto quedan como siempre
   (y aunque salten, las animaciones tienen su propio tope en scene.ts). */
import { MAX_PX_PER_S } from './scene';

const ok = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
const MAX_QUEUE = 0.5;   // lo máximo acumulado, en pantallas: evita que siga bajando sola mucho tiempo
const FOLLOW = 9;        // suavidad del arranque y el frenado

let pending = 0, raf = 0, last = 0;

/* ¿Hay una escena fija en pantalla? Desde que llega a la mitad hasta que sale entera por arriba:
   así el paso a la sección siguiente va al mismo ritmo y no da un envión al soltarse. */
const inScene = () => {
  const mid = innerHeight / 2;
  for (const s of document.querySelectorAll<HTMLElement>('.is-pin')) {
    const r = s.getBoundingClientRect();
    if (r.top < mid && r.bottom > 0) return true;
  }
  return false;
};

const step = (now: number) => {
  raf = 0;
  const dt = Math.min(0.064, Math.max(0.001, (now - last) / 1000));
  last = now;
  const max = MAX_PX_PER_S * dt;
  let d = pending * (1 - Math.exp(-dt * FOLLOW));
  d = Math.max(-max, Math.min(max, d));
  if (Math.abs(pending) < 0.5) d = pending;
  pending -= d;
  // behavior: 'instant' porque el html tiene scroll-behavior: smooth.
  scrollTo({ top: scrollY + d, behavior: 'instant' as ScrollBehavior });
  if (pending !== 0) raf = requestAnimationFrame(step);
};

addEventListener('wheel', (e) => {
  if (!ok.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   // zoom o scroll lateral
  if (!raf && !inScene()) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
  const cap = innerHeight * MAX_QUEUE;
  // Si cambia de dirección, responde en el acto: se descarta lo que quedaba en la otra.
  if (Math.sign(e.deltaY) !== Math.sign(pending)) pending = 0;
  pending = Math.max(-cap, Math.min(cap, pending + e.deltaY * unit));
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
}, { passive: false });

/* Si la persona agarra la barra, usa el teclado o toca la pantalla, se suelta el control. */
const release = () => { pending = 0; cancelAnimationFrame(raf); raf = 0; };
addEventListener('keydown', release);
addEventListener('pointerdown', release);
addEventListener('touchstart', release, { passive: true });

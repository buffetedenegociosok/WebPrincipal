/* Escenas de scroll. Cada [data-scene] tiene hijos [data-t="desde,hasta"].
   El script escribe en cada hijo --t (0 → 1) y el CSS lo usa para moverlo.

   Dos modos:
   - "pin" (escritorio con alto suficiente, lo decide el CSS con --scene: pin, y sólo si la sección entra entera):
     la sección queda fija mientras se scrollea y --t sigue al scroll, ida y vuelta.
     desde/hasta son el avance de la escena: 0 = la escena asoma abajo, 1 = termina el tramo fijo.
   - "reveal" (el resto): cada hijo entra una vez cuando aparece en pantalla, con transición.

   Sin JS o con "reducir movimiento" no corre nada: --t vale 1 (ver base.css) y todo se ve. */

const motionOk = matchMedia('(prefers-reduced-motion: no-preference)');

/* ease-out cubic: acelera al empezar y se asienta al final. */
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/* Tope de velocidad de las animaciones de escena: px de recorrido por segundo (~1,2 pantallas).
   Va de la mano con el tope de la ruedita (scroll-cap.ts). */
export const MAX_PX_PER_S = 1100;
/* Qué tan rápido persigue la animación al scroll (más alto = más pegada, más bajo = más suave). */
const FOLLOW = 10;

type Item = { el: HTMLElement; from: number; to: number; ease: (x: number) => number };

function setupScene(scene: HTMLElement) {
  const items: Item[] = [...scene.querySelectorAll<HTMLElement>('[data-t]')].map((el) => {
    const [from, to] = (el.dataset.t || '0,1').split(',').map(Number);
    // data-ease="linear": avance parejo con el scroll (para movimientos largos y continuos).
    return { el, from, to, ease: el.dataset.ease === 'linear' ? (x: number) => x : easeOut };
  });
  if (!items.length) return;

  let mode: 'pin' | 'reveal' | null = null;
  let raf = 0, visible = false;
  let io: IntersectionObserver | null = null;

  /* ---- Modo pin: --t ligado al scroll, con tope de velocidad ----
     El avance que se muestra (shown) persigue al avance real del scroll (goal) con un seguimiento
     suave y nunca a más de MAX_PX_PER_S. Si el scroll salta o va muy rápido, la animación
     no se acelera: se pone al día a su ritmo. */
  let shown = -1, last = 0;
  const paint = (p: number) => {
    for (const it of items) {
      const t = it.ease(clamp01((p - it.from) / (it.to - it.from)));
      it.el.style.setProperty('--t', t.toFixed(4));
    }
  };
  const update = (now: number) => {
    raf = 0;
    const r = scene.getBoundingClientRect();
    const goal = clamp01((innerHeight - r.top) / r.height);
    if (shown < 0) shown = goal;                        // al cargar, sin animar
    const dt = Math.min(0.064, Math.max(0.001, (now - last) / 1000));
    last = now;
    const diff = goal - shown;
    const maxStep = (MAX_PX_PER_S * dt) / r.height;
    let step = diff * (1 - Math.exp(-dt * FOLLOW));
    step = Math.max(-maxStep, Math.min(maxStep, step));
    shown = Math.abs(diff) < 0.0004 ? goal : shown + step;
    paint(shown);
    if (shown !== goal) raf = requestAnimationFrame(update);
  };
  const onScroll = () => {
    if (!visible || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(update);
  };
  const seen = new IntersectionObserver(([en]) => { visible = en.isIntersecting; onScroll(); });

  /* ---- Modo reveal: entra una vez ---- */
  const startReveal = () => {
    io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        (en.target as HTMLElement).style.setProperty('--t', '1');
        io!.unobserve(en.target);
      }
    }, { rootMargin: '0px 0px -15% 0px' });
    for (const { el } of items) {
      // Lo que ya está en pantalla al cargar no se anima: aparece como está.
      if (el.getBoundingClientRect().top < innerHeight * 0.85) continue;
      el.style.setProperty('--t', '0');
      io.observe(el);
    }
  };

  /* El tramo fijo sólo sirve si la sección entra entera: si es más alta que la pantalla, lo de abajo
     quedaría tapado mientras está fija. En ese caso va en modo reveal (clase no-pin, ver sections.css). */
  const section = scene.querySelector<HTMLElement>(':scope > section');
  const apply = () => {
    scene.classList.remove('no-pin');
    const cssPin = getComputedStyle(scene).getPropertyValue('--scene').trim() === 'pin';
    const fits = !section || section.getBoundingClientRect().height <= innerHeight + 1;
    scene.classList.toggle('no-pin', cssPin && !fits);
    const next = cssPin && fits ? 'pin' : 'reveal';
    if (next === mode) return;
    // Al cambiar de modo (por ejemplo, al achicar la ventana) se limpia todo.
    io?.disconnect(); io = null;
    seen.disconnect();
    removeEventListener('scroll', onScroll);
    for (const { el } of items) el.style.removeProperty('--t');
    scene.classList.toggle('is-pin', next === 'pin');
    scene.classList.toggle('is-reveal', next === 'reveal');
    mode = next;
    if (mode === 'pin') {
      seen.observe(scene);
      addEventListener('scroll', onScroll, { passive: true });
      shown = -1; last = performance.now();
      update(last);
    } else {
      startReveal();
    }
  };

  apply();
  addEventListener('resize', apply);
}

if (motionOk.matches) {
  document.querySelectorAll<HTMLElement>('[data-scene]').forEach(setupScene);
}

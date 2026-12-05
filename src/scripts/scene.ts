/* Escenas de scroll. Cada [data-scene] tiene hijos [data-t="desde,hasta"].
   El script escribe en cada hijo --t (0 → 1) y el CSS lo usa para moverlo.

   Dos modos:
   - "pin" (escritorio con alto suficiente, lo decide el CSS con --scene: pin):
     la sección queda fija mientras se scrollea y --t sigue al scroll, ida y vuelta.
     desde/hasta son el avance de la escena: 0 = la escena asoma abajo, 1 = termina el tramo fijo.
   - "reveal" (el resto): cada hijo entra una vez cuando aparece en pantalla, con transición.

   Sin JS o con "reducir movimiento" no corre nada: --t vale 1 (ver base.css) y todo se ve. */

const motionOk = matchMedia('(prefers-reduced-motion: no-preference)');

/* ease-out cubic: acelera al empezar y se asienta al final. */
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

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

  /* ---- Modo pin: --t ligado al scroll ---- */
  const update = () => {
    raf = 0;
    const r = scene.getBoundingClientRect();
    const vh = innerHeight;
    const p = clamp01((vh - r.top) / r.height);
    for (const it of items) {
      const t = it.ease(clamp01((p - it.from) / (it.to - it.from)));
      it.el.style.setProperty('--t', t.toFixed(4));
    }
  };
  const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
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

  const apply = () => {
    const next = getComputedStyle(scene).getPropertyValue('--scene').trim() === 'pin' ? 'pin' : 'reveal';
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
      update();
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

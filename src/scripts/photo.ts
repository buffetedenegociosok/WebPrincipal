/* Fotos de Productos y Servicios (PhotoFlip.astro).
   - Clic, toque, Enter o Espacio: la foto se da vuelta y muestra la nota del dorso; otra vez, vuelve.
     El giro lo hace el CSS con aria-pressed (--flip); acá sólo se cambia el estado y el nombre del botón.
   - Con mouse: se inclina hacia el cursor, como una foto de papel que se mira en la mano.
     La sombra se corre al lado contrario y sigue el borde rasgado. Escribe --rx, --ry, --sx, --sy, --sa.
     Sin mouse fino o con "reducir movimiento" no se inclina. */
const MAX_DEG = 10;      // inclinación máxima en cada eje
const SHADOW = 14;       // corrimiento máximo de la sombra, en px
const FOLLOW = 0.14;     // qué tan rápido persigue al cursor (0–1 por cuadro)

const tiltOk = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
const clamp = (v: number) => Math.max(-1, Math.min(1, v));

function setupFlip(btn: HTMLButtonElement) {
  btn.addEventListener('click', () => {
    const back = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(back));
    btn.setAttribute('aria-label', (back ? btn.dataset.back : btn.dataset.front) ?? '');
  });
}

function setupTilt(btn: HTMLButtonElement) {
  const card = btn.querySelector<HTMLElement>('.photo-card');
  if (!card) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;

  /* Zona de la foto: el botón no gira (gira la tarjeta de adentro), así que su caja sirve de referencia
     sin retroalimentarse. La tarjeta va centrada en el botón; su tamaño sin transformar es offsetWidth/Height. */
  const zone = () => {
    const r = btn.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, hw: card.offsetWidth / 2, hh: card.offsetHeight / 2 };
  };

  const paint = () => {
    raf = 0;
    x += (tx - x) * FOLLOW;
    y += (ty - y) * FOLLOW;
    if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) { x = tx; y = ty; }
    // Cursor a la derecha → se hunde el borde derecho; abajo → se hunde el de abajo.
    card.style.setProperty('--ry', `${(x * MAX_DEG).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-y * MAX_DEG).toFixed(2)}deg`);
    card.style.setProperty('--sx', `${(-x * SHADOW).toFixed(1)}px`);
    card.style.setProperty('--sy', `${(8 - y * SHADOW * 0.6).toFixed(1)}px`);
    card.style.setProperty('--sa', Math.min(1, Math.hypot(x, y)).toFixed(3));
    if (x !== tx || y !== ty) raf = requestAnimationFrame(paint);
  };
  const run = () => { if (!raf) raf = requestAnimationFrame(paint); };

  btn.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const z = zone();
    tx = clamp((e.clientX - z.cx) / z.hw);
    ty = clamp((e.clientY - z.cy) / z.hh);
    run();
  });
  btn.addEventListener('pointerleave', () => { tx = 0; ty = 0; run(); });
}

document.querySelectorAll<HTMLButtonElement>('[data-photo]').forEach((btn) => {
  setupFlip(btn);
  if (tiltOk.matches) setupTilt(btn);
});

/* Puntos de la columna vacía entre Porque y Productos: la misma grilla que /patterns/puntos.svg (24 px, un punto lima cada 96 px).
   Al pasar el mouse, los puntos cercanos se alejan del cursor y vuelven con un resorte suave.
   Sin mouse fino o con "reducir movimiento", queda el SVG estático del CSS. */
const STEP = 24, OFFSET = 12, RADIUS = 160, PUSH = 28;
const GRAY = '#3A3A44', LIME = '#C6FF3D';
const SPRING = 0.12, DAMPING = 0.78;

const canvas = document.querySelector<HTMLCanvasElement>('.dots-canvas');
const host = canvas?.parentElement;
const motionOk = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');

if (canvas && host && motionOk.matches) {
  const ctx = canvas.getContext('2d')!;
  let w = 0, h = 0, dpr = 1;
  // Por punto: posición de reposo (hx, hy), desplazamiento (ox, oy), velocidad (vx, vy), es lima.
  let hx = new Float32Array(0), hy = hx, ox = hx, oy = hx, vx = hx, vy = hx;
  let lime = new Uint8Array(0);
  let mx = -1e4, my = -1e4, raf = 0, visible = false;

  const build = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const cols = Math.ceil((w - OFFSET) / STEP) + 1, rows = Math.ceil((h - OFFSET) / STEP) + 1, n = cols * rows;
    hx = new Float32Array(n); hy = new Float32Array(n);
    ox = new Float32Array(n); oy = new Float32Array(n);
    vx = new Float32Array(n); vy = new Float32Array(n);
    lime = new Uint8Array(n);
    let k = 0;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
      hx[k] = OFFSET + i * STEP; hy[k] = OFFSET + j * STEP;
      lime[k] = i % 4 === 0 && j % 4 === 0 ? 1 : 0;
    }
    host.classList.add('dots-live');
    kick();
  };

  const frame = () => {
    raf = 0;
    let moving = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (let pass = 0; pass < 2; pass++) {
      ctx.fillStyle = pass ? LIME : GRAY;
      ctx.beginPath();
      for (let k = 0; k < hx.length; k++) {
        if (lime[k] !== pass) continue;
        const dx = hx[k] - mx, dy = hy[k] - my, d = Math.hypot(dx, dy);
        let tx = 0, ty = 0;
        if (d < RADIUS && d > 0.01) {
          const f = (1 - d / RADIUS) ** 2 * PUSH;
          tx = (dx / d) * f; ty = (dy / d) * f;
        }
        vx[k] = (vx[k] + (tx - ox[k]) * SPRING) * DAMPING;
        vy[k] = (vy[k] + (ty - oy[k]) * SPRING) * DAMPING;
        ox[k] += vx[k]; oy[k] += vy[k];
        if (Math.abs(vx[k]) + Math.abs(vy[k]) > 0.02 || Math.abs(tx - ox[k]) + Math.abs(ty - oy[k]) > 0.05) moving = true;
        const x = hx[k] + ox[k], y = hy[k] + oy[k], r = lime[k] ? 2 : 1;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    if (moving && visible) kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
    kick();
  });
  host.addEventListener('pointerleave', () => { mx = my = -1e4; kick(); });

  new ResizeObserver(build).observe(host);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }).observe(host);
}

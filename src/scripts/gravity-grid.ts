// Background grid drawn on a canvas so the cursor can act like a mass that bends it,
// and clicks send ripples through it.
// Falls back to the CSS grid on touch devices and for reduced motion.

const CELL = 40; // matches the CSS grid's background-size
const SAMPLE = 8; // px between sampled points along each line
const SOFTEN = 90; // radius of peak pull
const MASS = 3600; // peak displacement = MASS / (2 * SOFTEN) = 20px
const GLOW = 240; // radius of the accent tint around the mass
const RIPPLE_SPEED = 0.7; // px per ms
const RIPPLE_MS = 1400;
const RIPPLE_AMP = 12; // px the wavefront pushes outward
const RIPPLE_BAND = 36; // px thickness of the wavefront

const root = document.documentElement;
const canvas = document.createElement('canvas');
canvas.className = 'gravity-grid';
canvas.setAttribute('aria-hidden', 'true');
document.body.prepend(canvas);
root.classList.add('grid-canvas');
const ctx = canvas.getContext('2d')!;

let w = 0, h = 0;
let colors = { grid: '', accent: '', accentFaint: '' };
const target = { x: 0, y: 0, m: 0 }; // where the cursor is, and whether it is "on"
const mass = { x: 0, y: 0, m: 0 }; // eased toward target each frame
let frame = 0;
let ripples: { x: number; y: number; t0: number; front: number; fade: number }[] = [];

const withAlpha = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${n >> 16} ${(n >> 8) & 255} ${n & 255} / ${a})`;
};

const readColors = () => {
  const css = getComputedStyle(root);
  const accent = css.getPropertyValue('--accent').trim();
  colors = {
    grid: css.getPropertyValue('--grid').trim(),
    accent: withAlpha(accent, 0.55),
    accentFaint: withAlpha(accent, 0),
  };
};

const resize = () => {
  const dpr = devicePixelRatio || 1;
  w = innerWidth;
  h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};

// pull point (x, y) toward the mass (softened inverse-distance, so it never collapses onto it),
// then push it outward wherever a click ripple's wavefront is passing
const warp = (x: number, y: number): [number, number] => {
  let ox = x, oy = y;
  if (mass.m > 0.001) {
    const dx = mass.x - x, dy = mass.y - y;
    const k = (MASS * mass.m) / (dx * dx + dy * dy + SOFTEN * SOFTEN);
    ox += dx * k;
    oy += dy * k;
  }
  for (const r of ripples) {
    const dx = x - r.x, dy = y - r.y;
    const d = Math.hypot(dx, dy) || 1;
    const band = (d - r.front) / RIPPLE_BAND;
    if (band < -3 || band > 3) continue;
    const push = (RIPPLE_AMP * r.fade * Math.exp(-band * band)) / d;
    ox += dx * push;
    oy += dy * push;
  }
  return [ox, oy];
};

const gridPath = () => {
  const path = new Path2D();
  const line = (x0: number, y0: number, x1: number, y1: number, len: number) => {
    const steps = Math.ceil(len / SAMPLE);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const [x, y] = warp(x0 + (x1 - x0) * t + 0.5, y0 + (y1 - y0) * t + 0.5);
      i ? path.lineTo(x, y) : path.moveTo(x, y);
    }
  };
  for (let x = 0; x <= w; x += CELL) line(x, 0, x, h, h);
  for (let y = 0; y <= h; y += CELL) line(0, y, w, y, w);
  return path;
};

const draw = (now: number) => {
  mass.x += (target.x - mass.x) * 0.15;
  mass.y += (target.y - mass.y) * 0.15;
  mass.m += (target.m - mass.m) * 0.08;
  ripples = ripples.filter((r) => now - r.t0 < RIPPLE_MS);
  for (const r of ripples) {
    const age = now - r.t0;
    r.front = age * RIPPLE_SPEED;
    r.fade = (1 - age / RIPPLE_MS) ** 2;
  }

  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1;

  const grid = gridPath();
  ctx.strokeStyle = colors.grid;
  ctx.stroke(grid);
  if (mass.m > 0.01) {
    const glow = ctx.createRadialGradient(mass.x, mass.y, 0, mass.x, mass.y, GLOW);
    glow.addColorStop(0, colors.accent);
    glow.addColorStop(1, colors.accentFaint);
    ctx.globalAlpha = mass.m;
    ctx.strokeStyle = glow;
    ctx.stroke(grid);
    ctx.globalAlpha = 1;
  }
  for (const r of ripples) {
    const ring = ctx.createRadialGradient(r.x, r.y, Math.max(0, r.front - RIPPLE_BAND * 2), r.x, r.y, r.front + RIPPLE_BAND * 2);
    ring.addColorStop(0, colors.accentFaint);
    ring.addColorStop(0.5, colors.accent);
    ring.addColorStop(1, colors.accentFaint);
    ctx.globalAlpha = r.fade;
    ctx.strokeStyle = ring;
    ctx.stroke(grid);
    ctx.globalAlpha = 1;
  }


  const settling =
    Math.abs(target.x - mass.x) + Math.abs(target.y - mass.y) > 0.2 || Math.abs(target.m - mass.m) > 0.002;
  frame = settling || ripples.length ? requestAnimationFrame(draw) : 0;
};

const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };

addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  if (mass.m < 0.01) { mass.x = e.clientX; mass.y = e.clientY; } // appear where the cursor enters
  target.x = e.clientX;
  target.y = e.clientY;
  target.m = 1;
  wake();
});
addEventListener('pointerdown', (e) => {
  ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now(), front: 0, fade: 1 });
  wake();
});
root.addEventListener('pointerleave', () => { target.m = 0; wake(); });
addEventListener('resize', () => { resize(); wake(); });
new MutationObserver(() => { readColors(); wake(); }).observe(root, { attributeFilter: ['data-theme'] });

readColors();
resize();
wake();

export {};

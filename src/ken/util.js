// Shared maths, noise and a tiny tween runner.
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
}
export function fbm(x, y, oct = 5) {
  let a = 0.5, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * noise(x, y); n += a; const t = x * 1.62 + y * 1.18 + 7.3; y = y * 1.62 - x * 1.18 + 3.1; x = t; a *= 0.5; }
  return s / n;
}
export function ridged(x, y, oct = 5) {
  let a = 0.55, s = 0, n = 0, prev = 1;
  for (let i = 0; i < oct; i++) {
    let r = 1 - Math.abs(noise(x, y) * 2 - 1); r *= r;
    s += r * a * prev; n += a; prev = r;
    const t = x * 1.66 + y * 1.2 + 5.7; y = y * 1.66 - x * 1.2 + 1.9; x = t; a *= 0.52;
  }
  return s / n;
}

export const ease = {
  linear: (t) => t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  out5: (t) => 1 - Math.pow(1 - t, 5),
  in: (t) => t * t * t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  sine: (t) => 0.5 - 0.5 * Math.cos(Math.PI * t),
  back: (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
  bounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
};

const live = new Set();
export function tween(dur, fn, { delay = 0, e = ease.inOut } = {}) {
  let item;
  const p = new Promise((done) => {
    item = { t: -delay, dur: Math.max(dur, 1e-4), fn, e, done };
    live.add(item);
  });
  p.stop = () => live.delete(item);
  return p;
}
export function tickTweens(dt) {
  for (const w of [...live]) {
    w.t += dt;
    if (w.t < 0) continue;
    const k = clamp(w.t / w.dur);
    w.fn(w.e(k), k);
    if (k >= 1) { live.delete(w); w.done(); }
  }
}
export const wait = (s) => tween(s, () => {});

// Wrapping papers, all drawn here on canvas. `foil` marks the parts that shine.
import * as THREE from 'three';
import { rng, TAU, lerp } from '../util.js';

export const PAPERS = [
  ['cloth', 'Blue tablecloth'], ['knit', 'Winter jumper'], ['tartan', 'Tartan'], ['stars', 'Gold foil stars'],
  ['mandarin', 'Mandarins'], ['pine', 'Pine and berries'], ['candy', 'Candy stripe'], ['kraft', 'Brown paper'],
];
export const RIBBONS = [['cranberry', '#a80f2e', 'Cranberry'], ['gold', '#d99b2f', 'Gold'], ['ice', '#9cc7f5', 'Ice blue'], ['forest', '#0d5a46', 'Forest'], ['rose', '#ee7f9c', 'Rose'], ['white', '#f3f6ff', 'White']];
export const ribbonColor = (id) => (RIBBONS.find((r) => r[0] === id) || RIBBONS[0])[1];

// Cross-stitch motifs, one character per stitch.
export const STITCH = {
  deer: ['..#...#......', '.#.#.#.#.....', '..#.#.#......', '...###.......', '..#####......', '.##.##.......', '....###......', '....########.', '....#########', '....########.', '....##....##.', '....#.#..#.#.', '....#.#..#.#.', '....#.#..#.#.'],
  tree: ['.....#.....', '....###....', '...#.#.#...', '..#.###.#..', '....###....', '...#.#.#...', '..#.###.#..', '.#.#.#.#.#.', '...#####...', '..#..#..#..', '.#...#...#.', '....###....'],
  fish: ['...#####....#', '.####.####.##', '##.#####.####', '#############', '##.#####.####', '.####.####.##', '...#####....#'],
  bird: ['......##...', '.....####..', '.....######', '##..#####..', '.########..', '..#######..', '...#####...', '....#.#....', '....#.#....'],
  star: ['....#....', '#..###..#', '.#.###.#.', '..#####..', '#########', '..#####..', '.#.###.#.', '#..###..#', '....#....'],
};
export function stitch(ctx, name, x, y, u, flip) {
  const m = STITCH[name], w = m[0].length;
  m.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') ctx.fillRect(x + (flip ? w - 1 - i : i) * u, y + j * u, u + 0.4, u + 0.4); }));
}

export function sprigPath(ctx, x, y, a, len, needle, { stem = '#6b4a35', green = '#1f6b4f', dark = '#124a39', w = 2.2 } = {}, r = rng(4)) {
  ctx.lineCap = 'round'; const n = Math.round(len / 4.2);
  const at = (t) => { const b = a + (t - 0.5) * 0.35; return [x + Math.cos(b) * len * t, y + Math.sin(b) * len * t, b]; };
  for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
    const t = i / n, [px, py, b] = at(t), k = needle * (1 - t * 0.45) * (0.85 + r() * 0.3), q = b + side * (0.95 - t * 0.35);
    ctx.strokeStyle = (i + (side > 0)) % 2 ? green : dark; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(q) * k, py + Math.sin(q) * k); ctx.stroke();
  }
  ctx.strokeStyle = stem; ctx.lineWidth = w * 1.1; ctx.beginPath(); ctx.moveTo(x, y); const e = at(1), c = at(0.5); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]); ctx.stroke();
}
export function mandarin(ctx, x, y, R, slice) {
  if (slice) {
    ctx.fillStyle = '#f58a1f'; circle(ctx, x, y, R); ctx.fillStyle = '#ffe3bd'; circle(ctx, x, y, R * 0.88); ctx.fillStyle = '#ffa23c';
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * R * 0.1, y + Math.sin(a) * R * 0.1); ctx.arc(x, y, R * 0.78, a - 0.29, a + 0.29); ctx.closePath(); ctx.fill(); }
    return;
  }
  const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R); g.addColorStop(0, '#ffc266'); g.addColorStop(0.5, '#fb9427'); g.addColorStop(1, '#df6a10');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, R, R * 0.92, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1b6b48'; leaf(ctx, x + R * 0.05, y - R * 0.86, R * 0.95, -0.5); ctx.fillStyle = '#0f4c35'; leaf(ctx, x, y - R * 0.86, R * 0.6, -2.5);
}
const circle = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
function leaf(ctx, x, y, l, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.45, -l * 0.36, l, 0); ctx.quadraticCurveTo(l * 0.45, l * 0.3, 0, 0); ctx.fill(); ctx.restore(); }
function starPath(ctx, x, y, R, k = 0.42, n = 5, a0 = -Math.PI / 2) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = a0 + (i / (n * 2)) * TAU, q = i % 2 ? R * k : R; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); }
// draw something so that it tiles
const wrap = (S, x, y, R, fn) => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) if (x + dx > -R && x + dx < S + R && y + dy > -R && y + dy < S + R) fn(x + dx, y + dy); };

const DRAW = {
  cloth(c, S) {
    c.fillStyle = '#f3f6ff'; c.fillRect(0, 0, S, S); c.fillStyle = '#1d3b94'; const u = S / 64;
    const band = (y) => { c.fillRect(0, y * u, S, 1.4 * u); c.fillRect(0, (y + 9.6) * u, S, 1.4 * u); for (let i = 0; i < 8; i++) { const x = i * 8 * u; for (let k = 0; k < 4; k++) { c.fillRect(x + (3.5 - k) * u, (y + 2.4 + k) * u, (1 + 2 * k) * u, u + 0.4); if (k < 3) c.fillRect(x + (3.5 - k) * u, (y + 8.4 - k) * u, (1 + 2 * k) * u, u + 0.4); } } };
    band(0); band(32);
    stitch(c, 'deer', 3 * u, 14.5 * u, u); stitch(c, 'tree', 20 * u, 16 * u, u); stitch(c, 'deer', 35 * u, 14.5 * u, u, true); stitch(c, 'star', 52 * u, 17 * u, u);
    stitch(c, 'fish', 3 * u, 50 * u, u); stitch(c, 'star', 20 * u, 49 * u, u); stitch(c, 'fish', 34 * u, 50 * u, u, true); stitch(c, 'bird', 51 * u, 49 * u, u);
  },
  knit(c, S) {
    const n = 32, u = S / n, base = '#a3142f', cream = '#f6f1f4', navy = '#1b2f6e';
    const rows = Array.from({ length: n }, () => Array(n).fill(base));
    const put = (name, x, y, col) => STITCH[name].forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') rows[(y + j) % n][(x + i) % n] = col; }));
    put('star', 3, 2, cream); put('star', 19, 2, cream); for (let i = 0; i < n; i++) { rows[0][i] = i % 2 ? cream : base; rows[13][i] = navy; rows[14][i] = i % 4 < 2 ? cream : navy; rows[15][i] = i % 4 < 2 ? navy : cream; rows[16][i] = navy; rows[30][i] = i % 2 ? base : cream; }
    put('tree', 2, 18, cream); put('tree', 18, 18, cream);
    c.fillStyle = '#5d0a1b'; c.fillRect(0, 0, S, S);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { // each stitch is a little V
      const x = i * u, y = j * u; c.fillStyle = rows[j][i];
      for (const s of [-1, 1]) { c.save(); c.translate(x + u / 2 + s * u * 0.235, y + u * 0.52); c.rotate(s * -0.42); c.beginPath(); c.ellipse(0, 0, u * 0.235, u * 0.64, 0, 0, TAU); c.fill(); c.globalAlpha = 0.22; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-u * 0.05, -u * 0.12, u * 0.08, u * 0.34, 0, 0, TAU); c.fill(); c.globalAlpha = 1; c.fillStyle = rows[j][i]; c.restore(); }
    }
  },
  tartan(c, S) {
    c.fillStyle = '#0f5444'; c.fillRect(0, 0, S, S); const bands = [[0.06, 0.17, '#a3122d', 0.9], [0.56, 0.17, '#a3122d', 0.9], [0.31, 0.12, '#0a2f4a', 0.75], [0.81, 0.12, '#0a2f4a', 0.75], [0.135, 0.014, '#f2c766', 1], [0.635, 0.014, '#f2c766', 1], [0.36, 0.01, '#eaf2ff', 0.9], [0.86, 0.01, '#eaf2ff', 0.9]];
    for (const dir of [0, 1]) for (const [p, w, col, a] of bands) { c.globalAlpha = a * (dir ? 0.62 : 0.9); c.fillStyle = col; if (dir) c.fillRect(0, p * S, S, w * S); else c.fillRect(p * S, 0, w * S, S); }
    c.globalAlpha = 0.13; c.strokeStyle = '#000'; c.lineWidth = S / 340; for (let i = -S; i < S; i += S / 85) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + S, S); c.stroke(); } c.globalAlpha = 1;
  },
  stars(c, S, foil) {
    const r = rng(8), list = []; if (!foil) { c.fillStyle = '#152463'; c.fillRect(0, 0, S, S); } let g = 0;
    while (list.length < 62 && g++ < 6000) { const R = S * lerp(0.011, 0.062, Math.pow(r(), 2)), x = r() * S, y = r() * S; if (list.every((q) => { const dx = Math.min(Math.abs(q[0] - x), S - Math.abs(q[0] - x)), dy = Math.min(Math.abs(q[1] - y), S - Math.abs(q[1] - y)); return Math.hypot(dx, dy) > q[2] + R + S * 0.018; })) list.push([x, y, R, r() * TAU, r()]); }
    c.fillStyle = foil ? '#fff' : '#f3bf55'; for (const [x, y, R, a, k] of list) wrap(S, x, y, R, (X, Y) => (R < S * 0.017 ? circle(c, X, Y, R * 0.6) : k > 0.72 ? starPath(c, X, Y, R * 1.12, 0.22, 4, a) : starPath(c, X, Y, R, 0.46, 5, a)));
  },
  mandarin(c, S) {
    c.fillStyle = '#cfe6ef'; c.fillRect(0, 0, S, S); const r = rng(21), spots = [[0.2, 0.2, 0.105], [0.7, 0.14, 0.08, 1], [0.47, 0.44, 0.115], [0.9, 0.42, 0.095], [0.16, 0.64, 0.085, 1], [0.7, 0.74, 0.115], [0.38, 0.88, 0.095], [0.95, 0.9, 0.06, 1]];
    c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const x = r() * S, y = r() * S, q = S * (0.004 + r() * 0.006); wrap(S, x, y, q, (X, Y) => circle(c, X, Y, q)); }
    for (const [x, y, R, s] of spots) wrap(S, x * S, y * S, R * S * 1.7, (X, Y) => mandarin(c, X, Y, R * S, s));
  },
  pine(c, S) {
    c.fillStyle = '#f1f6f7'; c.fillRect(0, 0, S, S); const list = [[0.16, 0.2, 0.5], [0.62, 0.1, 2.0], [0.88, 0.4, 2.9], [0.4, 0.5, -0.5], [0.12, 0.72, -1.0], [0.6, 0.72, 0.9], [0.9, 0.88, -2.4], [0.36, 0.95, -0.1]];
    for (const [x, y, a] of list) wrap(S, x * S, y * S, S * 0.3, (X, Y) => { sprigPath(c, X, Y, a, S * 0.2, S * 0.062, { w: S / 190 }); sprigPath(c, X, Y, a + 0.85, S * 0.13, S * 0.05, { w: S / 200 }); c.fillStyle = '#b5132f'; for (const [dx, dy, q] of [[0, 0, 0.018], [0.03, -0.018, 0.015], [-0.006, -0.034, 0.013]]) circle(c, X + dx * S, Y + dy * S, q * S); c.fillStyle = 'rgba(255,255,255,.75)'; circle(c, X - 0.005 * S, Y - 0.006 * S, 0.004 * S); });
  },
  candy(c, S) {
    c.fillStyle = '#fbf6fa'; c.fillRect(0, 0, S, S); c.lineCap = 'butt'; const st = [[0, 0.085, '#c4163a'], [0.105, 0.016, '#c4163a'], [0.25, 0.075, '#f29ab2'], [0.355, 0.014, '#f0c169']];
    for (let k = -4; k < 8; k++) for (const [o, w, col] of st) { c.strokeStyle = col; c.lineWidth = w * S * 0.7071 * 1.0; const x = (k * 0.5 + o + w / 2) * S; c.beginPath(); c.moveTo(x - S * 0.1, -S * 0.1); c.lineTo(x + S * 1.1, S * 1.1); c.stroke(); }
  },
  kraft(c, S) {
    c.fillStyle = '#b98656'; c.fillRect(0, 0, S, S); const r = rng(30); for (let i = 0; i < 2600; i++) { c.globalAlpha = 0.12 + r() * 0.12; c.strokeStyle = r() > 0.5 ? '#8a5c34' : '#d9ac7c'; c.lineWidth = S / 900 + r(); const x = r() * S, y = r() * S, a = r() * 0.5 - 0.25; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * S * 0.025, y + Math.sin(a) * S * 0.025); c.stroke(); }
    c.globalAlpha = 0.93; c.strokeStyle = '#fbf8f4'; c.lineCap = 'round';
    for (const [x, y, R, a] of [[0.22, 0.24, 0.13, 0.1], [0.72, 0.16, 0.08, 0.5], [0.56, 0.52, 0.14, 0.3], [0.1, 0.66, 0.08, 0.2], [0.88, 0.62, 0.1, 0.8], [0.3, 0.84, 0.11, 0.4], [0.74, 0.9, 0.085, 0]]) wrap(S, x * S, y * S, R * S, (X, Y) => { c.lineWidth = S / 95; for (let i = 0; i < 6; i++) { const b = a + (i * TAU) / 6, q = R * S; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(b) * q, Y + Math.sin(b) * q); for (const t of [0.45, 0.72]) for (const s of [-1, 1]) { const px = X + Math.cos(b) * q * t, py = Y + Math.sin(b) * q * t, l = q * 0.27 * (1.25 - t * 0.6); c.moveTo(px, py); c.lineTo(px + Math.cos(b + s * 0.85) * l, py + Math.sin(b + s * 0.85) * l); } c.stroke(); } });
    c.globalAlpha = 1;
  },
};

export function paperCanvas(id, S = 512, foil = false) {
  const el = document.createElement('canvas'); el.width = el.height = S; const c = el.getContext('2d');
  if (foil) { c.fillStyle = '#000'; c.fillRect(0, 0, S, S); } (DRAW[id] || DRAW.cloth)(c, S, foil); return el;
}
const swatches = new Map();
export const paperSwatch = (id) => swatches.get(id) || swatches.set(id, paperCanvas(id, 160)).get(id);
const mats = new Map();
export function paperMaterial(id, tier) {
  if (mats.has(id)) return mats.get(id);
  const tex = (cv, srgb) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const S = tier.high ? 1024 : 512, matte = id === 'knit' || id === 'kraft';
  const m = new THREE.MeshPhysicalMaterial({ map: tex(paperCanvas(id, S), true), roughness: matte ? 0.95 : 0.46, clearcoat: matte ? 0 : 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.9 });
  if (id === 'stars') { const f = tex(paperCanvas(id, S, true)); m.metalnessMap = f; m.metalness = 1; m.roughness = 0.34; m.envMapIntensity = 1.6; }
  if (id === 'knit') { m.bumpMap = m.map; m.bumpScale = 2.2; }
  mats.set(id, m); return m;
}
const ribs = new Map();
export function ribbonMaterial(id) {
  if (!ribs.has(id)) ribs.set(id, new THREE.MeshPhysicalMaterial({ color: ribbonColor(id), roughness: 0.32, metalness: id === 'gold' ? 0.55 : 0.05, sheen: 1, sheenRoughness: 0.35, sheenColor: new THREE.Color(ribbonColor(id)).lerp(new THREE.Color('#fff'), 0.5), side: THREE.DoubleSide, envMapIntensity: 1.0 }));
  return ribs.get(id);
}

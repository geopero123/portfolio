// Letter paper, stamps and wax, drawn on canvas/SVG. Ornament comes from the scene outside: cloth, pine, towers, mandarins.
import { stitch, sprigPath, mandarin } from '../scene/papers.js';
import { rng, TAU, lerp } from '../util.js';

export const STATIONERY = {
  cloth: { name: 'Blue cloth', ink: '#1b2c74', paper: ['#fbfcff', '#eaf0ff'], env: '#24439f', envDark: '#1a327c', liner: 'cloth', wax: '#a80f2e', addr: '#eaf0ff' },
  pine: { name: 'Pine', ink: '#143c34', paper: ['#fbfefd', '#e3efec'], env: '#12574a', envDark: '#0c4038', liner: 'pine', wax: '#b8860f', addr: '#e6f4ef' },
  night: { name: 'Night mail', ink: '#e9eeff', paper: ['#1a2768', '#0d1642'], env: '#c9d6f6', envDark: '#a9badf', liner: 'stars', wax: '#1b2a72', addr: '#1b2a72' },
  mandarin: { name: 'Mandarin', ink: '#6b2410', paper: ['#fff6ea', '#ffe2c4'], env: '#ef7d3c', envDark: '#d3642a', liner: 'mandarin', wax: '#1c6b49', addr: '#fff3e4' },
};
export const PENS = { script: ['Fountain pen', '"La Belle Aurore"', 1.28, 1.5], hand: ['Pencil', '"Gochi Hand"', 1.12, 1.5], brush: ['Brush', '"Caveat Brush"', 1.18, 1.42], type: ['Typewriter', '"Special Elite"', 0.92, 1.72] };

export function drawPaper(canvas, w, h, id, dpr = Math.min(devicePixelRatio || 1, 2)) {
  const t = STATIONERY[id] || STATIONERY.cloth; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const c = canvas.getContext('2d'); c.scale(dpr, dpr); const r = rng(41);
  // deckled edge
  c.beginPath(); const e = () => 1 + r() * 2.2, st = 7; c.moveTo(e(), e()); for (let x = st; x < w; x += st) c.lineTo(x, e()); for (let y = st; y < h; y += st) c.lineTo(w - e(), y); for (let x = w - st; x > 0; x -= st) c.lineTo(x, h - e()); for (let y = h - st; y > 0; y -= st) c.lineTo(e(), y); c.closePath(); c.save(); c.clip();
  const g = c.createLinearGradient(0, 0, w * 0.4, h); g.addColorStop(0, t.paper[0]); g.addColorStop(1, t.paper[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const dark = id === 'night'; for (let i = 0; i < (w * h) / 420; i++) { c.globalAlpha = 0.05 + r() * 0.07; c.strokeStyle = r() > 0.5 ? (dark ? '#8ea4ff' : '#6a7ba8') : dark ? '#000' : '#fff'; c.lineWidth = 0.6 + r() * 0.5; const x = r() * w, y = r() * h, a = r() * TAU, l = 3 + r() * 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.7) * l * 1.6, y + Math.sin(a + 0.7) * l * 1.6); c.stroke(); } c.globalAlpha = 1;
  ({ cloth, pine, night, mandarin: mandarins })[id]?.(c, w, h, r);
  // the two folds it was posted with
  for (const y of [h / 3, (h * 2) / 3]) { const f = c.createLinearGradient(0, y - 9, 0, y + 9); f.addColorStop(0, 'rgba(20,30,80,0)'); f.addColorStop(0.49, `rgba(20,30,80,${dark ? 0.3 : 0.075})`); f.addColorStop(0.51, `rgba(255,255,255,${dark ? 0.1 : 0.65})`); f.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = f; c.fillRect(0, y - 9, w, 18); }
  c.restore();
}

function cloth(c, w, h) {
  const u = Math.max(1.7, Math.min(2.6, w / 210)), H = 27 * u; c.fillStyle = '#23419b';
  for (const top of [true, false]) {
    const y = top ? 12 : h - 12 - H; c.fillRect(12, y, w - 24, 1.5 * u); c.fillRect(12, y + H - 1.5 * u, w - 24, 1.5 * u); c.fillRect(12, y + 3 * u, w - 24, 0.8 * u); c.fillRect(12, y + H - 3.8 * u, w - 24, 0.8 * u);
    const names = top ? ['deer', 'tree', 'deer', 'star'] : ['fish', 'star', 'fish', 'bird'], step = 19 * u, n = Math.max(2, Math.floor((w - 40) / step) | 1), x0 = (w - n * step) / 2; for (let i = 0; i < n; i++) { const k = names[i % 4], m = { deer: [13, 14], tree: [11, 12], star: [9, 9], fish: [13, 7], bird: [11, 9] }[k]; stitch(c, k, x0 + i * step + (step - m[0] * u) / 2, y + (H - m[1] * u) / 2, u, i % 4 === 2); }
  }
  c.globalAlpha = 0.55; for (const x of [13, w - 13 - u]) for (let y = 12 + H + 8; y < h - 12 - H - 8; y += u * 4) c.fillRect(x, y, u, u * 2); c.globalAlpha = 1;
}
function berries(c, x, y, s) { for (const [dx, dy, q] of [[0, 0, 5.4], [8, 5, 4.6], [-3, 9, 4.2]]) { const g = c.createRadialGradient(x + dx * s - 1.4 * s, y + dy * s - 1.6 * s, 0.4, x + dx * s, y + dy * s, q * s); g.addColorStop(0, '#ff7d86'); g.addColorStop(0.4, '#c8173a'); g.addColorStop(1, '#7d0a22'); c.fillStyle = g; c.beginPath(); c.arc(x + dx * s, y + dy * s, q * s, 0, TAU); c.fill(); } }
function cone(c, x, y, s, a) { c.save(); c.translate(x, y); c.rotate(a); for (let j = 0; j < 7; j++) { const w = Math.sin(((j + 1) / 8) * Math.PI) * 9 * s + 2 * s; for (let i = -1; i <= 1; i++) { c.fillStyle = (i + j) % 2 ? '#8a5a38' : '#6d4429'; c.beginPath(); c.ellipse(i * w * 0.55, j * 4.6 * s, w * 0.48, 3.9 * s, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,225,190,.35)'; c.lineWidth = 0.7 * s; c.beginPath(); c.arc(i * w * 0.55, j * 4.6 * s, w * 0.4, 0.5, 2.6); c.stroke(); } } c.restore(); }
function pine(c, w, h, r) {
  const s = Math.max(0.72, Math.min(1.1, w / 460)), sp = (x, y, a, l, n) => sprigPath(c, x, y, a, l * s, n * s, { w: 1.7 * s }, r);
  for (const m of [1, -1]) { const x = m > 0 ? -6 : w + 6, A = (a) => (m > 0 ? a : Math.PI - a); sp(x, 14, A(0.16), 158, 21); sp(x, 6, A(0.62), 118, 20); sp(x + m * 30, 8, A(1.02), 84, 18); sp(x + m * 78, 2, A(0.42), 96, 17); sp(x, 34, A(1.25), 104, 18); berries(c, x + m * 62 * s, 34 * s, s); berries(c, x + m * 26 * s, 74 * s, s * 0.85); cone(c, x + m * 40 * s, 42 * s, s * 0.95, m * -0.35); }
  sp(w + 4, h - 8, Math.PI + 0.22, 128, 18); sp(w + 4, h + 2, Math.PI + 0.62, 92, 17); berries(c, w - 46 * s, h - 30 * s, s * 0.9);
}
function tower(c, x, y, s, win) { c.beginPath(); c.moveTo(x - 9 * s, y); c.lineTo(x - 7 * s, y - 50 * s); c.lineTo(x - 9 * s, y - 52 * s); c.lineTo(x - 9 * s, y - 61 * s); c.lineTo(x, y - 69 * s); c.lineTo(x + 9 * s, y - 61 * s); c.lineTo(x + 9 * s, y - 52 * s); c.lineTo(x + 7 * s, y - 50 * s); c.lineTo(x + 9 * s, y); c.fill(); const f = c.fillStyle; c.fillStyle = win; for (const [a, b] of [[-4.4, -59], [2, -59], [-1.2, -38], [-1.2, -20]]) c.fillRect(x + a * s, y + b * s, 2.5 * s, 4.4 * s); c.fillStyle = f; }
function night(c, w, h, r) {
  for (let i = 0; i < (w * h) / 2600; i++) { const y = Math.pow(r(), 1.4) * h, q = Math.pow(r(), 4) * 1.7 + 0.4; c.globalAlpha = 0.25 + r() * 0.6; c.fillStyle = '#dfe7ff'; c.beginPath(); c.arc(r() * w, y, q, 0, TAU); c.fill(); } c.globalAlpha = 1;
  const mx = w - 58, my = 54; const g = c.createRadialGradient(mx, my, 6, mx, my, 74); g.addColorStop(0, 'rgba(190,205,255,.38)'); g.addColorStop(1, 'rgba(190,205,255,0)'); c.fillStyle = g; c.fillRect(mx - 80, my - 80, 160, 160); c.fillStyle = '#fff2d6'; c.beginPath(); c.arc(mx, my, 20, 0, TAU); c.fill(); c.save(); c.beginPath(); c.arc(mx, my, 20.6, 0, TAU); c.clip(); c.fillStyle = '#1c2a6d'; c.beginPath(); c.arc(mx - 10, my - 6, 19, 0, TAU); c.fill(); c.restore();
  const hill = (y0, amp, f, ph, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 6) c.lineTo(x, h - y0 - Math.sin(x * f + ph) * amp - Math.sin(x * f * 2.3 + ph) * amp * 0.4); c.lineTo(w, h); c.fill(); };
  c.fillStyle = '#2c3d92'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h - 62); const pk = [[0.1, 86], [0.2, 66], [0.3, 104], [0.37, 90], [0.46, 122], [0.56, 72], [0.7, 98], [0.8, 74], [0.92, 100], [1, 70]]; pk.forEach(([x, y]) => c.lineTo(x * w, h - y)); c.lineTo(w, h); c.fill(); hill(44, 7, 0.013, 1, '#22307a'); c.fillStyle = '#121b52'; for (const [x, s] of [[0.13, 0.74], [0.2, 0.92], [0.265, 0.68], [0.83, 0.86], [0.9, 0.66]]) tower(c, x * w, h - 36, s, '#ffc877');
  c.fillStyle = '#0d1544'; for (let i = 0; i < w / 15; i++) { const x = i * 15 + r() * 9, q = 15 + r() * 23, b = h - 25 - Math.sin(x * 0.02) * 4; c.beginPath(); c.moveTo(x - q * 0.27, b); c.lineTo(x, b - q); c.lineTo(x + q * 0.27, b); c.fill(); } hill(22, 5, 0.018, 2.4, '#dfe7ff');
}
function mandarins(c, w, h, r) {
  const s = Math.max(0.72, Math.min(1.08, w / 460)); c.strokeStyle = '#7b5634'; c.lineWidth = 3.2 * s; c.lineCap = 'round'; for (const m of [1, -1]) { const x = m > 0 ? -4 : w + 4; c.beginPath(); c.moveTo(x, 20 * s); c.bezierCurveTo(x + m * 50 * s, 6 * s, x + m * 98 * s, 30 * s, x + m * 150 * s, 18 * s); c.stroke(); for (let i = 0; i < 7; i++) { const px = x + m * (18 + i * 21) * s, py = (16 + Math.sin(i * 1.3) * 5) * s, a = (i % 2 ? 0.8 : -0.35) + r() * 0.3; c.save(); c.translate(px, py); c.scale(m, 1); c.rotate(a); c.fillStyle = i % 3 ? '#2a7d50' : '#1b5f3d'; const l = 33 * s; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.45, -l * 0.34, l, 0); c.quadraticCurveTo(l * 0.45, l * 0.32, 0, 0); c.fill(); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(2, 0); c.lineTo(l * 0.86, 0); c.stroke(); c.restore(); c.strokeStyle = '#7b5634'; c.lineWidth = 3.2 * s; } mandarin(c, x + m * 44 * s, 47 * s, 21 * s); mandarin(c, x + m * 88 * s, 52 * s, 17 * s); }
  mandarin(c, w - 50 * s, h - 40 * s, 23 * s, true); mandarin(c, w - 92 * s, h - 27 * s, 15 * s, true); mandarin(c, 34 * s, h - 30 * s, 17 * s, true);
}

export function stampURL(id) { // little perforated stamp
  const c0 = document.createElement('canvas'), W = 64, H = 78, d = 3; c0.width = W * d; c0.height = H * d; const c = c0.getContext('2d'); c.scale(d, d); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); const sky = { cloth: '#2747a8', pine: '#12574a', night: '#1c2a72', mandarin: '#f7a35c' }[id] || '#2747a8'; c.fillStyle = sky; c.fillRect(6, 6, W - 12, H - 12);
  if (id === 'mandarin') mandarin(c, W / 2, H / 2 + 3, 17); else if (id === 'pine') { c.fillStyle = '#e8f4ef'; stitch(c, 'tree', W / 2 - 5.5 * 3.4, 17, 3.4); } else if (id === 'night') { c.fillStyle = '#eef2ff'; c.fillRect(6, H - 20, W - 12, 14); c.fillStyle = '#b9c8f5'; tower(c, 24, H - 18, 0.62, '#1c2a72'); tower(c, 41, H - 17, 0.48, '#1c2a72'); } else { c.fillStyle = '#f4f7ff'; stitch(c, 'deer', W / 2 - 6.5 * 3.1, 18, 3.1); }
  c.globalCompositeOperation = 'destination-out'; for (let x = 0; x <= W; x += 6.4) for (const y of [0, H]) { c.beginPath(); c.arc(x, y, 1.9, 0, TAU); c.fill(); } for (let y = 0; y <= H; y += 6.5) for (const x of [0, W]) { c.beginPath(); c.arc(x, y, 1.9, 0, TAU); c.fill(); } return c0.toDataURL();
}

export function waxSVG(color, initial, uid = 'w') { // pressed wax, lit from the top left
  const r = rng(17), n = 26, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, q = 43 + Math.sin(a * 3 + 1) * 2.4 + (r() - 0.5) * 4.6; return [50 + Math.cos(a) * q, 50 + Math.sin(a) * q]; }), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = `M${mid(pts[n - 1], pts[0])}`; pts.forEach((p, i) => { d += `Q${p} ${mid(p, pts[(i + 1) % n])}`; }); const ch = String(initial).replace(/[<>&"']/g, '');
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><filter id="${uid}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.1" result="b"/><feSpecularLighting in="b" surfaceScale="4.2" specularConstant="1.25" specularExponent="46" lighting-color="#fff" result="s"><feDistantLight azimuth="232" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".72"/></filter></defs>
  <g filter="url(#${uid})"><path d="${d}" fill="${color}"/></g><g filter="url(#${uid})"><path fill-rule="evenodd" fill="${color}" d="M50 15a35 35 0 1 0 .01 0ZM50 19.5a30.5 30.5 0 1 1-.01 0Z"/><text x="50" y="${/[Ⴀ-ჿ]/.test(ch) ? 63 : 65}" text-anchor="middle" font-size="${/[Ⴀ-ჿ]/.test(ch) ? 54 : 42}" font-family="Shrikhand, 'Noto Serif Georgian', serif" fill="${color}">${ch}</text></g></svg>`;
}
export const lum = (v) => lerp(0, 1, v);

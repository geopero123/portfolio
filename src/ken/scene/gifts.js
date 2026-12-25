import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paperMaterial, ribbonMaterial } from './papers.js';
import { groundHeight } from './sky.js';
import { rng, lerp, TAU, tween, ease, clamp } from '../util.js';

export const BOXES = [['cube', 'Cube'], ['tall', 'Tall'], ['flat', 'Flat'], ['round', 'Hat box']];
const DIM = { cube: [0.74, 0.66, 0.74], tall: [0.56, 0.96, 0.56], flat: [0.98, 0.36, 0.74], round: [0.80, 0.54, 0.80] };

// Project the paper flat onto each side so the pattern keeps one scale everywhere.
function wrapUV(g, scale = 0.92) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const n = b.clone().sub(a).cross(c.clone().sub(a)), ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    [a, b, c].forEach((v, k) => { const [u, w] = ay > ax && ay > az ? [v.x, -v.z] : ax > az ? [v.z * -Math.sign(n.x), v.y] : [v.x * Math.sign(n.z), v.y]; uv[(i + k) * 2] = u / scale + 0.5; uv[(i + k) * 2 + 1] = w / scale; });
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
function drum(r, h, y, seg = 56) { // round box with the paper running round the side
  const pts = [[0.0001, 0], [r - 0.02, 0], [r - 0.006, 0.006], [r, 0.02], [r, h - 0.02], [r - 0.006, h - 0.006], [r - 0.02, h], [0.0001, h]].map(([x, z]) => new THREE.Vector2(x, z));
  const g = new THREE.LatheGeometry(pts, seg).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) if (Math.abs(n.getY(i)) > 0.8) uv.setXY(i, p.getX(i) / 0.92, p.getZ(i) / 0.92); else uv.setXY(i, uv.getX(i) * 3, p.getY(i) / 0.92);
  return g.translate(0, y, 0);
}

function strip(path, width, normalHint, lite) { // a ribbon swept along a curve
  const n = path.length, pos = [], uv = [], idx = [], T = new THREE.Vector3(), B = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    T.copy(path[Math.min(i + 1, n - 1)]).sub(path[Math.max(i - 1, 0)]).normalize(); B.copy(normalHint(i / (n - 1))).addScaledVector(T, -T.dot(normalHint(i / (n - 1)))).normalize();
    const w = (typeof width === 'function' ? width(i / (n - 1)) : width) / 2;
    for (const s of lite ? [-1, 0, 1] : [-1, -0.5, 0, 0.5, 1]) { const q = path[i], bow = (1 - s * s) * 0.012; const N = new THREE.Vector3().crossVectors(B, T); pos.push(q.x + B.x * w * s + N.x * bow, q.y + B.y * w * s + N.y * bow, q.z + B.z * w * s + N.z * bow); uv.push(s, i / (n - 1)); }
    const c = lite ? 3 : 5; if (i < n - 1) for (let k = 0; k < c - 1; k++) { const a = i * c + k, b = a + c; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const plain = (g) => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; };

const bowCache = {};
function bowParts(lite = false) {
  if (bowCache[lite]) return bowCache[lite]; const loops = [], w = 0.125, steps = lite ? 14 : 26, tail = lite ? 9 : 18;
  const loop = (a, L, rise, tilt) => {
    const out = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), side = new THREE.Vector3(out.z, 0, -out.x), pts = [];
    for (let i = 0; i <= steps; i++) { const t = i / steps, s = Math.sin(Math.PI * t), x = L * Math.pow(s, 0.85), y = rise * s * 0.55 + Math.sin(TAU * t) * L * 0.27 + 0.015; pts.push(out.clone().multiplyScalar(x).setY(y).addScaledVector(side, Math.sin(Math.PI * t) * tilt)); }
    return strip(pts, (t) => w * (0.34 + 0.66 * Math.pow(Math.sin(Math.PI * t), 0.7)), () => side, lite);
  };
  for (let i = 0; i < 4; i++) loops.push(loop(i * (TAU / 4) + 0.75, 0.27, 0.10, 0.02));
  for (let i = 0; i < 4; i++) loops.push(loop(i * (TAU / 4) + 0.75 + TAU / 8, 0.215, 0.24, -0.02));
  for (let i = 0; i < 2; i++) loops.push(loop(i * Math.PI + 0.3, 0.135, 0.30, 0));
  const tails = [0.2, 2.6].map((a, k) => { const out = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), side = new THREE.Vector3(out.z, 0, -out.x), pts = []; for (let i = 0; i <= tail; i++) { const t = i / tail; pts.push(out.clone().multiplyScalar(0.03 + t * 0.36).addScaledVector(side, Math.sin(t * 5 + k) * 0.03).setY(0.03 + Math.sin(t * Math.PI * 2.1) * 0.035 * (1 - t * 0.4))); } return strip(pts, 0.1, () => side, lite); });
  const knot = new THREE.SphereGeometry(0.052, lite ? 8 : 14, lite ? 6 : 10).scale(1.15, 0.8, 1.15).translate(0, 0.055, 0);
  return (bowCache[lite] = { loops: loops.map(plain), tails: tails.map(plain), knot: plain(knot) });
}

const cache = new Map();
function boxParts(kind, lite = false) {
  const id = kind + lite; if (cache.has(id)) return cache.get(id); const rs = lite ? 1 : 3;
  const [w, h, d] = DIM[kind] || DIM.cube, lidH = Math.min(0.2, h * 0.3), lip = 0.022, bw = 0.105; let base, lid;
  if (kind === 'round') { base = drum(w / 2, h - lidH + 0.03, 0, lite ? 36 : 56); lid = drum(w / 2 + lip, lidH, 0, lite ? 36 : 56); } else {
    base = wrapUV(new RoundedBoxGeometry(w, h - lidH + 0.03, d, rs, 0.018).translate(0, (h - lidH + 0.03) / 2, 0));
    lid = wrapUV(new RoundedBoxGeometry(w + lip * 2, lidH, d + lip * 2, rs, 0.02).translate(0, lidH / 2, 0));
  }
  const bar = (x, y, z, yy) => new RoundedBoxGeometry(x, y, z, lite ? 1 : 2, 0.006).translate(0, yy, 0), t = 0.016, hb = h - lidH;
  const bands = (W, H, D, yy) => { const g = [bar(bw, H, D + t, yy), bar(W + t, H, bw, yy)]; return mergeGeometries(g.map(plain)); };
  const parts = { w, h, d, lidH, base: plain(base), lid: plain(lid), bandBase: bands(w, hb + 0.004, d, hb / 2), bandLid: bands(w + lip * 2, lidH + 0.018, d + lip * 2, lidH / 2 + 0.002) };
  // one merged copy for gifts at rest in the snow
  const b = bowParts(lite), bow = mergeGeometries([...b.loops, ...b.tails, b.knot]).translate(0, h + 0.012, 0), at = parts.h - lidH;
  parts.rest = mergeGeometries([parts.base, parts.lid.clone().translate(0, at, 0)]);
  parts.restRibbon = mergeGeometries([parts.bandBase, parts.bandLid.clone().translate(0, at, 0), bow]);
  cache.set(id, parts); return parts;
}

// ---- where gifts land: fanned out in front first, then round the sides and back ----
const spots = (() => {
  const list = [], r = rng(99);
  for (const [R, n, o] of [[4.3, 17, 0.5], [5.2, 21, 0], [3.45, 13, 0.5], [6.5, 25, 0], [7.5, 29, 0.5], [8.5, 33, 0]]) for (let i = 0; i < n; i++) {
    let a = ((i + o) / n) * TAU; if (a > Math.PI) a -= TAU;
    if (R < 4 && Math.abs(a) < 0.72) continue; // the letters stand here
    list.push({ a: a + (r() - 0.5) * 0.09, R: R + (r() - 0.5) * 0.34, ry: (r() - 0.5) * 0.9, cost: Math.abs(a) * 1.15 + Math.max(0, R - 4.5) * 0.62 + (R < 4 ? 0.1 : 0) + (r() - 0.5) * 0.12 });
  }
  return list.sort((x, y) => x.cost - y.cost);
})();
export function giftSpot(seq) {
  const s = spots[seq % spots.length], tier = Math.floor(seq / spots.length), a = s.a + tier * 0.12, R = s.R + tier * 0.4, x = Math.sin(a) * R, z = Math.cos(a) * R;
  return { x, z, y: groundHeight(x, z) - 0.035 + tier * 0.6, ry: a + s.ry };
}

export function makeRestingGift(g, tier) {
  const p = boxParts(g.box), q = boxParts(g.box, true), o = new THREE.Group();
  const a = new THREE.Mesh(p.rest, paperMaterial(g.paper, tier)), b = new THREE.Mesh(p.restRibbon, ribbonMaterial(g.ribbon));
  for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; m.renderOrder = -15; o.add(m); }
  o.userData = { gift: g, h: p.h, lods: [[a, p.rest, q.rest], [b, p.restRibbon, q.restRibbon]], box: new THREE.Box3(new THREE.Vector3(-p.w / 2 - 0.06, 0, -p.d / 2 - 0.06), new THREE.Vector3(p.w / 2 + 0.06, p.h + 0.3, p.d / 2 + 0.06)) }; return o;
}

export class Pile {
  constructor(world) { this.world = world; this.group = new THREE.Group(); this.items = new Map(); this.hung = new Map(); world.scene.add(this.group); this.ray = new THREE.Raycaster(); }
  has(id) { return this.items.has(id) || this.hung.has(id); }
  add(g, { drop = false, delay = 0, onLand } = {}) {
    if (this.has(g.id)) return null;
    if (g.opened) { this.hang(g); return null; }
    const o = makeRestingGift(g, this.world.tier), s = giftSpot(g.seq); o.position.set(s.x, s.y, s.z); o.rotation.y = s.ry; o.userData.y = s.y; this.group.add(o); this.items.set(g.id, o); for (const [m, near, far] of o.userData.lods) this.world.shared.lod.add(m, near, far, 11, new THREE.Vector3(s.x, s.y, s.z));
    const shadow = () => (this.world.renderer.shadowMap.needsUpdate = true);
    if (drop && !this.world.reduced) { o.position.y = s.y + 7; o.visible = false;
      tween(1.15, (v, k) => { o.visible = true; o.position.y = s.y + 7 * (1 - v); o.rotation.y = s.ry + (1 - k) * 2.2; const q = 1 - 0.12 * Math.sin(clamp((k - 0.36) * 4, 0, 1) * Math.PI); o.scale.set(2 - q, q, 2 - q); if (k > 0.36 && !o.userData.landed) { o.userData.landed = true; this.puff(s); onLand?.(); } if (k > 0.3) shadow(); }, { delay, e: ease.bounce }).then(() => { o.scale.set(1, 1, 1); shadow(); });
    } else { shadow(); onLand?.(); }
    return o;
  }
  remove(id) { const o = this.items.get(id); if (o) { this.group.remove(o); this.items.delete(id); const L = this.world.shared.lod; L.list = L.list.filter((e) => !o.children.includes(e.mesh)); this.world.renderer.shadowMap.needsUpdate = true; } const k = this.hung.get(id); if (k) { this.world.scene.remove(k.obj); k.slot.used = null; this.hung.delete(id); } }
  // an opened gift's keepsake goes up on the tree
  hang(g) {
    if (this.hung.has(g.id) || !g.keepsake) return null; const slot = this.world.tree.slots.find((s) => !s.used); if (!slot) return null; slot.used = g.id;
    const obj = makeKeepsake(g.keepsake, this.world.tier, true), k = lerp(0.60, 0.44, slot.t); obj.scale.setScalar(k); obj.position.set(slot.p.x, slot.p.y - 0.02, slot.p.z).addScaledVector(slot.out, 0.09); obj.rotation.y = slot.a; obj.traverse((m) => { if (m.isMesh) m.castShadow = false; }); obj.userData.box = new THREE.Box3(new THREE.Vector3(-0.32, -1, -0.32), new THREE.Vector3(0.32, 0.1, 0.32));
    const ph = slot.a * 7; this.world.ticks.push((dt, t) => { if (!obj.userData.flying) obj.rotation.z = Math.sin(t * 0.9 + ph) * 0.045; });
    this.world.scene.add(obj); this.hung.set(g.id, { obj, slot }); return obj;
  }
  puff(s) {
    const n = 46, pos = new Float32Array(n * 3), vel = [], r = Math.random; for (let i = 0; i < n; i++) { const a = r() * TAU, q = 0.25 + r() * 0.2; pos.set([Math.sin(a) * q, 0.06, Math.cos(a) * q], i * 3); vel.push([Math.sin(a) * (0.5 + r()), 0.5 + r() * 1.1, Math.cos(a) * (0.5 + r())]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const base = pos.slice(), m = new THREE.Points(g, new THREE.PointsMaterial({ color: '#eaf0ff', size: 0.075, transparent: true, depthWrite: false })); m.position.set(s.x, s.y, s.z); this.world.scene.add(m);
    tween(1.1, (_, k) => { for (let i = 0; i < n; i++) { const t = k * 0.9; pos[i * 3] = base[i * 3] + vel[i][0] * t * 0.7; pos[i * 3 + 1] = Math.max(0.02, base[i * 3 + 1] + vel[i][1] * t - 1.9 * t * t); pos[i * 3 + 2] = base[i * 3 + 2] + vel[i][2] * t * 0.7; } g.attributes.position.needsUpdate = true; m.material.opacity = 0.9 * (1 - k); }, { e: ease.linear }).then(() => { this.world.scene.remove(m); g.dispose(); m.material.dispose(); });
  }
  pick(x, y) { // screen px -> gift. Tests boxes, not triangles, so it is free to run on every mouse move
    this.ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), this.world.camera); let best = null, dist = 1e9;
    const test = (obj, make) => { if (!obj.visible) return; INV.copy(obj.matrixWorld).invert(); RAY.copy(this.ray.ray).applyMatrix4(INV); if (!RAY.intersectBox(obj.userData.box, HIT)) return; const d = HIT.applyMatrix4(obj.matrixWorld).distanceTo(this.ray.ray.origin); if (d < dist) { dist = d; best = make(); } };
    for (const o of this.items.values()) test(o, () => ({ gift: o.userData.gift, obj: o })); const D = this.world.camera.position, front = Math.hypot(D.x, D.z) + 0.6; for (const [id, k] of this.hung) if (D.distanceTo(k.obj.position) < front) test(k.obj, () => ({ hungId: id, obj: k.obj })); return best;
  }
}
const INV = new THREE.Matrix4(), RAY = new THREE.Ray(), HIT = new THREE.Vector3();

// ---- Keepsakes ----------------------------------------------------------------
export const KEEPSAKES = [
  ['mandarin', 'Mandarin', 'A mandarin, because New Year smells like one'], ['churchkhela', 'Churchkhela', 'A churchkhela, walnuts dipped in grape'], ['chichilaki', 'Chichilaki', 'A chichilaki, the curly Georgian Christmas tree'], ['globe', 'Snow globe', 'A snow globe with its own little winter'],
  ['bell', 'Bell', 'A bell, for good news'], ['star', 'Paper star', 'A paper star for the window'], ['candy', 'Candy cane', 'A candy cane'], ['heart', 'Glass heart', 'A glass heart, handle with care'],
];
const M = {}; const mat = (k, f) => (M[k] ||= f());
const goldM = () => mat('gold', () => new THREE.MeshStandardMaterial({ color: '#f0bb5a', metalness: 1, roughness: 0.22, envMapIntensity: 1.5 }));
export function makeKeepsake(kind, tier, lite = false) { // `lite` for ornaments hanging on the tree, a few dozen pixels tall
  const g = new THREE.Group(), add = (geo, m, p, r, s) => { const o = new THREE.Mesh(geo, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (s) o.scale.set(...[].concat(s, s, s).slice(0, 3)); o.castShadow = true; g.add(o); return o; };
  const hook = (y) => { add(new THREE.CylinderGeometry(0.004, 0.004, 0.2, 5), goldM(), [0, y + 0.1, 0]); };
  const body = new THREE.Group();
  if (kind === 'mandarin') {
    const geo = new THREE.SphereGeometry(0.3, lite ? 22 : 48, lite ? 16 : 32), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rr = Math.hypot(x, z) / 0.3; p.setY(i, y * 0.86 - (y > 0 ? 0.045 : -0.02) * Math.exp(-rr * rr * 9)); } geo.computeVertexNormals();
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256); const r = rng(2); c.fillStyle = '#777'; for (let i = 0; i < 1500; i++) { c.beginPath(); c.arc(r() * 256, r() * 256, 0.8 + r() * 1.4, 0, TAU); c.fill(); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.4, 1.4);
    add(geo, new THREE.MeshPhysicalMaterial({ color: '#f5821c', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, bumpMap: t, bumpScale: 1.1 }), [0, -0.3, 0]); const lm = new THREE.MeshPhysicalMaterial({ color: '#1f7a45', roughness: 0.35, clearcoat: 0.5, side: THREE.DoubleSide });
    for (const [a, l] of [[0.6, 0.3], [2.5, 0.23]]) { const q = new THREE.PlaneGeometry(0.15 * (l / 0.3), l, 6, 12).translate(0, l / 2, 0), u = q.attributes.position; for (let i = 0; i < u.count; i++) { const v = u.getY(i) / l, x = u.getX(i) * Math.sin(Math.PI * Math.min(v * 1.02, 1)) * 1.25; u.setXYZ(i, x, u.getY(i), Math.abs(x) * 0.5 - v * v * 0.09); } q.computeVertexNormals(); add(q, lm, [0, -0.09, 0], [1.05, a, 0, 'YXZ']); }
    add(new THREE.CylinderGeometry(0.012, 0.018, 0.09, 8), new THREE.MeshStandardMaterial({ color: '#5b4a2a' }), [0, -0.06, 0]); hook(-0.03);
  } else if (kind === 'churchkhela') {
    const pts = [], r = rng(6), geo = new THREE.CylinderGeometry(0.075, 0.075, 0.86, lite ? 12 : 26, lite ? 42 : 80, false).translate(0, -0.52, 0), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = clamp((y + 0.95) / 0.86), a = Math.atan2(p.getX(i), p.getZ(i)), rr = Math.hypot(p.getX(i), p.getZ(i)); if (rr < 0.01) continue; const b = Math.abs(Math.sin(t * Math.PI * 7)), end = Math.pow(Math.sin(Math.PI * clamp(t * 0.98 + 0.01)), 0.22), k = (0.068 + 0.036 * Math.pow(b, 0.6) + 0.010 * Math.sin(a * 2 + t * 21) + 0.006 * Math.sin(a * 5 + t * 40)) * end; p.setX(i, Math.sin(a) * k * (rr / 0.075)); p.setZ(i, Math.cos(a) * k * (rr / 0.075)); } geo.computeVertexNormals();
    add(geo, new THREE.MeshPhysicalMaterial({ color: '#5c1020', roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: '#e8c7cf' })); add(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), new THREE.MeshStandardMaterial({ color: '#efe3cf' }), [0, -0.02, 0]); add(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 6), M.gold || goldM(), [0, -0.98, 0]); void pts, r;
  } else if (kind === 'chichilaki') {
    const curls = [], r = rng(12); // shaved hazel: long curls falling from the top of a stick
    for (let i = 0; i < (tier.high && !lite ? 190 : 120); i++) { const a = i * 2.39996, k = i / 190, L = lerp(0.20, 0.66, Math.pow(k * (tier.high && !lite ? 1 : 1.55), 0.8)) * (0.85 + r() * 0.3), out = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), side = new THREE.Vector3(out.z, 0, -out.x), y0 = 0.05 - k * 0.1, spread = 0.10 + 0.24 * k * (tier.high && !lite ? 1 : 1.5) + r() * 0.05, pts = [];
      const J = lite ? 9 : 16; for (let j = 0; j <= J; j++) { const t = j / J, curl = t > 0.62 ? (t - 0.62) / 0.38 : 0; pts.push(new THREE.Vector3(0, y0 - L * t + (curl ? Math.sin(curl * 4.6) * 0.05 + curl * L * 0.18 : 0), 0).addScaledVector(out, 0.012 + spread * Math.sin(t * 1.75) + (curl ? (1 - Math.cos(curl * 4.6)) * 0.035 : 0))); } curls.push(plain(strip(pts, (t) => (lite ? 0.021 : 0.017) * (1 - t * 0.45), () => side, lite))); }
    add(mergeGeometries(curls), new THREE.MeshStandardMaterial({ color: '#f3e3c3', roughness: 0.72, side: THREE.DoubleSide }), [0, -0.12, 0]); add(new THREE.CylinderGeometry(0.017, 0.02, 0.98, 10), new THREE.MeshStandardMaterial({ color: '#8a5a36', roughness: 0.9 }), [0, -0.52, 0]);
    const berry = new THREE.SphereGeometry(0.021, 12, 10), bm = new THREE.MeshPhysicalMaterial({ color: '#c0122f', roughness: 0.2, clearcoat: 1 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.03 + (i % 3) * 0.028; add(berry, bm, [Math.sin(a) * q, -0.045 - (i % 3) * 0.02, Math.cos(a) * q]); } hook(-0.03);
  } else if (kind === 'globe') {
    add(new THREE.SphereGeometry(0.3, lite ? 24 : 48, lite ? 16 : 32), new THREE.MeshPhysicalMaterial({ color: '#dcebff', transparent: true, opacity: 0.17, roughness: 0.02, metalness: 0.1, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false }), [0, -0.33, 0]).renderOrder = 2;
    add(new THREE.SphereGeometry(0.284, 32, 12, 0, TAU, Math.PI * 0.60, Math.PI * 0.4), new THREE.MeshStandardMaterial({ color: '#eef3ff', roughness: 0.9 }), [0, -0.33, 0]); add(new THREE.CircleGeometry(0.27, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#eef3ff', roughness: 0.9 }), [0, -0.418, 0]);
    add(new THREE.LatheGeometry([[0.001, 0], [0.24, 0], [0.25, 0.03], [0.225, 0.06], [0.215, 0.11], [0.19, 0.13]].map(([x, y]) => new THREE.Vector2(x, y)), 40), new THREE.MeshPhysicalMaterial({ color: '#8f1430', roughness: 0.3, clearcoat: 1 }), [0, -0.66, 0]); add(new THREE.TorusGeometry(0.222, 0.011, 8, 48).rotateX(Math.PI / 2), goldM(), [0, -0.575, 0]);
    const gm = new THREE.MeshStandardMaterial({ color: '#17694c', roughness: 0.8 }); [0, 1, 2].forEach((i) => add(new THREE.ConeGeometry(0.10 - i * 0.024, 0.13, 14), gm, [0, -0.345 + i * 0.072, 0])); add(new THREE.IcosahedronGeometry(0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd27a').multiplyScalar(2.4) }), [0, -0.128, 0]);
    const r = rng(3), pos = []; for (let i = 0; i < 90; i++) { const a = r() * TAU, q = Math.cbrt(r()) * 0.25, u = r() * 2 - 1, s = Math.sqrt(1 - u * u); pos.push(Math.sin(a) * s * q, Math.max(u * q, -0.07), Math.cos(a) * s * q); } const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const sn = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#fff', size: 0.017 })); sn.position.y = -0.33; g.add(sn); add(new THREE.CylinderGeometry(0.03, 0.035, 0.04, 12), goldM(), [0, -0.025, 0]); hook(-0.01);
  } else if (kind === 'bell') {
    const pr = new THREE.SplineCurve([[0.03, 0], [0.11, -0.03], [0.155, -0.13], [0.185, -0.30], [0.245, -0.43], [0.30, -0.49]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(30); const inner = pr.map((v) => new THREE.Vector2(Math.max(v.x - 0.018, 0.001), v.y - 0.004)).reverse();
    add(new THREE.LatheGeometry([...pr, new THREE.Vector2(0.302, -0.505), ...inner], lite ? 26 : 56), new THREE.MeshPhysicalMaterial({ color: '#f0b54a', metalness: 1, roughness: 0.16, clearcoat: 1, side: THREE.DoubleSide, envMapIntensity: 1.6 })); for (const [y, q] of [[-0.40, 0.232], [-0.12, 0.152]]) add(new THREE.TorusGeometry(q, 0.009, lite ? 5 : 8, lite ? 26 : 56).rotateX(Math.PI / 2), goldM(), [0, y, 0]); add(new THREE.SphereGeometry(0.052, 20, 14), goldM(), [0, -0.53, 0]);
    const b = bowParts(lite), bow = new THREE.Mesh(mergeGeometries([...b.loops, ...b.tails, b.knot]), ribbonMaterial('cranberry')); bow.scale.setScalar(0.72); bow.position.set(0, -0.01, 0); g.add(bow); hook(0.1);
  } else if (kind === 'star') {
    const pos = [], n = 7, R = 0.36, q = 0.15, D = 0.10; for (const s of [1, -1]) for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + Math.PI / 2, b = ((i + 1) / (n * 2)) * TAU + Math.PI / 2, ra = i % 2 ? q : R, rb = i % 2 ? R : q, A = [Math.cos(a) * ra, Math.sin(a) * ra, 0], B = [Math.cos(b) * rb, Math.sin(b) * rb, 0], C = [0, 0, D * s]; pos.push(...C, ...(s > 0 ? [...A, ...B] : [...B, ...A])); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); add(geo, new THREE.MeshStandardMaterial({ color: '#ffe2ad', emissive: '#ff9a3c', emissiveIntensity: 0.62, roughness: 0.75, flatShading: true }), [0, -0.38, 0]); hook(-0.03);
  } else if (kind === 'candy') {
    const cu = new THREE.CatmullRomCurve3([[0, -0.86, 0], [0, -0.5, 0], [0, -0.22, 0], [0.035, -0.08, 0], [0.13, -0.02, 0], [0.225, -0.08, 0], [0.25, -0.2, 0]].map((v) => new THREE.Vector3(...v))), cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#fbf7fa'; c.fillRect(0, 0, 256, 64);
    for (let k = -2; k < 6; k++) for (const [o, w, col] of [[0, 30, '#c51237'], [42, 7, '#c51237']]) { c.fillStyle = col; const x = k * 64 + o; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w + 64, 64); c.lineTo(x + 64, 64); c.fill(); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1);
    const cm = new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }); add(new THREE.TubeGeometry(cu, lite ? 32 : 90, 0.05, lite ? 10 : 22), cm); add(new THREE.SphereGeometry(0.05, 22, 14), cm, [0, -0.86, 0]); add(new THREE.SphereGeometry(0.05, 22, 14), cm, [0.25, -0.2, 0]);
  } else {
    // a sphere pulled into a heart
    const geo = new THREE.SphereGeometry(15, lite ? 30 : 72, lite ? 24 : 56).rotateY(Math.PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), Y = p.getY(i), ax = Math.sqrt(x * x + 0.35); p.setXYZ(i, x * 0.0205, ((Y - 4 + ax * Math.sqrt(Math.max(0, (20 - ax) / 15))) / 1.2) * 0.0205, (p.getZ(i) / (2 - Y / 15)) * 0.0205); } geo.computeVertexNormals();
    add(geo, new THREE.MeshPhysicalMaterial({ color: '#c30f35', roughness: 0.04, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.1, emissive: '#7a0018', emissiveIntensity: 0.35 }), [0, -0.30, 0]); add(new THREE.CylinderGeometry(0.03, 0.034, 0.08, 14), goldM(), [0, -0.09, 0]); hook(-0.06);
  }
  void body; g.userData.kind = kind; return g;
}

// ---- The close-up stage: wrapping a gift, and opening one ----------------------
export class Stage {
  constructor(world) {
    this.world = world; this.scene = new THREE.Scene(); this.scene.environment = world.env; this.scene.environmentIntensity = 0.75; this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40); this.camera.position.set(0, 0.55, 5.2); this.camera.lookAt(0, 0, 0);
    const key = new THREE.DirectionalLight('#fff1dc', 2.6); key.position.set(-2.4, 4, 4); key.castShadow = false; const rim = new THREE.DirectionalLight('#8fb0ff', 2.6); rim.position.set(3, 2.4, -3); const low = new THREE.DirectionalLight('#ff9f86', 0.9); low.position.set(3, -1, 3); this.scene.add(key, rim, low, new THREE.HemisphereLight('#c3cfff', '#5b4a78', 0.5));
    this.dim = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 }, c: { value: new THREE.Vector2() }, asp: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'varying vec2 u; uniform float a,asp; uniform vec2 c; void main(){ float d=length((u-c)*vec2(asp,1.)); gl_FragColor=vec4(mix(vec3(.030,.040,.150),vec3(.006,.010,.055),smoothstep(0.,1.6,d)),a*mix(.74,.93,smoothstep(.1,1.5,d))); }' }));
    this.dim.renderOrder = -5; this.dim.frustumCulled = false; this.scene.add(this.dim); this.holder = new THREE.Group(); this.scene.add(this.holder); this.spin = 0; this.vspin = 0; this.offset = { x: 0, y: 0, s: 1 }; this.cur = { x: 0, y: 0, s: 1 };
    world.stage = this; world.stagePass.scene = this.scene; world.stagePass.camera = this.camera; world.ticks.push((dt, t) => this.tick(dt, t)); this.resize(world.w, world.h);
  }
  resize(w, h) { this.camera.aspect = w / h; this.camera.fov = w > h ? 30 : 38; this.camera.updateProjectionMatrix(); this.dim.material.uniforms.asp.value = w / h; }
  show(v = 1) { this.on = v; if (v) this.world.stagePass.enabled = true; return tween(0.5, (k) => { const d = v ? k : 1 - k; this.dim.material.uniforms.a.value = d; }).then(() => { if (!this.on) { this.world.stagePass.enabled = false; this.clear(); } }); }
  clear() { this.holder.clear(); this.parts = null; }
  frameTo(x, y, s) { this.offset = { x, y, s }; }
  tick(dt, t) {
    if (!this.world.stagePass.enabled) return; const k = 1 - Math.exp(-6 * dt), c = this.cur, o = this.offset; for (const q of ['x', 'y', 's']) c[q] += (o[q] - c[q]) * k;
    this.vspin *= Math.exp(-3 * dt); this.spin += (this.vspin + (this.auto ?? 0.35)) * dt; const hh = Math.tan((this.camera.fov * Math.PI) / 360) * 5.2; this.holder.position.set(c.x * hh * this.camera.aspect, c.y * hh + (this.still ? 0 : Math.sin(t * 1.1) * 0.03), 0); this.holder.scale.setScalar(c.s); this.holder.rotation.set(0.16, this.spin, 0); this.dim.material.uniforms.c.value.set(c.x, c.y);
    this.parts?.keep && this.parts.keepSpin && (this.parts.keep.rotation.y += dt * 1.5);
  }
  setGift(g, { animate = false } = {}) {
    this.clear(); const p = boxParts(g.box), pm = paperMaterial(g.paper, this.world.tier), rm = ribbonMaterial(g.ribbon), root = new THREE.Group(), lid = new THREE.Group(), base = new THREE.Group(), bow = new THREE.Group(); root.position.y = -p.h / 2 - 0.05; lid.position.y = p.h - p.lidH;
    base.add(new THREE.Mesh(p.base, pm), new THREE.Mesh(p.bandBase, rm)); const lidBand = new THREE.Mesh(p.bandLid, rm); lid.add(new THREE.Mesh(p.lid, pm), lidBand); const b = bowParts(), loops = [...b.loops, ...b.tails].map((q) => new THREE.Mesh(q, rm)); bow.add(...loops, new THREE.Mesh(b.knot, rm)); bow.position.y = p.lidH + 0.012; lid.add(bow);
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(p.w * 0.93, p.d * 0.93).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc27a').multiplyScalar(2.2) })); if (g.box === 'round') inside.geometry = new THREE.CircleGeometry(p.w * 0.465, 40).rotateX(-Math.PI / 2); inside.position.y = p.h - p.lidH + 0.032; inside.visible = false; base.add(inside);
    root.add(base, lid); this.holder.add(root); this.parts = { p, root, base, lid, lidBand, bandBase: base.children[1], bow, loops, inside }; if (animate) tween(0.55, (v) => root.scale.setScalar(v), { e: ease.back }); return root;
  }
  peek(kind) { // show the keepsake floating over the box while choosing it
    const P = this.parts; if (!P) return; if (P.keep) P.root.remove(P.keep); if (!kind) { tween(0.4, (v) => { P.lid.position.y = lerp(P.lid.position.y, P.p.h - P.p.lidH, v); P.lid.rotation.z *= 1 - v; P.lid.position.x *= 1 - v; }); P.keep = null; P.inside.visible = false; return; }
    const k = makeKeepsake(kind, this.world.tier); P.keep = k; P.keepSpin = true; P.root.add(k); P.inside.visible = true; tween(0.6, (v) => { k.scale.setScalar(0.92 * v); k.position.y = lerp(P.p.h - 0.1, P.p.h + 0.98, v); }, { e: ease.back }); const x0 = P.lid.position.x; tween(0.5, (v) => { P.lid.position.x = lerp(x0, -P.p.w * 0.86, v); P.lid.position.y = P.p.h - P.p.lidH + 0.06 * v; P.lid.rotation.z = 0.62 * v; });
  }
  async untie() { const P = this.parts; P.loops.forEach((l, i) => tween(0.55, (v) => { l.scale.set(1 + v * 0.35, 1 - v * 0.92, 1 + v * 0.35); l.rotation.y = v * (i % 2 ? 0.9 : -0.9); }, { delay: i * 0.035, e: ease.inOut })); await tween(0.55, () => {}, { delay: 0.32 });
    await tween(0.62, (v) => { P.bow.position.y = P.p.lidH + 0.012 - v * 0.02; for (const m of [P.bow, P.lidBand, P.bandBase]) { m.scale.set(1 + v * 0.9, m === P.bow ? 1 : 1 - v * 0.6, 1 + v * 0.9); m.position.y -= v * 0.012; m.rotation.y = v * 0.9; } P.bow.visible = v < 0.72; P.lidBand.visible = P.bandBase.visible = v < 0.86; }, { e: ease.in }); }
  async open(kind) {
    const P = this.parts, y0 = P.p.h - P.p.lidH; P.inside.visible = true; this.burst(P); tween(1.15, (v, k) => { P.lid.position.set(-1.35 * v, y0 + 1.55 * Math.sin(k * Math.PI * 0.62) - k * k * 0.5, -0.55 * v); P.lid.rotation.set(v * 0.7, v * 1.4, v * 2.5); if (k > 0.8) P.lid.scale.setScalar(clamp(1 - (k - 0.8) * 5)); }, { e: ease.out });
    const k = makeKeepsake(kind, this.world.tier); P.keep = k; P.keepSpin = true; P.root.add(k); await tween(1.35, (v) => { k.scale.setScalar(lerp(0.2, 1.22, v)); k.position.y = lerp(P.p.h - 0.2, P.p.h + 1.12, v); }, { delay: 0.18, e: ease.back });
  }
  burst(P) {
    const n = 150, pos = new Float32Array(n * 3), v = [], col = new Float32Array(n * 3), pal = ['#ffd27a', '#fff2d2', '#ff8f9e', '#a9cdff'].map((c) => new THREE.Color(c).multiplyScalar(1.7)); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = Math.pow(Math.random(), 0.6); v.push([Math.sin(a) * s * 1.5, 2.1 + Math.random() * 2.3, Math.cos(a) * s * 1.5]); pal[i % 4].toArray(col, i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.048, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: dot() })); P.root.add(m); const y = P.p.h - 0.15;
    tween(2.3, (_, k) => { const t = k * 1.9; for (let i = 0; i < n; i++) { const d = 1 - Math.exp(-2.2 * t); pos[i * 3] = v[i][0] * d * 0.62; pos[i * 3 + 1] = y + v[i][1] * d * 0.55 - 0.42 * t * t; pos[i * 3 + 2] = v[i][2] * d * 0.62; } g.attributes.position.needsUpdate = true; m.material.opacity = 1 - k * k; }, { e: ease.linear }).then(() => { P.root.remove(m); g.dispose(); });
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { a: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.); mv.xy+=position.xy; gl_Position=projectionMatrix*mv; }', fragmentShader: 'varying vec2 u; uniform float a; void main(){ float x=abs(u.x-.5)*2.; float w=mix(.26,.95,u.y); float s=smoothstep(w,0.,x)*smoothstep(1.,.05,u.y)*smoothstep(0.,.06,u.y); gl_FragColor=vec4(vec3(1.,.72,.38)*s*a,1.); }' })); beam.position.y = P.p.h + 1.25; P.root.add(beam); tween(0.8, (q) => (beam.material.uniforms.a.value = q * 0.62)).then(() => tween(2.6, (q) => (beam.material.uniforms.a.value = 0.62 - q * 0.5)));
  }
  // Compile and upload everything the close-up uses while nothing is happening, so the first gift opens without a hitch.
  async warm(gifts) {
    const w = this.world, tmp = new THREE.Group(); for (const [k] of KEEPSAKES) tmp.add(makeKeepsake(k, w.tier)); for (const g of gifts) { paperMaterial(g.paper, w.tier); boxParts(g.box); } const p = boxParts('cube'); tmp.add(new THREE.Mesh(p.base, paperMaterial('cloth', w.tier)), new THREE.Mesh(p.base, paperMaterial('stars', w.tier)), new THREE.Mesh(p.base, paperMaterial('knit', w.tier)), new THREE.Mesh(p.bandBase, ribbonMaterial('gold')));
    this.scene.add(tmp); const rt = w.renderer.getRenderTarget(); w.renderer.setRenderTarget(w.postfx.scene); const done = w.renderer.compileAsync(this.scene, this.camera); w.renderer.setRenderTarget(rt); this.scene.remove(tmp); await done.catch(() => {});
  }
  drag(dx) { this.vspin = clamp(this.vspin + dx * 0.05, -9, 9); }
}
let dotT; function dot() { if (dotT) return dotT; const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(0.35, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return (dotT = new THREE.CanvasTexture(c)); }

// Little pictures of each keepsake for the picker, taken with the real renderer. One at a time, so they can be made in quiet moments.
let booth; const thumbs = {};
export function keepsakeThumb(world, id, size = 168) {
  if (thumbs[id]) return thumbs[id]; const r = world.renderer;
  if (!booth) { const sc = new THREE.Scene(), k = new THREE.DirectionalLight('#fff2e0', 3); sc.environment = world.env; sc.environmentIntensity = 0.9; k.position.set(-2, 3, 4); sc.add(k, new THREE.HemisphereLight('#dfe6ff', '#8a7aa8', 1)); booth = { sc, cam: new THREE.PerspectiveCamera(24, 1, 0.1, 10), rt: new THREE.WebGLRenderTarget(size, size, { samples: 4 }) }; booth.rt.texture.colorSpace = THREE.SRGBColorSpace; }
  const { sc, cam, rt } = booth, px = new Uint8Array(size * size * 4), clr = new THREE.Color(), a0 = r.getClearAlpha(), t0 = r.toneMapping, upd = r.shadowMap.needsUpdate; r.getClearColor(clr); r.setClearColor(0, 0); r.toneMapping = THREE.NoToneMapping; r.shadowMap.needsUpdate = false;
  const o = makeKeepsake(id, world.tier); o.rotation.y = -0.35; sc.add(o); const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), d = (Math.max(s.x, s.y) * 0.56) / Math.tan((12 * Math.PI) / 180) + 0.2; cam.position.set(c.x, c.y + 0.12, c.z + d); cam.lookAt(c); r.setRenderTarget(rt); r.clear(); r.render(sc, cam); r.readRenderTargetPixels(rt, 0, 0, size, size, px); sc.remove(o);
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const x = cv.getContext('2d'), im = x.createImageData(size, size); for (let y = 0; y < size; y++) im.data.set(px.subarray((size - 1 - y) * size * 4, (size - y) * size * 4), y * size * 4); for (let i = 0; i < im.data.length; i += 4) { const al = im.data[i + 3] / 255; if (al > 0 && al < 1) for (let q = 0; q < 3; q++) im.data[i + q] = Math.min(255, im.data[i + q] / al); } x.putImageData(im, 0, 0);
  r.setRenderTarget(null); r.setClearColor(clr, a0); r.toneMapping = t0; r.shadowMap.needsUpdate = upd; return (thumbs[id] = cv.toDataURL());
}

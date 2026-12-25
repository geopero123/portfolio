// A small Svan village: defensive stone towers, houses, and the forest around the clearing.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, TAU, lerp, smooth, noise } from '../util.js';
import { groundHeight } from './sky.js';
import { matte } from './fast.js';

const paint = (g, hex, k = 1) => {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv');
  const col = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = k * (0.86 + 0.28 * noise(g.attributes.position.getX(i) * 5, g.attributes.position.getY(i) * 7)); a.set([col.r * v, col.g * v, col.b * v], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
};
const taper = (g, k) => { // scale the top of a box
  const p = g.attributes.position; g.computeBoundingBox(); const { min, max } = g.boundingBox;
  for (let i = 0; i < p.count; i++) { const t = (p.getY(i) - min.y) / (max.y - min.y), s = lerp(1, k, t); p.setX(i, p.getX(i) * s); p.setZ(i, p.getZ(i) * s); }
  g.computeVertexNormals(); return g;
};
const gable = (w, h, d) => {
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
};

export function makeVillage(shared) {
  const r = rng(11), stone = [], win = [];
  const window_ = (x, y, z, w, h, ry, m) => { const g = new THREE.PlaneGeometry(w, h); g.translate(0, 0, 0); g.rotateY(ry); g.translate(x, y, z); g.applyMatrix4(m); g.deleteAttribute('uv'); win.push(g); };
  const put = (parts, m) => parts.forEach((g) => stone.push(g.applyMatrix4(m)));
  const spots = [[-9.2, -21.5, 1.02, 0], [-11.6, -24.5, 1.2, 0], [-14.6, -23, 0.95, 0], [-17.4, -26.5, 1.12, 0], [-7.4, -27.5, 1.05, 0], [-20.8, -24, 0.9, 0], [-13.2, -29.5, 1.25, 0],
    [15.5, -27, 1.0, 0], [18.6, -29.5, 1.15, 0]];
  for (const [x, z, s] of spots) {
    const H = 3.4, m = new THREE.Matrix4().compose(new THREE.Vector3(x, groundHeight(x, z) - 0.25, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.25 + (r() - 0.5) * 0.9), new THREE.Vector3(s, s, s));
    const parts = [
      paint(taper(new THREE.BoxGeometry(0.98, H, 0.98).translate(0, H / 2, 0), 0.8), '#77707f'),
      paint(new THREE.BoxGeometry(0.96, 0.52, 0.96).translate(0, H + 0.24, 0), '#847c8a'),
      paint(gable(1.12, 0.34, 1.12).translate(0, H + 0.5, 0), '#e8eeff', 1.1),
    ];
    // the arched ledge that carries the crown
    for (let side = 0; side < 4; side++) for (let i = -1; i <= 1; i++)
      parts.push(paint(new THREE.BoxGeometry(0.15, 0.24, 0.12).translate(i * 0.33, H - 0.08, 0.44).rotateY((side * Math.PI) / 2), '#645e6d'));
    put(parts, m);
    for (let side = 0; side < 4; side++) {
      const ry = (side * Math.PI) / 2, f = (d, y, w, h, o = 0) => { const v = new THREE.Vector3(o, y, d).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); window_(v.x, v.y, v.z, w, h, ry, m); };
      f(0.487, H + 0.27, 0.13, 0.2, -0.2); f(0.487, H + 0.27, 0.13, 0.2, 0.2);
      if (r() > 0.35) f(0.449, 2.15, 0.09, 0.19); if (r() > 0.5) f(0.478, 1.2, 0.09, 0.19);
    }
    // the house at its foot
    const hx = 1.05 * (r() > 0.5 ? 1 : -1), W = 1.25 + r() * 0.5;
    put([
      paint(new THREE.BoxGeometry(W, 0.95, 1.5).translate(hx, 0.47, 0.2), '#6b6474'),
      paint(gable(W + 0.28, 0.5, 1.8).translate(hx, 0.94, 0.2), '#e8eeff', 1.1),
    ], m);
    for (const o of [-0.3, 0.3]) window_(hx + o, 0.55, 0.957, 0.2, 0.26, 0, m);
    window_(hx + Math.sign(hx) * (W / 2 + 0.008), 0.55, 0.3, 0.22, 0.26, (Math.sign(hx) * Math.PI) / 2, m);
  }
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(mergeGeometries(stone.map((g) => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); return g; })), matte('stone', { vertexColors: true }, shared));
  const wm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb45c').multiplyScalar(2.3), side: THREE.DoubleSide, fog: false });
  group.add(mesh, new THREE.Mesh(mergeGeometries(win.map((g) => (g.index ? g.toNonIndexed() : g))), wm));
  group.children.forEach((m) => { m.renderOrder = 3; m.matrixAutoUpdate = false; });
  return group;
}

export function makeForest(shared, tier) {
  // One layered fir, snow settled on every upward face, then instanced.
  const parts = [], tiers = 10, r = rng(5);
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1), rad = lerp(0.95, 0.16, Math.pow(t, 0.85)), h = lerp(0.72, 0.55, t), y = lerp(0.35, 2.9, t), seg = 17;
    const g = new THREE.ConeGeometry(rad, h, seg, 1, true).toNonIndexed(), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) { const a = Math.round((Math.atan2(p.getX(k), p.getZ(k)) / TAU) * seg); const j = 1 + 0.17 * Math.sin(a * 12.9 + i * 4.1); p.setX(k, p.getX(k) * j); p.setZ(k, p.getZ(k) * j); p.setY(k, p.getY(k) - (a % 2 ? 0.13 : -0.03)); }
    const e = new Float32Array(p.count); for (let k = 0; k < p.count; k++) e[k] = p.getY(k) > 0 ? 1 : 0; g.setAttribute('aE', new THREE.BufferAttribute(e, 1));
    const nn = g.attributes.normal; for (let k = 0; k < p.count; k++) { const q = new THREE.Vector3(p.getX(k), 0, p.getZ(k)); if (p.getY(k) > 0) { const m = k - (k % 3); q.set(0, 0, 0); for (let z = 0; z < 3; z++) q.add(new THREE.Vector3(p.getX(m + z), 0, p.getZ(m + z))); } q.normalize().setY(0.55).normalize(); nn.setXYZ(k, q.x, q.y, q.z); }
    g.translate(0, y + h / 2, 0); g.deleteAttribute('uv'); parts.push(g);
  }
  const tree = mergeGeometries(parts);
  const mat = matte('fir', { color: '#ffffff', side: THREE.FrontSide }, shared, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aE; varying vec3 vL; varying float vR,vE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE=aE; vL=position; vR=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.3);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vL; varying float vR,vE; float fh(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
      float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float a=atan(vL.x,vL.z); float n=fn(vec2(a*13.+vR*9.,vL.y*3.5))*.55+fn(vec2(a*26.,vL.y*11.))*.45;
      float snow=smoothstep(.10,.62,vE*.95+(n-.5)*1.15)*smoothstep(1.35,.55,vE+(n-.5)*.7);
      vec3 green=mix(vec3(.006,.020,.034),vec3(.018,.052,.060),n); diffuseColor.rgb=mix(green,vec3(.42,.52,.86),snow*.52);`);
  });
  const n = tier.high ? 620 : 420, d = new THREE.Object3D(), PARTS = 16, cells = Array.from({ length: PARTS }, () => []);
  let i = 0, guard = 0;
  while (i < n && guard++ < 20000) {
    const a = r() * TAU, R = 15.5 + Math.pow(r(), 0.75) * 40, x = Math.sin(a) * R, z = Math.cos(a) * R;
    if (z > 6 && Math.abs(x) < 6 + z * 0.35) continue;                       // the way in
    if ((x + 14) ** 2 / 150 + (z + 24) ** 2 / 45 < 1) continue;            // village
    if ((x - 17) ** 2 / 20 + (z + 27) ** 2 / 24 < 1) continue;
    if (R < 21 && r() < 0.5) continue;
    const s = lerp(0.8, 1.7, r()) * (R < 18 ? 0.95 : 1.2);
    d.position.set(x, groundHeight(x, z) - 0.25, z); d.rotation.set((r() - 0.5) * 0.06, r() * TAU, (r() - 0.5) * 0.06); d.scale.set(s * lerp(0.85, 1.1, r()), s * lerp(0.95, 1.35, r()), s); d.updateMatrix(); i++;
    cells[Math.floor((a / TAU) * PARTS) % PARTS].push({ m: d.matrix.clone(), R, p: d.position.clone() });
  }
  // grouped by direction, so the firs behind you are skipped
  const group = new THREE.Group();
  for (const list of cells) { if (!list.length) continue; list.sort((a, b) => a.R - b.R); const im = new THREE.InstancedMesh(tree, mat, list.length), box = new THREE.Box3(); list.forEach((t, k) => { im.setMatrixAt(k, t.m); box.expandByPoint(t.p); box.expandByPoint(t.p.setY(t.p.y + 9)); }); box.expandByScalar(2.2); im.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); im.matrixAutoUpdate = false; im.renderOrder = 4; group.add(im); }
  return group;
}

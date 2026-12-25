// "Ken" as a lacquered marquee sign standing in the snow.
import * as THREE from 'three';
import data from '../data/lettering.json';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { groundHeight } from './sky.js';
import { noise } from '../util.js';

const toShape = ({ o, h }) => { const s = new THREE.Shape(o.map(([x, y]) => new THREE.Vector2(x, y))); for (const k of h || []) s.holes.push(new THREE.Path(k.map(([x, y]) => new THREE.Vector2(x, y)))); return s; };

// Rounds off the hard facets ExtrudeGeometry leaves along a curved outline.
function soften(g, angle = 0.62) {
  g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, map = new Map(), lim = Math.cos(angle), k = (i) => `${Math.round(p.getX(i) * 2e4)},${Math.round(p.getY(i) * 2e4)},${Math.round(p.getZ(i) * 2e4)}`;
  const src = n.array.slice();
  for (let i = 0; i < p.count; i++) { const q = k(i); (map.get(q) || map.set(q, []).get(q)).push(i); }
  for (const list of map.values()) for (const i of list) { let x = 0, y = 0, z = 0; for (const j of list) { const d = src[i * 3] * src[j * 3] + src[i * 3 + 1] * src[j * 3 + 1] + src[i * 3 + 2] * src[j * 3 + 2]; if (d > lim) { x += src[j * 3]; y += src[j * 3 + 1]; z += src[j * 3 + 2]; } } const l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); }
  return g;
}

export function makeLettering(shared, tier) {
  const S = 1.22, group = new THREE.Group(), D = 0.26, bodies = [], rims = [], faces = [], snows = [], bulbs = [];
  for (const L of data.letters) {
    for (const s of L.shape) {
      bodies.push(soften(new THREE.ExtrudeGeometry(toShape(s), { depth: D, bevelEnabled: true, bevelThickness: 0.028, bevelSize: 0.020, bevelOffset: -0.006, bevelSegments: tier.high ? 5 : 3, curveSegments: 1 }), 0.95));
      const rim = toShape({ o: s.o, h: [...(s.h || [])] });
      // raised gold edge: the outline minus the recessed face
      for (const f of L.face) rim.holes.push(new THREE.Path(f.o.map(([x, y]) => new THREE.Vector2(x, y))));
      const inner = L.face.flatMap((f) => f.h || []);
      // the counter of the "e" gets its own ring, so drop it from the outer rim
      if (inner.length) rim.holes = L.face.map((f) => new THREE.Path(f.o.map(([x, y]) => new THREE.Vector2(x, y))));
      const opt = { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelOffset: -0.004, bevelSegments: 2, curveSegments: 1 };
      rims.push(soften(new THREE.ExtrudeGeometry(rim, opt).translate(0, 0, D + 0.02), 0.9));
      inner.forEach((ring, i) => { if (s.h?.[i]) rims.push(soften(new THREE.ExtrudeGeometry(toShape({ o: ring, h: [s.h[i]] }), opt).translate(0, 0, D + 0.02), 0.7)); });
    }
    for (const f of L.face) faces.push(new THREE.ShapeGeometry(toShape(f)).translate(0, 0, D + 0.0315));
    for (const s of L.snow) {
      const g = soften(new THREE.ExtrudeGeometry(toShape(s), { depth: D * 0.72, bevelEnabled: true, bevelThickness: 0.062, bevelSize: 0.026, bevelOffset: -0.012, bevelSegments: tier.high ? 6 : 4, curveSegments: 1 }).translate(0, 0, D * 0.14 + 0.012), 1.5), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const n = noise(p.getX(i) * 9, p.getZ(i) * 9 + p.getY(i) * 4) - 0.5; p.setY(i, p.getY(i) + n * 0.022); p.setZ(i, p.getZ(i) + n * 0.02); }
      snows.push(g);
    }
    for (const [x, y] of L.bulbs) bulbs.push(new THREE.Vector3(x, y, D + 0.062));
  }
  const clean = (list) => mergeGeometries(list.map((g) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g; }));
  const lacquer = new THREE.MeshPhysicalMaterial({ color: '#a50f2d', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1 });
  const gold = new THREE.MeshStandardMaterial({ color: '#f0bd62', metalness: 1, roughness: 0.24, envMapIntensity: 1.5 });
  const face = new THREE.MeshPhysicalMaterial({ color: '#8f0a26', roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.6 });
  // each bulb throws a pool of light onto the face
  face.onBeforeCompile = (s) => {
    s.uniforms.uSign = shared.sign; s.uniforms.uTime = shared.time; s.uniforms.uB = { value: bulbs.map((b) => new THREE.Vector2(b.x, b.y)) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=position.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vQ; uniform float uSign,uTime; uniform vec2 uB[${bulbs.length}];`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float g=0.; for(int i=0;i<${bulbs.length};i++){ vec2 q=vQ-uB[i]; float d=dot(q,q); float on=clamp(uSign*${(bulbs.length * 1.15).toFixed(1)}-float(i),0.,1.); g+=on*.0021/(d+.0022); } totalEmissiveRadiance+=vec3(1.,.15,.07)*g*.115; }`);
  };
  const snow = new THREE.MeshStandardMaterial({ color: '#e9efff', roughness: 0.8, envMapIntensity: 0.75 });
  const add = (g, mat) => { const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; group.add(m); return m; };
  add(clean(bodies), lacquer); add(clean(rims), gold); add(clean(faces), face); add(clean(snows), snow);

  const seg = tier.high ? 14 : 10, glass = new THREE.MeshBasicMaterial({ color: '#fff' });
  const bg = new THREE.SphereGeometry(0.029, seg, seg).scale(1, 1, 0.9), ix = new Float32Array(bulbs.map((_, i) => i));
  bg.setAttribute('aI', new THREE.InstancedBufferAttribute(ix, 1));
  glass.onBeforeCompile = (s) => {
    s.uniforms.uSign = shared.sign; s.uniforms.uTime = shared.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aI; varying float vOn; varying vec3 vNn; uniform float uSign,uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>\nfloat on=clamp(uSign*${(bulbs.length * 1.15).toFixed(1)}-aI,0.,1.); float run=.5+.5*sin(uTime*1.6-aI*.55); vOn=on*(.72+.38*run); vNn=normalize(normalMatrix*position);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOn; varying vec3 vNn;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat fz=max(vNn.z,0.); diffuseColor.rgb=mix(vec3(.42,.30,.26)*(.35+.65*fz)+pow(fz,30.),mix(vec3(2.0,.80,.22),vec3(3.5,2.55,1.45),fz*fz),vOn);');
  };
  const b = new THREE.InstancedMesh(bg, glass, bulbs.length), m4 = new THREE.Matrix4();
  bulbs.forEach((p, i) => b.setMatrixAt(i, m4.makeTranslation(p))); group.add(b);
  const sock = new THREE.InstancedMesh(new THREE.TorusGeometry(0.030, 0.0085, 8, 20), gold, bulbs.length);
  bulbs.forEach((p, i) => sock.setMatrixAt(i, m4.makeTranslation(p.x, p.y, D + 0.035))); group.add(sock);

  group.scale.setScalar(S); group.position.set(0.02, groundHeight(0, 3.0) - 0.10, 2.92); group.rotation.x = -0.045;
  group.userData.width = data.width * S;
  return group;
}

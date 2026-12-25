import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, lerp, smooth, clamp, noise, TAU } from '../util.js';
import { SH, LAMP, matte, shareInstances } from './fast.js';

export const TOP = 7.15; // where the star sits
const MID = new THREE.Vector3(0, 2.6, 0);
const Y0 = 0.72, Y1 = 6.85;
export const radiusAt = (y) => { const t = clamp((y - Y0) / (Y1 - Y0)); return 2.62 * Math.pow(1 - t, 0.9) + 0.1; };

// `simple`: one triangle per needle instead of two. Same length, spread and coverage; at a distance they are identical.
function sprigGeometry(needles, width, simple) {
  const r = rng(3), pos = [], nor = [], tip = [];
  const tri = (a, b, c, n, ta, tb, tc) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) nor.push(...n); tip.push(ta, tb, tc); };
  const L = 0.36;
  // stem
  for (let i = 0; i < (simple ? 1 : 3); i++) {
    const a = (i / 3) * TAU, b = ((i + 1) / 3) * TAU, q = 0.007;
    tri([Math.cos(a) * q, 0, Math.sin(a) * q], [Math.cos(b) * q, 0, Math.sin(b) * q], [0, L, 0], [Math.cos(a), 0, Math.sin(a)], 0, 0, 0.35);
  }
  for (let i = 0; i < needles; i++) {
    const t = Math.pow((i + 0.5) / needles, 0.92), y = t * L;
    // z is "up" on the branch: needles fan out to the sides and over the top
    let a = i * 2.39996 + (r() - 0.5) * 0.5;
    let dx = Math.cos(a), dz = Math.sin(a) * 0.72 + 0.26;
    const n0 = Math.hypot(dx, dz); dx /= n0; dz /= n0;
    const lean = lerp(0.5, 1.25, t) + (r() - 0.5) * 0.25, len = lerp(0.17, 0.105, t) * (0.85 + r() * 0.3);
    const v = new THREE.Vector3(dx, lean, dz).normalize(), side = new THREE.Vector3(-dz, 0.05, dx).normalize();
    const w = width * 0.5, bx = dx * 0.004, bz = dz * 0.004;
    const mid = [bx + v.x * len * 0.45, y + v.y * len * 0.45, bz + v.z * len * 0.45];
    const nn = new THREE.Vector3(dx * 0.45, 0.25, dz * 0.45 + 0.75).normalize().toArray();
    const A = [mid[0] - side.x * w, mid[1] - side.y * w, mid[2] - side.z * w], B = [mid[0] + side.x * w, mid[1] + side.y * w, mid[2] + side.z * w];
    const T = [bx + v.x * len, y + v.y * len, bz + v.z * len + len * 0.12];
    if (simple) { const q = 0.92, c = [bx + v.x * len * 0.14, y + v.y * len * 0.14, bz + v.z * len * 0.14]; tri([c[0] - side.x * w * q, c[1] - side.y * w * q, c[2] - side.z * w * q], [c[0] + side.x * w * q, c[1] + side.y * w * q, c[2] + side.z * w * q], T, nn, 0.2, 0.2, 1); }
    else { tri([bx, y, bz], B, A, nn, 0.05, 0.5, 0.5); tri(A, B, T, nn, 0.5, 0.5, 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aTip', new THREE.Float32BufferAttribute(tip, 1));
  return g;
}

export function makeTree(shared, tier) {
  const r = rng(2026), up = new THREE.Vector3(0, 1, 0);
  const sprigs = [], tips = [], clumps = [];
  const levels = tier.high ? 31 : 27;
  const v = () => new THREE.Vector3();
  let turn = 0;
  for (let i = 0; i < levels; i++) {
    const t = i / (levels - 1), y = lerp(Y0, Y1, Math.pow(t, 0.94));
    const R = radiusAt(y) * (i % 2 ? 0.93 : 1.04), count = Math.max(4, Math.round(lerp(tier.high ? 14 : 12, 4, Math.pow(t, 0.9))));
    turn += 1.13;
    for (let b = 0; b < count; b++) {
      const a = turn + (b / count) * TAU + (r() - 0.5) * 0.32, len = R * lerp(0.84, 1.1, r());
      const out = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), lat = new THREE.Vector3(out.z, 0, -out.x);
      const lift = lerp(0.10, 0.62, t), droop = lerp(0.44, 0.12, t) * len, by = y + (r() - 0.5) * 0.12;
      const P = (s) => out.clone().multiplyScalar(0.06 + len * s).add(new THREE.Vector3(0, by + lift * s * len * 0.55 - droop * s * s + 0.20 * droop * Math.pow(s, 5), 0)).addScaledVector(lat, Math.sin(s * 2.2 + b) * 0.05 * len);
      const step = (tier.high ? 0.150 : 0.2) / len;
      for (let s = 0.2; s <= 1.001; s += step) {
        const p = P(s), d = P(Math.min(s + 0.04, 1.04)).sub(P(s - 0.04)).normalize(), depth = (0.06 + len * s) / radiusAt(p.y > Y0 ? p.y : Y0);
        sprigs.push({ p, d, s: 1, k: depth });
        const w = 0.44 * len * Math.pow(1.03 - s, 0.62) * smooth(0.12, 0.42, s) + 0.05;
        if (w > 0.12) for (const sgn of [-1, 1]) {
          const sd = d.clone().multiplyScalar(0.80).addScaledVector(lat, sgn * 0.78).add(new THREE.Vector3(0, -0.07 + r() * 0.1, 0)).normalize();
          for (let q = 0.04; q < w; q += tier.high ? 0.215 : 0.26) {
            const pp = p.clone().addScaledVector(sd, q); pp.y -= q * q * 0.12;
            sprigs.push({ p: pp, d: sd, s: lerp(1, 0.8, q / w), k: Math.hypot(pp.x, pp.z) / radiusAt(Math.max(pp.y, Y0)) });
          }
        }
        if (s > 0.45 && r() > 0.66) clumps.push({ p: p.clone(), d, w: lerp(0.055, 0.115, r()) * (1 - t * 0.35), l: lerp(0.065, 0.15, r()) * (1 - t * 0.35) });
      }
      tips.push({ p: P(1.0), a, y: by, t, out });
    }
  }
  // the leader: a tight bunch at the very top
  for (let i = 0; i < 26; i++) { const a = i * 2.4, y = lerp(6.55, 7.0, i / 26); const d = new THREE.Vector3(Math.sin(a) * 0.55, 0.9, Math.cos(a) * 0.55).normalize(); sprigs.push({ p: new THREE.Vector3(0, y, 0), d, s: 0.8, k: 1 }); }

  // --- fairy lights sit on real twigs, spaced evenly over the surface
  const bulbs = [], want = tier.high ? 430 : 280, pool = sprigs.filter((s) => s.k > 0.7 && s.p.y > 0.45);
  const min = tier.high ? 0.30 : 0.37; let guard = 0;
  while (bulbs.length < want && guard++ < 14000) {
    const s = pool[(r() * pool.length) | 0], p = s.p.clone().addScaledVector(s.d, 0.17).add(new THREE.Vector3(0, 0.045, 0));
    if (bulbs.every((b) => b.p.distanceToSquared(p) > min * min)) {
      const q = r(), c = new THREE.Color(q < 0.72 ? '#ffb765' : q < 0.82 ? '#ff6f7d' : q < 0.91 ? '#7fc4ff' : '#ffdf9a');
      bulbs.push({ p, c, d: s.d, ph: r() * TAU });
    }
  }
  bulbs.sort((a, b) => a.p.y - b.p.y);

  // --- needles, in wedges round the trunk: the wedges behind the tree are skipped, near ones are drawn first
  const wide = tier.high ? 0.0145 : 0.0195, count = tier.high ? 32 : 22, near = sprigGeometry(count, wide), far = sprigGeometry(count, wide, true);
  const L = shared.lamps, mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { uLit: shared.lit, uTime: shared.time, uSH: shared.sh, uSky: shared.sky, ...L },
    // Needles are only a pixel or two wide, so lighting their corners looks the same as lighting every pixel.
    vertexShader: `attribute float aTip; attribute vec3 aGlow,aInfo; varying vec3 vC; uniform float uTime,uLit;
      uniform vec3 uHemiA,uHemiB,uMoonD,uMoonC,uRoseD,uRoseC,uFogC; uniform float uFogD; ${SH} ${LAMP}
      // the sheen that makes needles catch the low sun (same formula three uses, roughness .62)
      float sheen(vec3 l,vec3 n,vec3 e){ vec3 h=normalize(l+e); float nh=clamp(dot(n,h),0.,1.),nl=clamp(dot(n,l),0.,1.),nv=clamp(dot(n,e),0.,1.),vh=clamp(dot(e,h),0.,1.),k=.1478,q=nh*nh*(k-1.)+1.;
        return k*.3183099/(q*q)*.5/max(nl*sqrt(k+(1.-k)*nv*nv)+nv*sqrt(k+(1.-k)*nl*nl),1e-4)*(.04+.96*exp2((-5.55473*vh-6.98316)*vh))*nl; }
      void main(){
        vec3 t=position; t.z+=sin(uTime*1.1+aInfo.y*40.+instanceMatrix[3].y)*.006*aTip*position.y*8.;
        vec3 p=(instanceMatrix*vec4(t,1.)).xyz, n=normalize(mat3(instanceMatrix)*normal), e=normalize(cameraPosition-p); vec4 mv=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
        vec3 deep=vec3(.006,.030,.026),fresh=mix(vec3(.022,.115,.062),vec3(.050,.155,.052),aInfo.y), a=mix(deep,fresh,aTip*.85+.1);
        float sn=smoothstep(.35,.95,n.y+(aInfo.y-.5)*.9)*aInfo.z*smoothstep(.25,1.,aTip); a=mix(a,vec3(.46,.56,.82),sn*.8);
        vec3 sky=skyE(n), soft=(mix(uHemiB,uHemiA,.5*n.y+.5)+sky)*aInfo.x;
        vec3 key=uMoonC*max(dot(n,uMoonD),0.)+uRoseC*max(dot(n,uRoseD),0.)+lamps(p,n);
        float on=smoothstep(0.,.9,uLit*8.3-instanceMatrix[3].y);
        vec3 c=(a*(soft+key*mix(.25,1.,aInfo.x))+sky*aInfo.x*aInfo.x*.018)*.3183099+(uRoseC*sheen(uRoseD,n,e)+uMoonC*sheen(uMoonD,n,e))*aInfo.x*1.12+aGlow*on*(a*2.+vec3(.010,.013,.004)*aTip);
        float f=uFogD*mv.z; vC=mix(c,uFogC,1.-exp(-f*f)); }`,
    fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }',
  });
  const m = new THREE.Matrix4(), X = v(), Z = v(), col = new THREE.Color();
  // coarse grid so baking stays quick
  const cell = 0.8, grid = new Map(), key = (x, y, z) => `${Math.floor(x / cell)},${Math.floor(y / cell)},${Math.floor(z / cell)}`;
  bulbs.forEach((b) => { const k = key(b.p.x, b.p.y, b.p.z); (grid.get(k) || grid.set(k, []).get(k)).push(b); });
  sprigs.forEach((s, i) => {
    const d = s.d; X.crossVectors(d, up).normalize(); if (X.lengthSq() < 0.1) X.set(1, 0, 0); Z.crossVectors(X, d).normalize();
    const roll = (r() - 0.5) * 0.7, xx = X.clone().multiplyScalar(Math.cos(roll)).addScaledVector(Z, Math.sin(roll)), zz = v().crossVectors(xx, d), k = s.s * lerp(0.9, 1.18, r());
    s.m = new THREE.Matrix4().makeBasis(xx.multiplyScalar(k), d.clone().multiplyScalar(k), zz.multiplyScalar(k)).setPosition(s.p);
    col.setRGB(0, 0, 0); const cx = Math.floor(s.p.x / cell), cy = Math.floor(s.p.y / cell), cz = Math.floor(s.p.z / cell), mid = s.p.clone().addScaledVector(d, 0.18);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      const g = grid.get(`${cx + a},${cy + b},${cz + c}`); if (!g) continue;
      for (const q of g) { const e = q.p.distanceToSquared(mid), w = 0.0150 / (e + 0.012) * smooth(0.75, 0.1, e); col.r += q.c.r * w; col.g += q.c.g * w; col.b += q.c.b * w; }
    }
    s.glow = [col.r, col.g, col.b]; s.info = [lerp(0.16, 1, smooth(0.42, 1.0, s.k)), r(), clamp((noise(s.p.x * 1.9 + 7, s.p.z * 1.9 + s.p.y) - 0.36) * 2.1) * smooth(0.55, 0.95, s.k)];
    s.o = s.k + (i ? r() : 0) * 0.14; // outermost first, with a little shuffle
  });
  const WEDGE = 14, FLOORS = [-9, 1.7, 3.6, 99], wedges = [], needleGroup = new THREE.Group();
  for (let w = 0; w < WEDGE; w++) for (let f = 0; f < 3; f++) {
    const list = sprigs.filter((s) => s.p.y >= FLOORS[f] && s.p.y < FLOORS[f + 1] && Math.floor(((Math.atan2(s.p.x, s.p.z) / TAU + 1) % 1) * WEDGE) === w).sort((a, b) => b.o - a.o); if (!list.length) continue;
    const glow = new Float32Array(list.length * 3), info = new Float32Array(list.length * 3), box = new THREE.Box3(); list.forEach((s, i) => { glow.set(s.glow, i * 3); info.set(s.info, i * 3); box.expandByPoint(s.p); }); box.expandByScalar(0.42);
    const attrs = { aGlow: new THREE.InstancedBufferAttribute(glow, 3), aInfo: new THREE.InstancedBufferAttribute(info, 3) }, clone = (g) => { const q = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'aTip']) q.setAttribute(k, g.attributes[k]); return shareInstances(q, attrs); };
    const im = new THREE.InstancedMesh(clone(near), mat, list.length); list.forEach((s, i) => im.setMatrixAt(i, s.m)); im.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); im.matrixAutoUpdate = false;
    needleGroup.add(im); const edge = list.findIndex((s) => s.k < 0.62); wedges.push({ im, near: im.geometry, far: clone(far), a: ((w + 0.5) / WEDGE) * TAU, n: list.length, rim: edge < 0 ? list.length : edge, at: im.boundingSphere.center });
  }
  // The shadow only needs the outline: a dozen broad needles per twig, drawn on the frames when the shadow is redrawn.
  const castG = sprigGeometry(tier.high ? 14 : 12, tier.high ? 0.066 : 0.08, true); castG.deleteAttribute('aTip'); const caster = new THREE.InstancedMesh(castG, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }), sprigs.length); sprigs.forEach((s, i) => caster.setMatrixAt(i, s.m)); caster.castShadow = true; caster.frustumCulled = false; caster.visible = false; caster.matrixAutoUpdate = false;
  const needles = { caster, share: 1, update(cam, k) {
    const A = Math.atan2(cam.position.x, cam.position.z), D = Math.max(Math.hypot(cam.position.x, cam.position.z), 2.7), lim = Math.acos(clamp(1.5 / D)) + TAU / WEDGE / 2;
    for (const w of wedges) {
      const d = Math.abs(((w.a - A + Math.PI * 3) % TAU) - Math.PI), im = w.im; im.visible = d < lim + 0.52; if (!im.visible) continue;
      im.renderOrder = -10 + d; const g = cam.position.distanceTo(w.at) * k > 9.5 ? w.far : w.near; if (im.geometry !== g) im.geometry = g;
      im.count = Math.round((d > lim - 0.1 ? w.rim : w.n) * needles.share); // round the back only the rim can peek past the trunk
    }
  } };

  const group = new THREE.Group(); group.add(needleGroup, caster);

  // dark heart of the tree, so you never see through it
  const core = new THREE.Mesh(new THREE.ConeGeometry(1.42, 5.9, 20, 1, true).translate(0, 3.75, 0), new THREE.MeshBasicMaterial({ color: '#02100f', side: THREE.DoubleSide }));
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.27, 1.6, 14).translate(0, 0.75, 0), matte('plain', { color: '#4a3027' }, shared));
  trunk.castShadow = true; group.add(core, trunk);

  // --- snow resting along the branches
  {
    const blob = (detail) => { const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const n = 0.8 + 0.42 * noise(p.getX(i) * 2.3 + 5, p.getZ(i) * 2.3 + p.getY(i)); p.setXYZ(i, p.getX(i) * n, Math.max(p.getY(i), -0.3) * n, p.getZ(i) * n); }
      g.computeVertexNormals(); return g; }, g = blob(2);
    const sm = matte('clump', { color: '#e6ecff' }, shared, (s) => {
      Object.assign(s.uniforms, { uLit: shared.lit });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aGlow; varying vec3 vGlow; varying float vY,vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow=aGlow; vY=instanceMatrix[3].y; vU=position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGlow; varying float vY,vU; uniform float uLit;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vGlow*diffuseColor.rgb*.22*smoothstep(0.,.9,uLit*8.3-vY)*mix(1.,.55,smoothstep(-.2,.8,vU));');
    });
    const sn = new THREE.InstancedMesh(g, sm, clumps.length), gl = new Float32Array(clumps.length * 3);
    clumps.forEach((c, i) => {
      X.crossVectors(c.d, up).normalize(); Z.crossVectors(X, c.d).normalize();
      m.makeBasis(X.clone().multiplyScalar(c.w), Z.clone().multiplyScalar(c.w * 0.42), c.d.clone().multiplyScalar(-c.l)).setPosition(c.p.x, c.p.y + 0.055, c.p.z); sn.setMatrixAt(i, m);
      col.setRGB(0, 0, 0); for (const q of bulbs) { const e = q.p.distanceToSquared(c.p); if (e < 0.5) { const w = 0.04 / (e + 0.03); col.r += q.c.r * w; col.g += q.c.g * w; col.b += q.c.b * w; } } gl.set([col.r, col.g, col.b], i * 3);
    });
    const at = { aGlow: new THREE.InstancedBufferAttribute(gl, 3) }; shareInstances(g, at); sn.frustumCulled = false; shared.lod.add(sn, g, shareInstances(blob(1), at), 9, MID); group.add(sn);
  }

  // --- the bulbs themselves, plus a soft halo each
  let halo; {
    const ball = (a, b) => new THREE.SphereGeometry(0.030, a, b).scale(0.82, 1.25, 0.82), g = ball(8, 6), bm = new THREE.MeshBasicMaterial({ color: '#fff' });
    bm.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uLit: shared.lit, uTime: shared.time });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aPh; varying float vOn; uniform float uLit,uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat fy=uLit*8.3-instanceMatrix[3].y; vOn=smoothstep(0.,.25,fy)*(.72+.28*sin(uTime*1.7+aPh))+smoothstep(0.,.1,fy)*smoothstep(1.1,.1,fy)*1.6;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOn;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb=mix(vec3(.10,.09,.10),mix(diffuseColor.rgb,vec3(1.,.92,.8),.45)*5.2,clamp(vOn,0.,2.5));');
    };
    const b = new THREE.InstancedMesh(g, bm, bulbs.length), ph = new Float32Array(bulbs.length), q = new THREE.Quaternion(), pp = [], pc = [];
    bulbs.forEach((u, i) => { q.setFromUnitVectors(up, v().copy(u.d).setY(u.d.y + 0.9).normalize()); m.compose(u.p, q, new THREE.Vector3(1, 1, 1)); b.setMatrixAt(i, m); b.setColorAt(i, u.c); ph[i] = u.ph; pp.push(u.p.x, u.p.y, u.p.z); pc.push(u.c.r, u.c.g, u.c.b); });
    const at = { aPh: new THREE.InstancedBufferAttribute(ph, 1) }; shareInstances(g, at); b.frustumCulled = false; shared.lod.add(b, g, shareInstances(ball(5, 4), at), 9, MID); group.add(b);
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); hg.setAttribute('color', new THREE.Float32BufferAttribute(pc, 3)); hg.setAttribute('aPh', new THREE.Float32BufferAttribute(ph, 1));
    halo = new THREE.Points(hg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uLit: shared.lit, uTime: shared.time, uPx: shared.px },
      vertexShader: 'attribute vec3 color; attribute float aPh; uniform float uLit,uTime,uPx; varying vec3 vC; void main(){ float fy=uLit*8.3-position.y; float on=smoothstep(0.,.25,fy)*(.7+.3*sin(uTime*1.7+aPh)); vC=color*on; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_Position.z-=.0006*gl_Position.w; gl_PointSize=uPx*.28/-mv.z; if(dot(normalize(position.xz+1e-4),normalize(cameraPosition.xz))<-.42) gl_Position=vec4(2.,2.,2.,1.); }',
      fragmentShader: 'varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(max(1.-d*.778,0.),2.6)-.02; gl_FragColor=vec4(vC*max(a,0.)*.42,1.); }',
    })); halo.frustumCulled = false; halo.renderOrder = 3; group.add(halo);
  }

  // --- glass
  const decor = makeDecor(shared, tier, tips, r); group.add(decor.group);
  return { group, tips, slots: decor.slots, star: decor.star, needles, halo };
}

function makeDecor(shared, tier, tips, r) {
  const group = new THREE.Group(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), hs = 30, fs = 16;
  const lathe = (pts, seg) => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(seg > 20 ? 34 : 15), seg);
  const ribs = (rows) => { const g = new THREE.SphereGeometry(1, 48, rows), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), s = Math.hypot(p.getX(i), p.getZ(i)), k = 1 - 0.07 * Math.pow(Math.abs(Math.sin(a * 6)), 0.5) * s * -1 - 0.05; p.setXYZ(i, p.getX(i) * k, p.getY(i) * 0.94, p.getZ(i) * k); } g.computeVertexNormals(); return g; };
  const drop = (seg) => lathe([[0.001, -1.55], [0.10, -1.2], [0.42, -0.62], [0.86, 0], [0.84, 0.42], [0.45, 0.86], [0.16, 1.0], [0.001, 1.02]], seg);
  const shapes = [new THREE.SphereGeometry(1, hs, 21), ribs(20), drop(hs)], light = [new THREE.SphereGeometry(1, fs, 11), ribs(9), drop(fs)];
  const colours = ['#b3122f', '#d99a2b', '#8fb9f2', '#0f5c5a', '#f0e6ee', '#e0607a', '#3b3fa8'];
  const picked = [], slots = [], ordered = tips.filter((t) => t.t < 0.93).map((t) => ({ t, k: r() })).sort((a, b) => a.k - b.k).map((o) => o.t);
  for (const t of ordered) {
    const front = Math.cos(t.a), min = lerp(0.62, 0.40, t.t);
    if (picked.every((o) => o.p.distanceTo(t.p) > min)) {
      // some front-facing tips stay free: opened keepsakes hang there
      if (front > 0.35 && t.t > 0.06 && t.t < 0.8 && slots.length < 26 && r() < 0.36) { slots.push(t); picked.push({ p: t.p, free: true }); continue; }
      picked.push({ p: t.p, tip: t });
    }
  }
  const real = picked.filter((o) => !o.free), sets = shapes.map(() => []);
  real.forEach((o, i) => { const s = lerp(0.185, 0.115, o.tip.t) * lerp(0.82, 1.14, r()); sets[r() < 0.56 ? 0 : r() < 0.55 ? 1 : 2].push({ ...o, s, c: colours[(i * 5 + ((r() * 3) | 0)) % colours.length], matte: r() < 0.3 }); });
  const capG = mergeGeometries([new THREE.CylinderGeometry(0.17, 0.19, 0.2, 12).translate(0, 1.07, 0), new THREE.TorusGeometry(0.1, 0.022, 6, 14).translate(0, 1.27, 0)]);
  const gold = new THREE.MeshStandardMaterial({ color: '#e9b85a', metalness: 1, roughness: 0.28 });
  const capL = mergeGeometries([new THREE.CylinderGeometry(0.17, 0.19, 0.2, 8, 1, true).translate(0, 1.07, 0), new THREE.TorusGeometry(0.1, 0.024, 3, 8).translate(0, 1.27, 0)]), caps = new THREE.InstancedMesh(capG, gold, real.length); shared.lod.add(caps, capG, capL, 9, MID); let ci = 0;
  sets.forEach((set, k) => {
    for (const matte of [false, true]) {
      const list = set.filter((o) => o.matte === matte); if (!list.length) continue;
      const mat = new THREE.MeshPhysicalMaterial(matte ? { metalness: 0.75, roughness: 0.42, envMapIntensity: 1.1 } : { metalness: 0.88, roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.75 });
      warmFromTree(mat, shared);
      const im = new THREE.InstancedMesh(shapes[k], mat, list.length);
      list.forEach((o, i) => { q.setFromAxisAngle(up, r() * TAU); const y = o.p.y - o.s * 1.32 - 0.03; m.compose(new THREE.Vector3(o.p.x * 1.0, y, o.p.z * 1.0), q, new THREE.Vector3(o.s, o.s, o.s)); im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(o.c)); caps.setMatrixAt(ci++, m); });
      im.frustumCulled = false; shared.lod.add(im, shapes[k], light[k], 11, MID); group.add(im);
    }
  });
  caps.frustumCulled = false; group.add(caps);

  // --- strings of beads swagged round the tree
  {
    const pts = [], turns = 7.5, n = tier.high ? 1250 : 760;
    for (let i = 0; i < n; i++) {
      const t = i / n, y = lerp(0.98, 6.45, Math.pow(t, 0.92)), a = t * turns * TAU + 0.7, sag = Math.abs(Math.sin(a * 3.5));
      const yy = y - (1 - sag) * 0 - sag * 0.15 * (1.15 - t), rad = radiusAt(yy) * 0.985 + 0.02;
      pts.push(new THREE.Vector3(Math.sin(a) * rad, yy, Math.cos(a) * rad));
    }
    const g = new THREE.SphereGeometry(0.026, 8, 6), tiny = new THREE.SphereGeometry(0.0275, 5, 3), mat = new THREE.MeshStandardMaterial({ color: '#ffd68c', metalness: 0.95, roughness: 0.2, envMapIntensity: 1.6 }); warmFromTree(mat, shared);
    const im = new THREE.InstancedMesh(g, mat, n); pts.forEach((p, i) => { const s = i % 9 === 0 ? 1.75 : 1; m.makeScale(s, s, s).setPosition(p); im.setMatrixAt(i, m); }); im.frustumCulled = false; shared.lod.add(im, g, tiny, 9, MID); group.add(im);
  }

  const star = makeStar(shared); star.position.set(0, TOP + 0.36, 0); group.add(star);
  slots.sort((a, b) => Math.abs(Math.atan2(Math.sin(a.a), Math.cos(a.a))) + Math.abs(a.p.y - 3) * 0.12 - (Math.abs(Math.atan2(Math.sin(b.a), Math.cos(b.a))) + Math.abs(b.p.y - 3) * 0.12));
  return { group, slots, star };
}

// Ornaments sit in the glow of the lights: add a little warm bounce once they are on.
export function warmFromTree(mat, shared, k = 0.22) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uLit = shared.lit;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vYY;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vYY=(modelMatrix*instanceMatrix*vec4(position,1.)).y;
      #else
        vYY=(modelMatrix*vec4(position,1.)).y;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vYY; uniform float uLit;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ vec3 nn=normalize(vNormal); float side=.35+.65*pow(1.-abs(dot(nn,normalize(vViewPosition))),1.5); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*${k.toFixed(3)}*side*3.*smoothstep(0.,.9,uLit*8.3-vYY); }`);
  };
  return mat;
}

function makeStar(shared) {
  // Many-pointed star: every face of an icosahedron pulled out into a glass spike.
  const ico = new THREE.IcosahedronGeometry(0.17, 0), p = ico.attributes.position, pos = [], g = new THREE.Group();
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1); C.fromBufferAttribute(p, i + 2);
    const n = A.clone().add(B).add(C).divideScalar(3).normalize(), T = n.clone().multiplyScalar(0.50 + (Math.abs(n.y) > 0.7 ? 0.10 : 0) + ((i / 3) % 3) * 0.035);
    for (const [a, b] of [[A, B], [B, C], [C, A]]) pos.push(a.x, a.y, a.z, b.x, b.y, b.z, T.x, T.y, T.z);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ color: '#ffcf73', metalness: 0.65, roughness: 0.16, clearcoat: 1, envMapIntensity: 1.6, emissive: '#ffa63d', emissiveIntensity: 0, flatShading: true });
  const body = new THREE.Mesh(geo, mat); g.add(body);
  const flare = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uStar: shared.star, uTime: shared.time },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv*2.-1.; vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.); mv.xy+=position.xy; mv.z+=.5; gl_Position=projectionMatrix*mv; }',
    fragmentShader: `varying vec2 vUv; uniform float uStar,uTime; float ray(vec2 p,float w){ return pow(max(1.-abs(p.x),0.),5.)*exp(-abs(p.y)*w); }
      void main(){ vec2 p=vUv; float d=length(p); float c=.7071; vec2 q=vec2(c*p.x-c*p.y,c*p.x+c*p.y); float tw=.9+.1*sin(uTime*2.3);
      float v=exp(-d*6.5)*.62+exp(-d*22.)*.9+ray(p,95.)*.50+ray(p.yx,95.)*.62+(ray(q*1.7,120.)+ray(q.yx*1.7,120.))*.22; v*=smoothstep(1.,.55,d);
      gl_FragColor=vec4(mix(vec3(1.,.62,.26),vec3(1.,.90,.70),exp(-d*7.))*v*uStar*tw,1.); }`,
  })); flare.renderOrder = 4; flare.frustumCulled = false; g.add(flare);
  g.userData.tick = (t) => { flare.visible = shared.star.value > 0; body.rotation.y = t * 0.22; mat.emissiveIntensity = 1.5 * shared.star.value; };
  return g;
}

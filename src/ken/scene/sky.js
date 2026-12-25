import * as THREE from 'three';
import { rng, fbm, ridged, noise, smooth, lerp, clamp, TAU } from '../util.js';
import { matte, GROUND_TILE, RIDGE_TILE } from './fast.js';

export const SUN = new THREE.Vector3(0.62, 0.05, -0.78).normalize(); // where the last light sits
export const MOON = new THREE.Vector3(-0.25, 0.150, -0.95).normalize();

const c = (hex) => new THREE.Color(hex);

export function makeSky(shared) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTime: shared.time, uNight: shared.night, uNoise: shared.ridgeTex, uSun: { value: SUN }, uMoon: { value: MOON },
      d0: { value: c('#2f4396') }, d1: { value: c('#7d7cc9') }, d2: { value: c('#eb9fb4') }, d3: { value: c('#ffc79c') },
      n0: { value: c('#070d38') }, n1: { value: c('#16246e') }, n2: { value: c('#3c4098') }, n3: { value: c('#c96f92') },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir=normalize(position); vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_Position.z=gl_Position.w*.99999; }`,
    fragmentShader: `
      varying vec3 vDir; uniform sampler2D uNoise; uniform float uTime,uNight; uniform vec3 uSun,uMoon,d0,d1,d2,d3,n0,n1,n2,n3;
      float h1(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      void main(){
        vec3 d=normalize(vDir); float h=max(d.y,0.);
        float az=pow(max(dot(normalize(d.xz+1e-5),normalize(uSun.xz)),0.),1.6);
        vec3 z0=mix(d0,n0,uNight),z1=mix(d1,n1,uNight),z2=mix(d2,n2,uNight),z3=mix(d3,n3,uNight);
        vec3 col=mix(z2,z1,smoothstep(0.02,.26,h)); col=mix(col,z0,smoothstep(.16,.78,h));
        float glow=exp(-h*9.)*(.25+.75*az); col=mix(col,z3,clamp(glow,0.,1.)*mix(1.,.72,uNight));
        // long thin clouds holding the last pink
        vec2 cp=d.xz/(h+.22); float cl=textureLod(uNoise,(cp*vec2(1.1,2.6)+vec2(uTime*.004,0.))/8.0,0.).a; cl=smoothstep(.45,.80,cl)*smoothstep(.02,.16,h)*smoothstep(.75,.25,h);
        col=mix(col,mix(z2,z3,az)*1.12,cl*mix(.6,.34,uNight));
        // stars
        vec3 sp=d*170.; vec3 id=floor(sp); float r=h1(id); vec3 f=fract(sp)-.5; float s=step(.9965,r)*smoothstep(.34,.0,length(f));
        float tw=.65+.35*sin(uTime*(1.+r*3000.-2990.)+r*6283.);
        col+=vec3(.85,.9,1.)*s*tw*2.4*smoothstep(.05,.4,h)*smoothstep(.25,.9,uNight)*(1.-cl);
        // moon: crescent with a soft ring
        float md=acos(clamp(dot(d,uMoon),-1.,1.)); vec3 mx=normalize(cross(uMoon,vec3(0,1,0))); vec3 my=cross(mx,uMoon);
        vec2 mp=vec2(dot(d,mx),dot(d,my)); float disc=smoothstep(.0235,.0222,length(mp)); float bite=smoothstep(.0215,.0235,length(mp-vec2(-.0105,.0055)));
        col+=vec3(1.,.95,.86)*disc*(bite*1.35+.05); col+=vec3(.55,.62,1.)*(exp(-md*30.)*.20+exp(-md*8.)*.05);
        gl_FragColor=vec4(col,1.);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), mat);
  m.frustumCulled = false; m.renderOrder = 10; // drawn last, so only the pixels that show get shaded
  return m;
}

// --- Ground ---------------------------------------------------------------
export function groundHeight(x, z) {
  const r = Math.hypot(x, z);
  let h = 0.34 * Math.exp(-(r * r) / 7.5);
  h += (fbm(x * 0.16 + 9, z * 0.16 + 4, 3) - 0.5) * 0.9 * smooth(5, 13, r);
  h += (noise(x * 0.9 + 3, z * 0.9 + 8) - 0.5) * 0.09 * smooth(2.5, 5, r);
  h += 1.5 * smooth(13, 34, r) * (0.55 + fbm(x * 0.05 + 2, z * 0.05 + 5, 3));
  h += 2.1 * Math.exp(-((x + 13) ** 2 + (z + 25) ** 2) / 70);
  // snow banked against the letters
  h += 0.09 * Math.exp(-((z - 3.05) ** 2) / 0.16) * smooth(2.4, 1.5, Math.abs(x));
  // clear view from the front path
  h -= 0.35 * smooth(8, 16, z) * smooth(7, 2, Math.abs(x));
  return h;
}

export function makeGround(shared, tier) {
  const rings = tier.high ? 130 : 84, seg = tier.high ? 200 : 128;
  const pos = [], idx = [];
  for (let i = 0; i <= rings; i++) {
    const r = 62 * Math.pow(i / rings, 2.1);
    for (let j = 0; j <= seg; j++) {
      const a = (j / seg) * TAU, x = Math.sin(a) * r, z = Math.cos(a) * r;
      pos.push(x, groundHeight(x, z), z);
      if (i < rings && j < seg) { const k = i * (seg + 1) + j, n = k + seg + 1; idx.push(k, n, k + 1, k + 1, n, n + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mat = matte('ground', { color: '#ccd6fc' }, shared, (s) => {
    Object.assign(s.uniforms, { uTime: shared.time, uLit: shared.lit, uSign: shared.sign, uSnow: shared.snowTex });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; uniform sampler2D uSnow; uniform float uTime,uLit,uSign; vec4 tx;
      float gh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      tx=texture2D(uSnow,vW.xz/${GROUND_TILE.toFixed(1)},-1.);
      normal=normalize(normal+(viewMatrix*vec4(vec3(tx.r,0.,tx.g)*.56*smoothstep(26.,5.,length(vViewPosition)),0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float r=length(vW.xz), far=length(vViewPosition), dap=.62+.75*tx.b, on=smoothstep(0.,.35,uLit);
        vec3 warm=vec3(1.,.50,.17)*exp(-r*.44)*1.5*dap*on;
        float l=exp(-pow((vW.z-3.75)/.95,2.))*smoothstep(2.9,1.1,abs(vW.x));
        warm+=vec3(1.,.42,.20)*l*.20*uSign;
        diffuseColor.rgb*=mix(1.,.36,smoothstep(2.3,.3,r)); // darker under the skirt
        totalEmissiveRadiance+=warm*diffuseColor.rgb;
        // glints: single crystals that flash as the view moves. Only 1 cell in 66 has one, so skip the rest early.
        if(far<20.){ vec2 gc=vW.xz*95., gi=floor(gc); float gr=gh(gi); if(gr>.985){ vec3 vd=normalize(vViewPosition);
          float ph=dot(vd,normalize(vec3(gh(gi+3.)-.5,gh(gi+5.)-.5,gh(gi+9.))))*40.+uTime*.35;
          float sp=pow(max(sin(ph+gr*60.),0.),24.)*smoothstep(.5,.1,length(fract(gc)-.5))*smoothstep(20.,4.,far);
          totalEmissiveRadiance+=(vec3(.8,.88,1.)+warm*3.)*sp*1.7; } } }`);
  });
  return slices(g, seg, rings, tier.high ? 10 : 8, (m) => { m.material = mat; m.receiveShadow = true; m.renderOrder = 5; });
}

// Cut a ring of ground into wedges that share one set of points, so whatever is behind the camera is skipped.
function slices(g, around, across, parts, setup) {
  const group = new THREE.Group(), pos = g.attributes.position, idx = g.index.array, per = idx.length / (around * across);
  for (let k = 0; k < parts; k++) {
    const a0 = Math.round((k / parts) * around), a1 = Math.round(((k + 1) / parts) * around), out = new (pos.count > 65535 ? Uint32Array : Uint16Array)((a1 - a0) * across * per), box = new THREE.Box3(), v = new THREE.Vector3(); let o = 0;
    for (let i = 0; i < across; i++) for (let j = a0; j < a1; j++) { const q = (i * around + j) * per; for (let z = 0; z < per; z++) { const n = idx[q + z]; out[o++] = n; box.expandByPoint(v.fromBufferAttribute(pos, n)); } }
    const w = new THREE.BufferGeometry(); w.setAttribute('position', pos); w.setAttribute('normal', g.attributes.normal); w.setIndex(new THREE.BufferAttribute(out, 1)); w.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(w); m.matrixAutoUpdate = false; setup(m); group.add(m);
  }
  return group;
}

// --- Mountains: a full ring, with a twin peak behind the tree --------------
export function makeMountains(shared, tier) {
  const A = tier.high ? 720 : 420, R = tier.high ? 84 : 52, r0 = 58, r1 = 150;
  const pos = new Float32Array((A + 1) * (R + 1) * 3), idx = [];
  const peak = (x, z, px, pz, h, w) => h * Math.pow(clamp(1 - Math.hypot(x - px, (z - pz) * 0.8) / w), 1.35);
  for (let i = 0; i <= R; i++) for (let j = 0; j <= A; j++) {
    const a = (j / A) * TAU, r = lerp(r0, r1, Math.pow(i / R, 1.15)), x = Math.sin(a) * r, z = -Math.cos(a) * r;
    const back = 0.5 + 0.5 * Math.cos(a), k = i / R;
    const env = smooth(0, 0.42, k) * (1 - 0.72 * smooth(0.62, 1, k));
    let h = ridged(x * 0.021 + 3.7, z * 0.021 + 1.3, tier.high ? 7 : 6) * lerp(17, 27, back) * env;
    const wx = x + (noise(x * 0.12, z * 0.12) - 0.5) * 9, wz = z + (noise(x * 0.12 + 9, z * 0.12 + 4) - 0.5) * 9;
    const rough = 0.62 + 0.62 * ridged(wx * 0.085 + 1, wz * 0.085 + 4, 5);
    h = Math.max(h, (peak(wx, wz, 17.5, -104, 33, 27)) * rough, peak(wx, wz, 28.5, -106, 30, 24) * rough);
    h += ridged(x * 0.19, z * 0.19, 4) * 3.0 * env;
    pos.set([x, h - 2.2, z], (i * (A + 1) + j) * 3);
    if (i < R && j < A) { const q = i * (A + 1) + j, n = q + A + 1; idx.push(q, q + 1, n, q + 1, n + 1, n); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uNight: shared.night, uRidge: shared.ridgeTex, uSun: { value: new THREE.Vector3(0.86, 0.30, 0.42).normalize() } },
    vertexShader: `varying vec3 vN,vP; void main(){ vN=normal; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vN,vP; uniform sampler2D uRidge; uniform float uNight; uniform vec3 uSun;
      void main(){ vec3 N=normalize(vN); if(N.y<0.) N=-N;
        vec2 q=vP.xz*.23+vec2(vP.y*.10,-vP.y*.07); vec4 t=texture2D(uRidge,q/${RIDGE_TILE.toFixed(1)},-1.4); N=normalize(N+vec3(t.r,0.,t.g)*.44);
        float g=texture2D(uRidge,(vP.xy*vec2(1.6,.7)+vP.zy*vec2(.9,.5))/${(RIDGE_TILE * 4).toFixed(1)},-1.).b;
        float steep=1.-N.y; float rock=smoothstep(.52,.80,steep+(g-.5)*.40)*.85;
        float sun=max(dot(N,uSun),0.); float hi=smoothstep(5.,24.,vP.y);
        vec3 snowS=mix(vec3(.17,.22,.55),vec3(.040,.066,.245),uNight), rockS=snowS*.42;
        vec3 lightC=mix(vec3(1.35,.55,.42),vec3(.62,.22,.34),uNight);
        vec3 col=mix(snowS,rockS,rock)*(.72+.55*N.y);
        col+=mix(vec3(1.),vec3(.42,.32,.36),rock)*lightC*smoothstep(.12,.85,sun)*(.18+.95*hi);
        vec3 haze=mix(vec3(.55,.42,.68),vec3(.075,.085,.30),uNight);
        col=mix(haze,col,smoothstep(-2.,15.,vP.y)*.88+.06);
        gl_FragColor=vec4(col,1.); }`,
  });
  return slices(g, A, R, tier.high ? 18 : 14, (m) => { m.material = mat; m.renderOrder = 9; });
}

// --- Falling snow -----------------------------------------------------------
export function makeSnowfall(shared, tier, reduced) {
  const n = reduced ? 260 : tier.high ? 2600 : 1100, r = rng(77);
  const p = new Float32Array(n * 3), k = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    p.set([(r() - 0.5) * 30, r() * 16, (r() - 0.5) * 34 + 3], i * 3);
    k.set([r() * TAU, 0.45 + r() * 0.75, Math.pow(r(), 3)], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: shared.time, uPx: shared.px, uLit: shared.lit, uFlow: { value: reduced ? 0.25 : 1 } },
    vertexShader: `attribute vec3 k; uniform float uTime,uPx,uFlow,uLit; varying float vA; varying vec3 vC; void main(){
      vec3 p=position; float t=uTime*uFlow; p.y=mod(p.y-t*k.y*.62,16.)-.3; p.x+=sin(t*.5*k.y+k.x)*.55+sin(t*.17+k.x*3.)*.4; p.z+=cos(t*.38*k.y+k.x*2.)*.5;
      p.x=mod(p.x+15.+t*.12,30.)-15.; vec4 mv=modelViewMatrix*vec4(p,1.); float d=-mv.z; gl_Position=projectionMatrix*mv;
      float s=(.035+.05*k.z); gl_PointSize=min(uPx*s/d,uPx*.018); vA=smoothstep(.6,2.6,d)*smoothstep(34.,12.,d)*(.55+.45*k.z);
      float near=exp(-length(p.xz)*.32)*uLit; vC=mix(vec3(.86,.9,1.),vec3(1.5,.95,.55),clamp(near*1.4,0.,.8)); }`,
    fragmentShader: `varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.12,d); gl_FragColor=vec4(vC,a*vA*.85); }`,
  });
  const m = new THREE.Points(g, mat); m.frustumCulled = false; m.renderOrder = 5;
  return m;
}

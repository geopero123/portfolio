// Everything that lets the scene run on weak GPUs without looking different:
// noise baked once instead of per pixel, cheap light for matte surfaces, distance swaps, and one lean glow pass.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { clamp, lerp } from '../util.js';

const QUAD = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
// Value noise on a lattice that wraps every `per` cells, so the baked tile repeats without a seam.
const NOISE = `float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p,float per){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 a=mod(i,per),b=mod(i+1.,per); return mix(mix(h(a),h(vec2(b.x,a.y)),f.x),mix(h(vec2(a.x,b.y)),h(b),f.x),f.y); }`;

export const GROUND_TILE = 10, RIDGE_TILE = 8;
export function bake(renderer, w, h, body, { uniforms = {}, repeat = true, mips = true } = {}) {
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping, wrapT: repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping });
  rt.texture.anisotropy = 4; const m = new THREE.ShaderMaterial({ uniforms, vertexShader: QUAD, fragmentShader: `varying vec2 vUv; ${NOISE} ${body}`, depthTest: false, depthWrite: false }), q = new FullScreenQuad(m), old = renderer.getRenderTarget();
  renderer.setRenderTarget(rt); q.render(renderer); renderer.setRenderTarget(old); m.dispose(); q.dispose(); return rt.texture;
}
export function bakeNoise(renderer, shared) {
  const T = GROUND_TILE.toFixed(1), R = RIDGE_TILE.toFixed(1);
  // ground: fine snow relief (as a slope) + the dappled light under the tree
  shared.snowTex.value = bake(renderer, 1024, 1024, `float a(vec2 w){ return n(w*7.,${T}*7.)+.5*n(w*19.,${T}*19.); }
    void main(){ vec2 w=vUv*${T}; float e=.05,c=a(w); gl_FragColor=vec4(c-a(w+vec2(e,0.)),c-a(w+vec2(0.,e)),n(w*2.+3.,${T}*2.)*n(w*4.,${T}*4.),n(w*12.,${T}*12.)); }`);
  // rock: ridged relief as a slope, plain noise, and drifting cloud
  shared.ridgeTex.value = bake(renderer, 1024, 1024, `float rg(vec2 p){ float a=.5,s=0.,q=1.,per=${R}; for(int i=0;i<6;i++){ float r=1.-abs(n(p,per)*2.-1.); r*=r; s+=r*a*q; q=r; p=p.yx*2.+vec2(17.,5.); per*=2.; a*=.55; } return s; }
    float fb(vec2 p){ float a=.5,s=0.,per=${R}; for(int i=0;i<5;i++){ s+=a*n(p,per); p=p.yx*2.+vec2(3.,11.); per*=2.; a*=.5; } return s; }
    void main(){ vec2 p=vUv*${R}; float e=.035,r=rg(p); gl_FragColor=vec4((r-rg(p+vec2(e,0.)))/e,(r-rg(p+vec2(0.,e)))/e,n(p*4.,${R}*4.),fb(p)); }`);
}

// The sky's light boiled down to nine colours: what a matte surface sees, minus the texture lookups.
export function skyLight(renderer, envScene) {
  const N = 24, rt = new THREE.WebGLCubeRenderTarget(N, { type: THREE.HalfFloatType }), cam = new THREE.CubeCamera(0.1, 500, rt); cam.update(renderer, envScene);
  const px = new Uint16Array(N * N * 4), sh = Array.from({ length: 9 }, () => new THREE.Vector3()), d = new THREE.Vector3(), c = new THREE.Vector3(), H = THREE.DataUtils.fromHalfFloat; let total = 0;
  for (let f = 0; f < 6; f++) {
    renderer.readRenderTargetPixels(rt, 0, 0, N, N, px, f);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = ((x + 0.5) / N) * 2 - 1, v = ((y + 0.5) / N) * 2 - 1, w = 4 / (Math.sqrt(1 + u * u + v * v) * (1 + u * u + v * v)), o = (y * N + x) * 4;
      // same face layout three uses for its cube textures; x is mirrored back to world space
      [() => d.set(1, -v, -u), () => d.set(-1, -v, u), () => d.set(u, 1, v), () => d.set(u, -1, -v), () => d.set(u, -v, 1), () => d.set(-u, -v, -1)][f](); d.x *= -1; d.normalize();
      c.set(H(px[o]), H(px[o + 1]), H(px[o + 2])).multiplyScalar(w); total += w;
      [0.282095, 0.488603 * d.y, 0.488603 * d.z, 0.488603 * d.x, 1.092548 * d.x * d.y, 1.092548 * d.y * d.z, 0.315392 * (3 * d.z * d.z - 1), 1.092548 * d.x * d.z, 0.546274 * (d.x * d.x - d.y * d.y)].forEach((b, k) => sh[k].addScaledVector(c, b));
    }
  }
  sh.forEach((v) => v.multiplyScalar((4 * Math.PI) / total)); rt.dispose(); return sh;
}
export const SH = `uniform vec3 uSH[9]; uniform float uSky;
  vec3 skyE(vec3 n){ return max(uSH[0]*.886227+uSH[1]*1.023328*n.y+uSH[2]*1.023328*n.z+uSH[3]*1.023328*n.x+uSH[4]*.858086*n.x*n.y+uSH[5]*.858086*n.y*n.z+uSH[6]*(.743125*n.z*n.z-.247708)+uSH[7]*.858086*n.x*n.z+uSH[8]*.429043*(n.x*n.x-n.y*n.y),vec3(0.))*uSky; }`;
export const LAMP = `uniform vec3 uPA,uPB,uPC,uPAc,uPCc;
  vec3 lamp(vec3 p,vec3 at,vec3 c,float cut,float dec,vec3 n){ vec3 l=at-p; float d=length(l),q=d/cut; q*=q; q*=q; q=clamp(1.-q,0.,1.); return c*max(dot(n,l/d),0.)*q*q/max(pow(d,dec),.01); }
  vec3 lamps(vec3 p,vec3 n){ return lamp(p,uPA,uPAc,12.,1.7,n)+lamp(p,uPB,uPAc,12.,1.7,n)+lamp(p,uPC,uPCc,7.,1.8,n); }`;
const NO_POINTS = THREE.ShaderChunk.lights_fragment_begin.replace('NUM_POINT_LIGHTS > 0', '0 > 0');
export function matte(name, params, shared, patch, lit = true) {
  const m = new THREE.MeshLambertMaterial(params);
  m.onBeforeCompile = (s) => {
    const L = shared.lamps; Object.assign(s.uniforms, { uSH: shared.sh, uSky: shared.sky, uPA: L.uPA, uPB: L.uPB, uPC: L.uPC, uPAc: L.uPAc, uPCc: L.uPCc });
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', NO_POINTS);
    if (lit) {
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vLamp; ${LAMP}`).replace('#include <fog_vertex>', `#include <fog_vertex>
        { vec4 q=vec4(transformed,1.); 
        #ifdef USE_INSTANCING
          q=instanceMatrix*q;
        #endif
        vLamp=lamps((modelMatrix*q).xyz,normalize(inverseTransformDirection(transformedNormal,viewMatrix))); }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLamp;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse+=vLamp*BRDF_Lambert(diffuseColor.rgb);');
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${SH}`).replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nirradiance+=skyE(inverseTransformDirection(normal,viewMatrix))*1.02;');
    patch?.(s);
  };
  m.customProgramCacheKey = () => `matte-${name}`; return m;
}

// Swap in simpler geometry once an object is too small on screen for the difference to show.
export class Lod {
  constructor() { this.list = []; }
  add(mesh, near, far, dist, at) { mesh.geometry = near; this.list.push({ mesh, near, far, dist, at: at || null }); return mesh; }
  // `k` turns distance into apparent size, so big or sharp screens keep the detailed version for longer
  update(cam, k) { for (const o of this.list) { const p = o.at || P.setFromMatrixPosition(o.mesh.matrixWorld), g = cam.position.distanceTo(p) * k > o.dist ? o.far : o.near; if (o.mesh.geometry !== g) o.mesh.geometry = g; } }
}
const P = new THREE.Vector3();

// Same instanced data, different base mesh.
export function shareInstances(geo, attrs) { for (const [k, v] of Object.entries(attrs)) geo.setAttribute(k, v); return geo; }

// ---- One pass to draw, one resolve, a short blur chain, one pass to the screen -----------------
export class Post {
  constructor(renderer, samples) {
    this.r = renderer; this.scene = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, resolveDepthBuffer: false });
    const px = { value: new THREE.Vector2() }, src = { value: null }, mk = (frag, u = {}, extra = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: src, px, ...u }, vertexShader: QUAD, fragmentShader: frag, depthTest: false, depthWrite: false, ...extra })); this.px = px; this.src = src;
    // bright parts only; mirror-like glints are capped so they sparkle instead of flooding
    this.first = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; vec3 s(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(5.)); return c*smoothstep(1.2,1.21,dot(c,vec3(.2126,.7152,.0722))); } void main(){ gl_FragColor=vec4((s(vec2(-.5))+s(vec2(.5,-.5))+s(vec2(-.5,.5))+s(vec2(.5)))*.25,1.); }`);
    this.down = mk('varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vUv).rgb*4.; c+=texture2D(t,vUv+px*vec2(-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px).rgb; gl_FragColor=vec4(c*.125,1.); }');
    this.w = { value: 1 }; this.up = mk('varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float w,g; void main(){ vec3 c=texture2D(t,vUv+px*vec2(-2.,0.)).rgb+texture2D(t,vUv+px*vec2(2.,0.)).rgb+texture2D(t,vUv+px*vec2(0.,2.)).rgb+texture2D(t,vUv+px*vec2(0.,-2.)).rgb; c+=2.*(texture2D(t,vUv+px*vec2(-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px).rgb); gl_FragColor=vec4(c*g/12.,w); }', { w: this.w, g: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, transparent: true });
    this.k = { value: 1 }; this.last = mk(`varying vec2 vUv; uniform sampler2D t,b; uniform float k;
      #include <tonemapping_pars_fragment>
      void main(){ vec3 c=ACESFilmicToneMapping(texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*k); c=sRGBTransferOETF(vec4(c,1.)).rgb;
        float d=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(c+(d-.5)/255.,1.); }`, { b: { value: null }, k: this.k, toneMappingExposure: { value: renderer.toneMappingExposure } }, { toneMapped: false });
    this.mips = [];
  }
  setSamples(n) { if (this.scene.samples !== n) { this.scene.samples = n; this.scene.dispose(); } }
  setSize(w, h) {
    this.scene.setSize(w, h); this.mips.forEach((m) => m.dispose()); this.mips = []; let a = w, b = h;
    for (let i = 0; i < 9 && Math.min(a, b) > 5; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false })); }
    // glow by reach, measured against screen height, so it is the same picture at every resolution
    this.gain = this.mips.map((_, i) => { const reach = Math.log2((2 ** (i + 1) * 1000) / h), at = clamp(reach - 1, 0, GLOW.length - 1.001), j = Math.floor(at); return reach > GLOW.length + 0.6 ? 0 : lerp(GLOW[j], GLOW[j + 1], at - j); });
  }
  pass(q, from, to) { this.src.value = from.texture; this.px.value.set(1 / from.width, 1 / from.height); this.r.setRenderTarget(to); q.render(this.r); }
  finish() {
    const r = this.r, M = this.mips, ac = r.autoClear; r.autoClear = false; this.pass(this.first, this.scene, M[0]); for (let i = 1; i < M.length; i++) this.pass(this.down, M[i - 1], M[i]);
    // walk back up: every level keeps its own share and adds everything softer than itself
    for (let i = M.length - 1; i > 0; i--) { const own = this.gain[i - 1], rest = i === M.length - 1 ? this.gain[i] : 1; this.scaleUp(M[i], M[i - 1], own, rest); }
    this.last.material.uniforms.b.value = M[0].texture; this.src.value = this.scene.texture; r.setRenderTarget(null); this.last.render(r); r.autoClear = ac;
  }
  // result = small*rest + big*own (blending does "big*alpha", the colour is scaled in the quad's uniform)
  scaleUp(from, to, own, rest) { this.w.value = own; this.up.material.uniforms.g.value = rest; this.pass(this.up, from, to); }
}
const GLOW = [0.13, 0.21, 0.2, 0.15, 0.13, 0.13, 0.13, 0.1];

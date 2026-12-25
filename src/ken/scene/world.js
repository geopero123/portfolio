import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { makeSky, makeGround, makeMountains, makeSnowfall, SUN, MOON } from './sky.js';
import { makeVillage, makeForest } from './village.js';
import { makeTree, TOP } from './tree.js';
import { makeLettering } from './lettering.js';
import { clamp, damp, lerp, tickTweens, tween, ease, smooth } from '../util.js';

export function pickTier() {
  const q = new URLSearchParams(location.search).get('q');
  const small = Math.min(screen.width, screen.height) < 820 || matchMedia('(pointer: coarse)').matches;
  // Integrated graphics choke on geometry long before pixels, so they get the lighter model at a sharper resolution.
  let gpu = ''; try { const gl = document.createElement('canvas').getContext('webgl2'), x = gl.getExtension('WEBGL_debug_renderer_info'); gpu = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* unknown is fine */ }
  const light = /intel(?!.*\barc\b)|llvmpipe|swiftshader|basic render/i.test(gpu), high = q ? q === 'high' : !small && !light && (navigator.hardwareConcurrency || 4) >= 4;
  return { high, maxPx: high ? 2 : 1.75 };
}

export class World {
  constructor(canvas, { reduced }) {
    this.canvas = canvas; this.reduced = reduced; this.tier = pickTier(); this.steps = this.tier.high ? STEPS_HIGH : STEPS_LOW;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }));
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    this.shared = { time: { value: 0 }, night: { value: 0 }, lit: { value: 0 }, sign: { value: 0 }, star: { value: 0 }, px: { value: 800 } };
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#6a62ad', 0.0135);
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 900);
    this.view = { az: 0, el: 0.125, zoom: 1 }; this.goal = { az: 0, el: 0.125, zoom: 1 }; // where the person has turned the view to
    this.intro = 0; this.focus = null; this.focusK = 0; this.focusPos = new THREE.Vector3(); this.idle = 0;
    this.ticks = []; this.stage = null;
  }

  // Built in slices so the page can draw its loading state in between.
  async build(onStep) {
    const { scene, shared, tier } = this, pause = () => new Promise((d) => setTimeout(d, 0));
    scene.add(makeSky(shared)); this.lights(); onStep(0.1); await pause();
    this.environment(); onStep(0.2); await pause();
    scene.add(makeGround(shared, tier)); onStep(0.35); await pause();
    scene.add(makeMountains(shared, tier)); onStep(0.5); await pause();
    this.forest = makeForest(shared, tier); scene.add(this.forest, makeVillage(shared)); onStep(0.65); await pause();
    this.tree = makeTree(shared, tier); scene.add(this.tree.group); onStep(0.85); await pause();
    this.sign = makeLettering(shared, tier); scene.add(this.sign); scene.add(makeSnowfall(shared, tier, this.reduced));
    this.post(); this.resize(); this.renderer.shadowMap.needsUpdate = true; onStep(0.95); await pause(); await this.calibrate(); this.renderer.shadowMap.needsUpdate = true; onStep(1); await pause();
  }

  lights() {
    const s = this.scene;
    this.hemi = new THREE.HemisphereLight('#8f9bf0', '#5b62a8', 1.15); s.add(this.hemi);
    const moon = (this.moon = new THREE.DirectionalLight('#a9bcff', 1.9)); moon.position.set(-9, 12, 7.5); moon.target.position.set(0, 1.8, 0.8);
    moon.castShadow = true; const c = moon.shadow.camera; c.left = -8; c.right = 8; c.top = 7.5; c.bottom = -7; c.near = 2; c.far = 34;
    moon.shadow.mapSize.setScalar(this.tier.high ? 2048 : 1024); moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.03; moon.shadow.radius = 5; s.add(moon, moon.target);
    this.rose = new THREE.DirectionalLight('#ff8f86', 1.6); this.rose.position.copy(SUN).multiplyScalar(20).setY(4.5); s.add(this.rose);
    // warmth thrown forward by the lit tree and by the sign
    this.warmA = new THREE.PointLight('#ffa14e', 0, 12, 1.7); this.warmA.position.set(-2.7, 1.9, 3.5);
    this.warmB = new THREE.PointLight('#ffa14e', 0, 12, 1.7); this.warmB.position.set(2.9, 1.7, 3.4);
    this.warmC = new THREE.PointLight('#ff8a4a', 0, 7, 1.8); this.warmC.position.set(0, 0.95, 4.35); s.add(this.warmA, this.warmB, this.warmC);
  }

  environment() {
    // Reflections: the same dusk, plus a scatter of small bright lamps so glass has something to catch.
    const env = new THREE.Scene(), sh = { time: { value: 0 }, night: { value: 0.75 } }; env.add(makeSky(sh));
    const add = (hex, k, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#5963a6' })); floor.position.y = -3; env.add(floor);
    add('#ffe2b8', 9, 5, 9, [-14, 8, 12]); add('#b9ccff', 5, 9, 4, [12, 13, 8]); add('#ff9f8a', 3.5, 14, 2.2, [15, 1, -14]); add('#ffd9a0', 7, 2.4, 2.4, [6, 1.5, 16]);
    for (let i = 0; i < 44; i++) { const a = i * 2.4, y = -2 + (i % 11) * 1.25; add(i % 5 ? '#ffb45e' : '#ff7d86', 26, 0.34, 0.34, [Math.sin(a) * 11, y, Math.cos(a) * 11]); }
    const p = new THREE.PMREMGenerator(this.renderer); this.env = p.fromScene(env, 0.012, 0.1, 500).texture; this.scene.environment = this.env; this.scene.environmentIntensity = 0.62;
  }

  post() {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.tier.high ? 4 : 2 });
    const c = (this.composer = new EffectComposer(this.renderer, rt));
    c.addPass(new RenderPass(this.scene, this.camera));
    this.stagePass = new RenderPass(new THREE.Scene(), this.camera); this.stagePass.clear = false; this.stagePass.clearDepth = true; this.stagePass.enabled = false; c.addPass(this.stagePass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.27, 0.5, 1.2); 
    // Tiny mirror-like highlights can be hundreds of times brighter than white; cap them so they glint instead of flood.
    const hp = this.bloom.materialHighPassFilter; hp.fragmentShader = hp.fragmentShader.replace('texture2D( tDiffuse, vUv )', 'min( texture2D( tDiffuse, vUv ), vec4( 5.0 ) )'); hp.needsUpdate = true;
    c.addPass(this.bloom);
    c.addPass(new OutputPass());
  }

  resize() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h;
    const px = Math.min(devicePixelRatio || 1, this.px || this.tier.maxPx, this.tier.maxPx);
    this.renderer.setPixelRatio(px); this.renderer.setSize(w, h, false);
    if (this.composer) { this.composer.setPixelRatio(px); this.composer.setSize(w, h); this.bloom.resolution.set(w * 0.5, h * 0.5); }
    const a = w / h; this.camera.aspect = a; this.camera.fov = a > 1 ? 32 : lerp(40, 33, smooth(0.45, 1, a)); this.camera.updateProjectionMatrix();
    this.shared.px.value = (h * px) / (2 * Math.tan((this.camera.fov * Math.PI) / 360)); this.stage?.resize?.(w, h);
  }

  // Quality steps, best first: [max pixel ratio, share of needles, share of forest, antialiasing samples]
  applyStep(i) {
    const S = this.steps[(this.step = clamp(i, 0, this.steps.length - 1))]; this.px = S[0];
    const needles = this.tree.needles, forest = this.forest; needles.userData.n ||= needles.count; forest.userData.n ||= forest.count;
    needles.count = Math.round(needles.userData.n * S[1]); forest.count = Math.round(forest.userData.n * S[2]);
    for (const rt of [this.composer.renderTarget1, this.composer.renderTarget2]) if (rt.samples !== S[3]) { rt.samples = S[3]; rt.dispose(); }
    this.resize(); document.documentElement.dataset.quality = this.step;
  }
  // Real cost of one frame. Reading a pixel back makes the CPU wait for the GPU to finish.
  cost() { const gl = this.renderer.getContext(), b = new Uint8Array(4), t = performance.now(); this.render(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); return performance.now() - t; }
  // The wait for an empty frame: an idle GPU or a busy desktop, not our scene. Taken off every reading.
  idle0() { const v = this.scene.visible; this.scene.visible = false; const ms = Math.min(this.cost(), this.cost()); this.scene.visible = v; return ms; }
  async calibrate() {
    this.applyStep(0); this.frame(0); for (let i = 0; i < 4; i++) this.cost(); // compiles shaders and wakes the GPU up, so these don't count
    const read = () => Math.min(this.cost(), this.cost(), this.cost()), base = this.idle0(); let ms = read() - base; const log = [base, ms];
    while (ms > 14 && this.step < 3) { // going lower than this is left to adapt(), which sees real frame rates
      const from = this.step; await new Promise((d) => setTimeout(d, 0)); this.applyStep(from + (ms > 40 ? 2 : 1)); this.cost(); const now = read() - base; log.push(now);
      if (now > ms * 0.88 && ms < 60) { this.applyStep(from); break; } ms = now; // lowering quality didn't help, so quality isn't the problem
    }
    document.documentElement.dataset.frameMs = log.map((v) => v.toFixed(1)).join(' ');
  }
  // If it still drops frames later (heat, battery saver), step down once more. Browsers slow hidden pages down on purpose, so only act when the frames themselves take the time.
  adapt(dt) {
    if (document.hidden) { this.acc = this.fr = 0; return; } this.acc = (this.acc || 0) + dt; this.fr = (this.fr || 0) + 1;
    if (this.acc < 2.5) return; const fps = this.fr / this.acc; this.acc = this.fr = 0; this.slow = fps < 36 ? (this.slow || 0) + 1 : 0;
    if (this.slow >= 2 && this.step < this.steps.length - 1) { this.slow = 0; const ms = this.cost(); if (ms > 18 && 1000 / fps < ms * 2.5) this.applyStep(this.step + 1); }
  }

  placeCamera(dt) {
    const cam = this.camera, v = this.view, g = this.goal, a = this.w / this.h;
    v.az = damp(v.az, g.az, 5, dt); v.el = damp(v.el, g.el, 5, dt); v.zoom = damp(v.zoom, g.zoom, 5, dt);
    const half = Math.tan((cam.fov * Math.PI) / 360), fitH = 5.35 / half, fitW = 3.05 / (half * a), dist = Math.max(fitH, fitW + 1.2) / v.zoom;
    const sway = this.reduced ? 0 : Math.sin(this.shared.time.value * 0.13) * 0.045 * this.intro;
    const az = v.az + sway, el = v.el, ty = a > 1 ? 3.12 : 2.95 - 0.2 * smooth(1, 0.5, a), target = V1.set(0, ty, 0);
    const main = V2.set(Math.sin(az) * Math.cos(el) * dist, ty + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    // opening shot: close and low, right in front of the letters
    const w = this.sign.userData.width, d0 = a > 1 ? Math.max(1.95 / half, (w * 0.62) / (half * a)) : Math.max((w * 0.62) / (half * a), 3.6), t = this.reduced ? 1 : ease.inOut(this.intro);
    const p0 = V3.set(-0.35, a > 1 ? 1.7 : 0.92, 3.1 + d0), t0 = V4.set(0, a > 1 ? 0.86 : 1.62, 2.9);
    cam.position.lerpVectors(p0, main, t); cam.position.y += Math.sin(t * Math.PI) * 0.5; V5.lerpVectors(t0, target, ease.sine(t));
    if (this.focus) { this.focusK = damp(this.focusK, 1, 2.6, dt); this.focusPos.copy(this.focus); } else this.focusK = damp(this.focusK, 0, 2.6, dt);
    if (this.focusK > 0.002) {
      const f = this.focusPos, k = this.focusK, dir = V1.set(f.x, 0, f.z).normalize(), near = a > 1 ? 5.4 : 7.8;
      V2.copy(f).addScaledVector(dir, near).setY(f.y + near * 0.28 + 0.2); cam.position.lerp(V2, k); V5.lerp(f, k);
    }
    cam.lookAt(V5);
  }

  frame(dt) {
    const s = this.shared; s.time.value += dt; tickTweens(dt); this.placeCamera(dt);
    const lit = clamp(s.lit.value), n = s.night.value;
    this.hemi.intensity = lerp(0.85, 0.24, n); this.moon.intensity = lerp(1.0, 0.95, n); this.rose.intensity = lerp(2.0, 0.85, n); this.scene.environmentIntensity = lerp(0.5, 0.30, n);
    this.warmA.intensity = this.warmB.intensity = 3.4 * smooth(0.02, 0.5, lit); this.warmC.intensity = 0.6 * s.sign.value;
    this.scene.fog.color.set('#8a70b0').lerp(FOG_N, n);
    this.tree.star.userData.tick(s.time.value); for (const f of this.ticks) f(dt, s.time.value);
  }
  render() { this.composer.render(); }

  start() {
    let last = performance.now();
    const loop = (now) => { const dt = Math.min((now - last) / 1000, this.cap || 0.1), raw = (now - last) / 1000; last = now; this.frame(dt); this.render(); this.adapt(raw); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }

  // The moment the tree comes on.
  async lightUp(onBeat = () => {}) {
    const s = this.shared, k = this.reduced ? 0.02 : 1;
    onBeat('sign'); tween(1.5 * k, (v) => (s.sign.value = v), { e: ease.linear });
    tween(7.4 * k, (v) => (this.intro = v), { delay: 0.7 * k, e: ease.linear });
    tween(5 * k, (v) => (s.night.value = v), { delay: 0.8 * k });
    await tween(4.4 * k, (v) => (s.lit.value = v * 1.12), { delay: 1.9 * k, e: ease.sine }); onBeat('star');
    await tween(0.5 * k, (v) => (s.star.value = v * 2.3), { e: ease.out }); await tween(1.4 * k, (v) => (s.star.value = lerp(2.3, 1, v)), { e: ease.out });
  }
  setLit() { const s = this.shared; s.sign.value = s.night.value = s.star.value = 1; s.lit.value = 1.12; this.intro = 1; }
}
const STEPS_HIGH = [[2, 1, 1, 4], [1.5, 0.85, 1, 4], [1.25, 0.74, 0.85, 2], [1.1, 0.62, 0.7, 2], [1, 0.52, 0.6, 2], [0.8, 0.45, 0.5, 0]];
const STEPS_LOW = [[1.75, 1, 1, 4], [1.5, 1, 1, 2], [1.25, 0.94, 0.85, 2], [1, 0.88, 0.7, 2], [0.9, 0.82, 0.6, 2], [0.75, 0.74, 0.5, 0]]; // already half the needles, so thin gently
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), V4 = new THREE.Vector3(), V5 = new THREE.Vector3(), FOG_N = new THREE.Color('#29307a');
export { TOP, MOON };

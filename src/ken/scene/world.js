import * as THREE from 'three';
import { makeSky, makeGround, makeMountains, makeSnowfall, SUN, MOON } from './sky.js';
import { makeVillage, makeForest } from './village.js';
import { makeTree, TOP } from './tree.js';
import { makeLettering } from './lettering.js';
import { Post, Lod, bakeNoise, skyLight } from './fast.js';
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
    this.canvas = canvas; this.reduced = reduced; this.tier = pickTier();
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }));
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    this.shared = { time: { value: 0 }, night: { value: 0 }, lit: { value: 0 }, sign: { value: 0 }, star: { value: 0 }, px: { value: 800 },
      snowTex: { value: null }, ridgeTex: { value: null }, sh: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) }, sky: { value: 0.5 }, lod: new Lod(), lamps: LAMPS() };
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#6a62ad', 0.0135);
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 900);
    this.view = { az: 0, el: 0.125, zoom: 1 }; this.goal = { az: 0, el: 0.125, zoom: 1 }; // where the person has turned the view to
    this.intro = 0; this.focus = null; this.focusK = 0; this.focusPos = new THREE.Vector3(); this.idle = 0;
    this.ticks = []; this.stage = null;
  }

  // Built in slices so the page can draw its loading state in between.
  async build(onStep) {
    const { scene, shared, tier } = this, pause = () => new Promise((d) => setTimeout(d, 0));
    bakeNoise(this.renderer, shared); scene.add(makeSky(shared)); this.lights(); onStep(0.1); await pause();
    await this.environment(); onStep(0.2); await pause();
    scene.add(makeGround(shared, tier)); onStep(0.35); await pause();
    scene.add(makeMountains(shared, tier)); onStep(0.5); await pause();
    this.forest = makeForest(shared, tier); scene.add(this.forest, makeVillage(shared)); onStep(0.65); await pause();
    this.tree = makeTree(shared, tier); scene.add(this.tree.group); onStep(0.85); await pause();
    this.sign = makeLettering(shared, tier, this.renderer); scene.add(this.sign); scene.add(makeSnowfall(shared, tier, this.reduced));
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

  async environment() {
    // Reflections: the same dusk, plus a scatter of small bright lamps so glass has something to catch.
    const env = new THREE.Scene(), sh = { ...this.shared, time: { value: 0 }, night: { value: 0.75 } }; env.add(makeSky(sh));
    const add = (hex, k, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#5963a6' })); floor.position.y = -3; env.add(floor);
    add('#ffe2b8', 9, 5, 9, [-14, 8, 12]); add('#b9ccff', 5, 9, 4, [12, 13, 8]); add('#ff9f8a', 3.5, 14, 2.2, [15, 1, -14]); add('#ffd9a0', 7, 2.4, 2.4, [6, 1.5, 16]);
    for (let i = 0; i < 44; i++) { const a = i * 2.4, y = -2 + (i % 11) * 1.25; add(i % 5 ? '#ffb45e' : '#ff7d86', 26, 0.34, 0.34, [Math.sin(a) * 11, y, Math.cos(a) * 11]); }
    const p = new THREE.PMREMGenerator(this.renderer); this.env = p.fromScene(env, 0.012, 0.1, 500).texture; this.scene.environment = this.env; this.scene.environmentIntensity = 0.62;
    this.shared.sh.value = await skyLight(this.renderer, env);
  }

  post() { this.postfx = new Post(this.renderer, 4); this.stagePass = { enabled: false, scene: null, camera: null }; }

  resize() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h;
    const top = Math.min(devicePixelRatio || 1, this.tier.maxPx), px = Math.max(Math.min(0.72, top), top * (this.sharp || 1));
    this.renderer.setPixelRatio(px); this.renderer.setSize(w, h, false); this.postfx?.setSize(this.canvas.width, this.canvas.height);
    const a = w / h; this.camera.aspect = a; this.camera.fov = a > 1 ? 32 : lerp(40, 33, smooth(0.45, 1, a)); this.camera.updateProjectionMatrix();
    this.shared.px.value = (h * px) / (2 * Math.tan((this.camera.fov * Math.PI) / 360)); this.stage?.resize?.(w, h);
    this.fine = 1500 / this.shared.px.value; // turns distance into apparent size for the detail swaps
  }

  applyStep(i) { const S = STEPS[(this.step = clamp(i, 0, STEPS.length - 1))]; this.sharp = S[0]; this.postfx.setSamples(S[1]); this.resize(); document.documentElement.dataset.quality = this.step; }

  // Average cost of a frame over a short burst. Reading a pixel back makes the CPU wait for the GPU to finish.
  burst(n) { const gl = this.renderer.getContext(), b = new Uint8Array(4), t = performance.now(); for (let i = 0; i < n; i++) { this.frame(0); this.render(); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); return (performance.now() - t) / n; }
  // Same, on the GPU's own clock where there is one: not fooled by a busy desktop or a slow hand-over.
  async cost() {
    const gl = this.renderer.getContext(), T = this.timer; if (!T) return Math.min(this.burst(4), this.burst(4));
    this.burst(3); const qs = []; for (let i = 0; i < 5; i++) { const q = gl.createQuery(); gl.beginQuery(T.TIME_ELAPSED_EXT, q); this.render(); gl.endQuery(T.TIME_ELAPSED_EXT); qs.push(q); } gl.flush();
    for (let i = 0; i < 60 && !gl.getQueryParameter(qs[4], gl.QUERY_RESULT_AVAILABLE); i++) await new Promise((d) => setTimeout(d, 8));
    if (!gl.getQueryParameter(qs[4], gl.QUERY_RESULT_AVAILABLE)) { this.timer = null; return this.burst(4); } const v = qs.map((q) => gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6).sort((a, b) => a - b); qs.forEach((q) => gl.deleteQuery(q)); return v[1];
  }
  async calibrate() {
    this.timer = this.renderer.getContext().getExtension('EXT_disjoint_timer_query_webgl2'); this.applyStep(0); this.burst(2); await new Promise((d) => setTimeout(d, 0)); this.burst(6); // compiles shaders, so these don't count
    // An idle GPU runs at a fraction of its speed. Keep it busy until the readings stop improving, then believe them.
    const log = []; let ms = await this.cost(); for (let i = 0; i < 9 && ms > BUDGET; i++) { this.burst(clamp(Math.round(90 / ms), 1, 8)); const now = await this.cost(), better = now < ms * 0.94; ms = Math.min(ms, now); if (!better && i > 1) break; }
    log.push(ms.toFixed(1)); // start one gentle step down at most twice; govern() fine-tunes from real frames
    if (ms > BUDGET + 1.5) { this.applyStep(ms > BUDGET * 3.2 ? 4 : ms > BUDGET * 1.9 ? 2 : 1); if (ms > BUDGET * 1.5) { this.burst(1); ms = await this.cost(); log.push(ms.toFixed(1)); if (ms > BUDGET * 1.25 && this.step < 4) this.applyStep(this.step + 1); } }
    document.documentElement.dataset.frameMs = log.join(' '); this.readings = []; this.settled = 0;
  }
  // Every so often time one frame on the GPU's own clock (no waiting), and nudge quality down or back up to stay inside the budget.
  clock(draw) {
    const gl = this.renderer.getContext(), T = this.timer; this.tickN = (this.tickN || 0) + 1;
    if (!T) return draw();
    if (this.query) { if (gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) { if (!gl.getParameter(T.GPU_DISJOINT_EXT)) this.readings.push(gl.getQueryParameter(this.query, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(this.query); this.query = null; this.govern(); } return draw(); }
    if (this.tickN % 12) return draw(); this.query = gl.createQuery(); gl.beginQuery(T.TIME_ELAPSED_EXT, this.query); draw(); gl.endQuery(T.TIME_ELAPSED_EXT);
  }
  govern() {
    const r = this.readings; if (r.length < 7) return; const ms = [...r].sort((a, b) => a - b)[3]; r.length = 0; document.documentElement.dataset.gpuMs = ms.toFixed(1); const now = performance.now(); if (now - this.settled < 1500 || this.stagePass.enabled) return;
    if (ms > BUDGET + 1.5 && this.step < STEPS.length - 1) { this.ceiling = this.step + 1; this.settled = now; this.applyStep(this.step + 1); }
    else if (this.step > (this.ceiling || 0)) { const a = STEPS[this.step], b = STEPS[this.step - 1], grow = (b[0] / a[0]) ** 2 * (b[1] > a[1] ? 1.2 : 1); if (ms * grow < BUDGET - 2) { this.settled = now; this.applyStep(this.step - 1); } }
  }
  // Without that clock: watch the frame rate. Browsers slow hidden pages down on purpose, so only act when the frames themselves take the time.
  adapt(dt) {
    if (this.timer) return; if (document.hidden) { this.acc = this.fr = 0; return; } this.acc = (this.acc || 0) + dt; this.fr = (this.fr || 0) + 1;
    if (this.acc < 2.5) return; const fps = this.fr / this.acc; this.acc = this.fr = 0; this.slow = fps < 45 ? (this.slow || 0) + 1 : 0;
    if (this.slow >= 2 && this.step < STEPS.length - 1) { this.slow = 0; const ms = this.burst(2); if (ms > BUDGET && 1000 / fps < ms * 2.5) this.applyStep(this.step + 1); }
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
    this.scene.fog.color.copy(FOG_D).lerp(FOG_N, n); s.sky.value = this.scene.environmentIntensity;
    const L = s.lamps, put = (u, l) => u.value.copy(l.color).multiplyScalar(l.intensity); put(L.uHemiA, this.hemi); L.uHemiB.value.copy(this.hemi.groundColor).multiplyScalar(this.hemi.intensity); put(L.uMoonC, this.moon); put(L.uRoseC, this.rose); put(L.uPAc, this.warmA); put(L.uPCc, this.warmC); L.uFogC.value.copy(this.scene.fog.color); L.uFogD.value = this.scene.fog.density;
    this.tree.star.userData.tick(s.time.value); this.tree.halo.visible = lit > 0; for (const f of this.ticks) f(dt, s.time.value);
    this.tree.needles.update(this.camera, this.fine); s.lod.update(this.camera, this.fine); this.tree.needles.caster.visible = this.renderer.shadowMap.needsUpdate;
  }
  render() {
    const r = this.renderer, P = this.postfx, S = this.stagePass; r.setRenderTarget(P.scene); r.autoClear = true; r.render(this.scene, this.camera);
    if (S.enabled) { r.autoClear = false; r.clearDepth(); r.render(S.scene, S.camera); r.autoClear = true; }
    P.finish();
  }

  start() {
    let last = performance.now();
    const loop = (now) => { const dt = Math.min((now - last) / 1000, this.cap || 0.1), raw = (now - last) / 1000; last = now; this.raf = requestAnimationFrame(loop); if (this.paused) return; this.frame(dt); this.clock(() => this.render()); this.adapt(raw); };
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
const BUDGET = 13; // GPU milliseconds per frame; 16.7 is the limit for 60 a second
// Quality steps, best first: [share of the screen's own sharpness, antialiasing samples]. The tree itself is never thinned.
const STEPS = [[1, 4], [1, 2], [0.88, 2], [0.77, 2], [0.68, 2], [0.6, 0]];
const vec = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) }), tint = () => ({ value: new THREE.Color() });
const LAMPS = () => ({ uHemiA: tint(), uHemiB: tint(), uMoonD: { value: new THREE.Vector3(-9, 10.2, 6.7).normalize() }, uMoonC: tint(), uRoseD: { value: SUN.clone().multiplyScalar(20).setY(4.5).normalize() }, uRoseC: tint(), uPA: vec(-2.7, 1.9, 3.5), uPB: vec(2.9, 1.7, 3.4), uPC: vec(0, 0.95, 4.35), uPAc: tint(), uPCc: tint(), uFogC: tint(), uFogD: { value: 0 } });
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), V4 = new THREE.Vector3(), V5 = new THREE.Vector3(), FOG_N = new THREE.Color('#29307a'), FOG_D = new THREE.Color('#8a70b0');
export { TOP, MOON };

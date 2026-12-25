// Everything you hear is synthesised here: a slow original music-box waltz, wind, and small paper-and-bell sounds.
let ctx, out, wet, on = true, playing = false; try { on = localStorage.getItem('ken-sound') !== 'off'; } catch { /* fine */ }
const f = (m) => 440 * Math.pow(2, (m - 69) / 12);
function start() {
  if (ctx) { ctx.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); out = ctx.createGain(); out.gain.value = on ? 0.8 : 0; const lim = ctx.createDynamicsCompressor(); out.connect(lim).connect(ctx.destination);
  const n = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } const rv = ctx.createConvolver(); rv.buffer = ir; wet = ctx.createGain(); wet.gain.value = 0.5; wet.connect(rv).connect(out);
}
function ping(m, t, v = 0.12, len = 1.8) { // one tine of the music box
  if (!ctx) return; for (const [k, a, l] of [[1, 1, len], [3.0, 0.22, len * 0.4], [6.1, 0.07, len * 0.16]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f(m) * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + l); o.connect(g); g.connect(out); g.connect(wet); o.start(t); o.stop(t + l + 0.05); }
}
let nb; function noise(t, len, freq, q, v, type = 'bandpass', to) { if (!ctx) return; if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(freq, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len + 0.05); }

// chords as [bass, three tones]; the tune is picked from chord tones with a fixed seed, so it is a real piece rather than noise
const BARS = [[53, 69, 72, 77], [50, 69, 74, 77], [58, 70, 74, 77], [48, 70, 72, 76], [53, 69, 72, 77], [57, 69, 72, 76], [58, 70, 74, 79], [48, 67, 72, 76], [50, 69, 74, 77], [57, 69, 73, 76], [58, 70, 74, 77], [53, 69, 72, 77], [55, 70, 74, 79], [48, 70, 76, 79], [53, 72, 77, 81], [53, 69, 72, 77]];
const TUNE = [[84, 0, 81], [82, 81, 77], [79, 0, 82], [81, 79, 0], [84, 0, 89], [88, 86, 84], [86, 0, 82], [84, 0, 0], [86, 0, 89], [88, 85, 81], [82, 84, 86], [84, 81, 0], [82, 0, 86], [84, 82, 79], [81, 0, 84], [77, 0, 0]];
let bar = 0, next = 0, timer; const BEAT = 0.47;
function schedule() { if (!ctx) return; while (next < ctx.currentTime + 1.4) { const b = BARS[bar % 16], t = TUNE[bar % 16], rest = Math.floor(bar / 16) % 3 === 2; ping(b[0], next, 0.055, 2.4); for (let i = 1; i < 4; i++) ping(b[i], next + BEAT * (i - 1) + (i > 1 ? 0.02 : 0), 0.026, 1.5); if (!rest) t.forEach((m, i) => m && ping(m, next + BEAT * i + Math.random() * 0.012, 0.075, 2.1)); next += BEAT * 3 * (bar % 16 === 15 ? 1.12 : 1); bar++; } }
export const sound = {
  get on() { return on; },
  toggle() { on = !on; start(); try { localStorage.setItem('ken-sound', on ? 'on' : 'off'); } catch { /* fine */ } if (ctx) out.gain.linearRampToValueAtTime(on ? 0.8 : 0, ctx.currentTime + 0.25); if (on) this.music(); return on; },
  start, music() { start(); if (playing || !ctx) return; playing = true; next = ctx.currentTime + 0.3; schedule(); timer = setInterval(schedule, 400); void timer; },
  sign() { start(); if (!ctx) return; const t = ctx.currentTime; noise(t, 0.07, 1800, 2, 0.35); [65, 69, 72, 77].forEach((m, i) => ping(m, t + 0.08 + i * 0.1, 0.1)); },
  climb() { if (!ctx) return; const t = ctx.currentTime; [60, 62, 65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91, 93].forEach((m, i) => ping(m, t + i * 0.27 + 0.2, 0.05 + i * 0.002, 1.6)); },
  star() { if (!ctx) return; const t = ctx.currentTime; [77, 81, 84, 89, 93].forEach((m, i) => ping(m, t + i * 0.035, 0.11, 3.4)); noise(t, 1.6, 7000, 0.7, 0.045, 'highpass'); },
  land() { if (!ctx) return; const t = ctx.currentTime; noise(t, 0.28, 320, 0.7, 0.6, 'lowpass', 90); noise(t, 0.45, 2600, 0.8, 0.09); },
  paper() { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < 4; i++) noise(t + i * 0.06, 0.12 + Math.random() * 0.08, 2600 + Math.random() * 2600, 1.1, 0.13); },
  untie() { if (!ctx) return; noise(ctx.currentTime, 0.75, 900, 0.9, 0.16, 'bandpass', 4600); }, crack() { if (!ctx) return; const t = ctx.currentTime; noise(t, 0.05, 1500, 1.5, 0.7); noise(t + 0.03, 0.09, 700, 1, 0.4); },
  reveal() { if (!ctx) return; const t = ctx.currentTime; [72, 76, 79, 84, 88, 91].forEach((m, i) => ping(m, t + i * 0.06, 0.09, 2.4)); }, tick() { start(); if (ctx) ping(84 + Math.floor(Math.random() * 3) * 2, ctx.currentTime, 0.035, 0.5); },
};

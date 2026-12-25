import '@fontsource/shrikhand/latin-400.css';
import '@fontsource/la-belle-aurore/latin-400.css';
import '@fontsource/gochi-hand/latin-400.css';
import '@fontsource/caveat-brush/latin-400.css';
import '@fontsource/special-elite/latin-400.css';
import '@fontsource/noto-serif-georgian/georgian-400.css';
import '@fontsource-variable/figtree';
import './ken.css';
import { World } from './scene/world.js';
import { Pile, Stage, KEEPSAKES, keepsakeThumb } from './scene/gifts.js';
import { PAPERS, paperMaterial, paperSwatch } from './scene/papers.js';
import { compose, stationeryMini } from './ui/compose.js';
import { STATIONERY } from './ui/stationery.js';
import { readLetter, h } from './ui/letter.js';
import { api, why } from './ui/api.js';
import { sound } from './ui/sound.js';
import { clamp, tween, ease, wait } from './util.js';

const $ = (s) => document.querySelector(s), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
let world = null, pile = null, gifts = [], lit = false, busy = false, seen = false, flash;
const nameOf = (k) => KEEPSAKES.find((x) => x[0] === k)?.[1].toLowerCase() || 'keepsake', count = (n) => (n === 1 ? '1 gift' : `${n} gifts`);
const toast = (t, ms = 4200) => { const b = $('#toast'); b.textContent = t; b.classList.add('show'); clearTimeout(flash); flash = setTimeout(() => b.classList.remove('show'), ms); };

// Ken's private link carries a key after the #. Keep it on this device and take it out of the address bar.
const m = location.hash.match(/open=([\w-]+)/); if (m) { api.setKey(m[1]); history.replaceState(null, '', location.pathname + location.search); }

async function load() {
  if (api.owner) { try { return (await api.letters()).gifts; } catch (e) { if (e.code !== 'not_owner') throw e; api.setKey(null); toast(why(e), 7000); } }
  return (await api.tree()).gifts;
}
const sealed = () => gifts.filter((g) => !g.opened);
function words() {
  const n = gifts.length, s = sealed().length; root.dataset.owner = api.owner ? '1' : '';
  $('#lead').textContent = api.owner ? (s ? `Your friends left you ${count(s)}. Light the tree to open ${s === 1 ? 'it' : 'them'}.` : 'Light the tree. Your letters are here whenever you want them.') : 'This tree is for Ken. Light it up, then leave her a gift.';
  $('#count').textContent = n ? (api.owner ? (s ? `${count(s)} to open` : 'All opened') : `${count(n)} under the tree`) : 'No gifts yet'; $('#act').textContent = api.owner && s ? 'Open a gift' : api.owner ? 'Read your letters' : 'Leave a gift'; $('#also').hidden = !api.owner; if (!lit) $('#count').parentElement.inert = true;
}

async function boot() {
  words(); const canvas = $('#scene'); let ok = true;
  try { world = new World(canvas, { reduced }); } catch (e) { console.warn(e); ok = false; world = null; root.classList.add('flat'); }
  const data = load().then((g) => { gifts = g; seen = true; }).catch((e) => { toast(why(e), 7000); });
  if (ok) { const bulbs = [...document.querySelectorAll('#wait i')]; await world.build((p) => bulbs.forEach((b, i) => b.classList.toggle('on', i < Math.round(p * bulbs.length)))); pile = new Pile(world); new Stage(world); addEventListener('resize', () => world.resize()); world.start(); controls(canvas); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); toast('The picture stopped. Reload the page to bring it back.', 9000); }); }
  await data; gifts.forEach((g) => pile?.add(g)); words(); root.classList.add('ready'); $('#light').disabled = false; if (!ok) lightUp(); else warmUp();
}

// Get wrapping papers, close-up shaders and picker pictures ready in quiet moments, one small job at a time, so nothing stalls when they're needed.
async function warmUp() {
  const moving = () => busy || (lit && !root.classList.contains('home')), calm = () => new Promise((go) => { const look = () => (moving() ? setTimeout(look, 400) : window.requestIdleCallback ? requestIdleCallback(() => (moving() ? look() : go()), { timeout: 900 }) : setTimeout(go, 90)); setTimeout(look, 50); });
  try {
    for (const [id] of PAPERS) { await calm(); const p = paperMaterial(id, world.tier); await calm(); world.renderer.initTexture(p.map); paperSwatch(id); }
    await calm(); await world.stage.warm(gifts); for (const [id] of KEEPSAKES) { await calm(); keepsakeThumb(world, id); } for (const id of Object.keys(STATIONERY)) { await calm(); stationeryMini(id); }
  } catch (e) { console.warn(e); }
}
const cover = (on) => { if (world) world.paused = on; }; // a letter hides the scene, so stop drawing it

async function lightUp() {
  if (lit) return; lit = true; root.classList.add('lit'); sound.start(); sound.sign(); if (world) { const p = world.lightUp((b) => b === 'star' && sound.star()); setTimeout(() => sound.climb(), reduced ? 0 : 1900); await p; } root.classList.add('home'); $('#count').parentElement.inert = false; setTimeout(() => sound.music(), 1500); setInterval(poll, 20000);
}

async function poll() { // gifts other people leave drop in while you watch
  if (document.hidden || busy) return; try { const fresh = await load(); const ids = new Set(fresh.map((g) => g.id)); for (const g of gifts) if (!ids.has(g.id)) pile?.remove(g.id); let i = 0; for (const g of fresh) if (!gifts.some((q) => q.id === g.id)) { pile?.add(g, { drop: true, delay: i++ * 0.5, onLand: () => sound.land() }); toast(`${g.from} just left a gift`); } else { const o = gifts.find((q) => q.id === g.id); if (!o.opened && g.opened) { pile?.remove(g.id); pile?.add(g); } } gifts = fresh; seen = true; words(); } catch { /* try again next time */ }
}

async function leave() {
  if (busy) return; busy = true; root.classList.add('away'); const g = await compose(world, { reduced }); root.classList.remove('away');
  if (g) { gifts.push(g); words(); await wait2(500); const o = pile?.add(g, { drop: true, delay: 0.5, onLand: () => sound.land() }); if (o && world) { world.focus = o.position.clone().setY(o.userData.y + 0.3); } toast(`Your gift is under the tree. Only Ken can open it.`, 6000); await wait2(3600); if (world) world.focus = null; } busy = false;
}
const wait2 = (ms) => new Promise((r) => setTimeout(r, ms));

async function openGift(id) { // Ken only
  const g = gifts.find((q) => q.id === id); if (!g || busy) return; if (g.opened) return reread(g); busy = true; root.classList.add('away'); let full;
  const S = world?.stage, cap = $('#caption');
  if (S) { S.auto = 0.45; S.still = reduced; S.holder.visible = true; S.setGift(g, { animate: true }); S.spin = -0.5; S.frameTo(0, -0.06, innerWidth > innerHeight ? 1.25 : 1.12); S.show(1); if (pile.items.get(id)) pile.items.get(id).visible = false; world.renderer.shadowMap.needsUpdate = true; cap.textContent = `From ${g.from}`; cap.classList.add('show'); $('#untie').classList.add('show'); $('#untie').focus({ preventScroll: true }); }
  const ask = S ? new Promise((r) => { const b = $('#untie'), c = $('#later'); const end = (v) => { b.onclick = c.onclick = null; b.classList.remove('show'); c.classList.remove('show'); r(v); }; c.classList.add('show'); b.onclick = () => end(true); c.onclick = () => end(false); }) : Promise.resolve(true);
  const go = await ask; if (!go) { S.show(0); cap.classList.remove('show'); pile.items.get(id).visible = true; world.renderer.shadowMap.needsUpdate = true; root.classList.remove('away'); busy = false; return; }
  try { full = (await api.open(id)).gift; } catch (e) { toast(why(e)); S?.show(0); cap.classList.remove('show'); const o = pile?.items.get(id); if (o) o.visible = true; root.classList.remove('away'); busy = false; return; }
  Object.assign(g, full);
  if (S) { S.frameTo(0, -0.34, innerWidth > innerHeight ? 1 : 0.92); sound.untie(); await S.untie(); sound.reveal(); await S.open(full.keepsake); cap.textContent = KEEPSAKES.find((k) => k[0] === full.keepsake)[2]; await wait2(reduced ? 600 : 1900); cap.classList.remove('show'); S.frameTo(0, -1.9, 0.9); await wait2(260); }
  const res = await readLetter(full, { reduced, onCover: cover, closeText: `Hang the ${nameOf(full.keepsake)} on the tree`, onRemove: () => removeGift(id) }); S?.show(0); pile?.items.get(id) && pile.remove(id);
  if (res === 'removed') { words(); } else { await wait2(350); const o = pile?.hang(full); if (o) { sound.star(); world.focus = o.position.clone(); const y = o.position.y, k = o.scale.x; tween(reduced ? 0.01 : 1.1, (v) => { o.scale.setScalar(k * v); o.position.y = y + 0.5 * (1 - v); }, { e: ease.back }); await wait(reduced ? 0.3 : 2.4); world.focus = null; } words(); const s = sealed().length; toast(s ? `${count(s)} left to open` : 'That was the last one. Merry Christmas, Ken.', 5000); }
  root.classList.remove('away'); busy = false;
}
async function removeGift(id) { try { await api.remove(id); gifts = gifts.filter((g) => g.id !== id); pile?.remove(id); words(); toast('Gift removed'); return true; } catch (e) { toast(why(e)); return false; } }
async function reread(g) { if (busy) return; busy = true; root.classList.add('away'); await readLetter(g, { reduced, quick: true, onCover: cover, onRemove: () => removeGift(g.id) }); root.classList.remove('away'); busy = false; }

function list() { // every gift as plain text too: easier to reach by keyboard or screen reader
  const box = $('#list'), ul = $('#list ul'); $('#list h2').textContent = api.owner ? 'Your gifts' : 'Under the tree'; ul.replaceChildren(...(gifts.length ? gifts.slice().sort((a, b) => a.opened - b.opened || a.seq - b.seq).map((g) => { const name = h('b', {}, g.from), note = h('span', {}, g.opened ? (api.owner ? (g.message || '').split('\n')[0] : `Opened, and the ${nameOf(g.keepsake)} is on the tree`) : api.owner ? 'Still wrapped' : 'Wrapped, for Ken only'); return h('li', {}, api.owner ? h('button', { type: 'button', onclick: () => { box.close(); g.opened ? reread(g) : openGift(g.id); } }, name, note) : h('div', {}, name, note)); }) : [h('li', {}, h('div', {}, h('span', {}, 'Nothing here yet. Be the first to leave Ken a gift.')))])); box.showModal();
}

function controls(cv) {
  const pts = new Map(); let moved = 0, pinch = 0, hover = null; const g = world.goal, tag = $('#tag');
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; tag.classList.remove('show'); });
  cv.addEventListener('pointermove', (e) => { const p = pts.get(e.pointerId); if (!lit) return; if (!p) { if (e.pointerType === 'mouse' && !busy) { if (!hover) requestAnimationFrame(() => { cv.style.cursor = pile.pick(...hover) ? 'pointer' : ''; hover = null; }); hover = [e.clientX, e.clientY]; } return; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy); p[0] = e.clientX; p[1] = e.clientY; if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) g.zoom = clamp((g.zoom * d) / pinch, 0.85, 2.4); pinch = d; return; } g.az -= (dx / innerWidth) * (innerWidth > innerHeight ? 3.4 : 2.6); g.el = clamp(g.el + (dy / innerHeight) * 1.3, 0.025, 0.52); });
  const up = (e) => { const had = pts.delete(e.pointerId); pinch = 0; if (!had || moved > 9 || !lit || busy || e.type === 'pointercancel') return; const hit = pile.pick(e.clientX, e.clientY); if (!hit) return; const id = hit.hungId || hit.gift.id, q = gifts.find((x) => x.id === id); if (!q) return; if (api.owner) return openGift(id); tag.replaceChildren(h('b', {}, `From ${q.from}`), h('span', {}, q.opened ? `Ken has opened it. This ${nameOf(q.keepsake)} was inside.` : 'Only Ken can open it')); tag.style.left = `${clamp(e.clientX, 120, innerWidth - 120)}px`; tag.style.top = `${Math.max(90, e.clientY - 18)}px`; tag.classList.add('show'); sound.tick(); clearTimeout(tag.t); tag.t = setTimeout(() => tag.classList.remove('show'), 3400); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('wheel', (e) => { if (!lit) return; e.preventDefault(); g.zoom = clamp(g.zoom * Math.exp(-e.deltaY * 0.0011), 0.85, 2.4); }, { passive: false });
  addEventListener('keydown', (e) => { if (!lit || busy || /INPUT|TEXTAREA/.test(document.activeElement?.tagName) || $('#list').open) return; if (e.key === 'ArrowLeft') g.az -= 0.25; if (e.key === 'ArrowRight') g.az += 0.25; if (e.key === 'ArrowUp') g.el = clamp(g.el + 0.06, 0.025, 0.52); if (e.key === 'ArrowDown') g.el = clamp(g.el - 0.06, 0.025, 0.52); });
}

$('#light').addEventListener('click', lightUp);
$('#act').addEventListener('click', () => { if (!api.owner) return leave(); const s = sealed()[0]; s ? openGift(s.id) : list(); });
$('#also').addEventListener('click', leave); $('#count').addEventListener('click', list); $('#list .x').addEventListener('click', () => $('#list').close()); $('#list').addEventListener('click', (e) => { if (e.target.id === 'list') e.target.close(); });
const sb = $('#sound'), paint = () => { sb.setAttribute('aria-pressed', sound.on); sb.setAttribute('aria-label', sound.on ? 'Turn sound off' : 'Turn sound on'); }; paint(); sb.addEventListener('click', () => { sound.toggle(); paint(); });
$('#share').addEventListener('click', async () => { const url = location.origin + location.pathname, data = { title: 'Ken’s tree', text: 'Leave a gift under Ken’s tree', url }; if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share(data); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(url); toast('Link copied. Anyone with it can leave Ken a gift.'); } catch { toast(url, 8000); } });
if (import.meta.env.PUBLIC_KEN_PROBE) window.__ken = { readLetter, compose, get world() { return world; }, get pile() { return pile; }, get gifts() { return gifts; }, openGift, lightUp, seen: () => seen };
boot();

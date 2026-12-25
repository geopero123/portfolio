import { PAPERS, RIBBONS, paperCanvas } from '../scene/papers.js';
import { BOXES, KEEPSAKES, keepsakeThumbs } from '../scene/gifts.js';
import { STATIONERY, PENS, drawPaper } from './stationery.js';
import { h, sheet, penFont } from './letter.js';
import { api, why } from './api.js';
import { sound } from './sound.js';

const ICON = { cube: '<path d="M4 9h16v11H4zM3 6h18v3H3zM12 6v14M12 6c-1-4-6-4-5-1 .4 1 3 1 5 1Zm0 0c1-4 6-4 5-1-.4 1-3 1-5 1Z"/>', tall: '<path d="M7 8h10v13H7zM6 5h12v3H6zM12 5v16M12 5c-1-3.400-5-3.400-4.200-.8.400.8 2.600.8 4.200.8Zm0 0c1-3.400 5-3.400 4.200-.8-.4.8-2.600.8-4.200.8Z"/>', flat: '<path d="M2 13h20v6H2zM1.500 10h21v3h-21zM12 10v9M12 10c-1-3.600-6-3.600-5-.9.4.9 3 .9 5 .9Zm0 0c1-3.600 6-3.600 5-.9-.4.900-3 .900-5 .900Z"/>', round: '<path d="M4 9v9c0 1.500 3.600 2.700 8 2.700s8-1.200 8-2.700V9M3 7c0-1.500 4-2.700 9-2.700S21 5.500 21 7v2c0 1.500-4 2.700-9 2.700S3 10.500 3 9ZM3 7c0 1.500 4 2.700 9 2.700S21 8.500 21 7M12 9.700v11"/>' };
const pick = (a) => a[Math.floor(Math.random() * a.length)][0];
let thumbs;

export function compose(world, { reduced }) {
  return new Promise((done) => {
    let saved = {}; try { saved = JSON.parse(sessionStorage.getItem('ken-draft') || '{}'); } catch { /* fine */ }
    const g = { box: pick(BOXES), paper: pick(PAPERS), ribbon: pick(RIBBONS), keepsake: pick(KEEPSAKES), stationery: 'cloth', pen: 'script', message: '', from: '', ...saved }, stage = world?.stage; let step = 0, busy = false, before = document.activeElement;
    const save = () => { try { sessionStorage.setItem('ken-draft', JSON.stringify(g)); } catch { /* fine */ } };
    const group = (label, items, get, set, cls = '') => { const name = 'r' + Math.random().toString(36).slice(2, 7), fs = h('fieldset', { class: `pick ${cls}` }, h('legend', {}, label)), row = h('div', { class: 'row' }); for (const [id, text, look] of items) { const inp = h('input', { type: 'radio', name, value: id, checked: get() === id, onchange: () => { set(id); sound.tick(); save(); } }); row.append(h('label', { title: text }, inp, look || '', h('span', { class: 'name' }, text))); } fs.append(row); return fs; };

    const wrap = h('div', { class: 'step' }, group('Paper', PAPERS.map(([id, n]) => { const c = paperCanvas(id, 160); c.className = 'swatch'; return [id, n, c]; }), () => g.paper, (v) => { g.paper = v; regift(); }, 'papers'), h('div', { class: 'two' }, group('Box', BOXES.map(([id, n]) => [id, n, h('span', { class: 'icon', html: `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>` })]), () => g.box, (v) => { g.box = v; regift(true); }, 'boxes'), group('Ribbon', RIBBONS.map(([id, c, n]) => [id, n, h('i', { class: 'dot', style: { background: c } })]), () => g.ribbon, (v) => { g.ribbon = v; regift(); }, 'dots')));
    const keepRow = () => group('Something to keep', KEEPSAKES.map(([id, n]) => [id, n, thumbs ? h('img', { src: thumbs[id], alt: '', class: 'thumb' }) : null]), () => g.keepsake, (v) => { g.keepsake = v; stage?.peek(v); say(); }, 'keeps'), blurb = h('p', { class: 'blurb' }), say = () => { blurb.textContent = `${KEEPSAKES.find((k) => k[0] === g.keepsake)[2]}. Ken finds out when she opens it, then it hangs on the tree.`; };
    const inside = h('div', { class: 'step' });

    const left = h('span', { class: 'left' }), ta = h('textarea', { class: 'text', rows: 4, maxlength: 800, placeholder: 'Write to her here…', 'aria-label': 'Your letter to Ken', oninput: () => { g.message = ta.value; grow(); save(); } }), who = h('input', { class: 'sign', maxlength: 40, placeholder: 'your name', autocomplete: 'given-name', 'aria-label': 'Your name', oninput: () => { g.from = who.value; save(); } }); ta.value = g.message; who.value = g.from;
    const paper = sheet(g, h('p', { class: 'greet' }, 'Dear Ken,'), ta, who), grow = () => { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight + 4}px`; const n = 800 - ta.value.length; left.textContent = n < 120 ? `${n} left` : ''; };
    const mini = (id) => { const c = h('canvas', { class: 'mini' }); drawPaper(c, 210, 264, id, 0.8); return c; };
    const write = h('div', { class: 'step' }, h('div', { class: 'two even' }, group('Paper', Object.entries(STATIONERY).map(([id, t]) => [id, t.name, mini(id)]), () => g.stationery, (v) => { g.stationery = v; paper.set({ stationery: v }); }, 'minis'), group('Pen', Object.entries(PENS).map(([id, p]) => [id, p[0], h('b', { class: 'pen', style: { 'font-family': penFont(id) } }, 'Ken')]), () => g.pen, (v) => { g.pen = v; paper.set({ pen: v }); requestAnimationFrame(grow); }, 'pens')));

    const steps = [wrap, inside, write], names = ['Wrap it', 'Put something in', 'Write the letter'], tabs = names.map((n, i) => h('button', { type: 'button', role: 'tab', onclick: () => go(i) }, n)), err = h('p', { class: 'err', role: 'alert' }), next = h('button', { class: 'btn main', type: 'button', onclick: () => (step < 2 ? go(step + 1) : send()) }), hp = h('input', { name: 'website', tabindex: -1, autocomplete: 'off', class: 'hp', 'aria-hidden': 'true' }), slot = h('div', { class: 'slot' });
    const view = h('div', { class: 'view' }), panel = h('div', { class: 'panel' }, h('div', { class: 'tabs', role: 'tablist' }, tabs), slot, err, h('div', { class: 'foot' }, left, next), hp), el = h('div', { class: 'compose', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Leave Ken a gift' }, view, panel, h('button', { class: 'x', type: 'button', 'aria-label': 'Close', onclick: () => close(null) }, '×'));

    const place = () => { if (!stage) return; const wide = innerWidth > innerHeight && innerWidth > 760, ph = panel.offsetHeight / innerHeight, up = step === 1; stage.still = reduced; if (wide) stage.frameTo(-Math.min(440, innerWidth * 0.4) / innerWidth, up ? -0.28 : 0.02, up ? 0.92 : 1.22); else stage.frameTo(0, ph + (up ? -0.22 : 0.02) * (1 - ph), (up ? 0.80 : 1.06) * Math.min(1, (1 - ph) * 1.7)); };
    const regift = (pop) => { if (!stage) return; const s = stage.spin; stage.setGift(g, { animate: pop && !reduced }); stage.spin = s; if (step === 1) stage.peek(g.keepsake); };
    const go = (i) => {
      const was = step; step = i; err.textContent = ''; tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i)); slot.replaceChildren(steps[i]); el.dataset.step = i; next.textContent = ['Next: put something in', 'Next: write the letter', 'Put it under the tree'][i];
      if (i === 1) { if (!thumbs && world) { try { thumbs = keepsakeThumbs(world); } catch (e) { console.warn(e); } } inside.replaceChildren(keepRow(), blurb); say(); stage?.peek(g.keepsake); } else if (was === 1) stage?.peek(null);
      if (i === 2) { view.replaceChildren(h('div', { class: 'desk' }, paper)); stage && (stage.holder.visible = false); requestAnimationFrame(() => { paper.draw(); grow(); if (matchMedia('(pointer: fine)').matches) ta.focus({ preventScroll: true }); }); } else { view.replaceChildren(); stage && (stage.holder.visible = true); } requestAnimationFrame(place); sound.tick();
    };
    const send = async () => {
      if (busy) return; g.message = ta.value.trim(); g.from = who.value.trim(); if (!g.message) { err.textContent = why({ code: 'no_message' }); ta.focus(); return; } if (!g.from) { err.textContent = why({ code: 'no_name' }); who.focus(); return; }
      busy = true; next.disabled = true; next.textContent = 'Tying the bow…'; err.textContent = '';
      try { const r = await api.leave({ ...g, website: hp.value }); try { sessionStorage.setItem('ken-draft', JSON.stringify({ from: g.from, pen: g.pen, stationery: g.stationery })); } catch { /* fine */ } if (r.gift) close(r.gift); else close(null); } catch (e) { err.textContent = why(e); busy = false; next.disabled = false; next.textContent = 'Put it under the tree'; }
    };
    const key = (e) => { if (e.key === 'Escape') close(null); if (e.key === 'Tab') { const f = [...el.querySelectorAll('button,input:not(.hp),textarea')].filter((n) => n.offsetParent && !n.disabled); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { f.at(-1).focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { f[0].focus(); e.preventDefault(); } } };
    const close = (gift) => { document.removeEventListener('keydown', key); removeEventListener('resize', place); paper.free(); el.classList.add('leave'); if (stage) { stage.show(0); setTimeout(() => (stage.holder.visible = true), 520); } setTimeout(() => { el.remove(); before?.focus?.({ preventScroll: true }); }, 350); done(gift); };
    let drag = null; view.addEventListener('pointerdown', (e) => { if (step < 2) { drag = e.clientX; view.setPointerCapture(e.pointerId); } }); view.addEventListener('pointermove', (e) => { if (drag != null) { stage?.drag(e.clientX - drag); drag = e.clientX; } }); view.addEventListener('pointerup', () => (drag = null));
    document.addEventListener('keydown', key); addEventListener('resize', place); document.body.append(el); if (stage) { stage.auto = reduced ? 0 : 0.35; stage.holder.visible = true; regift(true); stage.spin = 0.6; stage.show(1); } go(0); tabs[0].focus({ preventScroll: true });
  });
}

import { STATIONERY, PENS, drawPaper, stampURL, waxSVG } from './stationery.js';
import { paperCanvas } from '../scene/papers.js';
import { sound } from './sound.js';

export const h = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (v == null || v === false) continue; if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style' && typeof v === 'object') for (const [a, b] of Object.entries(v)) e.style.setProperty(a, b); else e.setAttribute(k, v === true ? '' : v); } e.append(...kids.flat().filter((x) => x != null && x !== false)); return e; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const penFont = (pen) => `${(PENS[pen] || PENS.script)[1]}, "Noto Serif Georgian", serif`;

// A sheet of letter paper. The drawing follows the size of whatever is written on it.
export function sheet({ stationery, pen }, ...kids) {
  const cv = h('canvas', { 'aria-hidden': 'true' }), body = h('div', { class: 'sheet-body' }, ...kids), el = h('div', { class: 'sheet' }, cv, body); let W = 0, H = 0, st = stationery, raf = 0;
  const draw = () => { raf = 0; const w = el.offsetWidth, k = el.offsetHeight; if (!w || (w === W && k === H)) return; W = w; H = k; drawPaper(cv, w, k, st); };
  const ro = new ResizeObserver(() => { raf ||= requestAnimationFrame(draw); }); ro.observe(el);
  el.set = (o) => { if (o.stationery) { st = o.stationery; W = 0; draw(); } if (o.pen) pen = o.pen; const t = STATIONERY[st] || STATIONERY.cloth, p = PENS[pen] || PENS.script; el.dataset.paper = st; el.style.setProperty('--ink', t.ink); el.style.setProperty('--pen', penFont(pen)); el.style.setProperty('--k', p[2]); el.style.setProperty('--lead', p[3]); };
  el.set({ stationery, pen }); el.draw = draw; el.image = () => { draw(); return cv.toDataURL(); }; el.free = () => ro.disconnect(); return el;
}

const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
function inkInto(node, text) { // one span per character, words kept whole so lines break naturally
  const spans = []; text.split('\n').forEach((line, i) => { if (i) node.append(h('br')); line.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) { node.append(w); return; } const word = h('span', { class: 'w' }); for (const ch of seg ? [...seg.segment(w)].map((s) => s.segment) : [...w]) { const s = h('span', { class: 'i' }, ch); spans.push(s); word.append(s); } node.append(word); }); }); return spans;
}

function envelope(g, initial) {
  const t = STATIONERY[g.stationery] || STATIONERY.cloth, liner = paperCanvas(t.liner, 384).toDataURL('image/jpeg', 0.9), seal = () => h('span', { html: waxSVG(t.wax, initial, 'wax' + Math.random().toString(36).slice(2, 7)) });
  const flap = h('div', { class: 'flap' }, h('i', { class: 'flap-out' }), h('i', { class: 'flap-in' })), L = seal(), R = seal(); L.className = 'half l'; R.className = 'half r'; const wax = h('button', { class: 'wax', type: 'button', 'aria-label': 'Break the seal and open the letter' }, L, R), peek = h('div', { class: 'peek' });
  const back = h('div', { class: 'side back' }, h('i', { class: 'lining' }), peek, h('i', { class: 'pocket' }), flap, wax), date = new Date(g.at || Date.now()), dd = String(date.getDate()).padStart(2, '0'), mon = date.toLocaleString('en', { month: 'short' }).toUpperCase();
  const mark = `<svg viewBox="0 0 150 74" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="37" cy="37" r="33"/><circle cx="37" cy="37" r="22"/>${[0, 1, 2, 3].map((i) => `<path d="M74 ${22 + i * 10}q9-6 18 0t18 0 18 0 18 0"/>`).join('')}</g><g fill="currentColor" font-family="Figtree Variable, sans-serif" text-anchor="middle"><text x="37" y="36" font-size="12" font-weight="700">${dd} ${mon}</text><text x="37" y="48" font-size="9.5" font-weight="600">${date.getFullYear()}</text></g><path id="pm" d="M10.500 37a26.500 26.500 0 0 1 53 0" fill="none"/><text font-size="7" font-weight="700" fill="currentColor" font-family="Figtree Variable, sans-serif"><textPath href="#pm" startOffset="50%" text-anchor="middle">under the tree</textPath></text></svg>`;
  const front = h('div', { class: 'side front' }, h('div', { class: 'addr', style: { 'font-family': penFont(g.pen) } }, h('b', {}, 'Ken'), h('span', {}, 'Under the big tree'), h('span', {}, 'In the snow')), h('img', { class: 'stamp', src: stampURL(g.stationery), alt: '' }), h('div', { class: 'mark', html: mark }), h('div', { class: 'ret', style: { 'font-family': penFont(g.pen) } }, `from ${g.from}`));
  const el = h('div', { class: 'env', style: { '--env': t.env, '--env-d': t.envDark, '--addr': t.addr, '--liner': `url(${liner})` } }, front, back); return { el, wax, flap, peek };
}

// Plays the whole thing. `quick` skips the envelope when a letter is read again.
export function readLetter(g, { reduced, quick, closeText = 'Fold it away', onRemove, onCover } = {}) {
  return new Promise((done) => {
    const greet = h('p', { class: 'greet' }), text = h('p', { class: 'text' }), sign = h('p', { class: 'sign' }), spans = [...inkInto(greet, 'Dear Ken,'), null, ...inkInto(text, g.message), null, ...inkInto(sign, g.from)], paper = sheet(g, greet, text, sign), scroll = h('div', { class: 'post-scroll' }, h('div', { class: 'desk' }, paper));
    const bar = h('div', { class: 'post-bar' }), hint = h('p', { class: 'post-hint', role: 'status' }), el = h('div', { class: 'post', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Letter from ${g.from}` }, scroll, hint, bar), before = document.activeElement; let over = false;
    const finish = (r) => { if (over) return; over = true; onCover?.(false); document.removeEventListener('keydown', esc); el.classList.add('leave'); paper.free(); setTimeout(() => { el.remove(); before?.focus?.({ preventScroll: true }); done(r); }, reduced ? 0 : 420); }, esc = (e) => { if (e.key === 'Escape') finish(); };
    document.addEventListener('keydown', esc); document.body.append(el);
    const ink = async (fast) => {
      el.classList.add('open'); setTimeout(() => over || onCover?.(true), 500); const list = spans.filter(Boolean), per = reduced || fast ? 0 : Math.min(42, 5200 / list.length); let t = fast ? 0 : 260; for (const s of spans) { if (!s) { t += per * 7; continue; } s.style.transitionDelay = `${t}ms`; t += per * (/[.,!?;:—]/.test(s.textContent) ? 5 : 1); }
      requestAnimationFrame(() => requestAnimationFrame(() => paper.classList.add('inked'))); const skip = () => { for (const s of list) s.style.transitionDelay = '0ms'; }; paper.addEventListener('click', skip, { once: true });
      const close = h('button', { class: 'btn main', type: 'button', onclick: () => finish() }, closeText); bar.append(close); if (onRemove) { const rm = h('button', { class: 'btn quiet', type: 'button', onclick: async () => { if (!rm.dataset.sure) { rm.dataset.sure = 1; rm.textContent = 'Remove it for good?'; setTimeout(() => { delete rm.dataset.sure; rm.textContent = 'Remove'; }, 3500); return; } rm.disabled = true; if (await onRemove()) finish('removed'); else rm.disabled = false; } }, 'Remove'); bar.append(rm); }
      close.focus({ preventScroll: true });
    };
    (async () => {
      await document.fonts?.load?.(`20px ${(PENS[g.pen] || PENS.script)[1]}`).catch(() => {}); if (quick || reduced) { paper.draw(); ink(quick); return; }
      paper.style.visibility = 'hidden'; const E = envelope(g, [...g.from][0]?.toUpperCase() || 'K'); const stage = h('div', { class: 'env-stage' }, E.el); el.append(stage); await sleep(40); E.el.classList.add('in'); sound.paper(); await sleep(1900); if (over) return; E.el.classList.add('flip'); sound.paper(); await sleep(850); if (over) return; hint.textContent = 'Break the seal'; hint.classList.add('show'); E.wax.focus({ preventScroll: true });
      await new Promise((r) => { stage.addEventListener('click', r, { once: true }); }); if (over) return; hint.classList.remove('show'); sound.crack(); E.wax.classList.add('broken'); await sleep(330); E.el.classList.add('lift'); sound.paper(); await sleep(620); E.el.classList.add('out'); sound.paper(); await sleep(620);
      // the folded sheet: three panels hinged along the creases
      const img = `url(${paper.image()})`, H = paper.offsetHeight, W = paper.offsetWidth, part = (i) => { const p = h('div', { class: `leaf leaf-${i}` }, h('i', { class: 'f' }), h('i', { class: 'b' })); p.style.setProperty('--img', img); p.style.setProperty('--h', `${H}px`); p.style.setProperty('--y', `${(-H * i) / 3}px`); return p; }; const fold = h('div', { class: 'fold', style: { width: `${W}px`, height: `${H}px`, margin: `${-H / 2}px 0 0 ${-W / 2}px` } }, part(0), part(1), part(2)); paper.parentElement.append(fold); fold.getBoundingClientRect(); fold.classList.add('show'); E.el.classList.add('gone'); await sleep(520); if (over) return; sound.paper(); fold.classList.add('mid'); await sleep(480); sound.paper(); fold.classList.add('flat'); await sleep(720); if (over) return; paper.style.visibility = ''; fold.remove(); stage.remove(); ink(false);
    })();
  });
}

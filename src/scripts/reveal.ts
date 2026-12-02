/**
 * How content below the first screen arrives. Each kind of thing has its own entrance:
 *
 *   load    a browser frame types its address, runs a progress bar and paints the page
 *   print   the PDF sheet feeds out from under the frame above it
 *   chain   the steps of a pipeline run one after another
 *   unfold  a panel opens from its middle
 *   deal    cards tip up into place
 *   wipe    rows are drawn across from the left, rule first
 *   mask    headings rise out of their own baseline
 *   rise    everything else fades up
 *
 * The hidden state is applied here, by script, and only to things that are not on screen yet.
 * So without JavaScript, with reduced motion, or if this file fails to load, nothing is hidden.
 * The styles are under "Entrances" in src/styles/global.css.
 */
const kinds: [string, string][] = [
  ['load', '.feature .browser'],
  ['print', '.pdf-paper'],
  ['chain', '.flow'],
  ['unfold', '.demo, .practices'],
  ['deal', '.card'],
  ['wipe', '.xp-row, .xp-aside, .stack-layer, .steps > li, .rows > *, .contact-list > li'],
  ['mask', '.work-head > h2, .section-head > h2, .more-head > h3, .feature-title, .about-copy > h2, .contact-grid h2, .study h2, .block > h2, .cta > h2'],
  // These are lit word by word instead (see initLit), so they are not hidden at all.
  ['none', '.feature-does, .about-copy > p'],
  ['rise', '.work-head > *, .section-head > *, .more-head > *, .feature-grid > header > *, .pdf-demo > *, .feature-proof > *, .work-bottom, .stack-rail, .about-copy > *, .contact-intro, .contact-email, .kinds > *, .study > *, .block > *, .cta > *, .project-next'],
];

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

let observer: IntersectionObserver | undefined;

export function initReveal() {
  observer?.disconnect();
  if (!('IntersectionObserver' in window) || still()) return;
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer!.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });

  const fold = window.innerHeight * .95;
  const claimed = new Set<Element>();
  for (const [kind, selector] of kinds) {
    for (const element of document.querySelectorAll<HTMLElement>(selector)) {
      if (claimed.has(element)) continue;
      claimed.add(element);
      if (kind === 'none' || element.classList.contains('is-revealed')) continue;
      if (!element.classList.contains('will-reveal')) {
        if (element.getBoundingClientRect().top < fold) continue;
        // Siblings arrive one after another, and so do the parts inside a chain or a row of tags.
        const order = element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
        element.style.setProperty('--i', String(Math.min(order, 6)));
        element.querySelectorAll<HTMLElement>(kind === 'chain' ? 'li' : '.tags > li').forEach((part, index) => part.style.setProperty('--n', String(index)));
        element.dataset.reveal = kind;
        element.classList.add('will-reveal');
      }
      observer.observe(element);
    }
  }
}

/* ── Paragraphs that light up word by word as they are read ── */
interface Lit { paragraph: HTMLElement; words: HTMLElement[]; lit: number }
let paragraphs: Lit[] = [];
let queued = false;

function splitWords(paragraph: HTMLElement) {
  const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const text of texts) {
    const pieces = document.createDocumentFragment();
    for (const piece of (text.textContent ?? '').split(/(\s+)/)) {
      if (!piece) continue;
      if (!piece.trim()) { pieces.append(piece); continue; }
      const word = document.createElement('span');
      word.className = 'lw';
      word.textContent = piece;
      pieces.append(word);
    }
    text.replaceWith(pieces);
  }
}

function updateLit() {
  queued = false;
  const height = window.innerHeight;
  const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 2;
  for (const item of paragraphs) {
    const box = item.paragraph.getBoundingClientRect();
    const read = atEnd ? 1 : Math.min(1, Math.max(0, (height * .86 - box.top) / (box.height + height * .3)));
    const count = Math.max(item.lit, Math.ceil(read * item.words.length));
    for (let index = item.lit; index < count; index++) item.words[index].classList.add('on');
    item.lit = count;
  }
}
const queueLit = () => {
  if (queued || !paragraphs.length) return;
  queued = true;
  requestAnimationFrame(updateLit);
};

export function initLit() {
  paragraphs = [];
  if (still()) return;
  const fold = window.innerHeight * .95;
  for (const paragraph of document.querySelectorAll<HTMLElement>('.feature-does, .about-copy > p')) {
    if (!paragraph.dataset.lit) {
      if (paragraph.getBoundingClientRect().top < fold) continue;
      paragraph.dataset.lit = '1';
      splitWords(paragraph);
    }
    const words = [...paragraph.querySelectorAll<HTMLElement>('.lw')];
    paragraphs.push({ paragraph, words, lit: words.filter(word => word.classList.contains('on')).length });
  }
  if (!window.__litBound) {
    window.__litBound = true;
    window.addEventListener('scroll', queueLit, { passive: true });
    window.addEventListener('resize', queueLit);
  }
  updateLit();
}

/** Project screenshots lean a little toward the pointer. */
export function initTilt() {
  if (!mouse() || still()) return;
  for (const frame of document.querySelectorAll<HTMLElement>('.feature .browser, .card-wide .card-shot')) {
    if (frame.dataset.tilt) continue;
    frame.dataset.tilt = '1';
    frame.addEventListener('pointermove', event => {
      const box = frame.getBoundingClientRect();
      frame.style.setProperty('--ty', `${(((event.clientX - box.left) / box.width - .5) * 7).toFixed(2)}deg`);
      frame.style.setProperty('--tx', `${(((event.clientY - box.top) / box.height - .5) * -6).toFixed(2)}deg`);
    });
    frame.addEventListener('pointerleave', () => {
      frame.style.removeProperty('--tx');
      frame.style.removeProperty('--ty');
    });
  }
}

/** The main buttons are drawn a little toward the pointer, as if magnetic. */
export function initMagnet() {
  if (!mouse() || still()) return;
  for (const button of document.querySelectorAll<HTMLElement>('.button-primary')) {
    if (button.dataset.magnet) continue;
    button.dataset.magnet = '1';
    let shiftX = 0, shiftY = 0;
    button.addEventListener('pointermove', event => {
      const box = button.getBoundingClientRect();
      shiftX = (event.clientX - (box.left - shiftX) - box.width / 2) * .22;
      shiftY = (event.clientY - (box.top - shiftY) - box.height / 2) * .3;
      button.style.translate = `${shiftX.toFixed(1)}px ${shiftY.toFixed(1)}px`;
    });
    button.addEventListener('pointerleave', () => {
      shiftX = shiftY = 0;
      button.style.translate = '';
    });
  }
}

declare global {
  interface Window { __litBound?: boolean }
}

/**
 * Content below the first screen fades up as it scrolls into view, a few items at a time.
 *
 * The hidden state is applied here, by script, and only to things that are not on screen yet.
 * So without JavaScript, with reduced motion, or if this file fails to load, nothing is hidden.
 */
const targets = [
  '.work-head > *', '.section-head > *', '.more-head > *',
  '.feature-grid > header > *', '.feature-grid > :last-child', '.feature-proof > *',
  '.card', '.work-bottom', '.xp-row', '.xp-aside > *', '.stack-rail', '.stack-layer',
  '.about-copy > *', '.practices', '.contact-grid > *',
  '.kinds > *', '.steps > li', '.rows > *', '.study > *', '.block > *', '.cta > *', '.project-next',
].join(', ');

let observer: IntersectionObserver | undefined;

export function initReveal() {
  observer?.disconnect();
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer!.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });

  const fold = window.innerHeight * .95;
  for (const element of document.querySelectorAll<HTMLElement>(targets)) {
    if (element.classList.contains('is-revealed')) continue;
    if (!element.classList.contains('will-reveal')) {
      if (element.getBoundingClientRect().top < fold) continue;
      // Siblings arrive one after another.
      const order = element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
      element.style.setProperty('--i', String(Math.min(order, 6)));
      element.classList.add('will-reveal');
    }
    observer.observe(element);
  }
}

/** Project screenshots lean a little toward the pointer. */
export function initTilt() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

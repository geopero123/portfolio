/**
 * A soft light that follows the pointer across cards and demo panels. One listener for the whole
 * site: it only records where the pointer is, and CSS draws the light.
 */
export function initSpotlight() {
  const flag = window as unknown as { spotlightReady?: boolean };
  if (flag.spotlightReady || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  flag.spotlightReady = true;
  document.addEventListener('pointermove', event => {
    const surface = (event.target as Element | null)?.closest?.<HTMLElement>('[data-spot], .card, .demo, .practices');
    if (!surface) return;
    const box = surface.getBoundingClientRect();
    surface.style.setProperty('--mx', `${Math.round(event.clientX - box.left)}px`);
    surface.style.setProperty('--my', `${Math.round(event.clientY - box.top)}px`);
  }, { passive: true });
}

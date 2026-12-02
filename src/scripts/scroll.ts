/**
 * Smooth scrolling with Lenis. Only the mouse wheel is eased: the scrollbar, the keyboard and
 * touch all stay native, and so do scrollable boxes inside the page (the Markdown editor, the
 * table on a narrow screen). Off with reduced motion and on touch devices.
 *
 * Lenis moves the window's real scroll position, so everything that watches it keeps working:
 * the entrances, the ribbon, sticky headers and the CSS scroll-driven animations.
 */
import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  if (lenis) { lenis.resize(); return; }
  if (reduced.matches || !fine.matches) return;

  lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false, autoRaf: true, anchors: false, allowNestedScroll: true });

  // In-page links glide to their target instead of jumping. Lenis reads scroll-padding-top
  // itself, so the target stops just under the header, where a native jump would put it.
  document.addEventListener('click', event => {
    if (!lenis || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.target === '_blank') return;
    const url = new URL(link.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    lenis.scrollTo(target, { duration: 1.1 });
    // Keyboard and screen-reader users land on the target, as they would after a native jump.
    if (!target.matches('a, button, input, select, textarea, [tabindex]')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }, true);

  // The router swaps the page; its height changes, so Lenis must measure again.
  document.addEventListener('astro:after-swap', () => lenis?.resize());
  reduced.addEventListener('change', () => {
    if (!reduced.matches || !lenis) return;
    lenis.destroy();
    lenis = null;
  });
}

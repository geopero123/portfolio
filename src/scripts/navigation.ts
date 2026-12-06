/**
 * Header behaviour: the mobile menu and the current-section marker.
 * The header persists across page transitions, so this binds once and re-syncs on each page load.
 */
export function initNavigation() {
  const found = document.querySelector<HTMLElement>('[data-header]');
  if (!found || found.dataset.ready) return;
  const header: HTMLElement = found;
  header.dataset.ready = '1';

  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = header.querySelector<HTMLElement>('#mobile-menu');
  const navLinks = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const outside = () => document.querySelectorAll<HTMLElement>('main, .checks, .site-footer');
  let menuOpen = false;

  function setMenu(open: boolean, returnFocus = false) {
    if (!menu || !toggle || open === menuOpen) return;
    menuOpen = open;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    document.body.classList.toggle('menu-open', open);
    outside().forEach(el => el.toggleAttribute('inert', open));
    if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
    else if (returnFocus) toggle.focus();
  }
  toggle?.addEventListener('click', () => setMenu(!menuOpen, true));
  menu?.addEventListener('click', event => { if ((event.target as Element).closest('a')) setMenu(false); });
  header.addEventListener('keydown', event => {
    if (!menuOpen) return;
    if (event.key === 'Escape') { setMenu(false, true); return; }
    if (event.key !== 'Tab') return;
    // Keep focus inside the header while the menu covers the page.
    const focusable = [...header.querySelectorAll<HTMLElement>('a, button')].filter(el => el.getClientRects().length > 0);
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  });
  matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));
  document.addEventListener('astro:before-swap', () => setMenu(false));

  function setCurrent(id: string | undefined, kind: 'location' | 'page') {
    navLinks.forEach(link => {
      if (link.dataset.nav === id) link.setAttribute('aria-current', kind);
      else link.removeAttribute('aria-current');
    });
  }

  let frame = 0;
  function update() {
    frame = 0;
    header.classList.toggle('is-scrolled', scrollY > 8);
    const path = location.pathname.replace(/\/$/, '') || '/';
    if (path !== '/') {
      setCurrent(path.startsWith('/about') ? 'about' : path.startsWith('/extensions') ? 'extensions' : path.startsWith('/projects') ? 'projects' : undefined, 'page');
      return;
    }
    // On the home page, mark the section that has reached the upper third of the window.
    const line = Math.min(innerHeight * .36, 260);
    let current: string | undefined;
    for (const id of ['projects', 'experience', 'contact']) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= line) current = id === 'experience' ? undefined : id;
    }
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 12) current = 'contact';
    setCurrent(current, 'location');
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('astro:page-load', update);
  update();
}

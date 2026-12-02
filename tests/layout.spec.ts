import { expect, test } from '@playwright/test';
import { desktop, everyPage, loadWholePage, phone, widths } from './site';

for (const width of widths) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    // Every page is visited and its entrances are waited for, which takes a while on a slow machine.
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: width < 600 ? 800 : 900 });
    for (const route of everyPage) {
      await page.goto(route);
      await loadWholePage(page);
      const overflow = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        // Anything wider than the window that is not inside a deliberately scrollable region.
        const escaped = [...document.querySelectorAll<HTMLElement>('body *')].filter(element => {
          if (element.closest('.table-wrap, .sr-only, [hidden], [aria-hidden="true"]')) return false;
          const box = element.getBoundingClientRect();
          return box.width > 0 && (box.right > limit + 1 || box.left < -1);
        }).map(element => `${element.tagName.toLowerCase()}.${element.className}`);
        return { page: document.documentElement.scrollWidth - limit, escaped: escaped.slice(0, 5) };
      });
      expect(overflow, `${route} at ${width}px`).toEqual({ page: 0, escaped: [] });
    }
  });
}

for (const [name, viewport] of [['desktop', desktop], ['phone', phone]] as const) {
  test(`no text is smaller than 13px on ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of everyPage) {
      await page.goto(route);
      const small = await page.evaluate(() => {
        const found = new Set<string>();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const parent = walker.currentNode.parentElement!;
          if (!walker.currentNode.textContent!.trim() || parent.closest('script, style, svg')) continue;
          const size = parseFloat(getComputedStyle(parent).fontSize);
          if (size < 13) found.add(`${parent.tagName.toLowerCase()}.${parent.className} ${size}px`);
        }
        return [...found];
      });
      expect(small, route).toEqual([]);
    }
  });
}

test('buttons and menu links are large enough to tap on a phone', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/');
  await loadWholePage(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  const tooSmall = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('button, a.button, .mobile-menu a')]
    .filter(element => element.getClientRects().length > 0)
    .map(element => ({ name: element.textContent!.trim(), height: Math.round(element.getBoundingClientRect().height), width: Math.round(element.getBoundingClientRect().width) }))
    .filter(target => target.height < 40 || target.width < 40));
  expect(tooSmall).toEqual([]);
});

for (const [name, viewport] of [['desktop', desktop], ['phone', phone]] as const) {
  test(`the home page does not shift while loading on ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => {
      (window as any).__shift = 0;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries() as any[]) if (!entry.hadRecentInput) (window as any).__shift += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => (window as any).__shift)).toBeLessThan(0.05);
  });
}

test('the header stays in view and the hero fits the first screen', async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto('/');
  const hero = await page.getByRole('heading', { level: 1 }).boundingBox();
  expect(hero!.y + hero!.height).toBeLessThan(desktop.height);
  await expect(page.getByRole('link', { name: 'See the work' })).toBeInViewport();
  await page.evaluate(() => scrollTo(0, 2000));
  await expect(page.getByRole('banner')).toBeInViewport();
});

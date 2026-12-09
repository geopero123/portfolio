import type { Page } from '@playwright/test';

/** Every route the site builds. Keep the slugs in step with src/data/projects.ts. */
export const projectSlugs = ['tempest-archive', 'quire', 'siteforge', 'tempest-rebirth', 'transmute', 'signal', 'folio'];
export const routes = ['/', '/about', '/extensions', '/fix', ...projectSlugs.map(slug => `/projects/${slug}`)];
export const notFound = '/this-page-does-not-exist';
export const everyPage = [...routes, notFound];

export const origin = 'https://madebygio.dev';
export const widths = [320, 390, 768, 1024, 1440, 1920];
export const desktop = { width: 1440, height: 900 };
export const phone = { width: 390, height: 844 };

/** The page's HTML with its scripts removed (structured data stays), to test the no-JavaScript state. */
export const withoutScripts = (html: string) => html.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, '');

/** Scroll through the page so lazy images load, then return to the top. */
export async function loadWholePage(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(400, innerHeight - 100);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise(resolve => setTimeout(resolve, 40));
    }
    scrollTo(0, 0);
    // Let the entrances finish, so nothing is measured or checked half-way in. Animations tied
    // to scrolling have no end to wait for, so only those on the document's own clock count.
    await new Promise(resolve => setTimeout(resolve, 60));
    await Promise.all(document.getAnimations()
      .filter(animation => animation.timeline === document.timeline && Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
      .map(animation => animation.finished.catch(() => null)));
    await Promise.all([...document.images].map(image => image.complete ? null : new Promise(resolve => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    })));
  });
}

import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { everyPage, loadWholePage, notFound, origin, routes } from './site';

test.describe('every page', () => {
  for (const route of everyPage) {
    test(`${route} has sound document basics`, async ({ page, request }) => {
      const problems: string[] = [];
      page.on('console', message => {
        // The 404 page itself is the one expected failed request.
        if (message.type() === 'error' && !(route === notFound && message.text().includes('status of 404'))) problems.push(message.text());
      });
      page.on('pageerror', error => problems.push(String(error)));
      page.on('requestfailed', failed => {
        // A lazy video that scrolls out of view cancels its own download; that is not a failure.
        const reason = failed.failure()?.errorText;
        if (reason !== 'net::ERR_ABORTED') problems.push(`request failed: ${failed.url()} ${reason}`);
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(route === notFound ? 404 : 200);

      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('main')).toHaveCount(1);
      await expect(page.getByRole('banner')).toHaveCount(1);
      await expect(page.getByRole('contentinfo')).toHaveCount(1);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title.length).toBeLessThanOrEqual(70);

      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description!.length).toBeGreaterThanOrEqual(50);
      expect(description!.length).toBeLessThanOrEqual(160);

      if (route !== notFound) {
        const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
        expect(canonical!.replace(/\/$/, '')).toBe(`${origin}${route}`.replace(/\/$/, ''));
      }

      // The share image is a real 1200 × 630 PNG served by this site.
      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(image).toMatch(new RegExp(`^${origin}/[\\w-]+\\.png$`));
      const card = await request.get(new URL(image!).pathname);
      expect(card.status()).toBe(200);
      expect(card.headers()['content-type']).toContain('image/png');
      const bytes = await card.body();
      expect(bytes.readUInt32BE(16)).toBe(1200);
      expect(bytes.readUInt32BE(20)).toBe(630);

      // Structured data parses.
      for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(block)).not.toThrow();
      }

      // Every image has an alt attribute and actually loads.
      await loadWholePage(page);
      const images = await page.evaluate(() => [...document.images].map(image => ({
        src: image.currentSrc || image.src, hasAlt: image.hasAttribute('alt'), loaded: image.complete && image.naturalWidth > 0,
      })));
      expect(images.filter(image => !image.hasAlt)).toEqual([]);
      expect(images.filter(image => !image.loaded)).toEqual([]);

      // Links that open a new tab do not hand over window.opener.
      const unsafe = await page.locator('a[target="_blank"]:not([rel~="noopener"])').count();
      expect(unsafe).toBe(0);

      expect(problems).toEqual([]);
    });
  }

  test('titles and descriptions are unique', async ({ page }) => {
    const titles = new Map<string, string>();
    const descriptions = new Map<string, string>();
    for (const route of routes) {
      await page.goto(route);
      const title = await page.title();
      const description = (await page.locator('meta[name="description"]').getAttribute('content'))!;
      expect(titles.get(title), `title of ${route}`).toBeUndefined();
      expect(descriptions.get(description), `description of ${route}`).toBeUndefined();
      titles.set(title, route);
      descriptions.set(description, route);
    }
  });
});

test('internal links and in-page anchors resolve', async ({ page, request }) => {
  const targets = new Map<string, Set<string>>();
  for (const route of everyPage) {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll(links => links.map(link => link.getAttribute('href')!));
    for (const href of hrefs) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const url = new URL(href, `http://site${route}`);
      const path = url.pathname.replace(/\/$/, '') || '/';
      if (!targets.has(path)) targets.set(path, new Set());
      if (url.hash) targets.get(path)!.add(url.hash.slice(1));
    }
  }
  expect(targets.size).toBeGreaterThan(10);
  for (const [path, hashes] of targets) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(path === notFound ? 404 : 200);
    if (!hashes.size) continue;
    await page.goto(path);
    for (const hash of hashes) await expect(page.locator(`[id="${hash}"]`), `${path}#${hash}`).toHaveCount(1);
  }
});

test('the sitemap lists every page and nothing else', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain(`${origin}/sitemap-0.xml`);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].replace(/\/$/, '')).sort();
  expect(listed).toEqual(routes.map(route => `${origin}${route}`.replace(/\/$/, '')).sort());
  expect((await (await request.get('/robots.txt')).text())).toContain(`Sitemap: ${origin}/sitemap-index.xml`);
});

test('removed project pages redirect to the work section', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  expect(config.redirects).toContainEqual({ source: '/projects/:slug(smaller|kilo)', destination: '/#projects', permanent: false });
});

test('the résumé and the QUIRE sample are real PDFs', async ({ request }) => {
  for (const path of ['/giorgi-resume.pdf', '/samples/quire-field-notes.pdf']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('the 404 page offers a way back', async ({ page }) => {
  await page.goto(notFound);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to the home page' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Giorgi Giorgashvili');
});

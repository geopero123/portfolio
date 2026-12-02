import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { desktop, everyPage, loadWholePage, phone, withoutScripts } from './site';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function violations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  return results.violations.map(violation => ({
    rule: violation.id,
    impact: violation.impact,
    where: violation.nodes.map(node => node.target.join(' ')).slice(0, 5),
  }));
}

for (const [name, viewport] of [['desktop', desktop], ['phone', phone]] as const) {
  test.describe(`axe, ${name}`, () => {
    test.use({ viewport });
    for (const route of everyPage) {
      test(`${route} has no WCAG 2.1 AA violations`, async ({ page }) => {
        await page.goto(route);
        await loadWholePage(page);
        expect(await violations(page)).toEqual([]);
      });
    }
  });
}

test.describe('axe, other conditions', () => {
  test('home page states the controls can reach', async ({ page }) => {
    await page.goto('/');
    await loadWholePage(page);
    await page.getByRole('group', { name: 'Spoiler level' }).getByRole('button', { name: 'Full' }).click();
    await page.getByRole('group', { name: 'Show the stack behind a project' }).getByRole('button', { name: 'QUIRE' }).click();
    expect(await violations(page)).toEqual([]);
  });

  test('phone menu open', async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
    expect(await violations(page)).toEqual([]);
  });

  test('about page with another sculpture shape', async ({ page }) => {
    await page.goto('/about');
    await loadWholePage(page);
    await page.getByRole('group', { name: 'Sculpture shape' }).getByRole('button', { name: 'Knot' }).click();
    expect(await violations(page)).toEqual([]);
  });

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });
    for (const route of ['/', '/about', '/projects/tempest-archive']) {
      test(route, async ({ page }) => {
        await page.goto(route);
        await loadWholePage(page);
        expect(await violations(page)).toEqual([]);
      });
    }
  });

  test.describe('without JavaScript', () => {
    for (const viewport of [desktop, phone]) {
      for (const route of ['/', '/about', '/projects/quire']) {
        test(`${route} at ${viewport.width}`, async ({ page }) => {
          // axe has to run script, so serve the page with its own scripts removed instead of
          // switching JavaScript off. The page then stays in its no-JavaScript state.
          await page.setViewportSize(viewport);
          await page.route('**/*', async intercepted => {
            if (intercepted.request().resourceType() !== 'document') return intercepted.continue();
            const response = await intercepted.fetch();
            const html = withoutScripts(await response.text());
            await intercepted.fulfill({ response, body: html });
          });
          await page.goto(route);
          await expect(page.locator('html')).not.toHaveClass(/js/);
          await loadWholePage(page);
          expect(await violations(page)).toEqual([]);
        });
      }
    }
  });
});

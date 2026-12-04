import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { phone, projectSlugs } from './site';

test.describe('Tempest Archive spoiler demo', () => {
  test('switching level swaps the screenshot, the row and the note', async ({ page }) => {
    await page.goto('/');
    const demo = page.locator('[data-spoiler-demo]');
    const levels = demo.getByRole('group', { name: 'Spoiler level' });
    await expect(levels.getByRole('button', { name: 'Anime' })).toHaveAttribute('aria-pressed', 'true');
    await expect(demo.locator('tr.is-active')).toContainText('Anime');
    const before = await demo.locator('[data-spoiler-note]').textContent();

    await levels.getByRole('button', { name: 'Full' }).click();
    await expect(levels.getByRole('button', { name: 'Full' })).toHaveAttribute('aria-pressed', 'true');
    await expect(levels.getByRole('button', { name: 'Anime' })).toHaveAttribute('aria-pressed', 'false');
    await expect(demo.locator('tr.is-active')).toHaveCount(1);
    await expect(demo.locator('tr.is-active')).toContainText('Full');
    await expect(demo.locator('[data-spoiler-note]')).not.toHaveText(before!);
    await expect(demo.locator('.spoiler-shot.is-active')).toHaveAttribute('data-spoiler-shot', 'full');
    await expect(demo.locator('.spoiler-shot[aria-hidden="true"]')).toHaveCount(2);
    await expect(demo.getByRole('img', { name: /Full spoiler level/ })).toBeVisible();
    await expect(demo.getByRole('img', { name: /Anime spoiler level/ })).toBeHidden();
  });

  test('the levels work from the keyboard', async ({ page }) => {
    await page.goto('/');
    const levels = page.getByRole('group', { name: 'Spoiler level' });
    await levels.getByRole('button', { name: 'Anime' }).focus();
    await page.keyboard.press('Tab');
    await expect(levels.getByRole('button', { name: 'Moderate' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(levels.getByRole('button', { name: 'Moderate' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('the table totals add up', async ({ page }) => {
    await page.goto('/');
    const rows = await page.locator('[data-spoiler-row]').evaluateAll(list => list.map(row => [...row.querySelectorAll('td')].map(cell => Number(cell.textContent))));
    expect(rows).toHaveLength(3);
    for (const cells of rows) {
      const total = cells.pop()!;
      expect(cells.reduce((sum, value) => sum + value, 0)).toBe(total);
    }
  });
});

test('the stack filter marks one project at a time', async ({ page }) => {
  await page.goto('/');
  const stack = page.locator('[data-stack]');
  const rail = stack.getByRole('group', { name: 'Show the stack behind a project' });
  const total = await stack.locator('li[data-for]').count();
  await expect(stack.locator('li.is-lit')).toHaveCount(total);

  await rail.getByRole('button', { name: 'QUIRE' }).click();
  await expect(rail.getByRole('button', { name: 'QUIRE' })).toHaveAttribute('aria-pressed', 'true');
  await expect(rail.getByRole('button', { name: 'Everything' })).toHaveAttribute('aria-pressed', 'false');
  await expect(stack.getByText('React', { exact: true })).toHaveClass(/is-lit/);
  await expect(stack.getByText('Laravel', { exact: true })).not.toHaveClass(/is-lit/);
  const lit = await stack.locator('li.is-lit').count();
  expect(lit).toBeGreaterThan(0);
  expect(lit).toBeLessThan(total);
  await expect(stack.locator('[data-stack-note]')).toHaveText(`${lit} of ${total} listed technologies are in QUIRE.`);

  await rail.getByRole('button', { name: 'Everything' }).click();
  await expect(stack.locator('li.is-lit')).toHaveCount(total);
  await expect(stack.locator('[data-stack-note]')).toHaveText('');
});

test.describe('QUIRE demo', () => {
  test('exports a real PDF from the Markdown in the box', async ({ page }) => {
    await page.goto('/');
    const requested: string[] = [];
    page.on('request', request => requested.push(request.url()));
    const editor = page.getByRole('form', { name: 'Try it: edit the Markdown, then export' });
    await editor.getByLabel('Markdown').fill('# Test heading\n\nA paragraph with a [link](https://example.com).\n\n- one\n- two');
    // The PDF engine is not loaded until someone exports.
    const engine = (url: string) => url.includes('/_astro/quire-pdf.') && url.endsWith('.js');
    expect(requested.some(engine)).toBe(false);

    const [download] = await Promise.all([page.waitForEvent('download'), editor.getByRole('button', { name: 'Download PDF' }).click()]);
    expect(download.suggestedFilename()).toBe('quire-demo.pdf');
    const bytes = await readFile((await download.path())!);
    expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
    const pdf = await PDFDocument.load(bytes);
    expect(pdf.getPageCount()).toBe(1);
    expect(requested.some(engine)).toBe(true);
    await expect(editor.getByRole('status')).toHaveText(/^Downloaded: 1 page, \d+(\.\d)? KB\.$/);
  });

  test('says so when there is nothing to export', async ({ page }) => {
    await page.goto('/');
    const editor = page.getByRole('form', { name: 'Try it: edit the Markdown, then export' });
    await editor.getByLabel('Markdown').fill('   ');
    await editor.getByRole('button', { name: 'Download PDF' }).click();
    await expect(editor.getByRole('status')).toHaveText('Enter some Markdown first.');
  });

  test('the sample PDF is one click away', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Open the sample PDF/ }).first()).toHaveAttribute('href', '/samples/quire-field-notes.pdf');
  });
});

test.describe('contact', () => {
  test('copy email puts the address on the clipboard and says so', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    const contact = page.locator('#contact');
    const address = (await contact.getByRole('link', { name: /@/ }).textContent())!.trim();
    await expect(contact.getByRole('link', { name: address })).toHaveAttribute('href', `mailto:${address}`);
    await contact.getByRole('button', { name: 'Copy email' }).click();
    await expect(contact.getByRole('button', { name: 'Copied' })).toBeVisible();
    await expect(contact.getByRole('status')).toHaveText('Email address copied.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
    await expect(contact.getByRole('button', { name: 'Copy email' })).toBeVisible({ timeout: 4000 });
  });

  test('a refused clipboard is reported, not ignored', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) } });
    });
    await page.goto('/');
    await page.getByRole('button', { name: 'Copy email' }).click();
    await expect(page.getByRole('button', { name: 'Could not copy' })).toBeVisible();
  });
});

test.describe('navigation', () => {
  test('the skip link is the first stop and moves focus to the content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
  });

  test('every focusable control shows a focus indicator', async ({ page }) => {
    await page.goto('/');
    for (let stop = 0; stop < 12; stop += 1) {
      await page.keyboard.press('Tab');
      const ring = await page.evaluate(() => {
        const style = getComputedStyle(document.activeElement!);
        return { tag: document.activeElement!.tagName, outline: style.outlineStyle, width: parseFloat(style.outlineWidth) };
      });
      expect(ring.outline, `stop ${stop} (${ring.tag})`).not.toBe('none');
      expect(ring.width).toBeGreaterThanOrEqual(2);
    }
  });

  test('moving between pages keeps the header and marks where you are', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { level: 1 })).toContainText("I'm Giorgi");
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');

    await page.getByRole('link', { name: 'madebygio, home' }).click();
    await expect(page).toHaveURL('/');
    await expect(nav.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');

    // Controls still work after a client-side page change.
    await page.getByRole('group', { name: 'Spoiler level' }).getByRole('button', { name: 'Full' }).click();
    await expect(page.locator('[data-spoiler-demo] tr.is-active')).toContainText('Full');

    await page.getByRole('link', { name: 'Read the QUIRE case study' }).click();
    await expect(page).toHaveURL('/projects/quire');
    await expect(page.getByRole('heading', { level: 1, name: 'QUIRE' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');

    await page.goBack();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Giorgi Giorgashvili');
  });

  test('the Work and Contact links mark the section in view', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Work' }).click();
    await expect(page).toHaveURL('/#projects');
    await expect(page.getByRole('heading', { name: 'Selected work' })).toBeInViewport();
    await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
    await nav.getByRole('link', { name: 'Contact' }).click();
    await expect(page.getByRole('heading', { name: 'Hiring for React or frontend work?' })).toBeInViewport();
    await expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location');
  });

  test('project pages link to the next project in a full loop', async ({ page }) => {
    await page.goto('/projects/tempest-archive');
    const seen = new Set<string>();
    for (let step = 0; step < projectSlugs.length; step += 1) {
      const here = new URL(page.url()).pathname;
      seen.add(here);
      const next = page.getByRole('navigation', { name: 'Next project' }).getByRole('link');
      const target = (await next.getAttribute('href'))!;
      expect(target).not.toBe(here);
      await next.click();
      await expect(page).toHaveURL(target);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
    expect(seen.size).toBe(projectSlugs.length);
    await expect(page).toHaveURL('/projects/tempest-archive');
  });
});

test.describe('phone menu', () => {
  test.use({ viewport: phone });

  test('opens, traps focus, and closes with Escape', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
    const toggle = page.getByRole('button', { name: 'Menu' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();

    const menu = page.getByRole('navigation', { name: 'Menu' });
    await expect(menu).toBeVisible();
    const close = page.getByRole('button', { name: 'Close' });
    await expect(close).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'Work' })).toBeFocused();
    await expect(page.getByRole('main')).toHaveAttribute('inert', '');

    // Tab never leaves the header while the menu is open.
    for (let stop = 0; stop < 10; stop += 1) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[data-header]')))).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
    await expect(page.getByRole('main')).not.toHaveAttribute('inert');
  });

  test('choosing a link closes the menu and goes there', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/#contact');
    await expect(page.getByRole('navigation', { name: 'Menu' })).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Hiring for React or frontend work?' })).toBeInViewport();
    await expect(page.getByRole('main')).not.toHaveAttribute('inert');
  });
});

test('the wire sculpture changes shape and says which one is showing', async ({ page }) => {
  await page.goto('/about');
  const shapes = page.getByRole('group', { name: 'Sculpture shape' });
  await expect(page.getByRole('img', { name: 'Wire sculpture: Ribbon' })).toBeVisible();
  await shapes.getByRole('button', { name: 'Knot' }).click();
  await expect(shapes.getByRole('button', { name: 'Knot' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('img', { name: 'Wire sculpture: Knot' })).toBeVisible();
  await expect(page.locator('.sculpture-layer.is-active')).toHaveAttribute('data-shape-layer', 'knot');
});

test.describe('hero stage', () => {
  test('the sculpture is drawn live, keeps moving, and the screenshot leans with the pointer', async ({ page }) => {
    await page.goto('/');
    const stage = page.locator('[data-hero-stage]');
    await expect(stage).toHaveAttribute('data-live', '');
    // Count the pixels with ink on them, and fingerprint where they are.
    const sample = () => page.locator('[data-wire]').evaluate(element => {
      const canvas = element as HTMLCanvasElement;
      const data = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height).data;
      let inked = 0, print = 0;
      for (let index = 3; index < data.length; index += 4) {
        if (!data[index]) continue;
        inked += 1;
        print = (print + data[index] * (index % 9973)) % 1_000_000_007;
      }
      return { inked, print };
    });
    await expect.poll(async () => (await sample()).inked).toBeGreaterThan(2000);
    const first = await sample();
    await page.waitForTimeout(400);
    expect((await sample()).print).not.toBe(first.print);

    // At the top of the page it is a sculpture in the hero, so the left edge of the screen is clear.
    const leftEdge = () => page.locator('[data-wire]').evaluate(element => {
      const canvas = element as HTMLCanvasElement;
      const data = canvas.getContext('2d')!.getImageData(0, 0, Math.round(canvas.width * .12), canvas.height).data;
      let inked = 0;
      for (let index = 3; index < data.length; index += 4) if (data[index]) inked += 1;
      return inked;
    });
    expect(await leftEdge()).toBe(0);

    const box = (await stage.boundingBox())!;
    await page.mouse.move(box.x + box.width * .9, box.y + box.height * .2);
    await expect.poll(() => stage.evaluate(element => (element as HTMLElement).style.getPropertyValue('--ry'))).toMatch(/deg$/);
  });

  test('the sculpture unwinds into a ribbon that runs behind the rest of the page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-wire]')).toHaveAttribute('data-live', '');
    await page.evaluate(() => scrollTo(0, 2400));
    // Unwound, its lines cross the whole screen, left edge included.
    await expect.poll(() => page.locator('[data-wire]').evaluate(element => {
      const canvas = element as HTMLCanvasElement;
      const data = canvas.getContext('2d')!.getImageData(0, 0, Math.round(canvas.width * .12), canvas.height).data;
      let inked = 0;
      for (let index = 3; index < data.length; index += 4) if (data[index]) inked += 1;
      return inked;
    })).toBeGreaterThan(500);
    // It is behind the page and never in the way of a click.
    await expect(page.locator('[data-wire]')).toHaveCSS('pointer-events', 'none');
    await expect(page.locator('[data-wire]')).toHaveCSS('z-index', '-1');
  });

  test('the main button is drawn toward the pointer and lets go', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('.hero .button-primary');
    const shift = () => button.evaluate(element => (element as HTMLElement).style.translate);
    await button.hover({ position: { x: 6, y: 6 } });
    await expect.poll(shift).toMatch(/^-.*px/);
    await page.mouse.move(2, 400);
    await expect.poll(shift).toBe('');
  });

  test('panels light up under the pointer', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.tool-grid .card').first();
    await card.scrollIntoViewIfNeeded();
    await card.hover({ position: { x: 40, y: 60 } });
    await expect.poll(() => card.evaluate(element => (element as HTMLElement).style.getPropertyValue('--mx'))).toMatch(/px$/);
  });
});

test.describe('motion', () => {
  test('the headline is split into words for the eye only', async ({ page }) => {
    await page.goto('/');
    const title = page.getByRole('heading', { level: 1 });
    await expect(title).toHaveText('Giorgi Giorgashvili, React developer. I build web apps and browser tools, and all seven are live to try.');
    await expect(page.getByRole('heading', { level: 1, name: /^Giorgi Giorgashvili, React developer\. I build web apps/ })).toBeVisible();
    // Once the words have risen, none is left clipped out of its box.
    await expect.poll(() => title.locator('.word > span').evaluateAll(words => words.every(word => getComputedStyle(word).transform === 'none' && !word.getAnimations().length))).toBe(true);
  });

  test('content below the first screen arrives as it is scrolled to', async ({ page }) => {
    await page.goto('/');
    const waiting = page.locator('.will-reveal:not(.is-revealed)');
    await expect.poll(() => waiting.count()).toBeGreaterThan(10);
    // Nothing on the first screen was hidden to make an entrance.
    expect(await page.locator('.will-reveal').evaluateAll(items => items.filter(item => item.getBoundingClientRect().top < innerHeight * .9).length)).toBe(0);

    const card = page.locator('.tool-grid .card').first();
    await expect(card).toHaveCSS('opacity', '0');
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveClass(/is-revealed/);
    await expect(card).toHaveCSS('opacity', '1');
  });

  test('the mouse wheel is eased', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/lenis/);
    // The page takes the wheel over (the browser's own jump is cancelled) and still gets there.
    // How fast it moves is not asserted: that depends on the machine.
    await page.evaluate(() => {
      const record = window as unknown as { wheelTaken?: boolean };
      window.addEventListener('wheel', event => setTimeout(() => { record.wheelTaken = event.defaultPrevented; }), { passive: true });
    });
    await page.mouse.move(640, 360);
    await page.mouse.wheel(0, 900);
    await expect.poll(() => page.evaluate(() => (window as unknown as { wheelTaken?: boolean }).wheelTaken)).toBe(true);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(880);
  });

  test('in-page links glide to their section and stop just under the header', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/lenis/);
    const top = () => page.locator('#projects').evaluate(element => Math.round(element.getBoundingClientRect().top));
    await page.locator('.hero').getByRole('link', { name: 'See the work' }).click();
    await expect(page).toHaveURL(/#projects$/);
    // The same place a plain jump would land: scroll-padding-top below the top of the window.
    await expect.poll(top).toBe(80);
    // And again from further down the page, part-way through a wheel glide.
    await page.mouse.move(640, 360);
    await page.mouse.wheel(0, 1500);
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }).click();
    await expect.poll(top).toBe(80);
    // It stays there once everything has come to rest.
    await expect(page.locator('html')).not.toHaveClass(/lenis-scrolling/);
    expect(await top()).toBe(80);
  });

  test('each kind of content has its own entrance', async ({ page }) => {
    await page.goto('/');
    await expect.poll(() => page.locator('[data-reveal]').count()).toBeGreaterThan(10);
    const kinds = await page.locator('[data-reveal]').evaluateAll(items => [...new Set(items.map(item => (item as HTMLElement).dataset.reveal))].sort());
    expect(kinds).toEqual(['chain', 'deal', 'load', 'mask', 'print', 'rise', 'unfold', 'wipe']);
    // Whatever the entrance, waiting is plain transparency, so the page can tell when it is in view.
    expect(await page.locator('.will-reveal:not(.is-revealed)').evaluateAll(items => items.every(item => getComputedStyle(item).opacity === '0' && getComputedStyle(item).clipPath === 'none'))).toBe(true);
  });

  test('a browser frame loads its page when it is scrolled to', async ({ page }) => {
    await page.goto('/');
    const frame = page.locator('.feature .browser[data-reveal="load"]').last();
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveClass(/is-revealed/);
    const cover = () => frame.locator('.browser-screen').evaluate(element => getComputedStyle(element, '::after').transform);
    // The page starts covered, and the cover is gone once the frame has "loaded".
    await frame.evaluate(element => Promise.all(element.getAnimations({ subtree: true }).filter(animation => animation.timeline === document.timeline).map(animation => animation.finished)));
    expect(await cover()).toBe('matrix(1, 0, 0, 0, 0, 0)');
    await expect(frame).toHaveCSS('opacity', '1');
    await expect(frame.locator('.browser-url')).toHaveCSS('clip-path', 'none');
  });

  test('a paragraph lights up word by word as it is read, and stays text', async ({ page }) => {
    await page.goto('/');
    const paragraph = page.locator('.about-copy > p').first();
    const text = 'I\'m Giorgi, and most people call me Gio. I started with C++ and algorithms at Mziuri programming school in 2019, and moved to the web in 2024.';
    await expect(paragraph).toHaveText(text);
    const words = paragraph.locator('.lw');
    expect(await words.count()).toBeGreaterThan(20);
    await expect(paragraph.locator('.lw.on')).toHaveCount(0);
    await paragraph.evaluate(element => scrollTo(0, element.getBoundingClientRect().top + scrollY - innerHeight * .8));
    await expect.poll(() => paragraph.locator('.lw.on').count()).toBeGreaterThan(0);
    expect(await paragraph.locator('.lw.on').count()).toBeLessThan(await words.count());
    await paragraph.evaluate(element => scrollTo(0, element.getBoundingClientRect().top + scrollY - 120));
    await expect(paragraph.locator('.lw:not(.on)')).toHaveCount(0);
    await expect(paragraph).toHaveText(text);
  });

  test('the reveal still works after moving to another page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    const last = page.locator('.will-reveal').last();
    await last.scrollIntoViewIfNeeded();
    await expect(last).toHaveClass(/is-revealed/);
    await expect(last).toHaveCSS('opacity', '1');
    // Going back, nothing that was already hidden stays that way.
    await page.goBack();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('React developer');
    await expect(page.locator('#contact')).toBeAttached();
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('#contact .contact-grid > *').first()).toHaveCSS('opacity', '1');
  });

  test('a project screenshot leans toward the pointer and settles when it leaves', async ({ page }) => {
    await page.goto('/');
    const frame = page.locator('.feature .browser').first();
    await frame.scrollIntoViewIfNeeded();
    const lean = () => frame.evaluate(element => (element as HTMLElement).style.getPropertyValue('--ty'));
    await frame.hover({ position: { x: 30, y: 30 } });
    await expect.poll(lean).toMatch(/^-.*deg$/);
    await page.mouse.move(2, 2);
    await expect.poll(lean).toBe('');
  });
});

test.describe('gameplay clip', () => {
  test('loads only when it scrolls into view', async ({ page }) => {
    await page.goto('/');
    const clip = page.locator('[data-rebirth-clip]');
    await expect(clip.locator('source[src]')).toHaveCount(0);
    await clip.scrollIntoViewIfNeeded();
    await expect(clip.locator('source[src]')).toHaveCount(2);
  });

  test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });
    test('never loads, and nothing on the page animates', async ({ page }) => {
      await page.goto('/');
      const clip = page.locator('[data-rebirth-clip]');
      await clip.evaluate(element => element.parentElement!.scrollIntoView());
      await page.waitForTimeout(300);
      await expect(clip.locator('source[src]')).toHaveCount(0);
      await expect(clip).toBeHidden();
      // The sculpture stays a still drawing and the screenshot does not lean.
      await expect(page.locator('[data-hero-stage]')).not.toHaveAttribute('data-live');
      await expect(page.locator('.hero-wire img')).toBeVisible();
      // Nothing waits below the fold to make an entrance, and no paragraph is dimmed.
      await expect(page.locator('.will-reveal')).toHaveCount(0);
      await expect(page.locator('.lw')).toHaveCount(0);
      await expect(page.locator('[data-wire]')).not.toHaveAttribute('data-live');
      // Scrolling is left alone too.
      await expect(page.locator('html')).not.toHaveClass(/lenis/);
      expect(await page.evaluate(() => document.getAnimations().filter(animation => animation.playState === 'running').length)).toBe(0);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the home page shows everything and no dead controls', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Controls that need script are not shown.
    await expect(page.locator('[data-spoiler-switch]')).toBeHidden();
    await expect(page.locator('[data-stack-rail]')).toBeHidden();
    await expect(page.locator('[data-copy-email]')).toBeHidden();
    await expect(page.locator('[data-quire-editor]')).toBeHidden();
    // What they switch between is still there.
    await expect(page.locator('[data-spoiler-row]')).toHaveCount(3);
    for (const row of await page.locator('[data-spoiler-row]').all()) await expect(row).toBeVisible();
    await expect(page.locator('.spoiler-shot.is-active img')).toBeVisible();
    await expect(page.getByRole('link', { name: /Open the sample PDF/ }).first()).toBeVisible();
    await expect(page.locator('#contact').getByRole('link', { name: /@/ })).toBeVisible();
    await expect(page.locator('[data-stack] li[data-for]').first()).toBeVisible();
    // The sculpture is a still drawing instead of a blank canvas.
    await expect(page.locator('.hero-wire img')).toBeVisible();
    await expect(page.locator('[data-hero-stage]')).not.toHaveAttribute('data-live');
    // Nothing is hidden waiting for a script to reveal it.
    await expect(page.locator('.will-reveal')).toHaveCount(0);
    await expect(page.locator('.lw')).toHaveCount(0);
    await expect(page.locator('#contact').getByRole('heading').first()).toHaveCSS('opacity', '1');
  });

  test('a phone still gets the navigation links', async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto('/');
    await expect(page.locator('[data-menu-toggle]')).toBeHidden();
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const name of ['Work', 'About', 'Contact']) await expect(nav.getByRole('link', { name })).toBeVisible();
    await nav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('img', { name: 'Wire sculpture: Ribbon' })).toBeVisible();
    await expect(page.locator('[data-study-shapes]')).toBeHidden();
  });
});

// Share images (1200 × 630), the touch icon and favicon.ico, drawn in the site's own
// type and colours and showing the real screenshot of each project.
// Usage: npm run social-card   (PW_CHANNEL=chrome or msedge to use an installed browser)
// Needs Node 22.18 or newer: it imports src/lib/sculpture.ts directly.
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { wireArtwork } from '../src/lib/sculpture.ts';

const root = new URL('../', import.meta.url);
const file = path => new URL(path, root).href;
const out = path => fileURLToPath(new URL(path, root));
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Keep in step with src/data/projects.ts (name, tagline, type, live host, main screenshot).
const cards = [
  { file: 'social-card', kicker: 'Portfolio', title: 'Giorgi Giorgashvili', line: 'React developer in Tbilisi. Web apps and browser tools, all live to try', host: 'madebygio.dev', shot: 'tempest-home', shotHost: 'tempestarchive.com' },
  { file: 'og-about', kicker: 'About', title: 'I build for the web', line: 'Experience, what I build, how I work, and the source code', host: 'madebygio.dev/about', sculpture: true },
  { file: 'og-tempest-archive', kicker: 'Content archive & web app', title: 'Tempest Archive', line: 'A spoiler-aware Tensura companion', host: 'tempestarchive.com', shot: 'tempest-home' },
  { file: 'og-quire', kicker: 'Browser application', title: 'QUIRE', line: 'Markdown in, a real PDF out', host: 'quire.madebygio.dev', shot: 'quire' },
  { file: 'og-siteforge', kicker: 'Web application', title: 'SiteForge', line: 'Find what breaks before your users do', host: 'siteforge.madebygio.dev', shot: 'siteforge' },
  { file: 'og-tempest-rebirth', kicker: 'Browser game', title: 'Tempest Rebirth', line: 'A 3D action RPG in the browser', host: 'play.tempestarchive.com', shot: 'rebirth' },
  { file: 'og-smaller', kicker: 'Browser application', title: 'Smaller', line: 'Make images lighter', host: 'kilo.madebygio.dev', shot: 'smaller' },
  { file: 'og-folio', kicker: 'Browser application', title: 'Folio', line: 'PDF tools that stay on your device', host: 'folio.madebygio.dev', shot: 'folio' },
  { file: 'og-transmute', kicker: 'Browser application', title: 'Transmute', line: 'Drop a file, pick what it becomes', host: 'convert.madebygio.dev', shot: 'convert' },
  { file: 'og-signal', kicker: 'Browser application', title: 'SIGNAL', line: 'QR codes and barcodes that scan', host: 'qr.madebygio.dev', shot: 'qr' },
];

const css = `
@font-face { font-family: "Instrument Sans"; font-weight: 400 700; src: url("${file('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2')}") format("woff2"); }
@font-face { font-family: "JetBrains Mono"; font-weight: 100 800; src: url("${file('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}") format("woff2"); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0f0e0c; color: #f3efe7; font: 400 24px/1.3 "Instrument Sans", sans-serif; -webkit-font-smoothing: antialiased; }
.text { position: absolute; inset: 0 auto 0 0; width: 580px; padding: 56px 0 56px 64px; display: flex; flex-direction: column; }
.mark { font-size: 26px; font-weight: 600; letter-spacing: -.02em; }
.mark i, .host { color: #f28b63; font-style: normal; }
.body { margin-top: auto; }
.kicker { color: #8f877a; font-size: 22px; }
h1 { margin-top: 12px; font-size: 72px; line-height: 1.02; font-weight: 500; letter-spacing: -.035em; }
.line { margin-top: 20px; max-width: 470px; color: #b9b1a4; font-size: 30px; line-height: 1.25; letter-spacing: -.01em; text-wrap: balance; }
.host { margin-top: 32px; font: 400 20px/1 "JetBrains Mono", monospace; }
.browser { position: absolute; left: 620px; top: 104px; width: 820px; border: 1px solid rgb(243 239 231 / .2); border-radius: 14px; overflow: hidden; background: #161412; box-shadow: 0 32px 64px -24px rgb(0 0 0 / .7); }
.bar { height: 40px; display: flex; align-items: center; gap: 7px; padding-inline: 16px; border-bottom: 1px solid rgb(243 239 231 / .1); color: #8f877a; font: 400 15px/1 "JetBrains Mono", monospace; }
.bar b { width: 9px; height: 9px; border: 1px solid rgb(243 239 231 / .3); border-radius: 50%; }
.bar span { margin-left: 8px; }
.browser img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: left top; }
.sculpture { position: absolute; left: 640px; top: 55px; width: 520px; height: 520px; }
`;

const page = card => `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="text">
  <p class="mark">madebygio<i>.</i></p>
  <div class="body">
    <p class="kicker">${esc(card.kicker)}</p>
    <h1>${esc(card.title)}</h1>
    <p class="line">${esc(card.line)}</p>
    <p class="host">${esc(card.host)}</p>
  </div>
</div>
${card.shot ? `<div class="browser"><div class="bar"><b></b><b></b><b></b><span>${esc(card.shotHost ?? card.host)}</span></div><img src="${file(`src/assets/projects/${card.shot}.png`)}" alt=""></div>` : ''}
${card.sculpture ? `<svg class="sculpture" viewBox="0 0 520 520">${wireArtwork('ribbon')}</svg>` : ''}
</body></html>`;

const channel = process.env.PW_CHANNEL ?? '';
const browser = await chromium.launch({ ...(channel ? { channel } : {}), headless: true });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// A file:// document may load file:// fonts and images; a blank page may not.
const stage = out('scripts/.social-card.html');
for (const card of cards) {
  await writeFile(stage, page(card));
  await tab.goto(pathToFileURL(stage).href, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  const missing = await tab.evaluate(() => [...document.fonts].filter(font => font.status !== 'loaded').map(font => font.family));
  if (missing.length) throw new Error(`Fonts did not load: ${missing.join(', ')}`);
  const png = await tab.screenshot({ type: 'png' });
  await sharp(png).png({ compressionLevel: 9, palette: false }).toFile(out(`public/${card.file}.png`));
  console.log(`Created public/${card.file}.png`);
}
await browser.close();
await rm(stage, { force: true });

// Icons, from the same mark as public/favicon.svg (square here: iOS rounds the corners itself).
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#1f1b16"/><path d="M38 19H27c-8 0-13 5-13 12s5 12 13 12h9v4c0 4-4 6-9 6h-8v-7h8c2 0 3-1 3-3h-3c-12 0-20-4-20-12s8-19 20-19h11v7Zm-8 7h-3c-4 0-6 2-6 5s2 5 6 5h3V26Z" fill="#f7f4ee"/><circle cx="48" cy="40" r="5" fill="#f28b63"/></svg>`;
await sharp(Buffer.from(mark), { density: 400 }).resize(180, 180).png().toFile(out('public/apple-touch-icon.png'));
console.log('Created public/apple-touch-icon.png');

// favicon.ico: one 32 px PNG inside the ICO container, for browsers that ask for /favicon.ico.
const rounded = await readFile(out('public/favicon.svg'));
const icon = await sharp(rounded, { density: 400 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(icon.length, 14); header.writeUInt32LE(22, 18);
await writeFile(out('public/favicon.ico'), Buffer.concat([header, icon]));
console.log('Created public/favicon.ico');

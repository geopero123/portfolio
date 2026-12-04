# madebygio.dev

[![Portfolio CI](https://github.com/geopero123/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/geopero123/portfolio/actions/workflows/ci.yml)

Giorgi Giorgashvili's developer portfolio. A static Astro site with a dark theme: one stylesheet, self-hosted type, and a few small TypeScript scripts. No CSS framework and no animation library.

## Develop and verify

- Install dependencies: `npm install`
- Start the background development server: `npm run dev -- --background`
- Stop it: `npm run astro -- dev stop`
- Check TypeScript and Astro: `npm run check`
- Build production files: `npm run build`
- Run the browser tests against the build: `npm run build && npm test`
- Preview the production build: `npm run preview`

The tests use Playwright's bundled Chromium (`npx playwright install chromium` installs it). To use an installed browser instead, set `PW_CHANNEL`, for example `PW_CHANNEL=msedge npm test` or `PW_CHANNEL=chrome npm test`. The same variable works for the scripts below.

Portfolio CI runs the type check, the build and the whole browser suite on each push.

## What the tests cover

The footer of every page says the site is tested for accessibility, layout, keyboard use and no-JavaScript behaviour. These files are that claim:

- `tests/pages.spec.ts`: every page loads with one `h1`, a unique title, a description of 160 characters or fewer, a canonical URL, a share image that exists, and no console errors. Internal links and in-page anchors resolve. The 404 page and the `/projects/kilo` redirect rule are checked.
- `tests/a11y.spec.ts`: axe (WCAG 2.1 A and AA) on every page at desktop and phone widths, and again with JavaScript off and with reduced motion.
- `tests/layout.spec.ts`: no horizontal overflow on any page at 320, 390, 768, 1024, 1440 and 1920 pixels, no text under 13 pixels, and the home page's layout shift.
- `tests/behaviour.spec.ts`: the live hero sculpture, the spoiler switch, the stack filter, the QUIRE export (a real PDF is downloaded and parsed), copy email, the mobile menu with keyboard and focus handling, page-to-page navigation, the wire sculpture, and what remains without JavaScript.

## Pages

- `/`: introduction, three projects in detail (Tempest Archive, QUIRE, SiteForge), four more projects, experience, the stack by project, a short about section, and contact.
- `/about`: experience, what I build, how I build, what each project taught me, the wire sculpture experiment, and links to source.
- `/projects/<slug>/`: seven pages generated from `src/data/projects.ts`. The slugs are `tempest-archive`, `quire`, `siteforge`, `tempest-rebirth`, `transmute`, `signal` and `folio`. The removed `/projects/smaller` and `/projects/kilo` redirect to `/#projects` (see `vercel.json`).
- Unknown routes serve the custom 404 page.

## Structure

- `src/site.config.ts`: name, contact links, résumé path, and the two repository locations (`TOOLS_REPO` and `siteSource`).
- `src/data/projects.ts`: the single source for every project (descriptions, stacks, links, screenshots, case-study copy). `src/data/experience.ts` supplies the experience and education rows.
- `src/components/`: `Navigation`, `Hero`, `Work` (the three detailed projects, with the spoiler demo and `QuireDemo`), `Experience`, `Skills`, `AboutIntro`, `Contact`, `Footer`, plus the shared `BrowserFrame`, `Icon`, `RebirthClip` and the About page's `WireStudy`.
- `src/styles/global.css`: every style on the site. Tokens are at the top: one warm dark ramp, one ember accent, a 4 px spacing grid, two type families (Instrument Sans and JetBrains Mono), one easing curve.
- `src/scripts/navigation.ts`: the mobile menu and the current-page marker. `wire.ts` draws the wire sculpture live on a canvas behind the home page (the same ring geometry as `src/lib/sculpture.ts`), and unwinds it into a ribbon as the page scrolls. `scroll.ts` eases mouse-wheel scrolling with Lenis (the scrollbar, keyboard and touch stay native). `spotlight.ts` records the pointer position so CSS can light the panel under it. `reveal.ts` gives content below the first screen its entrance as it is scrolled to (a different one for each kind of thing), lights paragraphs word by word, leans project screenshots toward the pointer and makes the main buttons magnetic. Each interactive component carries its own small script.
- `src/lib/quire-pdf.js`: the QUIRE PDF engine. The home page imports it, with `pdf-lib` and `marked`, only when someone exports. `src/lib/sculpture.ts` draws the wire shapes as SVG paths at build time.
- `src/assets/projects/`: real screenshots, captured from the live sites with `scripts/capture-tempest.mjs` and `scripts/capture-tools.mjs`.
- `public/`: favicon, `robots.txt`, `ads.txt`, generated share images (`social-card.png`, `og-*.png`), `apple-touch-icon.png`, the résumé PDF, gameplay clips in `media/`, and `samples/quire-field-notes.pdf` (QUIRE's built-in sample exported from the live app, with its Markdown beside it).

## Design rules

- Controls that need JavaScript are rendered `hidden` and shown by their own script, so nothing on the page is a dead button without it. The content they switch between is all present in the HTML.
- Nothing on the first screen is hidden waiting for an animation, and nothing is ever hidden by CSS alone: `reveal.ts` hides only what is below the fold, and only after it has run. With `prefers-reduced-motion`, or without JavaScript, the sculpture is a still drawing, everything is visible from the start and nothing moves.
- The sculpture is one object that runs through the whole home page. It draws itself in ring by ring in the hero; as the page scrolls its rings are cut open and pulled straight into a twisted ribbon behind the content, which twists with the scroll and bows around the pointer.
- Each kind of content arrives in its own way, so the page does not repeat one fade: browser frames type their address, run a progress bar and paint the page; the PDF sheet feeds out like a print; pipeline steps light up in order; cards tip up from flat; rows are drawn across from the left and their tags pop in; panels open from the middle; headings rise out of their baseline; key paragraphs light up word by word as they are read; the contact band grows from a rounded card to full width; a hairline under the header fills as the page is read. The headline rises in word by word on load, screenshots tilt under the pointer, the main buttons are slightly magnetic, and a project's screenshot travels to its own page.
- Text is never smaller than 13 px, labels are sentence case, and headings use weight 500.
- Every figure on the site (page counts, file sizes, spoiler-level counts) can be checked from a link next to it.

## Regenerating assets

- Share images, touch icon and `favicon.ico`: `npm run social-card` (needs Node 22.18 or newer).
- Résumé PDF: edit `resume/resume.html`, then `node scripts/resume-pdf.mjs` (writes `public/giorgi-resume.pdf`).
- Tempest Archive screenshots: `node scripts/capture-tempest.mjs` (add `--spoilers` for only the three spoiler-level captures).
- Tool screenshots: `node scripts/capture-tools.mjs`. Rerun it after a tool changes visually.

## Project provenance

Verified on 9 November 2026 (re-check before changing any numbers, and update `VERIFIED_ON` in `src/data/projects.ts`):

- Tempest Archive's sitemap lists 304 URLs (84 characters, 85 skills, 59 story records, 36 locations, 26 factions, plus section and policy pages). The live index pages show 39/28/13/10 (Anime), 53/45/21/16 (Moderate) and 84/85/36/26 (Full) characters/skills/locations/factions.
- `public/samples/quire-field-notes.pdf` is QUIRE's built-in sample document exported from the live app: 2 pages, 13.4 KB, with the table, selectable text and a link annotation.

Tempest Archive (https://tempestarchive.com/) is a fan companion site for *That Time I Got Reincarnated as a Slime*. Its repository is not public, so no source link is shown.

The browser tools are deployed as separate Vercel projects at `convert.`, `folio.`, `kilo.`, `qr.` and `quire.madebygio.dev`. The site shows four of them; Smaller (`kilo.`) stays live but is no longer listed. Their deployed sources live under `hosted-projects/` and are published with `npm run publish:tools`. The public copy of the four listed tools is [geopero123/browser-tools](https://github.com/geopero123/browser-tools) (branch `main`), where each folder is named after its tool: `01-file-converter` is `transmute/`, `02-pdf-toolkit` is `folio/`, `04-qr-generator` is `signal/` and `05-markdown-to-pdf` is `quire/`. After changing a tool here, copy it there too. If that repository or branch is renamed, change `TOOLS_REPO` in `src/site.config.ts`; every source link on the site follows it.

## Recording Tempest Rebirth

Run `node scripts/capture-rebirth-clip.mjs` from the repository root. The script uses the live game's debug checkpoint to stage a fight and unlock the two spells, then captures 600 frames at 60 fixed time steps per second. Review frames 60, 180, 300, 420 and 540. The ignored `frames/` directory stays local.

```sh
ffmpeg -y -framerate 60 -i frames/%06d.jpg -an -c:v libvpx-vp9 -row-mt 1 -threads 8 -cpu-used 2 -b:v 0 -crf 49 -pix_fmt yuv420p public/media/rebirth.webm
ffmpeg -y -framerate 60 -i frames/%06d.jpg -an -c:v libx264 -crf 33 -preset slow -pix_fmt yuv420p -movflags +faststart public/media/rebirth.mp4
```

Verify that each encode has 600 frames at 60 fps and is under 3 MB. The video sources are attached only when the preview enters the viewport; the screenshot remains with reduced motion or without JavaScript.

## Editing content

Update public identity in `src/site.config.ts`. Contact details render only when they have a value: set `socials.email` (a plain address), `socials.linkedin` (full URL) and `resume` (a path such as `/giorgi-resume.pdf`, with the file in `public/`). Project copy lives in `src/data/projects.ts`; the About page copy lives in `src/pages/about.astro`.

## Deployment

`vercel.json` keeps the Astro preset, build command and `dist` output. The canonical domain is `https://madebygio.dev`. Vercel redirects the www host to it and applies security headers on all paths: HSTS and a Content-Security-Policy that allows only same-origin scripts, styles, fonts, media and connections (`'unsafe-inline'` remains for the one inline script in the head and Vercel's inline loaders). Web Analytics and Speed Insights load on Vercel builds from same-origin `/_vercel/` paths. No environment variables are needed.

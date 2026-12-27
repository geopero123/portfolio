/* The window: room and hour. Draws only while it is on screen; stills replace it without WebGL or with reduced motion. */
{
const $ = K.$, $$ = K.$$, box = $('[data-win]'), rg = $('[data-range]');
if (box) {
  const cv = $('canvas', box), img = $('img', box), src = $('source', box), root = window.BV.root, phone = matchMedia('(max-width:760px)');
  /* centre and width of the piece of the gorge that every room looks at */
  const CAM = { standard: [.40, .47, .66], suite: [.47, .585, .82], mountain: [.52, .665, .94], family: [.66, .60, .66] }, CAMP = { standard: [.30, .50, .34], suite: [.46, .56, .40], mountain: [.56, .60, .46], family: [.76, .56, .36] };
  const cam = () => (phone.matches ? CAMP : CAM)[window.BV.S.room], btns = $$('[data-hour]');
  let v = null, hour = 0, goal = 0, c = [...cam()], from = [...c], to = [...c], ct = 1, live = false, last = 0, T = 0, touched = false, tour = false, slow = 0, frames = 0, skip = 0;
  const near = () => Math.round(hour), mark = () => { const n = near(); btns.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); rg.style.setProperty('--p', hour / 3) };
  const still = () => { const n = near(), a = `${root}img/view-${n}.webp`, b = `${root}img/view-m-${n}.webp`; if (img.getAttribute('src') !== a) { img.src = a; src.srcset = b } };
  const text = () => { const n = near(), b = btns[n]; rg.setAttribute('aria-valuetext', b.textContent.trim().replace(/\s+/g, ' ')) };
  const apply = () => { rg.value = hour; mark(); text(); if (!v) still() };
  const frame = n => { if (!live) return; requestAnimationFrame(frame); const dt = Math.min(.05, (n - last) / 1000 || .016), raw = n - last; last = n; T += dt; const mv = Math.abs(goal - hour) > .0008, pan = ct < 1;
    if (tour) { hour = Math.min(goal, hour + dt * .22); if (hour >= goal) tour = false; apply() }
    else if (mv) { const d = goal - hour, s = Math.sign(d) * Math.min(Math.abs(d), dt * Math.max(.12, Math.min(1.15, Math.abs(d) * 2.2))); hour += s; if (Math.abs(goal - hour) < .001) hour = goal; apply() }
    if (pan) { ct = Math.min(1, ct + dt / 1.4); const e = ct * ct * (3 - 2 * ct); c = c.map((_, i) => from[i] + (to[i] - from[i]) * e) }
    if (!mv && !pan && !tour && (skip ^= 1)) return;
    v.hour = hour; v.cam = c; v.draw(T); frames++; if (raw > 0 && raw < 400) slow = slow * .92 + raw * .08; if (frames > 40 && slow > 34 && v.scale > .5) { v.scale *= .75; frames = 0; slow = 16 } };
  const go = h => { touched = true; tour = false; goal = K.clamp(h, 0, 3); if (!v) { hour = goal; apply() } };
  btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
  rg.addEventListener('input', () => { touched = true; tour = false; goal = +rg.value; if (!v || Math.abs(goal - hour) < .5) { hour = goal; apply() } });
  rg.addEventListener('change', () => { goal = +rg.value });
  document.addEventListener('verde', () => { const k = cam(); if (k.some((x, i) => Math.abs(x - to[i]) > 1e-4)) { from = [...c]; to = [...k]; ct = 0 } text() });
  const files = () => { const k = phone.matches ? 'tall' : 'wide'; return [`${root}img/window-${k}.webp`, `${root}img/window-${k}-light.webp`] };
  phone.addEventListener('change', async () => { from = to = c = [...cam()]; ct = 1; if (v) await v.wood(...files()) });
  const start = async () => { try { const [w, l] = files(); v = await VIEW.make(cv, { tex: root + 'img/gorge.webp', map: root + 'img/gorge-map.webp', wood: w, light: l }); v.hour = hour; v.cam = c; v.draw(0); cv.classList.add('gl'); cv.addEventListener('webglcontextlost', () => { v = null; live = false; cv.classList.remove('gl'); still() });
      new IntersectionObserver(e => { const on = e[0].isIntersecting && !!v; if (on && !live) { live = true; last = performance.now(); requestAnimationFrame(frame) } else if (!on) live = false }).observe(box);
      /* once, by itself: from the mist to the evening */
      new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(() => { if (!touched && v) { goal = 2; tour = true } }, 1400) } }, { threshold: .7 }).observe(box) } catch (e) { v = null; still(); console.info('window: stills,', e.message) } };
  if (!K.reduced) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); start() } }, { rootMargin: '120% 0px' }).observe(box);
  K.onLang(text); apply();
}
}

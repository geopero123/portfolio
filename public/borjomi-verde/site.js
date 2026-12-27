/* Borjomi Verde, design concept by madebygio.dev */
{
const $ = K.$, $$ = K.$$, t = K.t, root = document.body.dataset.root || '';
const M = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'], ME = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const W = ['კვ', 'ორ', 'სა', 'ოთ', 'ხუ', 'პა', 'შა'], WE = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const R = {
  standard: { p: 150, g: 3, n: ['სტანდარტული', 'Standard double'] },
  suite: { p: 190, g: 3, n: ['ლუქსი', 'Suite'] },
  mountain: { p: 220, g: 3, n: ['ლუქსი მთის ხედით', 'Suite with mountain view'], s: ['მთის ხედით', 'Mountain view'] },
  family: { p: 270, g: 4, n: ['საოჯახო ოთახი', 'Family room'] }
};
const DAY = 864e5, iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, day = s => new Date(s + 'T12:00'), plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x };
const now = L.now(); now.setHours(12, 0, 0, 0);

/* the choice of the guest, kept from page to page */
const S = { a: null, b: null, g: 2, room: 'mountain' };
{ let d = plus(now, 14); while (d.getDay() !== 5) d = plus(d, 1); S.a = d; S.b = plus(d, 2) }
try { const o = JSON.parse(sessionStorage.getItem('verde') || 'null'); if (o && day(o.a) >= now && day(o.b) > day(o.a)) { S.a = day(o.a); S.b = day(o.b); S.g = K.clamp(o.g | 0, 1, 12); if (R[o.room]) S.room = o.room } } catch (e) {}
const keep = () => { try { sessionStorage.setItem('verde', JSON.stringify({ a: iso(S.a), b: iso(S.b), g: S.g, room: S.room })) } catch (e) {} };
const nights = () => Math.round((S.b - S.a) / DAY), gel = n => Math.round(n).toLocaleString('en-US').replace(/,/g, '\u00a0') + '\u00a0₾';
const rooms = r => Math.ceil(S.g / R[r].g), total = r => R[r].p * rooms(r) * nights();
const nn = n => t(`${n} ღამე`, n === 1 ? '1 night' : `${n} nights`), gg = n => t(`${n} სტუმარი`, n === 1 ? '1 guest' : `${n} guests`);
const short = d => t(`${d.getDate()} ${M[d.getMonth()].slice(0, 3)}`, `${d.getDate()} ${ME[d.getMonth()].slice(0, 3)}`) + `<i>${t(W[d.getDay()], WE[d.getDay()])}</i>`;
const range = () => { const a = S.a, b = S.b, m = d => d.getMonth(); return m(a) === m(b) ? t(`${a.getDate()}–${b.getDate()} ${M[m(b)]}`, `${a.getDate()} to ${b.getDate()} ${ME[m(b)]}`) : t(`${a.getDate()} ${M[m(a)]} – ${b.getDate()} ${M[m(b)]}`, `${a.getDate()} ${ME[m(a)]} to ${b.getDate()} ${ME[m(b)]}`) };
const name = r => { const k = rooms(r), n = t(...R[r].n); return k > 1 ? `${k} × ${n}` : n };

/* sunrise, highest sun, sunset and full dark in Borjomi (41.84 N, 43.39 E, UTC+4), minutes of the day */
const sun = d => {
  const n = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / DAY), g = 2 * Math.PI / 365 * (n - 1), q = Math.PI / 180, la = 41.84 * q;
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const de = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  const ha = z => Math.acos((Math.cos(z * q) - Math.sin(la) * Math.sin(de)) / (Math.cos(la) * Math.cos(de))) / q * 4, no = 720 - 4 * 43.39 - eq + 240;
  return [no - ha(90.833), no, no + ha(90.833), no + ha(103)] };
const hm = m => { m = Math.round(m); return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}` };

const draw = () => {
  $$('[data-a]').forEach(e => e.innerHTML = short(S.a)); $$('[data-b]').forEach(e => e.innerHTML = short(S.b)); $$('[data-guests]').forEach(e => e.textContent = S.g);
  $$('[data-g]').forEach(b => b.disabled = +b.dataset.g < 0 ? S.g < 2 : S.g > 11);
  $$('[data-total]').forEach(e => L.num(e, total(S.room), gel)); const low = Math.min(...Object.keys(R).map(total));
  $$('[data-from]').forEach(e => { L.num(e, low, x => t(`${gel(x)}-დან`, `from ${gel(x)}`)) }); $$('[data-nightlab]').forEach(e => e.textContent = `${nn(nights())}, ${gg(S.g)}`);
  $$('[data-nights]').forEach(e => e.textContent = t(`${nn(nights())}, ${gg(S.g)}`, `${nn(nights())}, ${gg(S.g)}`));
  $$('[data-sumtext]').forEach(e => e.textContent = `${name(S.room)}, ${range()}, ${gg(S.g)}`);
  $$('[data-barsum]').forEach(e => e.textContent = t(`${nn(nights())}, ${gel(low)}-დან`, `${nn(nights())} from ${gel(low)}`));
  $$('[data-dates]').forEach(e => e.innerHTML = `${range()} <button type="button" class="lnk" data-cal="a">${t('შეცვალეთ თარიღი', 'Change dates')}</button>`);
  $$('[data-vname]').forEach(e => e.textContent = name(S.room));
  $$('[data-pick]').forEach(e => e.innerHTML = Object.keys(R).map(r => `<label><input type="radio" name="room" value="${r}"${r === S.room ? ' checked' : ''}><span><b>${t(...R[r].n)}</b><small class="num">${gel(R[r].p)}</small></span></label>`).join(''));
  $$('[data-vroom]').forEach(e => e.innerHTML = Object.keys(R).map(r => `<label><input type="radio" name="vroom" value="${r}"${r === S.room ? ' checked' : ''}><span>${t(...(R[r].s || R[r].n))}</span></label>`).join(''));
  $$('[data-sum]').forEach(e => { const r = e.dataset.sum; e.textContent = t(`${nn(nights())}, ${gg(S.g)}: ${gel(total(r))}`, `${gel(total(r))} for ${nn(nights())}, ${gg(S.g)}`) + (rooms(r) > 1 ? t(` (${rooms(r)} ოთახი)`, ` (${rooms(r)} rooms)`) : '') });
  sun(S.a).forEach((m, i) => $$(`[data-clock="${i}"]`).forEach(e => e.textContent = hm(m)));
  keep(); document.dispatchEvent(new Event('verde')) };
const set = o => { Object.assign(S, o); draw() };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-g]'); if (g) { const n = K.clamp(S.g + +g.dataset.g, 1, 12); return set({ g: n, room: n === 4 && S.g === 3 && S.room !== 'family' ? 'family' : S.room }) }
  const k = e.target.closest('[data-take]'); if (k) set({ room: k.dataset.take });
  const c = e.target.closest('[data-cal]'); if (c) { e.preventDefault(); openCal(c) } });
document.addEventListener('change', e => { const n = e.target.name; if (n === 'room' || n === 'vroom') { const v = e.target.value; set({ room: v }); const x = $(`input[name=${n}][value=${v}]`); x && x.focus({ preventScroll: true }) } });

/* rooms as boards of a wall: the one you touch grows wider */
$$('.bd').forEach(b => { const on = () => { if (b.classList.contains('on')) return; $$('.bd').forEach(x => x.classList.toggle('on', x === b)) }; b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on() }); b.addEventListener('focusin', on) });

/* calendar */
let cal, half = null, mon, back;
const month = (y, m) => { const pad = (new Date(y, m, 1, 12).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(); let h = `<table><caption>${t(M[m], ME[m])} ${y}</caption><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map(i => `<th scope="col">${t(W[i], WE[i].slice(0, 2))}</th>`).join('')}</tr></thead><tbody><tr>` + '<td></td>'.repeat(pad);
  for (let i = 1; i <= n; i++) { const d = new Date(y, m, i, 12), a = half || S.a, b = half ? null : S.b, c = [+d === +a && 's a', b && +d === +b && 's b', b && d > a && d < b && 'm'].filter(Boolean).join(' '); if (i > 1 && (i + pad) % 7 === 1) h += '</tr><tr>'; h += `<td class="${c}"><button type="button" data-d="${iso(d)}"${d < now ? ' disabled' : ''} aria-label="${L.date(d)}">${i}</button></td>` }
  return h + '</tr></tbody></table>' };
const paint = () => { const y = mon.getFullYear(), m = mon.getMonth(), x = new Date(y, m + 1, 1); $('.cb', cal).innerHTML = month(y, m) + month(x.getFullYear(), x.getMonth()); $('.ch p', cal).textContent = half ? t('ახლა აირჩიეთ გამგზავრების დღე', 'Now choose your departure') : t('აირჩიეთ ჩამოსვლის დღე', 'Choose your arrival'); $('.cf p', cal).textContent = half ? L.date(half) : `${range()}, ${nn(nights())}`; $('.pv', cal).disabled = mon <= new Date(now.getFullYear(), now.getMonth(), 1) };
function openCal(b) {
  if (!cal) { cal = document.createElement('dialog'); cal.className = 'cal'; document.body.append(cal);
    cal.addEventListener('click', e => { if (e.target === cal) return cal.close(); const x = e.target.closest('button'); if (!x) return; if (x.classList.contains('pv')) { mon.setMonth(mon.getMonth() - 1); paint() } else if (x.classList.contains('nx')) { mon.setMonth(mon.getMonth() + 1); paint() } else if (x.classList.contains('ok')) cal.close();
      else if (x.dataset.d) { const d = day(x.dataset.d); if (!half || d <= half) { half = d; paint() } else { S.a = half; S.b = d > plus(half, 30) ? plus(half, 30) : d; half = null; draw(); paint(); setTimeout(() => cal.close(), 280) } const f = $(`[data-d="${x.dataset.d}"]`, cal); f && f.focus() } });
    cal.addEventListener('close', () => { if (half) { S.a = half; if (S.b <= half) S.b = plus(half, 2); half = null; draw() } if (back) { const q = back.isConnected ? back : $(`[data-cal="${back.dataset.cal}"]`); q && q.focus({ preventScroll: true }) } }) }
  back = b; half = null; mon = new Date(S.a.getFullYear(), S.a.getMonth(), 1);
  cal.innerHTML = `<div><div class="ch"><p></p><span><button type="button" class="pv" aria-label="${t('წინა თვე', 'Previous month')}"></button><button type="button" class="nx" aria-label="${t('შემდეგი თვე', 'Next month')}"></button></span></div><div class="cb"></div><div class="cf"><p></p><button type="button" class="ok btn">${t('მზადაა', 'Done')}</button></div></div>`; if (b.dataset.cal === 'b') half = S.a; paint(); cal.showModal(); const s = $('.s button', cal); s && s.focus() }

/* menu of the phone */
const bg = $('.burger'), mn = $('#menu'), open = v => { mn.hidden = !v; bg.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('lock', v); bg.setAttribute('aria-label', v ? t('დახურვა', 'Close') : t('მენიუ', 'Menu')); if (v) $('a', mn).focus() };
bg.addEventListener('click', () => open(mn.hidden)); mn.addEventListener('click', e => { if (e.target.closest('a')) open(false) });
addEventListener('keydown', e => { if (mn.hidden) return; if (e.key === 'Escape') { open(false); bg.focus() } if (e.key === 'Tab') { const f = [bg, ...$$('a', mn)], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); bg.focus() } } });
addEventListener('resize', () => { if (innerWidth > 1000 && !mn.hidden) open(false) });

/* the request */
const f = $('#f'), done = $('.done');
if (f) { const er = $('.err', f);
  f.addEventListener('submit', e => { e.preventDefault(); const n = f.elements.name, p = f.elements.phone, bad = !n.value.trim() ? n : p.value.replace(/\D/g, '').length < 7 ? p : null; [n, p].forEach(x => x.setAttribute('aria-invalid', x === bad));
    if (bad) { er.hidden = false; er.textContent = bad === n ? t('დაწერეთ სახელი, რომ ვიცოდეთ, ვის ველოდებით.', 'Please write your name, so we know who is coming.') : t('დაწერეთ ნომერი, რომ პასუხი მოგწეროთ.', 'Please write a phone number, so we can answer you.'); bad.focus(); return } er.hidden = true;
    const m = f.elements.msg.value.trim(), sum = `${name(S.room)}, ${range()}, ${nn(nights())}, ${gg(S.g)}`, text = t(`გამარჯობა! მინდა დავჯავშნო: ${sum}. ფასი საიტზე: ${gel(total(S.room))}.`, `Hello! I would like to book: ${sum}. Price on the site: ${gel(total(S.room))}.`) + (m ? ` ${m}` : '') + `\n${n.value.trim()}, ${p.value.trim()}`;
    K.message({ to: t('ბორჯომი ვერდე', 'Borjomi Verde'), text }); done.hidden = false; f.hidden = true;
    done.innerHTML = `<h3>${t('მოთხოვნა მზადაა', 'Your request is ready')}</h3><p class="lead">${K.esc(sum)}, ${gel(total(S.room))}</p><p>${t('ეს სანიმუშო საიტია, ამიტომ არაფერი გაგზავნილა. ნამდვილ საიტზე სასტუმრო იმავე დღეს გიპასუხებთ.', 'This is a sample site, so nothing was sent. On the real site the hotel would answer you the same day.')}</p><button type="button" class="btn2">${t('შეცვალეთ მოთხოვნა', 'Change the request')}</button>`; $('button', done).onclick = () => { done.hidden = true; f.hidden = false; n.focus() } });
  K.onLang(() => er.hidden = true) }
K.onLang(draw);
window.BV = { S, R, set, sun, hm, root };
}

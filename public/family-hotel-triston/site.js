/* Family Hotel Triston, design concept by madebygio.dev */
{
const $ = K.$, $$ = K.$$, t = K.t, root = document.body.dataset.root || '';
const M = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'], ME = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const W = ['კვ', 'ორ', 'სა', 'ოთ', 'ხუ', 'პა', 'შა'], WE = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const R = { double: { p: 130, g: 2, n: ['ორადგილიანი', 'Double'] }, triple: { p: 165, g: 3, n: ['სამადგილიანი', 'Triple'] }, family: { p: 190, g: 3, n: ['საოჯახო ოთახი', 'Family room'] }, twin: { p: 95, g: 2, n: ['ეკონომი, ორი საწოლით', 'Economy twin'] } };
const DAY = 864e5, iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, day = s => new Date(s + 'T12:00'), plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x };
const now = L.now(); now.setHours(12, 0, 0, 0);

/* what the guest has chosen, kept from page to page */
const S = { a: null, b: null, g: 2, room: 'double', day: 'old' };
{ let d = plus(now, 14); while (d.getDay() !== 5) d = plus(d, 1); S.a = d; S.b = plus(d, 3) }
try { const o = JSON.parse(sessionStorage.getItem('triston') || 'null'); if (o && day(o.a) >= now) { S.a = day(o.a); S.b = day(o.b); S.g = o.g; if (R[o.room]) S.room = o.room; if (o.day) S.day = o.day } } catch (e) {}
const keep = () => { try { sessionStorage.setItem('triston', JSON.stringify({ a: iso(S.a), b: iso(S.b), g: S.g, room: S.room, day: S.day })) } catch (e) {} };
const nights = () => Math.round((S.b - S.a) / DAY), gel = n => Math.round(n).toLocaleString('en-US').replace(/,/g, '\u00a0') + '\u00a0₾';
const rooms = r => Math.ceil(S.g / R[r].g), total = r => R[r].p * rooms(r) * nights();
const nn = n => t(`${n} ღამე`, n === 1 ? '1 night' : `${n} nights`), gg = n => t(`${n} სტუმარი`, n === 1 ? '1 guest' : `${n} guests`);
const short = d => t(`${d.getDate()} ${M[d.getMonth()].slice(0, 3)}, ${W[d.getDay()]}`, `${WE[d.getDay()]} ${d.getDate()} ${ME[d.getMonth()].slice(0, 3)}`);
const from = d => d.getMonth(), range = () => { const a = S.a, b = S.b; return from(a) === from(b) ? t(`${a.getDate()}–${b.getDate()} ${M[from(b)]}`, `${a.getDate()} to ${b.getDate()} ${ME[from(b)]}`) : t(`${a.getDate()} ${M[from(a)]} – ${b.getDate()} ${M[from(b)]}`, `${a.getDate()} ${ME[from(a)]} to ${b.getDate()} ${ME[from(b)]}`) };
const name = r => { const k = rooms(r), n = t(...R[r].n); return k > 1 ? `${k} × ${n}` : n };
const fit = r => S.g <= R[r].g;

const draw = () => {
  $$('[data-a]').forEach(e => e.textContent = short(S.a)); $$('[data-b]').forEach(e => e.textContent = short(S.b)); $$('[data-guests]').forEach(e => e.textContent = S.g);
  $$('[data-g]').forEach(b => b.disabled = +b.dataset.g < 0 ? S.g < 2 : S.g > 11);
  $$('[data-total]').forEach(e => L.num(e, total(S.room), gel)); $$('[data-from]').forEach(e => L.num(e, total(S.room), gel));
  $$('[data-sumtext]').forEach(e => e.textContent = `${name(S.room)}, ${nn(nights())}, ${gg(S.g)}`);
  $$('[data-dates]').forEach(e => e.innerHTML = `${range()}, ${gg(S.g)}. <button type="button" class="lnk" data-cal="a">${t('შეცვალეთ', 'Change')}</button>`);
  $$('[data-room]').forEach(li => { const r = li.dataset.room; li.classList.toggle('on', r === S.room); const p = $('[data-price]', li), q = $('[data-ptotal]', li); if (p) p.textContent = gel(R[r].p * (li.dataset.one ? 1 : 1)); if (q) q.textContent = (rooms(r) > 1 ? `${rooms(r)} × ` + t('ოთახი, ', 'rooms, ') : '') + t(`${nn(nights())} ${gel(total(r))}`, `${gel(total(r))} for ${nn(nights())}`) });
  const v = $('[data-view]'); if (v) { const im = $('img', v), s = `${root}img/${S.room}.webp`; if (im.getAttribute('src') !== s) { im.src = s; if (!K.reduced) im.animate([{ transform: 'scale(1.035)' }, { transform: 'none' }], { duration: 900, easing: L.E }) } im.alt = t('სანიმუშო ფოტო: ', 'Sample photo: ') + t(...R[S.room].n); $('[data-vname]', v).textContent = t(...R[S.room].n) }
  $$('[data-pick]').forEach(e => { e.innerHTML = Object.keys(R).map(r => `<label><input type="radio" name="room" value="${r}"${r === S.room ? ' checked' : ''}><span><b>${t(...R[r].n)}</b><small class="num">${gel(R[r].p)}</small></span></label>`).join('') });
  $$('[data-night]').forEach(e => { const [r, n] = e.dataset.night.split(','); e.textContent = gel(R[r].p * n) });
  keep();
};
const set = o => { Object.assign(S, o); draw() };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-g]'); if (g) { const n = K.clamp(S.g + +g.dataset.g, 1, 12); let r = S.room; if (R[r].g === 2 && (n === 3 || n === 5 && S.g === 4)) r = 'triple'; else if (n === 4 && S.g === 3 && r === 'triple') r = 'double'; if (n < 3 && S.g === 3 && r === 'triple') r = 'double'; return set({ g: n, room: r }) }
  const s = e.target.closest('.sel'); if (s) return set({ room: s.closest('[data-room]').dataset.room });
  const k = e.target.closest('[data-take]'); if (k) set({ room: k.dataset.take, g: Math.min(S.g, 12) });
  const c = e.target.closest('[data-cal]'); if (c) openCal(c);
});
document.addEventListener('change', e => { if (e.target.name === 'room') { S.room = e.target.value; const v = e.target.value; draw(); const n = $(`[data-pick] input[value=${v}]`); n && n.focus({ preventScroll: true }) } });
$$('[data-room]').forEach(li => { if (!li.closest('.reg')) return; li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && innerWidth > 1000 && S.room !== li.dataset.room) set({ room: li.dataset.room }) }) });

/* calendar for arrival and departure */
let cal, half = null, mon, back;
const month = (y, m) => { const f = new Date(y, m, 1, 12), pad = (f.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(); let h = `<table><caption>${t(M[m], ME[m])} ${y}</caption><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map(i => `<th scope="col">${t(W[i], WE[i].slice(0, 2))}</th>`).join('')}</tr></thead><tbody><tr>` + '<td></td>'.repeat(pad);
  for (let i = 1; i <= n; i++) { const d = new Date(y, m, i, 12), a = half || S.a, b = half ? null : S.b, c = [+d === +a && 's a', b && +d === +b && 's b', b && d > a && d < b && 'm'].filter(Boolean).join(' '); if (i > 1 && (i + pad) % 7 === 1) h += '</tr><tr>'; h += `<td class="${c}"><button type="button" data-d="${iso(d)}"${d < now ? ' disabled' : ''} aria-label="${L.date(d)}">${i}</button></td>` }
  return h + '</tr></tbody></table>' };
const paint = () => { const y = mon.getFullYear(), m = mon.getMonth(), nx = new Date(y, m + 1, 1); $('.cb', cal).innerHTML = month(y, m) + month(nx.getFullYear(), nx.getMonth()); $('.ch p', cal).textContent = half ? t('ახლა აირჩიეთ გამგზავრების დღე', 'Now choose your departure') : t('აირჩიეთ ჩამოსვლის დღე', 'Choose your arrival'); $('.cf p', cal).textContent = half ? short(half) : `${range()}, ${nn(nights())}`; $('.pv', cal).disabled = mon <= new Date(now.getFullYear(), now.getMonth(), 1) };
function openCal(b) {
  if (!cal) { cal = document.createElement('dialog'); cal.className = 'cal'; document.body.append(cal);
    cal.addEventListener('click', e => { if (e.target === cal) return cal.close(); const x = e.target.closest('button'); if (!x) return; if (x.classList.contains('pv')) { mon.setMonth(mon.getMonth() - 1); paint() } else if (x.classList.contains('nx')) { mon.setMonth(mon.getMonth() + 1); paint() } else if (x.classList.contains('ok')) cal.close();
      else if (x.dataset.d) { const d = day(x.dataset.d); if (!half || d <= half) { half = d; paint() } else { S.a = half; S.b = d > plus(half, 30) ? plus(half, 30) : d; half = null; draw(); paint(); setTimeout(() => cal.close(), 260) } const f = $(`[data-d="${x.dataset.d}"]`, cal); f && f.focus() } });
    cal.addEventListener('close', () => { if (half) { S.a = half; S.b = plus(half, Math.max(1, 2)); half = null; draw() } back && back.isConnected && back.focus({ preventScroll: true }) }) }
  back = b; half = null; mon = new Date(S.a.getFullYear(), S.a.getMonth(), 1);
  cal.innerHTML = `<div><div class="ch"><p></p><span><button type="button" class="pv" aria-label="${t('წინა თვე', 'Previous month')}"></button><button type="button" class="nx" aria-label="${t('შემდეგი თვე', 'Next month')}"></button></span></div><div class="cb"></div><div class="cf"><p></p><button type="button" class="ok btn">${t('მზადაა', 'Done')}</button></div></div>`; paint(); cal.showModal();
  if (b.dataset.cal === 'b') { half = S.a; paint() } const s = $('.s button', cal); s && s.focus();
}
window.TR = { S, R, set, draw, nights, range, nn, gg, name, total, gel, rooms, root };
}

/* Your day from our door: the drawn map, the route and the plan */
{
const $ = K.$, $$ = K.$$, t = K.t, T = window.TR, S = T.S, box = $('[data-map]');
/* w: minutes of the way to the stop, s: minutes there, k: how, at: place on the map */
const D = {
  old: { start: 600, pt: 'city', way: ['5,8 კმ ფეხით', '5.8 km on foot'], sub: ['ზევით საბაგიროთი, უკან მეტროთი', 'up by cable car, home by metro'], st: [
    { at: 'metekhi', w: 31, s: 20, n: ['მეტეხის ტაძარი', 'Metekhi church'], d: ['ხედი მდინარესა და ძველ ქალაქზე', 'the river and the old town below'] },
    { at: 'upper', w: 16, s: 35, n: ['ნარიყალა', 'Narikala hill'], d: ['საბაგიროთი რიყის პარკიდან', 'by cable car from Rike Park'] },
    { at: 'baths', w: 15, s: 75, n: ['აბანოთუბანი', 'Bath quarter'], d: ['ჩანჩქერი და სადილი', 'the waterfall and lunch'] },
    { at: 'sioni', w: 8, s: 50, n: ['სიონის უბანი', 'Lanes around Sioni'], d: ['აივნები, ეზოები, ყავა', 'balconies, courtyards, coffee'] },
    { at: 'libmetro', w: 12, s: 0, n: ['თავისუფლების მოედანი', 'Liberty Square'], d: ['აქედან მეტროთი უკან', 'the metro takes you home'] }], home: 20 },
  wine: { start: 1080, pt: 'city', way: ['2,1 კმ ფეხით', '2.1 km on foot'], sub: ['დანარჩენი მეტროთი, სამი გაჩერება', 'the rest by metro, three stops'], st: [
    { at: 'isani', w: 7, s: 0, n: ['მეტრო „ისანი“', 'Isani metro'], d: ['ღიაა შუაღამემდე', 'runs until midnight'] },
    { at: 'libmetro', w: 11, s: 0, n: ['თავისუფლების მოედანი', 'Liberty Square'], d: ['მესამე გაჩერება', 'the third stop'] },
    { at: 'sololaki', w: 8, s: 165, n: ['სოლოლაკი', 'Sololaki'], d: ['ღვინის ბარები ძველ სახლებსა და სარდაფებში', 'wine bars in old houses and cellars'] }], home: 26 },
  baths: { start: 570, pt: 'city', way: ['6,4 კმ ფეხით', '6.4 km on foot'], sub: ['ან ტაქსით პირდაპირ აბანომდე', 'or a taxi straight to the baths'], st: [
    { at: 'baths', w: 37, s: 75, n: ['გოგირდის აბანო', 'Sulphur bath'], d: ['ოთახი წინა დღეს დაჯავშნეთ', 'book the private room a day before'] },
    { at: 'falls', w: 6, s: 20, n: ['ლეღვთახევის ჩანჩქერი', 'Leghvtakhevi waterfall'], d: ['ხიდებით, ხევის გავლით', 'over the bridges of the gorge'] },
    { at: 'baths', w: 6, s: 60, off: 1, n: ['სადილი აბანოთუბანში', 'Lunch by the baths'], d: ['აბანოს შემდეგ ყველას შია', 'you will be hungry after the bath'] }], home: 37 },
  trip: { start: 570, pt: 'trip', way: ['67 კმ მანქანით', '67 km by car'], sub: ['გზაში სულ საათი და 20 წუთი', 'an hour and 20 minutes of driving in all'], st: [
    { at: 'jvari', w: 31, s: 45, n: ['ჯვრის მონასტერი', 'Jvari monastery'], d: ['აქ არაგვი მტკვარს უერთდება', 'where two rivers meet'] },
    { at: 'sveti', w: 16, s: 75, n: ['სვეტიცხოველი', 'Svetitskhoveli'], d: ['ტაძარი და მცხეთის ძველი ქუჩები', 'the cathedral and old Mtskheta'] },
    { at: 'sveti', w: 5, s: 60, off: 1, n: ['სადილი მცხეთაში', 'Lunch in Mtskheta'], d: ['და მერე უკან, თბილისში', 'and then home'] }], home: 34 }
};
/* side of the label for every place, desktop and phone */
const SIDE = { n: { door: 't', metekhi: 'r', upper: 'l', baths: 'r', sioni: 'l', libmetro: 'r', isani: 'b', sololaki: 'r', falls: 'b' }, w: { door: 'r', metekhi: 'r', upper: 'l', baths: 'l', sioni: 'r', libmetro: 'l', isani: 'l', sololaki: 'l', falls: 'r' }, d: { door: 'b', jvari: 't', sveti: 'b' }, p: { door: 'r', jvari: 'r', sveti: 'l' } };
if (box) {
  const V = { n: [2400, 1067], w: [1000, 1680], d: [2400, 1067], p: [1000, 1680] }, svg = $('[data-route]', box), marks = $('[data-marks]', box), phone = matchMedia('(max-width:760px)');
  let start = {}, first = true;
  const hm = m => { m = Math.round(m / 5) * 5; return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}` };
  const plan = () => { const d = D[S.day]; let m = start[S.day] ?? d.start; $('[data-start]').textContent = hm(m); const L0 = [];
    d.st.forEach(s => { m += s.w; L0.push({ ...s, t: m }); m += s.s }); m += d.home;
    $('[data-stops]').innerHTML = L0.map((s, i) => `<li style="--i:${i}"><i>${i + 1}</i><b class="num">${hm(s.t)}</b><span>${t(...s.n)}</span><small>${t(...s.d)}</small></li>`).join('') + `<li class="hm" style="--i:${L0.length}"><i>11</i><b class="num">${hm(m)}</b><span>${t('დაბრუნება სასტუმროში', 'Back at our door')}</span><small>${S.day === 'wine' ? t('მიმღები ღიაა', 'the reception is open') : t('დრო დასასვენებლად', 'time to rest')}</small></li>`;
    $('[data-stops]').style.setProperty('--n', L0.length + 1); return L0 };
  const map = anim => { const d = D[S.day], ph = phone.matches, md = d.pt === 'trip' ? (ph ? 'p' : 'd') : (ph ? 'w' : 'n'), m = MAPS[md], [w, h] = V[md], r = m.r[S.day];
    box.dataset.show = d.pt; svg.setAttribute('viewBox', `0 0 ${w} ${h}`); const u = w / (box.querySelector('.mi').offsetWidth || w);
    svg.innerHTML = `<defs>${r.map((x, i) => `<mask id="rm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><path d="${x[1]}" pathLength="1" class="dr" fill="none" stroke="#fff" stroke-width="${26 * u}" stroke-linejoin="round" stroke-linecap="round"/></mask>`).join('')}</defs>` + r.map((x, i) => `<g mask="url(#rm${i})" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${x[1]}" stroke="#fff" stroke-width="${(x[0] === 'foot' || x[0] === 'car' ? 9.5 : 8.5) * u}"/><path d="${x[1]}" stroke="#0b7470" stroke-width="${(x[0] === 'foot' || x[0] === 'car' ? 5 : 4) * u}"${x[0] === 'metro' || x[0] === 'cable' ? ` stroke-dasharray="${.1 * u} ${8 * u}"` : ''}/></g>`).join('');
    const P = $$('.dr', svg), len = P.map(p => p.getTotalLength()), all = len.reduce((a, b) => a + b, 0); let T0 = 120;
    P.forEach((p, i) => { const ms = Math.max(160, 2600 * len[i] / all); if (anim && !K.reduced) p.animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: ms, delay: T0, fill: 'backwards', easing: 'linear' }); T0 += ms });
    const pos = k => `left:${(m.pt[k][0] / w * 100).toFixed(2)}%;top:${(m.pt[k][1] / h * 100).toFixed(2)}%`;
    const grp = []; d.st.forEach((s, i) => { const g = grp.find(x => x.at === s.at); g ? g.n.push(i + 1) : grp.push({ at: s.at, n: [i + 1], s }) });
    marks.innerHTML = grp.map(g => `<span class="mk ${SIDE[md][g.at] || 'r'}" style="${pos(g.at)}"><i>${g.n.join(', ')}</i><b>${t(...g.s.n)}</b></span>`).join('') + `<span class="mk hm ${SIDE[md].door}" style="${pos('door')}"><i>11</i><b>${t('აქ ვართ', 'Our door')}</b></span>`;
    $('[data-way]').textContent = t(...d.way); $('[data-waysub]').textContent = t(...d.sub) };
  const all = anim => { plan(); map(anim) };
  $$('.tabs input').forEach(i => { i.checked = i.value === S.day; i.addEventListener('change', () => { S.day = i.value; T.draw(); all(true) }) });
  $$('[data-t]').forEach(b => b.addEventListener('click', () => { const v = K.clamp((start[S.day] ?? D[S.day].start) + +b.dataset.t, S.day === 'wine' ? 960 : 420, S.day === 'wine' ? 1200 : 840); start[S.day] = v; plan() }));
  K.onLang(() => all(false)); let ow = 0; new ResizeObserver(() => { const w = Math.round(box.offsetWidth); if (w !== ow) { ow = w; map(false) } }).observe(box);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && first) { first = false; o.disconnect(); map(true) } }, { threshold: .35 }).observe(box);
  $$('[data-goday]').forEach(a => a.addEventListener('click', () => { S.day = a.dataset.goday; $(`.tabs input[value=${S.day}]`).checked = true; T.draw(); all(true) }));
}
/* menu */
const bg = $('.burger'), mn = $('#menu'), open = v => { mn.hidden = !v; bg.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('lock', v); bg.setAttribute('aria-label', v ? t('დახურვა', 'Close') : t('მენიუ', 'Menu')); if (v) $('a', mn).focus() };
bg.addEventListener('click', () => open(mn.hidden)); mn.addEventListener('click', e => { if (e.target.closest('a')) open(false) });
addEventListener('keydown', e => { if (mn.hidden) return; if (e.key === 'Escape') { open(false); bg.focus() } if (e.key === 'Tab') { const f = [bg, ...$$('a', mn)], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); bg.focus() } } });
addEventListener('resize', () => { if (innerWidth > 1000 && !mn.hidden) open(false) });
/* the request */
const f = $('#f'), done = $('.done'), er = $('.err', f), DN = { old: ['ძველი ქალაქი', 'old town'], wine: ['ღვინის ბარები', 'wine bars'], baths: ['გოგირდის აბანოები', 'sulphur baths'], trip: ['მცხეთა', 'Mtskheta'] };
let touched = false; $$('.tabs input').forEach(i => i.addEventListener('change', () => touched = true));
f.addEventListener('submit', e => { e.preventDefault(); const n = f.elements.name, p = f.elements.phone, bad = !n.value.trim() ? n : p.value.replace(/\D/g, '').length < 7 ? p : null; [n, p].forEach(x => x.setAttribute('aria-invalid', x === bad));
  if (bad) { er.hidden = false; er.textContent = bad === n ? t('დაწერეთ სახელი, რომ ვიცოდეთ, ვის ველოდებით.', 'Please write your name, so we know who is coming.') : t('დაწერეთ ნომერი, რომ პასუხი მოგწეროთ.', 'Please write a phone number, so we can answer.'); bad.focus(); return } er.hidden = true;
  const m = f.elements.msg.value.trim(), text = t(`გამარჯობა! მინდა დავჯავშნო: ${T.name(S.room)}, ${T.range()}, ${T.nn(T.nights())}, ${T.gg(S.g)}. ფასი საიტზე: ${T.gel(T.total(S.room))}.`, `Hello! I would like to book: ${T.name(S.room)}, ${T.range()}, ${T.nn(T.nights())}, ${T.gg(S.g)}. Price on the site: ${T.gel(T.total(S.room))}.`) + (touched ? t(` გვაინტერესებს: ${DN[S.day][0]}.`, ` We come for: ${DN[S.day][1]}.`) : '') + (m ? ` ${m}` : '') + `\n${n.value.trim()}, ${p.value.trim()}`;
  K.message({ to: 'Family Hotel Triston', text });
  done.hidden = false; f.hidden = true; done.innerHTML = `<h3>${t('თქვენი მოთხოვნა მზადაა', 'Your request is ready')}</h3><p>${K.esc(t(`${T.name(S.room)}, ${T.range()}, ${T.gg(S.g)}, ${T.gel(T.total(S.room))}`, `${T.name(S.room)}, ${T.range()}, ${T.gg(S.g)}, ${T.gel(T.total(S.room))}`))}</p><p>${t('ეს სანიმუშო საიტია, ამიტომ არაფერი გაგზავნილა. ნამდვილ საიტზე ამ მოთხოვნას სასტუმრო იმავე დღეს უპასუხებს.', 'This is a sample site, so nothing was sent. On the real site the hotel answers this request the same day.')}</p><button type="button" class="btn2">${t('შეცვალეთ მოთხოვნა', 'Change the request')}</button>`; $('button', done).onclick = () => { done.hidden = true; f.hidden = false; n.focus() } });
K.onLang(() => { T.draw(); er.hidden = true });
}

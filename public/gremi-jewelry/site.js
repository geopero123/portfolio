/* Gremi concept: prices, weights, dates and the parts used on more than one page.
   Metal prices: melt value per gram in Georgia on 27 December 2026 (meltvalue.com). Work, stones, engraving and days are samples. */
const {$, $$} = K, G = {day: '27.12.2026'};
G.metals = {
  y585: {ka: 'ყვითელი ოქრო 585', en: 'Yellow gold 585', gen: 'ყვითელი ოქროსგან', p: 176.83, d: 13.1, gold: 1, kp: 'ოქრო 585', ep: 'gold 585'},
  w585: {ka: 'თეთრი ოქრო 585', en: 'White gold 585', p: 176.83, d: 12.9, gold: 1, kp: 'ოქრო 585', ep: 'gold 585'},
  r585: {ka: 'ვარდისფერი ოქრო 585', en: 'Rose gold 585', p: 176.83, d: 13.1, gold: 1, kp: 'ოქრო 585', ep: 'gold 585'},
  y750: {ka: 'ყვითელი ოქრო 750', en: 'Yellow gold 750', p: 226.7, d: 15.4, gold: 1, kp: 'ოქრო 750', ep: 'gold 750'},
  s925: {ka: 'ვერცხლი 925', en: 'Silver 925', p: 3.28, d: 10.36, gold: 0, kp: 'ვერცხლი 925', ep: 'silver 925'}
};
G.shapes = {dome: ['მრგვალი', 'Rounded'], flat: ['ბრტყელი', 'Flat'], bevel: ['ირიბი კიდე', 'Bevelled edge']};
G.fins = {gloss: ['პრიალა', 'Polished'], satin: ['მქრქალი', 'Satin'], hammer: ['ნაჭედი', 'Hammered']};
G.stones = {0: ['უთვლოდ', 'No stone'], 1: ['ერთი', 'One'], 5: ['ხუთი', 'Five']};
G.nm = x => K.t(x.ka, x.en); G.tt = a => K.t(a[0], a[1]);
G.n = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
G.dec = (n, k = 1) => K.t(n.toFixed(k).replace('.', ','), n.toFixed(k));
G.size = n => K.t(String(n).replace('.', ','), String(n));
const r10 = n => Math.round(n / 10) * 10;
G.lari = n => G.n(n) + '\u00a0₾';
G.span = ([a, b]) => G.n(a) + '–' + G.n(b) + '\u00a0₾';
G.dd = n => K.t(n + ' დღე', n === 1 ? '1 day' : n + ' days');
/* the pair ------------------------------------------------------------- */
G.def = () => ({m: 'y585', shape: 'dome', w: 4, fin: 'gloss', st: 0, txt: '', a: 16.5, b: 20, wd: null});
G.T = 1.6; /* thickness of the band in mm */
G.area = s => {const w = s.w, t = G.T; return s.shape === 'dome' ? w * t * (1 - .52 / 3) : s.shape === 'bevel' ? w * t - .184 * w * w / 4 : w * t * .985};
G.gram = (s, d) => G.area(s) * Math.PI * (d + G.T) * G.metals[s.m].d / 1000;
/* what the pair costs, line by line: metal with 8 % loss in working, making, extras */
G.bill = s => {
  const M = G.metals[s.m], g = G.gram(s, s.a) + G.gram(s, s.b), L = [];
  L.push({k: 'metal', v: g * 1.08 * M.p, g});
  L.push({k: 'work', v: M.gold ? 840 : 260});
  if (s.shape === 'bevel') L.push({k: 'bevel', v: 50});
  if (s.fin === 'hammer') L.push({k: 'hammer', v: 60}); if (s.fin === 'satin') L.push({k: 'satin', v: 30});
  if (s.st) L.push({k: 'stone', v: s.st === 1 ? 140 : 480});
  if (s.txt.trim()) L.push({k: 'text', v: 60});
  const sum = L.reduce((a, x) => a + x.v, 0); return {L, g, sum, r: [r10(sum * .95), r10(sum * 1.07)]};
};
G.days = s => 12 + (s.st ? 3 : 0) + (s.fin === 'hammer' ? 1 : 0) + (s.txt.trim() ? 1 : 0);
/* other pieces, for the quick start and the price list ------------------- */
G.items = {
  pair: {ka: 'საქორწინო ბეჭდები, წყვილი', en: 'Wedding rings, a pair', sh: ['საქორწინო წყვილი', 'Wedding pair'], days: 12, opt: ['სიგანე', 'Width'], list: [3, 4, 5, 6].map(w => [w + ' მმ', w + ' mm']), i: 1},
  eng: {ka: 'ნიშნობის ბეჭედი', en: 'Engagement ring', days: 14, opt: ['თვალი', 'Stone'], list: [['თვლის გარეშე', 'Without a stone'], ['ფიანიტი', 'Cubic zirconia'], ['ბრილიანტი 0,10 კარატი', 'Diamond 0.10 ct'], ['ბრილიანტი 0,30 კარატი', 'Diamond 0.30 ct']], add: [0, 60, 650, 2400], g: 3, work: [320, 620], i: 1},
  pend: {ka: 'გულსაკიდი', en: 'Pendant', days: 7, opt: ['ზომა', 'Size'], list: [['პატარა', 'Small'], ['საშუალო', 'Medium'], ['დიდი', 'Large']], gs: [1.5, 3, 5], work: [120, 260], i: 0},
  ear: {ka: 'საყურე', en: 'Earrings', days: 9, opt: ['ზომა', 'Size'], list: [['პატარა', 'Small'], ['საშუალო', 'Medium'], ['დიდი', 'Large']], gs: [2, 3.5, 6], work: [150, 320], i: 0},
  size: {ka: 'ზომის შეცვლა', en: 'Ring resizing', days: 2, opt: ['რამდენით?', 'By how much?'], list: [['ორ ზომამდე', 'Up to two sizes'], ['ორ ზომაზე მეტით', 'More than two sizes']], fix: [[[40, 70], [70, 130]], [[80, 160], [110, 220]]], i: 0},
  fix: {ka: 'შეკეთება', en: 'Repair', days: 3, opt: ['რა დაემართა?', 'What happened?'], list: [['დაკაწრულია', 'It is scratched'], ['მოღუნულია', 'It is bent'], ['ძეწკვი გაწყდა', 'The chain broke'], ['თვალი ამოვარდა', 'A stone fell out']], fix: [[[30, 50], [40, 70]], [[50, 90], [80, 150]], [[40, 70], [60, 110]], [[50, 100], [80, 160]]], dl: [1, 3, 2, 3], i: 0}
};
G.price = (o, m, i) => {
  const x = G.items[o], M = G.metals[m], g = M.gold;
  if (o === 'pair') return G.bill({...G.def(), m, w: 3 + i}).r;
  if (x.fix) return x.fix[i][g];
  const v = (x.gs ? x.gs[i] : x.g * M.d / 13.1) * 1.08 * M.p + x.work[g] + (x.add ? x.add[i] : 0); return [r10(v * .95), r10(v * 1.08)];
};
G.pd = (o, i) => G.items[o].dl ? G.items[o].dl[i] : G.items[o].days + (o === 'eng' && i ? 2 : 0);
G.low = o => o === 'pair' ? G.price('pair', 'y585', 0)[0] : o === 'eng' ? G.price('eng', 'y585', 0)[0] : G.price(o, 's925', 0)[0];
G.from = n => K.t(G.lari(n) + '-დან', 'from ' + G.lari(n));
/* dates ------------------------------------------------------------------ */
const MON = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'], MEN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
G.today = () => {const d = L.now(); d.setHours(0, 0, 0, 0); return d};
G.add = (d, n) => {const x = new Date(d); x.setDate(x.getDate() + n); return x};
G.iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
G.dm = d => K.t(d.getDate() + '\u00a0' + MON[d.getMonth()], d.getDate() + '\u00a0' + MEN[d.getMonth()]);
G.diff = (a, b) => Math.round((b - a) / 864e5);
/* what the visitor has chosen travels between the pages ------------------- */
G.s = G.def(); G.pick = null; /* pick: {o, m, i} from the quick start or a card, or {pair:true} from the composer */
G.save = () => {try {sessionStorage.setItem('gremi', JSON.stringify({s: G.s, pick: G.pick}))} catch (e) {}};
G.load = () => {try {const j = JSON.parse(sessionStorage.getItem('gremi') || 'null'); if (j && G.metals[j.s.m]) {G.s = {...G.def(), ...j.s}; G.pick = j.pick}} catch (e) {}
  const o = new URLSearchParams(location.search).get('o'); if (G.items[o]) G.pick = {o, m: G.items[o].fix || o === 'pend' || o === 'ear' ? 's925' : 'y585', i: G.items[o].i}};
G.lines = () => {
  const p = G.pick; if (!p) return null;
  if (p.pair) {
    const s = G.s, b = G.bill(s);
    return {t: K.t('საქორწინო ბეჭდები, წყვილი', 'Wedding rings, a pair'), d: [G.nm(G.metals[s.m]), K.t(`${G.tt(G.shapes[s.shape])}, ${G.size(s.w)} მმ`, `${G.tt(G.shapes[s.shape]).toLowerCase()}, ${s.w} mm`), G.tt(G.fins[s.fin]).toLowerCase(), s.st ? K.t(s.st === 1 ? 'ერთი თვალი' : 'ხუთი თვალი', s.st === 1 ? 'one stone' : 'five stones') : '', K.t(`ზომები ${G.size(s.a)} და ${G.size(s.b)}`, `sizes ${s.a} and ${s.b}`), s.txt.trim() ? K.t(`გრავირება „${s.txt.trim()}“`, `engraving “${s.txt.trim()}”`) : '', s.wd ? K.t('ქორწილი: ', 'wedding: ') + G.dm(new Date(s.wd + 'T00:00')) : ''].filter(Boolean).join(', '), r: G.span(b.r)};
  }
  const x = G.items[p.o]; return {t: G.nm(x), d: G.nm(G.metals[p.m]) + ', ' + G.tt(x.list[p.i]).toLowerCase(), r: G.span(G.price(p.o, p.m, p.i))};
};
/* phone menu */
{
  const d = $('#menu'), b = $('#mb');
  b.addEventListener('click', () => {d.showModal(); b.setAttribute('aria-expanded', 'true')});
  d.addEventListener('close', () => {b.setAttribute('aria-expanded', 'false'); b.focus()});
  d.addEventListener('click', e => {if (e.target.closest('[data-close],a')) d.close()});
}
const opts = (el, list, cur) => {el.innerHTML = list.map(([v, t]) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${t}</option>`).join('')};
/* quick start: the ring tray under the first photo ------------------------ */
G.quick = () => {
  const f = $('#qs'); if (!f) return; let o = 'pair', i = 1, m = 'y585';
  const up = () => {
    const x = G.items[o]; $('#qs-l').textContent = G.tt(x.opt); opts($('#qs-i'), x.list.map((a, k) => [k, G.tt(a)]), i);
    const p = G.price(o, m, i); L.num($('#qs-a'), p[0], G.n); L.num($('#qs-b'), p[1], G.n); $('#qs-d').textContent = K.t('მზად იქნება ' + G.pd(o, i) + ' დღეში', 'Ready in ' + G.dd(G.pd(o, i)));
  };
  K.onLang(() => {opts($('#qs-o'), Object.entries(G.items).map(([k, x]) => [k, x.sh ? G.tt(x.sh) : G.nm(x)]), o); up()});
  $('#qs-o').addEventListener('change', e => {o = e.target.value; i = G.items[o].i; up()});
  $('#qs-i').addEventListener('change', e => {i = +e.target.value; up()});
  f.addEventListener('change', e => {if (e.target.name === 'qm') {m = e.target.value; up()}});
  $('#qs-go').addEventListener('click', () => {if (o === 'pair') {G.s = {...G.def(), wd: G.s.wd, m, w: 3 + i}; G.pick = {pair: true}; G.onpair && G.onpair()} else G.pick = {o, m, i}; G.save(); G.show()});
};
/* the chosen piece above the form ------------------------------------------ */
G.show = () => {
  $$('[data-pick]').forEach(e => {const l = G.lines(); e.hidden = !l; if (l) e.innerHTML = `<div><b>${K.esc(l.t)}</b><p>${K.esc(l.d)}</p></div><div class="pr"><b>${l.r}</b><button type="button" data-drop>${K.t('მოხსნა', 'Remove')}</button></div>`});
  $$('[data-what]').forEach(e => e.hidden = !!G.pick);
};
G.form = () => {
  const f = $('#f'); if (!f) return;
  const day = L.days($('#f-d'), {name: 'fd', start: L.now().getHours() >= 18 ? 1 : 0, count: 7}); let o = 'pair';
  K.onLang(() => {opts($('#f-o'), Object.entries(G.items).map(([k, x]) => [k, G.nm(x)]), o); G.show()});
  $('#f-o').addEventListener('change', e => o = e.target.value);
  f.addEventListener('click', e => {if (e.target.closest('[data-drop]')) {G.pick = null; G.save(); G.show()}});
  f.addEventListener('submit', e => {e.preventDefault(); const l = G.lines(), v = $('#f-x').value.trim();
    K.message({to: K.t('გრემი', 'Gremi'), text: [K.t('გამარჯობა! მინდა ვიზიტის დაჯავშნა.', 'Hello! I would like to book a visit.'), l ? `${l.t}: ${l.d}. ${K.t('საორიენტაციო ფასი', 'Estimated price')} ${l.r}` : K.t('მაინტერესებს: ', 'I am interested in: ') + G.nm(G.items[o]), K.t('დრო: ', 'Time: ') + day.text + ', ' + $('#f-t').value, v, $('#f-n').value.trim() + ', ' + $('#f-p').value.trim()].filter(Boolean).join('\n')})});
};
/* ring size: from a string (length) or from a ring you own (inner width) ---- */
G.sizer = () => {
  const z = $('#sz'); if (!z) return; let how = 'str'; const len = {str: 54.5, dia: 17.5}, r = $('#sz-r');
  const up = () => {
    const d = how === 'str' ? len.str / Math.PI : len.dia, s = Math.round(d * 2) / 2;
    $('#sz-v').textContent = K.t(G.dec(len[how]) + ' მმ', len[how].toFixed(1) + ' mm'); $('#sz-s').textContent = G.size(s);
    $('#sz-e').textContent = K.t(`ევროპული ${Math.round(s * Math.PI)}, ამერიკული ${G.size(Math.round((s - 11.63) / .8128 * 2) / 2)}`, `EU ${Math.round(s * Math.PI)}, US ${Math.round((s - 11.63) / .8128 * 2) / 2}`);
    z.style.setProperty('--s', (s - 14.5) / 9);
  };
  const set = () => {const st = how === 'str'; r.min = st ? 47 : 15; r.max = st ? 72.5 : 23; r.step = st ? .5 : .1; r.value = len[how];
    $('#sz-lab').textContent = st ? K.t('ძაფის სიგრძე', 'Length of the string') : K.t('ბეჭდის შიდა სიგანე', 'Inner width of the ring');
    $$('[data-how]', z).forEach(e => e.hidden = e.dataset.how !== how); up()};
  r.addEventListener('input', () => {len[how] = +r.value; up()});
  z.addEventListener('change', e => {if (e.target.name === 'how') {how = e.target.value; set()}}); K.onLang(set);
};
/* questions */
$$('.qa').forEach(d => d.addEventListener('toggle', () => {if (d.open) $$('.qa[open]', d.parentElement).forEach(x => {if (x !== d) x.open = false})}));
/* compose the pair ---------------------------------------------------------- */
G.composer = () => {
  const box = $('#pair'); if (!box) return;
  const cv = $('#p-cv'), im = $('#p-im'), EX = 'ნინო და ლუკა'; let R3 = null, near = false, touched = !!G.s.txt.trim(), tm = 0;
  const s = () => G.s, seg = {};
  const ring = () => {if (!near) return; if (!R3) {im.src = im.src.replace(/pair-\w+/, 'pair-' + s().m); return}
    const x = s(); R3.draw({metal: x.m, shape: x.shape, finish: x.fin, width: x.w, thick: G.T, a: Math.min(x.a, x.b), b: Math.max(x.a, x.b), stones: x.st, text: x.txt.trim() || (touched ? '' : EX)})};
  const later = ms => {clearTimeout(tm); tm = setTimeout(ring, ms)};
  const LAB = {metal: ['ლითონი', 'Metal'], work: ['ორი ბეჭდის დამზადება', 'Making the two rings'], bevel: ['ირიბი კიდე', 'Bevelled edge'], hammer: ['ნაჭედი ზედაპირი', 'Hammered surface'], satin: ['მქრქალი ზედაპირი', 'Satin surface'], stone: ['თვალი და ჩასმა', 'Stone and setting'], text: ['გრავირება ორივე ბეჭედზე', 'Engraving in both rings']};
  const out = (quick) => {
    const x = s(), b = G.bill(x), M = G.metals[x.m], T = G.today(), days = G.days(x), rd = G.add(T, days);
    $('#p-wv').textContent = K.t(G.size(x.w) + ' მმ', x.w + ' mm');
    $('#p-mn').textContent = G.nm(M);
    L.num($('#p-g'), b.g, v => G.dec(v)); L.num($('#p-a'), b.r[0], G.n); L.num($('#p-b'), b.r[1], G.n);
    $('#p-rd').textContent = G.dm(rd); $('#p-mini').textContent = G.span(b.r);
    let w = K.t(`თუ დღეს შეუკვეთავთ. დამზადებას ${days} დღე სჭირდება.`, `If you order today. Making takes ${days} days.`), bad = false;
    if (x.wd) {const D = new Date(x.wd + 'T00:00'), left = G.diff(rd, D), last = G.add(D, -days - 7); bad = left < 0;
      w = bad ? K.t('ამ თარიღამდე ჩვეულებრივ ვეღარ ვასწრებთ. დაგვირეკეთ, იქნებ მოვახერხოთ.', 'This is normally too soon. Call us and we will see what can be done.') : left < 7 ? K.t(`ქორწილამდე დარჩება ${left} დღე. მოსინჯვისთვის ცოტაა, დღესვე დაგვირეკეთ.`, `That leaves ${left} days before the wedding. Little time for a fitting, so call us today.`) : K.t(`ქორწილამდე ${left} დღე დარჩება. შეკვეთის ბოლო დღეა ${G.dm(last)}.`, `${left} days before the wedding. The last day to order is ${G.dm(last)}.`)}
    $('#p-rn').textContent = w; $('#p-rn').classList.toggle('bad', bad);
    const bl = $('#bill'); if (bl) {
      bl.innerHTML = b.L.map(l => `<li><span>${l.k === 'metal' ? K.t(`${M.kp}, ${G.dec(l.g)} გ`, `${M.ep[0].toUpperCase() + M.ep.slice(1)}, ${G.dec(l.g)} g`) + `<small>${K.t(`1 გ = ${G.dec(M.p, 2)} ₾, დამუშავებისას იკარგება 8%`, `1 g = ${M.p.toFixed(2)} ₾, plus 8% lost in working`)}</small>` : G.tt(LAB[l.k])}</span><b>${G.lari(l.v)}</b></li>`).join('');
      $('#bill-s').textContent = G.span(b.r); $('#bill-t').textContent = `${G.nm(M)}, ${G.tt(G.shapes[x.shape]).toLowerCase()}, ${K.t(G.size(x.w) + ' მმ', x.w + ' mm')}`}
    if (!quick) later(30);
  };
  const sizes = Array.from({length: 17}, (_, i) => 15 + i / 2);
  const dates = () => {const T = G.today(), D = s().wd ? new Date(s().wd + 'T00:00') : null, ms = Array.from({length: 15}, (_, i) => new Date(T.getFullYear(), T.getMonth() + i, 1));
    opts($('#p-mo'), [['', K.t('თვე', 'Month')], ...ms.map(d => [d.getFullYear() + '-' + (d.getMonth() + 1), (m => d.getFullYear() !== T.getFullYear() ? m.slice(0, 3) + ' ' + d.getFullYear() : m)(K.t(MON[d.getMonth()], MEN[d.getMonth()]))])], D ? D.getFullYear() + '-' + (D.getMonth() + 1) : '');
    opts($('#p-dy'), [['', K.t('დღე', 'Day')], ...Array.from({length: 31}, (_, i) => [i + 1, i + 1])], D ? D.getDate() : '')};
  const date = () => {const m = $('#p-mo').value, d = +$('#p-dy').value; if (!m || !d) {s().wd = null; return} const [y, k] = m.split('-').map(Number), D = new Date(y, k - 1, Math.min(d, new Date(y, k, 0).getDate())); s().wd = D < G.today() ? null : G.iso(D)};
  const fill = () => {
    $$('input[name=pm]', box).forEach(e => e.checked = e.value === s().m); $('#p-w').value = s().w; $('#p-t').value = s().txt;
    for (const [n, k] of [['ps', 'shape'], ['pf', 'fin'], ['pt', 'st']]) {$$(`input[name=${n}]`, box).forEach(e => e.checked = e.value === String(s()[k])); seg[n] && seg[n].mv()}
    opts($('#p-sa'), sizes.map(v => [v, G.size(v)]), s().a); opts($('#p-sb'), sizes.map(v => [v, G.size(v)]), s().b); dates(); out()};
  $$('.seg', box).forEach(e => seg[$('input', e).name] = L.seg(e));
  box.addEventListener('input', e => {const t = e.target, v = t.value, x = s();
    if (t.name === 'pm') x.m = v; else if (t.name === 'ps') x.shape = v; else if (t.name === 'pf') x.fin = v; else if (t.name === 'pt') x.st = +v;
    else if (t.id === 'p-w') {x.w = +v; out(1); later(70); return} else if (t.id === 'p-t') {touched = true; x.txt = v.slice(0, 22); out(1); later(160); return}
    else if (t.id === 'p-sa') x.a = +v; else if (t.id === 'p-sb') x.b = +v; else if (t.id === 'p-mo' || t.id === 'p-dy') date();
    out(!['pm', 'ps', 'pf', 'pt', 'p-sa', 'p-sb'].includes(t.name || t.id))});
  $('#p-go').addEventListener('click', () => {G.pick = {pair: true}; G.save(); G.show()});
  G.onpair = fill; K.onLang(fill);
  /* the bands are drawn when the section comes near; the baked picture is there from the start */
  new IntersectionObserver((e, o) => {if (!e[0].isIntersecting) return; o.disconnect(); near = true; document.fonts.load('500 40px "Katagami Serif"', 'ნინო12').catch(() => {}).then(() => {R3 = Rings.make(cv); ring()})}, {rootMargin: '900px'}).observe(box);
};
/* true size on the screen: first set the scale with a bank card ----------------- */
G.gauge = () => {
  const g = $('#ga'); if (!g) return; let px = innerWidth < 761 ? 6 : 4.9, d = 17.5; try {px = +localStorage.getItem('gremi-px') || px} catch (e) {}
  const r = $('#ga-r'), up = () => {g.style.setProperty('--mm', px + 'px'); g.style.setProperty('--d', d); $('#ga-v').textContent = G.size(d); $('#ga-m').disabled = d <= 15; $('#ga-p').disabled = d >= 23};
  r.value = px; r.addEventListener('input', () => {px = +r.value; up(); try {localStorage.setItem('gremi-px', px)} catch (e) {}});
  $('#ga-m').addEventListener('click', () => {d -= .5; up()}); $('#ga-p').addEventListener('click', () => {d += .5; up()}); K.onLang(up);
};
/* price list: one metal for the whole list */
G.list = () => {
  const p = $('#pl'); if (!p) return; let m = 'y585';
  const up = () => {$$('[data-pr]', p).forEach(e => {const [o, i] = e.dataset.pr.split(','); e.textContent = G.span(G.price(o, m, +i))}); $('#pl-n').textContent = K.t(`1 გრამი ${G.metals[m].kp}: ${G.dec(G.metals[m].p, 2)} ₾ (${G.day})`, `1 gram of ${G.metals[m].ep}: ${G.metals[m].p.toFixed(2)} ₾ (${G.day})`)};
  p.addEventListener('change', e => {if (e.target.name === 'lm') {m = e.target.value; up()}}); K.onLang(up);
};
G.start = () => {
  G.load(); G.quick(); G.composer(); G.sizer(); G.gauge(); G.list(); G.form();
  K.onLang(() => {$$('[data-from]').forEach(e => e.textContent = G.from(e.dataset.from.includes(',') ? G.price(...e.dataset.from.split(',').map((x, i) => i === 2 ? +x : x))[0] : G.low(e.dataset.from)));
    $$('[data-fix]').forEach(e => {const [o, i, g] = e.dataset.fix.split(','); e.textContent = G.span(G.items[o].fix[+i][+g])});
    $$('[data-days]').forEach(e => {const [o, i] = e.dataset.days.split(','); e.textContent = G.dd(G.pd(o, +(i || 0)))})});
  $$('[data-pick-o]').forEach(a => a.addEventListener('click', () => {const [o, m, i] = a.dataset.pickO.split(','); G.pick = {o, m, i: +i}; G.save(); G.show()}));
  const h = {}; for (const d of ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']) h[d] = ['12:00', '20:00']; L.status(h);
};

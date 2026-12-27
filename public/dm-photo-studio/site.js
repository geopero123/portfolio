{
const {$, $$, t} = K, root = document.body;
/* sessions: options as [value, ka, en, price, minutes, photos, picture, wide] */
const KIND = {
  family: {ka: 'საოჯახო გადაღება', en: 'Family session', q: ['რამდენი იქნებით?', 'How many people?'], o: [['2', '2', '2', 250, 60, 20, 'w-f2'], ['3', '3', '3', 250, 60, 20, 'w-f3'], ['4', '4', '4', 250, 60, 20, 'w-f4', 1], ['5', '5', '5', 270, 70, 24, 'w-f5']], d: '4', w: ['ადამიანი', 'people'], more: 1},
  children: {ka: 'საბავშვო გადაღება', en: 'Children’s session', q: ['რამდენი ბავშვი?', 'How many children?'], o: [['1', '1', '1', 190, 45, 15, 'w-c1'], ['2', '2', '2', 220, 60, 20, 'w-c2'], ['3', '3', '3', 250, 60, 25, 'w-c3']], d: '2', w: ['ბავშვი', 'children']},
  maternity: {ka: 'ორსულობის გადაღება', en: 'Maternity session', q: ['ვინ იქნება?', 'Who is coming?'], o: [['1', 'მარტო', 'Alone', 260, 60, 20, 'w-m1'], ['2', 'წყვილი', 'Couple', 290, 75, 25, 'w-m2']], d: '1'},
  newborn: {ka: 'ახალშობილის გადაღება', en: 'Newborn session', q: ['ვინ იქნება?', 'Who is coming?'], o: [['1', 'მხოლოდ პატარა', 'Baby only', 320, 120, 15, 'w-n1', 1], ['3', 'მშობლებთან ერთად', 'With parents', 360, 150, 20, 'w-n3']], d: '1'},
  product: {ka: 'პროდუქციის გადაღება', en: 'Product photos', q: ['რამდენი ფოტო გჭირდებათ?', 'How many photos?'], o: [['10', '10 ფოტო', '10 photos', 150, 0, 10], ['30', '30 ფოტო', '30 photos', 390, 0, 30], ['60', '60 ფოტო', '60 photos', 690, 0, 60]], d: '10'}};
KIND.family.sel = [...KIND.family.o, ['6', '6', '6', 290, 80, 26], ['7', '7', '7', 310, 90, 28], ['8', '8', '8', 330, 100, 30]];
const PRINT = {'20x30': 45, '30x45': 75, '40x60': 120, '60x90': 210, '80x120': 340}, FR = {oak: ['მუხა', 'oak'], white: ['თეთრი', 'white'], black: ['შავი', 'black']},
  PAPER = {sand: ['ქვიშისფერი', 'sand'], sky: ['ცისფერი', 'sky'], rose: ['ვარდისფერი', 'rose'], yellow: ['ყვითელი', 'yellow'], mint: ['პიტნისფერი', 'mint']};
const opts = k => KIND[k].sel || KIND[k].o, get = (k, n) => opts(k).find(x => x[0] === n) || opts(k).find(x => x[0] === KIND[k].d);
const gel = v => v+' ₾', dur = m => m < 120 ? m+t(' წთ', ' min') : (m/60+'').replace('.', t(',', '.'))+t(' სთ', ' h');
const what = o => o[4] ? `${dur(o[4])}, ${o[5]} ${t('ფოტო', 'photos')}` : t('მზად იქნება 3-დან 7 დღემდე', 'ready in 3 to 7 days');
const who = (k, o) => KIND[k].w ? o[0]+' '+(k === 'children' && o[0] === '1' ? t('ბავშვი', 'child') : t(...KIND[k].w)) : t(o[1], o[2]).toLowerCase();
const S = {kind: 'family', n: '4', print: null, frame: 'oak', paper: null};
{const q = new URLSearchParams(location.search); if (KIND[q.get('kind')]) {S.kind = q.get('kind'); S.n = KIND[S.kind].d} if (PAPER[q.get('paper')]) S.paper = q.get('paper')}

/* menu */
{const b = $('.burger'), m = $('#menu'), set = o => {m.hidden = !o; b.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('mopen', o); if (o) $('a', m).focus()};
b.addEventListener('click', () => set(m.hidden));
addEventListener('keydown', e => {if (e.key === 'Escape' && !m.hidden) {set(false); b.focus()} if (e.key === 'Tab' && !m.hidden) {const a = $$('a', m), f = document.activeElement; if (!e.shiftKey && f === a.at(-1)) {e.preventDefault(); b.focus()} else if (e.shiftKey && f === b) {e.preventDefault(); a.at(-1).focus()}}});
m.addEventListener('click', e => {if (e.target.closest('a')) set(false)}); matchMedia('(min-width:901px)').addEventListener('change', e => e.matches && set(false))}

/* one state for the quick start and the booking form */
const subs = [], tell = () => subs.forEach(f => f());
const put = (o, from) => {if (o.kind && o.kind !== S.kind && !o.n) o.n = KIND[o.kind].d; Object.assign(S, o); if (S.kind === 'product') S.print = null; tell()};
const bindSelects = f => {const k = $('[data-kind]', f), n = $('[data-n]', f), l = $('[data-nlab]', f); let sig = '';
  subs.push(() => {k.value = S.kind; const g = S.kind+K.lang; if (g !== sig) {sig = g; n.innerHTML = opts(S.kind).map(o => `<option value="${o[0]}">${KIND[S.kind].w ? who(S.kind, o) : t(o[1], o[2])}</option>`).join('')} n.value = S.n; if (n.selectedIndex < 0) n.value = S.n = KIND[S.kind].d; l.textContent = t(...KIND[S.kind].q)});
  k.addEventListener('change', () => put({kind: k.value})); n.addEventListener('change', () => put({n: n.value}))};
const go = () => {const b = innerWidth < 901 ? $('#f') : $('#book'); b.scrollIntoView({behavior: K.reduced ? 'auto' : 'smooth'})};
if ($('#q')) {const f = $('#q'), p = $('[data-price]', f); bindSelects(f);
  subs.push(() => {const o = get(S.kind, S.n); L.num(p, o[3], v => gel(Math.round(v))); $('[data-line]', f).textContent = what(o)});
  f.addEventListener('submit', e => {e.preventDefault(); go()})}
$$('[data-k]').forEach(a => a.addEventListener('click', () => put({kind: a.dataset.k, n: '4', print: null})));

/* your picture on your wall */
if ($('#w')) {const f = $('#w'), room = $('[data-room]'), fr = $('[data-frame]'), im = $('[data-photo]'), wn = $('[data-wn]'), dim = $('[data-dim]');
  const W = {kind: 'family', n: '4', size: '60x90', frame: 'oak'}; let shown = 'w-f4', sig = '';
  $$('[data-wk] input').forEach(i => i.addEventListener('pointerenter', () => KIND[i.value].o.forEach(o => {new Image().src = 'img/'+o[6]+'.webp'}), {once: true}));
  const draw = first => {const K1 = KIND[W.kind], o = K1.o.find(x => x[0] === W.n) || K1.o[0], [a, b] = W.size.split('x').map(Number), w = o[7] ? b : a, h = o[7] ? a : b, g = W.kind+K.lang;
    if (g !== sig) {sig = g; $('[data-wnl]').textContent = t(...K1.q); wn.innerHTML = K1.o.map(x => `<label><input type="radio" name="wn" value="${x[0]}"${x[0] === o[0] ? ' checked' : ''}><span>${t(x[1], x[2])}</span></label>`).join('')}
    /* centre of the picture in cm from the top of the room; the sofa back ends at 151.8 */
    const cy = 151.8-Math.max(18+h/2, 58);
    fr.style.setProperty('--w', w); fr.style.setProperty('--h', h); fr.style.setProperty('--cy', cy.toFixed(1)); room.dataset.frame = W.frame; fr.dataset.small = a < 40 ? 1 : 0;
    dim.textContent = `${w} × ${h} ${t('სმ', 'cm')}`; dim.style.setProperty('--y', (cy+h/2).toFixed(1));
    if (o[6] !== shown) {shown = o[6]; const p = new Image(); p.src = 'img/'+shown+'.webp'; const sw = () => {if (shown !== o[6]) return; im.src = p.src; if (!K.reduced && im.animate) im.animate([{filter: 'brightness(1.35)'}, {filter: 'none'}], {duration: 420, easing: 'ease-out'})}; p.decode ? p.decode().then(sw, sw) : sw()}
    im.alt = t(`სანიმუშო ფოტო ჩარჩოში: ${K1.ka}, ${w} × ${h} სმ`, `Sample photo in a frame: ${K1.en}, ${w} × ${h} cm`);
    L.num($('[data-wp]'), o[3]+PRINT[W.size], v => gel(Math.round(v))); $('[data-wl]').textContent = what(o);
    $('[data-wd]').textContent = t(`გადაღება ${gel(o[3])}, ნაბეჭდი ჩარჩოთი ${gel(PRINT[W.size])}`, `Session ${gel(o[3])}, framed print ${gel(PRINT[W.size])}`)};
  f.addEventListener('change', e => {const n = e.target.name, v = e.target.value; if (n === 'wk') {W.kind = v; W.n = KIND[v].d} if (n === 'wn') W.n = v; if (n === 'ws') W.size = v; if (n === 'wf') W.frame = v; if (n === 'ww') room.style.setProperty('--wall', v); draw()});
  f.addEventListener('submit', e => {e.preventDefault(); put({kind: W.kind, n: W.n, print: W.size, frame: W.frame}); go()});
  K.onLang(() => draw(true))}

/* booking form */
if ($('#f')) {const f = $('#f'), days = L.days($('[data-days]', f), {name: 'day', start: 1, count: 7}), times = L.times($('[data-times]', f), {name: 'time', list: ['10:00', '12:00', '14:00', '16:00', '18:00']}); bindSelects(f);
  const sum = () => {const o = get(S.kind, S.n), pr = S.print ? PRINT[S.print] : 0, sz = S.print && S.print.replace('x', '×');
    return {o, pr, sz, total: o[3]+pr}};
  subs.push(() => {const {o, pr, sz, total} = sum(); $('[data-sum]', f).innerHTML = `<b class="num">${gel(total)}</b> <span>${what(o)}${pr ? t(`, ნაბეჭდი ${sz} სმ`, `, print ${sz} cm`) : ''}${S.paper ? t(`, ${PAPER[S.paper][0]} ფონი`, `, ${PAPER[S.paper][1]} paper`) : ''}</span>`; $('[data-dropprint]', f).hidden = !pr});
  $('[data-dropprint]', f).addEventListener('click', () => put({print: null}));
  const bad = (i, b) => {i.setAttribute('aria-invalid', b); $('#'+i.getAttribute('aria-describedby')).hidden = !b; return b}, nm = f.elements.name, ph = f.elements.phone;
  const okp = () => ph.value.replace(/\D/g, '').length >= 9, text = () => {const {o, pr, sz, total} = sum(), k = KIND[S.kind], nt = f.elements.note && f.elements.note.value.trim();
    return [t('გამარჯობა! მინდა გადაღების დაჯავშნა.', 'Hello! I would like to book a session.'), `${t(k.ka, k.en)}: ${who(S.kind, o)}, ${what(o)}`, pr && t(`ნაბეჭდი ჩარჩოთი: ${sz} სმ, ${FR[S.frame][0]}`, `Framed print: ${sz} cm, ${FR[S.frame][1]}`), S.paper && t(`ფონი: ${PAPER[S.paper][0]}`, `Paper: ${PAPER[S.paper][1]}`),
      `${t('დღე', 'Day')}: ${days.text}, ${times.text}`, `${t('ფასი საიტზე', 'Price on the site')}: ${gel(total)}`, nm.value.trim() && `${t('სახელი', 'Name')}: ${nm.value.trim()}`, ph.value.trim() && `${t('ტელეფონი', 'Phone')}: ${ph.value.trim()}`, nt && `${t('შენიშვნა', 'Note')}: ${nt}`].filter(Boolean).join('\n')};
  nm.addEventListener('input', () => nm.value.trim() && bad(nm, false)); ph.addEventListener('input', () => okp() && bad(ph, false));
  const sent = $('[data-sent]', f), say = () => {$('[data-senttext]', f).textContent = t(`${days.text}, ${times.text}. ნამდვილ საიტზე შეტყობინება სტუდიას გაეგზავნებოდა და იმავე დღეს დაგირეკავდნენ.`, `${days.text}, ${times.text}. On the live site this message would go to the studio and they would call you the same day.`)};
  f.addEventListener('submit', e => {e.preventDefault(); const a = bad(nm, !nm.value.trim()), b = bad(ph, !okp()); if (a || b) {(a ? nm : ph).focus(); return} say(); sent.hidden = false; f.classList.add('done'); sent.scrollIntoView({block: innerWidth < 901 ? 'start' : 'nearest'}); K.message({to: 'D M photo studio', text: text()})});
  $('[data-again]', f).addEventListener('click', () => {sent.hidden = true; f.classList.remove('done'); $('[data-kind]', f).focus()});
  const wa = $('[data-wa]'); wa && wa.addEventListener('click', () => K.message({to: 'D M photo studio', text: text()})); K.onLang(() => {if (!sent.hidden) say()})}

/* questions: one open at a time */
$$('.faq details').forEach((d, i, a) => d.addEventListener('toggle', () => d.open && a.forEach(x => x !== d && (x.open = false))));

/* gallery filter and paper colours on the work page */
if ($('[data-filter]')) {const g = $('[data-gal]'); $('[data-filter]').addEventListener('change', e => {const v = e.target.value; L.flip(g, () => {$$('li', g).forEach(l => l.hidden = v !== 'all' && l.dataset.g !== v); g.classList.toggle('some', v !== 'all')})})}
if ($('[data-papers]')) $('[data-papers]').addEventListener('change', e => $('[data-paperlink]').href = `../contact/?paper=${e.target.value}#book`);
K.onLang(tell);
L.start();
}

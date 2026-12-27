/* TripTik Georgia: menu, booking state shared by every field, the route with clock times. Needs kit.js, live.js, tours.js */
{
const $=K.$,$$=K.$$,p2=n=>String(n).padStart(2,'0');
/* phone menu */
const m=$('#menu'),mb=$('.mb');
const rest=()=>[...document.body.children].filter(x=>x!==m&&x.tagName!=='SCRIPT'&&x.tagName!=='DIALOG');
const menu=o=>{m.hidden=!o;mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';rest().forEach(x=>x.inert=o);(o?$('.mx',m):mb).focus()};
mb.addEventListener('click',()=>menu(true));$('.mx',m).addEventListener('click',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)menu(false)});
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&!m.hidden)menu(false)});

/* time */
const min=s=>{const[h,k]=s.split(':').map(Number);return h*60+k},clock=v=>{v=((v%1440)+1440)%1440;return p2(v/60|0)+':'+p2(v%60)};
const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,tom=L.now();tom.setDate(tom.getDate()+1);const first=iso(tom);
/* sunset in Tbilisi in minutes after midnight, solar equations of NOAA */
const sunset=d=>{const N=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5),g=2*Math.PI/365*(N+.25),r=Math.PI/180,la=41.69*r,
  eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),
  de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  return Math.round(720-4*44.81+4*Math.acos(Math.cos(90.833*r)/(Math.cos(la)*Math.cos(de))-Math.tan(la)*Math.tan(de))/r-eq+240)};

/* one state for all fields on the page */
const S={tour:'old',city:'old',date:first,n:2,at:{}},qs=new URLSearchParams(location.search);
const day=()=>new Date(S.date+'T12:00');
const def=k=>{const t=TOURS[k];if(k==='old')return'17:00';if(k==='evening'){const s=sunset(day())-20;return t.st.find(x=>min(x)>=s)||t.st.at(-1)}return t.st[Math.min(1,t.st.length-1)]};
const start=k=>S.at[k]||def(k);
const setTour=k=>{if(!TOURS[k])return;S.tour=k;if(TOURS[k].kind==='city')S.city=k};
setTour(qs.get('tour'));if(/^\d{4}-\d\d-\d\d$/.test(qs.get('date')||'')&&qs.get('date')>=first)S.date=qs.get('date');
if(TOURS[S.tour].st.includes(qs.get('start')))S.at[S.tour]=qs.get('start');if(+qs.get('people')>0&&+qs.get('people')<9)S.n=Math.round(+qs.get('people'));
const info=k=>{const t=TOURS[k],city=t.kind==='city',big=S.n>(city?5:4),s=min(start(k)),price=big?t.big:t.p,each=price/S.n;
  const car=city?(big?K.t('ორი რეტრომანქანა','two retro cars'):K.t('ერთი რეტრომანქანა','one retro car')):(big?K.t('ერთი მინივენი','one minivan'):K.t('ერთი მანქანა','one car'));
  return{t,price,car,from:clock(s),to:clock(s+t.m),s,name:K.t(t.n[1],t.n[0]),ppl:K.t(`${S.n} ადამიანი`,S.n===1?'1 person':`${S.n} people`),each:S.n>1?K.t(`თითოზე ${Math.ceil(each)} ₾`,`${Number.isInteger(each)?'':'about '}${Math.ceil(each)} ₾ each`):''}};
const text=(s,r,v)=>$$(s,r).forEach(e=>e.textContent=v);
const box=$('[data-line]'),route=$('.rt');

/* the stops of a city tour, each with its photo and clock time */
let built='';
const place=k=>PLACES[k];
const build=()=>{const k=S.city,t=TOURS[k];if(built===k+K.lang)return;built=k+K.lang;box.style.setProperty('--n',t.s.length);
  box.innerHTML='<div class="tr"><i class="nt2"></i></div><ol>'+t.s.map(([mn,en,ka,p])=>{const q=place(p);return`<li><b class="tm num"></b><div class="ph"><img src="img/${q[2]}.webp" alt="${K.esc(K.t(ka,en))}" width="800" height="1000">${q[3]?`<img class="ng" src="img/${q[3]}.webp" alt="" width="800" height="1000">`:''}</div><h3>${K.esc(K.t(ka,en))}</h3><p></p></li>`}).join('')+'</ol><p class="sun"></p><p class="back"></p>'};
const line=()=>{if(!box)return;build();const i=info(S.city),t=i.t,sun=sunset(day()),li=$$('li',box),n=li.length,at=t.s.map(x=>i.s+x[0]);let dark=0;
  li.forEach((e,k)=>{const v=at[k],nx=k<n-1?at[k+1]:i.s+t.m,ng=$('.ng',e),d=v>sun+15,mid=!d&&v>sun-16;$('.tm',e).textContent=clock(v);const on=d&&!!ng;if(d)dark++;e.classList.toggle('dk',d);if(ng)ng.classList.toggle('on',on);
    const w=nx-v;$('p',e).textContent=K.t(`${w} წუთი, `,`${w} minutes, `)+(d?K.t('საღამოს განათებით','lit up after dark'):mid?K.t('მზის ჩასვლისას','around sunset'):K.t('დღის შუქზე','in daylight'))});
  /* position of the sunset on the line: every stop is one equal step */
  let x=null;const all=[...at,i.s+t.m];for(let k=0;k<n;k++)if(sun>=all[k]&&sun<all[k+1])x=(k+(sun-all[k])/(all[k+1]-all[k]))/n;
  const cut=sun<at[0]?0:x===null?1:x;box.style.setProperty('--sun',cut);const su=$('.sun',box);su.hidden=x===null;su.textContent=K.t(`მზის ჩასვლა ${clock(sun)}`,`Sunset ${clock(sun)}`);
  $('.back',box).innerHTML=`<b class="num">${i.to}</b> ${K.t('ტურის დასასრული','end of the tour')}`;
  $('[data-light]').textContent=K.t(`${L.date(day()).replace(/^[^,]+, /,'')}, მზის ჩასვლა: ${clock(sun)}. ${dark?`${dark===n?'ყველა':['','ერთი','ორი','სამი','ოთხი','ხუთი'][dark]} გაჩერება საღამოს განათებით.`:'ყველა გაჩერება დღის შუქზე.'}`,`Sunset on ${L.date(day()).replace(/^[^,]+, /,'')} is at ${clock(sun)}. ${dark?`${dark===n?'All stops':['','One stop','Two stops','Three stops','Four stops','Five stops'][dark]} after dark, with the lights on.`:'All stops are in daylight.'}`)};

/* fields */
let tl=null;
const fill=()=>{
  $$('[data-f=tour]').forEach(e=>e.value=S.tour);$$('[data-f=date]').forEach(e=>{e.min=first;e.value=S.date});
  $$('[data-f=start]').forEach(e=>{e.innerHTML=TOURS[S.tour].st.map(x=>`<option value="${x}">${clock(min(x))}</option>`).join('');e.value=start(S.tour)});
  $$('[data-n]').forEach(e=>e.textContent=S.n);$$('[data-d]').forEach(b=>b.disabled=+b.dataset.d<0?S.n<=1:S.n>=8);
  const put=(r,i)=>{$$('[data-total]',r).forEach(e=>{if(route&&!r.matches?.('.rt')&&route.contains(e))return;L.num(e,i.price)});
    [['[data-car]',i.car+(i.each?', '+i.each:'')],['[data-s1]',K.t(`${i.name}, ${i.from}-დან ${i.to}-მდე`,`${i.name}, ${i.from} to ${i.to}`)],['[data-s2]',`${L.date(day())}, ${i.ppl}`],['[data-s3]',K.t(`${L.date(day())}, ${i.ppl}. ტური სრულდება ${i.to}-ზე.`,`${L.date(day())}, ${i.ppl}. The tour ends at ${i.to}.`)]].forEach(([s,v])=>$$(s,r).forEach(e=>{if(route&&!r.matches?.('.rt')&&route.contains(e))return;e.textContent=v}))};
  put(document,info(S.tour));
  if(route){put(route,info(S.city));const r=$(`[data-len] input[value="${S.city}"]`);if(!r.checked){r.checked=true}seg&&seg.mv();
    const ts=TOURS[S.city].st,c=start(S.city);$('[data-times]').innerHTML=ts.map(x=>`<label><input type="radio" name="rstart" value="${x}"${x===c?' checked':''}><span>${clock(min(x))}</span></label>`).join('');
    const bx=$('[data-times]'),l=$('input:checked',bx).closest('label');bx.scrollLeft=l.offsetLeft-bx.offsetLeft-bx.clientWidth/2+l.offsetWidth/2;line()}
  $$('a[data-book]').forEach(a=>{if(a.getAttribute('href')[0]==='#')return;const k=a.dataset.book||S.tour;a.href=a.getAttribute('href').split(/[?#]/)[0]+'?'+new URLSearchParams({tour:k,date:S.date,start:start(k),people:S.n})+'#book'})};
let seg=null;if(route)seg=L.seg($('[data-len]'),v=>{setTour(v);fill()});
document.addEventListener('change',e=>{const f=e.target.dataset?.f;
  if(f==='tour')setTour(e.target.value);else if(f==='date')S.date=e.target.value>=first?e.target.value:first;else if(f==='start')S.at[S.tour]=e.target.value;
  else if(e.target.name==='rstart'){setTour(S.city);S.at[S.city]=e.target.value;const v=e.target.value;fill();$(`[data-times] input[value="${v}"]`).focus({preventScroll:true});return}else return;fill()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){S.n=K.clamp(S.n+ +b.dataset.d,1,8);fill();return}
  const a=e.target.closest('a[data-book]');if(a&&a.getAttribute('href')[0]==='#'){if(a.dataset.book)setTour(a.dataset.book);else if(a.closest('.rt'))setTour(S.city);fill()}});

/* request */
const f=$('#f');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const x=f.elements,bad=['name','phone'].find(k=>!x[k].value.trim());
  $$('.err',f).forEach(n=>n.remove());['name','phone'].forEach(k=>x[k].removeAttribute('aria-invalid'));
  if(bad){const s=document.createElement('small');s.className='err';s.id='er';s.textContent=bad==='name'?K.t('დაწერეთ სახელი','Please write your name'):K.t('დაწერეთ ტელეფონის ნომერი','Please write your phone number');x[bad].after(s);x[bad].setAttribute('aria-invalid','true');x[bad].setAttribute('aria-describedby','er');x[bad].focus();return}
  const i=info(S.tour),pl=x.place.value.trim();
  K.message({to:'TripTik Georgia',text:[K.t('გამარჯობა! მინდა ტურის დაჯავშნა.','Hello! I would like to book a tour.'),`${i.name}, ${L.date(day())}, ${K.t(`${i.from}-დან ${i.to}-მდე`,`${i.from} to ${i.to}`)}`,`${i.ppl}, ${i.car}`,pl&&K.t('სად მომაკითხოთ: ','Pick-up: ')+pl,K.t(`ფასი საიტზე: ${i.price} ₾`,`Price on the site: ${i.price} ₾`),`${x.name.value.trim()}, ${x.phone.value.trim()}`].filter(Boolean).join('\n')})});
K.onLang(l=>{$$('optgroup').forEach(o=>o.label=o.dataset[l]);built='';fill()});
}

{const $=K.$,$$=K.$$,esc=K.esc,root=document.documentElement,T=window.TOURS;
const tour=id=>T.find(t=>t.id===id),gel=n=>n+' ₾',nm=(a)=>K.t(a[0],a[1]),num=n=>K.lang==='ka'?String(n):String(n).replace(/\B(?=(\d{3})+$)/g,',');
const M=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MS=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],W=['ორშ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'],WE=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const IN=['იანვარში','თებერვალში','მარტში','აპრილში','მაისში','ივნისში','ივლისში','აგვისტოში','სექტემბერში','ოქტომბერში','ნოემბერში','დეკემბერში'];
const day=(y,m,d)=>new Date(y,m,d,12),now=L.now(),today=day(now.getFullYear(),now.getMonth(),now.getDate());
const first=day(today.getFullYear(),today.getMonth(),today.getDate()+1),last=day(today.getFullYear()+1,today.getMonth(),today.getDate());
const key=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
const shutM=(t,m)=>t.id==='tabatskuri'&&(m<5||m>9),shut=(t,d)=>shutM(t,d.getMonth()); /* the pass: June to October */
const free=(t,d)=>d>=first&&d<=last&&!shut(t,d);
const next=(t,d)=>{const x=new Date(d);while(shut(t,x))x.setDate(x.getDate()+1);return x};
const long=d=>L.date(d)+(d.getFullYear()!==today.getFullYear()?' '+d.getFullYear():'');
const short=d=>K.t(`${W[(d.getDay()+6)%7]}, ${d.getDate()} ${M[d.getMonth()]}`,`${WE[(d.getDay()+6)%7]}, ${d.getDate()} ${ME[d.getMonth()]}`);

/* the choice, kept between pages. The lake first while its road is open, Vardzia for the rest of the year */
const S={t:shutM(tour('tabatskuri'),first.getMonth())?'vardzia':'tabatskuri',d:first,n:2};
try{const o=JSON.parse(sessionStorage.getItem('misho2')||'{}');if(tour(o.t))S.t=o.t;if(o.n>=1&&o.n<=5)S.n=+o.n;if(o.d){const[a,b,c]=o.d.split('-').map(Number),x=day(a,b-1,c);if(free(tour(S.t),x))S.d=x}}catch(e){}
if(!free(tour(S.t),S.d))S.d=next(tour(S.t),first);
const month=d=>day(d.getFullYear(),d.getMonth(),1);
let moved='',view=month(S.d);
const save=()=>{try{sessionStorage.setItem('misho2',JSON.stringify({t:S.t,n:S.n,d:key(S.d)}))}catch(e){}};
const setTour=id=>{if(!tour(id))return;S.t=id;moved='';if(shut(tour(id),S.d)){const m=S.d.getMonth();S.d=next(tour(id),S.d);view=month(S.d);moved=K.t(`${IN[m]} უღელტეხილზე თოვლია.`,`There is snow on the pass in ${ME[m]}.`)}draw()};

/* calendar in a small window under the day button */
const ar=r=>`<svg viewBox="0 0 9 15" aria-hidden="true"><path d="${r?'M1 1l6.500 6.500L1 14':'M8 1L1.500 7.500 8 14'}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
const note=t=>t.id!=='tabatskuri'?K.t('ეს ტური მთელი წელი ტარდება.','This tour runs all year.'):K.t('უღელტეხილი ჩვეულებრივ ივნისიდან ოქტომბრის ჩათვლითაა ღია.','The pass is usually open from June to October.');
const drawCal=()=>$$('.cal').forEach(c=>{const t=tour(S.t),y=view.getFullYear(),m=view.getMonth(),n=new Date(y,m+1,0).getDate(),off=(day(y,m,1).getDay()+6)%7;
 const f=c.contains(document.activeElement)?{...document.activeElement.dataset}:null;
 let g=(K.lang==='ka'?W:WE).map(x=>`<span aria-hidden="true">${x}</span>`).join('')+'<i></i>'.repeat(off);
 for(let i=1;i<=n;i++){const d=day(y,m,i),x=shut(t,d)&&d>=first;g+=`<button type="button" data-d="${key(d)}"${x?' class="x"':''}${free(t,d)?'':' disabled'} aria-pressed="${key(d)===key(S.d)}" aria-label="${L.date(d)}">${i}</button>`}
 const pv=day(y,m,0)>=first,nx=day(y,m+1,1)<=last;
 c.innerHTML=`<div class="ct"><button type="button" data-m="-1"${pv?'':' disabled'} aria-label="${K.t('წინა თვე','Previous month')}">${ar(0)}</button><b aria-live="polite">${(K.lang==='ka'?M:ME)[m]} ${y}</b><button type="button" data-m="1"${nx?'':' disabled'} aria-label="${K.t('შემდეგი თვე','Next month')}">${ar(1)}</button></div><div class="cg">${g}</div><p class="cn">${note(t)}</p>`;
 if(f){const b=f.d?$(`[data-d="${f.d}"]`,c):f.m?$(`[data-m="${f.m}"]`,c):null;(b&&!b.disabled?b:$('[data-m]:not(:disabled)',c))?.focus({preventScroll:true})}});
const shutPop=(back)=>$$('.dp').forEach(d=>{const p=$('.pop',d),b=$('.dpb',d);if(!p.hidden){p.hidden=true;b.setAttribute('aria-expanded','false');if(back)b.focus({preventScroll:true})}});
document.addEventListener('click',e=>{const o=e.target.closest('.dpb');
 if(o){const p=$('.pop',o.parentElement),h=p.hidden;shutPop();if(h){view=month(S.d);drawCal();p.hidden=false;o.setAttribute('aria-expanded','true');const r=p.getBoundingClientRect(),lim=innerHeight-(innerWidth<761?86:12);if(r.bottom>lim)scrollBy({top:r.bottom-lim,behavior:'smooth'})}return}
 const b=e.target.closest('.cal button');
 if(b){if(b.dataset.m){view=day(view.getFullYear(),view.getMonth()+ +b.dataset.m,1);drawCal()}
  else{const[a,m,d]=b.dataset.d.split('-').map(Number);S.d=day(a,m-1,d);moved='';draw();shutPop(true)}return}
 if(!e.target.closest('.pop')&&e.target.isConnected)shutPop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shutPop(true)});

/* everything that shows the choice */
const draw=()=>{const t=tour(S.t),pp=Math.ceil(t.p/S.n),set=(k,v)=>$$(`[data-sum=${k}]`).forEach(e=>e.textContent=v);
 $$('[data-sum=price]').forEach(e=>L.num(e,t.p));
 set('pp',S.n===1?K.t('მთელი მანქანა','for the whole car'):K.t(`მანქანაზე, თითოზე ${gel(pp)}`,`per car, ${gel(pp)} each`));
 set('dshort',short(S.d));set('n',String(S.n));set('line',`${nm(t.s)}, ${short(S.d)}, ${K.t(`${S.n} მგზავრი`,S.n===1?'1 person':`${S.n} people`)}`);
 $$('[data-n]').forEach(b=>b.disabled=+b.dataset.n<0?S.n<=1:S.n>=5);
 $$('select[name=tour]').forEach(s=>{s.innerHTML=T.map(x=>`<option value="${x.id}">${esc(nm(x.n))}</option>`).join('');s.value=S.t});
 $$('[data-tour]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tour===S.t));
 $$('[data-pp]').forEach(e=>{const x=tour(e.dataset.pp);L.num(e,Math.ceil(x.p/S.n),v=>gel(Math.round(v)))});
 drawCal();window.ROAD({S,t,moved,num,nm,M,ME,MS,IN,shutM,long,today,first});save()};
document.addEventListener('change',e=>{if(e.target.name==='tour')setTour(e.target.value)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-pick],[data-tour]');if(a)setTour(a.dataset.pick||a.dataset.tour);
 const n=e.target.closest('[data-n]');if(n){S.n=Math.min(5,Math.max(1,S.n+ +n.dataset.n));draw()}
 const m=e.target.closest('[data-mon]');if(m){const t=tour(S.t),k=+m.dataset.mon;let d=day(today.getFullYear(),k,1);if(day(d.getFullYear(),k+1,0)<first)d=day(d.getFullYear()+1,k,1);if(d<first)d=new Date(first);moved='';
  if(shut(t,d)){moved=K.t(`${IN[k]} უღელტეხილზე თოვლია.`,`There is snow on the pass in ${ME[k]}.`);d=next(t,d)}S.d=d;view=month(d);draw()}});
K.onLang(()=>draw());

/* request */
const f=$('#f');if(f)f.addEventListener('submit',e=>{e.preventDefault();const t=tour(S.t),v=n=>(f.elements[n]?.value||'').trim();
 const l=[K.t('გამარჯობა! ჯიპტურის დაჯავშნა მინდა.','Hello! I would like to book a jeep tour.'),K.t('ტური: ','Tour: ')+nm(t.n),K.t('დღე: ','Day: ')+long(S.d)+', '+t.a,K.t('მგზავრები: ','People: ')+S.n];
 if(v('msg'))l.push(K.t('დამატებით: ','Note: ')+v('msg'));
 l.push(K.t('ფასი საიტზე: ','Price on the site: ')+gel(t.p)+K.t(' მანქანაზე',' for the car'),K.t('სახელი: ','Name: ')+v('name'),K.t('ტელეფონი: ','Phone: ')+v('phone'));
 K.message({to:'Misho Jeep Tours',text:l.join('\n')})});

/* phone menu */
const mn=$('.menu');if(mn){$('.top .mb').addEventListener('click',()=>{mn.showModal();root.style.overflow='hidden'});
 mn.addEventListener('close',()=>root.style.overflow='');$('.mb',mn).addEventListener('click',()=>mn.close());$('[data-close]',mn).addEventListener('click',()=>mn.close())}
$$('.now').forEach(e=>e.style.setProperty('--c',today.getMonth()));$$('.mt12 .h .m span').forEach((e,i)=>e.classList.toggle('n',i===today.getMonth()));
}

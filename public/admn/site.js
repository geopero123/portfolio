/* A: the visitor's company (type, documents, employees, VAT). It drives the estimate, the next tax deadlines and the message. Needs kit.js and live.js. */
(function(){
const A=window.A={},$=K.$,$$=K.$$,t=K.t;
/* sample prices, the same rule as price() in notes/tmp/admn/lib.py */
const BASE={ie:140,llc:280,ngo:280},DOC={20:0,50:120,100:280,200:560,400:1040},EMP=18,VAT=130,r10=x=>Math.round(x/10)*10;
A.price=(ty,d,e,v)=>{const x=BASE[ty]+DOC[d]+EMP*e+(v?VAT:0);return[r10(x),r10(x*1.25)]};
const TY={ie:['ინდმეწარმე, მცირე ბიზნესი','Sole trader, small business'],llc:['შპს','LLC'],ngo:['არაკომერციული ორგანიზაცია','Non-profit organisation']};
const JOB={month:['ყოველთვიური ბუღალტერია','monthly accounting'],fix:['ძველი აღრიცხვის აღდგენა','repair of old books'],decl:['დეკლარაციის ჩაბარება','filing a declaration'],course:['ბუღალტერიის კურსი','accounting course'],soft:['საბუღალტრო პროგრამის გამართვა','accounting software set-up'],talk:['კონსულტაცია','consultation']};
const PR={fix:['90 ₾-დან','from 90 ₾','აღსადგენ თვეზე','per month of records'],decl:['60 ₾-დან','from 60 ₾','ერთი დეკლარაცია','one declaration'],course:['900 ₾','900 ₾','სრული კურსი','the full course'],soft:['350 ₾-დან','from 350 ₾','ერთჯერადად','one-off'],talk:['80 ₾','80 ₾','საათში','an hour']};
let old={};try{old=JSON.parse(sessionStorage.getItem('admn')||'{}')}catch(e){}
const q=new URLSearchParams(location.search),j=q.get('job');
const s={ty:TY[old.ty]?old.ty:'llc',d:DOC[old.d]>=0?+old.d:50,e:Number.isInteger(old.e)?K.clamp(old.e,0,40):5,v:old.v===0?0:1,j:JOB[j]?j:JOB[old.j]?old.j:'month'};
let lastE=s.e||5;
const save=()=>{try{sessionStorage.setItem('admn',JSON.stringify(s))}catch(e){}};
const mny=n=>n>=1000?String(n).replace(/(\d)(\d{3})$/,t('$1\u00a0$2','$1,$2')):String(n);
const range=()=>{const[a,b]=A.price(s.ty,s.d,s.e,s.v);return`${mny(a)}–${mny(b)}\u00a0₾`};
const amount=()=>s.j==='month'?range():t(PR[s.j][0],PR[s.j][1]);
const per=()=>s.j==='month'?t('თვეში','a month'):t(PR[s.j][2],PR[s.j][3]);
const size=()=>t(`თვეში ${s.d} დოკუმენტამდე`,`up to ${s.d} documents a month`)+', '+(s.e?t(`${s.e}\u00a0თანამშრომელი`,s.e+(s.e===1?'\u00a0employee':' employees')):t('თანამშრომლების გარეშე','no employees'))+', '+(s.v?t('დღგ-ის გადამხდელი','VAT registered'):t('დღგ-ის გარეშე','not VAT registered'));
const incl=()=>[t('დოკუმენტების აღრიცხვა და ბანკთან შედარება','Recording documents and matching them with the bank'),
 s.ty==='ie'&&t('მცირე ბიზნესის დეკლარაცია','Small business declaration'),s.ty==='llc'&&t('მოგების გადასახადის დეკლარაცია','Profit tax return'),s.ty==='ngo'&&t('ხარჯების აღრიცხვა პროექტების მიხედვით','Spending recorded by project'),
 s.v&&t('დღგ-ის დეკლარაცია','VAT return'),s.e&&t('ხელფასების უწყისი და დეკლარაცია','Payroll and its declaration'),t('მოკლე ანგარიში თვის ბოლოს','A short report at the end of the month'),t('შეკითხვებზე პასუხი ტელეფონით','Answers to your questions by phone')].filter(Boolean);
const setN=(e,v,f)=>L.num(e,v,x=>f(Math.round(x)));
const draw=()=>{save();const[a,b]=A.price(s.ty,s.d,s.e,s.v);
 $$('[data-lo]').forEach(e=>setN(e,a,mny));$$('[data-hi]').forEach(e=>setN(e,b,mny));$$('[data-rng]').forEach(e=>e.textContent=range());
 $$('[data-emp]').forEach(e=>e.textContent=s.e);$$('[data-e]').forEach(x=>x.disabled=s.e+ +x.dataset.e<0||s.e+ +x.dataset.e>40);
 $$('select[data-k]').forEach(e=>e.value=s[e.dataset.k]);$$('input[type=radio][data-k]').forEach(e=>e.checked=e.value===String(s[e.dataset.k]));
 $$('.seg').forEach(e=>e._s&&e._s.mv());$$('input[data-c]').forEach(e=>e.checked=!!s[e.dataset.c]);
 $$('[data-inc]').forEach(e=>e.innerHTML=incl().map(x=>`<li>${x}</li>`).join(''));
 $$('select[name=job]').forEach(e=>e.value=s.j);$$('[data-amt]').forEach(e=>e.textContent=amount());$$('[data-per]').forEach(e=>e.textContent=per()+t(', სანიმუშო ფასი',', sample price'));
 $$('[data-co]').forEach(e=>{e.hidden=s.j!=='month';e.textContent=t(...TY[s.ty])+', '+size()});$$('[data-co-link]').forEach(e=>e.hidden=s.j!=='month');
 $$('[data-after]').forEach(e=>e.textContent=s.j==='course'?t('დაგირეკავთ და უახლოესი ჯგუფის დაწყების დღეს გეტყვით.','We call you and tell you when the next group starts.'):s.j==='talk'?t('დაგირეკავთ და შეხვედრის დროს შევათანხმებთ.','We call you and agree a time.'):t('დაგირეკავთ, დოკუმენტებს გადავხედავთ და ზუსტ ფასს წერილობით გამოგიგზავნით.','We call you, look at your documents and send the exact price in writing.'));
 $$('[data-tax]').forEach(tax)};
/* Deadlines. Only from the Tax Code of Georgia (matsne.gov.ge/ka/document/view/1043717, version 10.12.2026, read 26 Dec 2026), all "no later than" dates.
   A last day that is not a working day moves to the next working day: art. 3(6). Weekends are counted, public holidays are not. */
const M=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']],
WD=[['კვირა','Sunday'],['ორშაბათი','Monday'],['სამშაბათი','Tuesday'],['ოთხშაბათი','Wednesday'],['ხუთშაბათი','Thursday'],['პარასკევი','Friday'],['შაბათი','Saturday']];
const RULES=[
 {d:15,f:()=>s.ty==='ie',h:['მცირე ბიზნესის დეკლარაცია და გადახდა','Small business declaration and payment']}, /* 93(1.1) */
 {d:15,f:()=>s.ty==='llc',h:['მოგების გადასახადის დეკლარაცია','Profit tax return']}, /* 153(10) */
 {d:15,f:()=>s.v,h:['დღგ-ის დეკლარაცია და გადახდა','VAT return and payment']}, /* 168(1) */
 {d:15,f:()=>s.e,h:['ხელფასებიდან დაკავებული გადასახადის დეკლარაცია','Declaration of tax withheld from wages']}, /* 153(5) */
 {d:1,m:3,f:()=>s.ty!=='ie',h:['საწარმოს ქონების გადასახადი: დეკლარაცია და გადახდა','Company property tax: declaration and payment'],n:['თუ ამ გადასახადს იხდით','if this tax applies to you']}, /* 205(2) */
 {d:1,m:10,f:()=>s.ty==='ie',h:['ფიზიკური პირის ქონების გადასახადის დეკლარაცია','Individual property tax declaration'],n:['თუ ამ გადასახადს იხდით','if this tax applies to you']}, /* 205(12) */
 {d:15,m:10,f:()=>s.ty==='ie',h:['ქონებისა და მიწის გადასახადის გადახდა','Payment of property and land tax'],n:['თუ ამ გადასახადს იხდით','if this tax applies to you']}, /* 205(14) */
 {d:15,m:10,f:()=>s.ty!=='ie',h:['მიწის გადასახადის გადახდა','Payment of land tax'],n:['თუ მიწა გეკუთვნით','if you own land']}]; /* 205(7) */
const work=(y,m,d)=>{const x=new Date(y,m,d);while(x.getDay()%6===0)x.setDate(x.getDate()+1);return x};
A.next=(n,from)=>{const now=from||L.now(),day=new Date(now.getFullYear(),now.getMonth(),now.getDate()),by=new Map();
 for(let k=0;k<13;k++){const f=new Date(day.getFullYear(),day.getMonth()+k-1,1),y=f.getFullYear(),m=f.getMonth();
  RULES.forEach(r=>{if(!r.f()||(r.m!==undefined&&r.m!==m))return;const on=work(y,m,r.d);if(on<day)return;const i=+on;by.has(i)||by.set(i,{on,left:Math.round((on-day)/864e5),li:[]});by.get(i).li.push(r)})}
 return[...by.values()].sort((a,b)=>a.on-b.on).slice(0,n)};
const lis=o=>`<ul>${o.li.map(r=>`<li>${t(...r.h)}${r.n?`<small>${t(...r.n)}</small>`:''}</li>`).join('')}</ul>`;
const date=o=>`${o.on.getDate()} ${t(...M[o.on.getMonth()])}`;
const tax=box=>{const[a,...r]=A.next(4);let p=a;
 $('.dl',box).innerHTML=`<div class="nx"><p class="dt"><b>${a.on.getDate()}</b><span>${t(...M[a.on.getMonth()])}<small>${t(...WD[a.on.getDay()])}</small></span></p><p class="lf">${a.left?t(`დარჩა <b>${a.left} დღე</b>`,`<b>${a.left} ${a.left===1?'day':'days'}</b> left`):t('<b>დღეს</b> ბოლო დღეა','<b>Today</b> is the last day')}</p>${lis(a)}</div><ul class="lt">`+
 r.map(o=>{const same=o.li.length===p.li.length&&o.li.every((x,i)=>x===p.li[i]);p=o;return`<li><p><b>${date(o)}</b><small>${t(...WD[o.on.getDay()])}</small></p>${same?`<p>${o.li.length>1?t('იგივე დეკლარაციები, მომდევნო თვის','The same declarations for the following month'):t('იგივე დეკლარაცია, მომდევნო თვის','The same declaration for the following month')}</p>`:lis(o)}<p class="dy">${t(`${o.left} დღეში`,`in ${o.left} days`)}</p></li>`}).join('')+'</ul>'};
/* wiring */
A.start=()=>{const m=$('#menu'),mb=$('#mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});$$('[data-close]',m).forEach(b=>b.addEventListener('click',()=>m.close()));
 $$('.seg').forEach(e=>e._s=L.seg(e));
 $$('[data-k]').forEach(e=>e.addEventListener('change',()=>{const k=e.dataset.k;s[k]=k==='ty'?e.value:+e.value;draw()}));
 $$('input[data-c]').forEach(e=>e.addEventListener('change',()=>{if(e.dataset.c==='v')s.v=e.checked?1:0;else{if(s.e)lastE=s.e;s.e=e.checked?lastE:0}draw()}));
 $$('[data-e]').forEach(b=>b.addEventListener('click',()=>{s.e=K.clamp(s.e+ +b.dataset.e,0,40);if(s.e)lastE=s.e;draw()}));
 $$('select[name=job]').forEach(e=>e.addEventListener('change',()=>{s.j=e.value;draw()}));
 $$('[data-pick]').forEach(b=>b.addEventListener('click',()=>{s.j=b.dataset.pick;draw()}));
 $$('[data-set]').forEach(b=>b.addEventListener('click',()=>{const[a,d,e,v]=b.dataset.set.split(',');Object.assign(s,{ty:a,d:+d,e:+e,v:+v,j:'month'});draw()}));
 $$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=n=>(f.elements[n]?.value||'').trim();
  const r=[t('გამარჯობა!','Hello!'),t('მაინტერესებს: ','I am interested in: ')+t(...JOB[s.j])+'.'];
  if(s.j==='month')r.push(t('კომპანია: ','Company: ')+t(...TY[s.ty])+', '+size()+'.');
  r.push(t('საიტზე ნაჩვენები ფასი: ','Price shown on the site: ')+amount()+' '+per()+'.');
  if(v('note'))r.push(v('note'));r.push(v('name')+', '+v('tel'));K.message({to:'ADMN',text:r.join('\n')})}));
 const D=document.documentElement;K.onLang(l=>{document.title=l==='ka'?D.dataset.tka:D.dataset.ten;draw()})};
})();

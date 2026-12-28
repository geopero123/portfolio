/* S: the trip (who, days, month, what they love), the same on all four pages. Needs kit.js, live.js, days.js, plan.js. */
(function(){
const S=window.S={},P=PLAN,$=K.$,$$=K.$$,t=K.t,B=document.documentElement.dataset.b||'';
const M=S.M=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']];
const inM=i=>t(M[i][0].replace(/ი$/,'')+'ში',M[i][1]);
const LOVE={w:['ღვინო','wine'],m:['მთები','mountains'],c:['ძველი ქალაქები','old towns'],f:['სამზარეულო','food']};
const now=L.now(),T0=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,from=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
/* first good month at least six weeks away */
const good=()=>{const d=add(T0,42);for(let i=0;i<12;i++){const m=(d.getMonth()+i)%12;if(m===4||m===8)return m}return 4};
let s={};try{s=JSON.parse(sessionStorage.getItem('travelab')||'{}')}catch(e){}
const st=S.st={who:['solo','couple','family','friends','company'].includes(s.who)?s.who:'couple',n:K.clamp(Math.round(+s.n)||2,1,120),d:K.clamp(Math.round(+s.d)||7,4,9),m:s.m>=0&&s.m<12?+s.m:good(),l:Array.isArray(s.l)&&s.l.filter(x=>LOVE[x]).length?s.l.filter(x=>LOVE[x]):['w','m'],a:/^\d{4}-\d\d-\d\d$/.test(s.a||'')&&from(s.a)>=T0?s.a:null};
const subs=[];S.on=f=>subs.push(f);
let plan=[];S.plan=()=>plan;S.price=()=>P.price(plan,st.n,st.m);
S.set=o=>{Object.assign(st,o);
  if('who'in o&&!('n'in o))st.n={solo:1,couple:2,family:st.n>2&&st.n<9?st.n:4,friends:st.n>2&&st.n<17?st.n:6,company:Math.max(st.n,20)}[st.who];
  if('n'in o&&!('who'in o))st.who=st.n===1?'solo':st.n===2?'couple':st.n>16?'company':['family','friends'].includes(st.who)?st.who:'friends';
  if('m'in o&&!('a'in o)&&st.a&&from(st.a).getMonth()!==st.m)st.a=null;if(o.a)st.m=from(o.a).getMonth();
  paint()};
const fm=S.fm=x=>String(x).replace(/\B(?=(\d{3})+$)/g,t('\u00a0',','))+'\u00a0₾',eur=x=>'€'+String(Math.round(x/P.RATE/10)*10).replace(/\B(?=(\d{3})+$)/g,t('\u00a0',','));
S.range=(p=S.price())=>t(`${fm(p[0]).replace('\u00a0₾','')}-დან ${fm(p[1])}-მდე`,`${fm(p[0]).replace('\u00a0₾','')} to ${fm(p[1])}`);
S.eur=(p=S.price())=>t(`დაახლოებით ${eur(p[0]).slice(1)}-${eur(p[1]).slice(1)} €`,`about ${eur(p[0])} to ${eur(p[1])}`);
S.dur=m=>{const h=Math.floor(m/60),q=m%60;return m?t([h?h+' სთ':'',q?q+' წთ':''].filter(Boolean).join(' '),[h?h+' h':'',q?q+' min':''].filter(Boolean).join(' ')):t('ფეხით','on foot')};
const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+t(' და ',' and ')+a[a.length-1];
S.loves=()=>and(st.l.map(k=>t(...LOVE[k])));
S.who=()=>({solo:t('ერთი სტუმარი','one guest'),couple:t('წყვილი','a couple'),family:t(`${st.n}-კაციანი ოჯახი`,`a family of ${st.n}`),friends:t(`${st.n} მეგობარი`,`${st.n} friends`),company:t(`${st.n}-კაციანი კომპანია`,`a company of ${st.n}`)})[st.who];
S.days=n=>t(`${n}\u00a0დღე`,`${n}\u00a0day${n>1?"s":""}`);
S.people=()=>t(`${st.n} სტუმარი`,`${st.n} guest${st.n>1?'s':''}`);
S.date=d=>t(`${d.getDate()} ${M[d.getMonth()][0]}`,`${d.getDate()} ${M[d.getMonth()][1]}`);
S.long=()=>S.co?S.co.d():st.d;S.arrive=()=>st.a?from(st.a):null;S.leave=()=>st.a?add(from(st.a),S.long()-1):null;
S.when=()=>st.a&&S.arrive().getMonth()===S.leave().getMonth()&&S.long()>1?t(`${S.arrive().getDate()}-${S.date(S.leave())}`,`${S.arrive().getDate()} to ${S.date(S.leave())}`):st.a?S.long()<2?S.date(S.arrive()):t(`${S.date(S.arrive())} - ${S.date(S.leave())}`,`${S.date(S.arrive())} to ${S.date(S.leave())}`):t(M[st.m][0],M[st.m][1]);

/* the sentence */
const ch=(k,x)=>`<button type="button" class="ch" data-c="${k}" aria-haspopup="dialog">${K.esc(x)}</button>`;
S.sentence=()=>{const w=st.who==='solo'?null:ch('who',S.who()),d=ch('d',S.days(st.d)),m=ch('m',inM(st.m)),l=ch('l',S.loves());
  return w?t(`ვართ ${w}. გვაქვს ${d} ${m} და გვიყვარს ${l}.`,`We are ${w}. We have ${d} in ${m}, and we love ${l}.`):t(`ვმოგზაურობ ${ch('who','მარტო')}. მაქვს ${d} ${m} და მიყვარს ${l}.`,`I travel ${ch('who','alone')}. I have ${d} in ${m}, and I love ${l}.`)};

/* one small sheet for all choices: beside the words on a desktop, from below on a phone */
let pop,src;const shut=back=>{if(!pop)return;const p=pop;pop=null;p.remove();document.removeEventListener('pointerdown',out,true);if(back&&src)src.focus();$$('.ch[aria-expanded]').forEach(x=>x.removeAttribute('aria-expanded'))};
const out=e=>{if(pop&&!pop.contains(e.target))shut(false)};
const row=(v,x,on,kind)=>`<button type="button" class="op" role="${kind}" aria-${kind==='checkbox'?'checked':'pressed'}="${on}" data-v="${v}"><i></i>${K.esc(x)}</button>`.replace('role="button" ','');
const body={
 who:()=>`<div class="ol">${[['solo','მარტო','Alone'],['couple','წყვილი','A couple'],['family','ოჯახი','A family'],['friends','მეგობრები','Friends'],['company','კომპანია','A company']].map(o=>row(o[0],t(o[1],o[2]),st.who===o[0],'button')).join('')}</div>${['solo','couple'].includes(st.who)?'':`<div class="ps"><span>${t('რამდენი ხართ?','How many are you?')}</span>${S.step('n',st.n)}</div>`}`,
 d:()=>`<div class="og g3">${[4,5,6,7,8,9].map(n=>row(n,n,st.d===n,'button')).join('')}</div><p class="pn">${t('ჩამოფრენისა და გამგზავრების დღეების ჩათვლით','With the day you land and the day you leave')}</p>`,
 m:()=>`<div class="og g3">${M.map((m,i)=>row(i,t(m[0],m[1]),st.m===i,'button')).join('')}</div>`,
 l:()=>`<div class="ol">${Object.keys(LOVE).map(k=>row(k,t(LOVE[k][0],LOVE[k][1][0].toUpperCase()+LOVE[k][1].slice(1)),st.l.includes(k),'checkbox')).join('')}</div>`};
const NAME={who:['ვინ მოგზაურობს','Who travels'],d:['რამდენი დღე','How many days'],m:['რომელ თვეში','Which month'],l:['რა გიყვართ','What you love']};
S.step=(k,v)=>`<span class="stp"><button type="button" data-st="${k}" data-by="-1" aria-label="${t('ნაკლები','Fewer')}">−</button><b aria-live="polite">${v}</b><button type="button" data-st="${k}" data-by="1" aria-label="${t('მეტი','More')}">+</button></span>`;
const fill=k=>{pop.innerHTML=`<div class="ph"><b>${t(...NAME[k])}</b><button type="button" class="ok">${t('მზადაა','Done')}</button></div>`+body[k]()};
S.open=(k,el)=>{shut(false);src=el;pop=document.createElement('div');pop.className='pop';pop.dataset.k=k;pop.setAttribute('role','dialog');pop.setAttribute('aria-label',t(...NAME[k]));document.body.append(pop);fill(k);el.setAttribute('aria-expanded','true');
  const host=el.closest('[data-sent]');src={focus(){(host&&$(`[data-c="${k}"]`,host)||el).focus({preventScroll:true})}};
  if(innerWidth>700){const r=el.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,up=r.bottom+h+14>innerHeight&&r.top>h+20;pop.style.left=K.clamp(r.left-18,16,innerWidth-w-16)+scrollX+'px';pop.style.top=(up?r.top-h-10:r.bottom+10)+scrollY+'px'}
  document.addEventListener('pointerdown',out,true);($('[aria-pressed=true],[aria-checked=true]',pop)||$('.op',pop)).focus({preventScroll:true});
  pop.addEventListener('click',e=>{const o=e.target.closest('.op');if(e.target.closest('.ok'))return done();if(!o){return}const v=o.dataset.v;
    if(k==='l'){let l=st.l.includes(v)?st.l.filter(x=>x!==v):[...Object.keys(LOVE)].filter(x=>x===v||st.l.includes(x));if(!l.length)return L.toast(t('ერთი მაინც აირჩიეთ','Keep at least one'));S.set({l});$$('.op',pop).forEach(x=>x.setAttribute('aria-checked',st.l.includes(x.dataset.v)));return}
    S.set(k==='who'?{who:v}:k==='d'?{d:+v}:{m:+v});if(k==='who'&&!['solo','couple'].includes(v)){fill(k);$(`[data-v="${v}"]`,pop).focus();return}done()});
  pop.addEventListener('keydown',e=>{const o=$$('.op',pop),i=o.indexOf(document.activeElement),c=pop.dataset.k==='m'||pop.dataset.k==='d'?3:1,q={ArrowRight:1,ArrowLeft:-1,ArrowDown:c,ArrowUp:-c}[e.key];
    if(e.key==='Escape'){e.stopPropagation();done()}else if(q&&i>-1){e.preventDefault();o[K.clamp(i+q,0,o.length-1)].focus()}else if(e.key==='Tab'){const f=$$('button',pop),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  function done(){const f=src;shut(false);f&&f.focus()}};
document.addEventListener('click',e=>{const c=e.target.closest('.ch');if(c){S.open(c.dataset.c,c);return}
  const b=e.target.closest('[data-st]');if(b){const k=b.dataset.st,by=+b.dataset.by,hop=k==='n'&&(by>0?st.n>=20:st.n>20)?5:1;S.set({[k]:k==='n'?K.clamp(st.n+by*hop,1,120):K.clamp(st.d+by,4,9)});if(pop&&pop.contains(b)){const q=$('.stp b',pop);if(q)q.textContent=st.n;$$('.op',pop).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===st.who))}return}
  const g=e.target.closest('[data-trip]');if(g){const[d,l]=g.dataset.trip.split('|');S.set({d:+d,l:l.split('')})}});

/* everything on a page that shows a value of the trip */
const paint=()=>{plan=P.make(st.d,st.l,st.m);try{sessionStorage.setItem('travelab',JSON.stringify(st))}catch(e){}
  const p=S.price(),put=(q,x)=>$$(q).forEach(e=>{if(e.textContent!==x)e.textContent=x});
  $$('[data-sent]').forEach(e=>{const h=S.sentence();if(e._h!==h){e._h=h;e.innerHTML=h}});
  put('[data-range]',S.range(p));$$('[data-from]').forEach(e=>L.num(e,p[0],x=>fm(Math.round(x/50)*50)));put('[data-eur]',S.eur(p));put('[data-eur0]',t(`დაახლოებით ${eur(p[0]).slice(1)} €`,`about ${eur(p[0])}`));
  if(!S.co)put('[data-bar]',t(`${S.days(st.d)}, ${fm(p[0])}-დან`,`${S.days(st.d)}, from ${fm(p[0])}`));put('[data-days]',S.days(st.d));put('[data-people]',S.people());put('[data-when]',S.when());put('[data-loves]',S.loves());put('[data-who]',S.who());
  put('[data-nv]',String(st.n));put('[data-dv]',String(st.d));
  $$('[data-st=n]').forEach(b=>b.disabled=+b.dataset.by<0?st.n<=1:st.n>=120);$$('[data-st=d]').forEach(b=>b.disabled=+b.dataset.by<0?st.d<=4:st.d>=9);
  $$('[data-tp]').forEach(e=>{const[d,l]=e.dataset.tp.split('|');e.textContent=t(fm(P.price(P.make(+d,l.split(''),4),2,4)[0])+'-დან','from '+fm(P.price(P.make(+d,l.split(''),4),2,4)[0]))});
  subs.forEach(f=>f(plan))};
S.paint=paint;
/* note that is true for the chosen month */
S.note=()=>{const m=st.m,w=[11,0,1,2].includes(m),z=plan.includes('z1'),k=plan.some(x=>'k1 kd k2'.includes(x)&&x),h=plan.includes('m1');
  if(w&&z)return t('ზამთარში ჯვრის უღელტეხილი დიდთოვლობისას ხანდახან იკეტება. ასეთ დროს დღეებს ადგილს ვუცვლით.','In winter the Jvari Pass sometimes closes after heavy snow. When it does, we swap the days around.');
  if([11,0,1,2,3].includes(m)&&h)return t('ზამთარში უშგულის გზა დიდი თოვლის შემდეგ შეიძლება დროებით ჩაიკეტოს. მაშინ დღეს მესტიაში ვატარებთ.','In winter the road to Ushguli can close for a while after heavy snow. Then we spend the day around Mestia.');
  if([8,9].includes(m)&&k)return t('კახეთში რთველი ჩვეულებრივ სექტემბრის შუიდან ოქტომბრის შუამდე გრძელდება.','The grape harvest in Kakheti usually runs from mid September to mid October.');
  return t('გზის დრო მიახლოებითია, გაჩერებების გარეშე.','Driving times are approximate, without stops.')};
S.iso=iso;S.isoDate=from;S.T0=T0;S.add=add;S.B=B;
})();

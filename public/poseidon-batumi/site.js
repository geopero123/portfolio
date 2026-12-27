/* Poseidon: departures of the day, sunset for Batumi, prices, one choice shared by all pages. Times and prices are samples. */
{
const LAT=41.654,LON=41.643,H=x=>`${x/60|0}:${String(Math.round(x)%60).padStart(2,'0')}`;
/* sunset in Batumi, minutes after midnight, UTC+4 (NOAA formula) */
const sunset=d=>{const r=Math.PI/180,n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1+.25),
 eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),
 de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),
 ha=Math.acos(Math.cos(90.833*r)/(Math.cos(LAT*r)*Math.cos(de))-Math.tan(LAT*r)*Math.tan(de))/r;return Math.round(720-4*(LON-ha)-eq+240)};
/* sample trips: minutes, price per person */
const TR={short:{m:30,p:20,n:()=>K.t('მოკლე გასეირნება','Short sea ride'),s:()=>K.t('ნავსადგურიდან ბულვარის გასწვრივ','Out of the harbour, along the boulevard')},
 coast:{m:90,p:40,n:()=>K.t('სანაპიროს გასწვრივ','Coast cruise'),s:()=>K.t('მწვანე კონცხამდე და უკან','To Green Cape and back')},
 sunset:{m:90,p:50,n:()=>K.t('მზის ჩასვლა ზღვაზე','Sunset cruise'),s:()=>K.t('მზის ჩასვლას ზღვიდან უყურებთ','You watch the sun go down from the water')},
 lights:{m:30,p:25,n:()=>K.t('ღამის ბათუმი','Evening lights'),s:()=>K.t('განათებული ქალაქი ზღვიდან','The lit city seen from the water')}};
const BOAT=[[60,1000],[120,1800],[180,2600],[240,3400]],bp=m=>BOAT.find(x=>x[0]===m)[1];
/* November to March: a shorter list, every group trip only on request */
const win=d=>d.getMonth()>9||d.getMonth()<3;
const dep=d=>Math.floor((sunset(d)-70)/5)*5;
const list=d=>{const s=dep(d),w=win(d),r=w?[['short',720],['coast',780]]:[['short',660],['coast',720],['short',840],['short',900]];if(!w&&s>=1065)r.push(['coast',960]);
 r.push(['sunset',s]);const l=Math.ceil((s+105)/15)*15;if(l<=1290)r.push(['lights',l]);
 return r.map(([k,a])=>({k,a,id:k==='sunset'||k==='lights'?k:k+a,b:a+TR[k].m}))};
const dur=m=>{const h=m/60|0,n=m%60;return[h&&h+K.t(' სთ',' h'),n&&n+K.t(' წთ',' min')].filter(Boolean).join(' ')};
const gel=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,K.t('\u00a0',','))+'\u00a0₾';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const mins=()=>{const n=L.now();return n.getHours()*60+n.getMinutes()},add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const T0=L.now(),today=iso(T0),tomorrow=iso(add(T0,1)),last=iso(add(T0,365)),free=(s,x)=>s!==today||x.a>mins()+15;
const next=(k,from=today)=>{for(let i=0;i<5;i++){const s=iso(add(day(from),i)),x=list(day(s)).find(x=>x.k===k&&free(s,x));if(x)return{s,x}}};
/* the choice */
const S={d:next('sunset').s,m:'seat',t:'sunset',len:120,st:-1,g:2};
try{const o=JSON.parse(localStorage.getItem('poseidon-trip')||'{}');for(const k in S)if(typeof o[k]===typeof S[k])S[k]=o[k]}catch(e){}
const sunStart=()=>Math.floor((sunset(day(S.d))+20-S.len)/5)*5;
const starts=()=>{const r=[],e=S.d===today?mins()+60:0;for(let a=540;a+S.len<=1320;a+=60)if(a>e)r.push(a);if(sunStart()>e)r.push(-1);return r};
const fix=()=>{if(!/^\d{4}-\d\d-\d\d$/.test(S.d)||S.d<today||S.d>last)S.d=next('sunset').s;S.g=Math.round(K.clamp(S.g||1,1,120));if(!BOAT.some(b=>b[0]===S.len))S.len=120;
 const kind=S.t.replace(/\d+/,''),ok=l=>l.filter(x=>free(S.d,x));let l=ok(list(day(S.d)));if(!l.length){S.d=tomorrow;l=ok(list(day(S.d)))}
 if(!l.some(x=>x.id===S.t))S.t=(l.find(x=>x.k===kind)||l.find(x=>x.k==='sunset')||l[0]).id;
 let q=starts();if(S.m==='boat'&&!q.length){S.d=tomorrow;q=starts()}if(!q.includes(S.st))S.st=q.includes(-1)?-1:q[0]??-1};
const subs=[],save=()=>{fix();try{localStorage.setItem('poseidon-trip',JSON.stringify(S))}catch(e){}subs.forEach(f=>f())},on=f=>{subs.push(f);K.onLang(f)};
const cur=()=>{const d=day(S.d),ss=sunset(d),w=win(d);if(S.m==='boat'){const a=S.st<0?sunStart():S.st;return{d,ss,w,a,b:a+S.len,m:S.len,n:K.t('მთელი იახტა','The whole boat'),tot:bp(S.len),each:bp(S.len)/S.g}}
 const x=list(d).find(x=>x.id===S.t),T=TR[x.k];return{d,ss,w,k:x.k,a:x.a,b:x.b,m:T.m,n:T.n(),tot:T.p*S.g,each:T.p}};
const people=n=>K.t(`${n} სტუმარი`,n===1?'1 guest':`${n} guests`);
const rel=(s,long)=>s===today?K.t('დღეს','Today'):s===tomorrow?K.t('ხვალ','Tomorrow'):long?L.date(day(s)):L.date(day(s)).split(', ')[1];
fix();
window.P={S,TR,BOAT,H,sunset,list,dur,gel,day,iso,add,mins,today,tomorrow,last,cur,starts,sunStart,people,save,on,bp,win,free,next,rel};
}
/* interface: every control on the page shows the same choice */
{
const {S,TR,BOAT,H,sunset,list,dur,gel,day,iso,add,today,last,cur,starts,sunStart,people,save,on,bp,free,next,rel}=P,$=K.$,$$=K.$$;
/* phone menu */
const mb=$('.mb'),nav=$('.top nav'),lab=()=>mb.setAttribute('aria-label',mb.getAttribute('aria-expanded')==='true'?K.t('მენიუს დახურვა','Close menu'):K.t('მენიუ','Menu'));
const menu=o=>{mb.setAttribute('aria-expanded',o);nav.classList.toggle('on',o);document.body.style.overflow=o?'hidden':'';lab()};
mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')!=='true';menu(o);if(o)$('a',nav).focus()});K.onLang(lab);
document.addEventListener('keydown',e=>{if(!nav.classList.contains('on'))return;if(e.key==='Escape'){menu(false);mb.focus()}
 if(e.key==='Tab'){const f=[...$$('a',nav).filter(a=>a.offsetParent),mb],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false));
/* radios keep the focus when their list is drawn again */
let un=0;const radios=(box,rows)=>{const nm=box.dataset.nm||(box.dataset.nm='r'+ ++un),f=document.activeElement,v=box.contains(f)?f.value:null,h=rows.map(r=>r.raw||`<${r.tag||'label'}${r.cls?` class="${r.cls}"`:''}>${r.tag?'<label>':''}<input type="radio" name="${nm}" value="${r.v}"${r.on?' checked':''}${r.off?' disabled':''}><span>${r.h}</span>${r.tag?`</label></${r.tag}>`:'</label>'}`).join('');
 if(box._h===h)return;box._h=h;box.innerHTML=h;if(v!=null){const e=$$('input',box).find(x=>x.value===v);e&&e.focus({preventScroll:true})}};
document.addEventListener('change',e=>{const t=e.target,b=t.closest('[data-pick]');
 if(b){const k=b.dataset.pick,v=t.value;if(k==='mode')S.m=v;else if(k==='dep'){S.m='seat';S.t=v}else if(k==='len'){if(b.dataset.boat!==undefined)S.m='boat';S.len=+v}else if(k==='st')S.st=+v;else if(k==='trip'){if(v.startsWith('boat')){S.m='boat';S.len=+v.slice(4)}else{S.m='seat';S.t=v}}save()}
 else if(t.matches('[data-day]')){if(t.value)S.d=t.value;save()}
 else if(t.matches('[data-g]')){S.g=+t.value||1;save();t.value=S.g}});
document.addEventListener('input',e=>{const t=e.target;if(t.matches('[data-g]')){const v=+t.value;if(v>=1&&v<=120&&v!==S.g){S.g=v;save()}}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-step],[data-shift],[data-take]');if(!b)return;
 if(b.dataset.step){S.g=K.clamp(S.g+ +b.dataset.step,1,120);save()}
 else if(b.dataset.shift){S.d=iso(add(day(S.d),+b.dataset.shift));save()}
 else{const[k,v]=b.dataset.take.split(':');if(k==='boat'){S.m='boat';if(v)S.len=+v}else{const n=next(k,S.d);S.m='seat';S.d=n.s;S.t=n.x.id}save()}});
$$('[data-day]').forEach(e=>{e.min=today;e.max=last;e.addEventListener('click',()=>{try{e.showPicker()}catch(_){}})});
/* everything that shows the choice */
let old='';
on(()=>{const c=cur(),B=S.m==='boat',ls=list(c.d);
 $$('[data-day]').forEach(e=>e.value=S.d);$$('[data-g]').forEach(e=>{if(+e.value!==S.g)e.value=S.g});
 $$('[data-step]').forEach(b=>{b.disabled=S.g+ +b.dataset.step<1||S.g+ +b.dataset.step>120;b.setAttribute('aria-label',+b.dataset.step>0?K.t('ერთი სტუმრით მეტი','One guest more'):K.t('ერთი სტუმრით ნაკლები','One guest fewer'))});
 $$('[data-shift]').forEach(b=>{const s=iso(add(c.d,+b.dataset.shift));b.disabled=s<today||s>last;b.setAttribute('aria-label',+b.dataset.shift>0?K.t('შემდეგი დღე','Next day'):K.t('წინა დღე','Previous day'))});
 $$('[data-pick=mode] input').forEach(e=>e.checked=e.value===S.m);
 $$('[data-if]').forEach(e=>e.hidden=e.dataset.if==='winter'?!c.w:e.dataset.if==='boat'?!B:B);
 /* first screen: clock times of the day, or hours of the whole boat */
 $$('[data-pick=dep]:not(.tt)').forEach(b=>b.classList.toggle('many',ls.length>5));$$('[data-pick=dep]:not(.tt)').forEach(b=>radios(b,ls.map(x=>({v:x.id,on:x.id===S.t&&!B,off:!free(S.d,x),h:`<b class="t">${H(x.a)}</b><em>${TR[x.k].n()}</em><small class="t">${gel(TR[x.k].p)}</small>`}))));
 $$('.tt').forEach(b=>radios(b,ls.flatMap(x=>{const T=TR[x.k],g=!free(S.d,x),r={tag:'li',v:x.id,on:x.id===S.t&&!B,off:g,h:`<b class="t">${H(x.a)}</b><em>${T.n()}<small>${g?K.t('უკვე გავიდა','Already left'):T.s()}</small></em><i class="t">${dur(T.m)}<small>${K.t('ბრუნდება ','back ')+H(x.b)}</small></i><u class="t">${gel(T.p)}</u>`};
  return x.k==='sunset'?[r,{raw:`<li class="ss"><b class="t">${H(c.ss)}</b><span>${K.t('მზე ზღვაში ჩადის','The sun goes down into the sea')}</span></li>`}]:[r]})));
 $$('[data-pick=len]').forEach(b=>radios(b,BOAT.map(([m,p])=>({v:m,on:m===S.len&&(B||b.dataset.boat!==undefined),h:`<b class="t">${dur(m)}</b><em class="t">${gel(p)}</em><small class="t">${S.g<10?K.t(`10 კაცზე თითო ${gel(p/10)}`,`${gel(p/10)} each for 10`):K.t(`თითოზე ${gel(Math.ceil(p/S.g))}`,`${gel(Math.ceil(p/S.g))} each`)}</small>`}))));
 $$('select[data-pick=st]').forEach(s=>{s.innerHTML=starts().map(a=>`<option value="${a}">${a<0?K.t('მზის ჩასვლაზე, ','For the sunset, ')+H(sunStart()):H(a)}</option>`).join('');s.value=S.st});
 $$('select[data-pick=trip]').forEach(s=>{s.innerHTML=`<optgroup label="${K.t('ადგილები საერთო გასვლაზე','Seats on a group trip')}">`+ls.filter(x=>free(S.d,x)).map(x=>`<option value="${x.id}">${H(x.a)} ${TR[x.k].n()}, ${gel(TR[x.k].p)}</option>`).join('')+`</optgroup><optgroup label="${K.t('მთელი იახტა','The whole boat')}">`+BOAT.map(([m,p])=>`<option value="boat${m}">${K.t('მთელი იახტა','Whole boat')}, ${dur(m)}, ${gel(p)}</option>`).join('')+'</optgroup>';s.value=B?'boat'+S.len:S.t});
 const o={n:c.n,dsh:S.d<=P.tomorrow?rel(S.d)+', '+L.date(c.d).split(', ')[1]:L.date(c.d),dt:L.date(c.d),dl:rel(S.d,true),a:H(c.a),b:H(c.b),ss:H(c.ss),len:dur(c.m),g:people(S.g),brd:H(c.a-15),boat:gel(bp(S.len)),beach:gel(Math.ceil(bp(S.len)/S.g)),blen:dur(S.len),
  how:B?K.t(`${people(S.g)}, თითო ≈ ${gel(Math.ceil(c.each))}`,`${people(S.g)}, ≈ ${gel(Math.ceil(c.each))} each`):`${people(S.g)} × ${gel(c.each)}`,
  st:c.w?(B?K.t('ზამთარში შეთანხმებით','By arrangement in winter'):K.t('ზამთარში მოთხოვნით','On request in winter')):(B?K.t('შეთანხმებით','By arrangement'):K.t('განრიგის მიხედვით','By timetable')),
  sum:`${L.date(c.d)}, ${H(c.a)}–${H(c.b)}, ${people(S.g)}`};
 for(const k in o)$$(`[data-p=${k}]`).forEach(e=>{if(e.textContent!==o[k])e.textContent=o[k]});
 $$('[data-tot]').forEach(e=>L.num(e,c.tot,gel));
 $$('.bar [data-bk]').forEach(e=>e.textContent=K.t('დაჯავშნა, ','Book a trip, ')+gel(c.tot));
 $$('[data-next]').forEach(e=>{const n=next(e.dataset.next);e.textContent=K.t('უახლოესი: ','Next: ')+rel(n.s).toLowerCase()+K.t(', ',' at ')+H(n.x.a)});
 /* seats or the whole boat: which is cheaper */
 const hint=$('#hint');if(hint&&!B){const m=Math.max(60,c.m),L2=BOAT.find(b=>b[0]>=m),n=Math.ceil(L2[1]/c.each);hint.textContent=S.g>=n?K.t(`მთელი იახტა (${dur(L2[0])}, ${gel(L2[1])}) ამ ადგილებზე ძვირი არ დაგიჯდებათ.`,`The whole boat for ${dur(L2[0])} is ${gel(L2[1])}, no more than these seats.`):K.t(`${n} სტუმრიდან მთელი იახტა (${dur(L2[0])}, ${gel(L2[1])}) უფრო ხელსაყრელია.`,`From ${n} guests the whole boat (${dur(L2[0])}, ${gel(L2[1])}) is the better price.`)}
 else if(hint)hint.textContent=K.t(`თითო ადამიანზე დაახლოებით ${gel(Math.ceil(c.each))}.`,`That is about ${gel(Math.ceil(c.each))} each.`);
 const key=S.d+S.m+S.t+S.len+S.st;if(old&&old!==key&&!K.reduced)$$('.pass .fill').forEach(e=>e.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300,easing:L.E}));old=key});
/* booking form, the same on the home and contact pages */
const f=$('#f');
if(f){const ed=$('.edit',f),cb=$('.chg',f),t=()=>cb.textContent=ed.hidden?K.t('შეცვლა','Change'):K.t('მზადაა','Done');cb.onclick=()=>{ed.hidden=!ed.hidden;cb.setAttribute('aria-expanded',!ed.hidden);t()};K.onLang(t);
 f.addEventListener('submit',e=>{e.preventDefault();const v=x=>f.elements[x].value.trim(),er=$('.err',f),bad=!v('name')?'name':v('phone').replace(/\D/g,'').length<6?'phone':'';
  f.elements.name.toggleAttribute('aria-invalid',bad==='name');f.elements.phone.toggleAttribute('aria-invalid',bad==='phone');
  er.textContent=bad==='name'?K.t('დაწერეთ თქვენი სახელი.','Please write your name.'):bad?K.t('დაწერეთ ტელეფონის ნომერი, რომ დაგიკავშირდეთ.','Please write a phone number so that we can reach you.'):'';if(bad){f.elements[bad].focus();return}
  const c=cur(),n=v('note'),B=S.m==='boat';
  K.message({to:'Poseidon',text:K.t(`გამარჯობა! მინდა დავჯავშნო: ${c.n}, ${dur(c.m)}.\n${L.date(c.d)}, გასვლა ${H(c.a)}, დაბრუნება ${H(c.b)}.\n${people(S.g)}, სულ დაახლოებით ${gel(c.tot)}.${c.w?'\n'+(B?'ვიცი, რომ ზამთარში დროს ამინდის მიხედვით ვათანხმებთ.':'ვიცი, რომ ზამთარში ეს გასვლა მხოლოდ მოთხოვნითაა. გთხოვთ, დამიდასტუროთ.'):''}${n?'\nშენიშვნა: '+n:''}\n${v('name')}, ${v('phone')}`,
   `Hello! I would like to book ${B?'the whole boat':'the '+c.n.toLowerCase()}, ${dur(c.m)}.\n${L.date(c.d)}, leaving ${H(c.a)}, back ${H(c.b)}.\n${people(S.g)}, about ${gel(c.tot)} in total.${c.w?'\n'+(B?'I know that in winter we agree the time by the weather.':'I know that this trip sails only on request in winter. Please confirm.'):''}${n?'\nNote: '+n:''}\n${v('name')}, ${v('phone')}`)})})}
/* price per guest for the whole boat */
const mx=$('#mx');
if(mx)K.onLang(()=>{const G=[10,20,40,70,120];mx.innerHTML=`<thead><tr><th scope="col">${K.t('დრო','Length')}</th><th scope="col" class="r">${K.t('მთელი იახტა','Whole boat')}</th>${G.map(n=>`<th scope="col" class="r">${K.t(n+' სტუმარი',n+' guests')}</th>`).join('')}</tr></thead><tbody>`+BOAT.map(([m,p])=>`<tr><th scope="row">${dur(m)}</th><td class="r pr t">${gel(p)}</td>${G.map(n=>`<td class="r t">${gel(Math.ceil(p/n))}</td>`).join('')}</tr>`).join('')+'</tbody>'});
/* sunset through the year */
const yr=$('#yr');
if(yr){const y0=+today.slice(0,4),q=i=>new Date(y0,0,1+i);
 const draw=()=>{const W=Math.round(yr.clientWidth||640),HT=W<460?240:290,G=54,Y=a=>20+(1290-a)*(HT-58)/255,X=i=>G+i/364*(W-G-10),d=day(S.d),i=Math.min(364,Math.round((d-new Date(d.getFullYear(),0,1))/864e5)),ss=sunset(d);
  let s='';for(let k=0;k<365;k+=7)s+=(k?'L':'M')+X(k).toFixed(1)+' '+Y(sunset(q(k))).toFixed(1);
  yr.setAttribute('viewBox',`0 0 ${W} ${HT}`);yr.innerHTML=[1080,1140,1200,1260].map(a=>`<line x1="${G}" x2="${W}" y1="${Y(a)}" y2="${Y(a)}" stroke="#b9d1ea"/><text x="0" y="${Y(a)+5}">${H(a)}</text>`).join('')+`<path d="${s}" fill="none" stroke="#0b4a9e" stroke-width="3" stroke-linejoin="round"/><circle cx="${X(i)}" cy="${Y(ss)}" r="9" fill="#ff7a61" stroke="#fff" stroke-width="3"/>`+K.t(['იან','აპრ','ივლ','ოქტ'],['Jan','Apr','Jul','Oct']).map((m,k)=>`<text x="${X(k*91.2)}" y="${HT-4}">${m}</text>`).join('')};
 on(draw);addEventListener('resize',draw);document.fonts.ready.then(draw);
 K.onLang(()=>yr.setAttribute('aria-label',K.t('მზის ჩასვლის დრო ბათუმში წლის განმავლობაში','Sunset time in Batumi through the year')))}
const Hh=['08:00','22:00'];L.status({mon:Hh,tue:Hh,wed:Hh,thu:Hh,fri:Hh,sat:Hh,sun:Hh});
}

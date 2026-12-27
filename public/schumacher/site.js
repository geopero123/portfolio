{const {$,$$,t}=K,TO='+995 597 17 17 68';
/* courses. All numbers here are samples: th = theory meetings, y / c = yard and city lessons by experience, r = price of one lesson; fee = state fees (sa.gov.ge, 26 Dec 2026) */
const TH=150,C={
 ba:{L:'B',ka:'B, ავტომატიკა',en:'B, automatic',th:6,y:[6,4,2],c:[12,8,4],r:40,fee:145},
 bm:{L:'B',ka:'B, მექანიკა',en:'B, manual',th:6,y:[8,5,3],c:[14,10,5],r:40,fee:145},
 a:{L:'A',ka:'A, მოტოციკლი',en:'A, motorcycle',th:6,y:[10,7,4],c:[0,0,0],r:45,fee:55},
 c:{L:'C',ka:'C, სატვირთო',en:'C, lorry',th:6,y:[6,4,2],c:[10,7,4],r:70,fee:205},
 r:{L:'B',ka:'B, მოწმობა უკვე მაქვს',en:'B, I already have a licence',th:0,y:[0,0,0],c:[6,6,6],r:40,fee:0}};
const W=['ორშ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'],WE=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],WL=['ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი','კვირა'],WLE=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const M=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS={1:[5],2:[1,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4]};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},dow=d=>(d.getDay()+6)%7,key=d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
const dm=d=>t(d.getDate()+' '+M[d.getMonth()],d.getDate()+' '+ME[d.getMonth()]),money=x=>Math.round(x).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾';
/* "from 3 February": Georgian months lose a vowel before -დან */
const from=d=>t(dm(d).replace(/ვალი$/,'ვლი').replace(/ვარი$/,'ვრი').replace(/ბერი$/,'ბრი')+'დან','from '+dm(d));
/* public holidays of Georgia, Orthodox Easter included, and the days around New Year: no lessons and no exams */
const easter=y=>{const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,f=d+e+114;return add(new Date(y,Math.floor(f/31)-1,f%31+1),13)};
const FIX=[1231,101,102,103,107,119,303,308,409,509,512,517,526,828,1014,1123],EC={};
const off=d=>{const y=d.getFullYear(),e=EC[y]||(EC[y]=[-2,-1,0,1].map(n=>key(add(easter(y),n))));return FIX.includes(key(d)%1e4)||e.includes(key(d))};
/* the plan: theory, theory exam, yard lessons, yard exam (within 30 days after theory), city lessons, city exam (from 15 days after the yard) */
const now=(()=>{const d=L.now();d.setHours(0,0,0,0);return d})();
const make=s=>{const c=C[s.k],nT=c.th,nY=c.y[s.x],nC=c.c[s.x],start=add(now,s.s||3);let block=[],o;
 const ok=d=>s.d.includes(dow(d))&&!off(d)&&!block.includes(key(d)),ex=d=>{while(dow(d)===6||off(d))d=add(d,1);return d};
 const take=(d,n)=>{const l=[];while(l.length<n){if(ok(d))l.push(d);d=add(d,1)}return l};
 for(let i=0;i<12;i++){const T=take(start,nT),aT=T.length?add(T[nT-1],1):start;let E={};o={T,Y:[],C:[],E};
  if(nY){let e=ex(aT);o.Y=take(aT,nY);
   E.y=ex(add(o.Y[nY-1],1));if(e<add(E.y,-30))e=ex(add(E.y,-30));E.t=e;
   if(i<11&&s.d.includes(dow(e))&&!block.includes(key(e))&&o.Y.some(d=>key(d)===key(e))){block=[key(e)];continue}
   if(i<11&&o.Y.some(d=>key(d)===key(e)))continue}
  if(nC){o.C=take(E.y?add(E.y,1):aT,nC);if(E.y){const m=add(E.y,15),l=add(o.C[nC-1],1);E.c=ex(m>l?m:l)}}
  break}
 const all=[...o.T,...o.Y,...o.C];o.c=c;o.first=all[0];o.last=all[all.length-1];o.n=nY+nC;o.lessons=all.length;o.price=(nT?TH:0)+o.n*c.r;o.end=o.E.c||o.E.y||o.last;
 o.mon=add(o.first,-dow(o.first));o.weeks=Math.floor(Math.round((o.end-o.mon)/864e5)/7)+1;return o};
/* one plan for all pages */
const KEY='schumacher-plan',S=(()=>{const d={k:'ba',x:0,d:[1,3],s:3};try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&C[s.k]&&s.x>=0&&s.x<3&&Array.isArray(s.d)&&s.d.length&&s.d.every(i=>i>=0&&i<7))Object.assign(d,{k:s.k,x:s.x,d:s.d,s:[3,14,30].includes(s.s)?s.s:3,own:!!s.own})}catch(e){}
 const q=new URLSearchParams(location.search).get('k');if(C[q]){d.k=q;d.own=true}return d})();
const subs=[],each=f=>{subs.push(f)},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},set=p=>{Object.assign(S,p,{own:true});save();subs.forEach(f=>f(make(S)))};
if(S.own)save();
const name=()=>t(C[S.k].ka,C[S.k].en),dayList=()=>S.d.map(i=>t(W[i],WE[i])).join(', ');
const lessons=n=>t(n+' გაკვეთილი',n+' lessons'),weeks=n=>t(n+' კვირა',n+(n===1?' week':' weeks'));
const examName=o=>o.E.c?t('ქალაქის გამოცდა','City exam'):o.E.y?t('მოედნის გამოცდა','Yard exam'):t('ბოლო გაკვეთილი','Last lesson');
const planText=()=>{const o=make(S);return t(`${name()}. ${o.T.length?'თეორია და ':''}${lessons(o.n)} საჭესთან, დღეები: ${dayList()}. პირველი გაკვეთილი: ${dm(o.first)}. ${examName(o)}: ${o.E.y?from(o.end):dm(o.end)}. სანიმუშო ფასი: ${money(o.price)}`,
 `${name()}. ${o.T.length?'Theory and ':''}${lessons(o.n)} at the wheel, days: ${dayList()}. First lesson: ${dm(o.first)}. ${examName(o)}: ${o.E.y?'from ':''}${dm(o.end)}. Sample price: ${money(o.price)}`)};

/* menu */
const mn=$('#menu'),mb=$('.mbtn');mb.onclick=()=>{mn.showModal();mb.setAttribute('aria-expanded','true')};$('[data-close]',mn).onclick=()=>mn.close();mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.close()));
/* the same three choices on every page: [data-k] category, [data-x] experience, [data-n] days a week, [data-d] weekdays, [data-s] start */
let uid=0;
const radios=(el,list,cur,on)=>{const n='g'+(++uid);const draw=()=>{el.innerHTML=list().map(([v,l,a])=>`<label><input type="radio" name="${n}" value="${v}"${String(cur())===String(v)?' checked':''}${a?` aria-label="${a}"`:''}><span>${l}</span></label>`).join('')};
 el.addEventListener('change',e=>on(e.target.value));K.onLang(draw);each(()=>$$('input',el).forEach(i=>i.checked=i.value===String(cur())))};
$$('select[data-k]').forEach(el=>{K.onLang(()=>{el.innerHTML=Object.keys(C).map(k=>`<option value="${k}">${t(C[k].ka,C[k].en)}</option>`).join('');el.value=S.k});el.addEventListener('change',()=>set({k:el.value}));each(()=>el.value=S.k)});
$$('.opt[data-k]').forEach(el=>radios(el,()=>Object.keys(C).map(k=>{const[a,b]=t(C[k].ka,C[k].en).split(', ');return[k,`<b>${a}</b><small>${t(b,b[0].toUpperCase()+b.slice(1))}</small>`]}),()=>S.k,v=>set({k:v})));
$$('[data-x]').forEach(el=>{radios(el,()=>[[0,t('არასდროს','Never')],[1,t('ცოტა','A little')],[2,t('კარგად','Well')]],()=>S.x,v=>set({x:+v}));const f=()=>{const w=el.closest('fieldset'),r=S.k==='r';$$('input',el).forEach(i=>i.disabled=r);w.classList.toggle('dis',r)};each(f);K.onLang(f)});
$$('[data-n]').forEach(el=>radios(el,()=>[1,2,3,4,5].map(n=>[n,n,t(n+' დღე კვირაში',n===1?'1 day a week':n+' days a week')]),()=>Math.min(5,S.d.length),v=>set({d:DAYS[v]})));
$$('[data-s]').forEach(el=>radios(el,()=>[[3,t('ამ დღეებში','In the next days')],[14,t('2 კვირაში','In 2 weeks')],[30,t('ერთ თვეში','In a month')]],()=>S.s||3,v=>set({s:+v})));
$$('[data-d]').forEach(el=>{K.onLang(()=>el.innerHTML=W.map((w,i)=>`<label><input type="checkbox" value="${i}"${S.d.includes(i)?' checked':''} aria-label="${t(WL[i],WLE[i])}"><span>${t(w,WE[i])}</span></label>`).join(''));
 el.addEventListener('change',e=>{const d=$$('input:checked',el).map(i=>+i.value);if(!d.length){e.target.checked=true;L.toast(t('ერთი დღე მაინც უნდა დარჩეს','Keep at least one day'));return}set({d})});each(()=>$$('input',el).forEach(i=>i.checked=S.d.includes(+i.value)))});
/* results that several places show */
const show=o=>{$$('[data-price]').forEach(e=>L.num(e,o.price,money));
 const w={first:dm(o.first),last:dm(o.last),end:o.E.y?from(o.end):dm(o.end),endname:examName(o),weeks:weeks(o.weeks),lessons:lessons(o.n),fee:o.c.fee?money(o.c.fee):'',days:t(`კვირაში ${S.d.length} დღე`,S.d.length===1?'1 day a week':`${S.d.length} days a week`),plan:planText()};
 $$('[data-o]').forEach(e=>e.textContent=w[e.dataset.o]);$$('[data-hasfee]').forEach(e=>e.hidden=!o.c.fee)};
each(show);K.onLang(()=>show(make(S)));
/* the way to the licence: one column a week (a row on the phone), lessons as blocks, exams as road signs */
const cal=$('#cal');if(cal){const MIN=14;
 const sign=(k,d,lv)=>`<div class="sg${lv?' hi':''}"><b>${{t:t('თეორიის <s>გამოცდა</s>','Theory <s>exam</s>'),y:t('მოედნის <s>გამოცდა</s>','Yard <s>exam</s>'),c:t('ქალაქის <s>გამოცდა</s>','City <s>exam</s>')}[k]}</b><span>${k==='c'||k==='y'&&!C[S.k].c[S.x]?from(d):dm(d)}</span></div>`;
 const draw=o=>{const n=Math.max(MIN,o.weeks),mark={};o.T.forEach(d=>mark[key(d)]='t');o.Y.forEach(d=>mark[key(d)]='y');o.C.forEach(d=>mark[key(d)]='c');const ex={};Object.keys(o.E).forEach(k=>{mark[key(o.E[k])]='e';ex[key(o.E[k])]=k});
  let h=`<div class="dn"><i></i>${W.map((w,i)=>`<i class="${S.d.includes(i)?'a':''}">${t(w,WE[i])[0]}<s>${t(w,WE[i]).slice(1)}</s></i>`).join('')}</div>`,pm=-1;
  for(let w=0;w<n;w++){const m=add(o.mon,w*7),mo=add(m,3).getMonth();let c='',s='';for(let i=0;i<7;i++){const q=key(add(m,i)),v=mark[q]||'';c+=`<u${v?` class="${v}"`:''}></u>`;if(ex[q])s+=sign(ex[q],add(m,i),ex[q]==='y')}
   h+=`<div class="wk${w>=o.weeks?' un':''}${w>=n-1?' en':''}${w===o.weeks-1?' lst':''}" style="--w:${w}">${s?`<div class="sgs">${s}</div>`:''}<i>${mo!==pm?t(M[mo].slice(0,3),ME[mo].slice(0,3)):''}</i>${c}</div>`;pm=mo}
  cal.style.setProperty('--n',n);cal.innerHTML=h;
  cal.setAttribute('aria-label',planText());
  $$('.key [data-l]').forEach(e=>e.hidden=!{t:o.T.length,y:o.Y.length,c:o.C.length,e:o.E.y}[e.dataset.l])};
 each(draw);K.onLang(()=>draw(make(S)))}

/* courses page: the plan stage by stage and the price line by line */
const rows=$('#rows');if(rows){const span=l=>l.length>1?`${dm(l[0])} – ${dm(l[l.length-1])}`:dm(l[0]);
 const draw=o=>{const r=[];if(o.T.length)r.push(['t',t('თეორია','Theory'),t(o.T.length+' შეხვედრა',o.T.length+' classes'),span(o.T)]);
  if(o.E.t)r.push(['e',t('თეორიის გამოცდა','Theory exam'),t('მომსახურების სააგენტოში','At the Service Agency'),dm(o.E.t)]);
  if(o.Y.length)r.push(['y',t('მოედანი','Yard'),lessons(o.Y.length),span(o.Y)]);
  if(o.E.y)r.push(['e',t('მოედნის გამოცდა','Yard exam'),t('თეორიიდან 30 დღის ვადაში','Within 30 days after theory'),dm(o.E.y)]);
  if(o.C.length)r.push(['c',t('ქალაქი','City'),lessons(o.C.length),span(o.C)]);
  if(o.E.c)r.push(['e',t('ქალაქის გამოცდა','City exam'),t('მოედნიდან 15 დღის შემდეგ','From 15 days after the yard'),from(o.E.c)]);
  rows.innerHTML=r.map(x=>`<li class="${x[0]}"><i></i><b>${x[1]}</b><span>${x[2]}</span><em>${x[3]}</em></li>`).join('');
  const p=[];if(o.T.length)p.push([t('თეორიის კურსი','Theory course'),money(TH)]);p.push([t(`${o.n} გაკვეთილი, თითო ${money(o.c.r)}`,`${o.n} lessons at ${money(o.c.r)}`),money(o.n*o.c.r)]);
  $('#bill').innerHTML=p.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')};
 each(draw);K.onLang(()=>draw(make(S)))}
/* forms: both end in the same message */
const bad=(f,e)=>{let first;$$('input[required]',f).forEach(i=>{const no=!i.value.trim()||i.type==='tel'&&i.value.replace(/\D/g,'').length<9;no?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(no&&!first)first=i});e.hidden=!first;if(first){e.textContent=first.type==='tel'?t('ჩაწერეთ ტელეფონის სრული ნომერი.','Please enter the full phone number.'):t('ჩაწერეთ თქვენი სახელი.','Please enter your name.');first.focus()}return first};
$$('#f,#cf').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(bad(f,$('.err',f)))return;
 const w=f.elements.w,n=f.elements.note,when=w?[t('ნებისმიერ დროს','any time'),t('შუადღემდე','before noon'),t('საღამოს','in the evening')][w.value]:'',q=n?n.value.trim():'',plan=planText();
 K.message({to:TO,text:t(`გამარჯობა! მინდა გაკვეთილზე ჩაწერა.\n${plan}\nსახელი: ${f.elements.name.value}\nტელეფონი: ${f.elements.tel.value}${when?'\nდამირეკეთ: '+when:''}${q?'\n'+q:''}`,`Hello! I would like to book a lesson.\n${plan}\nName: ${f.elements.name.value}\nPhone: ${f.elements.tel.value}${when?'\nPlease call: '+when:''}${q?'\n'+q:''}`)})}));
$$('input[required]').forEach(i=>i.addEventListener('input',()=>i.removeAttribute('aria-invalid')));
/* yard exercises, seen from above */
const el=$('#el');if(el){const car=(x,y,r=0,c='#fff')=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-25" y="-12" width="50" height="24" rx="6" fill="${c}"/><path d="M7-8.500l7 2v13l-7 2zM-13-8l-5 1.500v13l5 1.500z" fill="#2a2d31"/></g>`,
 cone=(x,y)=>`<circle cx="${x}" cy="${y}" r="5.500" fill="#fff"/><circle cx="${x}" cy="${y}" r="2" fill="#2a2d31"/>`,
 w=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="2.500"/>`,way=d=>`<path d="${d}" fill="none" stroke="#8cc3e2" stroke-width="3" stroke-dasharray="9 6" marker-end="url(#ar)"/>`;
 const E=[
 ['პარალელური პარკირება','Parallel parking','უკუსვლით დგებით ორ ავტომობილს შორის.','You reverse in between two cars.',w('M0 158H300')+car(62,138,0,'#8c9298')+car(238,138,0,'#8c9298')+car(236,86)+way('M206 86C178 86 176 138 128 138')],
 ['ზიგზაგი','Slalom','კონუსებს რიგრიგობით უვლით გვერდს.','You weave between the cones.',[70,120,170,220].map(x=>cone(x,95)).join('')+car(30,95,-35)+way('M48 80C62 62 80 62 95 95S130 128 145 95S180 62 195 95S232 128 262 100')],
 ['შემოსაბრუნებელი უბანი','Turning in a narrow space','ვიწრო ადგილას მიმართულებას იცვლით.','You change direction where the width is limited.',w('M20 32H280M20 160H280')+car(52,130)+way('M80 130C130 130 160 100 164 52')+way('M170 48C174 90 190 118 226 128')+way('M222 122C190 88 130 62 62 62')],
 ['უკუსვლით პარკირება','Reverse parking','უკუსვლით შედიხართ მონიშნულ ადგილას.','You reverse into a marked bay.',w('M88 180V108M150 180V108M212 180V108')+car(119,146,-90,'#8c9298')+car(238,60)+way('M208 60C184 60 181 88 181 150')],
 ['რვიანი','Figure eight','რვიანს შემოხაზავთ ხაზზე გადასვლის გარეშე.','You drive an eight without crossing the line.',cone(98,95)+cone(202,95)+`<g fill="none" stroke="#fff" stroke-width="2.500"><circle cx="98" cy="95" r="26"/><circle cx="202" cy="95" r="26"/></g>`+way('M150 95C172 30 252 34 252 95S172 160 150 95S48 34 48 95S118 158 142 112')+car(40,95,-90)],
 ['აღმართი','Hill start','ჩერდებით აღმართზე და უკან დაგორების გარეშე იძვრით.','You stop on the slope and start without rolling back.','<path d="M0 162H60L210 92H300V190H0z" fill="#43474d"/>'+w('M0 162H60L210 92H300')+'<g transform="translate(122 120) rotate(-25)"><path d="M-30 3v-11l12-3 9-10h19l10 10 10 3v11z" fill="#fff"/><circle cx="-17" cy="4" r="6.500" fill="#1f2225" stroke="#fff" stroke-width="2.500"/><circle cx="17" cy="4" r="6.500" fill="#1f2225" stroke="#fff" stroke-width="2.500"/></g>'+way('M150 74L208 47H262')]];
 K.onLang(()=>el.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8cc3e2"/></marker></defs></svg>'+E.map(x=>`<li><svg viewBox="0 0 300 190" aria-hidden="true">${x[4]}</svg><b>${t(x[0],x[1])}</b><p>${t(x[2],x[3])}</p></li>`).join(''))}
/* no confirmed opening hours, so no live status (data-live, data-week) */
}
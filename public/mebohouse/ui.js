/* UI: fields, prices, calendar and the booking request, the same on every page */
const UI=(()=>{
const{$,$$,t,s,ROOMS,at,iso,sh,lg,hm,gel,nights,guests}=S;let opt=[],subs=[];
const key=r=>r.slice().sort().join('+'),same=(a,b)=>key(a)===key(b);
const settle=()=>{opt=S.choices(s.g);if(!opt.some(r=>same(r,s.r)))s.r=(opt.find(r=>r.some(k=>s.r.includes(k)))||opt[0]).slice()};
const opts=(n,st,f)=>Array.from({length:n},(_,i)=>`<option value="${i*st}">${f(i*st)}</option>`).join('');
const draw=()=>{settle();const a=S.night(),b=S.leave(),A=S.arr(),day=Math.floor(A/1440);
 $$('[data-day0]').forEach(e=>e.textContent=sh(at(s.l)));$$('.dt').forEach(e=>e.setAttribute('aria-label',(s.air?t('ჩამოფრენის დღე: ','Landing day: '):t('ჩამოსვლის დღე: ','Arrival day: '))+lg(at(s.l))+t('. შეცვლა','. Change')));
 $$('[data-hh]').forEach(e=>e.value=Math.floor(s.h/60));$$('[data-mm]').forEach(e=>e.value=s.h%60);
 $$('[data-v=g]').forEach(e=>e.textContent=s.g);$$('[data-v=n]').forEach(e=>e.textContent=s.n);
 $$('[data-st]').forEach(e=>{const k=e.dataset.st,v=s[k]+ +e.dataset.d;e.disabled=v<1||v>(k==='g'?12:21)});
 $$('[data-sel=r]').forEach(e=>{e.innerHTML=opt.map(r=>`<option value="${key(r)}">${S.rn(r)}, ${gel(S.sum(r))}</option>`).join('');e.value=key(s.r)});
 $$('[data-sel=air]').forEach(e=>e.value=s.air?'1':'0');$$('[data-air]').forEach(e=>e.hidden=!s.air);
 $$('[data-lland]').forEach(e=>e.textContent=s.air?t('ჩამოფრენის დღე და საათი','Landing day and time'):t('ჩამოსვლის დღე და საათი','Arrival day and time'));
 $$('[data-br]').forEach(e=>e.checked=s.b);$$('[data-car]').forEach(e=>e.checked=s.car);
 $$('[data-first]').forEach(e=>e.textContent=sh(a));$$('[data-last]').forEach(e=>e.textContent=sh(b));$$('[data-firstl]').forEach(e=>e.textContent=lg(a));
 $$('[data-stay]').forEach(e=>e.textContent=t(`${sh(a)} – ${sh(b)}, ${nights(s.n)}`,`${sh(a)} to ${sh(b)}, ${nights(s.n)}`));
 $$('[data-house]').forEach(e=>e.textContent=t(`სახლში დაახლოებით ${hm(A)}-ზე`,`At the house about ${hm(A)}`));
 $$('[data-which]').forEach(e=>{const l=S.past()==='late';e.innerHTML=l?t(`ღამით მოდიხართ, ამიტომ პირველი ღამე <b>${lg(a)}ა</b>. სწორედ ის უნდა დაჯავშნოთ.`,`You arrive in the small hours, so the first night to book is <b>${lg(a)}</b>.`):t(`პირველი ღამე: <b>${lg(a)}</b>.`,`The first night to book is <b>${lg(a)}</b>.`)});
 $$('[data-from]').forEach(e=>L.num(e,S.cost(opt.slice().sort((x,y)=>S.sum(x)-S.sum(y))[0]),v=>t(`${gel(v)}-\u2060დან`,`from ${gel(v)}`)));
 $$('[data-total]').forEach(e=>L.num(e,S.cost(),gel));$$('[data-rooms]').forEach(e=>e.textContent=S.rn(s.r));
 $$('[data-nights]').forEach(e=>e.textContent=t(`${nights(s.n)}, ${guests(s.g)}`,`${nights(s.n)}, ${guests(s.g)}`));
 $$('[data-with]').forEach(e=>e.textContent=s.b?t('საუზმით','with breakfast'):t('საუზმის გარეშე','without breakfast'));
 $$('[data-cost]').forEach(e=>{const r=ROOMS[e.dataset.cost];e.textContent=r.max<s.g?t(`${guests(s.g)}: კიდევ ერთი ოთახი დაგჭირდებათ`,`${guests(s.g)} need one more room`):t(`${nights(s.n)}: ${gel(r.p*s.n)}`,`${gel(r.p*s.n)} for ${nights(s.n)}`)});
 $$('[data-ask]').forEach(e=>{const p=S.past();e.textContent=p==='late'?t(`შუაღამის შემდეგ მოდიხართ. მოთხოვნაში სახლს ვკითხავთ, ვინ დაგხვდებათ დაახლოებით ${hm(A)}-ზე.`,`You arrive after midnight. Your request asks who lets you in at about ${hm(A)}.`):p==='early'?t('ოთახი 13:00-იდანაა. მოთხოვნაში სახლს ვკითხავთ, შეგიძლიათ თუ არა ბარგის დატოვება.','Rooms are ready from 13:00. Your request asks if you can leave your bags.'):t('ამ დროს შესვლა ღიაა (13:00-იდან შუაღამემდე).','Check-in is open at that time (13:00 to midnight).')});
 subs.forEach(f=>f());S.save()};
/* ---- calendar: one tap, the day you land */
let dlg,m0;
const month=(y,m)=>{const f=new Date(y,m,1),k=(f.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),td=S.today();let h='<i></i>'.repeat(k);
 for(let i=1;i<=n;i++){const d=iso(new Date(y,m,i));h+=`<button type="button" data-day="${d}"${d<td?' disabled':''}${d===s.l?' class="a" aria-pressed="true"':''} aria-label="${lg(new Date(y,m,i))}">${i}</button>`}
 return`<div class="mo"><h3>${t(S.MK[m],S.ME[m])} ${y}</h3><div class="wd">${t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su').split(' ').map(x=>`<span>${x}</span>`).join('')}</div><div class="gd">${h}</div></div>`};
const cal=()=>{const n=L.now(),two=innerWidth>760,x=new Date(m0.getFullYear(),m0.getMonth()+1,1);$('.cb',dlg).innerHTML=month(m0.getFullYear(),m0.getMonth())+(two?month(x.getFullYear(),x.getMonth()):'');$('[data-mv="-1"]',dlg).disabled=m0<=new Date(n.getFullYear(),n.getMonth(),1);
 $('.ct',dlg).textContent=s.air?t('რა დღეს ჩამოფრინდებით?','Which day does your plane land?'):t('რა დღეს მოხვალთ?','Which day do you arrive?');$('.cn',dlg).textContent=t('თუ შუაღამის შემდეგ ჩამოფრინდებით, ბილეთზე მითითებული თარიღი აირჩიეთ. სწორ ღამეს საიტი თვითონ დათვლის.','Landing after midnight? Take the date on your ticket. The site works out the right night.')};
const openCal=()=>{if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';dlg.innerHTML='<div class="ch"><p class="ct"></p><button type="button" data-mv="-1"><i></i></button><button type="button" data-mv="1"><i class="n"></i></button></div><div class="cb"></div><p class="cn"></p>';document.body.append(dlg);
  dlg.addEventListener('click',e=>{const d=e.target.closest('[data-day]'),v=e.target.closest('[data-mv]');if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();return}if(v){m0=new Date(m0.getFullYear(),m0.getMonth()+ +v.dataset.mv,1);cal()}if(d){s.l=d.dataset.day;draw();cal();setTimeout(()=>dlg.close(),220)}})}
 $('[data-mv="-1"]',dlg).setAttribute('aria-label',t('წინა თვე','Previous month'));$('[data-mv="1"]',dlg).setAttribute('aria-label',t('შემდეგი თვე','Next month'));dlg.setAttribute('aria-label',t('თარიღი','Date'));const c=at(s.l);m0=new Date(c.getFullYear(),c.getMonth(),1);cal();dlg.showModal();$('.a',dlg)?.focus({preventScroll:true})};
/* ---- the message a live site would send */
const text=()=>{const v=i=>($(i)?.value||'').trim(),a=S.night(),b=S.leave(),A=hm(S.arr()),p=S.past(),L1=lg(at(s.l)),L2=hm(s.h);
 const q=[];if(p==='late')q.push(t(`შესვლა შუაღამემდე წერია. დაახლოებით ${A}-ზე ვინმე დაგვხვდება?`,`Check-in is listed until midnight. Can somebody let us in at about ${A}?`));if(p==='early')q.push(t('ოთახის მზადყოფნამდე ბარგის დატოვება შეგვიძლია?','Can we leave our bags until the room is ready?'));if(s.air&&s.car)q.push(t('აეროპორტიდან მანქანით წაგვიყვანთ და რა ღირს?','Can you arrange a car from the airport, and what does it cost?'));
 return t(`გამარჯობა! მინდა ოთახის დაჯავშნა.\nპირველი ღამე: ${lg(a)}\nგამგზავრება: ${lg(b)} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', საუზმით':''}\n${s.air?`ჩამოვფრინდებით: ${L1}, ${L2}. სახლში ვიქნებით დაახლოებით ${A}-ზე.`:`ჩამოვალთ: ${L1}, დაახლოებით ${L2}.`}\nსაიტზე ნაჩვენები ფასი: ${gel(S.cost())}`,
 `Hello! I would like to book a room.\nFirst night: ${lg(a)}\nDeparture: ${lg(b)} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', with breakfast':''}\n${s.air?`Our plane lands on ${L1} at ${L2}. We can be at the house at about ${A}.`:`We arrive on ${L1} at about ${L2}.`}\nPrice shown on the site: ${gel(S.cost())}`)+(q.length?'\n\n'+q.join('\n'):'')+`\n\n${v('#nt')?v('#nt')+'\n':''}${v('#nm')}, ${v('#ph')}`};
const go=e=>{const q=x=>e.target.closest(x),st=q('[data-st]'),b=q('[data-pick]'),l=q('[data-land]');if(q('[data-cal]')){openCal();return}
 if(st){s[st.dataset.st]+= +st.dataset.d;draw()}if(l){s.h=+l.dataset.land;s.air=true;draw()}
 if(b){const k=b.dataset.pick,o=S.choices(s.g);s.r=(o.find(r=>r.includes(k))||[k]).slice();draw();$('#book').scrollIntoView()}};
const change=e=>{const x=e.target,d=x.dataset;if(d.sel==='r')s.r=x.value.split('+');else if(d.sel==='air')s.air=x.value==='1';else if('br'in d)s.b=x.checked;else if('car'in d)s.car=x.checked;else if('hh'in d)s.h=+x.value*60+s.h%60;else if('mm'in d)s.h=Math.floor(s.h/60)*60+ +x.value;else return;draw()};
const start=()=>{const z=v=>String(v).padStart(2,'0');$$('[data-hh]').forEach(e=>e.innerHTML=opts(24,1,z));$$('[data-mm]').forEach(e=>e.innerHTML=opts(12,5,z));
 document.addEventListener('click',go);document.addEventListener('change',change);
 $('#f')?.addEventListener('submit',e=>{e.preventDefault();K.message({to:'Mebohouse',text:text()});$('#sent')?.removeAttribute('hidden')});
 const m=$('#menu'),b=$('#mb');b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});m.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 const h=document.documentElement;K.onLang(l=>{document.title=l==='ka'?h.dataset.tka:h.dataset.ten;draw()})};
return{start,draw,text,on:f=>subs.push(f)}})();

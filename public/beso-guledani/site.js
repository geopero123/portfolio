/* one stay for the whole site: dates, guests, room, meals, walk. Everything on the page reads it and every total is counted here */
const T=K.t,$=K.$,$$=K.$$;
const ROOMS={twin:{p:100,c:2,n:['ოთახი ორი საწოლით','Twin room'],s:['ორსაწოლიანი','twin']},double:{p:90,c:2,n:['ოთახი დიდი საწოლით','Double room'],s:['დიდსაწოლიანი','double']},triple:{p:130,c:3,n:['სამადგილიანი ოთახი','Triple room'],s:['სამადგილიანი','triple']}};
const SUP=40,BRE=20,MIN=90;
const WALKS={
 chalaadi:{n:['ჭალაადის მყინვარი','Chalaadi Glacier'],km:'5.2',up:270,t:['2 საათი','2 hours'],m:[4,11],best:6,need:2,w:['ჭალაადის მყინვარამდე','the Chalaadi Glacier'],note:['პირველ 8 კმ-ს ტაქსით გაივლით. მყინვართან ქვები ცვივა, ახლოს ნუ მიხვალთ.','A taxi takes you the first 8 km. Stones fall near the ice, so keep back from it.']},
 zuruldi:{n:['ზურულდი, ხედი უშბაზე','Zuruldi, view of Ushba'],km:'6',up:390,t:['2 საათი','2 hours'],m:[1,12],best:7,need:2,w:['ზურულდის ქედზე','the Zuruldi ridge'],note:['მაღლა ჰაწვალის საბაგიროთი ახვალთ: დაახლოებით 10:00-დან 16:00-მდე, ორივე მიმართულებით 20 ₾. გასვლამდე გვკითხეთ, მუშაობს თუ არა.','You go up by the Hatsvali lift, about 10:00 to 16:00, 20 ₾ there and back. Ask us first if it is running.']},
 koruldi:{n:['ქორულდის ტბები','Koruldi Lakes'],km:'14',up:1340,t:['6-10 საათი','6 to 10 hours'],m:[6,10],best:7,need:2,w:['ქორულდის ტბებამდე','the Koruldi Lakes'],note:['აღმართი თავიდანვე ციცაბოა, გზაზე წყალი არ არის. ჯიპი ჯვრამდე დაახლოებით 100 ₾ ღირს და აღმართის ნახევარს გაგიადვილებთ.','Steep from the start and no water on the way. A jeep to the cross costs about 100 ₾ a car and saves you half of the climb.']},
 ushguli:{n:['უშგულამდე ფეხით','On foot to Ushguli'],km:'57',up:3106,t:['4 დღე','4 days'],m:[6,10],best:7,need:5,w:['უშგულამდე ფეხით','the walk to Ushguli'],note:['ღამეებს ჟაბეშში, ადიშსა და იფრარში გაათევთ. უკან მიკროავტობუსი მოდის, ადგილი 60-80 ₾.','You sleep in Zhabeshi, Adishi and Iprari. A van brings you back, 60 to 80 ₾ a seat.']}};
const LEGS=[['ჟაბეში','Zhabeshi',16,760,['5-6 საათი','5 to 6 hours']],['ადიში','Adishi',11,910,['4-5 საათი','4 to 5 hours']],['იფრარი','Iprari',19,860,['7-9 საათი','7 to 9 hours']],['უშგული','Ushguli',12,680,['3-5 საათი','3 to 5 hours']]];
const MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MD=['იანვარში','თებერვალში','მარტში','აპრილში','მაისში','ივნისში','ივლისში','აგვისტოში','სექტემბერში','ოქტომბერში','ნოემბერში','დეკემბერში'];
const DK=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],DE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const day=(d,n=0)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),today=day(L.now()),last=day(today,540);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,from=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const D1=d=>T(`${DK[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()].slice(0,3)}`,`${DE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`),D2=d=>T(`${d.getDate()} ${MK[d.getMonth()]}`,`${d.getDate()} ${ME[d.getMonth()]}`);
const gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,T(' ',','))+' ₾';
const nts=n=>T(`${n} ღამე`,`${n} night${n>1?'s':''}`),gst=n=>T(`${n} სტუმარი`,`${n} guest${n>1?'s':''}`);
const S={arr:null,n:3,g:2,room:'double',sup:false,bre:false,walk:null,own:false};
/* first free Friday from two weeks on, only as a start */
{let d=day(today,14);while(d.getDay()!==5)d=day(d,1);S.arr=d}
try{const o=JSON.parse(sessionStorage.getItem('beso')||'null');if(o&&from(o.arr)>=today){Object.assign(S,o);S.arr=from(o.arr)}}catch(e){}
{const r=new URLSearchParams(location.search).get('room');if(ROOMS[r]){S.room=r;S.pick=true}}
const openIn=(k,m)=>m>=WALKS[k].m[0]&&m<=WALKS[k].m[1],closed=(k,m)=>T(`${MD[m]} ეს ბილიკი თოვლშია. იხსნება ${MD[WALKS[k].m[0]-1]}.`,`In ${ME[m]} there is snow on this path. It opens in ${ME[WALKS[k].m[0]-1]}.`);
const paid=s=>s.walk==='ushguli'?s.n-3:s.n;
/* which rooms are needed for the guests when this one is wanted */
const set=(g,r)=>{const o=Object.keys(ROOMS).filter(k=>k!==r);let b=null;for(let i=0;i<4;i++){const x=[r,...o.filter((_,j)=>i>>j&1)],c=x.reduce((a,k)=>a+ROOMS[k].c,0),p=x.reduce((a,k)=>a+ROOMS[k].p,0);if(c>=g&&(!b||p<b.p))b={x,p}}return b};
const cheap=g=>Object.keys(ROOMS).map(r=>set(g,r)).filter(Boolean).sort((a,b)=>a.p-b.p)[0];
const total=s=>{const n=paid(s),r=set(s.g,s.room);return{n,rooms:r.x,room:r.p*n,sup:s.sup?SUP*s.g*n:0,bre:s.bre?BRE*s.g*n:0,get sum(){return this.room+this.sup+this.bre}}};
const names=x=>x.length===1?T(...ROOMS[x[0]].n):x.length===3?T('სამივე ოთახი','All three rooms'):T(`ორი ოთახი: ${ROOMS[x[0]].s[0]} და ${ROOMS[x[1]].s[0]}`,`Two rooms: ${ROOMS[x[0]].s[1]} and ${ROOMS[x[1]].s[1]}`);
const subs=[];const onStay=f=>subs.push(f);
const stay=(o={},own=true)=>{Object.assign(S,o);if(o.room)S.pick=true;if(o.g){S.g=K.clamp(o.g,1,7);if(!S.pick||ROOMS[S.room].c<S.g){S.room=cheap(S.g).x[0];S.pick=false}}if(own)S.own=true;if(S.walk==='ushguli'&&S.n<5)S.n=5;S.n=K.clamp(S.n,1,21);S.g=K.clamp(S.g,1,7);try{sessionStorage.setItem('beso',JSON.stringify({...S,arr:iso(S.arr)}))}catch(e){}subs.forEach(f=>f())};
const dep=()=>day(S.arr,S.n);
/* small counters: <div class="st" data-st="g|n"> */
const counter=(el,k,get,put,lo,hi,lab)=>{el.innerHTML='<button type="button"></button><output></output><button type="button" class="p"></button>';const[a,o,b]=el.children;a.onclick=()=>put(get()-1);b.onclick=()=>put(get()+1);return()=>{const v=get();o.textContent=v;a.disabled=v<=lo();b.disabled=v>=hi;a.setAttribute('aria-label',lab()+': '+T('შემცირება','fewer'));b.setAttribute('aria-label',lab()+': '+T('მომატება','more'))}};
/* calendar, one window for all date fields */
const Cal=(()=>{let d,m,a,b,pick;const el=()=>{d=document.createElement('dialog');d.className='cal';d.innerHTML='<div class="frz"></div><div class="ch"><p></p><div><button type="button" class="pv"></button><button type="button" class="nx"></button></div></div><div class="cm"></div><div class="cf"><span class="sm mut"></span><button type="button" class="btn"></button></div>';document.body.append(d);
  d.addEventListener('click',e=>{if(e.target===d)d.close()});$('.pv',d).onclick=()=>{m=new Date(m.getFullYear(),m.getMonth()-1,1);draw()};$('.nx',d).onclick=()=>{m=new Date(m.getFullYear(),m.getMonth()+1,1);draw()};
  $('.cf .btn',d).onclick=()=>{if(a&&!b)b=day(a,1);stay({arr:a,n:Math.round((b-a)/864e5)});d.close()};
  $('.cm',d).addEventListener('click',e=>{const t=e.target.closest('button[data-d]');if(!t)return;const v=from(t.dataset.d);if(pick==='b'&&a&&v>a){b=v;pick='a'}else{a=v;b=null;pick='b'}draw(t.dataset.d)})};
 const month=q=>{const f=(q.getDay()+6)%7,n=new Date(q.getFullYear(),q.getMonth()+1,0).getDate();let h=`<div><h4>${T(MK[q.getMonth()],ME[q.getMonth()])} ${q.getFullYear()}</h4><div class="cg">`+[1,2,3,4,5,6,0].map(i=>`<i>${T(DK[i],DE[i].slice(0,2))}</i>`).join('')+'<span></span>'.repeat(f);for(let i=1;i<=n;i++){const v=new Date(q.getFullYear(),q.getMonth(),i),c=a&&+v===+a?'a':b&&+v===+b?'b':a&&b&&v>a&&v<b?'in':'';h+=`<button type="button" data-d="${iso(v)}"${c?` class="${c}"`:''}${v<today||v>last?' disabled':''}${c==='a'||c==='b'?' aria-pressed="true"':''} aria-label="${D2(v)}">${i}</button>`}return h+'</div></div>'};
 const draw=foc=>{$('.ch p',d).textContent=pick==='b'?T('აირჩიეთ გამგზავრების დღე','Choose the day you leave'):T('აირჩიეთ ჩამოსვლის დღე','Choose the day you arrive');$('.pv',d).setAttribute('aria-label',T('წინა თვე','Previous month'));$('.nx',d).setAttribute('aria-label',T('შემდეგი თვე','Next month'));$('.pv',d).disabled=m<=today;$('.nx',d).disabled=m>last;
  $('.cm',d).innerHTML=month(m)+month(new Date(m.getFullYear(),m.getMonth()+1,1));const n=a&&b?Math.round((b-a)/864e5):0;$('.cf span',d).textContent=n?`${D2(a)} ${T('-','to')} ${D2(b)}, ${nts(n)}`:a?D2(a):'';$('.cf .btn',d).textContent=T('არჩევა','Use these dates');if(foc)$(`[data-d="${foc}"]`,d)?.focus()};
 return w=>{if(!d)el();a=S.arr;b=dep();pick=w;m=new Date(S.arr.getFullYear(),S.arr.getMonth(),1);draw();d.setAttribute('aria-label',T('თარიღები','Dates'));d.showModal();$('.cm .'+(w==='a'?'a':'b'),d)?.focus()}})();
/* every place that shows the stay */
const paint=[];
$$('[data-arr]').forEach(b=>{b.onclick=()=>Cal('a');paint.push(()=>b.textContent=D1(S.arr))});
$$('[data-dep]').forEach(b=>{b.onclick=()=>Cal('b');paint.push(()=>b.textContent=D1(dep()))});
$$('[data-pickdates]').forEach(b=>b.onclick=()=>Cal('a'));
$$('[data-th]').forEach(e=>new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();e.classList.add('on')}},{threshold:.3}).observe(e));
$$('[data-g]').forEach(e=>paint.push(counter(e,'g',()=>S.g,v=>stay({g:v}),()=>1,7,()=>T('სტუმრები','Guests'))));
$$('[data-qt]').forEach(e=>paint.push(()=>{const t=cheap(S.g).p*paid(S);e.innerHTML=`<span>${nts(paid(S))}, ${gst(S.g)}</span><div class="v num">${T(gel(t)+'-დან','from '+gel(t))}</div>`}));
$$('[data-rp]').forEach(e=>paint.push(()=>{const r=set(S.g,e.dataset.rp),n=paid(S),p=gel(r.p*n);e.textContent=r.x.length===1?T(`${nts(n)}: ${p}`,`${p} for ${nts(n)}`):T(`${gst(S.g)}, ${r.x.length} ოთახი, ${nts(n)}: ${p}`,`${p} for ${S.g} guests in ${r.x.length} rooms, ${nts(n)}`)}));
$$('[data-dates]').forEach(e=>paint.push(()=>e.textContent=T(`${D2(S.arr)} - ${D2(dep())}, ${gst(S.g)}`,`${D2(S.arr)} to ${D2(dep())}, ${gst(S.g)}`)));
$$('[data-room]').forEach(b=>b.addEventListener('click',()=>stay({room:b.dataset.room})));
const fillRoom=s=>{s.innerHTML=Object.entries(ROOMS).map(([k,r])=>`<option value="${k}">${T(...r.n)}, ${gel(r.p)}</option>`).join('')};
$$('select[data-rs]').forEach(s=>{s.onchange=()=>stay({room:s.value});paint.push(()=>{fillRoom(s);s.value=S.room})});
$$('input[data-sup]').forEach(c=>{c.onchange=()=>stay({sup:c.checked});paint.push(()=>c.checked=S.sup)});
$$('input[data-bre]').forEach(c=>{c.onchange=()=>stay({bre:c.checked});paint.push(()=>c.checked=S.bre)});
onStay(()=>paint.forEach(f=>f()));
/* form */
{const f=$('#f');if(f){const box=$('[data-sum]',f),ws=$('select[data-ws]',f);
 if(ws){ws.onchange=()=>stay({walk:ws.value||null});paint.push(()=>{ws.innerHTML=`<option value="">${T('ჯერ არ ვიცით','Not decided yet')}</option>`+Object.entries(WALKS).map(([k,w])=>`<option value="${k}">${T(...w.n)}</option>`).join('');ws.value=S.walk||''})}
 paint.push(()=>{const t=total(S),ln=(a,b)=>`<div class="ln"><span>${a}</span><span class="nw num">${b}</span></div>`;box.innerHTML=ln(`${names(t.rooms)}, ${nts(t.n)}`,gel(t.room))+(t.sup?ln(T('ვახშამი ყოველ საღამოს','Supper every evening'),gel(t.sup)):'')+(t.bre?ln(T('საუზმე ყოველ დილით','Breakfast every morning'),gel(t.bre)):'')+(S.walk==='ushguli'?`<div class="ln mut sm"><span>${T('სამ ღამეს უშგულის გზაზე გაათევთ, ამ ღამეებში ჩვენთან არ იხდით.','You spend three nights on the way to Ushguli and pay us nothing for them.')}</span></div>`:'')+(S.walk&&!openIn(S.walk,S.arr.getMonth()+1)?`<div class="ln sm"><strong>${closed(S.walk,S.arr.getMonth())}</strong></div>`:'')+`<div class="ln t"><span>${D2(S.arr)} ${T('-','to')} ${D2(dep())}, ${gst(S.g)}</span><b class="num">${gel(t.sum)}</b></div>`});
 const need=[['name',()=>T('ჩაწერეთ თქვენი სახელი','Please write your name'),v=>v.trim().length>1],['tel',()=>T('ჩაწერეთ ტელეფონის ნომერი, რომ გიპასუხოთ','Please write a phone number so we can answer'),v=>v.replace(/\D/g,'').length>=6]];
 const mark=(i,m)=>{const p=i.closest('.f');let e=$('.er',p);if(m){if(!e){e=document.createElement('p');e.className='er';e.id=i.id+'-e';p.append(e)}e.textContent=m;i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',e.id)}else{e?.remove();i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')}};
 need.forEach(([n,m,ok])=>f.elements[n].addEventListener('input',()=>{if(ok(f.elements[n].value))mark(f.elements[n])}));
 f.noValidate=true;f.addEventListener('submit',e=>{e.preventDefault();let bad=null;need.forEach(([n,m,ok])=>{const i=f.elements[n],g=ok(i.value);mark(i,g?'':m());if(!g&&!bad)bad=i});if(bad){bad.focus();return}
  const t=total(S),nt=f.elements.note?.value.trim(),w=S.walk&&WALKS[S.walk],meals=[S.bre&&T('საუზმე','breakfast'),S.sup&&T('ვახშამი','supper')].filter(Boolean).join(T(' და ',' and '));
  const text=T(`გამარჯობა! მინდა ოთახის დაჯავშნა.\n${D2(S.arr)} ${S.arr.getFullYear()} - ${D2(dep())}, ${nts(t.n)}, ${gst(S.g)}\n${names(t.rooms)}${meals?'\nკვება: '+meals:''}${w?'\nლაშქრობა: '+w.n[0]:''}${S.walk==='ushguli'?'\nსამ ღამეს უშგულის გზაზე ვიქნებით':''}\nსაიტზე ნაჩვენები ჯამი: ${gel(t.sum)}\n${f.elements.name.value.trim()}, ${f.elements.tel.value.trim()}${nt?'\n'+nt:''}`,`Hello! I would like to book a room.\n${D2(S.arr)} to ${D2(dep())} ${dep().getFullYear()}, ${nts(t.n)}, ${gst(S.g)}\n${names(t.rooms)}${meals?'\nMeals: '+meals:''}${w?'\nWalk: '+w.n[1]:''}${S.walk==='ushguli'?'\nWe are on the trail to Ushguli for three nights in between':''}\nTotal shown on the site: ${gel(t.sum)}\n${f.elements.name.value.trim()}, ${f.elements.tel.value.trim()}${nt?'\n'+nt:''}`);
  K.message({to:'Beso Guledani Guesthouse',text});
  const c=f.closest('.bk')||document,o=$('.sent',f)||document.createElement('div');o.className='sent';o.setAttribute('role','status');o.innerHTML=`<svg viewBox="0 0 600 44" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 30C90 6 150 40 230 24S330 4 356 20s-30 26-34 6 60-22 110-8 110 14 164-4"/></svg><h3>${T('მოთხოვნა მზადაა','Your request is ready')}</h3><p>${T('ეს სანიმუშო საიტია, ამიტომ არაფერი გაგზავნილა. ნამდვილ საიტზე შეტყობინება WhatsApp-ით მოგვივიდოდა და იმავე დღეს გიპასუხებდით.','This is a sample site, so nothing was sent. On the real one the message reaches us by WhatsApp and we answer the same day.')}</p><button type="button" class="btn lt">${T('შეცვლა','Change something')}</button>`;
  $('.fg',f).hidden=true;f.append(o);$('.btn',o).onclick=()=>{o.remove();$('.fg',f).hidden=false}})}}
/* phone menu */
{const m=$('#menu'),b=$('#mb');b.onclick=()=>m.showModal();$('[data-close]',m).onclick=()=>m.close();$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()))}
K.onLang(()=>paint.forEach(f=>f()));

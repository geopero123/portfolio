/* Maka's Home: quick start, view from the floor, owners' sheet, request form. Demo: nothing is sent. */
{
const $=K.$,$$=K.$$,U=document.body.dataset.root,ph=innerWidth<900;
M.k=f=>1+.006*(f-4);   /* sample: each floor adds 0.6 % */
const num=v=>Math.round(v).toLocaleString('en-US').replace(/,/g,K.lang==='ka'?'\u00a0':','),gel=v=>num(v)+'\u00a0₾';
const pct=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');
const val=n=>$(`input[name="${n}"]:checked`)?.value;
const bed=b=>K.t(M.beds[b][1],M.beds[b][0]);
/* menu */
const mn=$('#menu'),mb=$('#mb');
mb.addEventListener('click',()=>mn.showModal());mn.addEventListener('close',()=>mb.focus());
mn.addEventListener('click',e=>{if(e.target.closest('a,[data-close]'))mn.close()});
addEventListener('scroll',()=>$('.top').classList.toggle('sm',scrollY>10),{passive:true});
/* what the visitor chose; stays when they go to the contact page */
const S={get(){try{return JSON.parse(sessionStorage.getItem('mk-pick'))}catch(e){return null}},set(p){try{p?sessionStorage.setItem('mk-pick',JSON.stringify(p)):sessionStorage.removeItem('mk-pick')}catch(e){}S.mem=p;show();const o=$('#f-ok');if(o&&!o.hidden){o.hidden=true;f.hidden=false}}};
const get=()=>S.mem!==undefined?S.mem:S.get();
/* p: {k:'flat',id} | {k:'view',a,f,l} | {k:'own',s,v} | {k:'find',s,b,p} */
const words=p=>{
  if(p.k==='flat'){const x=M.flats.find(y=>y.id===p.id);return[`${bed(x.b)}, ${x.m} ${K.t('მ²','m²')}, ${gel(x.p)}${x.s==='rent'?K.t(' თვეში',' a month'):''}`,K.t(`მე-${x.f} სართული, ზღვამდე ${M.dist[x.a]} მ`,`Floor ${x.f}, ${M.dist[x.a]} m to the sea`),`flat-${x.id}`]}
  if(p.k==='view')return[K.t(`ბინა მე-${p.f} სართულზე`,`A flat on floor ${p.f}`),K.t(`ზღვამდე ${M.dist[p.a]} მ, ${M.area[p.a][1]}`,`${M.dist[p.a]} m to the sea, ${M.area[p.a][0]}`),`v/${p.a}-${p.f}-${p.l}`];
  if(p.k==='own')return[p.s==='sale'?K.t('ვყიდი ბინას','I am selling a flat'):K.t('ვაქირავებ ბინას','I am letting a flat'),p.s==='sale'?K.t(`სასურველი ფასი ${gel(p.v)}`,`Price I expect: ${gel(p.v)}`):K.t(`სასურველი ქირა ${gel(p.v)} თვეში`,`Rent I expect: ${gel(p.v)} a month`),'loggia'];
  return[p.s==='sale'?K.t('ვეძებ ბინას საყიდლად','I want to buy'):K.t('ვეძებ ბინას ქირით','I want to rent'),[p.b==='any'?K.t('საძინებლები სულერთია','any number of bedrooms'):bed(+p.b),p.p?K.t(`${gel(p.p)}-მდე`,`up to ${gel(p.p)}`):''].filter(Boolean).join(', '),'flat-f1']};
const f=$('#f'),pk=f&&$('[data-pick]',f);
function show(){if(!f)return;const p=get();pk.hidden=!p;if(!p){pk.innerHTML='';return}
  const[a,b,im]=words(p);pk.innerHTML=`<img src="${U}img/${im}.webp" alt="" width="84" height="63"><p><b>${a}</b><span>${b}</span></p><button type="button">${K.t('წაშლა','Remove')}</button>`;
  $('button',pk).onclick=()=>{S.set(null);$('#f-n').focus()};
  const w=p.k==='own'?'own':(p.k==='flat'?M.flats.find(y=>y.id===p.id).s:p.s)==='rent'?'rent':'buy';$(`input[name=w][value=${w}]`,f).checked=true}
if(f){K.onLang(show);if(location.search.includes('own')){S.set(null);$('input[name=w][value=own]',f).checked=true}
  f.addEventListener('submit',e=>{e.preventDefault();const n=$('#f-n'),t=$('#f-p'),er=$('#f-e');n.classList.toggle('bad',!n.value.trim());t.classList.toggle('bad',t.value.replace(/\D/g,'').length<5);
    const b=$('.bad',f);if(b){er.textContent=b===n?K.t('დაწერეთ სახელი.','Please write your name.'):K.t('დაწერეთ ტელეფონის ნომერი, რომ დაგირეკოთ.','Please write your phone number so that we can call you.');b.focus();return}er.textContent='';
    const p=get(),w=val('w'),W={buy:K.t('ბინის ყიდვა მინდა.','I would like to buy a flat.'),rent:K.t('ბინის ქირაობა მინდა.','I would like to rent a flat.'),own:K.t('მესაკუთრე ვარ და ბინის შეთავაზება მინდა.','I own a flat and would like to offer it.')}[w];
    const L_=[K.t('გამარჯობა!','Hello!'),W];if(p){const[a,b2]=words(p);L_.push(`${a}. ${b2}.`)}const m=$('#f-m').value.trim();if(m)L_.push(m);L_.push(`${n.value.trim()}, ${t.value.trim()}`);
    K.message({to:'Maka’s Home',text:L_.join('\n')});
    let ok=$('#f-ok');if(!ok){ok=document.createElement('div');ok.id='f-ok';ok.className='ok';ok.setAttribute('role','status');f.after(ok);K.onLang(()=>{ok.innerHTML=`<h3>${K.t('მადლობა, მოთხოვნა მზადაა','Thank you, your request is ready')}</h3><p>${K.t('რეალურ საიტზე იმავე დღეს დაგირეკავდით და ნახვის დროს შევათანხმებდით. აქ არაფერი იგზავნება.','On the live site we would call you back the same day to agree on a time. Here nothing is sent.')}</p><button type="button" class="lk">${K.t('ახალი მოთხოვნა','Write another request')}</button>`;$('button',ok).onclick=()=>{ok.hidden=true;f.hidden=false;$('#f-n').focus()}})}
    ok.hidden=false;f.hidden=true;$('#f-m').value='';ok.scrollIntoView({block:'nearest'})});
  f.addEventListener('input',e=>{e.target.classList.remove('bad')})}
/* budget steps: 0..20, the last one is open */
const B={sale:i=>i>=20?0:100000+i*20000,rent:i=>i>=20?0:800+i*160};
const match=(x,q)=>x.s===q.s&&(q.b==='any'||x.b===+q.b)&&(!q.p||x.p<=q.p);
const read=k=>({s:val(k+'-s'),b:val(k+'-b'),p:B[val(k+'-s')](+$(`#${k}-p`).value)});
const budget=(k,q)=>{pct($(`#${k}-p`));$(`#${k}-o`).textContent=q.p?gel(q.p):K.t('შეუზღუდავი','No limit')};
const fg=$('#fg'),apply=q=>{let n=0;L.flip(fg,()=>{$$('.fl',fg).forEach(c=>{const x=M.flats.find(y=>y.id===c.id),ok=!q||match(x,q);c.hidden=q?!ok:!!fg.dataset.max&&n>=+fg.dataset.max;if(!c.hidden)n++})});$('#em')&&($('#em').hidden=n>0);return n};

/* home: quick start on the wall */
const qs=$('#qs');
if(qs){let on=null;const up=()=>{const q=read('qs');budget('qs',q);const n=M.flats.filter(x=>match(x,q)).length;$('#qs-n').textContent=n?K.t(`${n} ბინის ნახვა`,n===1?'Show 1 flat':`Show ${n} flats`):K.t('მოგვწერეთ, მოვძებნით','Ask us to look for it')};
  const head=()=>{$('#fb').hidden=!on;if(!on)return;const n=M.flats.filter(x=>match(x,on)).length;$('#fb-t').textContent=[on.s==='sale'?K.t('გასაყიდი','For sale'):K.t('გასაქირავებელი','To rent'),on.b==='any'?K.t('ყველა ზომა','all sizes'):bed(+on.b),on.p?K.t(`${gel(on.p)}-მდე`,`up to ${gel(on.p)}`):'',K.t(`${n} სანიმუშო ბინა`,n===1?'1 sample flat':n+' sample flats')].filter(Boolean).join(', ')};
  fg.dataset.max=innerWidth<600?4:6;apply(null);K.onLang(()=>{up();head()});qs.addEventListener('input',up);
  qs.addEventListener('submit',e=>{e.preventDefault();const q=read('qs'),n=M.flats.filter(x=>match(x,q)).length;S.set({k:'find',...q});if(!n){$('#contact').scrollIntoView();return}on=q;apply(q);head();$('#flats').scrollIntoView()});
  $('#fb-x').onclick=()=>{on=null;apply(null);head()}}
/* the view from the floor: two pictures change places, the rail stays */
const vw=$('#view');
if(vw){const A=[$('#v0'),$('#v1')],st=$('#vs'),rb=$('#rb');let top=0,cur='0-18-day',lastF=18,tk=0;rb.innerHTML='<i></i>'.repeat(41);
  const src=k=>`img/v/${k}.webp`,cache=new Map(),load=k=>{if(!cache.has(k)){const i=new Image;i.src=src(k);cache.set(k,i.decode().catch(()=>{}))}return cache.get(k)};
  const S0=()=>({a:val('v-a'),f:+val('v-f'),l:val('v-l')});
  const near=()=>{const s=S0(),i=M.floors.indexOf(s.f);[M.floors[i+1],M.floors[i-1]].forEach(f=>f&&load(`${s.a}-${f}-${s.l}`));load(`${s.a}-${s.f}-${s.l==='day'?'eve':'day'}`)};
  const text=()=>{const s=S0(),k=s.a+'-'+s.f,sh=(M.sea[k]||[0])[0],a=+s.a,p=50*M.m2[a]*M.k(s.f),r=50*M.rent[a]*M.k(s.f);
    $('#v-s').textContent=sh<5?K.t('ზღვა ჯერ არ ჩანს: სახლები, ხეები და ქუჩა.','No sea yet: houses, trees and the street.'):a===1?K.t(`წინ ტბაა, ზღვა კი ხედის ${sh}%-ში ჩანს.`,`The lake in front of you, the sea across ${sh}% of the view.`):sh<40?K.t(`ზღვა ხედის ${sh}%-ში ჩანს, სახლებსა და ხეებს შორის.`,`Sea across ${sh}% of the view, between houses and trees.`):a===0?K.t(`ზღვა ხედის ${sh}%-ს იკავებს, მარჯვნივ კი ქალაქია.`,`Sea across ${sh}% of the view, the city at the right.`):K.t(`ზღვა ხედის ${sh}%-ს იკავებს, სახურავების ზემოთ.`,`Sea across ${sh}% of the view, above the roofs.`);
    const rg=(v,st_)=>{const x=Math.round(v*.95/st_)*st_,y=Math.round(v*1.05/st_)*st_;return num(x)+'–'+gel(y)};
    $('#v-p').textContent=rg(p,1000);$('#v-r').textContent=rg(r,10);$('#v-c').textContent=K.t('დაახლ. ','about ')+gel(50*1.5+150);
    const x=M.flats.filter(y=>y.a===a).sort((c,d)=>Math.abs(c.f-s.f)-Math.abs(d.f-s.f))[0],e=$('#v-m');e.textContent=K.t(`მსგავსი ბინა, მე-${x.f} სართული`,`Similar flat, floor ${x.f}`);e.href='flats/#'+x.id;
    A[top].alt=K.t(`ხედი მე-${s.f} სართულიდან, ზღვამდე ${M.dist[a]} მეტრი`,`View from floor ${s.f}, ${M.dist[a]} metres from the sea`);
    const bits=(M.sea[k]||[0,''])[1];$$('i',rb).forEach((i,n)=>i.classList.toggle('on',bits[n]==='1'))};
  const go=async()=>{const s=S0(),k=`${s.a}-${s.f}-${s.l}`,t=++tk;text();if(k===cur)return;await load(k);if(t!==tk)return;
    const o=A[top],n=A[1-top],d=Math.sign(s.f-lastF);cur=k;lastF=s.f;top=1-top;o.getAnimations().forEach(x=>x.finish());n.getAnimations().forEach(x=>x.finish());
    n.src=src(k);n.removeAttribute('aria-hidden');o.setAttribute('aria-hidden','true');o.alt='';n.style.zIndex=1;o.style.zIndex=0;n.style.opacity=1;text();
    vw.classList.toggle('eve',s.l==='eve');const rl=$('#vr'),rs=`img/rail-${s.l}.webp`;if(!rl.src.endsWith(rs))rl.src=rs;rl.style.zIndex=2;$('.vl').style.zIndex=3;rb.style.zIndex=3;
    if(!K.reduced){const dy=d*34;n.animate([{opacity:0,transform:`translateY(${-dy}px) scale(1.05)`},{opacity:1,transform:'scale(1.0)'}],{duration:760,easing:L.E});if(d)o.animate([{transform:'none'},{transform:`translateY(${dy}px) scale(1.05)`}],{duration:760,easing:L.E})}near()};
  $('.vl').style.zIndex=3;rb.style.zIndex=3;$('#vr').style.zIndex=2;
  vw.addEventListener('change',go);K.onLang(text);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near();o.disconnect()}},{rootMargin:'300px'}).observe(vw);
  $('#v-go').addEventListener('click',()=>S.set({k:'view',...S0(),s:'sale'}))}
/* owners: what is left after the fee */
const sh=$('#sh');
if(sh){const r=$('#o-r'),V=()=>val('o-s')==='sale'?100000+r.value*5000:600+r.value*40;
  const up=()=>{const s=val('o-s'),v=V(),fee=s==='sale'?v*.03:v*.5;pct(r);$('#o-l').textContent=s==='sale'?K.t('ფასი, რომელიც გსურთ','The price you expect'):K.t('ქირა, რომელიც გსურთ','The rent you expect');$('#o-o').textContent=gel(v)+(s==='sale'?'':K.t(' თვეში',' a month'));
    $('#o-1').textContent=s==='sale'?K.t('გაყიდვის ფასი','Sale price'):K.t('ქირა 12 თვეში','Rent for 12 months');$('#o-a').textContent=gel(s==='sale'?v:v*12);
    $('#o-2').textContent=s==='sale'?K.t('საკომისიო, 3%','Our commission, 3%'):K.t('ერთჯერადი საკომისიო, თვის ნახევარი','Our fee once, half a month');$('#o-b').textContent='− '+gel(fee);
    $('#o-3').textContent=K.t('თქვენ გრჩებათ','You receive');$('#o-c').textContent=gel((s==='sale'?v:v*12)-fee)};
  sh.addEventListener('input',up);K.onLang(up);$('#o-go').addEventListener('click',()=>S.set({k:'own',s:val('o-s'),v:V()}))}
/* flats page: filter and the sheet of one flat */
const fp=$('#fp');
if(fp){const h=location.search.includes('rent');if(h)$('input[name=fp-s][value=rent]').checked=true;
  const up=()=>{const s=val('fp-s'),q={s,b:val('fp-b'),p:s==='all'?0:B[s](+$('#fp-p').value)};$('#fp-p').disabled=s==='all';budget('fp',q);let n=0;
    L.flip(fg,()=>$$('.fl',fg).forEach(c=>{const x=M.flats.find(y=>y.id===c.id);c.hidden=!((s==='all'||x.s===s)&&(q.b==='any'||x.b===+q.b)&&(!q.p||x.p<=q.p));n+=!c.hidden}));$('#em').hidden=n>0;$('#fp-n').textContent=K.t(`${n} სანიმუშო ბინა`,n===1?'1 sample flat':n+' sample flats')};
  fp.addEventListener('input',up);K.onLang(up)}
const dt=$('#dt');
if(dt){let x,tab='ph';const st=$('.stg',dt),plans=$('#plans');
  const bill=()=>{const R=x.s==='rent',b=[[K.t('სახლის მომსახურება','Building fee'),x.c],[K.t('დენი, წყალი, გაზი','Electricity, water, gas'),70+x.m*1.6],[K.t('ინტერნეტი','Internet'),45]].map(([a,v])=>[a,Math.round(v/5)*5]);if(R)b.unshift([K.t('ქირა','Rent'),x.p]);
    return b.map(([a,v])=>`<div><dt>${a}</dt><dd>${gel(v)}</dd></div>`).join('')+`<div class="tl"><dt>${K.t('სულ თვეში','Together each month')}</dt><dd>${gel(b.reduce((s,v)=>s+v[1],0))}</dd></div>`};
  const stage=()=>{const k=`${U}img/v/${x.a}-${x.f}-`;st.innerHTML=tab==='ph'?`<img src="${U}img/flat-${x.id}.webp" alt="" width="800" height="600">`:tab==='pl'?$(`[data-plan="${x.b}"]`,plans).innerHTML:`<img src="${k+tab}.webp" alt="" width="1600" height="1000"><img class="rl" src="${U}img/rail-${tab}.webp" alt="" width="1600" height="1000">`;
    $('#dt-n').textContent=tab==='ph'?K.t('სანიმუშო ფოტო','Sample photo'):tab==='pl'?K.t('სანიმუშო გეგმა, ზომები მეტრებში','Sample plan, sizes in metres'):K.t(`ქალაქის მოდელი, მე-${x.f} სართული, ზღვამდე ${M.dist[x.a]} მ`,`City model, floor ${x.f}, ${M.dist[x.a]} m to the sea`)};
  const draw=()=>{if(!x)return;$('#dt-h').textContent=`${bed(x.b)}, ${x.m} ${K.t('მ²','m²')}`;$('#dt-p').innerHTML=`<b>${gel(x.p)}${x.s==='rent'?` <small>${K.t('თვეში','a month')}</small>`:''}</b><span class="us">${x.s==='rent'?'':gel(x.p/x.m)+K.t(' მ²-ზე',' per m²')}</span>`;
    $('#dt-t').textContent=K.t(`${x.ka}. ${M.area[x.a][1]}, სართული ${x.f}/${x.n}, ზღვამდე ${M.dist[x.a]} მ.`,`${x.en}. ${M.area[x.a][0]}, floor ${x.f} of ${x.n}, ${M.dist[x.a]} m to the sea.`);$('#dt-b').innerHTML=bill();stage()};
  const open=id=>{const y=M.flats.find(z=>z.id===id);if(!y)return;x=y;tab='ph';$('input[name=dt-v][value=ph]').checked=true;draw();if(!dt.open)dt.showModal();dt.scrollTop=0};
  K.onLang(draw);dt.addEventListener('change',()=>{tab=val('dt-v');stage()});
  fg.addEventListener('click',e=>{const a=e.target.closest('[data-flat]');if(a){e.preventDefault();history.replaceState(null,'','#'+a.dataset.flat);open(a.dataset.flat)}});
  dt.addEventListener('close',()=>{const i=x.id;history.replaceState(null,'',location.pathname+location.search);$(`[data-flat="${i}"]`)?.focus({preventScroll:true})});
  dt.addEventListener('click',e=>{if(e.target===dt||e.target.closest('.cx'))dt.close()});$('#dt-go').addEventListener('click',()=>S.set({k:'flat',id:x.id}));
  const hs=()=>open(location.hash.slice(1));addEventListener('hashchange',hs);if(location.hash)setTimeout(hs,60)}
}

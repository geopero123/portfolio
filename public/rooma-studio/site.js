/* Rooma Studio: one set of choices (kind, area, package, room) shared by all pages; prices are samples */
{
const $=K.$,$$=K.$$,t=K.t,IN=/\/(services|work|contact)\/(index\.html)?$/.test(location.pathname),P=IN?'../':'';
const RATE={flat:{plan:30,full:75,sup:105},house:{plan:28,full:70,sup:98},biz:{plan:35,full:85,sup:120}};
const KIND={flat:['ბინა','Flat'],house:['სახლი','House'],biz:['ბიზნესი','Business'],room:['ერთი ოთახი','One room']};
const PKG={plan:['მხოლოდ გეგმარება','layout plan only'],full:['სრული პროექტი','full project'],sup:['პროექტი და ზედამხედველობა','project and supervision']};
const MD={s:['ზღვა','Sea',900],k:['ქვა','Stone',1250],g:['ბაღი','Garden',1050],n:['ფერი','Colour',950]};
const FL={oak:['მუხის იატაკი','oak planks',0],par:['პარკეტი','parquet',70],stn:['ქვის იატაკი','stone floor',40]};
const WL={white:['თეთრი კედელი','white walls',0],clay:['თიხისფერი კედელი','clay walls',15],deep:['ზღვისფერი კედელი','sea green walls',15]};
const D={k:'flat',m:60,p:'full',md:'s',fl:'oak',wl:'white',tm:'pm',used:0};let S={...D};
try{const o=JSON.parse(sessionStorage.getItem('rooma')||'{}');for(const k in D)if(k in o)S[k]=o[k];if(!KIND[S.k])S.k='flat';if(!PKG[S.p])S.p='full';if(!MD[S.md])S.md='s';S.m=K.clamp(+S.m||60,25,300)}catch(e){}
const save=()=>{try{sessionStorage.setItem('rooma',JSON.stringify(S))}catch(e){}};
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾';
const price=(s=S,p=s.p)=>s.k==='room'?(p==='sup'?1300:900):Math.round(RATE[s.k][p]*s.m/50)*50;
const weeks=(s=S,p=s.p)=>{if(s.k==='room')return p==='plan'?[1,2]:[2,3];if(p==='plan'){const a=Math.round(1+s.m/150);return[a,a+1]}const a=Math.round(3.5+s.m/40);return[a,a+2]};
const wk=(...a)=>{const[x,y]=weeks(...a);return t(`${x}-${y} კვირა`,`${x}-${y} weeks`)};
const area=()=>S.k==='room'?t('25 მ²-მდე','up to 25 m²'):t(`${S.m} მ²`,`${S.m} m²`);
const budget=()=>{const m=S.k==='room'?20:S.m,u=(MD[S.md][2]+FL[S.fl][2]+WL[S.wl][2])*m,r=v=>Math.round(v/1000);return t(`${r(u*.9)}-${r(u*1.1)} ათასი ₾`,`${r(u*.9)}-${r(u*1.1)} thousand ₾`)};
const roomText=()=>[t(...MD[S.md]),t(...FL[S.fl]),t(...WL[S.wl])].join(', ');
window.ROOMA={S,price,weeks,RATE};
/* phone menu */
const bg=$('.burger'),mn=$('#menu');
if(bg){const set=o=>{mn.hidden=!o;bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('a',mn).focus({preventScroll:true})};
bg.onclick=()=>set(mn.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){set(false);bg.focus()}if(e.key==='Tab'&&!mn.hidden){const a=[bg,...$$('a',mn)],i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a.at(-1).focus()}else if(!e.shiftKey&&(i===a.length-1||i<0)){e.preventDefault();a[0].focus()}}});
$$('a',mn).forEach(a=>a.addEventListener('click',()=>set(false)));matchMedia('(min-width:981px)').addEventListener('change',e=>e.matches&&set(false))}
/* everything that shows a choice or a price */
const draw=()=>{const room=S.k==='room';
  $$('[data-m]').forEach(e=>e.textContent=area());$$('[data-range]').forEach(e=>{e.value=S.m;e.style.setProperty('--pc',(S.m-25)/275*100+'%');e.setAttribute('aria-valuetext',area());e.disabled=room;e.closest('.fld').style.opacity=room?.55:1});
  $$('select[data-p]').forEach(e=>e.value=S.p);$$('input[data-k]').forEach(e=>e.checked=e.value===S.k);
  $$('[data-price]').forEach(e=>L.num(e,price(),fmt,420));
  $$('[data-weeks]').forEach(e=>e.textContent=wk());$$('[data-budget]').forEach(e=>e.textContent=budget());
  $$('[data-kp]').forEach(e=>e.textContent=`${t(...KIND[S.k])}, ${area()}, ${t(...PKG[S.p])}`);
  $$('[data-line]').forEach(e=>e.textContent=t(`სავარაუდო ფასი, ${wk()}`,`Estimate, ${wk()}`));
  const h=$('[data-has]');if(h){h.hidden=!S.used;if(S.used)h.innerHTML=`<img src="${P}img/t-${S.md}.webp" alt=""><span>${t('თქვენი ოთახი: ','Your room: ')}${roomText()}</span>`}
  save();document.dispatchEvent(new Event('rooma'))};
K.onLang(draw);
document.addEventListener('input',e=>{if(e.target.matches('[data-range]')){S.m=+e.target.value;draw()}});
document.addEventListener('change',e=>{const x=e.target;if(x.matches('[data-k]')){S.k=x.value;draw()}else if(x.matches('[data-p]')){S.p=x.value;draw()}});
/* first screen: the chosen opening gets the sun */
const stage=$('.pics');
if(stage){const mq=matchMedia('(max-width:760px)'),src=i=>`img/hero-${mq.matches?'m-':''}${i}.webp`,I=['flat','house','biz'],im=$('img',stage),pic=$('picture',stage),X={0:im};
  const get=i=>X[i]||(X[i]=Object.assign(new Image(),{src:src(i),alt:'',width:2400,height:1030}));
  const show=async()=>{const i=Math.max(0,I.indexOf(S.k)),n=get(i);if(!n.isConnected)stage.append(n);try{await n.decode()}catch(e){}if(I.indexOf(S.k)!==i&&S.k!=='room')return;
    if(i===0)Object.entries(X).forEach(([k,e])=>+k&&e.classList.remove('on'));else{Object.entries(X).forEach(([k,e])=>{e.style.zIndex=+k===i?2:1});void n.offsetWidth;n.classList.add('on');setTimeout(()=>Object.entries(X).forEach(([k,e])=>{if(+k&&+k!==i&&I.indexOf(S.k)===i)e.classList.remove('on')}),820)}};
  mq.addEventListener('change',()=>{for(const k in X)if(+k){X[k].remove();delete X[k]}show()});
  document.addEventListener('rooma',()=>show());show();addEventListener('load',()=>setTimeout(()=>{get(1);get(2)},900));
  $('#q').addEventListener('submit',e=>{e.preventDefault();save();location.href='contact/'})}
$$('[data-go]').forEach(a=>a.addEventListener('click',()=>{S.k=a.dataset.go;save()}));
/* the room */
const pic=$('#pic');
if(pic){let cur=$('#r0'),want='',bare=false,intro=true;const mob=innerWidth*Math.min(devicePixelRatio||1,2)<=900&&innerWidth<=760,src=k=>`img/r/${k}${mob?'-m':''}.webp`,key=()=>bare?'bare':[S.md,S.fl,S.wl,S.tm].join('-');
  const go=async(k=key(),ms=700)=>{if(k===want)return;want=k;const n=new Image();n.src=src(k);n.alt=cur.alt;n.width=1360;n.height=1020;try{await n.decode()}catch(e){if(want===k)want='';return}if(want!==k)return;
    pic.append(n);const old=$$('img',pic).filter(x=>x!==n);cur=n;const done=()=>old.forEach(x=>x.remove());if(K.reduced)return done();n.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease'}).finished.then(done,done)};
  const btn=$('#bare'),lab=()=>{btn.setAttribute('aria-pressed',bare);$('span',btn).textContent=bare?t('ახლა ნახეთ დიზაინით','Now see it with the design'):t('მანამდე: შავი კარკასი','Before: bare concrete')};K.onLang(lab);
  const near=()=>{for(const m of['am','pm','eve']){const i=new Image();i.src=src([S.md,S.fl,S.wl,m].join('-'))}};
  const setIn=()=>['md','fl','wl','tm'].forEach(n=>$$(`[data-${n}]`).forEach(e=>e.checked=e.value===S[n]));setIn();
  $('#room').addEventListener('change',e=>{for(const n of['md','fl','wl','tm'])if(e.target.matches(`[data-${n}]`)){S[n]=e.target.value;S.used=1;bare=intro=false;lab();draw();go();near()}});
  btn.onclick=()=>{intro=false;bare=!bare;lab();go()};
  $('[data-room]').onclick=()=>{S.used=1;save();location.href='contact/'};
  if(key()!=='s-oak-white-pm')go(key(),0);
  /* once: the bare concrete turns into the finished room */
  new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();near();const b=new Image();b.src=src('bare');if(K.reduced)return;b.decode().then(async()=>{if(!intro)return;await go('bare',500);setTimeout(()=>{if(intro)go(key(),1500)},1100)}).catch(()=>{})},{threshold:.55}).observe(pic)}
/* project papers: tabs with arrow keys */
const tb=$$('.tabs button');
if(tb.length){const sel=(i,f)=>{tb.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;$('#dp'+k).hidden=k!==i});const b=tb[i],p=b.parentElement;if(f)b.focus({preventScroll:true});if(p.scrollWidth>p.clientWidth)p.scrollTo({left:b.offsetLeft-20,behavior:K.reduced?'auto':'smooth'})};
  tb.forEach((b,i)=>{b.onclick=()=>sel(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();sel((i+d+tb.length)%tb.length,true)}}})}
$$('[data-mood]').forEach(a=>a.addEventListener('click',()=>{S.md=a.dataset.mood;S.used=1;save()}));
/* examples by kind */
const fs=$('#flt');
if(fs)fs.addEventListener('change',e=>{const v=e.target.value;L.flip($('#ex'),()=>$$('#ex>*').forEach(x=>x.hidden=v!=='all'&&x.dataset.kind!==v))});
/* package table */
const pt=$('#pt');
if(pt){const f=()=>['plan','full','sup'].forEach(p=>{const c=$(`[data-c="${p}"]`,pt);L.num($('[data-tp]',c),price(S,p),fmt,420);$('[data-tw]',c).textContent=wk(S,p);$('[data-rate]',c).textContent=S.k==='room'?t('ერთიანი ფასი','flat price'):t(`${RATE[S.k][p]} ₾/მ²`,`${RATE[S.k][p]} ₾/m²`);c.classList.toggle('on',S.p===p)});
  document.addEventListener('rooma',f);f();$$('[data-take]',pt).forEach(b=>b.addEventListener('click',()=>{S.p=b.dataset.take;save()}))}
/* request: ends in the message a customer would send */
const f=$('#f');
if(f){const bad=(i,v)=>{i.setAttribute('aria-invalid',v);$('#'+i.getAttribute('aria-describedby')).hidden=!v},chk=i=>i.name==='tel'?i.value.replace(/\D/g,'').length>=9:i.value.trim().length>1;
  ['name','tel'].forEach(n=>f[n].addEventListener('input',()=>{if(f[n].getAttribute('aria-invalid')==='true'&&chk(f[n]))bad(f[n],false)}));
  f.addEventListener('submit',e=>{e.preventDefault();const w=[f.name,f.tel].filter(i=>{const b=!chk(i);bad(i,b);return b});
    if(w.length){w[0].focus();return}
    const N=$('#fn').value.trim(),T=$('#ft').value.trim(),X=$('#fx').value.trim();
    K.message({to:'Rooma Studio, +995 593 48 39 38',text:[t('გამარჯობა! მინდა შეხვედრის დაჯავშნა.','Hello! I would like to book a meeting.'),`${t(...KIND[S.k])}, ${area()}, ${t(...PKG[S.p])}`,t('საიტზე ნანახი ფასი: ','Price seen on the site: ')+fmt(price())+', '+wk(),S.used?t('არჩეული ოთახი: ','Chosen room: ')+roomText():'',X,`${N}, ${T}`].filter(Boolean).join('\n')})})}
}

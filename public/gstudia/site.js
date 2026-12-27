/* Gstudia: shared choice (what, where, when, how high), prices, calendar, menu */
{const $=K.$,$$=K.$$,T=K.t,P=document.body.dataset.p||'';
const G=window.G={};
/* sample prices in lari for the three heights */
const PRICE={house:[250,400,650],site:[300,450,700],hotel:[400,650,1100],event:[500,700,1000],firm:[600,850,1400]},GO={tb:0,near:120,far:280},LV=['g','r','t'];
const NM={house:['ბინა ან სახლი','Flat or house'],site:['მშენებლობა','Building site'],hotel:['სასტუმრო ან რესტორანი','Hotel or restaurant'],event:['ღონისძიება','Event'],firm:['კომპანია ან რეკლამა','Company or advert']},
PN={tb:['თბილისი','Tbilisi'],near:['თბილისიდან 100 კმ-მდე','Up to 100 km from Tbilisi'],far:['სხვა ქალაქი ან რაიონი','Another town or region']},LN={g:['მიწიდან','From the ground'],r:['30 მეტრამდე','Up to 30 metres'],t:['120 მეტრამდე','Up to 120 metres']};
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const today=L.now();today.setHours(0,0,0,0);const first=new Date(today);first.setDate(first.getDate()+2);
const def=new Date(today);def.setDate(def.getDate()+7);
const st=G.st={type:'house',place:'tb',lvl:'r',date:key(def)};
try{const s=JSON.parse(sessionStorage.getItem('gstudia')||'{}');for(const k in st)if(s[k])st[k]=s[k];if(day(st.date)<first)st.date=key(def)}catch(e){}
{const h=location.hash.slice(1),q=new URLSearchParams(location.search);if(PRICE[q.get('type')])st.type=q.get('type');if(LV.includes(q.get('lvl')))st.lvl=q.get('lvl')}
const money=G.money=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾';
G.price=(ty=st.type,lv=st.lvl,pl=st.place)=>PRICE[ty][LV.indexOf(lv)]+GO[pl];
G.name=k=>T(...({type:NM,place:PN,lvl:LN}[k][st[k]]));
const subs=[];G.on=f=>{subs.push(f)};
G.draw=()=>{$$('select[data-k]').forEach(s=>s.value=st[s.dataset.k]);$$('input[data-k]').forEach(r=>r.checked=r.value===st[r.dataset.k]);
  $$('[data-date]').forEach(b=>{b.textContent=L.date(day(st.date))});
  $$('[data-price]').forEach(e=>{const k=e.dataset.price,v=k==='from'?G.price(st.type,'g'):k==='lvl'?G.price(st.type,G.view||st.lvl):G.price();L.num(e,v,n=>k==='from'?T(money(n)+'-დან','from '+money(n)):money(n),380)});
  $$('[data-say=sum]').forEach(e=>e.textContent=G.name('lvl')+', '+T('სანიმუშო ფასი','sample price'));
  subs.forEach(f=>f())};
G.set=o=>{Object.assign(st,o);try{sessionStorage.setItem('gstudia',JSON.stringify(st))}catch(e){}G.draw()};
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)G.set({[k]:e.target.value})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-set]');if(a){const o={};a.dataset.set.split(',').forEach(x=>{const[k,v]=x.split(':');o[k]=v});G.set(o)}});
/* calendar in the look of the site */
{let cal,src,m;const WD=[['ორ','Mo'],['სა','Tu'],['ოთ','We'],['ხუ','Th'],['პა','Fr'],['შა','Sa'],['კვ','Su']],MN=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']];
  const close=f=>{if(!cal)return;cal.remove();cal=null;src.setAttribute('aria-expanded','false');if(f)src.focus()};
  const draw=foc=>{const y=m.getFullYear(),mo=m.getMonth(),n=new Date(y,mo+1,0).getDate(),off=(new Date(y,mo,1).getDay()+6)%7;let h='';for(let i=0;i<off;i++)h+='<span></span>';
    for(let d=1;d<=n;d++){const x=new Date(y,mo,d),k=key(x);h+=`<button type="button" data-d="${k}" aria-pressed="${k===st.date}" aria-label="${L.date(x)}"${x<first?' disabled':''}>${d}</button>`}
    const low=new Date(y,mo,1)<=first;cal.innerHTML=`<header><button type="button" data-m="-1" aria-label="${T('წინა თვე','Previous month')}"${low?' disabled':''}></button><span>${T(...MN[mo])} ${y}</span><button type="button" data-m="1" aria-label="${T('შემდეგი თვე','Next month')}"></button></header><div>${WD.map(w=>`<small>${T(...w)}</small>`).join('')}${h}</div>`;
    if(foc)(cal.querySelector(foc)||cal.querySelector('[data-d]:not(:disabled)'))?.focus({preventScroll:true})};
  const open=b=>{src=b;m=day(st.date);m.setDate(1);cal=document.createElement('div');cal.className='cal';cal.setAttribute('role','dialog');cal.setAttribute('aria-label',T('აირჩიეთ თარიღი','Choose a date'));document.body.append(cal);draw();
    const r=b.getBoundingClientRect(),w=cal.offsetWidth,h=cal.offsetHeight,up=r.bottom+h+12>innerHeight-(innerWidth<761?80:0)&&r.top>h+90;cal.style.left=Math.max(10,Math.min(r.left,innerWidth-w-10))+'px';cal.style.top=scrollY+(up?r.top-h-8:r.bottom+8)+'px';b.setAttribute('aria-expanded','true');const ov=cal.getBoundingClientRect().bottom-(innerHeight-(innerWidth<761?90:10));if(ov>0)scrollBy({top:ov,behavior:K.reduced?'auto':'smooth'});(cal.querySelector('[aria-pressed=true]')||cal.querySelector('[data-d]:not(:disabled)'))?.focus({preventScroll:true})};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-date]');if(b){const same=cal&&src===b;close();if(!same)open(b);return}if(!cal)return;if(!e.target.isConnected)return;if(!cal.contains(e.target)){close();return}
    const g=e.target.closest('[data-m]'),d=e.target.closest('[data-d]');if(g){const s=g.dataset.m;m.setMonth(m.getMonth()+ +s);draw(`[data-m="${s}"]:not(:disabled)`)}if(d){G.set({date:d.dataset.d});close(true)}});
  document.addEventListener('keydown',e=>{if(!cal)return;if(e.key==='Escape'){close(true);return}const s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],c=document.activeElement;if(!s||!c||!c.dataset.d)return;e.preventDefault();const x=day(c.dataset.d);x.setDate(x.getDate()+s);if(x<first)return;if(x.getMonth()!==m.getMonth()){m=new Date(x.getFullYear(),x.getMonth(),1);draw()}cal.querySelector(`[data-d="${key(x)}"]`)?.focus()});
  K.onLang(()=>close())}
/* phone menu */
{const b=$('.burger'),n=$('#menu'),set=o=>{b.setAttribute('aria-expanded',o);n.hidden=!o;document.body.style.overflow=o?'hidden':'';if(o)$('a',n).focus()};
  b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(n.hidden)return;if(e.key==='Escape'){set(false);b.focus()}if(e.key==='Tab'){const f=[b,...$$('a',n)],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});matchMedia('(min-width:1101px)').addEventListener('change',()=>set(false))}
/* straight-down pictures level themselves, the flight line draws itself */
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});$$('.lv,[data-climb]').forEach(e=>io.observe(e))}
}
/* one place, three heights: a single rendered flight, scrubbed by the height marker; sharp stills wait at the three stops */
{const $=K.$,$$=K.$$,T=K.t,box=$('#height');
if(box){
  /* where the camera is at each part of the flight: u, metres (the same curve as in the render) */
  const X=[0,.15,.3,.62,.82,1],Y=[1.7,4.2,9,30,70,120].map(Math.log),H=X.slice(1).map((x,i)=>x-X[i]),D=H.map((h,i)=>(Y[i+1]-Y[i])/h),M=[D[0]*.6];
  for(let i=1;i<X.length-1;i++){const a=2*H[i]+H[i-1],b=H[i]+2*H[i-1];M[i]=(a+b)/(a/D[i-1]+b/D[i])}M.push(D[D.length-1]*.35);
  const high=u=>{let i=0;while(i<H.length-1&&u>X[i+1])i++;const h=H[i],t=(u-X[i])/h;return Math.exp((1+2*t)*(1-t)**2*Y[i]+t*(1-t)**2*h*M[i]+t*t*(3-2*t)*Y[i+1]+t*t*(t-1)*h*M[i+1])};
  const SAY={g:[['თვალის სიმაღლე','Eye level'],['სახლი ისე ჩანს, როგორც მყიდველი ან სტუმარი ხედავს მისვლისას.','The house looks the way a buyer or a guest sees it on arrival.'],[['ოთახები და ფასადი განცხადებისთვის','Rooms and front for a listing'],['ხალხი და სახეები ღონისძიებაზე','People and faces at an event'],['კვანძები და მასალა მშენებლობაზე','Details and materials on a building site']],['ფოტო და ვიდეო მიწიდან','photo and video from the ground']],
   r:[['სახურავის ზემოთ','Above the roof'],['მთელი სახლი ეზოიანად ერთ კადრში ეტევა, დეტალებიც კარგად ჩანს.','The whole house fits into one picture with its garden, and the details are still clear.'],[['ეზო, აუზი, ტერასა და სახურავი','Garden, pool, terrace and roof'],['მაგიდები და სტუმრები ერთად','All tables and guests together'],['სასტუმროს მთავარი ფოტო','The main photo for a hotel']],['მიწიდან და დრონის ფოტოები','from the ground, plus drone photos']],
   t:[['პირდაპირ ზემოდან','Straight above'],['ჩანს ნაკვეთის საზღვრები, გზა, მეზობლები და მშენებლობის მიმდინარეობა.','You see the edges of the plot, the road, the neighbours and the state of the building work.'],[['მიწა და სახლი გასაყიდად','Land and houses for sale'],['მშენებლობის ყოველთვიური ანგარიში','The monthly report of a building site'],['ფილმის პირველი და ბოლო კადრი','The first and last shot of a film']],['ფოტოები და ვიდეო მიწიდან და დრონით','photos and video from the ground and by drone']]};
  const st=$('[data-stage]',box),v=$('video',st),al=$('[data-alt-s]',box),hb=$('[data-h]',al),im=$$('[data-still]',st),bt=$$('[data-u]',box);let u=0,busy=false,anim=0,lv=null,ready=false,want=-1,auto=false,touched=false;
  const flat=()=>al.offsetWidth>al.offsetHeight;
  const seek=()=>{if(!ready||busy)return;const t=Math.min(u*v.duration,v.duration-.02);if(Math.abs(t-want)<.004)return;want=t;busy=true;v.currentTime=t};
  v.addEventListener('seeked',()=>{busy=false;seek();still()});
  const still=()=>{const s=im.find(i=>Math.abs(i.dataset.still/1000-u)<.004);im.forEach(i=>i.classList.toggle('on',i===s||(!ready&&i===(im.reduce((a,b)=>Math.abs(b.dataset.still/1000-u)<Math.abs(a.dataset.still/1000-u)?b:a)))))};
  const say=()=>{const k=lv||G.st.lvl,s=SAY[k];$('[data-say=t]',box).textContent=T(...s[0]);$('[data-say=p]',box).textContent=T(...s[1]);$('[data-say=l]',box).innerHTML=s[2].map(x=>`<li>${T(...x)}</li>`).join('');$('[data-say=k]',box).textContent=T(...s[3])};
  const put=(x,own)=>{u=K.clamp(x);const h=high(u),k=h<5.5?'g':h<46?'r':'t';al.style.setProperty('--v',u);hb.textContent=(h<10?h.toFixed(1).replace('.',T(',','.')):Math.round(h))+'\u00a0'+T('მ','m');al.setAttribute('aria-valuenow',Math.round(h));al.setAttribute('aria-valuetext',hb.textContent);
    st.classList.toggle('up',u>.97);bt.forEach(b=>b.setAttribute('aria-pressed',Math.abs(b.dataset.u/1000-u)<.06));if(!own)seek();still();if(k!==lv){lv=k;G.view=k;touched?G.set({lvl:k}):G.draw();say()}};
  const fly=(to,ms)=>{cancelAnimationFrame(anim);if(K.reduced||!ready){put(to);return}const a=u,d=ms||700+900*Math.abs(to-a),t0=performance.now(),f=t=>{const p=K.clamp((t-t0)/d),e=p<.5?2*p*p:1-(-2*p+2)**2/2;put(a+(to-a)*e);if(p<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)};
  const hand=()=>{touched=true;auto=false;cancelAnimationFrame(anim);if(!v.paused)v.pause()};
  const snap=()=>{const s=[0,.62,1].find(x=>Math.abs(x-u)<.035);if(s!==undefined)fly(s,220)};
  const at=e=>{const r=al.getBoundingClientRect();return flat()?(e.clientX-r.left)/r.width:1-(e.clientY-r.top)/r.height};
  let dr=null;al.addEventListener('pointerdown',e=>{if(e.button)return;hand();dr=1;al.setPointerCapture(e.pointerId);put(at(e))});al.addEventListener('pointermove',e=>{if(dr)put(at(e))});const up=()=>{if(dr){dr=null;snap()}};al.addEventListener('pointerup',up);al.addEventListener('pointercancel',up);
  /* on a mouse the picture itself can be pulled up and down */
  let pg=null;st.addEventListener('pointerdown',e=>{if(e.button||e.pointerType!=='mouse')return;hand();pg={y:e.clientY,u};st.setPointerCapture(e.pointerId)});st.addEventListener('pointermove',e=>{if(pg)put(pg.u+(pg.y-e.clientY)/st.clientHeight*1.1)});const pu=()=>{if(pg){pg=null;snap()}};st.addEventListener('pointerup',pu);st.addEventListener('pointercancel',pu);
  al.addEventListener('keydown',e=>{const s={ArrowUp:.04,ArrowRight:.04,ArrowDown:-.04,ArrowLeft:-.04,PageUp:.2,PageDown:-.2}[e.key];if(s){e.preventDefault();hand();put(u+s)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();hand();fly(e.key==='End'?1:0)}});
  bt.forEach(b=>b.addEventListener('click',()=>{hand();fly(b.dataset.u/1000)}));
  /* the film is fetched only when the section comes near; it flies up once by itself */
  const load=async()=>{if(v.src)return;im[0].fetchPriority='high';im[0].loading='eager';if(!im[0].complete)await new Promise(r=>{im[0].onload=im[0].onerror=r});await full();await new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r));if(K.reduced)return;let s=innerWidth<761?v.dataset.srcM:v.dataset.src;try{const r=await fetch(s);if(r.ok)s=URL.createObjectURL(await r.blob())}catch(e){}v.addEventListener('loadeddata',()=>{ready=true;want=-1;seek();if(seen)go()},{once:true});v.preload='auto';v.src=s;v.load()};
  const full=()=>Promise.all(im.slice(1).map(i=>new Promise(r=>{i.onload=i.onerror=r;i.loading='eager';i.src=i.dataset.full})));
  let seen=false;const go=()=>{if(touched||auto||K.reduced||u>.02||!ready)return;auto=true;v.playbackRate=.8;v.currentTime=0;want=-1;busy=false;const f=()=>{if(!auto)return;put(Math.min(1,v.currentTime/(v.duration-.05)),true);if(v.ended||u>=1){auto=false;v.pause();put(1);return}requestAnimationFrame(f)};v.play().then(()=>requestAnimationFrame(f)).catch(()=>{auto=false})};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'900px 0px'}).observe(st);
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();seen=true;setTimeout(go,900)}},{threshold:.65}).observe(st);
  $('.btn',box).addEventListener('click',()=>G.set({lvl:lv}));put(0);K.onLang(()=>{put(u,true);say()});
}}
/* the request, the filter of examples, first drawing */
{const $=K.$,$$=K.$$,T=K.t,f=$('#f');
if(f){const ok=$('.ok',f),bad=(i,b)=>{i.closest('.f').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);$('em',i.closest('.f')).hidden=!b};
  const good={name:v=>v.trim().length>1,tel:v=>{const d=v.replace(/\D/g,'').replace(/^995/,'');return d.length>=9}};
  ['name','tel'].forEach(n=>f[n].addEventListener('input',()=>{if(f[n].closest('.f').classList.contains('bad')&&good[n](f[n].value))bad(f[n],false)}));
  f.addEventListener('submit',e=>{e.preventDefault();const w=['name','tel'].filter(n=>{const b=!good[n](f[n].value);bad(f[n],b);return b});if(w.length){f[w[0]].focus();return}
    const s=G.st,[y,m,d]=s.date.split('-').map(Number),dt=L.date(new Date(y,m-1,d)),x=[T('გამარჯობა! გადაღების დაჯავშნა მინდა.','Hello! I would like to book a filming day.'),T('რა: ','What: ')+G.name('type'),T('სად: ','Where: ')+G.name('place')+(f.addr&&f.addr.value.trim()?', '+f.addr.value.trim():''),T('როდის: ','When: ')+dt,T('სიმაღლე: ','Height: ')+G.name('lvl'),T('ფასი საიტზე: ','Price on the site: ')+G.money(G.price())];
    if(f.note&&f.note.value.trim())x.push(T('კადრში: ','In the pictures: ')+f.note.value.trim());x.push(T('სახელი: ','Name: ')+f.name.value.trim(),T('ტელეფონი: ','Phone: ')+f.tel.value.trim());
    ok.hidden=false;ok.textContent=T(`მოთხოვნა მზადაა: ${dt}. რეალურ საიტზე სტუდია იმავე დღეს დაგირეკავთ.`,`Your request is ready: ${dt}. On the live site the studio calls you the same day.`);
    K.message({to:'Gstudia',text:x.join('\n')})});
  K.onLang(()=>{ok.hidden=true});G.on(()=>{ok.hidden=true})}
/* examples: by kind */
{const w=$('[data-kinds]');if(w){const li=$$('[data-kind]'),n=$('[data-count]'),box=$('[data-list]');let k='all';
  const go=()=>{const c=li.filter(x=>k==='all'||x.dataset.kind===k).length;n.textContent=T(`${c} მაგალითი`,c===1?'1 example':`${c} examples`)};
  w.addEventListener('change',e=>{k=e.target.value;L.flip(box,()=>li.forEach(x=>x.hidden=!(k==='all'||x.dataset.kind===k)));go()});K.onLang(go)}}
/* one building site, four months: press a month, the picture follows */
{const w=$('[data-months]');if(w){const b=$$('button',w),im=$$('[data-mi]'),go=i=>{b.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));im.forEach((x,k)=>x.classList.toggle('on',k===i))};b.forEach((x,i)=>x.addEventListener('click',()=>go(i)));go(b.length-1)}}
K.onLang(()=>G.draw());
}

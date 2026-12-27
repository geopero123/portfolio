/* L: motion and small interface parts shared by the demos. Needs kit.js. */
(function(){
const L=window.L={},$=K.$,$$=K.$$,R=K.reduced,E='cubic-bezier(.2,.7,.2,1)';L.E=E;
const TZ=document.documentElement.dataset.tz||'Asia/Tbilisi',D=['sun','mon','tue','wed','thu','fri','sat'],W=['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'],WE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],WS=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],
M=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
L.now=()=>new Date(new Date().toLocaleString('en-US',{timeZone:TZ}));
L.date=d=>K.t(`${W[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()]}`,`${WE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`);
/* headlines */
L.lines=()=>$$('[data-lines]').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(x=>`<span class="w"><span>${K.esc(x)}</span></span>`).join(' ');let t=null,n=-1;$$('.w',el).forEach(s=>{if(s.offsetTop!==t){t=s.offsetTop;n++}s.style.setProperty('--l',n)})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px 4% 0px'});
L.watch=()=>{$$('[data-rv],[data-lines]').forEach(e=>{if(!e.closest('.hero'))io.observe(e)});if(!R)$$('[data-par]').forEach(im=>{const f=+im.dataset.par||10;K.track(im.parentElement,p=>im.style.translate=`0 ${((p-.5)*-f).toFixed(2)}%`)})};
/* header: slides away on the way down, comes back on the way up, underlines the section on screen */
L.header=()=>{const h=$('.top'),nav=$('nav',h);let y=scrollY,ink;addEventListener('scroll',()=>{const n=scrollY;h.classList.toggle('sm',n>30);if(n>500&&n>y+3)h.classList.add('hid');else if(n<y-3||n<=500)h.classList.remove('hid');y=n},{passive:true});h.addEventListener('focusin',()=>h.classList.remove('hid'));
  if(!nav)return;ink=document.createElement('i');ink.className='ink';nav.append(ink);let cur=null;const mv=()=>{if(!cur){ink.style.opacity=0;return}ink.style.opacity=1;ink.style.transform=`translateX(${cur.offsetLeft}px) scaleX(${cur.offsetWidth})`};
  const so=new IntersectionObserver(es=>es.forEach(e=>{const a=$(`a[href="#${e.target.id}"]`,nav);if(e.isIntersecting){cur=a;$$('a',nav).forEach(x=>x===a?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}else if(cur===a)cur=null;mv()}),{rootMargin:'-40% 0px -55% 0px'});
  $$('a[href^="#"]',nav).forEach(a=>{const s=$(a.getAttribute('href'));s&&so.observe(s)});K.onLang(()=>requestAnimationFrame(mv));addEventListener('resize',mv)};
/* L.slides(el,{ms,change}): .slides with .sl children, controls go into [data-dots] or are left out */
L.slides=(el,{ms=6000,dots,tabs,change}={})=>{const s=$$('.sl',el);let i=-1;const box=dots||tabs[0].parentElement;box.style.setProperty('--ms',ms+'ms');if(dots)box.innerHTML=s.map(()=>'<button type="button"><i><b></b></i></button>').join('')+'<button type="button" class="pp"></button>';const b=tabs||$$('button:not(.pp)',box),pp=dots&&$('.pp',box);
  const go=n=>{n=(n+s.length)%s.length;if(n===i)return;s.forEach((x,k)=>{x.classList.toggle('p',k===i);x.classList.toggle('first',i<0&&k===n);x.classList.toggle('a',k===n)});i=n;b.forEach((x,k)=>{x.classList.toggle('done',k<n);x.classList.remove('a');if(k===n){void x.offsetWidth;x.classList.add('a')}x.setAttribute('aria-current',k===n)});change&&change(n)};
  let user=false,vis=true;const st=()=>box.classList.toggle('off',user||!vis);
  box.addEventListener('animationend',e=>{if(e.animationName==='pg')go(i+1)});b.forEach((x,k)=>x.addEventListener('click',()=>{go(k);if(tabs){user=true;st()}}));
  if(pp){pp.addEventListener('click',()=>{user=!user;st();lab()});const lab=()=>{pp.setAttribute('aria-label',user?K.t('გაგრძელება','Play'):K.t('შეჩერება','Pause'));b.forEach((x,k)=>x.setAttribute('aria-label',K.t('სლაიდი ','Slide ')+(k+1)))};K.onLang(lab);if(R)pp.hidden=true}
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;st()}).observe(el);go(0);return{go,get i(){return i}}};
/* numbers roll to the new value */
L.num=(el,to,f=x=>Math.round(x),ms=500)=>{const a=el._v??to;el._v=to;cancelAnimationFrame(el._r);if(R||a===to){el.textContent=f(to);return}const t0=performance.now(),s=t=>{const k=Math.min(1,Math.max(0,t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=f(k<1?a+(to-a)*e:to);if(k<1)el._r=requestAnimationFrame(s)};el._r=requestAnimationFrame(s)};
/* segmented control: labels with radios inside .seg */
L.seg=(el,change)=>{const th=document.createElement('i');th.className='th';el.prepend(th);const mv=()=>{const l=$('input:checked',el)?.closest('label');if(!l||!l.offsetWidth)return;th.style.width=l.offsetWidth+'px';th.style.transform=`translateX(${l.offsetLeft}px)`};
  el.addEventListener('change',()=>{mv();const l=$('input:checked',el).closest('label');el.scrollTo({left:l.offsetLeft-el.clientWidth/2+l.offsetWidth/2,behavior:R?'auto':'smooth'});change&&change($('input:checked',el).value)});new ResizeObserver(mv).observe(el);K.onLang(()=>requestAnimationFrame(mv));document.fonts?.ready.then(mv);return{mv,get value(){return $('input:checked',el).value},set value(v){$(`input[value="${v}"]`,el).checked=true;mv()}}};
/* filtering and sorting without jumps */
L.flip=(box,fn)=>{const c=[...box.children],a=new Map(c.map(x=>[x,x.getBoundingClientRect()]));fn();if(R)return;[...box.children].forEach(x=>{const n=x.getBoundingClientRect(),o=a.get(x);if(!n.width)return;if(!o||!o.width){x.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:450,easing:E});return}const dx=o.left-n.left,dy=o.top-n.top;if(dx||dy)x.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:560,easing:E})})};
/* open now, with the time left */
L.status=h=>{const f=()=>{const o=K.hours(h,TZ);let t=o.label();if(o.open){const mm=s=>{const[x,y]=s.split(':').map(Number);return x*60+y},td=h[D[o.day]],v=td&&o.minutes>=mm(td[0])?td:h[D[(o.day+6)%7]],m=((mm(v[1])-o.minutes)%1440+1440)%1440,H=m/60|0,N=m%60;const ka=[H?H+' სთ':'',N?N+' წთ':''].filter(Boolean).join(' '),en=[H?H+' h':'',N?N+' min':''].filter(Boolean).join(' ');t=K.t(`ღიაა, იკეტება ${ka}-ში`,`Open, closes in ${en}`)}
  $$('[data-live]').forEach(e=>{e.innerHTML='<i></i><span>'+t+'</span>';e.dataset.state=o.open?'open':'closed'})};K.onLang(f);setInterval(f,20000);K.bindHours(h,TZ)};
/* day chips and time chips */
L.days=(el,{name='day',skip=[],start=0,count=7,change}={})=>{const ds=[];for(let i=start;ds.length<count&&i<30;i++){const d=L.now();d.setDate(d.getDate()+i);if(!skip.includes(d.getDay()))ds.push([d,i])}let v=0;
  K.onLang(()=>{el.innerHTML=ds.map(([d,i],k)=>`<label><input type="radio" name="${name}" value="${k}"${k===v?' checked':''} aria-label="${L.date(d)}"><span><small>${i===0?K.t('დღეს','Today'):K.t(WS[d.getDay()],WE[d.getDay()].slice(0,3))}</small><b>${d.getDate()}</b></span></label>`).join('')});
  el.addEventListener('change',e=>{v=+e.target.value;change&&change()});return{get date(){return ds[v][0]},get offset(){return ds[v][1]},get text(){return(ds[v][1]===0?K.t('დღეს, ','Today, '):'')+L.date(ds[v][0])}}};
L.times=(el,{name='time',list})=>{let v=list[0];const draw=l=>{list=l;if(!list.includes(v))v=list[0];el.innerHTML=list.map(t=>`<label><input type="radio" name="${name}" value="${t}"${t===v?' checked':''}><span>${t}</span></label>`).join('')};draw(list);el.addEventListener('change',e=>v=e.target.value);return{set:draw,get text(){return v}}};
L.range=(a,b,st=60)=>{const r=[];for(let m=a*60;m<b*60;m+=st)r.push(`${m/60|0}:${String(m%60).padStart(2,'0')}`);return r};
let tm;L.toast=t=>{let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.append(e);void e.offsetWidth}e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2200)};
/* photos are there when the visitor arrives: fetched after the page has loaded, decoded two screens ahead, never hidden behind an effect */
L.photos=()=>{const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const im=e.target;near.unobserve(im);im.loading='eager';im.decode&&im.decode().catch(()=>{})}),{rootMargin:'200% 50% 200% 50%'});
  const add=r=>$$('img',r).forEach(im=>near.observe(im));add(document);new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1)n.tagName==='IMG'?near.observe(n):add(n)}))).observe(document.body,{childList:true,subtree:true});
  const rest=()=>{if(navigator.connection&&navigator.connection.saveData)return;$$('img[loading=lazy]').forEach(im=>{im.fetchPriority='low';im.loading='eager'})};document.readyState==='complete'?rest():addEventListener('load',rest)};
/* first screen: whatever covers or fades the photo until .on is taken away at once; its slow settling stays */
L.hero=()=>{const h=$('.hero');if(!h)return;const on=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('on')));if(R)return on();
  const s=new Set();$$('img',h).forEach(im=>{for(let n=im;n&&n!==h.parentElement;n=n.parentElement)s.add(n)});
  const a=[...s],old=a.map(n=>n.style.transition),read=()=>a.map(n=>{const c=getComputedStyle(n);return[c.clipPath,c.opacity]});
  a.forEach(n=>n.style.transition='none');const x=read();h.classList.add('on');const y=read();h.classList.remove('on');read();
  const hid=[];a.forEach((n,i)=>{if(x[i][0]!==y[i][0]||x[i][1]!==y[i][1]){hid.push(n);n.style.clipPath=y[i][0];n.style.opacity=y[i][1]}});read();
  a.forEach((n,i)=>n.style.transition=old[i]);on();
  setTimeout(()=>hid.forEach(n=>{const o=n.style.transition;n.style.transition='none';n.style.clipPath='';n.style.opacity='';void getComputedStyle(n).opacity;n.style.transition=o}),2800)};
/* call last */
L.start=()=>{K.onLang(()=>L.lines());K.initLang();L.header();L.photos();L.hero();L.watch();const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const h=$('.hero');if(h){$$('[data-lines]',h).forEach(e=>e.classList.add('on'))}}));let d=false;const once=()=>{if(!d){d=true;L.lines();go()}};(document.fonts?document.fonts.ready:Promise.resolve()).then(once);setTimeout(once,900)};
})();

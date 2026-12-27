/* Wood House: one shared house (area, floors, terrace, finish) for the first screen, the 3D house, the prices and the request */
{const $=K.$,$$=K.$$,T=K.t,P=document.body.dataset.p||'';
const H=window.H={};
const A={1:[40,50,60,70,80,90,100,120,140],2:[80,100,120,140,160,180,200]};
/* sample prices, lari for one square metre: up to 60, 70 to 100, from 120 square metres */
const M2={r:{1:[2650,2450,2400],2:[2550,2350,2300]},s:{1:[1570,1450,1420],2:[1510,1390,1360]}},TERR=8400;
const st=H.st={a:80,f:1,t:1,d:'r'};
const near=(l,v)=>l.reduce((b,x)=>Math.abs(x-v)<Math.abs(b-v)?x:b,l[0]);
const fix=()=>{st.f=+st.f===2?2:1;st.t=+st.t?1:0;st.d=st.d==='s'?'s':'r';st.a=near(A[st.f],+st.a||80)};
try{Object.assign(st,JSON.parse(sessionStorage.getItem('woodhouse')||'{}'))}catch(e){}
{const q=new URLSearchParams(location.search);for(const k of['a','f','t','d'])if(q.get(k))st[k]=q.get(k);if(location.search){fix();try{sessionStorage.setItem('woodhouse',JSON.stringify(st));history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}}fix();
H.list=()=>A[st.f];
const money=H.money=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾';
H.rate=(a,f,d)=>M2[d][f][a<=60?0:a<=100?1:2];
H.sum=(o=st)=>o.a*H.rate(o.a,o.f,o.d)+(+o.t?TERR:0);
H.low=o=>Math.round(H.sum(o)*.97/1000)*1000;H.high=o=>Math.round(H.sum(o)*1.06/1000)*1000;
H.range=(o=st)=>money(H.low(o)).replace('\u00a0₾','')+'–'+money(H.high(o));
H.weeks=(o=st)=>Math.round(o.d==='r'?10+o.a/10:4+o.a/20);
const MN=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
H.ready=(o=st)=>{const d=L.now();d.setDate(d.getDate()+7*(H.weeks(o)+4));return T(MN[d.getMonth()],ME[d.getMonth()])+' '+d.getFullYear()};
H.fin=(d=st.d)=>d==='r'?T('საცხოვრებლად მზა','ready to live in'):T('დახურული კარკასი','closed shell');
H.floors=(f=st.f)=>+f===2?T('ორი სართული','two floors'):T('ერთი სართული','one floor');
H.beds=(o=st)=>window.WHP?WHP[o.f+'-'+o.a].b:null;
H.say=(o=st)=>[o.a+T(' მ²',' m²'),H.floors(o.f),H.fin(o.d),+o.t?T('ტერასით','with a terrace'):T('ტერასის გარეშე','without a terrace')].join(', ');
const subs=[];H.on=f=>subs.push(f);
H.draw=()=>{
  $$('select[data-k=a]').forEach(s=>{const h=A[st.f].map(x=>`<option value="${x}">${x}${T(' მ²',' m²')}</option>`).join('');if(s._h!==h){s.innerHTML=h;s._h=h}s.value=st.a});
  $$('select[data-k]:not([data-k=a])').forEach(s=>s.value=String(st[s.dataset.k]));
  $$('input[type=radio][data-k]').forEach(r=>r.checked=r.value===String(st[r.dataset.k]));
  $$('input[type=range][data-k=a]').forEach(r=>{const l=A[st.f];r.max=l.length-1;r.value=l.indexOf(st.a);r.style.setProperty('--p',r.value/r.max*100+'%');r.setAttribute('aria-valuetext',st.a+T(' კვადრატული მეტრი',' square metres'))});
  $$('[data-v]').forEach(e=>{const k=e.dataset.v;e.textContent=k==='area'?st.a:k==='range'?H.range():k==='weeks'?H.weeks()+T(' კვირა',' weeks'):k==='ready'?H.ready():k==='say'?H.say():k==='rate'?money(H.rate(st.a,st.f,st.d)):k==='beds'?H.beds():''});
  subs.forEach(f=>f())};
H.set=o=>{Object.assign(st,o);fix();try{sessionStorage.setItem('woodhouse',JSON.stringify(st))}catch(e){}H.draw()};
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&e.target.type!=='range')H.set({[k]:e.target.value})});
document.addEventListener('input',e=>{if(e.target.type==='range'&&e.target.dataset.k==='a')H.set({a:A[st.f][+e.target.value]})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-set]');if(a){const o={};a.dataset.set.split(',').forEach(x=>{const[k,v]=x.split(':');o[k]=v});H.set(o)}
  const b=e.target.closest('[data-step]');if(b){const l=A[st.f],i=l.indexOf(st.a)+ +b.dataset.step;if(l[i])H.set({a:l[i]})}});
/* menu on the phone */
{const b=$('.burger'),m=$('#menu');if(b){const set=o=>{b.setAttribute('aria-expanded',o);m.hidden=!o;document.body.style.overflow=o?'hidden':''};b.onclick=()=>{const o=m.hidden;set(o);if(o)$('a',m).focus()};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});m.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const a=$$('a',m);if(!e.shiftKey&&document.activeElement===a[a.length-1]){e.preventDefault();b.focus()}else if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();b.focus()}});
  matchMedia('(min-width:1001px)').addEventListener('change',e=>e.matches&&set(false))}}
H.on(()=>{$$('[data-m]').forEach(e=>e.textContent=T('6,1 მ','6.1 m'));$$('[data-v=bar]').forEach(e=>e.textContent=st.a+T(' მ², ',' m², ')+H.range())});
K.onLang(()=>H.draw());
/* prices written into the page for fixed houses: data-of="a,f,t,d" */
H.on(()=>{$$('[data-of]').forEach(e=>{const[a,f,t,d]=e.dataset.of.split(','),o={a:+a,f:+f,t:+t,d},k=e.dataset.w;e.textContent=k==='weeks'?H.weeks(o)+T(' კვირა',' weeks'):k==='from'?T(money(H.low(o))+'-დან','from '+money(H.low(o))):k==='rate'?money(H.rate(o.a,o.f,d)):H.range(o)})});
}

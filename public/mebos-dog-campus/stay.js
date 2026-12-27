/* the stay: one price list, one calendar and one set of choices for every page */
window.S=(()=>{
const $=K.$,$$=K.$$,nb='\u00a0',R=document.body.dataset.root;
/* sample prices in GEL: up to 10 kg, 10 to 25 kg, over 25 kg */
const Z={s:[0,'10 კგ-მდე','up to 10 kg'],m:[1,'10–25 კგ','10–25 kg'],l:[2,'25 კგ-ზე მეტი','over 25 kg']},
 G={p:['ლეკვი','puppy'],a:['ზრდასრული','adult'],o:['ხანდაზმული','senior']},
 P={night:[40,50,60],day:[25,30,35],n2:[28,35,42],d2:[18,21,25],bath:[50,70,90],walk:[15,15,15],train:[45,45,45],ride:[50,50,50]},
 X={walk:['ინდივიდუალური გასეირნება','Extra walk, one to one'],train:['წვრთნა','Training session'],bath:['ბანაობა და გაშრობა','Bath and blow-dry'],ride:['ტრანსპორტი თბილისში','Transport in Tbilisi'],two:['მეორე ძაღლი','Second dog']},LONG=7;
const MS=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],MSE=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],WD=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WDE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
 ML=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const gel=n=>Math.round(n)+nb+'₾',lg=()=>K.lang==='ka'?0:1,
 iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
 dt=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},diff=(a,b)=>Math.round((b-a)/864e5);
const T0=L.now();T0.setHours(0,0,0,0);const MAX=add(T0,365);
const short=s=>{const d=dt(s);return K.t(`${WD[d.getDay()]}, ${d.getDate()} ${MS[d.getMonth()]}`,`${WDE[d.getDay()]}, ${d.getDate()} ${MSE[d.getMonth()]}`)};
const nN=n=>K.t(n+' ღამე',n+(n===1?' night':' nights')),nD=n=>K.t(n+' დღე',n+(n===1?' day':' days'));

/* choices travel in the address and are remembered in this browser */
const st=(()=>{const q=location.search.length>1?location.search:(()=>{try{return localStorage.getItem('mebo-stay')||''}catch(e){return''}})(),u=new URLSearchParams(q),
 ok=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&dt(s)>=T0&&dt(s)<=MAX,v=u.get('m'),pg=document.body.dataset.page,s={m:v==='d'&&pg!=='home'?'d':v==='v'&&pg==='contact'?'v':'h',z:Z[u.get('z')]?u.get('z'):'m',g:G[u.get('g')]?u.get('g'):'a',x:(u.get('x')||'').split('.').filter(k=>X[k]),a:null,b:null,d:[]};
 if(ok(u.get('a'))&&ok(u.get('b'))&&u.get('b')>u.get('a')){s.a=u.get('a');s.b=u.get('b')}
 s.d=[...new Set((u.get('d')||'').split('.').filter(ok))].sort();return s})();
/* shown before the visitor has chosen: from tomorrow, three nights or one day */
const eff=()=>({...st,a:st.a||iso(add(T0,1)),b:st.a?st.b:iso(add(T0,4)),d:st.d.length?st.d:[iso(add(T0,1))]});
const has=()=>st.m==='h'?!!(st.a&&st.b):!!st.d.length;
const qs=s=>'?'+['m='+s.m,'z='+s.z,'g='+s.g,s.m==='h'?(s.a&&s.b?`a=${s.a}&b=${s.b}`:''):s.d.length?'d='+(s.m==='v'?s.d.slice(0,1):s.d).join('.'):'',s.x.length&&s.m!=='v'?'x='+s.x.join('.'):''].filter(Boolean).join('&');
const sum=s=>{const i=Z[s.z][0],h=s.m==='h',l=[];if(s.m==='v')return{n:s.d.length?1:0,l,t:0};
 const n=h?(s.a&&s.b?diff(dt(s.a),dt(s.b)):0):s.d.length;if(!n)return{n:0,l,t:0};
 l.push([h?K.t('სასტუმრო, ','Hotel, ')+nN(n):K.t('დღის ცენტრი, ','Day care, ')+nD(n),n*(h?P.night:P.day)[i]]);
 if(s.x.includes('two'))l.push([X.two[lg()],n*(h?P.n2:P.d2)[i]]);
 if(n>=LONG)l.push([K.t('ფასდაკლება 10%','10% off'),-Math.round(l.reduce((a,x)=>a+x[1],0)*.1)]);
 for(const k of['walk','train','bath','ride'])if(s.x.includes(k))l.push([X[k][lg()],(k==='walk'?n:1)*P[k][i]]);
 return{n,l,t:l.reduce((a,x)=>a+x[1],0)}};
const when=s=>s.m==='h'?K.t(`${L.date(dt(s.a))} – ${L.date(dt(s.b))}`,`${L.date(dt(s.a))} to ${L.date(dt(s.b))}`):s.m==='v'?L.date(dt(s.d[0])):s.d.map(x=>L.date(dt(x))).join('; ');
const whenShort=s=>s.m==='h'?(s.b?`${short(s.a)} – ${short(s.b)}`:short(s.a)+' – …'):short(s.d[0])+(s.d.length>1&&s.m!=='v'?K.t(` და კიდევ ${nD(s.d.length-1)}`,` and ${s.d.length-1} more`):'');
const dog=s=>G[s.g][lg()]+', '+Z[s.z][1+lg()];
const extras=s=>['walk','train','bath','ride','two'].filter(k=>s.x.includes(k)).map(k=>X[k][lg()]);

const subs=[],tell=()=>subs.forEach(f=>f(eff(),st));
const on=f=>{subs.push(f)};
const set=p=>{if(p.m&&p.m!==st.m&&(p.m==="v"||st.m==="v"))p.d=[];Object.assign(st,p);try{localStorage.setItem('mebo-stay',qs(st))}catch(e){}tell()};

/* calendar: hotel = arrival and departure, day care = any days, visit = one day */
const calendar=(box,{two=()=>true}={})=>{let e0=eff(),v0=dt(st.m==='h'?e0.a:e0.d[0]);v0.setDate(1);const lim=()=>new Date(MAX.getFullYear(),MAX.getMonth()-(two()?1:0),1);
 const month=(y,m)=>{const s=eff(),f=new Date(y,m,1),o=(f.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),hot=s.m==='h',sel=s.d;let h='';
  for(let d=1;d<=n;d++){const x=new Date(y,m,d),k=iso(x),off=x<T0||x>MAX,A=hot?k===s.a:sel.includes(k),B=hot&&k===s.b,I=hot&&s.b&&k>s.a&&k<s.b;
   h+=`<button type="button" data-k="${k}"${d===1&&o?` style="grid-column-start:${o+1}"`:''} class="${A?'s ':''}${B?'z ':''}${(A||B)&&hot&&s.b?'r ':''}${I?'in':''}"${off?' disabled':''} aria-label="${L.date(x)}" aria-pressed="${!!(A||B||I)}">${d}</button>`}
  return`<div class="m"><h3>${K.t(ML[f.getMonth()],ME[f.getMonth()])} ${f.getFullYear()}</h3><div class="wd" aria-hidden="true">${K.t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su').split(' ').map(x=>`<span>${x}</span>`).join('')}</div><div class="ds">${h}</div></div>`};
 const ar=(d,l)=>`<button type="button" data-n="${d}" aria-label="${l}"><svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d<0?'M8 1 1 8l7 7':'M2 1l7 7-7 7'}"/></svg></button>`;
 const draw=()=>{const fk=box.contains(document.activeElement)&&document.activeElement.dataset.k,fn=box.contains(document.activeElement)&&document.activeElement.dataset.n;
  box.innerHTML=month(v0.getFullYear(),v0.getMonth())+(two()?month(v0.getFullYear(),v0.getMonth()+1):'')+`<div class="nv">${ar(-1,K.t('წინა თვე','Previous month'))}${ar(1,K.t('შემდეგი თვე','Next month'))}</div>`;
  $('[data-n="-1"]',box).disabled=v0<=T0;$('[data-n="1"]',box).disabled=v0>=lim();
  if(fk)$(`[data-k="${fk}"]`,box)?.focus();if(fn)$(`[data-n="${fn}"]`,box)?.focus()};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.n){v0=new Date(v0.getFullYear(),v0.getMonth()+ +b.dataset.n,1);draw();return}
  const k=b.dataset.k;if(st.m==='h')(!st.a||st.b||k<=st.a)?set({a:k,b:null}):set({b:k});else if(st.m==='v')set({d:[k]});else set({d:st.d.includes(k)?st.d.filter(x=>x!==k):[...st.d,k].sort()})});
 on(draw);const show=()=>{const s=eff();v0=dt(s.m==='h'?s.a:s.d[0]);v0.setDate(1);draw()};return{draw,show}};
const hint=()=>st.m==='h'?(st.a&&!st.b?K.t('ახლა აირჩიეთ დღე, როცა ძაღლს წაიყვანთ.','Now tap the day you collect your dog.'):K.t('ჯერ მიყვანის დღეს შეეხეთ, მერე წაყვანის დღეს.','Tap the arrival day, then the day you collect.')):st.m==='v'?K.t('აირჩიეთ დღე, როცა მოხვალთ.','Tap the day you want to come.'):K.t('შეეხეთ ყველა დღეს, როცა ძაღლი მოგყავთ.','Tap every day your dog is coming.');

/* the calendar as a small window under the field, on the phone at the foot of the screen */
let dl,cl,from;const wide=()=>innerWidth>760;
const pick=b=>{from=b;if(!dl){dl=document.createElement('dialog');dl.className='cald';dl.innerHTML='<div class="cin"><p class="hint" aria-live="polite"></p><div class="cal"></div><div class="fo"><b></b><button type="button" class="ok"></button></div></div>';document.body.append(dl);
  cl=calendar($('.cal',dl),{two:wide});dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.ok'))dl.close()});dl.addEventListener('close',()=>{if(st.m==='h'&&st.a&&!st.b)set({b:iso(add(dt(st.a),1))});from&&from.focus()});
  const f=()=>{const s=eff(),q=sum(s);dl.setAttribute('aria-label',K.t('თარიღის არჩევა','Choose dates'));$('.hint',dl).textContent=hint();$('.fo b',dl).textContent=s.m==='v'?short(s.d[0]):q.n?(s.m==='h'?nN(q.n):nD(q.n))+', '+gel(q.t):'';$('.ok',dl).textContent=K.t('მზადაა','Done')};on(f);f();
  K.onLang(()=>{f();cl.draw()})}
 cl.show();dl.showModal();if(wide()){const r=b.getBoundingClientRect(),w=dl.offsetWidth,h=dl.offsetHeight;dl.style.left=Math.max(16,Math.min(r.left,innerWidth-w-16))+'px';dl.style.top=Math.max(16,Math.min(r.bottom+8,innerHeight-h-16))+'px'}else{dl.style.left=dl.style.top=''}};

/* controls and outputs anywhere on the page follow the choices */
$$('[data-bind]').forEach(e=>{const k=e.dataset.bind;e.addEventListener('change',ev=>{const v=ev.target.value;if(st[k]!==v)set({[k]:v})});if(e.classList.contains('seg'))e._s=1});
const init=()=>{$$('[data-bind]').forEach(e=>{const k=e.dataset.bind;if(e._s){$(`input[value="${st[k]}"]`,e).checked=true;e._c=L.seg(e)}else e.value=st[k]})};init();
on(s=>{$$('[data-bind]').forEach(e=>{const v=st[e.dataset.bind];if(e._s){const i=$(`input[value="${v}"]`,e);if(!i.checked){i.checked=true;e._c.mv()}}else if(e.value!==v)e.value=v});
 const q=sum(s);$$('[data-date]').forEach(b=>{const w=b.dataset.date,lazy=b.dataset.need!==undefined&&!has();b.textContent=w==='a'?short(s.a):w==='b'?(s.b?short(s.b):K.t('აირჩიეთ','Choose')):lazy?K.t('აირჩიეთ თარიღი','Choose dates'):whenShort(s);b.classList.toggle('no',lazy||(w==='b'&&!s.b))});
 $$('[data-p]').forEach(e=>L.num(e,P[e.dataset.p][Z[s.z][0]]));
 $$('[data-total]').forEach(e=>L.num(e,q.t,gel));$$('[data-nights]').forEach(e=>e.textContent=q.n?(s.m==='h'?nN(q.n):nD(q.n))+', '+Z[s.z][1+lg()]:K.t('აირჩიეთ წაყვანის დღე','Choose the day you collect'));
 $$('[data-book]').forEach(e=>e.href=R+'contact/'+qs(e.dataset.book==='all'?s:st))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-date]');if(b)pick(b)});
return{st,eff,has,qs,sum,when,whenShort,dog,extras,on,set,tell,calendar,hint,gel,dt,iso,add,short,nN,nD,P,Z,G,X,LONG,T0,lg}})();

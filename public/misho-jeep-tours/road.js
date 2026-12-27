/* the road of the chosen tour: the edge of the first photo and the height chart. Heights come from data.js */
window.ROAD=(()=>{const $=K.$,$$=K.$$,N=97,H=100,R=K.reduced;
const hero=$('[data-ridge]'),chart=$('[data-chart]'),rng=$('.ax input');
let cur=null,last='',raf=0,X=null,pos=0,ran=false,drive=0;
/* share of the height, 0 at the foot. The chart has its own scale with lines at round heights */
const scH=t=>t.e.map(v=>(v-t.lo)/(t.hi-t.lo)),axis=t=>{const hi=Math.max(...t.e);return[600,Math.max(1500,hi+(hi-600)*.06)]},scC=t=>{const[a,b]=axis(t);return t.e.map(v=>(v-a)/(b-a))};
const pt=(a,top)=>a.map((v,i)=>`${(i*1000/(N-1)).toFixed(1)},${(H-v*(H-top)).toFixed(2)}`);
const paint=(h,c,t)=>{if(hero){const p=pt(h,6).join(' ');$('.gr',hero).setAttribute('d',`M0,${H+2} L${p} L1000,${H+2}Z`);$('.rd',hero).setAttribute('d','M'+p)}
 if(chart){const p=pt(c,2),k=Math.round(t.r/t.km*(N-1));$('.ar',chart).setAttribute('d',`M0,${H} L${p.join(' ')} L1000,${H}Z`);$('.rd',chart).setAttribute('d','M'+p.slice(0,k+1).join(' '));$('.rr',chart).setAttribute('d',k<N-1?'M'+p.slice(k).join(' '):'')}};
const at=(a,km,t)=>{const x=km/t.km*(N-1),i=Math.min(N-2,Math.floor(x));return a[i]+(a[i+1]-a[i])*(x-i)};
/* names under the line of the first photo */
const names=()=>{if(!hero)return;const t=X.t,h=scH(t);$('.rl',hero).innerHTML=t.st.map((s,i)=>{const l=s[2]/t.km*100;return`<span class="${i===0?'a':i===t.st.length-1?'z':''}" style="left:${l}%;bottom:${(at(h,s[2],t)*94).toFixed(1)}%"><i></i><em><b>${K.t(s[0],s[1])}</b> ${X.num(s[3])} ${K.t('მ','m')}</em></span>`}).join('');fit()};
/* every name stays under the line, also where the road falls, and never on its neighbour */
const fit=()=>{if(!hero||!X)return;const t=X.t,h=scH(t),W=hero.clientWidth,HH=hero.clientHeight,E=$$('.rl span',hero),z=$('em',E[E.length-1]),zl=z.getBoundingClientRect().left;
 E.forEach((s,i)=>{const m=$('em',s),k=t.st[i][2];m.style.top='';m.style.left='';m.style.right='';if(!m.offsetWidth)return;
  if(i&&i<E.length-1&&m.getBoundingClientRect().right>zl-24){m.style.left='auto';m.style.right=Math.max(-6,s.getBoundingClientRect().left-zl+22)+'px'}
  const r=m.getBoundingClientRect(),o=hero.getBoundingClientRect().left;let lo=1;for(let x=r.left-o-4;x<=r.right-o+4;x+=6)lo=Math.min(lo,at(h,Math.max(0,Math.min(1,x/W))*t.km,t));m.style.top=10+Math.max(0,(at(h,k,t)-lo)*.94*HH)+'px'})};
addEventListener('resize',fit);document.fonts?.ready.then(()=>setTimeout(fit,60));
const flags=()=>{if(!chart)return;const t=X.t,c=scC(t),[a,b]=axis(t);
 $('.flags',chart).innerHTML=t.st.map((s,i)=>`<div class="fl${i?'':' a'}" style="left:${s[2]/t.km*100}%;--y:${(at(c,s[2],t)*98).toFixed(2)}"><div class="fp"><img src="img/${s[5]}.webp" alt=""></div><p><b><time>${s[4]}</time> ${K.t(s[0],s[1])}</b><span>${K.t(`დაახლ. ${s[3]} მ`,`about ${X.num(s[3])} m`)}</span></p><i></i></div>`).join('');
 $('.gl',chart).innerHTML=[1000,1500,2000,2500].filter(v=>v<b-60).map(v=>`<span style="bottom:${((v-a)/(b-a)*98).toFixed(2)}%">${X.num(v)} ${K.t('მ','m')}</span>`).join('');
 $('[data-km0]').textContent=K.t('ბორჯომი','Borjomi');$('[data-km1]').textContent=K.t(`${Math.round(t.km)} კმ`,`${Math.round(t.km)} km`)};
/* the place on the road */
const mark=()=>{if(!chart)return;const t=X.t,km=pos/(N-1)*t.km,h=Math.round(t.e[pos]/10)*10,y=scC(t)[pos]*98,m=$('.mk',chart);m.style.left=pos/(N-1)*100+'%';m.style.setProperty('--y',y.toFixed(2));
 const k=Math.round(km),rough=km>t.r-.01&&t.r<t.km,s=K.t(`${k} კმ ბორჯომიდან, ${h} მ, ${rough?'გრუნტის გზა':'ასფალტი'}`,`${k} km from Borjomi, ${X.num(h)} m, ${rough?'rough track':'asphalt'}`);
 $('[data-read]').textContent=s;rng.value=pos;rng.style.setProperty('--p',pos/(N-1)*100+'%');rng.setAttribute('aria-valuetext',s)};
const run=()=>{if(!chart)return;cancelAnimationFrame(drive);if(R){pos=N-1;mark();return}const t0=performance.now();const f=n=>{const k=Math.min(1,Math.max(0,n-t0)/2600),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pos=Math.round(e*(N-1));mark();if(k<1)drive=requestAnimationFrame(f)};drive=requestAnimationFrame(f)};
if(chart){const stop=()=>cancelAnimationFrame(drive);rng.addEventListener('input',()=>{stop();pos=+rng.value;mark()});
 const pl=$('.plot',chart),mv=e=>{const r=pl.getBoundingClientRect();stop();pos=Math.max(0,Math.min(N-1,Math.round((e.clientX-r.left)/r.width*(N-1))));mark()};pl.addEventListener('pointermove',mv);pl.addEventListener('pointerdown',mv);
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();ran=true;run()}},{threshold:.6}).observe(chart)}
/* months: open, closed by snow, chosen */
const months=()=>{const b=$('.ms');if(!b)return;const t=X.t,c=X.S.d.getMonth(),fo=b.contains(document.activeElement)?document.activeElement.dataset.mon:null;setTimeout(()=>{if(fo!=null)$(`[data-mon="${fo}"]`,b)?.focus({preventScroll:true})});
 b.innerHTML=X.MS.map((x,i)=>`<button type="button" data-mon="${i}" class="${X.shutM(t,i)?'x':''}" aria-pressed="${i===c}" aria-label="${K.t(X.M[i],X.ME[i])}${X.shutM(t,i)?K.t(', უღელტეხილზე თოვლია',', snow on the pass'):''}">${K.t(x,X.ME[i].slice(0,3))}</button>`).join('');
 let n;if(X.moved)n=X.moved+' '+K.t('პირველი შესაძლო დღე: ','First possible day: ')+X.long(X.S.d)+'.';
 else if(t.id==='tabatskuri')n=K.t('გზა ჩვეულებრივ ივნისიდან ოქტომბრის ჩათვლითაა ღია. დახაზულ თვეებში უღელტეხილზე თოვლია.','The road is usually open from June to October. In the striped months there is snow on the pass.');
 else if(t.id==='bakuriani'&&(c<3||c===11))n=K.t('ბაკურიანში თოვლი დეკემბრის ბოლოდან მარტის ბოლომდეა, თბილად ჩაიცვით.','Bakuriani has snow from late December to the end of March, so dress warmly.');
 else if(t.id==='vardzia'&&(c===6||c===7))n=K.t('შუადღისას კლდე ძალიან ცხელდება, ამიტომ დილით გავდივართ.','The rock gets hot by noon, so we leave early.');
 else if(t.id==='pools'&&(c===4||c===5))n=K.t('ამ თვეებში ხშირად წვიმს და ტყის გზა ტალახიანია.','These months are often rainy and the forest track gets muddy.');
 else if(c===9||c===10)n=K.t('ოქტომბრის შუა რიცხვებიდან ნოემბრამდე ბორჯომის ტყე ყვითელია.','From mid-October to November the forest around Borjomi is yellow.');
 else n=K.t('ეს ტური მთელი წელი ტარდება. ამინდს წინა დღეს ვამოწმებთ.','This tour runs all year. We check the weather the day before.');
 $('[data-mnote]').textContent=n};
return x=>{X=x;if(!hero&&!chart)return;const t=x.t,h=scH(t),c=scC(t),k=t.id+K.lang;
 if(k!==last){names();flags();last=k}
 months();
 if(!cur||R){cur={id:t.id,h,c};paint(h,c,t);mark();return}
 if(cur.id===t.id){mark();return}
 const a=cur,t0=performance.now();cur={id:t.id,h:a.h,c:a.c};cancelAnimationFrame(raf);
 const f=n=>{const k=Math.min(1,Math.max(0,n-t0)/520),e=1-Math.pow(1-k,3),mx=(p,q)=>p.map((v,i)=>v+(q[i]-v)*e);cur.h=mx(a.h,h);cur.c=mx(a.c,c);paint(cur.h,cur.c,t);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
 if(ran){pos=0;run()}else mark()}})();

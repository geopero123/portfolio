/* Mybrokers: quick price, the building of 1 000-lari windows, price sheet, filter, request form. Demo: nothing is sent. */
{
const $=K.$,$$=K.$$,U=document.body.dataset.root,FEE=.03;
const num=v=>Math.round(v).toLocaleString('en-US').replace(/,/g,K.lang==='ka'?'\u00a0':','),gel=v=>num(v)+'\u00a0₾';
const pct=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');
const val=(n,r=document)=>$(`input[name="${n}"]:checked`,r)?.value;
const di=k=>K.t(B.di[k][0],B.di[k][2]),din=k=>K.t(B.di[k][1],'in '+B.di[k][2]);
const market=(d,m)=>Math.round(B.di[d][3]*m/1000)*1000;
/* title and alt texts follow the language */
const ti=document.title;K.onLang(()=>{document.title=K.t(ti,document.body.dataset.te||ti);$$('[data-ea]').forEach(i=>{i._k??=i.alt;i.alt=K.t(i._k,i.dataset.ea)})});
/* menu */
const mn=$('#menu'),mb=$('#mb');
mb.addEventListener('click',()=>mn.showModal());mn.addEventListener('close',()=>mb.focus());
mn.addEventListener('click',e=>{if(e.target.closest('a,[data-close]'))mn.close()});
addEventListener('scroll',()=>$('.top').classList.toggle('sm',scrollY>10),{passive:true});
L.status({mon:['09:00','21:00'],tue:['09:00','21:00'],wed:['09:00','21:00'],thu:['09:00','21:00'],fri:['09:00','21:00'],sat:['09:00','21:00'],sun:['09:00','21:00']});

/* what the visitor chose; it stays when they go to another page */
const KEY='mb-pick',S={v:undefined,get(){if(this.v===undefined)try{this.v=JSON.parse(sessionStorage.getItem(KEY))}catch(e){this.v=null}return this.v},set(p){this.v=p;try{p?sessionStorage.setItem(KEY,JSON.stringify(p)):sessionStorage.removeItem(KEY)}catch(e){}draw()}};
const f=$('#f'),pk=f&&$('[data-pick]',f);let draw=()=>{};

/* sample model: weeks to sale by asking price against the market */
const T=[[.85,2],[.92,3],[1,6],[1.04,9],[1.08,13],[1.14,22],[1.2,32],[1.25,40]];
const weeks=r=>{for(let i=1;i<T.length;i++)if(r<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return Math.round(b+(d-b)*Math.max(0,r-a)/(c-a))}return 40};
const calc=s=>{const w=weeks(s.p/market(s.d,s.m)),fee=s.p*FEE,cost=Math.round((450+s.m*3.15*w/4.35)/10)*10;return{w,fee,cost,left:s.p-fee-cost}};
const wk=n=>K.t(`${n} კვირა`,n===1?'1 week':n+' weeks');

/* quick start and building share district and area */
const st={d:'saburtalo',m:62,p:market('saburtalo',62)};
const qs=$('#qs');let left=()=>{};
if(qs){const qd=$('#q-d'),qm=$('#q-m');
  const up=()=>{st.d=qd.value;st.m=+qm.value;st.p=market(st.d,st.m);const v=st.p;pct(qm);$('#q-mo').textContent=st.m+K.t(' მ²',' m²');$('#q-r').textContent=`${num(Math.round(v*.95/1000)*1000)}–${gel(Math.round(v*1.05/1000)*1000)}`;
    $('#q-go').textContent=val('q-k')==='sale'?K.t('უფასო შეფასება','Free valuation'):K.t('ბინების ნახვა','See the flats')};
  let chosen=false;qd.addEventListener('change',()=>chosen=true); /* a buyer who did not choose a district sees all flats */
  K.onLang(up);qs.addEventListener('input',()=>{up();left(true)});
  qs.addEventListener('submit',e=>{e.preventDefault();if(val('q-k')==='buy'){location.href='flats/'+(chosen?'?d='+st.d:'');return}S.set({k:'own',d:st.d,m:st.m});$('#contact').scrollIntoView()})}

const cv=$('#blk');
if(cv){const ld=$('#l-d'),lm=$('#l-m'),lp=$('#l-p'),g=cv.getContext('2d'),im=new Image;let ok=false,W=0,H=0,dpr=1,cols=32,cur=0,to={n:0,fee:0,cost:0},raf=0,seen=false;
  const TW=112,TH=102,AR=TH/TW;
  im.src='img/windows.webp';im.decode().then(()=>{ok=true;go()}).catch(()=>{});
  const size=()=>{const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);fit();paint()};
  /* the number of windows on one floor: so that even the highest asking price fits under the sky */
  const fit=()=>{const n=market(st.d,st.m)*1.25/1000;let c=10;while((Math.ceil(n/c)+1.35)*(W/c)*AR>H)c++;cols=c};
  const px=v=>Math.round(v*dpr)/dpr;
  const paint=()=>{if(!ok||!W)return;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';const w=W/cols,h=w*AR,gy=H-h;
    const put=(sx,sy,c,y,hh=h)=>{const x=px(c*w);g.drawImage(im,sx*TW,sy*TH+.5,TW,TH-1,x,px(y),px((c+1)*w)-x,px(y+hh)-px(y))};
    const n=Math.floor(cur+.001),part=cur-n,all=Math.ceil(cur-.001);
    for(let c=0;c<cols;c++)put(c%8,7,c,gy);
    for(let k=0;k<all;k++){const c=k%cols,r=k/cols|0,rest=Math.round(cur)-k,y=gy-(r+1)*h;let sx=(c+(r/6|0)*3)%8,sy=1+r%6;
      if(rest<=to.fee){sx=0;sy=8}else if(rest<=to.fee+to.cost){sx=1;sy=8}
      if(k===n&&part<1&&part>0){const hh=h*part;put(sx,sy,c,y+h-hh,hh)}else put(sx,sy,c,y)}
    for(let c=0;c<cols;c++){const fl=(n/cols|0)+(c<n%cols?1:0);put(c%8,0,c,gy-(fl+1)*h)}};
  const step=()=>{const d=to.n-cur;if(Math.abs(d)<.02||K.reduced){cur=to.n;raf=0;paint();return}cur+=Math.sign(d)*Math.min(Math.abs(d),Math.max(.35,Math.abs(d)*.09));paint();raf=requestAnimationFrame(step)};
  const go=()=>{if(seen&&!raf)raf=requestAnimationFrame(step)};
  const show=()=>{const v=market(st.d,st.m),c=calc(st),dv=Math.round((st.p/v-1)*100);
    ld.value=st.d;lm.value=st.m;lp.min=Math.round(v*.85/1000)*1000;lp.max=Math.round(v*1.25/1000)*1000;lp.value=st.p;pct(lm);pct(lp);
    $('#l-mo').textContent=st.m+K.t(' მ²',' m²');$('#l-po').textContent=gel(st.p);
    L.num($('#l-n'),c.left,gel,450);$('#l-f').textContent='− '+gel(c.fee);$('#l-c').textContent='− '+gel(c.cost);$('#l-v').textContent=K.t('≈ ','≈ ')+wk(c.w);$('#l-w').style.width=c.w/40*100+'%';
    const df=gel(Math.abs(st.p-v)),A=K.t(`სანიმუშო საბაზრო ფასი ${gel(v)}. `,`Sample market price ${gel(v)}. `);
    $('#l-t').textContent=A+(dv===0?K.t('ამ ფასად ბინა ჩვეულებრივ ექვს კვირაში იყიდება.','At this price a flat usually sells in six weeks.'):dv<0?K.t(`${df}-ით ნაკლებს ითხოვთ და ${6-c.w} კვირით ადრე ყიდით.`,`You ask ${df} less and sell ${wk(6-c.w)} earlier.`):K.t(`${df}-ით მეტს ითხოვთ, მაგრამ ${c.w-6} კვირით მეტხანს ელოდებით.`,`You ask ${df} more, but wait ${wk(c.w-6)} longer.`));
    to={n:Math.round(st.p/1000),fee:Math.round(c.fee/1000),cost:Math.max(1,Math.round(c.cost/1000))};go()};
  left=()=>{fit();show()};
  lp.addEventListener('input',()=>{const v=market(st.d,st.m);st.p=Math.abs(lp.value-v)<=v*.012?v:+lp.value;show()});
  const base=()=>{st.d=ld.value;st.m=+lm.value;st.p=market(st.d,st.m);const a=$('#q-d'),b=$('#q-m');a.value=st.d;b.value=st.m;pct(b);$('#q-mo').textContent=st.m+K.t(' მ²',' m²');$('#q-r').textContent=`${num(Math.round(st.p*.95/1000)*1000)}–${gel(Math.round(st.p*1.05/1000)*1000)}`;fit();show()};
  ld.addEventListener('change',base);lm.addEventListener('input',base);
  $('#l-go').addEventListener('click',()=>S.set({k:'own',...st}));
  new ResizeObserver(size).observe(cv);K.onLang(show);
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){seen=true;o.disconnect();cur=Math.max(0,to.n-cols*2);go()}},{rootMargin:'0px 0px -8% 0px'}).observe(cv);
  /* already built when it comes near, so that it is never empty */
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!seen){o.disconnect();cur=Math.max(0,to.n-cols*2);paint()}},{rootMargin:'150% 0px'}).observe(cv)}
/* price sheet: the large photo follows the row */
const bp=$('#bp');
if(bp){const bi=$('img',bp),R=$$('.rw');let id='f1';const cap=()=>{const x=B.fl.find(y=>y.id===id);$('#bp-t').textContent=`${di(x.d)}, ${x.m} ${K.t('მ²','m²')}. ${K.t(x.ka,x.en)}`};
  const pick=a=>{if(a.dataset.i===id&&a.classList.contains('on'))return;id=a.dataset.i;R.forEach(r=>r.classList.toggle('on',r===a));const s=$('img',a);bi.src=s.getAttribute('src');bi.alt=s.alt;cap();if(!K.reduced)bi.animate([{scale:1.03},{scale:1}],{duration:600,easing:L.E})};bi.parentElement.style.overflow='hidden';
  R.forEach(a=>{a.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&pick(a));a.addEventListener('focus',()=>pick(a))});R[0].classList.add('on');K.onLang(cap)}

/* flats: filter; the address keeps the district */
const fi=$('#fi');
if(fi){const gd=$('#g-d'),gr=$('#g-r'),box=$('#fll'),qd=new URLSearchParams(location.search).get('d');gd.value=qd&&B.di[qd]?qd:'';const at=location.hash.slice(1),hit=B.fl.find(x=>x.id===at);if(hit)$(`input[value="${hit.k}"]`,fi).checked=true;
  let n=0;const say=()=>{$('#g-n').textContent=K.t(`${n} სანიმუშო ბინა`,n===1?'1 sample flat':n+' sample flats')};
  const run=()=>{n=0;$$('.fl',box).forEach(a=>{const x=B.fl.find(y=>y.id===a.id),ok=x.k===val('g-k')&&(!gd.value||x.d===gd.value)&&(!gr.value||x.r===+gr.value);a.hidden=!ok;n+=ok});$('#em').hidden=n>0;say()};
  fi.addEventListener('input',()=>L.flip(box,run));fi.addEventListener('submit',e=>e.preventDefault());$('#g-x').addEventListener('click',()=>{gd.value='';gr.value='';run()});run();K.onLang(say);if(hit)requestAnimationFrame(()=>$('#'+at).scrollIntoView())}

/* request */
if(f){const Q=new URLSearchParams(location.search),dy=L.days($('#dy'),{name:'dy',start:1,count:6});
  if(B.fl.some(x=>x.id===Q.get('id')))S.v={k:'flat',id:Q.get('id')};
  const w0=Q.get('w');if(['val','see','let'].includes(w0))$(`input[value="${w0}"]`,f).checked=true;
  const words=p=>{if(p.k==='flat'){const x=B.fl.find(y=>y.id===p.id);return[`${di(x.d)}, ${x.m} ${K.t('მ²','m²')}, ${gel(x.p)}${x.k==='rent'?K.t(' თვეში',' a month'):''}`,K.t(`სანიმუშო ბინა, სართული ${x.f}/${x.o}`,`Sample flat, floor ${x.f} of ${x.o}`),x.id]}
    const a=K.t(`ჩემი ბინა: ${di(p.d)}, ${p.m} მ²`,`My flat: ${di(p.d)}, ${p.m} m²`);if(!p.p)return[a,K.t('ფასი შეფასების შემდეგ','Price after the valuation'),''];const c=calc(p);return[a,K.t(`ვითხოვ ${gel(p.p)}, ხელში დაახლოებით ${gel(c.left)}`,`Asking ${gel(p.p)}, about ${gel(c.left)} left for me`),'']};
  const W={val:()=>K.t('ბინის უფასო შეფასება მინდა.','I would like a free valuation of my flat.'),see:()=>K.t('ბინის ნახვა მინდა.','I would like to view a flat.'),let:()=>K.t('ბინის გაქირავება მინდა.','I would like to let my flat.')};
  draw=()=>{const p=S.get();pk.hidden=!p;if(!p){pk.innerHTML='';return}const[a,b,im]=words(p);pk.innerHTML=`${im?`<img src="${U}img/${im}.webp" alt="">`:''}<p><b>${a}</b><span>${b}</span></p><button type="button">${K.t('წაშლა','Remove')}</button>`;$('button',pk).onclick=()=>{S.set(null);$('#f-n').focus()};if(p.k==='flat')$('input[value=see]',f).checked=true;else if(val('w',f)==='see')$('input[value=val]',f).checked=true};
  K.onLang(draw);
  f.addEventListener('submit',e=>{e.preventDefault();const n=$('#f-n'),t=$('#f-p'),er=$('#f-e');n.classList.toggle('bad',!n.value.trim());t.classList.toggle('bad',t.value.replace(/\D/g,'').length<9);const b=$('.bad',f);
    if(b){er.textContent=b===n?K.t('დაწერეთ თქვენი სახელი.','Please write your name.'):K.t('დაწერეთ ტელეფონის სრული ნომერი, რომ დაგირეკოთ.','Please write your full phone number so that we can call you.');b.focus();return}er.textContent='';
    const p=S.get(),m=$('#f-m').value.trim(),l=[K.t('გამარჯობა!','Hello!'),W[val('w',f)]()];if(p){const[a,c]=words(p);l.push(`${a}. ${c}.`)}l.push(K.t('დღე: ','Day: ')+L.date(dy.date)+'.');if(m)l.push(m);l.push(`${n.value.trim()}, ${t.value.trim()}`);
    K.message({to:'Mybrokers',text:l.join('\n')});
    let ok=$('#f-ok');if(!ok){ok=document.createElement('div');ok.id='f-ok';ok.className='ok';ok.setAttribute('role','status');f.after(ok);K.onLang(()=>{ok.innerHTML=`<h3>${K.t('მადლობა, მოთხოვნა მზადაა','Thank you, your request is ready')}</h3><p>${K.t('რეალურ საიტზე აგენტი იმავე დღეს დაგირეკავდათ და დროს დააზუსტებდა. აქ არაფერი იგზავნება.','On the live site an agent would call you the same day to confirm the time. Here nothing is sent.')}</p><button type="button" class="lk">${K.t('ახალი მოთხოვნა','Write another request')}</button>`;$('button',ok).onclick=()=>{ok.hidden=true;f.hidden=false;$('#f-n').focus()}})}
    ok.hidden=false;f.hidden=true;$('#f-m').value='';ok.scrollIntoView({block:'nearest'})});
  f.addEventListener('input',e=>e.target.classList.remove('bad'))}
$('.bar .go').addEventListener('click',()=>{const o=$('#f-ok');if(o&&!o.hidden){o.hidden=true;f.hidden=false}});
}

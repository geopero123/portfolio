/* Home: quick price in the first screen and the dress on the form. */
{
const $=K.$,$$=K.$$,q=$('#quick');let kind='evening';
const val=(r,n)=>$(`input[name=${n}]:checked`,r).value,ready0=(days)=>P.ready(days);
/* what: a list in the style of the site */
const kb=$('#qk'),kl=$('.pop.list',q),shut=H.pop(kb,kl);
const list=()=>{kb.textContent=K.t(P.kinds[kind].ka,P.kinds[kind].en);kl.innerHTML=Object.entries(P.kinds).map(([k,v])=>`<button type="button" role="option" data-k="${k}" aria-selected="${k===kind}"><span>${K.t(v.ka,v.en)}</span></button>`).join('')};
kl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;list();quick();shut(true)});
kl.addEventListener('keydown',e=>{const s={ArrowDown:'nextElementSibling',ArrowUp:'previousElementSibling'}[e.key];if(s){e.preventDefault();document.activeElement[s]?.focus()}});
const setDate=d=>{H.date=d;quick();comp()};
H.cal($('#qd'),$('.pop.cal',q),{get:()=>H.date,set:setDate});
/* one sentence about time, for both tools */
const time=(el,days,ka)=>{const r=ready0(days);if(!H.date){el.dataset.s='';el.textContent=K.t(`მზად იქნება ${H.by(r)}`,`Ready ${H.by(r)}`);return r}
  const g=P.gap(r,H.date);el.dataset.s=g<0?'late':'ok';
  el.textContent=g<0?K.t('დრო ცოტაა. დაგვირეკეთ, ვნახოთ, მოვასწრებთ თუ არა.','Time is short. Call us and we will see if we can make it.'):g===0?K.t('მზად იქნება ზუსტად ამ დღისთვის','Ready exactly on that day'):K.t(`მზად იქნება ${H.by(r)}, ${g} დღის მარაგით`,`Ready ${H.by(r)}, ${g} ${g===1?'day':'days'} to spare`);return r};
const quick=()=>{const k=P.kinds[kind],own=val(q,'qf')==='own';L.num($('#qp'),own?k.own:k.ours,H.sp);time($('#qt'),k.days);const b=$('#qd');b.textContent=H.date?H.d(H.date):K.t('აირჩიეთ დღე','Choose a day');b.classList.toggle('ph',!H.date)};
q.addEventListener('change',quick);
q.addEventListener('submit',e=>{e.preventDefault();const k=kind,own=val(q,'qf')==='own',d=H.date,v=P.kinds[k];
  H.setWish({kind:k,dated:!!d,text:()=>K.t(`${v.ka}, ${k==='alter'?'':own?'ჩემი ქსოვილით, ':'ატელიეს ქსოვილით, '}${H.sp(own?v.own:v.ours)} ₾-დან${d?', მჭირდება: '+H.d(d):''}`,`${v.en}, ${k==='alter'?'':own?'my own fabric, ':'fabric from the atelier, '}from ${H.sp(own?v.own:v.ours)} ₾${d?', needed on '+H.d(d):''}`)},true)});
/* the dress */
const f=$('#cform'),cv=$('#cv');
/* k: swatch as it looks on the page, s: cloth colour in the light of the scene, bg: wall */
const C=[['bronze','ბრინჯაოსფერი','Bronze','#5d5727','#48431c','#ece9df'],['rose','მტვრიანი ვარდისფერი','Dusty rose','#cfa79c','#b98a7e','#f1e9e5'],['ivory','სპილოსძვლისფერი','Ivory','#efe8da','#d8cfbe','#e6e1da'],['rust','აგურისფერი','Rust','#a64c22','#8c3a17','#f0e8e0'],['sea','ზღვისფერი','Sea blue','#1f6a78','#0f5563','#e4eaea'],['ink','შავი','Black','#26252a','#17171b','#e9e7e4']];
let col='bronze',d3=null;const st=()=>({sil:val(f,'sil'),len:val(f,'len'),slv:val(f,'slv'),neck:val(f,'neck'),fab:val(f,'fab')});
K.onLang(()=>$('#cols').innerHTML=C.map(c=>`<label style="--c:${c[3]}"><input type="radio" name="col" value="${c[0]}"${c[0]===col?' checked':''} aria-label="${K.t(c[1],c[2])}"><span></span></label>`).join(''));
const comp=()=>{const s=st(),r=P.dress(s),c=C.find(x=>x[0]===col),off=s.neck==='strapless';
  $$('input[name=slv]',f).forEach(i=>i.disabled=off);$('input[name=slv]',f).closest('.pick').classList.toggle('off',off);
  const p=$('#rp');p._t=r.to;L.num(p,r.from,v=>`${H.sp(v)}–${H.sp(v>=r.from-.5&&v<=r.from+.5?r.to:v*1.15)} ₾`);
  L.num($('#rm'),r.m,v=>K.t(v.toFixed(1).replace('.',',')+' მ',v.toFixed(1)+' m'));L.num($('#rf'),r.fit);
  $('#rd').textContent=H.d(P.ready(r.days));const t=$('#rs');if(H.date)time(t,r.days);else{t.dataset.s='';t.textContent=K.t(`თქვენი ქსოვილით ${H.sp(r.fabric)} ₾-ით ნაკლები. ფასები სანიმუშოა.`,`${H.sp(r.fabric)} ₾ less with your own fabric. Prices are samples.`)}
  $('#compose').style.setProperty('--wall',c[5]);if(d3)d3.set({...s,col:c[4],bg:c[5]});
  L.num($('.dim span'),{knee:60,midi:82,floor:104}[s.len],v=>Math.round(v)+K.t(' სმ',' cm'));dim()};
const dim=()=>{if(!d3)return;const e=$('.dim'),l=HG.LEN[val(f,'len')],w={straight:.22,aline:.40,fishtail:.44,full:.53}[val(f,'sil')],a=d3.at(1.05,-w),b=d3.at(1.05-l,-w);e.style.transform=`translate(${Math.max(26,a[0]-14).toFixed(1)}px,${a[1].toFixed(1)}px)`;$('i',e).style.transform=`scaleY(${((b[1]-a[1])/100).toFixed(4)})`;$('span',e).style.translate=`0 ${((b[1]-a[1])/2).toFixed(1)}px`};
f.addEventListener('change',e=>{const i=e.target;if(i.name==='col')col=i.value;comp();const l=i.closest('label'),b=l?.parentElement;if(b&&b.scrollWidth>b.clientWidth+2)b.scrollTo({left:l.offsetLeft-(b.clientWidth-l.offsetWidth)/2,behavior:K.reduced?'auto':'smooth'})});
f.addEventListener('submit',e=>{e.preventDefault();const s=st(),r=P.dress(s),c=C.find(x=>x[0]===col),d=H.date,g=(o,k)=>K.t(P[o][k].ka,P[o][k].en.toLowerCase()),n=s.neck==='strapless'?null:s.slv;
  H.setWish({kind:'evening',dated:!!d,text:()=>K.t(`კაბა: ${g('sil',s.sil)}, ${g('len',s.len)}, ${s.neck==='strapless'?'ბრეტელების გარეშე':(s.neck==='v'?'V-ის ფორმის':g('neck',s.neck))+' ყელი'}${n?', '+(n==='none'?'უსახელო':g('slv',n)+' სახელო'):''}, ${g('fab',s.fab)}, ${c[1]}. დაახლოებით ${H.sp(r.from)}–${H.sp(r.to)} ₾${d?', მჭირდება: '+H.d(d):''}`,
   `Dress: ${g('sil',s.sil)}, ${s.len==='knee'?'knee length':s.len==='midi'?'midi':'floor length'}, ${s.neck==='v'?'V-neck':g('neck',s.neck)+(s.neck==='strapless'?'':' neckline')}${n?', '+(n==='none'?'no sleeves':g('slv',n)+' sleeves'):''}, ${g('fab',s.fab)}, ${c[2].toLowerCase()}. About ${H.sp(r.from)} to ${H.sp(r.to)} ₾${d?', needed on '+H.d(d):''}`)},true)});
/* the scene is started only when it comes near, so that the first screen stays light */
const place=(w,h)=>w<761?{x:.5,top:.045,foot:.87}:{x:Math.max(.27,Math.min(.33,(w/2-300)/w)),top:.075,foot:.905};
const start=()=>{const c=C.find(x=>x[0]===col);d3=HG.start(cv,{place,choice:{...st(),col:c[4],bg:c[5]},rot:-.9,frame:dim});if(!d3){$('.dim').hidden=$('.turn').hidden=true;return}
  $('#compose').classList.add('live');d3.turn(-.42);dim();
  let x0=null,r0=0;cv.addEventListener('pointerdown',e=>{x0=e.clientX;r0=d3.rot;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(x0!==null)d3.turn(r0+(e.clientX-x0)*.011)});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{x0=null}));
  cv.addEventListener('keydown',e=>{const k={ArrowLeft:-.4,ArrowRight:.4}[e.key];if(k){e.preventDefault();d3.turn(d3.rot+k)}});
  $$('.turn button').forEach(b=>b.onclick=()=>{const t=+b.dataset.r,n=Math.round((d3.rot-t)/(2*Math.PI));d3.turn(t+n*2*Math.PI);$$('.turn button').forEach(x=>x.setAttribute('aria-pressed',x===b))})};
const load=s=>new Promise(r=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=r;document.body.append(e)});
new IntersectionObserver(async(e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();for(const s of['dress-geo.js','dress-light.js','dress.js'])await load(s);if(window.HG&&HG.start)start()},{rootMargin:'120% 0px'}).observe(cv);
K.onLang(()=>{list();quick();comp()});
}

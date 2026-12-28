/* The booking in the making: guests, nights, arrival, cottage, wishes. Shared by all pages, kept while the visitor walks through the site. */
(function(){
const $=K.$,$$=K.$$,E=window.Eco={};
/* sample prices in lari, for the whole cottage and one night */
E.PACK={
 log:{cap:5,price:320,ka:'მორების კოტეჯი',en:'Log cottage',img:'log'},
 aframe:{cap:5,price:280,ka:'სამკუთხა კოტეჯი',en:'A-frame cottage',img:'aframe'},
 two:{cap:10,price:600,ka:'ორი კოტეჯი გვერდიგვერდ',en:'Two cottages side by side',img:'log'},
 three:{cap:15,price:880,ka:'სამი კოტეჯი',en:'Three cottages',img:'aframe'},
 all:{cap:20,price:1200,ka:'მთელი მინდორი, ოთხივე კოტეჯი',en:'The whole clearing, all four',img:'log'}};
E.HOUSES={log:['log1'],aframe:['a1'],two:['log1','a1'],three:['log1','a1','a2'],all:['log1','a1','a2','log2']};
E.BBQ=40;
const day=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,un=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
E.day=day;E.iso=iso;E.un=un;
const now=L.now();E.today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const friday=()=>{let d=day(E.today,10);while(d.getDay()!==5)d=day(d,1);return d};
const S=E.S={ad:2,ch:2,n:2,from:iso(friday()),pick:'',likes:['walks']};
try{const o=JSON.parse(sessionStorage.getItem('eco')||'{}');for(const k in S)if(k in o)S[k]=o[k];if(un(S.from)<=E.today)S.from=iso(friday())}catch(e){}
const LIM={ad:[1,20],ch:[0,12],n:[1,14]},subs=[];
E.on=f=>{subs.push(f);f()};
E.set=(k,v)=>{S[k]=v;if(k==='ad'||k==='ch'){const over=S.ad+S.ch-20;if(over>0){if(k==='ad')S.ch=Math.max(0,S.ch-over);else S.ad=Math.max(1,S.ad-over)}}
  try{sessionStorage.setItem('eco',JSON.stringify(S))}catch(e){}subs.forEach(f=>f())};
/* the cottage that fits: children sleep without stairs in the log cottage; bigger groups get more cottages */
E.auto=()=>{const p=S.ad+S.ch;return p<=5?(S.ch?'log':'aframe'):p<=10?'two':p<=15?'three':'all'};
E.pack=()=>S.pick&&E.PACK[S.pick].cap>=S.ad+S.ch?S.pick:E.auto();
E.bbq=()=>S.likes.includes('bbq');
E.total=()=>E.PACK[E.pack()].price*S.n+(E.bbq()?E.BBQ:0);
/* words */
const WD={en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],ka:['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ']},
MS={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],ka:['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ']},
ML={en:['January','February','March','April','May','June','July','August','September','October','November','December'],ka:['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი']};
const lg=()=>K.lang==='ka'?'ka':'en';E.WD=WD;E.ML=ML;
E.short=d=>`${d.getDate()} ${MS[lg()][d.getMonth()]}`;E.date=d=>`${WD[lg()][d.getDay()]}, ${E.short(d)}`;
E.money=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g,' ')+' ₾';
E.name=p=>K.t(E.PACK[p].ka,E.PACK[p].en);
E.nights=n=>K.t(`${n} ღამე`,n===1?'1 night':`${n} nights`);
E.guests=()=>{const a=S.ad,c=S.ch;return K.t(`${a} ზრდასრული`+(c?`, ${c} ბავშვი`:''),`${a} adult${a>1?'s':''}`+(c?`, ${c} child${c>1?'ren':''}`:''))};
E.span=()=>`${E.date(un(S.from))} – ${E.date(day(un(S.from),S.n))}`;
E.fit=()=>{const p=E.pack(),n=S.ad+S.ch,c=E.PACK[p].cap;
  if(p==='log')return S.ch?K.t('ერთსართულიანია: ბავშვებს კიბე არ დასჭირდებათ.','On one floor, so no stairs for the children.'):K.t('ერთსართულიანი, მორებით ნაგები, აივნით.','One floor, built of round logs, with a porch.');
  if(p==='aframe')return K.t('საძინებელი სახურავის ქვეშაა, მისაღები ქვემოთ.','The bed is up under the roof, the living room below.');
  if(p==='all')return K.t(`${n} სტუმარს მთელი მინდორი თქვენი იქნება.`,`${n} guests, and the whole clearing is yours.`);
  return K.t(`${n} სტუმრისთვის, ${c} საძილე ადგილი.`,`For ${n} guests, ${c} places to sleep.`)};
E.likeName=k=>({quiet:K.t('სიმშვიდე','quiet'),walks:K.t('სეირნობა','walks'),water:K.t('აბანო და წყაროები','baths and springs'),bbq:K.t('მწვადი','barbecue')})[k];

/* steppers, figures, arrival, everything with data-v is written again after each change */
const setText=(e,t)=>{if(e.textContent!==t)e.textContent=t};
const paint=()=>{const p=E.pack();
  $$('[data-v]').forEach(e=>{const k=e.dataset.v;
    if(k==='total')L.num(e,E.total(),E.money,420);
    else if(k==='price')setText(e,E.money(E.PACK[p].price));
    else if(k==='pack')setText(e,E.name(p));else if(k==='fit')setText(e,E.fit());
    else if(k==='from')setText(e,E.date(un(S.from)));else if(k==='to')setText(e,E.date(day(un(S.from),S.n)));
    else if(k==='span')setText(e,E.span());else if(k==='nights')setText(e,E.nights(S.n));else if(k==='guests')setText(e,E.guests());
    else if(k==='for')setText(e,E.nights(S.n)+', '+({two:K.t('ორივე კოტეჯი','both cottages'),three:K.t('სამივე კოტეჯი','three cottages'),all:K.t('ოთხივე კოტეჯი','all four cottages')}[p]||K.t('მთელი კოტეჯი','the whole cottage')));
    else if(k==='sum')setText(e,`${E.nights(S.n)} × ${E.money(E.PACK[p].price)}`+(E.bbq()?K.t(` + მწვადის ნაკრები ${E.money(E.BBQ)}`,` + barbecue set ${E.money(E.BBQ)}`):''));
    else setText(e,String(S[k]))});
  $$('[data-step]').forEach(b=>{const[k,s]=b.dataset.step.split(':'),v=S[k]+ +s;b.disabled=v<LIM[k][0]||v>LIM[k][1]||(k!=='n'&&+s>0&&S.ad+S.ch>=20)});
  $$('[data-word]').forEach(e=>{const k=e.dataset.word,v=S[k];setText(e,k==='ad'?K.t('ზრდასრული',v===1?'adult':'adults'):k==='ch'?K.t('ბავშვი',v===1?'child':'children'):K.t('ღამე',v===1?'night':'nights'))});
  $$('[data-like]').forEach(i=>i.checked=S.likes.includes(i.dataset.like));
  $$('select[data-pick]').forEach(s=>s.value=p);
  $$('[data-pimg]').forEach(i=>{const f=i.dataset.pimg+E.PACK[p].img+'.webp';if(!i.src.endsWith(f.replace(/^(\.\.\/)+/,'')))i.src=f})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){const[k,s]=b.dataset.step.split(':');E.set(k,K.clamp(S[k]+ +s,...LIM[k]));return}
  const q=e.target.closest('[data-choose]');if(q){const p=q.dataset.choose,c=E.PACK[p].cap;if(S.ad+S.ch>c){S.ad=Math.min(S.ad,c);S.ch=c-S.ad}if(c>5&&S.ad+S.ch<=c-5){S.ad=c-4-S.ch>0?c-4-S.ch:S.ad}E.set('pick',p)}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.like){E.set('likes',t.checked?[...S.likes,t.dataset.like]:S.likes.filter(x=>x!==t.dataset.like))}
  if(t.matches('select[data-pick]')){const c=E.PACK[t.value].cap;if(S.ad+S.ch>c){S.ad=Math.min(S.ad,c);S.ch=Math.min(S.ch,c-S.ad)}E.set('pick',t.value)}});
E.on(paint);K.onLang(()=>paint());
})();

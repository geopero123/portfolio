/* S: one ski trip (dates, guests, room, meals, lift pass, lessons, hire), shared by the four pages and carried between them. Needs kit.js and live.js. */
(function(){
const S=window.S={},$=K.$,$$=K.$$,DAY=864e5,t=K.t;
/* sample prices, except the lift passes: gudauri.com, season 2026/27, read 26 Dec 2026 */
const B=S.beds={r4:{ka:'ოთხსაწოლიანი ოთახი',en:'Four-bed room',c:4,b:70,w:260},w4:{ka:'ქალების ოთხსაწოლიანი ოთახი',en:'Women’s four-bed room',c:4,b:70,w:260},r6:{ka:'ექვსსაწოლიანი ოთახი აივნით',en:'Six-bed room with balcony',c:6,b:60,w:330}};
const P={f:[0,120,215,305,390,470,545,630],c:[0,90,160,230,290,350,410,470]};
const GR=S.GR=110,PR=S.PR=[0,240,340,430,500],HI=40,ME=45;
const pass=(k,d)=>P[k][d]||0;
const priv=S.priv=n=>Math.floor(n/4)*PR[4]+PR[n%4];
S.stay=(k,g)=>{const r=B[k],full=Math.floor(g/r.c),rem=g%r.c,one=rem*r.b>=r.w;return{cost:full*r.w+Math.min(rem*r.b,r.w),rooms:full+(one?1:0),beds:one?0:rem}};
const LV=S.levels={a:['პირველად ვდგები თხილამურზე','First time on skis'],b:['გაჩერება და მოხვევა ვიცი','I can stop and turn'],c:['წითელ ტრასაზე ვსრიალებ','I ski red runs']};
const D0=()=>{const d=L.now();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())},today=D0();
const iso=x=>new Date(x).toISOString().slice(0,10),un=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?Date.parse(s+'T00:00:00Z'):NaN;
/* lifts run from late December to April */
const shut=x=>{const d=new Date(x),m=d.getUTCMonth();return m>3&&m<11||m===11&&d.getUTCDate()<20};
let first=today+7*DAY;while(new Date(first).getUTCDay()!==6)first+=DAY;if(shut(first))first=Date.UTC(new Date(first).getUTCFullYear(),11,26);
const q=new URLSearchParams(location.search);let old={};try{old=JSON.parse(sessionStorage.getItem('snow-house-2')||'{}')}catch(e){}
const get=k=>q.get(k)??old[k],int=(k,d)=>{const v=parseInt(get(k),10);return isNaN(v)?d:v};
const s=S.s={a:un(get('a')),n:int('n',4),g:int('g',2),r:B[get('r')]?get('r'):'r4',s:int('s',3),p:get('p')==='c'?'c':'f',l:['0','g','p'].includes(get('l'))?get('l'):'g',ld:int('ld',2),lv:LV[get('lv')]?get('lv'):'a',h:int('h',1),m:int('m',1)};
if(!(s.a>=today&&s.a<today+500*DAY))s.a=first;
const lim=()=>({n:[1,10],g:[1,8],s:[0,Math.min(7,s.n+1)],ld:[1,Math.max(1,s.s)]});
const fix=()=>{for(const k of['n','g','s','ld']){const[a,b]=lim()[k];s[k]=K.clamp(s[k],a,b)}s.h=s.h?1:0;s.m=s.m?1:0};fix();
S.shut=()=>shut(s.a);const ski=()=>shut(s.a)?0:s.s,les=()=>ski()&&s.l!=='0'?Math.min(s.ld,ski()):0;
S.calc=()=>{const o={stay:S.stay(s.r,s.g).cost*s.n,meal:s.m?ME*s.g*s.n:0,pass:pass(s.p,ski())*s.g,less:les()*(s.l==='g'?GR*s.g:priv(s.g)),hire:s.h?HI*s.g*ski():0};o.all=o.stay+o.meal+o.pass+o.less+o.hire;o.pp=o.all/s.g;return o};
const mny=S.money=n=>{n=Math.round(n);return(n>=1000?String(n).replace(/(\d)(\d{3})$/,t('$1\u00a0$2','$1,$2')):n)+'\u00a0₾'};
const pl=S.pl=(n,ka,a,b)=>t(n+' '+ka,n+' '+(n===1?a:b));
const N=S.N=()=>pl(s.n,'ღამე','night','nights'),G=S.G=()=>pl(s.g,'სტუმარი','guest','guests'),Dd=n=>pl(n,'დღე','day','days');
const M=[['იანვარი','Jan'],['თებერვალი','Feb'],['მარტი','Mar'],['აპრილი','Apr'],['მაისი','May'],['ივნისი','Jun'],['ივლისი','Jul'],['აგვისტო','Aug'],['სექტემბერი','Sep'],['ოქტომბერი','Oct'],['ნოემბერი','Nov'],['დეკემბერი','Dec']],WD=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']];
const wd=x=>t(...WD[new Date(x).getUTCDay()]),mo=x=>t(...M[new Date(x).getUTCMonth()]),dn=x=>new Date(x).getUTCDate();
const dm=x=>dn(x)+' '+t(mo(x).slice(0,3),mo(x)),full=x=>`${wd(x)}, ${dm(x)}`;
S.when=()=>full(s.a)+t(' – ',' to ')+full(s.a+s.n*DAY);
const room=k=>t(B[k||s.r].ka,B[k||s.r].en);
S.bedText=(k,g=s.g)=>{const o=S.stay(k,g),a=[];if(o.rooms)a.push(o.rooms===1?t('მთელი ოთახი','whole room'):t(o.rooms+' მთელი ოთახი',o.rooms+' whole rooms'));if(o.beds)a.push(pl(o.beds,'საწოლი','bed','beds'));return a.join(t(' და ',' and '))};
const lesson=()=>les()?`${s.l==='g'?t('ჯგუფური','Group'):t('ინდივიდუალური','Private')}, ${Dd(les())}`:t('არა','None');
const NAME={stay:()=>t('ღამისთევა','Bed'),meal:()=>t('კვება','Meals'),pass:()=>t('სკიპასი','Lift pass'),less:()=>t('გაკვეთილი','Lessons'),hire:()=>t('ქირაობა','Hire')};
/* day by day: ski days start the morning after you arrive */
const days=()=>{const k=ski(),f=k>s.n?0:1;return{from:f,to:f+k,les:[...Array(les())].map((_,i)=>f+i)}};
const bar=(a,b,n,x,c='')=>`<i class="${c}" style="left:${(a/n*100).toFixed(3)}%;width:${((b-a)/n*100).toFixed(3)}%"><em>${x}</em></i>`;
const tracks=()=>{const n=s.n+1,d=days(),T={};
  T.stay=[...Array(s.n)].map((_,i)=>bar(i+.5,i+1.5,n,s.n<6?t('ღამე','Night'):'')).join('');
  T.meal=s.m?[...Array(s.n)].map((_,i)=>bar(i+.5,i+1.5,n,s.n<5?t('ვახშამი, საუზმე','Dinner, breakfast'):'','ml')).join(''):'';
  T.pass=ski()?bar(d.from,d.to,n,t(ski()+'-დღიანი სკიპასი',ski()+'-day pass')):'';
  T.less=d.les.map(i=>bar(i,i+1,n,innerWidth>760&&s.n<8?t('2 საათი','2 hours'):innerWidth>760||s.n<6?t('2 სთ','2 h'):'')).join('');
  T.hire=s.h&&ski()?bar(d.from,d.to,n,ski()<2?'':innerWidth>760?t('თხილამური, ფეხსაცმელი, ჯოხები','Skis, boots, poles'):t('კომპლექტი','Ski set')):'';return T};
const query=()=>{const o={a:iso(s.a)};for(const k of['n','g','r','s','p','l','ld','lv','h','m'])o[k]=s[k];return o};
const upd=S.upd=()=>{fix();const c=S.calc(),Q=query();try{sessionStorage.setItem('snow-house-2',JSON.stringify(Q))}catch(e){}
  $$('[data-v]').forEach(e=>e.textContent=s[e.dataset.v]);
  $$('[data-st]').forEach(b=>{const k=b.dataset.st,[a,z]=lim()[k],off=(k==='s'||k==='ld')&&shut(s.a)||k==='ld'&&(s.l==='0'||!s.s);b.disabled=off||(+b.dataset.d<0?s[k]<=a:s[k]>=z)});
  const to=s.a+s.n*DAY;$$('[data-date]').forEach(e=>{const o=e.dataset.date==='b';e.value=iso(o?to:s.a);e.min=iso(o?s.a+DAY:today);if(o)e.max=iso(s.a+10*DAY)});
  $$('[data-dt]').forEach(e=>e.textContent=full(e.dataset.dt==='b'?to:s.a));
  $$('[data-sel]').forEach(e=>{e.value=s[e.dataset.sel]});$$('[data-ck]').forEach(e=>e.checked=!!s[e.dataset.ck]);
  $$('[data-pp]').forEach(e=>L.num(e,c.pp,mny));$$('[data-all]').forEach(e=>L.num(e,c.all,mny));
  $$('[data-for]').forEach(e=>e.textContent=`${N()}, ${G()}`);$$('[data-when]').forEach(e=>e.textContent=S.when());
  $$('[data-from]').forEach(e=>{const m=Math.min(...Object.keys(B).filter(k=>k!=='w4').map(k=>S.stay(k,s.g).cost))*s.n;e._f=1;L.num(e,m,x=>t(mny(x)+'-დან','from '+mny(x)))});
  $$('[data-barsum]').forEach(e=>e.textContent=`${mny(c.all)}, ${G()}`);
  /* timetable */
  const tl=$('.tl');if(tl){const T=tracks();tl.style.setProperty('--n',s.n+1);tl.classList.toggle('many',s.n>6);
    $('[data-days]').innerHTML=[...Array(s.n+1)].map((_,i)=>{const x=s.a+i*DAY;return`<li><b>${wd(x)}</b><span>${dn(x)}<u> ${t(mo(x).slice(0,3),mo(x))}</u></span></li>`}).join('');
    for(const k in T){const r=$('.k-'+k,tl);$('.tr',r).innerHTML=T[k];$('.pr',r).textContent=c[k]?mny(c[k]/s.g):'0\u00a0₾';r.classList.toggle('off',!c[k])}
    tl.classList.toggle('shut',shut(s.a));
    $$('[data-split]').forEach(e=>e.innerHTML=Object.keys(T).filter(k=>c[k]).map(k=>`<i class="k-${k}${c[k]/c.all<.065?' s1 s2':c[k]/c.all<.1?' s2':''}" style="flex:${(c[k]/c.all*100).toFixed(2)} 1 0"><b>${NAME[k]()}</b><span class="num">${mny(c[k]/s.g).replace(/.₾/,'<u>\u00a0₾</u>')}</span></i>`).join(''))}
  $$('[data-warn]').forEach(e=>e.hidden=!shut(s.a));
  /* rooms: your beds are filled in */
  $$('[data-beds]').forEach(e=>{const k=e.dataset.beds,o=S.stay(k,s.g),r=B[k],on=o.rooms?r.c:o.beds;if(e.children.length!==r.c)e.innerHTML='<i></i>'.repeat(r.c);[...e.children].forEach((x,i)=>x.classList.toggle('on',i<on))});
  $$('[data-bedt]').forEach(e=>{const k=e.dataset.bedt,o=S.stay(k,s.g),l=B[k].c-o.beds;e.textContent=o.beds?t(`თქვენთვის ${S.bedText(k)}, ${l} სხვა სტუმრებისთვის`,`${S.bedText(k)} for you, ${l} for other guests`):t('ოთახი მხოლოდ თქვენია','The room is yours alone')});
  $$('[data-stay]').forEach(e=>L.num(e,S.stay(e.dataset.stay,s.g).cost*s.n,mny));
  $$('[data-card]').forEach(e=>{const y=e.dataset.card===s.r;e.classList.toggle('sel',y);const b=$('[data-pick]',e);if(b)b.textContent=y?t('არჩეულია, გაგრძელება','Chosen, continue'):t('ამ ოთახის არჩევა','Choose this room')});
  $$('[data-lv]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.lv===s.lv));
  $$('[data-sum]').forEach(e=>e.innerHTML=[[t('თარიღები','Dates'),S.when()],[t('ოთახი','Room'),`${room()}, ${S.bedText(s.r)}`],[t('კვება','Meals'),s.m?t('საუზმე და ვახშამი','Breakfast and dinner'):t('არა','None')],...(shut(s.a)?[]:[[t('სკიპასი','Lift pass'),ski()?Dd(ski()):t('არა','None')],[t('გაკვეთილი','Lessons'),lesson()],[t('ქირაობა','Hire'),s.h&&ski()?pl(s.g,'კომპლექტი','set','sets'):t('არა','None')]])].map(r=>`<div><dt>${r[0]}</dt><dd>${K.esc(r[1])}</dd></div>`).join(''));
  const u='?'+new URLSearchParams(Q);$$('a[data-go]').forEach(e=>{const[p,h]=e.getAttribute('href').split('#');e.setAttribute('href',p.split('?')[0]+u+(h?'#'+h:''))});
  S.more&&S.more(c)};
S.set=(k,v)=>{s[k]=v;upd()};
S.start=()=>{
  document.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b)S.set(b.dataset.st,s[b.dataset.st]+ +b.dataset.d);
    const y=e.target.closest('[data-lv]');if(y)S.set('lv',y.dataset.lv);const p=e.target.closest('[data-pick]');if(p)S.set('r',p.dataset.pick);
    const w=e.target.closest('[data-les]');if(w){s.l=w.dataset.les;if(!s.s)s.s=1;upd()}
    const d=e.target.closest('.din');if(d){const i=$('input',d);try{i.showPicker()}catch(_){i.focus()}}});
  document.addEventListener('change',e=>{const x=e.target;if(x.matches('[data-date]')){const v=un(x.value);if(x.dataset.date==='b'){if(v>s.a)s.n=Math.round((v-s.a)/DAY)}else if(v>=today&&v<today+500*DAY)s.a=v;upd()}
    else if(x.matches('[data-sel]'))S.set(x.dataset.sel,x.value);else if(x.matches('[data-ck]'))S.set(x.dataset.ck,x.checked?1:0)});
  const O={r:()=>Object.keys(B).map(x=>[x,t(B[x].ka.replace(' ოთახი',''),B[x].en)]),l:()=>[['g',t('ჯგუფური','Group')],['p',t('ინდივიდუალური','Private')],['0',t('გაკვეთილის გარეშე','No lessons')]],p:()=>[['f',t('უცხოელის ფასი','Visitor price')],['c',t('ადგილობრივის ფასი','Georgian resident price')]],lv:()=>Object.keys(LV).map(x=>[x,t(...LV[x])])};
  K.onLang(()=>{$$('[data-sel]').forEach(e=>e.innerHTML=O[e.dataset.sel]().map(([v,x])=>`<option value="${v}">${x}</option>`).join(''));upd();document.title=t(document.documentElement.dataset.tka,document.documentElement.dataset.ten)});
  const m=$('#menu'),mb=$('#mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
  m.addEventListener('click',e=>{if(e.target.closest('[data-close]'))m.close()});matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&m.open)m.close()});
  const f=$('#f');f.addEventListener('submit',e=>{e.preventDefault();const v=n=>(f.elements[n]?.value||'').trim(),c=S.calc(),li=[t('საწოლი: ','Beds: ')+`${room()}, ${S.bedText(s.r)}, ${mny(c.stay)}`];
    if(s.m)li.push(t('საუზმე და ვახშამი: ','Breakfast and dinner: ')+mny(c.meal));if(ski())li.push(t('სკიპასი: ','Lift pass: ')+`${Dd(ski())}, ${mny(c.pass)}`);if(les())li.push(t('გაკვეთილი: ','Lessons: ')+`${lesson()}, ${t(...LV[s.lv])}, ${mny(c.less)}`);if(c.hire)li.push(t('ქირაობა: ','Ski hire: ')+`${pl(s.g,'კომპლექტი','set','sets')}, ${mny(c.hire)}`);
    K.message({to:'Snow House',text:[t('გამარჯობა! მაინტერესებს თავისუფალი ადგილები: ','Hello! Do you have free beds: ')+S.when()+`, ${G()}?`,...li.map(x=>'• '+x),t('სულ დაახლოებით ','About ')+mny(c.all)+t(', ერთ ადამიანზე ',' in total, ')+mny(c.pp)+t('.',' per person.'),v('nt')?t('შენიშვნა: ','Note: ')+v('nt'):'',t('სახელი: ','Name: ')+v('nm'),t('ტელეფონი: ','Phone: ')+v('ph')].filter(Boolean).join('\n')})});
  /* the phone bar steps aside while the form is on screen */
  const b=$('.bar');new IntersectionObserver(e=>b.classList.toggle('away',e[0].isIntersecting),{rootMargin:'0px 0px -40% 0px'}).observe(f);
  };
})();

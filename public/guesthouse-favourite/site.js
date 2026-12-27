/* Guesthouse Favourite: one stay (dates, guests, room, places) shared by every part of the site. Needs kit.js, live.js, map.js. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,gel=n=>Math.round(n).toLocaleString('en-US').replace(',',' ')+'\u00a0₾';
/* sample prices, one place for the whole site: [for one, for two] a night */
const ROOMS={terrace:[110,130,'Double with terrace','ორადგილიანი ტერასით'],double:[80,100,'Double room','ორადგილიანი ნომერი'],twin:[80,100,'Twin room','ნომერი ორი საწოლით']},BR=15;
/* half: fits a morning or an afternoon on foot; the others are day trips by car */
const SEE={wall:{half:1,en:'Town wall and museum',ka:'გალავანი და მუზეუმი'},bodbe:{half:1,en:'Bodbe Monastery',ka:'ბოდბის მონასტერი'},cellar:{half:1,en:'Wine cellar',ka:'ღვინის მარანი'},tsinandali:{en:'Tsinandali',ka:'წინანდალი'},telavi:{en:'Telavi',ka:'თელავი'},gremi:{en:'Gremi',ka:'გრემი'}};
const ME='January February March April May June July August September October November December'.split(' '),MK='იანვარი თებერვალი მარტი აპრილი მაისი ივნისი ივლისი აგვისტო სექტემბერი ოქტომბერი ნოემბერი დეკემბერი'.split(' ');
const DE='Sun Mon Tue Wed Thu Fri Sat'.split(' '),DK='კვი ორშ სამ ოთხ ხუთ პარ შაბ'.split(' '),MKS='იან თებ მარ აპრ მაისი ივნ ივლ აგვ სექ ოქტ ნოე დეკ'.split(' ');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,today=()=>iso(L.now());
const at=(x,n=0)=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d+n)};
const first=()=>{const d=L.now();d.setDate(d.getDate()+14);while(d.getDay()!==5)d.setDate(d.getDate()+1);return iso(d)};
const s={d:first(),n:2,g:2,r:'terrace',b:false,t:['bodbe','tsinandali','telavi'],u:0,p:false},ORD=Object.keys(SEE);
try{const o=JSON.parse(localStorage.getItem('favourite-stay2')||'{}');if(ROOMS[o.r])s.r=o.r;if(o.n>0&&o.n<15)s.n=o.n;if(o.g>0&&o.g<7)s.g=o.g;s.b=!!o.b;s.u=+o.u||0;s.p=!!o.p;if(Array.isArray(o.t))s.t=o.t.filter(k=>SEE[k]);if(/^\d{4}-\d\d-\d\d$/.test(o.d)&&o.d>=today())s.d=o.d}catch(e){}
const save=()=>{try{localStorage.setItem('favourite-stay2',JSON.stringify(s))}catch(e){}};
const nm=k=>t(SEE[k].ka,SEE[k].en),rn=k=>t(ROOMS[k][3],ROOMS[k][2]),nights=n=>t(n+' ღამე',n+(n===1?' night':' nights')),guests=n=>t(n+' სტუმარი',n+(n===1?' guest':' guests'));
const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+t(' და ',' and ')+a[a.length-1];
const sh=d=>t(`${DK[d.getDay()]}, ${d.getDate()} ${MKS[d.getMonth()]}`,`${DE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`);
const units=()=>Math.ceil(s.g/2),night=k=>{const u=units(),o=s.g%2;return(u-o)*ROOMS[k][1]+o*ROOMS[k][0]},cost=k=>night(k)*s.n+(s.b?BR*s.g*s.n:0);
const mins=m=>{const h=m/60|0,q=m%60;return t([h&&h+' სთ',q&&q+' წთ'].filter(Boolean).join(' '),[h&&h+' h',q&&q+' min'].filter(Boolean).join(' '))};
/* car places: up to two in one day, three make two days */
const trips=x=>{const c=['tsinandali','telavi','gremi'].filter(k=>x.includes(k));return c.length>2?[['tsinandali','telavi'],['gremi']]:c.length?[c]:[]};
/* fewest nights: whole days for the car, half days also fit the afternoon of arrival and the morning of departure */
const need=x=>{const h=x.filter(k=>SEE[k].half).length;return Math.max(1,1+trips(x).length+Math.ceil(Math.max(0,h-2)/2))};
const lay=()=>{const D=[];for(let i=0;i<=s.n;i++)D.push({i,am:null,pm:null,car:null});const left=[];
 trips(s.t).forEach((c,j)=>{j+1<s.n?D[j+1].car=c:left.push(...c)});
 const free=[];D.forEach(d=>{if(d.car)return;if(d.i>0)free.push([d,'am']);if(d.i<s.n)free.push([d,'pm'])});
 let best=null;const half=ORD.filter(k=>SEE[k].half&&s.t.includes(k)),go=(j,used,c)=>{if(best&&c>=best.c)return;if(j===half.length){best={c,used:[...used]};return}
  free.forEach(([d,p],n)=>{if(used.includes(n))return;go(j+1,[...used,n],c+n*.1+(d.i===s.n?1:0)+(half[j]==='cellar'&&p==='am'?10:0)+(half[j]==='wall'&&at(s.d,d.i).getDay()===1?5:0))});if(free.length<half.length)go(j+1,[...used,-1],c+50)};go(0,[],0);
 best&&best.used.forEach((n,j)=>n<0?left.push(half[j]):free[n][0][free[n][1]]=half[j]);return{D,left}};
const row=d=>{const w=[];let sub='';
 if(d.car){const r=MAPR[d.car.join('-')],m=r[1].reduce((a,b)=>a+b);return[and(d.car.map(nm)),t(`მანქანით სულ ${mins(m)}, ${r[2]}\u00a0კმ`,`${mins(m)} by car in all, ${r[2]}\u00a0km`)]}
 if(d.i===0)return[d.pm?nm(d.pm):t('ჩამოსვლა','Arrival'),d.pm?t('ნომერი 14:00-დან, მერე ფეხით','Room from 14:00, then on foot'):t('ნომერი 14:00 საათიდან','Room from 14:00')];
 if(d.i===s.n)return[d.am?nm(d.am):t('გამგზავრება','Departure'),d.am?t('დილით ფეხით, გასვლა 12:00-მდე','On foot in the morning, check-out by 12:00'):t('გასვლა 12:00 საათამდე','Check-out by 12:00')];
 if(d.am)w.push(nm(d.am));if(d.pm)w.push(nm(d.pm));
 return w.length?[w.join(', '),d.am&&d.pm?t('დილით და ნაშუადღევს, ფეხით','Morning and afternoon, on foot'):d.am?t('დილით, ფეხით','In the morning, on foot'):t('ნაშუადღევს, ფეხით','In the afternoon, on foot')]:[t('თავისუფალი დღე','A free day'),t('ტერასა, ქალაქი, დასვენება','The terrace, the town, a slow morning')]};
let last='';
const plan=()=>{const el=$('#days');if(!el)return;const{D,left}=lay(),m=need(s.t);
 el.innerHTML=D.map(d=>{const[a,b]=row(d);return`<li${d.car?' class="car"':''}><b>${sh(at(s.d,d.i))}</b><div><strong>${a}</strong><span>${b}</span></div></li>`}).join('');
 $('#why').textContent=left.length?t(`${and(left.map(nm))} ვერ ეტევა. დაამატეთ ღამე.`,`${and(left.map(nm))} ${left.length>1?'do':'does'} not fit. Add a night.`):!s.t.length?t('მონიშნეთ ადგილები რუკაზე.','Tick the places on the map.'):s.n===m?t('ამდენი ღამე საკმარისია.','That is enough for all of it.'):t('ყველაფერი ეტევა, თავისუფალი დროც რჩება.','All of it fits, with free time.');
 $('#why').classList.toggle('no',left.length>0);
 const T=trips(s.t);$$('.rt').forEach((p,i)=>{const k=T[i]&&T[i].join('-');p.classList.toggle('on',!!k);if(k&&p.dataset.k!==k){p.setAttribute('d',MAPR[k][0]);p.dataset.k=k;const len=p.getTotalLength();if(!K.reduced&&last)p.animate([{strokeDasharray:len,strokeDashoffset:len},{strokeDasharray:len,strokeDashoffset:0}],{duration:1100,easing:'ease-in-out'})}if(!k)p.dataset.k=''});
 $$('[data-pt]').forEach(e=>e.classList.toggle('on',s.t.includes(e.dataset.pt)));last=s.t.join()};
const draw=()=>{
 $$('[data-dt]').forEach(e=>e.textContent=sh(at(s.d,e.dataset.dt==='b'?s.n:0)));
 $$('[data-date]').forEach(e=>{const b=e.dataset.date==='b';e.min=b?iso(at(s.d,1)):today();e.max=b?iso(at(s.d,14)):'';e.value=b?iso(at(s.d,s.n)):s.d});
 $$('[data-v]').forEach(e=>e.textContent=s[e.dataset.v]);$$('[data-st]').forEach(e=>{const k=e.dataset.st,v=s[k]+ +e.dataset.d;e.disabled=k==='g'?v<1||v>6:v<need(s.t)||v>14});
 $$('[data-sel=r]').forEach(e=>{e.innerHTML=Object.keys(ROOMS).map(k=>`<option value="${k}">${(units()>1?units()+' × ':'')+rn(k)}</option>`).join('');e.value=s.r});
 $$('[data-br]').forEach(e=>e.checked=s.b);$$('[data-see]').forEach(e=>e.checked=s.t.includes(e.dataset.see));
 $$('[data-nights]').forEach(e=>e.textContent=nights(s.n)+', '+guests(s.g));$$('[data-nn]').forEach(e=>e.textContent=nights(s.n));$$('[data-gu]').forEach(e=>e.textContent=guests(s.g));
 $$('[data-from]').forEach(e=>{const v=Math.min(...Object.keys(ROOMS).map(cost));e.textContent=t(gel(v)+'-დან','from '+gel(v))});
 $$('[data-total]').forEach(e=>L.num(e,cost(s.r),gel));$$('[data-for]').forEach(e=>e.textContent=(units()>1?units()+' × ':'')+rn(s.r));
 $$('[data-cost]').forEach(e=>{const k=e.dataset.cost;e.textContent=t(`${nights(s.n)}, ${guests(s.g)}: ${gel(cost(k))}`,`${gel(cost(k))} for ${nights(s.n)}, ${guests(s.g)}`)});
 $$('[data-pl]').forEach(e=>{e.hidden=!(s.p&&s.t.length);e.textContent=t('გსურთ ნახოთ: ','You want to see: ')+and(s.t.map(nm))});
 plan();save()};
const go=e=>{const b=e.target.closest('[data-pick]');if(b)s.r=b.dataset.pick;if(e.target.closest('[data-planned]'))s.p=true;
 const st=e.target.closest('[data-st]');if(st){const k=st.dataset.st;s[k]+=+st.dataset.d;if(k==='n'){s.u=s.n;s.p=true}}
 if(b||st||e.target.closest('[data-planned]'))draw()};
const fit=()=>{if(!s.p)while(s.t.length&&need(s.t)>s.n)s.t.pop()};
const change=e=>{const x=e.target,v=x.value;
 if(x.dataset.date==='a'){if(v&&v>=today())s.d=v}else if(x.dataset.date==='b'){const n=Math.round((at(v||s.d)-at(s.d))/864e5);if(n>0&&n<15){s.n=s.u=n;fit()}}
 else if(x.dataset.sel)s.r=v;else if('br'in x.dataset)s.b=x.checked;else if(x.dataset.see){s.t=ORD.filter(k=>k===x.dataset.see?x.checked:s.t.includes(k));s.p=true;s.n=Math.max(need(s.t),s.u)}else return;draw()};
const send=e=>{e.preventDefault();const v=i=>($(i)?.value||'').trim(),pl=s.p&&s.t.length?and(s.t.map(nm)):'',rm=(units()>1?units()+' × ':'')+rn(s.r);
 K.message({to:t('სასტუმრო ფავორიტი','Guesthouse Favourite'),text:t(
 `გამარჯობა! მინდა ნომრის დაჯავშნა.\nჩამოსვლა: ${sh(at(s.d))}\nგამგზავრება: ${sh(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${rm}${s.b?', საუზმით':''}\nსაიტზე ნაჩვენები ფასი: ${gel(cost(s.r))}${pl?'\nგვინდა ვნახოთ: '+pl:''}${v('#nt')?'\n'+v('#nt'):''}\n${v('#nm')}, ${v('#ph')}`,
 `Hello! I would like to book a room.\nArrival: ${sh(at(s.d))}\nDeparture: ${sh(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${rm}${s.b?', with breakfast':''}\nPrice shown on the site: ${gel(cost(s.r))}${pl?'\nWe would like to see: '+pl:''}${v('#nt')?'\n'+v('#nt'):''}\n${v('#nm')}, ${v('#ph')}`)})};
const start=()=>{document.addEventListener('click',go);document.addEventListener('change',change);$('#f')?.addEventListener('submit',send);
 $$('[data-date]').forEach(e=>e.addEventListener('click',()=>{try{e.showPicker()}catch(x){}}));
 const m=$('#menu'),b=$('#mb');b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});m.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 const h=document.documentElement;K.onLang(l=>{document.title=l==='ka'?h.dataset.tka:h.dataset.ten;draw()})};
return{start,s,need,lay}})();

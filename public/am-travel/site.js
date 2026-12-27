/* AM Travel concept: places, roads, sample prices, the relief map, the ten-day strip and the trip planner. One set of sums feeds every price on the site. */
const AM=window.AM={};
{
const $=K.$,$$=K.$$,t=K.t;
/* map positions (longitude and latitude projected to 1000 x 511) */
const XY={t:[714,381],m:[702,352],an:[700,289],g:[667,226],k:[691,191],s:[878,397],go:[613,324],kh:[538,323],b:[506,353],ze:[457,299],q:[406,268],sa:[352,289],ur:[271,325],u:[251,392],zu:[284,220],e:[410,114]};
/* name, what to do on arrival day there, what to do on a free day (first, second) ; label side on the map */
const P=AM.P={
t:{ka:'თბილისი',en:'Tbilisi',see:['ძველი ქალაქი, მცხეთა','Old Town, Mtskheta'],side:'b',free:[['მცხეთა და ჯვრის მონასტერი, საღამოს ისევ თბილისში','Mtskheta and Jvari Monastery, back in Tbilisi by evening'],['ძველი თბილისი, აბანოთუბანი და საბაგირო','The Old Town, the bath district and the cable car']]},
g:{ka:'გუდაური',en:'Gudauri',see:['საბაგიროები და ფერდობები','Lifts and slopes'],side:'l',free:[['მთელი დღე საბაგიროებსა და ფერდობებზე','A full day on the lifts and slopes'],['ხედი უღელტეხილის თავიდან და თავისუფალი დრო','The viewpoint above the pass, then free time']]},
k:{ka:'სტეფანწმინდა',en:'Stepantsminda',see:['გერგეტის სამება','Gergeti Trinity Church'],side:'r',free:[['გერგეტის სამება და დარიალის ხეობა','Gergeti Trinity Church and the Dariali Gorge'],['გველეთის ჩანჩქერები','The Gveleti waterfalls']]},
s:{ka:'სიღნაღი',en:'Sighnaghi',see:['ბოდბის მონასტერი, ალავერდი','Bodbe Monastery, Alaverdi'],side:'t',free:[['თელავი და ალავერდი','Telavi and Alaverdi Cathedral'],['ქალაქის გალავანი და ბოდბის მონასტერი','The town walls and Bodbe Monastery']]},
b:{ka:'ბორჯომი',en:'Borjomi',see:['ცენტრალური პარკი, თბილი აუზები','Central park, warm pools'],side:'b',free:[['ცენტრალური პარკი, საბაგირო და თბილი აუზები','The central park, the cable car and the warm pools'],['რაბათის ციხე ახალციხეში','Rabati Castle in Akhaltsikhe']]},
q:{ka:'ქუთაისი',en:'Kutaisi',see:['ბაგრატის ტაძარი, პრომეთეს მღვიმე','Bagrati, Prometheus Cave'],side:'t',free:[['პრომეთეს მღვიმე და გელათი','Prometheus Cave and Gelati Monastery'],['მარტვილის კანიონი','Martvili Canyon']]},
u:{ka:'ბათუმი',en:'Batumi',see:['ბულვარი, ბოტანიკური ბაღი','Boulevard, Botanical Garden'],side:'l',free:[['ბულვარი, ნავსადგური და ბოტანიკური ბაღი','The boulevard, the harbour and the Botanical Garden'],['მახუნცეთის ჩანჩქერი და მთიანი აჭარა','Makhuntseti waterfall and the hills of Adjara']]},
e:{ka:'მესტია',en:'Mestia',see:['სვანური კოშკები, უშგული','Svan towers, Ushguli'],side:'r',free:[['უშგული და მისი კოშკები','Ushguli and its towers'],['ჩალაადის მყინვარი, ფეხით','A walk to the Chalaadi Glacier']]}};
const nm=AM.name=i=>t(P[i].ka,P[i].en);
/* roads: km, minutes, points to draw, a stop on the way */
const R=[['t','m',25,30,[],['ჯვრის მონასტერი','Jvari Monastery']],['m','g',97,100,['an'],['ანანურის ციხე','Ananuri Fortress']],['g','k',35,50,[],['ხედი უღელტეხილზე','the viewpoint on the pass']],['t','s',110,110,[],['ბოდბის მონასტერი','Bodbe Monastery']],['m','b',135,110,['go','kh'],['უფლისციხე','Uplistsikhe']],['m','q',205,170,['go','kh','ze'],['უფლისციხე','Uplistsikhe']],['b','q',130,125,['kh','ze'],['ბაგრატის ტაძარი','Bagrati Cathedral']],['q','u',150,140,['sa','ur'],['ზღვისპირა ურეკი','the beach at Ureki']],['q','e',230,270,['sa','zu'],['ენგურის კაშხალი','the Enguri Dam']],['u','e',270,300,['ur','zu'],['ენგურის კაშხალი','the Enguri Dam']]];
const memo={};
/* shortest road between two places: {km,min,pts,stops} */
const road=AM.road=(a,z)=>{if(a===z)return{km:0,min:0,pts:[a],stops:[]};const key=a+z;if(memo[key])return memo[key];
 const D={[a]:{km:0,min:0,pts:[a],stops:[]}},done={};for(;;){const i=Object.keys(D).filter(x=>!done[x]).sort((x,y)=>D[x].min-D[y].min)[0];if(!i||i===z)break;done[i]=1;
  for(const e of R){const o=e[0]===i?e[1]:e[1]===i?e[0]:null;if(!o||done[o])continue;const m=D[i].min+e[3];if(!D[o]||m<D[o].min){const v=e[0]===i?e[4]:[...e[4]].reverse();D[o]={km:D[i].km+e[2],min:m,pts:[...D[i].pts,...v,o],stops:[...D[i].stops,e[5]]}}}}
 return memo[key]=D[z]};
AM.dur=m=>{m=Math.round(m/10)*10;const h=m/60|0,n=m%60;return t([h&&h+' სთ',n&&n+' წთ'],[h&&h+' h',n&&n+' min']).filter(Boolean).join(' ')};
/* sample prices in lari */
const C=AM.C={s:{ka:'სედანი',en:'Sedan',seats:3,day:230,own:120},x:{ka:'ჯიპი',en:'SUV',seats:4,day:290,own:190},m:{ka:'მიკროავტობუსი',en:'Minibus',seats:12,day:450,own:0}};
const G=AM.G={0:{ka:'მძღოლი',en:'Driver',day:0},1:{ka:'მძღოლი-გიდი',en:'Driver-guide',day:90},2:{ka:'მძღოლი და გიდი',en:'Driver and guide',day:240}};
const H=AM.H={1:{ka:'საოჯახო სასტუმრო',en:'Guesthouse',n:140},2:{ka:'სამვარსკვლავიანი',en:'3-star hotel',n:220},3:{ka:'ოთხვარსკვლავიანი',en:'4-star hotel',n:340},4:{ka:'ხუთვარსკვლავიანი',en:'5-star hotel',n:620}};
/* cities with an airport for the flight home */
AM.AIR=['t','q','u'];
AM.k=x=>AM.m(x).replace(' ₾',t(' კმ',' km'));
AM.lab=o=>t(o.ka,o.en);
AM.fit=n=>n<=3?'s':n<=4?'x':'m';
AM.m=x=>Math.round(x).toLocaleString('en-US').replace(',',t('\u00a0',','))+' ₾';
/* one route for every length; a = arrival, n = where each night is, z = departure. 1, 3, 5, 7 and 10 days are the tours on the cards */
AM.T={1:{n:[]},2:{n:['k']},3:{n:['g','g']},4:{n:['t','k','b']},5:{n:['t','k','t','s']},6:{n:['t','k','b','q','u'],z:'u'},7:{n:['t','k','b','q','u','u'],z:'u'},8:{n:['t','k','b','q','e','e','u'],z:'u'},9:{n:['t','k','b','q','e','e','u','u'],z:'u'},10:{n:['t','k','k','b','q','e','e','u','u'],z:'u'}};
AM.NM={1:['ყაზბეგი ერთ დღეში','Kazbegi in a day'],2:['ღამე ყაზბეგში','A night in Kazbegi'],3:['თოვლი გუდაურში','Snow in Gudauri'],4:['ყაზბეგი და ბორჯომი','Kazbegi and Borjomi'],5:['მთა და კახეთი','Mountains and Kakheti'],6:['მთიდან ზღვამდე','Mountains to the sea'],7:['თბილისიდან ზღვამდე','Tbilisi to the sea'],8:['სვანეთი და ბათუმი','Svaneti and Batumi'],9:['სვანეთი და ზღვა','Svaneti and the sea'],10:['ყაზბეგი, სვანეთი და ზღვა','Kazbegi, Svaneti and the sea']};
/* the car for a route: up to four people go to Svaneti in an SUV */
AM.car=s=>s.p<=4&&s.n.includes('e')?'x':AM.fit(s.p);
AM.tour=(d,o={})=>{const p=o.p||2;return{a:'t',z:'t',d:'',p,c:AM.car({p,n:AM.T[d].n}),g:'1',h:'2',...AM.T[d],...o,n:[...AM.T[d].n]}};
/* three days: snow in Gudauri from December to April, Tbilisi and Kazbegi in the other months */
const mon=d=>+(d||AM.iso(L.now())).slice(5,7);
AM.snow=d=>[12,1,2,3,4].includes(mon(d));
const winter=s=>s.d&&(AM.snow(s.d)||mon(s.d)===11);
/* a line for the season: the road to Ushguli in winter, Gudauri without snow */
AM.season=s=>s.n.includes('e')&&winter(s)?t('ზამთარში უშგულის გზა თოვლის გამო ხშირად იკეტება. ასეთ დროს მესტიაში რჩებით და საბაგიროთი ჰაწვალზე ადიხართ.','In winter snow often closes the road to Ushguli. Then you stay in Mestia and take the cable car up to Hatsvali.'):s.d&&s.n.includes('g')&&!AM.snow(s.d)?t('გუდაურში სათხილამურო სეზონი, როგორც წესი, დეკემბრიდან აპრილამდეა. დანარჩენ თვეებში აქ სასეირნოდ და ხედებისთვის ჩადიან.','The ski season in Gudauri usually runs from December to April. In other months people come for walks and views.'):'';
const WIN={g:[['გასეირნება მთაში და ხედი უღელტეხილის თავიდან','A walk in the hills and the viewpoint above the pass'],['თავისუფალი დღე მთაში','A free day in the mountains']],e:[['უშგული, ხოლო თუ გზა დაკეტილია, ჰაწვალი საბაგიროთი','Ushguli if the road is open, if not, Hatsvali by cable car'],['სვანეთის მუზეუმი და მესტიის კოშკები','The Svaneti museum and the towers of Mestia']]};
const free=(s,i,k)=>(i==='g'&&s.d&&!AM.snow(s.d)||i==='e'&&winter(s)?WIN[i]:P[i].free)[k];
/* the winter season after a date */
AM.nextSnow=d=>`${(d||AM.iso(L.now())).slice(0,4)}-12-15`;
AM.plan=(d,o={})=>{const s=AM.tour(d,o);if(d===3&&!AM.snow(s.d))s.n=['t','k'];return s};
AM.title=(n,s)=>n===3&&s.n[0]!=='g'?t('თბილისი და ყაზბეგი','Tbilisi and Kazbegi'):t(...AM.NM[n]);
AM.sum=s=>{const days=s.n.length+1,rooms=Math.ceil(s.p/2),car=C[s.c].day*days,guide=G[s.g].day*days,hotel=H[s.h].n*rooms*s.n.length,all=car+guide+hotel;return{days,rooms,car,guide,hotel,all,each:all/s.p}};
/* days as text: {d, from, to, km, min, title, text} */
AM.days=s=>{if(!s.n.length){const r=road('t','k');return[{i:0,from:'t',to:'t',km:r.km*2,min:r.min*2,title:t('თბილისი, სტეფანწმინდა, თბილისი','Tbilisi, Stepantsminda, Tbilisi'),text:t('ანანური, გუდაური და გერგეტის სამება','Ananuri, Gudauri and Gergeti Trinity Church')}]}
 const seen={},past=new Set();let at=s.a;return[...s.n,s.z].map((to,i)=>{const last=i===s.n.length,r=road(at,to),from=at;at=to;const x={i,from,to,km:r.km,min:r.min,last};
  if(i===0){x.title=from===to?nm(to):nm(from)+t(' და ',' to ')+nm(to);x.text=from===to?t('გხვდებით აეროპორტში და მიგიყვანთ სასტუმროში','We meet you at the airport and take you to the hotel'):t('გხვდებით აეროპორტში. გზად: ','We meet you at the airport. On the way: ')+t(...r.stops.at(-1))}
  else if(last){x.title=from===to?nm(to):nm(from)+t(', ',' to ')+nm(to);x.text=t('სასტუმროდან აეროპორტში მიგიყვანთ','From the hotel to the airport')}
  else if(from===to){const k=seen[to]=(seen[to]??-1)+1;x.title=nm(to);x.text=t(...free(s,to,Math.min(k,1)))}
  else{x.title=nm(from)+t(', ',' to ')+nm(to);const all=[...new Set(r.stops)],fresh=all.filter(a=>!past.has(a)),st=(fresh.length?fresh:all).slice(0,2);st.forEach(a=>past.add(a));x.text=(from==='k'&&!('k' in seen)?t('დილით გერგეტის სამება. ','Gergeti Trinity Church in the morning. '):'')+t('გზად: ','On the way: ')+st.map(a=>t(...a)).join(t(' და ',' and '));if(r.min>300)x.text=t('დღის უმეტეს ნაწილს გზაში გაატარებთ','Most of the day is on the road')}
  return x})};
/* route on the relief map of Georgia; text keeps its size however wide the map is */
const curve=p=>p.slice(0,-1).reduce((d,b,i)=>{const a=p[i-1]||b,c=p[i+1],e=p[i+2]||c,k=.16;
 return d+`C${(b[0]+(c[0]-a[0])*k).toFixed(1)} ${(b[1]+(c[1]-a[1])*k).toFixed(1)} ${(c[0]-(e[0]-b[0])*k).toFixed(1)} ${(c[1]-(e[1]-b[1])*k).toFixed(1)} ${c[0]} ${c[1]}`},'M'+p[0].join(' '));
AM.map=(el,s,all)=>{const u=1120/Math.max(el.clientWidth||700,el.clientHeight*1120/620),f=(u>2.1?14:15)*u,leg=[],on=[s.a],old=el._legs||[];el._s=s;
 let at=s.a;for(const to of s.n.length?[...s.n,s.z]:['k',s.z]){const k=[at,to].sort().join('');if(to!==at&&!leg.some(l=>l.k===k))leg.push({k,p:road(at,to).pts.map(i=>XY[i])});if(!on.includes(to))on.push(to);at=to}
 el._legs=leg.map(l=>l.k);
 const is=i=>on.includes(i),nights=i=>s.n.filter(x=>x===i).length,rad=i=>(!is(i)?4:nights(i)?12:7)*u;
 const label=i=>{const[x,y]=XY[i],r=rad(i),g=6*u,q={b:[x,y+r+f*1.05,'middle'],t:[x,y-r-f*.5,'middle'],l:[x-r-g,y+f*.33,'end'],r:[x+r+g,y+f*.33,'start']}[i==='k'&&u>2.1?'t':P[i].side];
  return`<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" text-anchor="${q[2]}" font-size="${f.toFixed(1)}"${is(i)?' class="o"':''}>${nm(i)}</text>`};
 const ids=Object.keys(P).filter(i=>all&&u<2.1||is(i)),line=c=>leg.map(l=>`<path class="${c}${old.includes(l.k)?'':' new'}" pathLength="1" d="${curve(l.p)}" stroke-width="${((c==='rc'?7:3.5)*u).toFixed(1)}"/>`).join('');
 el.innerHTML=`<img src="${AM.root}img/map.webp" alt="" width="1680" height="930"><svg viewBox="-60 -40 1120 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${t('საქართველოს რუკა, მარშრუტი: ','Map of Georgia, route: ')+on.map(nm).join(', ')}">${line('rc')}${line('rt')}`+
 ids.map(i=>`<circle cx="${XY[i][0]}" cy="${XY[i][1]}" r="${rad(i).toFixed(1)}"${is(i)?' class="o"':''} stroke-width="${(2*u).toFixed(1)}"/>${nights(i)?`<text class="n" x="${XY[i][0]}" y="${(XY[i][1]+4.8*u).toFixed(1)}" text-anchor="middle" font-size="${(13.5*u).toFixed(1)}">${nights(i)}</text>`:''}`).join('')+ids.map(label).join('')+'</svg>'};
AM.root=document.querySelector('script[src$="site.js"]').getAttribute('src').replace('site.js','');
const ro=new ResizeObserver(es=>es.forEach(({target:e,contentRect:r})=>{if(Math.abs((e._w||0)-r.width-r.height)>2){e._w=r.width+r.height;AM.map(e,e._s,e._all)}}));
AM.mapOn=(el,s,all)=>{el._all=all;AM.map(el,s,all);ro.observe(el)};
/* the strip of ten days: the same control in the first screen and beside the map */
let sn=0;
AM.strip=(el,v,set)=>{const nme='ds'+(sn++);el.innerHTML=Array.from({length:10},(_,i)=>`<label><input type="radio" name="${nme}" value="${i+1}"${i+1===v?' checked':''}><span>${i+1}</span></label>`).join('');
 const draw=()=>$$('label',el).forEach((l,i)=>{l.classList.toggle('f',i<v);$('input',l).setAttribute('aria-label',AM.nd(i+1));$('input',l).checked=i+1===v});
 el.addEventListener('change',e=>{v=+e.target.value;draw();set(v)});K.onLang(draw);return n=>{v=n;draw()}};
/* small day marks on a tour card */
AM.marks=()=>$$('[data-marks]').forEach(e=>e.innerHTML=Array.from({length:10},(_,i)=>`<i${i<+e.dataset.marks?' class="f"':''}></i>`).join(''));
/* the next twelve months; a date in the chosen month, the 15th or at least a week from today */
AM.months=(sel,set)=>{const n=L.now();let v=0;K.onLang(()=>{sel.innerHTML=Array.from({length:12},(_,i)=>{const d=new Date(n.getFullYear(),n.getMonth()+i,1);return`<option value="${i}"${i===v?' selected':''}>${AM.month(d)}</option>`}).join('')});
 const go=()=>{const d=new Date(n.getFullYear(),n.getMonth()+v,15),m=L.now();m.setDate(m.getDate()+7);set(AM.iso(d<m?m:d))};
 const d0=AM.plus(AM.soon(),0);v=(d0.getFullYear()-n.getFullYear())*12+d0.getMonth()-n.getMonth();sel.addEventListener('change',()=>{v=+sel.value;go()});go()};
/* a plan travels between the pages in the address and in this browser */
AM.pack=s=>[s.a,s.n.join('')||'-',s.z,s.d||'-',s.p,s.c,s.g,s.h].join('~');
AM.unpack=x=>{const q=String(x||'').split('~');if(q.length!==8)return null;const n=q[1]==='-'?[]:[...q[1]];if(!AM.AIR.includes(q[2]))q[2]='t';
 if(![q[0],q[2],...n].every(i=>P[i])||n.length>13||!C[q[5]]||!G[q[6]]||!H[q[7]])return null;const p=K.clamp(+q[4]||2,1,12);
 return{a:q[0],n,z:q[2],d:/^\d{4}-\d\d-\d\d$/.test(q[3])?q[3]:'',p,c:C[q[5]].seats<p?AM.fit(p):q[5],g:q[6],h:q[7]}};
AM.save=s=>{try{localStorage.setItem('am-plan',AM.pack(s))}catch(e){}};
AM.load=()=>{let s=AM.unpack(new URLSearchParams(location.search).get('plan'));if(!s)try{s=AM.unpack(localStorage.getItem('am-plan'))}catch(e){}return s};
/* dates */
AM.iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
AM.plus=(iso,n)=>{const d=new Date(iso+'T12:00');d.setDate(d.getDate()+n);return d};
AM.soon=(n=14)=>{const d=L.now();d.setDate(d.getDate()+n);return AM.iso(d)};
const MS=[['იან','Jan'],['თებ','Feb'],['მარ','Mar'],['აპრ','Apr'],['მაი','May'],['ივნ','Jun'],['ივლ','Jul'],['აგვ','Aug'],['სექ','Sep'],['ოქტ','Oct'],['ნოე','Nov'],['დეკ','Dec']],WD=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']];
AM.short=d=>`${t(...WD[d.getDay()])}, ${d.getDate()} ${t(...MS[d.getMonth()])}`;
const ML=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']];
AM.month=d=>t(...ML[d.getMonth()])+' '+d.getFullYear();
AM.nd=n=>t(n+' დღე',n===1?'1 day':n+' days');AM.nn=n=>t(n+' ღამე',n===1?'1 night':n+' nights');AM.np=n=>t(n+' ადამიანი',n===1?'1 person':n+' people');
/* phone menu */
const menu=$('#menu'),mb=$('#mb');
if(menu){mb.addEventListener('click',()=>menu.showModal());menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('[data-close],a'))menu.close()});menu.addEventListener('close',()=>mb.focus())}
/* minus and plus around a number */
AM.stepper=(el,get,set,max=12)=>{const o=$('output',el),b=$$('button',el),draw=()=>{const n=get();o.textContent=n;b[0].disabled=n<=1;b[1].disabled=n>=max};
 b.forEach((x,k)=>x.addEventListener('click',()=>{set(K.clamp(get()+(k?1:-1),1,max));draw()}));draw();return draw};
/* prices and day counts written in the pages */
AM.fill=()=>{$$('[data-nd]').forEach(e=>e.textContent=AM.nd(+e.dataset.nd));$$('[data-from]').forEach(e=>e.textContent=AM.m(AM.sum(AM.tour(+e.dataset.from)).each));$$('[data-each]').forEach(e=>e.textContent=AM.m(AM.sum(AM.tour(+e.dataset.each)).each))};
K.onLang(AM.fill);
/* the message a customer sends */
AM.route=s=>s.n.length?[s.a,...s.n,s.z].filter((x,i,a)=>x!==a[i-1]).map(nm).join(', '):t('თბილისი, სტეფანწმინდა, თბილისი','Tbilisi, Stepantsminda, Tbilisi');
AM.dates=s=>{if(!s.d)return t('თარიღი ჯერ არ ვიცი','dates not fixed yet');const a=AM.plus(s.d,0),z=AM.plus(s.d,s.n.length);return s.n.length?AM.short(a)+t(' - ',' to ')+AM.short(z):AM.short(a)};
AM.text=(s,{name,phone,note}={})=>{const u=AM.sum(s),h=u.hotel?', '+AM.lab(H[s.h])+(s.h==='1'?'':t(' სასტუმრო','')):'';
 return[t('გამარჯობა! მინდა ტურის დაჯავშნა საქართველოში.','Hello! I would like to book a tour in Georgia.'),t('ხანგრძლივობა: ','Length: ')+AM.nd(u.days),t('მარშრუტი: ','Route: ')+AM.route(s),t('თარიღი: ','Dates: ')+AM.dates(s),t('მოგზაურები: ','Travellers: ')+AM.np(s.p),AM.lab(C[s.c])+', '+AM.lab(G[s.g]).toLowerCase()+h,t('სავარაუდო ფასი: ','Estimate: ')+AM.m(u.all)+t(', ერთ ადამიანზე ',', per person ')+AM.m(u.each),note&&t('დამატებით: ','Note: ')+note,name+', '+phone].filter(Boolean).join('\n')};
AM.send=text=>K.message({to:'AM Travel',text});
}

/* real roads: km, places with km and metres, height every 1/90 of the way. Roads (c) OpenStreetMap contributors, heights from Mapzen Terrain Tiles */
const ROADS={"mestia":{"km":256.7,"stops":[["zugdidi",112.3,108],["khaishi",190.3,577],["mestia",256.8,1390]],"p":[144,132,117,105,93,87,71,63,51,43,38,29,22,18,19,22,23,20,20,23,20,23,26,24,25,16,12,13,12,13,14,14,13,9,14,24,75,57,71,98,117,158,221,297,307,306,309,315,339,349,306,328,281,413,563,692,581,581,574,557,574,564,543,527,529,535,551,592,658,712,736,780,841,855,885,936,1048,1061,1079,1155,1278,1423,1464,1308,1285,1332,1306,1306,1373,1409,1390]},"ushguli":{"km":173.5,"stops":[["tsageri",80.9,518],["lentekhi",100.9,730],["zagari",165.6,2556],["ushguli",173.6,2101]],"p":[148,151,163,175,178,265,340,337,302,213,217,211,231,227,234,241,262,264,275,285,307,301,312,383,349,339,361,363,382,393,388,428,481,507,500,529,577,715,844,896,730,576,518,533,543,569,584,608,639,660,674,703,721,743,778,811,849,893,954,1002,1007,1042,1062,1087,1106,1136,1148,1177,1229,1261,1261,1291,1331,1337,1361,1397,1435,1473,1522,1584,1715,1818,1967,2153,2266,2410,2550,2377,2282,2205,2101]},"batumi":{"km":150.6,"stops":[["samtredia",38.2,18],["kobuleti",124.8,4],["batumi",150.6,7]],"p":[144,136,131,121,112,105,98,93,92,82,74,68,62,55,49,46,41,38,32,29,23,20,19,18,20,20,14,19,19,18,17,19,16,14,13,13,12,9,9,8,8,8,9,7,5,5,4,7,9,6,3,1,1,3,4,2,1,-1,0,0,2,4,7,5,2,0,-1,0,0,1,4,12,11,10,6,6,11,13,28,52,58,30,16,26,57,9,-1,-1,0,4,7]},"racha":{"km":77.4,"stops":[["tkibuli",38.0,548],["nakerala",50.0,1176],["ambrolauri",77.4,559]],"p":[148,150,160,187,220,266,285,235,199,198,211,220,221,227,237,253,265,268,282,293,313,324,318,315,322,330,338,344,346,359,375,388,411,468,538,557,533,533,556,567,544,533,538,543,547,558,575,604,661,724,784,823,873,926,974,1030,1086,1136,1175,1159,1139,1135,1132,1144,1150,1152,1151,1144,1140,1138,1134,1131,1141,1154,1118,1059,999,924,876,853,840,839,841,826,792,732,672,611,569,560,559]},"caves":{"km":20.3,"stops":[["tskaltubo",13.3,102],["cave",20.3,161]],"p":[148,148,148,148,148,148,148,148,148,149,149,149,149,151,152,154,155,157,159,161,162,162,161,160,156,150,144,139,135,131,129,128,128,127,125,123,120,118,115,114,113,110,107,103,100,96,93,92,92,93,93,93,94,95,96,97,99,100,101,102,102,102,103,105,109,114,118,122,125,127,128,126,127,128,130,132,134,136,138,140,142,143,145,147,149,152,154,156,158,160,161]},"kazbegi":{"km":319.3,"stops":[["rikoti",79.6,861],["gori",138.0,617],["mtskheta",193.2,492],["jvaripass",293.6,2370],["stepantsminda",319.2,1751]],"p":[148,129,187,149,122,114,127,127,131,153,162,191,180,214,222,268,284,318,354,396,461,557,789,889,789,806,735,684,668,657,648,639,630,650,657,648,662,768,635,618,647,685,732,743,743,713,660,692,652,648,546,516,550,546,503,501,532,564,591,624,647,683,733,865,972,814,848,888,928,962,994,1050,1084,1137,1192,1246,1335,1453,1580,1751,1953,2141,2258,2355,2150,1968,1969,1878,1808,1748,1751]}};
/* Dates, place, class, extras and destination: one choice, shared by the four pages. Needs kit.js and live.js. */
(function(){
const S=window.S={},$=K.$,$$=K.$$,DAY=864e5;
/* class: Georgian, English, price a day for 1-2, 3-6, 7-13, 14+ days, deposit */
const C={small:['პატარა მანქანა','Small car',[95,80,70,60],200],saloon:['სედანი','Saloon',[130,110,95,85],300],cross:['კროსოვერი','Crossover',[180,155,135,120],400],suv:['ჯიპი 4×4','4×4',[270,235,210,185],700],van:['მინივენი','Minivan',[290,250,225,200],700]};
const P={air:['ქუთაისის აეროპორტი','Kutaisi airport',0],office:['აღმაშენებლის 81, ქუთაისი','Agmashenebeli 81, Kutaisi',0],bat:['ბათუმი','Batumi',150],tbs:['თბილისი','Tbilisi',200]};
const X={cover:['სრული დაზღვევა','Full cover',30,1],seat:['საბავშვო სავარძელი','Child seat',10,1],driver:['მეორე მძღოლი','Second driver',20,0],chains:['თოვლის ჯაჭვები','Snow chains',10,1]};
const M=S.M=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']];
S.inM=i=>M[i][0].replace(/ი$/,'')+'ში';
const W=[['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat'],['კვი','Sun']];
const n0=L.now(),today=Date.UTC(n0.getFullYear(),n0.getMonth(),n0.getDate()),last=today+365*DAY;
const iso=t=>new Date(t).toISOString().slice(0,10),un=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?Date.parse(s+'T00:00:00Z'):NaN;
const wd=t=>(new Date(t).getUTCDay()+6)%7,mi=t=>new Date(t).getUTCMonth();
const sh=t=>`${new Date(t).getUTCDate()} ${K.t(M[mi(t)][0].slice(0,3),M[mi(t)][1].slice(0,3))}`,day=t=>`${K.t(W[wd(t)][0],W[wd(t)][1])}, ${sh(t)}`;
let s={};try{s=JSON.parse(sessionStorage.getItem('wgcr2')||'{}')}catch(e){}
let a=un(s.a),b=un(s.b);if(!(a>=today&&a<last))a=today+7*DAY;if(!(b>a&&b<=a+60*DAY))b=a+4*DAY;
const HR=[...Array(24)].map((_,i)=>String(i).padStart(2,'0')+':00');
const st=S.st={car:C[s.car]?s.car:'cross',from:P[s.from]?s.from:'air',to:P[s.to]?s.to:'',x:(s.x||[]).filter(k=>X[k]),ta:HR.includes(s.ta)?s.ta:'12:00',tb:HR.includes(s.tb)?s.tb:'12:00',dest:s.dest||''};
const nm=S.nm=o=>K.t(o[0],o[1]),gel=S.gel=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,K.t(' ',','))+' ₾';
const days=S.days=()=>Math.round((b-a)/DAY),tier=()=>{const d=days();return d<3?0:d<7?1:d<14?2:3},dtx=n=>K.t(n+' დღე',n+(n===1?' day':' days'));
const rent=S.rent=c=>C[c][2][tier()]*days();S.car=c=>C[c];S.month=()=>mi(a);
const lines=()=>{const d=days(),l=[[`${nm(C[st.car])}, ${dtx(d)}`,rent(st.car)]],bk=st.to||st.from;
 l.push([K.t('გადმოცემა: ','Hand-over: ')+nm(P[st.from]),P[st.from][2]]);
 if(P[bk][2]||bk!==st.from)l.push([K.t('დაბრუნება: ','Return: ')+nm(P[bk]),P[bk][2]]);
 st.x.forEach(k=>l.push([nm(X[k]),X[k][2]*(X[k][3]?d:1)]));return l};
const total=()=>lines().reduce((n,l)=>n+l[1],0);
const subs=[];S.on=f=>subs.push(f);
const save=()=>{try{sessionStorage.setItem('wgcr2',JSON.stringify({a:iso(a),b:iso(b),...st}))}catch(e){}};
const opts=(e,o,v)=>{e.innerHTML=o.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');e.value=v};
const draw=S.draw=()=>{if(st.dest==='ushguli'&&!['cross','suv'].includes(st.car))st.dest='';const t=total();
 $$('[data-a]').forEach(e=>e.textContent=day(a));$$('[data-b]').forEach(e=>e.textContent=day(b));
 $$('[data-days]').forEach(e=>e.textContent=dtx(days()));
 $$('[data-tot]').forEach(e=>L.num(e,t,gel));$$('[data-dep]').forEach(e=>L.num(e,C[st.car][3],gel));
 $$('[data-p]').forEach(e=>L.num(e,C[e.dataset.p][2][tier()],gel));$$('[data-r]').forEach(e=>L.num(e,rent(e.dataset.r),gel));
 $$('[data-d]').forEach(e=>{if(C[e.dataset.d])e.textContent=gel(C[e.dataset.d][3])});
 $$('[data-pt]').forEach(e=>{const[c,i]=e.dataset.pt.split(',');e.textContent=gel(C[c][2][i]);e.closest('li,td').classList.toggle('on',+i===tier())});
 $$('[data-bill]').forEach(e=>e.innerHTML=lines().map(l=>`<li><span>${l[0]}</span><span>${l[1]?gel(l[1]):K.t('უფასოდ','Free')}</span></li>`).join(''));
 $$('select[data-s]').forEach(e=>{const k=e.dataset.s;if(k==='ta'||k==='tb')return opts(e,HR.map(h=>[h,h]),st[k]);const o=k==='car'?C:P;
  opts(e,[...(k==='to'?[['',K.t('იქვე, სადაც ავიღე','Same place')]]:[]),...Object.keys(o).map(i=>[i,nm(o[i])])],st[k])});
 $$('input[data-x]').forEach(e=>e.checked=st.x.includes(e.dataset.x));
 $$('[data-xp]').forEach(e=>{const x=X[e.dataset.xp];e.textContent=x[2]+' ₾ '+(x[3]?K.t('დღეში','a day'):K.t('ერთხელ','once'))});
 $$('[data-card]').forEach(e=>e.classList.toggle('sel',e.dataset.card===st.car));
 $$('[data-bar]').forEach(e=>e.textContent=K.t('დაჯავშნა, ','Book a car, ')+gel(t));
 const d=$('#dest');if(d){const g=S.places&&S.places[st.dest];d.hidden=!g;if(g)d.innerHTML=`<span>${K.t('მიმართულება: ','You want to drive to: ')}<b>${nm(g.n)}</b></span><button type="button" class="lk" data-nodest>${K.t('წაშლა','Remove')}</button>`}
 subs.forEach(f=>f());save()};
/* another month moves the trip there and keeps its length */
S.setMonth=i=>{if(i===mi(a))return;const n=days(),y=new Date(today).getUTCFullYear(),t=Date.UTC(y,i,10);a=t>today?t:Date.UTC(y+1,i,10);if(a>last)a=last-DAY;b=a+n*DAY;draw()};
S.pick=(c,d)=>{if(C[c])st.car=c;if(d!==undefined)st.dest=d;draw()};
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.s){st[t.dataset.s]=t.value;draw()}else if(t.dataset.x){st.x=Object.keys(X).filter(k=>k===t.dataset.x?t.checked:st.x.includes(k));draw()}});
document.addEventListener('click',e=>{const p=e.target.closest('[data-pick]');if(p)S.pick(p.dataset.pick,p.dataset.dest);const c=e.target.closest('[data-cal]');if(c)open(c.dataset.cal);if(e.target.closest('[data-nodest]')){st.dest='';draw()}});
/* calendar: first tap sets the pick-up day, second the return day */
let dlg,step='a',view;
const add=(t,n)=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)};
const grid=m=>{let h=`<div><h3>${nm(M[mi(m)])} ${new Date(m).getUTCFullYear()}</h3><div class="dg">${W.map(w=>`<i>${nm(w)}</i>`).join('')}`;const n=new Date(add(m,1)-DAY).getUTCDate();
 for(let i=0;i<n;i++){const t=m+i*DAY,off=t<today||t>last||(step==='b'&&(t<=a||t>a+60*DAY)),c=t===a?'s':t===b?'e':t>a&&t<b?'r':'';h+=`<button type="button" data-d="${t}"${c?` class="${c}"`:''}${i?'':` style="grid-column:${wd(t)+1}"`}${off?' disabled':''} aria-label="${day(t)}">${i+1}</button>`}return h+'</div></div>'};
const paint=()=>{dlg.innerHTML=`<div class="ch"><b>${step==='a'?K.t('აირჩიეთ აღების დღე','Choose the pick-up day'):K.t('აირჩიეთ დაბრუნების დღე','Choose the return day')}</b><button type="button" data-shut>${K.t('დახურვა','Close')}</button></div><div class="ms">${grid(view)}${grid(add(view,1))}</div><div class="cf"><div><button type="button" data-mv="-1" aria-label="${K.t('წინა თვე','Previous month')}"${view<=add(today,0)?' disabled':''}>‹</button><button type="button" data-mv="1" aria-label="${K.t('შემდეგი თვე','Next month')}"${view>=add(last,0)?' disabled':''}>›</button></div><p><b>${dtx(days())}</b> ${K.t(nm(C[st.car])+': ',nm(C[st.car])+' for ')}${gel(rent(st.car))}</p></div>`};
const open=k=>{step=k;view=add(k==='b'&&innerWidth<=700?b:a,0);
 if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';document.body.append(dlg);dlg.addEventListener('click',e=>{const q=e.target;if(q===dlg||q.closest('[data-shut]'))return dlg.close();
  const v=q.closest('[data-mv]');if(v){view=add(view,+v.dataset.mv);paint();($(`[data-mv="${v.dataset.mv}"]:not(:disabled)`,dlg)||$('[data-shut]',dlg)).focus();return}
  const d=q.closest('[data-d]');if(!d)return;const t=+d.dataset.d;
  if(step==='a'){const n=days();a=t;b=t+n*DAY;step='b';draw();paint();($(`[data-d="${b}"]`,dlg)||$('[data-shut]',dlg)).focus()}else{b=t;draw();dlg.close()}})}
 dlg.setAttribute('aria-label',K.t('თარიღები','Dates'));paint();dlg.showModal();$(k==='a'?'.s':'.e',dlg)?.focus()};
/* menu on phones */
const m=$('#menu'),mb=$('#mb');mb.addEventListener('click',()=>m.showModal());m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>mb.focus({preventScroll:true}));
/* booking message */
const f=$('#f');if(f){const v=i=>{const e=$('#'+i,f);return e?e.value.trim():''};
 f.addEventListener('input',e=>e.target.closest('.f')?.classList.remove('err'));
 f.addEventListener('submit',e=>{e.preventDefault();let bad=null;
  ['nm','ph'].forEach(i=>{const el=$('#'+i,f),no=i==='nm'?!v(i):v(i).replace(/\D/g,'').length<6;el.closest('.f').classList.toggle('err',no);el.setAttribute('aria-invalid',no);if(no&&!bad)bad=el});
  $('.msg',f).textContent=bad?K.t('ჩაწერეთ სახელი და ტელეფონის ნომერი.','Please add your name and a phone number.'):'';if(bad){bad.focus();return}
  const bk=st.to||st.from,x=st.x.map(k=>nm(X[k])).join(', '),g=S.places[st.dest];
  const T=[K.t('გამარჯობა! მინდა მანქანის დაჯავშნა.','Hello! I would like to book a car.'),K.t('მანქანა: ','Car: ')+nm(C[st.car]),K.t('აღება: ','Pick-up: ')+day(a)+', '+st.ta+', '+nm(P[st.from]),K.t('დაბრუნება: ','Return: ')+day(b)+', '+st.tb+', '+nm(P[bk]),g&&K.t('მიმართულება: ','We want to drive to: ')+nm(g.n),x&&K.t('დამატებით: ','Extras: ')+x,K.t('ფასი საიტზე: ','Price on the site: ')+gel(total())+K.t(', დეპოზიტი ',', deposit ')+gel(C[st.car][3]),v('nt')&&K.t('რეისი ან კითხვა: ','Flight or question: ')+v('nt'),v('nm')+', '+v('ph')];
  K.message({to:'West Georgia Car Rental',text:T.filter(Boolean).join('\n')})})}
/* where do you want to drive: true height profiles (ROADS), months (o open, p check first, x closed), the class for the month */
const N={zugdidi:['ზუგდიდი','Zugdidi'],khaishi:['ხაიში','Khaishi'],mestia:['მესტია','Mestia'],tsageri:['ცაგერი','Tsageri'],lentekhi:['ლენტეხი','Lentekhi'],zagari:['ზაგარის უღ.','Zagari Pass'],ushguli:['უშგული','Ushguli'],samtredia:['სამტრედია','Samtredia'],kobuleti:['ქობულეთი','Kobuleti'],batumi:['ბათუმი','Batumi'],tkibuli:['ტყიბული','Tkibuli'],nakerala:['ნაქერალას უღ.','Nakerala Pass'],ambrolauri:['ამბროლაური','Ambrolauri'],tskaltubo:['წყალტუბო','Tskaltubo'],cave:['პრომეთეს მღვიმე','Prometheus Cave'],rikoti:['რიკოთი','Rikoti'],gori:['გორი','Gori'],mtskheta:['მცხეთა','Mtskheta'],jvaripass:['ჯვრის უღ.','Jvari Pass'],stepantsminda:['სტეფანწმინდა','Stepantsminda']};
const PL=S.places={
mestia:{n:['მესტია','Mestia'],h:['5-6','5 to 6'],m:'pppooooooopp',c:['cross','suv'],o:['ბოლომდე ასფალტია, ხაიშის შემდეგ ბევრი მოსახვევია. საწვავი ზუგდიდში აავსეთ.','Paved all the way, with many bends after Khaishi. Fill up in Zugdidi.'],p:['გზას მთელი წელი წმენდენ, დიდთოვლობისას კი მაინც იკეტება ხოლმე. ზამთრის საბურავები აუცილებელია.','Cleared all year, but heavy snow can close it for a short time. You need winter tyres.']},
ushguli:{n:['უშგული','Ushguli'],h:['4-5','4 to 5'],m:'xxxxpooooopx',c:['cross','suv','suv'],o:['ზაგარის უღელტეხილით. ძირითადად ასფალტია, მეწყრის ადგილებში კი მოკლე ხრეშიანი მონაკვეთებია.','Over the Zagari Pass. Mostly paved, with short gravel stretches where the slope has slipped.'],p:['სეზონის დასაწყისი ან ბოლოა, უღელტეხილზე შეიძლება თოვლი დაგხვდეთ. გასვლის დილით დაგვირეკეთ.','The edge of the season: there may be snow on the pass. Call us on the morning you leave.'],x:['ზაგარის უღელტეხილი თოვლის გამო დაკეტილია. სხვა თვე აირჩიეთ ან მესტიის გზაზე გვკითხეთ.','The Zagari Pass is closed by snow. Choose another month, or ask us about the way through Mestia.']},
batumi:{n:['ბათუმი','Batumi'],h:['2,5-3','2.5 to 3'],m:'oooooooooooo',c:['small'],o:['სწორი და კარგი გზა ზღვამდე. ქობულეთიდან მოძრაობა იტვირთება.','A flat, good road down to the sea. Traffic is slow from Kobuleti on.']},
racha:{n:['რაჭა','Racha'],h:['1,5-2','1.5 to 2'],m:'pppooooooopp',c:['saloon','cross'],o:['გზა ასფალტიანია, ნაქერალას უღელტეხილისა და შაორის ტბის გავლით. კარგ ამინდში სედანიც საკმარისია.','Paved, over the Nakerala Pass and past Lake Shaori. A saloon is enough in good weather.'],p:['დიდი თოვლის შემდეგ ნაქერალა შეიძლება დროებით ჩაიკეტოს. უფრო მაღალი მანქანა აიღეთ.','After heavy snow the Nakerala Pass can close for a while. Take the car that sits higher.']},
caves:{n:['წყალტუბო და მღვიმეები','Tskaltubo and caves'],h:['40','40'],min:1,m:'oooooooooooo',c:['small'],o:['ძველ საკურორტო ქალაქსა და პრომეთეს მღვიმეს ერთ დილაში მოასწრებთ. გზა ასფალტიანია.','The old spa town and Prometheus Cave fit into one morning. Paved road.']},
kazbegi:{n:['ყაზბეგი','Kazbegi'],h:['5-6','5 to 6'],m:'ppppooooooop',c:['saloon','suv'],o:['ავტობანი რიკოთისა და გორის გავლით, შემდეგ სამხედრო გზა ჯვრის უღელტეხილზე. ყველგან ასფალტია.','Motorway by Rikoti and Gori, then the Military Road over the Jvari Pass. All paved.'],p:['გუდაურსა და კობს შორის გზა ზვავის საშიშროების გამო ხანდახან იკეტება. გასვლამდე გადაამოწმეთ.','Between Gudauri and Kobi the road sometimes closes because of avalanches. Check before you go.']}};
const ID=i=>document.getElementById(i),stage=ID('stage');
if(stage){const H=240,BASE=68,TOP=150,Y=v=>H-BASE-v/2600*TOP,num=n=>n.toLocaleString('en-US').replace(/,/g,K.t(' ',','));
 let cur=PL[st.dest]?st.dest:'mestia',shown=null,raf=0,run=0,pr=ROADS[cur].p.slice();
 const path=()=>{const n=pr.length-1;ID('pfp').setAttribute('d','M0,'+H+' '+pr.map((v,i)=>`L${(i*1000/n).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')+` L1000,${H} Z`)};
 const morph=to=>{const from=pr.slice(),t0=performance.now();cancelAnimationFrame(raf);if(K.reduced){pr=to.slice();return path()}
  const f=t=>{const k=Math.min(1,Math.max(0,t-t0)/700),e=1-Math.pow(1-k,3);pr=from.map((v,i)=>v+(to[i]-v)*e);path();if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 const dot=ID('dot'),put=(x,label)=>{const p=ROADS[cur].p,i=x*(p.length-1),j=Math.min(p.length-2,Math.floor(i)),v=p[j]+(p[j+1]-p[j])*(i-j);
  dot.style.transform=`translate(${Math.min(stage.clientWidth-16,Math.max(14,x*stage.clientWidth)).toFixed(1)}px,${(-(BASE+v/2600*TOP)).toFixed(1)}px)`;dot.classList.toggle('l',x>.6);dot.classList.toggle('q',!label);
  dot.lastElementChild.textContent=label?K.t(`${Math.round(x*ROADS[cur].km)} კმ, ${num(Math.round(v/10)*10)} მ`,`${Math.round(x*ROADS[cur].km)} km, ${num(Math.round(v/10)*10)} m`):''};
 const drive=()=>{const id=++run;if(K.reduced)return put(1);const t0=performance.now()+500,f=t=>{if(id!==run)return;const k=Math.min(1,Math.max(0,t-t0)/2600),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;put(e,k<1);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;run++;const r=stage.getBoundingClientRect();put(K.clamp((e.clientX-r.left)/r.width),true)});stage.addEventListener('pointerleave',()=>put(1));
 const show=()=>{const g=PL[cur],r=ROADS[cur],mo=S.month(),s=g.m[mo],c=s==='o'?g.c[0]:s==='p'?g.c[1]||g.c[0]:g.c[2],one=K.t('ერთ მხარეს','one way');
  $$('[data-go]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.go===cur));$$('[data-ph]').forEach(e=>e.classList.toggle('on',e.dataset.ph===cur));
  const top=Math.max(...r.p),t2=top<1000?Math.round(top/10)*10:Math.round(top/100)*100;
  ID('w-km').textContent=Math.round(r.km/10)*10+K.t(' კმ',' km');ID('w-one').textContent=one;ID('w-h').textContent=nm(g.h)+(g.min?K.t(' წთ',' min'):K.t(' სთ',' h'));ID('w-hl').textContent=K.t('გზაში','in good weather');
  ID('w-top').textContent=num(t2)+K.t(' მ',' m');ID('w-tl').textContent=K.t('მაქს. სიმაღლე','highest point');
  ID('w-st').className=s;ID('w-st').textContent=K.t(S.inM(mo)+': ','In '+M[mo][1]+': ')+(s==='o'?K.t('ჩვეულებრივ ღიაა','normally open'):s==='p'?K.t('გასვლამდე გადაამოწმეთ','check before you go'):K.t('ჩვეულებრივ დაკეტილია','normally closed'));
  ID('w-road').textContent=nm(g[s]);ID('w-img').src=$('.card img')?$(`[data-card=${c}] img`).src:'../img/'+c+'.webp';
  ID('w-rl').textContent=K.t('შესაფერისი მანქანა','The right car');ID('w-car').textContent=nm(C[c]);L.num(ID('w-tot'),rent(c),gel);
  const go=ID('w-go');go.dataset.pick=c;go.dataset.dest=cur;
  ID('w-ml').textContent=K.t('როდის მიდიხართ?','When are you going?');ID('w-mo').innerHTML=M.map((x,i)=>`<button type="button" class="${g.m[i]}" data-m="${i}" aria-pressed="${i===mo}" aria-label="${nm(x)}">${K.t(x[0].slice(0,3),x[1].slice(0,3))}</button>`).join('');
  ID('pts').innerHTML=r.stops.map(([k,km,v],i)=>{const x=km/r.stops.at(-1)[1]*100,pk=i<r.stops.length-1&&v===Math.max(...r.stops.map(z=>z[2]))&&v>1000,end=i===r.stops.length-1,hh=v<1000?Math.round(v/10)*10:Math.round(v/100)*100;
   return `<p class="${pk?'pk':end?'end':'mid'}${x>80&&pk?' rt':''}" style="left:${x.toFixed(1)}%;--h:${(v/2600*TOP).toFixed(0)}px"><b>${nm(N[k])}</b><span>${v<=10?K.t("ზღვის დონე","sea level"):num(hh)+K.t(" მ"," m")}</span></p>`}).join('')+`<p class="k0"><b>${K.t('ქუთაისი','Kutaisi')}</b><span>150 ${K.t('მ','m')}</span></p>`;
  if(shown!==cur){shown=cur;morph(r.p);drive()}else put(1)};
 path();$('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){cur=b.dataset.go;show();b.scrollIntoView({block:'nearest',inline:'center',behavior:K.reduced?'auto':'smooth'})}});
 ID('w-mo').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){S.setMonth(+b.dataset.m);$(`[data-m="${b.dataset.m}"]`,ID('w-mo')).focus()}});
 S.on(show);addEventListener('resize',()=>put(1));
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();drive()}},{threshold:.5}).observe(stage)}
/* roads page: month of travel, starts with the pick-up month */
const mon=$('#mon');if(mon){const roads=$$('.mo'),Nk=['ერთი','ორი','სამი','ოთხი','ხუთი','ექვსი','შვიდი','რვა','ცხრა','ათი'],Ne=['one','two','three','four','five','six','seven','eight','nine','ten'];
 const show=()=>{const m=mi(a);opts(mon,M.map((x,i)=>[i,nm(x)]),m);let c={o:0,p:0,x:0};
  roads.forEach(r=>{c[r.dataset.m[m]]++;[...r.children].forEach((e,i)=>e.classList.toggle('m',i===m))});
  $('[data-say]').textContent=c.o===10?K.t(`${S.inM(m)} ათივე გზა ჩვეულებრივ ღიაა.`,`In ${M[m][1]} all ten roads are normally open.`):
   K.t(`${S.inM(m)} ჩვეულებრივ ღიაა ${Nk[c.o-1]} გზა${c.p?`, ${Nk[c.p-1]} გადასამოწმებელია`:''}${c.x?`, ${Nk[c.x-1]} დაკეტილია`:''}.`,`In ${M[m][1]} ${Ne[c.o-1]} roads are normally open${c.p?`, ${Ne[c.p-1]} need${c.p===1?'s':''} a check first`:''}${c.x?`${c.p?' and':','} ${Ne[c.x-1]} ${c.x===1?'is':'are'} closed`:''}.`)};
 mon.addEventListener('change',()=>S.setMonth(+mon.value));subs.push(show)}
S.start=()=>K.onLang(draw);
})();

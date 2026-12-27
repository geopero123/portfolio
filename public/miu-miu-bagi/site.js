{
const $=K.$,$$=K.$$,root=document.body.dataset.root;
const M=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'],WS=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const B={lisi:['ლისი','Lisi','ფერმწერთა ქუჩა 91','91 Permtserta Street'],sanzona:['სანზონა','Sanzona','ლიახვის ქუჩა 37','37 Liakhvi Street'],varketili:['ვარკეთილი','Varketili','ბზითაგორის ქუჩა 16','16 Bzitagora Street']};
/* id, name, oldest age in months, children, full day, half day, teachers, age */
const G=[['b','ბაგა','Nursery',36,12,900,700,3,'1,5-დან 3 წლამდე','18 months to 3'],['u','უმცროსი ჯგუფი','Younger group',48,16,800,620,2,'3-დან 4 წლამდე','3 to 4'],['f','უფროსი ჯგუფი','Older group',60,18,800,620,2,'4-დან 5 წლამდე','4 to 5'],['m','სასკოლო მზაობის ჯგუფი','School preparation group',72,18,850,660,2,'5-დან 6 წლამდე','5 to 6']];
let dayDraw=null;
const MF=M.map(m=>m==='აგვისტო'?'აგვისტოდან':m.replace(/(ვ|მბ|რვ)(ა|ე)(რ|ლ)ი$/,'$1$3ი')+'დან'),MI=M.map(m=>m==='აგვისტო'?'აგვისტოში':m.slice(0,-1)+'ში');
const MIN=18,REG=100,now=L.now(),N=now.getFullYear()*12+now.getMonth(); /* months are counted from year 0 */
const mon=(n,c)=>K.t(`${n/12|0} წლის ${(c==='from'?MF:c==='in'?MI:M)[n%12]}`,`${ME[n%12]} ${n/12|0}`);
const has=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
/* br branch, b birth month, st starting month, h full or half day, g group, t chosen by the visitor, d day of the visit */
let S={br:'lisi',b:N-41,st:N+1,h:'full',g:'u',t:0,d:''};
const calc=()=>{const a=S.st-S.b;if(a<MIN)return{no:'young',first:S.b+MIN};if(a>=72)return{no:'old'};return{a,g:G.find(g=>a<g[3])}};
try{const x=JSON.parse(localStorage.getItem('miu-miu-2'));if(x&&has(B,x.br)&&Number.isInteger(x.b)&&x.b>N-90&&x.b<=N&&Number.isInteger(x.st)&&G.some(g=>g[0]===x.g)){S={br:x.br,b:x.b,st:x.st>N&&x.st<=N+18?x.st:N+1,h:x.h==='half'?'half':'full',g:x.g,t:x.t?1:0,d:String(x.d||'')}}}catch(e){}
const save=()=>{try{localStorage.setItem('miu-miu-2',JSON.stringify(S))}catch(e){}};
const age=a=>{const y=a/12|0,m=a%12;return m?K.t(`${y} წლისა და ${m} თვის`,`${y} year${y>1?'s':''} and ${m} month${m>1?'s':''} old`):K.t(`${y} წლის`,`${y} years old`)};
const grp=()=>G.find(g=>g[0]===S.g),fee=g=>S.h==='full'?g[5]:g[6],hrs=()=>S.h==='full'?'8:30–19:00':'8:30–14:00',nm=g=>K.t(g[1],g[2]),br=()=>K.t(B[S.br][0],B[S.br][1]);
/* the birth and start months are worth telling only while they lead to the chosen group */
const exact=()=>{const r=calc();return S.t&&r.g&&r.g[0]===S.g?r:null};
/* the next working days, without weekends, public holidays and the days around New Year */
const HOL=['1-1','1-2','1-7','1-19','3-3','3-8','4-9','5-9','5-12','5-17','5-26','8-28','10-14','11-23'],EAST=['2027-4-30','2027-5-3'];
const iso=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const days=[];for(let i=1;days.length<7&&i<40;i++){const d=L.now();d.setDate(d.getDate()+i);if(d.getDay()%6&&!HOL.includes(`${d.getMonth()+1}-${d.getDate()}`)&&!EAST.includes(iso(d))&&!(d.getMonth()===0&&d.getDate()<9))days.push(d)}
if(!days.some(d=>iso(d)===S.d))S.d=iso(days[0]);
const vday=()=>days.find(d=>iso(d)===S.d),TM=['10:30','12:00','16:30','17:30'];let vt=TM[0];
const fill=(n,l,v)=>$$(`select[name=${n}]`).forEach(s=>s.innerHTML=l.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join(''));
const opts=()=>{const y=now.getFullYear(),brs=Object.entries(B).map(([k,b])=>[k,K.t(b[0],b[1])]);fill('br',brs,S.br);fill('db',brs,S.br);
 fill('bm',M.map((m,i)=>[i,K.t(m,ME[i])]),S.b%12);fill('by',[...Array(8)].map((_,i)=>[y-i,y-i]),S.b/12|0);fill('st',[...Array(18)].map((_,i)=>[N+1+i,mon(N+1+i)]),S.st);
 fill('dd',days.map(d=>[iso(d),K.t(`${WS[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()].slice(0,3)}`,`${WE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`)]),S.d)};
const row=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;
const early=r=>r.first<=N+18&&r.first>N?`<button type="button" data-first="${r.first}">${K.t(`${MF[r.first%12]} დაწყება`,`Start in ${ME[r.first%12]}`)}</button>`:'';
const draw=()=>{const r=calc(),g=grp();
 for(const n of['br','vb'])$$(`input[name=${n}]`).forEach(e=>e.checked=e.value===S.br);$$('input[name=h]').forEach(e=>e.checked=e.value===S.h);
 for(const n of['br','db'])$$(`select[name=${n}]`).forEach(e=>e.value=S.br);$$('select[name=dd]').forEach(e=>e.value=S.d);$$('input[name=day]').forEach(e=>e.checked=e.value===S.d);
 $$('.grs [data-g],.tbl [data-g]').forEach(e=>{e.classList.toggle('me',!!(S.t&&S.g===e.dataset.g&&exact()));const b=$('b',e);if(b)b.dataset.me=K.t('თქვენი შვილის ჯგუფი','your child’s group')});
 $$('[data-qr]').forEach(q=>{if(r.g){const old=$('strong',q)?._v;q.innerHTML=`<b>${nm(r.g)}</b><span><strong class="num"></strong> ${K.t('თვეში, სანიმუშო','a month, sample')}</span>`;const f=$('strong',q);f._v=old;L.num(f,r.g[5],x=>Math.round(x)+' ₾')}
  else if(r.no==='young')q.innerHTML=`<b>${K.t('ჯერ ცოტა ადრეა','A little too early')}</b>${early(r)||`<span>${K.t('ვიღებთ 1,5 წლიდან','We take children from 18 months')}</span>`}`;
  else q.innerHTML=`<b>${K.t('უკვე 6 წლის იქნება','Already 6 by then')}</b><span>${K.t('ბაღი 6 წლამდეა','We take children up to 6')}</span>`});
 const res=$('[data-res]');if(res)result(res,r);
 const ch=$('[data-chosen]');if(ch){const x=exact();ch.innerHTML=(S.t?`<b>${nm(g)}</b>, ${K.t(g[8],g[9])}. ${x?K.t(`დაწყება: ${mon(S.st)}. `,`Start: ${mon(S.st)}. `):''}${K.t(`${fee(g)} ₾ თვეში, ${hrs()}.`,`${fee(g)} ₾ a month, ${hrs()}.`)}`:K.t('ჯგუფი ჯერ არ აგირჩევიათ, ვიზიტისთვის აუცილებელი არ არის.','You have not chosen a group yet. You don’t need to for a visit.'))+` <a href="${root||'./'}#start">${S.t?K.t('შეცვლა','Change'):K.t('ჯგუფის პოვნა','Find the group')}</a>`}
 if(dayDraw)dayDraw()};
/* groups page: the full answer */
function result(res,r){const old=$('[data-fee]',res)?._v,go=`<a class="btn" data-visit href="../contact/#visit">${K.t('ვიზიტზე ჩაწერა','Book a visit')}</a>`;
 if(r.g){const g=r.g;res.innerHTML=`<h3>${nm(g)}</h3><p>${K.t(`დაწყებისას ბავშვი ${age(r.a)} იქნება`,`Your child will be ${age(r.a)} at the start`)}</p><dl>${row(K.t('ფილიალი','Branch'),K.t(`${B[S.br][0]}, ${B[S.br][2]}`,`${B[S.br][1]}, ${B[S.br][3]}`))}${row(K.t('დაწყება','Start'),mon(S.st))}${row(K.t('საათები','Hours'),hrs())}${row(K.t('ჯგუფში','In the group'),K.t(`${g[4]} ბავშვამდე`,`up to ${g[4]} children`))}${row(K.t('პირველ თვეში, რეგისტრაციით','First month, with registration'),fee(g)+REG+' ₾')}</dl><p class="fee"><b class="num" data-fee></b> ${K.t('თვეში, სანიმუშო ფასი','a month, sample fee')}</p>${go}`;
  const f=$('[data-fee]',res);f._v=old;L.num(f,fee(g),x=>Math.round(x)+' ₾')}
 else if(r.no==='young')res.innerHTML=`<h3>${K.t('ჯერ ცოტა ადრეა','A little too early')}</h3><p>${K.t(`${mon(S.st,'in')} ბავშვი ჯერ 1,5 წლის არ იქნება. ბაღში სიარულს ${mon(r.first,'from')} შეძლებს.`,`In ${mon(S.st)} your child will not be 18 months old yet. The first possible month is ${mon(r.first)}.`)}</p>${early(r).replace('<button','<button class="btn o"')}${go}`;
 else res.innerHTML=`<h3>${K.t('ამ დროს ბავშვი უკვე 6 წლის იქნება','Your child will already be 6')}</h3><p>${K.t('ბაღში 6 წლამდე ბავშვები დადიან. აირჩიეთ უფრო ადრეული თვე ან დაგვირეკეთ.','We take children up to 6. Choose an earlier month or call us.')}</p><a class="btn o" href="tel:+995579307227">${K.t('დარეკვა','Call')}</a>`}
/* the weekly menu (samples): breakfast, lunch, snack */
const MENU=[['შვრიის ფაფა ვაშლით','Oat porridge with apple','ბოსტნეულის სუპი, ქათმის კატლეტი, წიწიბურა','Vegetable soup, chicken patty, buckwheat','მაწონი და ფუნთუშა','Matsoni and a bun'],['ომლეტი, პური და ყველი','Omelette, bread and cheese','ბორში, თევზი, კარტოფილის პიურე','Borscht, fish, mashed potato','ხილი და ორცხობილა','Fruit and rusks'],['ბრინჯის ფაფა','Rice porridge','ოსპის სუპი, გუფთა, მაკარონი','Lentil soup, meatballs, pasta','ხაჭაპური და კომპოტი','Khachapuri and compote'],['ბლინი ხაჭოთი','Pancakes with curd cheese','ქათმის სუპი, მოშუშული ბოსტნეული, ბრინჯი','Chicken soup, stewed vegetables, rice','ბანანი და რძე','Banana and milk'],['წიწიბურას ფაფა რძით','Buckwheat porridge with milk','ლობიო, მჭადი, ყველი','Bean stew, cornbread, cheese','სახლში გამომცხვარი ვაშლის ღვეზელი','Home-baked apple pie']];
const wd=now.getDay()%6?now.getDay():1,WN=['','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი'],WNE=['','Monday','Tuesday','Wednesday','Thursday','Friday'],dish=i=>K.t(MENU[wd-1][i*2],MENU[wd-1][i*2+1]);
const mc=$('[data-menu]');if(mc)K.onLang(()=>{$('[data-mday]').textContent=(now.getDay()%6?K.t('დღევანდელი მენიუ, ','Today’s menu, '):K.t('მენიუ, ','Menu, '))+K.t(WN[wd],WNE[wd]);mc.innerHTML=row(K.t('საუზმე','Breakfast'),dish(0))+row(K.t('სადილი','Lunch'),dish(1))+row(K.t('სამხარი','Snack'),dish(2))});
/* the day of each group: start, end, kind, label, English, what happens, English, photo, position */
const t2=s=>{const[h,m]=s.split(':');return h*60+ +m},t3=m=>`${m/60|0}:${String(m%60).padStart(2,'0')}`;
const AR=['8:30','9:15','','მოსვლა','Arrival','აღმზრდელი ბავშვს კართან ხვდება. საუზმემდე ყველა თავისუფლად თამაშობს.','The teacher meets your child at the door. Everyone plays freely until breakfast.','coats','35% 60%'],
 BF=['9:15','9:45','eat','საუზმე','Breakfast','ბავშვები ხელებს იბანენ და ერთად სხდებიან მაგიდასთან.','The children wash their hands and sit down together.','porridge','60% 62%',0],
 LU=['12:45','13:30','eat','სადილი','Lunch','ცხელი სადილი, ყოველდღე ახალი.','A hot lunch, cooked fresh every day.','soup','35% 62%',1],
 SN=['16:00','16:30','eat','სამხარი','Snack','მსუბუქი სამხარი ეზოში გასვლამდე.','A light snack before going outdoors.','yog','60% 75%',2],
 O2=['16:30','17:30','out','ეზო','Outdoors','ამინდის მიხედვით ეზოში ან დარბაზში.','In the yard, or in the playroom if the weather is bad.','yard','50% 60%'],
 PL=['17:30','19:00','','თამაში მშობლის მოსვლამდე','Play until you arrive','შეგიძლიათ ნებისმიერ დროს მოხვიდეთ, 19:00 საათამდე.','You can come at any time until 19:00.','blocks','60% 60%'],
 YD='გასეირნება და თამაში სუფთა ჰაერზე, აღმზრდელთან ერთად.',YE='A walk and play in the fresh air with the teacher.';
const DAY={b:[AR,BF,['9:45','10:30','','თავსატეხი','Puzzles','წყალი, ქვიშა, ცომი და ხის თავსატეხები პატარა ხელებისთვის.','Water, sand, dough and wooden puzzles for small hands.','sorter','60% 40%'],['10:30','12:00','out','ეზო','Outdoors',YD,YE,'yard','50% 60%'],['12:00','12:45','','სიმღერა','Songs','სიმღერები და მოკლე ზღაპრები სადილამდე.','Songs and short stories before lunch.','xylo','50% 60%'],LU,['13:30','16:00','nap','ძილი','Sleep','ყველას თავისი საწოლი აქვს. აღმზრდელი ოთახში რჩება.','Every child has their own bed. A teacher stays in the room.','bear','50% 78%'],SN,O2,PL],
 u:[AR,BF,['9:45','10:45','','ხატვა და ძერწვა','Drawing','ხატვა, ძერწვა და აპლიკაცია, პატარა ჯგუფებად.','Drawing, modelling and paper craft in small groups.','marker','40% 50%'],['10:45','12:00','out','ეზო','Outdoors',YD,YE,'yard','50% 60%'],['12:00','12:45','','მუსიკა','Music','სიმღერა, ცეკვა და პატარა ინსტრუმენტები.','Singing, dancing and small instruments.','xylo','50% 60%'],LU,['13:30','15:30','nap','ძილი','Sleep','ყველას თავისი საწოლი აქვს. აღმზრდელი ოთახში რჩება.','Every child has their own bed. A teacher stays in the room.','bear','50% 78%'],['15:30','16:00','','','Quiet play','წყნარი თამაში, სანამ ყველა გაიღვიძებს.','Quiet play until everyone is awake.','animals','50% 60%'],SN,O2,PL],
 f:[AR,BF,['9:45','11:00','','მეცადინეობა','Group activity','ექსპერიმენტები, დათვლა და დაკვირვება ბუნებაზე.','Experiments, counting and watching nature.','tower','40% 50%'],['11:00','12:15','out','ეზო','Outdoors',YD,YE,'yard','50% 60%'],['12:15','12:45','','','Story','აღმზრდელი ზღაპარს კითხულობს, მერე ერთად ვსაუბრობთ.','The teacher reads a story, then we talk about it.','book','50% 50%'],LU,['13:30','14:45','nap','დასვენება','Rest','ვისაც უნდა, იძინებს, დანარჩენები წყნარად ისვენებენ.','Those who want to sleep, sleep. The others rest quietly.','bear','50% 78%'],['14:45','16:00','','სახელოსნო','Workshop','საღებავები, ქაღალდი და ხის ნაჭრები.','Paint, paper and pieces of wood.','trays','40% 70%'],SN,O2,PL],
 m:[AR,BF,['9:45','11:15','','ასოები და რიცხვები','Letters and numbers','ქართული ასოები, დათვლა და ფანქრის სწორად დაჭერა.','Georgian letters, counting and holding a pencil well.','box','50% 75%'],['11:15','12:15','out','ეზო','Outdoors',YD,YE,'yard','50% 60%'],['12:15','12:45','','','Reading','ბავშვები პირველ სიტყვებს კითხულობენ და ზღაპარს უსმენენ.','The children read their first words and listen to a story.','book','50% 50%'],LU,['13:30','14:15','nap','დასვენება','Rest','წყნარი დრო წიგნებთან ან საწოლში.','Quiet time with books or in bed.','bear','50% 78%'],['14:15','16:00','','პროექტი და თამაში','Projects and play','ბავშვები ერთად აშენებენ, ხატავენ და საქმეს ბოლომდე მიჰყვებიან.','The children build and draw together and finish what they start.','lego','55% 70%'],SN,O2,PL]};
/* short blocks have no room for a label: their full names are only in the text */
const LONG={'Quiet play':'წყნარი თამაში',Story:'ზღაპარი',Reading:'კითხვა'};
const bks=$('[data-bks]');if(bks){const rng=$('[data-rng]'),ph=$('[data-dph]'),live0=now.getDay()%6&&now.getHours()*60+now.getMinutes();let live=live0>=510&&live0<1140,m=live?Math.floor(live0/15)*15:615,last='';
 const list=()=>DAY[S.g],at=()=>{const l=list(),i=l.findIndex(x=>m>=t2(x[0])&&m<t2(x[1]));return i<0?l.length:i};
 ph.innerHTML=['coats','porridge','sorter','marker','tower','box','yard','xylo','book','soup','bear','animals','trays','lego','yog','blocks','hands'].map(n=>`<img src="${root}img/${n}.webp" data-n="${n}" alt="" loading="lazy" decoding="async">`).join('');
 const show=()=>{const l=list(),i=at(),x=l[i],g=grp();$$('.bk',bks).forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});rng.value=m;
  const name=x?K.t(x[3]||LONG[x[4]],x[4]):K.t('სახლში','Home time');rng.setAttribute('aria-valuetext',t3(m)+', '+name);
  $('[data-clk]').textContent=t3(m);$('[data-now]').textContent=live&&m===Math.floor(live0/15)*15?K.t('ახლა','right now'):x?`${x[0]}–${x[1]}`:K.t('ბაღი იკეტება','we close');
  $('[data-dn]').textContent=name;$('[data-dd]').textContent=x?K.t(x[5],x[6]):K.t('ბავშვი მიჰყავს მხოლოდ მას, ვისაც თქვენ სიაში ჩაწერთ.','Only the people on your list can collect your child.');
  $('[data-df]').innerHTML=(x&&x[9]!==undefined?row(K.t(WN[wd],WNE[wd]),dish(x[9])):row(K.t('ჯგუფში','In the group'),K.t(`${g[4]} ბავშვამდე`,`up to ${g[4]} children`)))+row(K.t('აღმზრდელი','Teachers'),K.t(`${g[7]} ჯგუფზე`,`${g[7]} per group`));
  const p=x?x[7]:'hands',im=$(`[data-n="${p}"]`,ph);im.style.objectPosition=x?x[8]:'50% 30%';if(p!==last){$$('img',ph).forEach(e=>e.classList.toggle('on',e===im));last=p}};
 dayDraw=()=>{const l=list(),a=x=>(t2(x[0])-510)/630,b=x=>(t2(x[1])-t2(x[0]))/630;
  if(bks.children.length!==l.length)bks.innerHTML=l.map((_,i)=>`<button type="button" data-i="${i}"></button>`).join('');
  l.forEach((x,i)=>{const e=bks.children[i];e.className='bk '+x[2];e.style.cssText=`--a:${a(x)};--b:${b(x)}`;e.textContent=x[2]==='eat'||!x[3]?'':K.t(x[3],x[4]);if(x[2]==='eat')e.dataset.l=K.t(x[3],x[4]);else delete e.dataset.l;e.setAttribute('aria-label',`${x[0]}, ${K.t(x[3]||LONG[x[4]],x[4])}`)});
  $$('[name=dg]').forEach(e=>e.checked=e.value===S.g);$('[data-dgn]').textContent=nm(grp());if(seg)seg.mv();show()};
 let seg=null;seg=L.seg($('.ages .seg'),v=>{S.g=v;S.t=1;save();draw()});
 rng.addEventListener('input',()=>{m=+rng.value;show()});
 bks.addEventListener('click',e=>{const b=e.target.closest('.bk');if(b){m=t2(list()[b.dataset.i][0]);show()}})}
/* the visit form */
const f=$('#f');if(f){K.onLang(()=>{$('#dy').innerHTML=days.map(d=>`<label><input type="radio" name="day" value="${iso(d)}"${iso(d)===S.d?' checked':''} aria-label="${L.date(d)}"><span><small>${K.t(WS[d.getDay()],WE[d.getDay()])}</small><b>${d.getDate()}</b><small>${K.t(M[d.getMonth()].slice(0,3),ME[d.getMonth()].slice(0,3))}</small></span></label>`).join('');$('#tm').innerHTML=TM.map(t=>`<label><input type="radio" name="time" value="${t}"${t===vt?' checked':''}><span>${t}</span></label>`).join('')});
 $('#tm').addEventListener('change',e=>vt=e.target.value);
 f.addEventListener('submit',e=>{e.preventDefault();const g=grp(),x=exact(),n=$('#nm').value.trim(),p=$('#ph').value.trim(),c=($('#cm')?.value||'').trim(),B1=B[S.br];
  K.message({to:'MiU MiU',text:K.t(`გამარჯობა! მინდა ბაღის ნახვა.\nფილიალი: ${B1[0]}, ${B1[2]}\nვიზიტი: ${L.date(vday())}, ${vt}${S.t?`\nჯგუფი: ${g[1]}, ${g[8]}${x?` (ბავშვი ${age(x.a)} იქნება)\nდაწყება: ${mon(S.st)}`:''}\nსაფასური: ${fee(g)} ₾ თვეში, ${hrs()}`:''}${c?'\n'+c:''}\n${n}, ${p}`,`Hello! I would like to visit the kindergarten.\nBranch: ${B1[1]}, ${B1[3]}\nVisit: ${L.date(vday())}, ${vt}${S.t?`\nGroup: ${g[2]}, ${g[9]}${x?` (my child will be ${age(x.a)})\nStart: ${mon(S.st)}`:''}\nFee: ${fee(g)} ₾ a month, ${hrs()}`:''}${c?'\n'+c:''}\n${n}, ${p}`)})})}
/* every choice on the page goes into one place */
document.addEventListener('change',e=>{const n=e.target.name,v=e.target.value;if(['br','vb','db'].includes(n))S.br=v;else if(['dd','day'].includes(n))S.d=v;else if(n==='h'){S.h=v;S.t=1;const r=calc();if(r.g)S.g=r.g[0]}else if(['st','bm','by'].includes(n)){if(n==='st')S.st=+v;else{const q=e.target.closest('[data-quick]');S.b=+$('[name=by]',q).value*12+ +$('[name=bm]',q).value}S.t=1;const r=calc();if(r.g)S.g=r.g[0]}else return;save();draw()});
document.addEventListener('click',e=>{const q=e.target.closest('[data-first]'),b=e.target.closest('[data-branch]'),v=e.target.closest('[data-visit]');
 if(q){S.st=+q.dataset.first;S.t=1;const r=calc();if(r.g)S.g=r.g[0];save();opts();draw();$('[name=st]')?.focus()}else if(b){S.br=b.dataset.branch;save();draw()}else if(v){S.t=1;if(v.closest('[data-res],[data-quick]')){const r=calc();if(r.g)S.g=r.g[0]}save();draw()}});
/* menu panel: a modal dialog, so Escape and focus work by themselves */
const mn=$('.menu'),mb=$('.mb');mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded',true)});$('.mx',mn).addEventListener('click',()=>mn.close());mn.addEventListener('click',e=>{if(e.target===mn)mn.close()});mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded',false);mb.focus()});
const H=['8:30','19:00'];L.status({mon:H,tue:H,wed:H,thu:H,fri:H,sat:null,sun:null});
K.onLang(()=>{opts();draw()});
/* day page: one group at a time on the phone, today's row in the menu */
const tt=$('[data-tt]');if(tt){const set=v=>{tt.dataset.tt=v;$$('[name=tg]').forEach(e=>e.checked=e.value===v)};set(S.g);$$('[name=tg]').forEach(e=>e.addEventListener('change',()=>set(e.value)));const r=$(`[data-wd="${now.getDay()}"]`);if(r){r.classList.add('me');K.onLang(()=>$('b',r).dataset.me=K.t('დღეს','today'))}}
}

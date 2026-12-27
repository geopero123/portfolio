/* Chemodann Kazbegi: dates, guests and room travel from page to page. */
{
const $=K.$,$$=K.$$,ROOMS=[{"id": "economy", "en": "Economy double", "ka": "ეკონომ ოთახი ორისთვის", "n": 2, "p": 170}, {"id": "twin", "en": "Twin with mountain view", "ka": "ოთახი ორი საწოლით, მთის ხედით", "n": 2, "p": 200}, {"id": "balcony", "en": "Double with balcony", "ka": "ოთახი ორისთვის, აივნით", "n": 2, "p": 230}, {"id": "view", "en": "Double with mountain view", "ka": "ოთახი ორისთვის, მთის ხედით", "n": 2, "p": 240}, {"id": "triple", "en": "Comfort triple", "ka": "კომფორტ ოთახი სამისთვის", "n": 3, "p": 270}, {"id": "tbalcony", "en": "Triple with balcony", "ka": "ოთახი სამისთვის, აივნით", "n": 3, "p": 290}],nb='\u00a0';
const room=i=>ROOMS.find(r=>r.id===i)||ROOMS[3],gel=x=>Math.round(x)+nb+'₾',rn=r=>K.t(r.ka,r.en);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},add=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((day(b)-day(a))/864e5);
const today=iso(L.now()),ok=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&iso(day(s))===s;
const base=location.pathname.includes('/rooms/')||location.pathname.includes('/kazbegi/')||location.pathname.includes('/contact/')?'../':'';
let S={room:'view',gn:2,arr:add(today,14),dep:add(today,16),plan:'',way:'bus',time:10};
try{const o=JSON.parse(localStorage.getItem('chemodann2')||'{}');for(const k in S)if(typeof o[k]===typeof S[k])S[k]=o[k]}catch(e){}
if(!ok(S.arr)||S.arr<today)S.arr=add(today,14);if(!ok(S.dep)||S.dep<=S.arr||diff(S.arr,S.dep)>30)S.dep=add(S.arr,2);
S.gn=K.clamp(S.gn|0,1,6);S.room=room(S.room).id;
const save=()=>{try{localStorage.setItem('chemodann2',JSON.stringify(S))}catch(e){}};
/* words */
const WD=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MIN=['იანვარში','თებერვალში','მარტში','აპრილში','მაისში','ივნისში','ივლისში','აგვისტოში','სექტემბერში','ოქტომბერში','ნოემბერში','დეკემბერში'];
const ms=m=>K.t(MK[m].slice(0,3),ME[m].slice(0,3)),short=s=>{const d=day(s);return K.t(`${WD[d.getDay()]}, ${d.getDate()} ${ms(d.getMonth())}`,`${WE[d.getDay()]}, ${d.getDate()} ${ms(d.getMonth())}`)};
const span=(a,b)=>{const x=day(a),y=day(b),same=x.getMonth()===y.getMonth();return K.t(same?`${x.getDate()}-${y.getDate()} ${MK[y.getMonth()]}`:`${x.getDate()} ${MK[x.getMonth()]} - ${y.getDate()} ${MK[y.getMonth()]}`,same?`${x.getDate()} to ${y.getDate()} ${ME[y.getMonth()]}`:`${x.getDate()} ${ME[x.getMonth()]} to ${y.getDate()} ${ME[y.getMonth()]}`)};
const nights=n=>K.t(n+' ღამე',n===1?'1 night':n+' nights'),guests=n=>K.t(n+' სტუმარი',n===1?'1 guest':n+' guests');
const N=()=>diff(S.arr,S.dep),cnt=(r,g=S.gn)=>Math.ceil(g/r.n),sum=(r,n=N())=>r.p*n*cnt(r),two=r=>cnt(r)>1?K.t(`${cnt(r)} ოთახი, `,`${cnt(r)} rooms, `):'';
const set=(k,v)=>{S[k]=v;if(k==='arr'){if(S.dep<=v||diff(v,S.dep)>30)S.dep=add(v,2);S.plan=''}if(k==='dep')S.plan='';save();render()};
const txt=(k,v)=>$$(`[data-o=${k}]`).forEach(e=>e.textContent=v);
const render=()=>{const r=room(S.room),n=N();
 $$('[data-f]').forEach(e=>{const k=e.dataset.f;if(k==='arr')e.min=today;if(k==='dep')e.min=add(S.arr,1);if(e.value!==String(S[k]))e.value=S[k]});
 txt('arr',short(S.arr));txt('dep',short(S.dep));txt('gn',S.gn);txt('room',rn(r));
 txt('when',`${span(S.arr,S.dep)}, ${guests(S.gn)}.`);txt('line',`${two(r)}${span(S.arr,S.dep)}, ${nights(n)}, ${guests(S.gn)}`);
 $$('[data-step]').forEach(e=>{const q=$$('button',e);q[0].disabled=S.gn<=1;q[1].disabled=S.gn>=6});
 $$('[data-o=stay]').forEach(e=>L.num(e,sum(r),gel));
 $$('[data-row]').forEach(e=>{const q=room(e.dataset.row);$('[data-tot]',e).textContent=K.t(`${two(q)}${nights(n)}: ${gel(sum(q))}`,`${gel(sum(q))} for ${two(q)}${nights(n)}`)});
 if(pack)pack();if(trip)trip()};
let pack,trip;
/* controls */
document.addEventListener('change',e=>{const f=e.target.closest('[data-f]');if(!f)return;const k=f.dataset.f;let v=f.value;
 if(k==='arr'&&(!ok(v)||v<today)||k==='dep'&&(!ok(v)||v<=S.arr)){f.value=S[k];return}
 if(k==='dep'&&diff(S.arr,v)>30)v=add(S.arr,30);if(k==='time')v=+v;set(k,v);if(k==='arr')syncMonth()});
$$('.fd input[type=date]').forEach(i=>i.addEventListener('click',()=>{try{i.showPicker()}catch(e){}}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-step] button');if(b)set('gn',K.clamp(S.gn+ +b.dataset.d,1,6));
 const c=e.target.closest('[data-choose]');if(c){set('room',c.dataset.choose);const t=$('#book');if(t){t.scrollIntoView({behavior:K.reduced?'auto':'smooth'});history.replaceState(null,'','#book')}else location.href=base+'contact/#book'}
 const top=e.target.closest('[data-top]');if(top){e.preventDefault();scrollTo({top:0,behavior:K.reduced?'auto':'smooth'})}});
let syncMonth=()=>{};
/* pack for your days: month and wishes give the plan, the list and the price */
if($('#days')){
 const T=[[-2,-11],[-2,-11],[3,-7],[9,-3],[14,3],[18,5],[20,8],[20,8],[16,4],[11,0],[4,-4],[0,-9]];/* average day and night, en.wikipedia.org/wiki/Stepantsminda */
 const A=[{id:'gergeti',m:[0,1,2,3,4,5,6,7,8,9,10,11],img:'gergeti',e:'Walk up to Gergeti Trinity Church',k:'გერგეტის სამებამდე ფეხით',te:'60 to 75 minutes up from the village',tk:'დაბიდან აღმართზე 60-75 წუთი',ce:'60 to 75 min up',ck:'აღმართზე 60-75 წთ',pe:'Gergeti walk',pk:'გერგეტი'},
 {id:'ski',m:[11,0,1,2],img:'ski',e:'Ski day in Gudauri',k:'თხილამურები გუდაურში',te:'32 km by road, or by cable car from Kobi',tk:'გზით 32 კმ, ან საბაგიროთი კობიდან',ce:'32 km, or cable car',ck:'32 კმ ან საბაგირო',pe:'skiing in Gudauri',pk:'თხილამურები გუდაურში',s:['Dec to Mar','დეკემბერი-მარტი']},
 {id:'juta',m:[5,6,7,8,9],img:'juta',e:'Juta and the Chaukhi peaks',k:'ჯუთა და ჭაუხის მასივი',te:'20 km, the last 2.6 km on foot',tk:'20 კმ, ბოლო 2,6 კმ ფეხით',ce:'20 km by car',ck:'მანქანით 20 კმ',pe:'Juta',pk:'ჯუთა',s:['Jun to Oct','ივნისი-ოქტომბერი']},
 {id:'truso',m:[4,5,6,7,8,9],img:'truso',e:'Truso valley and its springs',k:'თრუსოს ხეობა და მინერალური წყაროები',te:'Turn off at Kobi, 17 km. Bring your passport',tk:'გადასახვევი კობთან, 17 კმ. პასპორტი იქონიეთ',ce:'17 km to the turn',ck:'გადასახვევამდე 17 კმ',pe:'Truso',pk:'თრუსო',s:['May to Oct','მაისი-ოქტომბერი']},
 {id:'rest',m:[0,1,2,3,4,5,6,7,8,9,10,11],img:'evening',e:'A slow day at the guesthouse',k:'წყნარი დღე სასტუმრო სახლში',te:'Breakfast until 10:00, then the terrace or the village',tk:'საუზმე 10:00-მდე, მერე ტერასა ან დაბაში გასეირნება',ce:'no plans',ck:'გეგმების გარეშე',pe:'rest',pk:'დასვენება'}];
 const I={jacket:['Rain jacket','საწვიმარი ქურთუკი'],wjacket:['Winter jacket','ზამთრის ქურთუკი'],sweater:['Warm sweater','თბილი სვიტერი'],boots:['Walking boots','სალაშქრო ფეხსაცმელი'],wboots:['Warm, dry boots','თბილი ფეხსაცმელი'],hat:['Warm hat','თბილი ქუდი'],gloves:['Gloves','ხელთათმანი'],skigloves:['Ski gloves','თხილამურის ხელთათმანი'],goggles:['Ski goggles','თხილამურის სათვალე'],backpack:['Small backpack','პატარა ზურგჩანთა'],bottle:['Water bottle','წყლის ბოთლი'],glasses:['Sunglasses','მზის სათვალე'],socks:['Warm socks','თბილი წინდები'],book:['A book','წიგნი']},pic=i=>({wjacket:'jacket',wboots:'boots'})[i]||i;
 let M=day(S.arr).getMonth(),W=new Set([0,1,2,11].includes(M)?['gergeti','ski']:[5,6,7,8,9].includes(M)?['gergeti','juta']:['gergeti','rest']);
 syncMonth=()=>{M=day(S.arr).getMonth();pack()};
 const start=()=>{const a=day(S.arr);let s=S.arr;if(a.getMonth()!==M){const d=day(today);let y=d.getFullYear();s=iso(new Date(y,M,10));if(M===d.getMonth()&&s<today)s=add(today,3);if(s<today||day(s).getMonth()!==M)s=iso(new Date(y+1,M,10))}
  if(W.has('ski')&&M===11&&day(s).getDate()<20)s=iso(new Date(day(s).getFullYear(),11,20));return s};
 const list=()=>{const w=x=>W.has(x),cold=[0,1,2,3,10,11].includes(M),mild=[4,8,9].includes(M),walk=w('gergeti')||w('juta')||w('truso'),o=[cold?'wjacket':'jacket','sweater'];
  if(w('ski'))o.push('goggles','skigloves');if(walk)o.push(cold?'wboots':'boots');if(cold||mild)o.push('hat');if(cold&&!w('ski'))o.push('gloves');
  if(walk)o.push('backpack');if(cold)o.push('socks');if(!cold||!w('ski'))o.push('glasses');
  for(const x of['bottle','book','socks','backpack','boots','glasses','hat'])if(!o.includes(x)&&!(x==='boots'&&o.includes('wboots')))o.push(x);return o.slice(0,8)};
 let last='',P={};
 pack=()=>{for(const a of A)if(!a.m.includes(M))W.delete(a.id);if(!W.size)W.add('rest');
  $$('[name=mon]').forEach(e=>e.checked=+e.value===M);
  $$('[name=act]').forEach(e=>{const a=A.find(x=>x.id===e.value),y=a.m.includes(M);e.disabled=!y;e.checked=W.has(a.id);$('small',e.parentElement).textContent=y?K.t(a.ck,a.ce):K.t(...[...a.s].reverse())});
  const D=A.filter(a=>W.has(a.id)),s=start(),n=D.length+1,r=room(S.room),L1=[{img:'lake',e:'Arrive from Tbilisi',k:'ჩამოსვლა თბილისიდან',te:'About 3 hours, past the Zhinvali lake. Rooms from 14:00',tk:'დაახლოებით 3 საათი, ჟინვალის გავლით. ოთახი 14:00-დან'},...D,{img:'breakfast',e:'Breakfast and goodbye',k:'საუზმე და გამგზავრება',te:'Buffet from 8:00, check-out by 12:00',tk:'საუზმე 8:00-დან, გასვლა 12:00 საათამდე'}];
  P={arr:s,dep:add(s,n),plan:D.map(a=>a.id).join(',')};
  const h=L1.map((a,i)=>`<li><span class="dp"><img src="img/${a.img}.webp" alt="" width="300" height="200"></span><span class="dt"><small>${short(add(s,i))}</small><b>${K.t(a.k,a.e)}</b><small>${K.t(a.tk,a.te)}</small></span></li>`).join('');
  if(h!==last){last=h;$('#days').innerHTML=h;
   $('#pkh').textContent=K.t(`${MIN[M]} ჩააწყვეთ`,`In the suitcase for ${ME[M]}`);const f=x=>(x<0?'\u2212'+-x:x)+'°';$('#pkw').textContent=K.t(`დღისით ${f(T[M][0])}, ღამით ${f(T[M][1])}`,`${f(T[M][0])} by day, ${f(T[M][1])} at night`);
   $('#things').innerHTML=list().map(i=>`<li><img src="img/i-${pic(i)}.webp" alt="" width="320" height="320"><span>${K.t(I[i][1],I[i][0])}</span></li>`).join('')}
  $('#pfd').textContent=span(P.arr,P.dep);$('#pfn').textContent=`${two(r)}${nights(n)}, ${guests(S.gn)}`;L.num($('#pft'),sum(r,n),gel)};
 document.addEventListener('change',e=>{if(e.target.name==='mon'){M=+e.target.value;pack()}if(e.target.name==='act'){e.target.checked?W.add(e.target.value):W.delete(e.target.value);pack()}});
 $('#pgo').addEventListener('click',()=>{Object.assign(S,P);save();render()});
 window._acts=A}
const PN={gergeti:['გერგეტი','walk to Gergeti'],ski:['თხილამურები გუდაურში','skiing in Gudauri'],juta:['ჯუთა','Juta'],truso:['თრუსო','Truso'],rest:['დასვენება','rest']};
/* arrival planner on the page about Kazbegi */
if($('#trip')){const WAYS=[{"id": "bus", "en": "Minibus from Didube", "ka": "მიკროავტობუსი დიდუბიდან", "se": "About once an hour in the daytime, less often in winter", "sk": "დღისით დაახლოებით საათში ერთხელ, ზამთარში უფრო იშვიათად", "p": 20, "per": 1, "min": 195, "de": "3 to 3.5 h", "dk": "3-3,5 სთ", "fen": "From Didube bus station. Pay the driver in cash.", "fka": "დიდუბის ავტოსადგურიდან. მძღოლს ნაღდი ფულით უხდით."}, {"id": "seat", "en": "Shared taxi from Didube", "ka": "საზიარო ტაქსი დიდუბიდან", "se": "Leaves when it is full", "sk": "გადის, როცა შეივსება", "p": 50, "per": 1, "min": 180, "de": "about 3 h", "dk": "დაახლ. 3 სთ", "fen": "From Didube. It leaves when all seats are taken.", "fka": "დიდუბიდან. გადის, როცა ყველა ადგილი შეივსება."}, {"id": "car", "en": "Private driver", "ka": "კერძო მძღოლი", "se": "From your door, with stops on the way", "sk": "თქვენი მისამართიდან, გზაში გაჩერებებით", "p": 210, "per": 0, "min": 190, "de": "about 3 h", "dk": "დაახლ. 3 სთ", "fen": "From your address in Tbilisi. Every stop adds a little time.", "fka": "თქვენი მისამართიდან თბილისში. ყოველი გაჩერება დროს ცოტათი გაზრდის."}, {"id": "air", "en": "We collect you at the airport", "ka": "აეროპორტში ჩვენ დაგხვდებით", "se": "Tbilisi airport, about 177 km", "sk": "თბილისის აეროპორტი, დაახლოებით 177 კმ", "p": 250, "per": 0, "min": 205, "de": "about 3.5 h", "dk": "დაახლ. 3,5 სთ", "fen": "From Tbilisi airport. Send us your flight number.", "fka": "თბილისის აეროპორტიდან. მოგვწერეთ რეისის ნომერი."}, {"id": "own", "en": "Your own car", "ka": "თქვენი მანქანით", "se": "152 km, free parking at the guesthouse", "sk": "152 კმ, სასტუმრო სახლთან პარკინგი უფასოა", "p": 0, "per": 0, "min": 185, "de": "about 3 h", "dk": "დაახლ. 3 სთ", "fen": "From Tbilisi, on the Georgian Military Road.", "fka": "თბილისიდან, საქართველოს სამხედრო გზით."}];
 const hm=m=>`${m/60%24|0}:${String(Math.round(m%60)).padStart(2,'0')}`;
 trip=()=>{const w=WAYS.find(x=>x.id===S.way)||WAYS[0],dep=S.time*60,arr=dep+w.min,c=w.per?w.p*S.gn:w.p,r=room(S.room);
  $$('[name=way]').forEach(e=>e.checked=e.value===w.id);
  $('#t1').textContent=hm(dep);$('#t2').textContent=hm(arr);$('#t3').textContent=hm(Math.max(840,arr));
  $('#s1').textContent=K.t(w.fka,w.fen);
  $('#s2').textContent=w.id==='own'?K.t('სასტუმრო სახლთან გააჩერეთ, პარკინგი უფასოა.','Park at the guesthouse, it is free.'):w.id==='bus'?K.t('გაჩერდება დაბის ცენტრში, ჩვენამდე დაახლოებით 250 მეტრია.','It stops in the centre. We are about 250 m away.'):K.t('მანქანა ტაბიძის 21-მდე მოგიყვანთ.','The car brings you to Tabidze 21.');
  $('#s3').textContent=arr<840?K.t('ადრე ჩამოხვედით? ბარგი ჩვენთან დატოვეთ, მცირე საფასურად.','Here early? Leave your bags with us for a small charge.'):arr>=1200?K.t('20:00-ის შემდეგ თუ ჩამოდიხართ, წინასწარ გვითხარით.','Coming after 20:00? Tell us beforehand.'):K.t('ოთახი უკვე მზადაა.','Your room is ready when you arrive.');
  $('#t4').textContent=c?gel(c):K.t('საწვავი','fuel only');$('#s4').textContent=c?(w.per?guests(S.gn):K.t('მთელი მანქანა','for the whole car')):K.t('პარკინგი უფასოა','parking is free');
  const late=S.time>=17&&w.id==='bus';$('#late').hidden=!late};
 document.addEventListener('change',e=>{if(e.target.name==='way')set('way',e.target.value)})}
/* phone menu */
const mn=$('dialog.menu'),mb=$('.mb');mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});$('.mx',mn).addEventListener('click',()=>mn.close());mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('a'))mn.close()});mn.addEventListener('close',()=>mb.setAttribute('aria-expanded','false'));matchMedia('(min-width:1121px)').addEventListener('change',e=>e.matches&&mn.open&&mn.close());
/* the request */
$$('#f').forEach(f=>{const er=$('.err',f);
 f.addEventListener('input',e=>{if(e.target.value.trim())e.target.removeAttribute('aria-invalid')});
 f.addEventListener('submit',e=>{e.preventDefault();const v=n=>f.elements[n]?f.elements[n].value.trim():'',bad=['name','phone'].filter(n=>!v(n)||n==='phone'&&v(n).replace(/\D/g,'').length<6);
  ['name','phone'].forEach(n=>f.elements[n].toggleAttribute('aria-invalid',false));
  if(bad.length){bad.forEach(n=>f.elements[n].setAttribute('aria-invalid','true'));er.hidden=false;er.textContent=K.t(bad[0]==='name'?'მიუთითეთ სახელი, რომ გიპასუხოთ.':'მიუთითეთ სწორი ტელეფონის ნომერი.',bad[0]==='name'?'Please add your name so we can reply.':'Please add a phone number we can reach.');f.elements[bad[0]].focus();return}
  er.hidden=true;const r=room(S.room),pl=S.plan?S.plan.split(',').map(i=>PN[i]?K.t(...PN[i]):'').filter(Boolean).join(', '):'',who=[v('name'),v('phone')].join(', ');
  const ka=['გამარჯობა! მინდა ოთახის დაჯავშნა.',`ოთახი: ${rn(r)}${cnt(r)>1?`, ${cnt(r)} ოთახი`:''}`,`თარიღები: ${span(S.arr,S.dep)}, ${nights(N())}, ${guests(S.gn)}`,`ჯამი საიტზე: ${gel(sum(r))}`,pl&&`გვინდა: ${pl}`,v('note'),who],en=['Hello! I would like to book a room.',`Room: ${rn(r)}${cnt(r)>1?`, ${cnt(r)} rooms`:''}`,`Dates: ${span(S.arr,S.dep)}, ${nights(N())}, ${guests(S.gn)}`,`Total on the website: ${gel(sum(r))}`,pl&&`We would like: ${pl}`,v('note'),who];
  K.message({to:'Chemodann Kazbegi',text:K.t(ka,en).filter(Boolean).join('\n')})})});
K.onLang(()=>{$$('option[data-ka]').forEach(o=>{o._e??=o.textContent;o.textContent=K.t(o.dataset.ka,o._e)});render()});
}

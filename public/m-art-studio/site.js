/* M Art studio: groups, sample prices, the booking form. Shared by all pages. */
{
const $=K.$,$$=K.$$,t=K.t;
const M=window.M={};
/* who comes */
M.age={a1:['ბავშვი, 6–9','Child, 6 to 9'],a2:['ბავშვი, 10–13','Child, 10 to 13'],a3:['მოზარდი, 14–17','Teenager, 14 to 17'],a4:['უფროსი, 18+','Adult, 18+']};
M.exp={e0:['დამწყები','Beginner'],e1:['ცოტა უხატავს','Has drawn a bit'],e2:['ხშირად ხატავს','Draws often']};
/* m1, m2: month at one / two lessons a week. d: weekday and start (sample timetable) */
M.c={
 kids:{n:['საბავშვო ჯგუფი','Children’s group'],m1:120,m2:210,min:60,max:8,ages:['a1'],d:[[2,'17:00'],[6,'15:00']]},
 draw:{n:['ხატვა','Drawing'],m1:140,m2:240,min:90,max:10,ages:['a2','a3','a4'],d:[[3,'17:00'],[6,'16:00']]},
 water:{n:['აკვარელი','Watercolour'],m1:150,m2:260,min:90,max:8,ages:['a2','a3','a4'],d:[[3,'18:45'],[5,'17:00']]},
 oil:{n:['ზეთის ფერწერა','Oil painting'],m1:180,m2:320,min:120,max:8,ages:['a3','a4'],d:[[4,'18:30'],[6,'17:30']]},
 master:{n:['მასტერკლასი','Masterclass'],once:85,min:180,max:10,ages:['a3','a4'],d:[[5,'18:45']]}
};
M.trial=30;
M.name=k=>t(...M.c[k].n);
M.price=(k,w)=>M.c[k].once||M.c[k]['m'+w];
M.dur=k=>{const m=M.c[k].min;return m%60?t(m+' წუთი',m+' minutes'):t(m/60+' საათი',m/60===1?'1 hour':m/60+' hours')};
/* which group suits: a child under ten always the children's one, beginners start with drawing */
M.pick=(a,e)=>a==='a1'?'kids':e==='e0'?'draw':a==='a2'?'water':'oil';
const WD=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const WL=['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'];
const MO=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],MS=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],ME=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
M.dates=(k,n=4)=>{const r=[];for(let i=1;r.length<n&&i<60;i++){const d=L.now();d.setDate(d.getDate()+i);/* closed over New Year and Christmas */const x=(d.getMonth()+1)*100+d.getDate();if(x>1230||x<103||x===107)continue;const h=M.c[k].d.find(x=>x[0]===d.getDay());if(h)r.push({d,h:h[1]})}return r};
M.day=x=>t(`${WL[x.d.getDay()]}, ${x.d.getDate()} ${MO[x.d.getMonth()]}, ${x.h}`,`${WE[x.d.getDay()]}, ${x.d.getDate()} ${ME[x.d.getMonth()]}, ${x.h}`);
/* the choice travels between the parts of a page and between pages */
M.st={a:'a4',e:'e0',w:'2',c:'draw'};
try{Object.assign(M.st,JSON.parse(sessionStorage.getItem('m-art')||'{}'))}catch(e){}
if(!M.c[M.st.c]||!M.age[M.st.a]||!M.exp[M.st.e])M.st={a:'a4',e:'e0',w:'2',c:'draw'};
const subs=[];M.on=f=>{subs.push(f);K.onLang(f)};
M.set=o=>{Object.assign(M.st,o);const s=M.st;if(!M.c[s.c].ages.includes(s.a)){if(o.c)s.a=M.c[s.c].ages[M.c[s.c].ages.length-1];else s.c=M.pick(s.a,s.e)}
 try{sessionStorage.setItem('m-art',JSON.stringify(s))}catch(e){}subs.forEach(f=>f())};
M.opts=(el,o,v,only)=>{el.innerHTML=Object.keys(o).filter(k=>!only||only.includes(k)).map(k=>`<option value="${k}"${k===v?' selected':''}>${t(...(o[k].n||o[k]))}</option>`).join('')};
/* links that carry a course: ?c=oil */
try{const q=new URLSearchParams(location.search).get('c');if(M.c[q])M.set({c:q})}catch(e){}

/* menu on the phone */
const mb=$('.mb'),menu=$('.menu');
if(mb){const lab=()=>mb.setAttribute('aria-label',menu.hidden?t('მენიუს გახსნა','Open the menu'):t('მენიუს დახურვა','Close the menu'));
 const set=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';lab();if(o)$('a',menu).focus()};
 mb.addEventListener('click',()=>set(menu.hidden));K.onLang(lab);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){set(false);mb.focus()}
  if(e.key==='Tab'&&!menu.hidden){const f=[mb,...$$('a',menu)],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();mb.focus()}}});
 $$('a',menu).forEach(a=>a.addEventListener('click',()=>set(false)));
 matchMedia('(min-width:1181px)').addEventListener('change',e=>e.matches&&set(false))}

/* booking form */
const f=$('#f');
if(f){const q=n=>f.elements[n];let k=0,ds=[];const box=$('[data-days]',f);
 const draw=()=>{const s=M.st;M.opts(q('age'),M.age,s.a);M.opts(q('course'),M.c,s.c,Object.keys(M.c).filter(x=>M.c[x].ages.includes(s.a)));if(q('exp'))M.opts(q('exp'),M.exp,s.e);
  if(q('week')){[...q('week')].forEach(r=>{r.checked=r.value===s.w;r.closest('fieldset').hidden=!!M.c[s.c].once})}
  ds=M.dates(s.c,innerWidth<761?3:4);if(k>=ds.length)k=0;
  box.innerHTML=ds.map((x,i)=>`<label><input type="radio" name="day" value="${i}"${i===k?' checked':''} aria-label="${M.day(x)}"><span><small>${t(WD[x.d.getDay()],WE[x.d.getDay()])}, ${x.h}</small>${x.d.getDate()} ${t(MS[x.d.getMonth()],ME[x.d.getMonth()])}</span></label>`).join('');
  const o=M.c[s.c].once;
  $('[data-paytext]',f).textContent=o?t('მასტერკლასი, 3 საათი, მასალებით','Masterclass, 3 hours, materials included'):t(`საცდელი გაკვეთილი. მერე ${M.price(s.c,s.w)} ₾ თვეში, კვირაში ${s.w==='1'?'ერთხელ':'ორჯერ'}`,`Trial lesson. Then ${M.price(s.c,s.w)} ₾ a month, ${s.w==='1'?'once':'twice'} a week`);
  $('[data-pay]',f).textContent=(o||M.trial)+' ₾'};
 M.on(draw);let nn=innerWidth<761;addEventListener('resize',()=>{if(innerWidth<761!==nn){nn=!nn;draw()}});
 f.addEventListener('change',e=>{const n=e.target.name,v=e.target.value;if(n==='age')M.set({a:v});else if(n==='course'){k=0;M.set({c:v})}else if(n==='exp')M.set({e:v});else if(n==='week')M.set({w:v});else if(n==='day')k=+v});
 const bad=(el,m)=>{let e=el.parentElement.querySelector('.err');if(!m){el.classList.remove('bad');el.removeAttribute('aria-invalid');e&&e.remove();return}
  el.classList.add('bad');el.setAttribute('aria-invalid','true');if(!e){e=document.createElement('p');e.className='err';e.id='e-'+el.name;el.after(e);el.setAttribute('aria-describedby',e.id)}e.textContent=m};
 ['name','phone'].forEach(n=>q(n).addEventListener('input',()=>bad(q(n))));
 K.onLang(()=>['name','phone'].forEach(n=>bad(q(n))));
 f.addEventListener('submit',e=>{e.preventDefault();const s=M.st,nm=q('name').value.trim(),ph=q('phone').value.trim();
  bad(q('name'),nm?'':t('დაწერეთ სახელი','Please write your name'));bad(q('phone'),ph.replace(/\D/g,'').length>=9?'':t('დაწერეთ ტელეფონის ნომერი, 9 ციფრი','Please write a phone number, at least 9 digits'));
  const w=$('.bad',f);if(w){w.focus();return}
  const o=M.c[s.c].once,ex=q('exp')?t(...M.exp[s.e]):'',note=q('note')?q('note').value.trim():'';
  const text=[t('გამარჯობა! ','Hello! ')+(o?t('მასტერკლასზე ჩაწერა მინდა.','I would like to book the masterclass.'):t('საცდელ გაკვეთილზე ჩაწერა მინდა.','I would like to book a trial lesson.')),
   t('ვინ ისწავლის: ','Who: ')+t(...M.age[s.a])+(ex?', '+ex.toLowerCase():''),
   o?'':t('კურსი: ','Course: ')+M.name(s.c)+t(s.w==='1'?', კვირაში ერთხელ':', კვირაში ორჯერ',s.w==='1'?', once a week':', twice a week'),
   t('დღე: ','Day: ')+M.day(ds[k]),
   t('სახელი: ','Name: ')+nm,t('ტელეფონი: ','Phone: ')+ph,note?t('დამატებით: ','Note: ')+note:''].filter(Boolean).join('\n');
  K.message({to:t('M არტ სტუდია','M Art Studio'),text});
  let d=$('.sent',f);if(!d){d=document.createElement('p');d.className='sent';d.setAttribute('role','status');f.append(d)}
  d._f=()=>d.textContent=t(`${nm}, თქვენი არჩევანი: ${M.name(s.c)}, ${M.day(ds[k])}. რეალურ საიტზე სტუდია დაგირეკავთ და საათს დაგიდასტურებთ.`,`${nm}, your choice: ${M.name(s.c)}, ${M.day(ds[k])}. On the live site the studio would call you to confirm the time.`);d._f()});
}
}

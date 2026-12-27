/* The visit: what, when, how many, what it costs and when each part starts. One state for all four pages. Needs kit.js and live.js. */
{
const $=K.$,$$=K.$$,NB='\u00a0';
/* sample prices (₾) and lengths, one place for the whole site */
const P={tasting:45,table:110,cook:140},DISH=30,ROOM=75,ALONE=120,BR=20,MAX=14;
const NAME={tasting:['მარანი და დეგუსტაცია','Cellar and tasting'],table:['დეგუსტაცია და ვახშამი','Tasting and dinner'],cook:['მასტერკლასი და ვახშამი','Cook and eat']};
const DN={khinkali:['ხინკალი','Khinkali'],khachapuri:['ხაჭაპური','Khachapuri'],bread:['თონის პური','Bread in the tone'],mtsvadi:['მწვადი','Mtsvadi'],churchkhela:['ჩურჩხელა','Churchkhela']};
const TM=['11:00','13:00','15:00','17:00'],T=a=>K.t(a[0],a[1]);
const money=n=>{n=Math.round(n);return(n>=1000?String(n).replace(/(\d)(\d{3})$/,K.t('$1'+NB+'$2','$1,$2')):n)+NB+'₾'};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const people=n=>K.t(n+NB+'სტუმარი',n+NB+(n===1?'guest':'guests')),nts=n=>K.t(n+NB+'ღამე',n+NB+(n===1?'night':'nights'));
const okd=x=>/^\d{4}-\d\d-\d\d$/.test(x||'')&&x>=iso(L.now());
/* state: from the address, else from this visit */
const s={v:'table',d:'',t:'17:00',g:2,n:0,c:['khinkali']};
const take=o=>{if(P[o.v])s.v=o.v;if(okd(o.d))s.d=o.d;if(TM.includes(o.t))s.t=o.t;if(+o.g>0&&+o.g<=MAX)s.g=+o.g|0;if(o.n!=null&&o.n!==''&&+o.n>=0&&+o.n<4)s.n=+o.n|0;const c=(Array.isArray(o.c)?o.c:String(o.c||'').split('.')).filter(k=>DN[k]);if(c.length)s.c=c};
try{take(JSON.parse(sessionStorage.getItem('bk-pro')||'{}'))}catch(e){}
take(Object.fromEntries(new URLSearchParams(location.search)));
const day=(i=0)=>{const[y,m,d]=s.d.split('-').map(Number);return new Date(y,m-1,d+i)};
const clock=m=>`${(m/60|0)%24}:${String(m%60).padStart(2,'0')}`;
const extra=()=>s.v==='cook'?s.c.length-1:0,bed=()=>s.g===1?ALONE:s.g*ROOM;
const total=()=>P[s.v]*s.g+extra()*DISH*s.g+s.n*(bed()+BR*s.g);
/* running order: minutes, name, what happens */
const parts=()=>{const n=s.c.map(k=>T(DN[k])).join(', '),noon=+s.t.split(':')[0]*60+(s.v==='cook'?120+extra()*45:60)<960,meal=noon?K.t('სადილი','Lunch'):K.t('ვახშამი','Dinner');/* the meal is lunch when it starts before 16:00 */
  return s.v==='tasting'?[[20,K.t('მარანი','The cellar'),K.t('ნახავთ, სად კეთდება ღვინო','You see where the wine is made')],[40,K.t('სამი ღვინო','Three wines'),K.t('პურთან, ყველთან და ნიგოზთან ერთად','With bread, cheese and walnuts')]]:
  s.v==='table'?[[30,K.t('მარანი','The cellar'),K.t('ნახავთ, სად კეთდება ღვინო','You see where the wine is made')],[30,K.t('სამი ღვინო','Three wines'),K.t('პატარა ჭიქებით გასინჯავთ','A small glass of each')],[120,meal,K.t('კახური სუფრა მარნის ღვინით','A Kakhetian table with the house wine')]]:
  [[30,K.t('მარანი','The cellar'),K.t('დათვალიერება და დეგუსტაცია','A look round and a tasting')],[90+extra()*45,K.t('სამზარეულო','The kitchen'),K.t('ამზადებთ: ','You make: ')+n],[120,meal,K.t('სუფრაზე თქვენი კერძიც დგას','Your own dish is on the table')]]};
const start=()=>+s.t.split(':')[0]*60,mins=()=>parts().reduce((a,p)=>a+p[0],0),end=()=>clock(start()+mins());
const len=m=>{const h=m/60|0,r=m%60;return[h?K.t(h+NB+'საათი',h+NB+(h===1?'hour':'hours')):'',r?K.t(r+NB+'წუთი',r+NB+'min'):''].filter(Boolean).join(' ')};
const link=o=>{const q={v:s.v,...(s.d?{d:s.d}:{}),t:s.t,g:s.g,...(s.n?{n:s.n}:{}),...(s.v==='cook'?{c:s.c.join('.')}:{}),...o};return new URLSearchParams(q).toString()};
const S=window.S={s,T,NAME,DN,P,L:link,money,people,nts,total,parts,start,clock,end,day,len,extra,bed,MAX,BR,DISH,TM,iso,okd,mins};
/* everything on the page that shows the visit */
const on=[];S.on=f=>on.push(f);
S.all=()=>{try{sessionStorage.setItem('bk-pro',JSON.stringify(s))}catch(e){}
  $$('[data-gn]').forEach(e=>e.textContent=s.g);$$('[data-gt]').forEach(e=>e.textContent=people(s.g));
  $$('[data-g]').forEach(b=>b.disabled=+b.dataset.g<0?s.g<=1:s.g>=MAX);
  $$('[data-day]').forEach(e=>{e.textContent=s.d?L.date(day()):K.t('აირჩიეთ დღე','Choose a day');e.classList.toggle('none',!s.d)});
  $$('select[data-k]').forEach(e=>e.value=s[e.dataset.k]);
  $$('input[data-k]').forEach(e=>e.checked=e.type==='checkbox'?s.c.includes(e.value):String(s[e.dataset.k])===e.value);
  $$('[data-dishes]').forEach(e=>e.hidden=s.v!=='cook');
  $$('[data-total]').forEach(e=>L.num(e,total(),money));
  $$('[data-for]').forEach(e=>e.textContent=K.t(`${people(s.g)}, ${s.n?nts(s.n)+' საუზმით':len(mins())}`,`${people(s.g)}, ${s.n?nts(s.n)+' with breakfast':len(mins())}`));
  $$('[data-each]').forEach(e=>e.textContent=K.t(`${money(total()/s.g)} ერთ სტუმარზე`,`${money(total()/s.g)} a guest`));
  $$('a[data-go]').forEach(a=>{const[p,h]=a.getAttribute('href').split('#'),o=a.dataset.go?Object.fromEntries(new URLSearchParams(a.dataset.go)):{};a.href=p.split('?')[0]+'?'+link(o)+(h?'#'+h:'')});
  on.forEach(f=>f())};
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;const v=e.target.value;
  if(k==='c'){const c=e.target.checked?[...s.c,v]:s.c.filter(x=>x!==v);if(c.length)s.c=Object.keys(DN).filter(x=>c.includes(x));else L.toast(K.t('ერთი კერძი მაინც უნდა დარჩეს','Keep at least one dish'))}
  else s[k]=k==='n'?+v:v;S.all()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){s.g=K.clamp(s.g+ +b.dataset.g,1,MAX);S.all();if(s.g===MAX)L.toast(K.t('14-ზე მეტი ხართ? დაგვირეკეთ','More than 14? Please call us'))}});
}
{
const $=K.$,$$=K.$$,S=window.S,s=S.s;
/* calendar */
const MO=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']],WD=[['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat'],['კვი','Sun']];
let dlg,vy,vm,back;
const grid=()=>{const n=L.now(),t=S.iso(n),days=new Date(vy,vm+1,0).getDate(),off=(new Date(vy,vm,1).getDay()+6)%7;
  $('[data-mt]',dlg).textContent=S.T(MO[vm])+' '+vy;$('[data-mv="-1"]',dlg).disabled=vy===n.getFullYear()&&vm===n.getMonth();$('[data-mv="1"]',dlg).disabled=vy*12+vm>=n.getFullYear()*12+n.getMonth()+11;
  $('.cg',dlg).innerHTML=WD.map(w=>`<span>${S.T(w)}</span>`).join('')+Array.from({length:days},(_,i)=>{const d=new Date(vy,vm,i+1),x=S.iso(d);return`<button type="button" data-d="${x}"${i?'':` style="grid-column:${off+1}"`}${x<t?' disabled':''}${x===s.d?' aria-pressed="true"':''} aria-label="${L.date(d)}">${i+1}</button>`}).join('')};
const open=b=>{back=b;if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';document.body.append(dlg);
    dlg.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const m=e.target.closest('[data-mv]'),d=e.target.closest('[data-d]');if(m){const x=new Date(vy,vm+ +m.dataset.mv,1);vy=x.getFullYear();vm=x.getMonth();grid()}if(d){s.d=d.dataset.d;dlg.close();S.all()}if(e.target.closest('[data-cx]'))dlg.close()});
    dlg.addEventListener('close',()=>back&&back.focus({preventScroll:true}))}
  const d=s.d?S.day():L.now();vy=d.getFullYear();vm=d.getMonth();
  dlg.setAttribute('aria-label',K.t('აირჩიეთ დღე','Choose a day'));
  dlg.innerHTML=`<div><div class="ch"><button type="button" data-mv="-1" aria-label="${K.t('წინა თვე','Earlier month')}"><i></i></button><b data-mt aria-live="polite"></b><button type="button" data-mv="1" aria-label="${K.t('შემდეგი თვე','Later month')}"><i></i></button></div><div class="cg"></div><p>${K.t('სტუმრებს ყოველდღე ვიღებთ, ვიზიტს კი წინასწარ ვათანხმებთ.','We receive guests every day, by arrangement.')}</p><button type="button" class="lk" data-cx>${K.t('დახურვა','Close')}</button></div>`;grid();dlg.showModal()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cal]');if(b)open(b)});
/* the table from above: one plate for each guest, the dishes of the visit in the middle */
const FOOD={tasting:['bread','cheese','nuts'],table:['khachapuri','cheese','mtsvadi','nuts','bread'],cook:['cheese','nuts']},FN={bread:['პური','Bread'],cheese:['ყველი','Cheese'],nuts:['ნიგოზი','Walnuts']};
const tb=$('[data-table]');
if(tb){const src=n=>tb.dataset.table+'t-'+n+'.webp',seat=()=>{const g=s.v==='tasting'?['amber','amber','red']:['amber'];return`<div class="seat"><img class="pl" src="${src('plate')}" alt="" width="260" height="266">${g.map(x=>`<img class="gl" src="${src(x)}" alt="" width="110" height="113">`).join('')}</div>`};
  const rows=$$('.seats',tb),mid=$('.food',tb);let was='';
  S.on(()=>{const a=Math.ceil(s.g/2);tb.style.setProperty('--n',Math.max(2,a));tb.classList.toggle('many',a>4);
    rows.forEach((r,i)=>{const n=i?s.g-a:a;if(r.dataset.v!==s.v){r.innerHTML='';r.dataset.v=s.v}while(r.children.length>n)r.lastChild.remove();while(r.children.length<n)r.insertAdjacentHTML('beforeend',seat())});
    const f=s.v==='cook'?[...s.c,...FOOD.cook.filter(x=>!s.c.includes(x))]:FOOD[s.v],k=f.join();mid.style.setProperty('--f',f.length);
    if(k!==was){was=k;L.flip(mid,()=>{const old=new Map([...mid.children].map(e=>[e.dataset.f,e]));mid.replaceChildren(...f.map(x=>old.get(x)||Object.assign(document.createElement('figure'),{innerHTML:`<img src="${src(x)}" alt="" width="300" height="300"><figcaption></figcaption>`})));[...mid.children].forEach((e,i)=>e.dataset.f=f[i])})}
    $$('figcaption',mid).forEach((e,i)=>e.textContent=S.T(FN[f[i]]||S.DN[f[i]]));
    tb.setAttribute('aria-label',K.t(`სუფრა ზემოდან, ${S.people(s.g)}: `,`The table from above, ${S.people(s.g)}: `)+f.map(x=>S.T(FN[x]||S.DN[x])).join(', '))})}
/* running order drawn to scale */
$$('[data-run]').forEach(o=>S.on(()=>{let m=S.start();const p=S.parts().map(([d,a,b])=>{const h=`<li style="--m:${d}"><time>${S.clock(m)}</time><b>${K.esc(a)}</b><span>${K.esc(b)}</span></li>`;m+=d;return h});
  p.push(s.n?`<li class="end" style="--m:0"><time>${S.clock(m)}</time><b>${K.t('ოთახი','Your room')}</b><span>${K.t('საუზმე 9:00-ზე, გასვლა 10:00-მდე','Breakfast at 9:00, check-out by 10:00')}</span></li>`:`<li class="end" style="--m:0"><time>${S.clock(m)}</time><b>${K.t('დასასრული','The end')}</b><span>${K.t('ან დარჩით ღამით','Or stay the night')}</span></li>`);o.innerHTML=p.join('')}));
/* price lines */
$$('[data-cost]').forEach(o=>S.on(()=>{const c=[[`${S.T(S.NAME[s.v])}, ${S.people(s.g)}`,S.P[s.v]*s.g]];if(S.extra())c.push([K.t('დამატებითი კერძი','Extra dishes'),S.extra()*S.DISH*s.g]);if(s.n)c.push([K.t('ოთახი, ','Room, ')+S.nts(s.n),s.n*S.bed()],[K.t('საუზმე','Breakfast'),s.n*S.BR*s.g]);o.innerHTML=c.map(([a,b])=>`<div><dt>${K.esc(a)}</dt><dd>${S.money(b)}</dd></div>`).join('')}));
/* booking request */
$$('form[data-book]').forEach(f=>f.addEventListener('submit',ev=>{ev.preventDefault();const e=f.elements,l=[K.t('გამარჯობა! ვიზიტის დაჯავშნა მსურს.','Hello! I would like to book a visit.'),K.t('ვიზიტი: ','Visit: ')+S.T(S.NAME[s.v])];
  if(s.v==='cook')l.push(K.t('ვამზადებთ: ','We cook: ')+s.c.map(k=>S.T(S.DN[k])).join(', '));
  l.push(K.t('დღე: ','Day: ')+(s.d?L.date(S.day()):K.t('ჯერ არ ამირჩევია','not chosen yet'))+', '+s.t,K.t('სტუმრები: ','Guests: ')+s.g);
  if(s.n)l.push(K.t('ღამისთევა: ','Staying: ')+S.nts(s.n)+K.t(', საუზმით',', with breakfast'));
  l.push(K.t('საიტზე ნაჩვენები ფასი: ','Price shown on the site: ')+S.money(S.total()));if(e.note&&e.note.value.trim())l.push(e.note.value.trim());l.push(e.name.value.trim()+', '+e.phone.value.trim());
  K.message({to:K.t('ძმები ხუციშვილების ღვინის მარანი','Brothers Khutsishvili Wine Cellar'),text:l.join('\n')})}));
$$('[data-write]').forEach(b=>b.addEventListener('click',()=>K.message({to:K.t('ძმები ხუციშვილების ღვინის მარანი','Brothers Khutsishvili Wine Cellar'),text:K.t('გამარჯობა! მარანში ვიზიტზე მაქვს შეკითხვა.','Hello! I have a question about visiting the cellar.')})));
K.onLang(S.all);
/* photo descriptions follow the language */
K.onLang(()=>$$('img[data-ka]').forEach(i=>{i._en??=i.alt;i.alt=K.t(i.dataset.ka,i._en)}));
/* phone menu */
const m=$('#menu'),mb=$('#mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});$('[data-close]',m).addEventListener('click',()=>m.close());m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()));
}

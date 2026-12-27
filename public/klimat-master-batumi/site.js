/* Klimat Master: menu, room choices, advice under the air picture, points by the sea, visit form. Needs kit.js, live.js, data.js. */
{
const {$,$$,t,s,NB}=S;
/* pictures and page title change with the language */
const ttl=document.title;K.onLang(l=>{document.title=l==='en'?document.body.dataset.titleEn:ttl;$$('[data-alt-alt]').forEach(i=>{if(i._a===undefined)i._a=i.alt;i.alt=l==='en'?i.dataset.altAlt:i._a})});
/* menu */
const mn=$('#menu'),mb=$('#mb');mb.addEventListener('click',()=>{mn.showModal();document.documentElement.style.overflow='hidden'});mn.addEventListener('close',()=>{document.documentElement.style.overflow='';mb.focus({preventScroll:true})});$('[data-close]',mn).addEventListener('click',()=>mn.close());$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.close()));mn.addEventListener('click',e=>{if(e.target===mn)mn.close()});
/* the same room everywhere */
S.bind();$$('[data-sel]').forEach(e=>{const k=e.dataset.sel;e.addEventListener('change',()=>S.set(k,e.value));S.on(()=>{e.value=s[k]})});
/* the unit that fits lights up in the row on the wall */
const li=$$('.units li');if(li.length)S.on(()=>li.forEach(x=>x.classList.toggle('on',+x.dataset.u===S.unit().b)));
/* one plain sentence about what the picture shows */
const adv=$('#adv');if(adv){const f=()=>{const n=S.noise(),q=n<25?t('ჩურჩულზე ჩუმი','quieter than a whisper'):n<30?t('ჩურჩულივით ჩუმი','as quiet as a whisper'):t('ღამით ჩუმად ისმის','a soft sound at night');
 const w=s.m==='cool'?(s.p==='b'?t('გრილი ჰაერი საწოლს ზემოდან უვლის და ოთახს კარიდან ავსებს.','The cool air passes above the bed and fills the room from the door.'):t('გრილი ჰაერი საწოლისკენ მოდის. თუ სიგრილე გაწუხებთ, საწოლის თავზე დაკიდება სჯობს.','The cool air comes towards the bed. If that bothers you, over the bed is better.')):(s.p==='b'?t('თბილი ჰაერი ჯერ საწოლთან ეშვება, აივნის კართან კი უფრო გრილა.','The warm air comes down at the bed first, it stays cooler by the balcony door.'):t('თბილი ჰაერი ცივ კართან ეშვება და იატაკს ათბობს. ზამთრისთვის ეს ადგილი სჯობს.','The warm air comes down at the cold door and warms the floor. For winter this place is better.'));
 adv.innerHTML=`${w} <span>${t('ხმაური','Noise')}: ${q}.</span>`;$('#t24').textContent=s.m==='cool'?t('31°-დან 24°-მდე','From 31° to 24°'):t('14°-დან 22°-მდე','From 14° to 22°')};S.on(f);K.onLang(f)}
/* by the sea: line of text and point on the picture belong together */
const sea=$('.sea');if(sea){const on=i=>$$('[data-d]',sea).forEach(e=>e.classList.toggle('on',e.dataset.d===i));$$('li[data-d]',sea).forEach(e=>['mouseenter','focus','click'].forEach(v=>e.addEventListener(v,()=>on(e.dataset.d))));on('0')}
/* day choices */
const f=$('#f');if(f){
const D=L.days($('#days'),{name:'day',start:1,count:7,skip:[0]}),job=f.elements.job,est=$('#est'),err=$('#err');
const q=new URLSearchParams(location.search);if(q.get('job')&&[...job.options].some(o=>o.value===q.get('job')))job.value=q.get('job');
const PR={inst:[250,1],clean:[80,0],fix:[50,1],tank:[120,1],boil:[450,1]};
const price=()=>{const p=PR[job.value];return p?(p[1]?t(S.gel(p[0])+'-დან','from '+S.gel(p[0])):S.gel(p[0])):S.gel(S.unit().p)};
const draw=()=>{const n=job.value==='new';est.innerHTML=`<b>${price()}</b><span>${n?`${S.btu(S.unit())}, ${S.room()}. <a href="${$('#air')?'#air':document.body.dataset.root+'#air'}">${t('ოთახის შეცვლა','Change room')}</a>`:job.selectedOptions[0].textContent}</span>`};
S.on(draw);K.onLang(draw);job.addEventListener('change',draw);
const bad=(i,m)=>{i.setAttribute('aria-invalid','true');err.textContent=m;err.hidden=false;i.focus()};f.addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid')){e.target.removeAttribute('aria-invalid');err.hidden=true}});
f.addEventListener('submit',e=>{e.preventDefault();const v=n=>f.elements[n]?f.elements[n].value.trim():'';err.hidden=true;$$('[aria-invalid]',f).forEach(x=>x.removeAttribute('aria-invalid'));
 if(v('addr').length<3)return bad(f.elements.addr,t('მიუთითეთ მისამართი, რომ ოსტატმა მოგაგნოთ.','Please give the address so that we can find you.'));
 if(v('name').length<2)return bad(f.elements.name,t('დაგვიწერეთ თქვენი სახელი.','Please tell us your name.'));
 if(v('tel').replace(/\D/g,'').length<9)return bad(f.elements.tel,t('შეამოწმეთ ტელეფონის ნომერი: საჭიროა მინიმუმ 9 ციფრი.','Please check the phone number, it needs at least 9 digits.'));
 const n=job.value==='new',R=f.elements.room.selectedOptions[0].textContent,L1=[t('გამარჯობა! მინდა ოსტატის გამოძახება.','Hello! I would like to book a visit.'),`${t('სამუშაო','Work')}: ${job.selectedOptions[0].textContent}`,`${t('ოთახი','Room')}: ${R}${n?', '+S.room():''}`,n?`${t('სავარაუდოდ','Estimate')}: ${S.btu(S.unit())}, ${price()} ${t('მონტაჟით','installed')}`:`${t('სავარაუდო ფასი','Estimate')}: ${price()}`,`${t('მისამართი','Address')}: ${v('addr')}`,`${t('დღე','Day')}: ${D.text}`,`${t('სახელი','Name')}: ${v('name')}`,`${t('ტელეფონი','Phone')}: ${v('tel')}`];
 if(v('note'))L1.push(v('note'));K.message({to:'Klimat Master',text:L1.join('\n')});done()});
/* what the visitor sees after closing the message */
const done=()=>{let d=$('.sent',f);if(!d){d=document.createElement('p');d.className='sent';d.setAttribute('role','status');f.append(d)}d.innerHTML=t(`<b>მოთხოვნა მზადაა.</b> ვიზიტის დღე: ${D.text}. საათს ტელეფონით შევათანხმებთ.`,`<b>Your request is ready.</b> Day of the visit: ${D.text}. We agree the hour by phone.`)};
}
}

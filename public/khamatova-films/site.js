/* shared by all four pages: the choice (date, city, hours, extras), sample prices, calendar, menu, form */
{
const $=K.$,$$=K.$$,t=K.t;
const M=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const day=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const F=window.F={};
F.short=d=>t(`${d.getDate()} ${M[d.getMonth()]}`,`${d.getDate()} ${ME[d.getMonth()]}`);
F.full=d=>L.date(d)+(d.getFullYear()!==L.now().getFullYear()?t(', ',' ')+d.getFullYear():'');
F.gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾';
F.clock=h=>{const m=Math.round(h*60);return `${m/60|0}:${String(m%60).padStart(2,'0')}`};
F.hrs=n=>String(n).replace('.5',t(',5','.5'));
/* sample prices */
F.P={base:800,hour:110,cam2:90,drone:250,len:{5:0,20:300,40:600},weeks:{5:4,20:6,40:8}};
F.price=s=>F.P.base+(s.to-s.from-4)*F.P.hour+(s.cam2?(s.to-s.from)*F.P.cam2:0)+(s.drone?F.P.drone:0)+F.P.len[s.len];
/* sunset for the date and city, clock of Georgia (UTC+4) */
F.sunset=(d,city)=>{const la=city==='tb'?41.72:41.65,lo=city==='tb'?44.79:41.64,r=Math.PI/180,n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1+.75);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g);
  const ha=Math.acos(Math.cos(90.833*r)/(Math.cos(la*r)*Math.cos(de))-Math.tan(la*r)*Math.tan(de))/r;return(720-4*(lo-ha)-eq)/60+4};
/* the choice, kept while the visitor moves between the pages */
const today=L.now();today.setHours(0,0,0,0);
const first=()=>{let d=day(today,160);while(d.getDay()!==6)d=day(d,1);return d};
const s=F.s={date:first(),city:'ba',from:14,to:22,cam2:false,drone:false,len:5};
try{const o=JSON.parse(sessionStorage.getItem('kham')||'null');if(o){o.date=new Date(o.date);if(o.date>=today)Object.assign(s,o)}}catch(e){}
const subs=[];F.on=f=>{subs.push(f);K.onLang(f)};
F.set=o=>{Object.assign(s,o);try{sessionStorage.setItem('kham',JSON.stringify(s))}catch(e){}subs.forEach(f=>f())};
F.ready=()=>day(s.date,F.P.weeks[s.len]*7);
F.cityName=()=>s.city==='tb'?t('თბილისი','Tbilisi'):t('ბათუმი','Batumi');
/* hours grow at the end of the day first, then at the start */
F.hours=n=>{n=K.clamp(n,4,13);let to=s.from+n,from=s.from;if(to>24){to=24;from=24-n}F.set({from,to})};

/* values on the page */
F.on(()=>{
  $$('[data-v]').forEach(e=>{const k=e.dataset.v,h=s.to-s.from;
    if(k==='price'){L.num(e,F.price(s),F.gel);return}
    e.textContent=({date:()=>F.full(s.date),dshort:()=>F.short(s.date),city:F.cityName,hours:()=>F.hrs(h)+t(' სთ',' h'),span:()=>`${F.clock(s.from)}–${F.clock(s.to)}`,
      ready:()=>F.short(F.ready()),weeks:()=>t(`${F.P.weeks[s.len]} კვირაში`,`${F.P.weeks[s.len]} weeks`),plan:()=>F.short(day(s.date,-14)>today?day(s.date,-14):today)})[k]()});
  $$('[data-city]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===s.city));
  $$('[data-step]').forEach(b=>b.disabled=+b.dataset.step<0?s.to-s.from<=4:s.to-s.from>=13);
  $$('.day').forEach(e=>{const p=h=>(h-11)/13*100;e.style.setProperty('--a',p(s.from)+'%');e.style.setProperty('--b',p(s.to)+'%');const q=$('[data-sun]',e);if(q){const h=F.sunset(s.date,s.city);q.style.left=p(h)+'%';$('b',q).textContent=F.clock(h)}
    $$('[data-h]',e).forEach(x=>{const h=+x.dataset.h;x.style.left=p(h)+'%';x.classList.toggle('in',h>=s.from&&h<=s.to)});if(q){const h=F.sunset(s.date,s.city);q.classList.toggle('in',h>=s.from&&h<=s.to)}});
});
$$('[data-city]').forEach(b=>b.addEventListener('click',()=>F.set({city:b.dataset.city})));
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>F.hours(s.to-s.from+ +b.dataset.step)));
/* extras on the price page */
F.on(()=>{$$('[data-x]').forEach(i=>i.checked=s[i.dataset.x]);$$('[name=clen]').forEach(i=>i.checked=+i.value===s.len)});
$$('[data-x]').forEach(i=>i.addEventListener('change',()=>F.set({[i.dataset.x]:i.checked})));
$$('[name=clen]').forEach(i=>i.addEventListener('change',()=>F.set({len:+i.value})));

/* calendar */
let cal,view,back;
const WD=()=>t(['ორშ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
const month=(y,m)=>{const d0=new Date(y,m,1),pad=(d0.getDay()+6)%7,n=new Date(y,m+1,0).getDate();let h=`<div class="mo"><h3>${t(M[(m%12+12)%12],ME[(m%12+12)%12])} ${d0.getFullYear()}</h3><div class="wd">${WD().map(x=>`<i>${x}</i>`).join('')}</div><div class="dd">${'<i></i>'.repeat(pad)}`;
  for(let i=1;i<=n;i++){const d=new Date(y,m,i),on=+d===+s.date;h+=`<button type="button" data-d="${+d}"${d<today?' disabled':''} aria-pressed="${on}" aria-label="${F.full(d)}">${i}</button>`}return h+'</div></div>'};
const drawCal=()=>{const y=view.getFullYear(),m=view.getMonth(),sun=F.sunset(s.date,s.city);
  cal.innerHTML=`<div class="in"><header><button type="button" class="pv" aria-label="${t('წინა თვე','Previous month')}"${view<=today?' disabled':''}></button><b>${t('აირჩიეთ თარიღი','Choose the date')}</b><button type="button" class="nx" aria-label="${t('შემდეგი თვე','Next month')}"></button></header><div class="ms">${month(y,m)}${month(y,m+1)}</div><footer><p>${F.full(s.date)}<small>${t('მზე ჩადის: ','Sunset: ')}${F.clock(sun)}</small></p><button type="button" class="ok">${t('არჩევა','Choose')}</button></footer></div>`;
  $('.pv',cal).onclick=()=>{view=new Date(y,m-1,1);drawCal();$('.pv',cal).focus()};$('.nx',cal).onclick=()=>{view=new Date(y,m+1,1);drawCal();$('.nx',cal).focus()};
  $$('[data-d]',cal).forEach(b=>b.onclick=()=>{const v=b.dataset.d;F.set({date:new Date(+v)});drawCal();$(`[data-d="${v}"]`,cal).focus()});$('.ok',cal).onclick=()=>cal.close()};
$$('[data-cal]').forEach(b=>b.addEventListener('click',()=>{if(!cal){cal=document.createElement('dialog');cal.className='cal';document.body.append(cal);cal.addEventListener('click',e=>{if(e.target===cal)cal.close()});cal.addEventListener('close',()=>back&&back.focus())}
  cal.setAttribute('aria-label',t('თარიღის არჩევა','Choose the date'));back=b;view=new Date(s.date.getFullYear(),s.date.getMonth(),1);drawCal();cal.showModal();const c=$('[aria-pressed=true]',cal);c&&c.focus()}));

/* menu on the phone */
const mn=$('.menu'),mb=$('.mb');
if(mn){const shut=()=>mn.close();mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false')});$('.x',mn).addEventListener('click',shut);mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('a'))shut()})}

/* silent loop: only when it is on screen, never with reduced motion or data saver */
$$('video[data-src]').forEach(v=>{if(K.reduced||(navigator.connection&&navigator.connection.saveData))return;
  const b=$('.pp',v.parentElement);let user=false;
  new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!v.src)v.src=v.dataset.src;if(!user)v.play().catch(()=>{})}else v.pause()},{rootMargin:'0px'}).observe(v.parentElement);
  v.addEventListener('playing',()=>{v.classList.add('on');if(b)b.hidden=false});
  if(b){const lab=()=>{b.dataset.p=v.paused?'0':'1';b.setAttribute('aria-label',v.paused?t('გაშვება','Play'):t('შეჩერება','Pause'))};b.addEventListener('click',()=>{user=!v.paused;v.paused?v.play():v.pause()});v.addEventListener('play',lab);v.addEventListener('pause',lab);K.onLang(lab)}});

/* form */
const f=$('#f');
if(f){const what=$('select[name=what]',f),err=(i,m)=>{const e=$('#'+i.getAttribute('aria-describedby'));e.textContent=m;i.setAttribute('aria-invalid',m?'true':'false')};
  const wed=()=>!what||what.value==='wedding'||what.value==='';
  /* sample prices of everything that is not a wedding */
  const other=()=>({walk:t('2 საათი, 350 ₾','2 hours, 350 ₾'),event:t('3 საათამდე, 500 ₾','Up to 3 hours, 500 ₾'),concert:t('2 საათამდე, 450 ₾','Up to 2 hours, 450 ₾'),brand:t('ნახევარი დღე, 600 ₾','Half a day, 600 ₾'),family:t('2 საათი, 350 ₾','2 hours, 350 ₾')})[what.value];
  const small=$('.bar small');
  const kind=()=>{const w=wed();f.classList.toggle('other',!w);$('.oth',f).hidden=w;if(!w)$('.oth b',f).textContent=other();if(small)small.hidden=!w};what&&what.addEventListener('change',kind);K.onLang(kind);
  const q=new URLSearchParams(location.search).get('what');if(q&&what&&$(`option[value="${q}"]`,what)){what.value=q;kind()}
  const test={name:i=>i.value.trim()?'':t('დაწერეთ სახელი','Please write your name'),phone:i=>i.value.replace(/\D/g,'').length>=6?'':t('დაწერეთ ტელეფონის ნომერი','Please write your phone number')};
  ['name','phone'].forEach(n=>f[n].addEventListener('input',()=>{if(f[n].getAttribute('aria-invalid')==='true')err(f[n],test[n](f[n]))}));
  f.noValidate=true;
  f.addEventListener('submit',e=>{e.preventDefault();let bad=null;['name','phone'].forEach(n=>{const m=test[n](f[n]);err(f[n],m);if(m&&!bad)bad=f[n]});if(bad){bad.focus();return}
    const ex=[s.cam2&&t('მეორე კამერა','second camera'),s.drone&&t('დრონი','drone')].filter(Boolean).join(', '),note=f.note.value.trim(),w=what&&what.value?what.selectedOptions[0].textContent:t('საქორწილო ფილმი','Wedding film');
    const lines=[t('გამარჯობა! მაინტერესებს, თავისუფალია თუ არა ეს თარიღი.','Hello! I would like to know if this date is free.'),'',w,F.full(s.date)+', '+F.cityName()];
    if(wed())lines.push(t(`გადაღება ${F.clock(s.from)}–${F.clock(s.to)}, ${F.hrs(s.to-s.from)} სთ`,`Filming ${F.clock(s.from)}–${F.clock(s.to)}, ${F.hrs(s.to-s.from)} hours`),t(`${s.len}-წუთიანი ფილმი`,`Film of ${s.len} minutes`)+(ex?', '+ex:''),t('ფასი საიტზე: ','Price on the site: ')+F.gel(F.price(s)));
    else lines.push(other());
    if(note)lines.push(note);lines.push('',f.name.value.trim(),f.phone.value.trim());
    K.message({to:'Khamatova.films',text:lines.join('\n')});f.classList.add('sent');$('.done',f).hidden=false});
}
}

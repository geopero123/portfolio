/* menu on the phone, arrival calendar, booking form, the berry trail along the steps */
(function(){
const $=K.$,$$=K.$$,E=Eco,S=E.S,UI=window.UI={};
/* ---- menu */
const menu=()=>{const b=$('.mb'),m=$('.menu');if(!b)return;const set=o=>{m.classList.toggle('open',o);m.inert=!o;b.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('lock',o);b.setAttribute('aria-label',o?K.t('მენიუს დახურვა','Close menu'):K.t('მენიუ','Menu'));if(o)$('a',m).focus();};
  m.inert=true;b.addEventListener('click',()=>set(!m.classList.contains('open')));m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});addEventListener('resize',()=>{if(innerWidth>980&&m.classList.contains('open'))set(false)});K.onLang(()=>b.setAttribute('aria-label',K.t('მენიუ','Menu')))};
/* ---- calendar: choose the day of arrival, the nights are filled in */
const calendar=()=>{const d=document.createElement('dialog');d.className='cal';document.body.append(d);let m0=0,back=null;
  const month=o=>{const f=new Date(E.today.getFullYear(),E.today.getMonth()+o,1),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),l=K.lang==='ka'?'ka':'en',a=E.un(S.from),z=E.day(a,S.n);let h='';for(let i=(f.getDay()+6)%7;i--;)h+='<i></i>';
    for(let k=1;k<=n;k++){const x=new Date(f.getFullYear(),f.getMonth(),k),q=x-a,c=[q===0?'a':'',x>a&&x<z?'in':'',+x===+z?'z':'',[5,6].includes(x.getDay())?'we':''].join(' ').trim();h+=`<button type="button" class="${c}" data-d="${E.iso(x)}"${x<=E.today?' disabled':''}${q===0?' aria-current="date"':''} aria-label="${E.date(x)}">${k}</button>`}
    return `<div class="mo"><h3>${E.ML[l][f.getMonth()]} ${f.getFullYear()}</h3><div class="wd">${[1,2,3,4,5,6,0].map(i=>`<span>${E.WD[l][i]}</span>`).join('')}</div><div class="dd">${h}</div></div>`};
  const draw=()=>{const foc=document.activeElement?.dataset?.d;d.innerHTML=`<div class="cb"><header><h2>${K.t('როდის ჩამოხვალთ?','When do you arrive?')}</h2><button type="button" class="x" data-x aria-label="${K.t('დახურვა','Close')}"></button></header>
    <div class="mos"><button type="button" class="nv p" data-m="-1" aria-label="${K.t('წინა თვე','Previous month')}"${m0<1?' disabled':''}></button>${month(m0)}${month(m0+1)}<button type="button" class="nv n" data-m="1" aria-label="${K.t('შემდეგი თვე','Next month')}"${m0>10?' disabled':''}></button></div>
    <footer><div class="st"><button type="button" data-step="n:-1" aria-label="${K.t('ერთი ღამით ნაკლები','One night less')}"></button><b>${E.nights(S.n)}</b><button type="button" data-step="n:1" aria-label="${K.t('ერთი ღამით მეტი','One night more')}"></button></div><p>${E.span()}</p><button type="button" class="btn" data-x>${K.t('არჩევა','Choose')}</button></footer></div>`;
    $$('[data-step]',d).forEach(b=>{const v=S.n+ +b.dataset.step.split(':')[1];b.disabled=v<1||v>14});if(foc)$(`[data-d="${foc}"]`,d)?.focus()};
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===d||b&&'x' in b.dataset){d.close();return}if(!b)return;if(b.dataset.m){m0=K.clamp(m0+ +b.dataset.m,0,11);draw()}if(b.dataset.d){b.focus();E.set('from',b.dataset.d)}});
  d.addEventListener('close',()=>{document.documentElement.classList.remove('lock');back?.focus({preventScroll:true})});
  E.on(()=>{if(d.open)draw()});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-cal]');if(!b)return;back=b;const a=E.un(S.from);m0=(a.getFullYear()-E.today.getFullYear())*12+a.getMonth()-E.today.getMonth();if(m0>11)m0=11;draw();document.documentElement.classList.add('lock');d.showModal();$('[aria-current]',d)?.focus()})};
/* ---- form */
UI.message=(o)=>{const p=E.pack(),L=[K.t('გამარჯობა! გვინდა კოტეჯის დაჯავშნა.','Hello! We would like to book a cottage.'),
  K.t('თარიღი: ','Dates: ')+`${E.span()}, ${E.nights(S.n)}`,K.t('სტუმრები: ','Guests: ')+E.guests(),K.t('კოტეჯი: ','Cottage: ')+E.name(p)];
  if(E.bbq())L.push(K.t(`მწვადის ნაკრებიც გვინდა, ${E.money(E.BBQ)}`,`With the barbecue set, ${E.money(E.BBQ)}`));
  const w=S.likes.filter(x=>x!=='bbq').map(E.likeName);if(w.length)L.push(K.t('გვაინტერესებს: ','We would enjoy: ')+w.join(', '));
  L.push(K.t('ჯამი საიტის მიხედვით: ','Total on the site: ')+E.money(E.total()));if(o.msg)L.push(K.t('დამატებით: ','Also: ')+o.msg);L.push(`${o.name}, ${o.tel}`);return L.join('\n')};
const form=()=>{const f=$('#f');if(!f)return;const say=(i,t)=>{const e=$('#e-'+i.id);e.textContent=t;i.setAttribute('aria-invalid',!!t)},
  test=i=>{const v=i.value.trim();if(i.name==='name')return v?'':K.t('დაწერეთ სახელი, რომ ვიცოდეთ, ვის ველოდებით.','Please write your name, so we know who is coming.');return v.replace(/\D/g,'').length>=7?'':K.t('დაწერეთ ტელეფონის ნომერი, მაგალითად 599 12 34 56.','Please write a phone number, for example +44 7700 900123.')};
  f.noValidate=true;const I=[f.elements.name,f.elements.tel];I.forEach(i=>i.addEventListener('input',()=>{if(i.getAttribute('aria-invalid')==='true')say(i,test(i))}));
  f.addEventListener('submit',e=>{e.preventDefault();let bad=null;I.forEach(i=>{const t=test(i);say(i,t);if(t&&!bad)bad=i});if(bad){bad.focus();return}
    K.message({to:'Eco House Borjomi',text:UI.message({name:f.elements.name.value.trim(),tel:f.elements.tel.value.trim(),msg:f.elements.msg.value.trim()})});const s=$('.sent',f.parentElement);s.hidden=false;UI.sent=true;s.textContent=K.t('თქვენი მოთხოვნა მზადაა. ნამდვილ საიტზე ის პირდაპირ მასპინძელთან მივა და პასუხს იმავე დღეს მიიღებდით.','Your request is ready. On the live site it goes straight to the hosts, and you would hear back the same day.')});
  K.onLang(()=>{I.forEach(i=>say(i,''));$('.sent',f.parentElement).hidden=true})};
/* ---- berries along a path: one circle after another, evenly spaced */
UI.berries=(svg,path,{gap=9,r=3,ms=26}={})=>{const n=Math.floor(path.getTotalLength()/gap);let h='';for(let i=0;i<=n;i++){const p=path.getPointAtLength(i*gap);h+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" style="--k:${i*ms}ms"/>`}const g=$('g',svg)||svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg','g'));g.innerHTML=h};
const steps=()=>{const s=$('.trail');if(!s)return;const w=$('.wide',s),t=$('.tall',s);const go=()=>{[w,t].forEach(v=>{if(v&&getComputedStyle(v).display!=='none')UI.berries(v,$('path',v),{gap:13,r:2.6,ms:22})})};go();addEventListener('resize',go);
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){s.classList.add('go');o.disconnect()}},{rootMargin:'0px 0px -15% 0px'}).observe(s)};
UI.start=()=>{menu();calendar();form();steps();
  const bar=$('.bar'),bk=$('#book');if(bar&&bk)new IntersectionObserver(e=>bar.classList.toggle('off',e[0].isIntersecting&&e[0].intersectionRatio>.25),{threshold:[0,.25,.5]}).observe(bk)};
})();

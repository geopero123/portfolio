/* S: dates, guests and room, shared by the four pages and carried between them. Needs kit.js and live.js. */
(function(){
const S=window.S={},$=K.$,$$=K.$$,DAY=864e5,BF=20;
/* room: Georgian name, English name, sleeps, price a night (samples), photo */
const R=S.R={king:['ორადგილიანი, მთების ხედით','Double with mountain view',2,150],double:['ორადგილიანი','Double',2,130],twin:['ორადგილიანი, ორი საწოლით','Twin',2,130],triple:['სამადგილიანი','Triple',3,165],tripleview:['სამადგილიანი, მთების ხედით','Triple with mountain view',3,185],quad:['საოჯახო ოთახი აივნით','Family room with balcony',4,230]};
const nm=k=>K.t(R[k][0],R[k][1]),keys=Object.keys(R);
const today=(()=>{const d=L.now();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())})(),last=today+365*DAY;
const iso=t=>new Date(t).toISOString().slice(0,10),un=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?Date.parse(s+'T00:00:00Z'):0;
const M=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']];
const W=[['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat'],['კვი','Sun']];
const wd=t=>(new Date(t).getUTCDay()+6)%7,mo=(t,full)=>{const m=M[new Date(t).getUTCMonth()];return K.t(full?m[0]:m[0].slice(0,3),full?m[1]:m[1].slice(0,3))};
const short=t=>`${K.t(W[wd(t)][0],W[wd(t)][1])}, ${new Date(t).getUTCDate()} ${mo(t)}`;
const long=t=>`${short(t).split(',')[0]}, ${new Date(t).getUTCDate()} ${mo(t,1)} ${new Date(t).getUTCFullYear()}`;
/* state: from the address, then from this visit. No dates chosen yet: a and d are 0 and prices are per night */
const q=new URLSearchParams(location.search);let st={};try{st=JSON.parse(sessionStorage.getItem('kip')||'{}')}catch(e){}
const pick=k=>q.get(k)??st[k];
let a=un(pick('a')),d=un(pick('d')),g=K.clamp(Math.round(+pick('g')||2),1,4),r=pick('r')||'',bf=String(pick('b'))==='1';
if(!(a>=today&&a<last&&d>a&&d<=a+30*DAY))a=d=0;
if(!R[r]||R[r][2]<g)r='';
const need=$('[data-need]');/* the booking form always has a room selected */
const fit=()=>{if(need&&(!r||R[r][2]<g))r=keys.find(k=>R[k][2]>=g)};
const N=()=>a?Math.round((d-a)/DAY):0,nt=n=>K.t(`${n} ღამე`,`${n} night${n>1?'s':''}`),gt=()=>K.t(`${g} სტუმარი`,`${g} guest${g>1?'s':''}`);
const money=n=>n>=1000?String(n).replace(/(\d)(\d{3})$/,K.t('$1 $2','$1,$2')):String(n);
const food=()=>bf?BF*g*Math.max(1,N()):0,total=()=>r?R[r][3]*Math.max(1,N())+food():0;
const paint=()=>{fit();const Q={g,...(a?{a:iso(a),d:iso(d)}:{}),...(r?{r}:{}),...(bf?{b:1}:{})};try{sessionStorage.setItem('kip',JSON.stringify(Q))}catch(e){}
  $$('[data-a]').forEach(e=>{e.textContent=a?short(a):K.t('აირჩიეთ','Add date');e.classList.toggle('none',!a)});
  $$('[data-d]').forEach(e=>{e.textContent=d?short(d):K.t('აირჩიეთ','Add date');e.classList.toggle('none',!d)});
  $$('[data-gn]').forEach(e=>e.textContent=e.dataset.gn==='t'?gt():g);
  $$('[data-g]').forEach(b=>b.disabled=+b.dataset.g<0?g<=1:g>=4);
  $$('[data-when]').forEach(e=>e.textContent=a?K.t(`${nt(N())}, ${gt()}: სრული ფასი თითოეულ ოთახთან წერია.`,`${nt(N())}, ${gt()}. The total is next to every room.`):K.t('აირჩიეთ თარიღები და თითოეულ ოთახთან სრულ ფასს დაინახავთ.','Add your dates to see the total for every room.'));
  $$('[data-price]').forEach(e=>{const k=e.dataset.price,p=R[k][3];e.innerHTML=a?`<b>${money(p*N())} ₾</b><span>${K.t(`სულ, ${nt(N())}`,`for ${nt(N())}`)}</span><small>${K.t(`${p} ₾ ღამეში`,`${p} ₾ a night`)}</small>`:`<b>${p} ₾</b><span>${K.t('ღამე','a night')}</span><small>${K.t('მთელი ოთახი','for the whole room')}</small>`});
  $$('[data-r]').forEach(e=>{const no=R[e.dataset.r][2]<g;e.classList.toggle('no',no);const w=$('[data-few]',e);if(w){w.hidden=!no;w.textContent=K.t(`${R[e.dataset.r][2]} სტუმრისთვისაა, თქვენ ${g} ხართ`,`Sleeps ${R[e.dataset.r][2]}, you are ${g}`)}});
  $$('[data-list]').forEach(l=>$$('[data-r]',l).forEach(e=>e.style.order=e.classList.contains('no')?1:0));
  $$('[data-bf]').forEach(e=>e.checked=bf);
  $$('[data-room]').forEach(s=>{s.innerHTML=keys.map(k=>`<option value="${k}"${R[k][2]<g?' disabled':''}>${K.esc(nm(k))}, ${R[k][3]} ₾</option>`).join('');s.value=r});
  $$('a[data-go],a[data-book]').forEach(e=>{const[p,x]=e.getAttribute('href').split('#');if(!p)return;const o={...Q};if(e.dataset.book)o.r=e.dataset.book;e.setAttribute('href',p.split('?')[0]+'?'+new URLSearchParams(o)+(x?'#'+x:''))});
  const s=$('[data-sum]');if(s&&r){const n=Math.max(1,N());
    $$('[data-pic]',s).forEach(i=>i.hidden=i.dataset.pic!==r);$('[data-rn]',s).textContent=nm(r);
    $('[data-rows]',s).innerHTML=[[K.t('ჩამოსვლა','Arrival'),a?short(a):K.t('აირჩიეთ დღე','not chosen yet')],[K.t('გამგზავრება','Departure'),d?short(d):K.t('აირჩიეთ დღე','not chosen yet')],[K.t('სტუმრები','Guests'),g],[K.t(`ოთახი, ${nt(n)}`,`Room, ${nt(n)}`),money(R[r][3]*n)+' ₾'],...(bf?[[K.t(`საუზმე, ${gt()}`,`Breakfast, ${gt()}`),money(food())+' ₾']]:[])].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
    $('[data-tl]',s).textContent=a?K.t('სულ','Total'):K.t('ერთი ღამე','One night');L.num($('[data-tot]',s),total(),x=>money(Math.round(x))+' ₾')}
  $$('[data-bar]').forEach(e=>e.textContent=need&&a?K.t(`დაჯავშნა, ${money(total())} ₾`,`Book, ${money(total())} ₾`):K.t('ოთახის დაჯავშნა','Book a room'))};
const setG=n=>{g=K.clamp(n,1,4);if(r&&R[r][2]<g)r='';paint()};
S.paint=paint;

/* calendar: choose the first night, then the day you leave */
let dlg,view,sel,from,ret;
const mon=(t,n=0)=>{const x=new Date(t);return Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+n,1)};
const month=t=>{const n=new Date(mon(t,1)-DAY).getUTCDate();return`<div><h3>${mo(t,1)} ${new Date(t).getUTCFullYear()}</h3><div class="cg">${W.map(w=>`<span>${K.t(w[0],w[1])}</span>`).join('')}${Array.from({length:n},(_,i)=>{const x=t+i*DAY,off=x<today||x>last||(sel==='d'&&x>from+30*DAY);return`<button type="button" data-t="${x}"${i?'':` style="grid-column:${wd(t)+1}"`}${off?' disabled':''} aria-label="${long(x)}">${i+1}</button>`}).join('')}</div></div>`};
const shade=h=>{const s=sel==='d'?from:a,e=sel==='d'?(h>from?h:from):d;$$('[data-t]',dlg).forEach(b=>{const t=+b.dataset.t,on=s&&(t===s||t===e);b.className=on?'e':s&&t>s&&t<e?'m':'';b.setAttribute('aria-pressed',!!on)});
  const n=s?Math.round((e-s)/DAY):0;$('[data-cn]',dlg).textContent=n<1?(sel==='d'?K.t(`ჩამოსვლა: ${short(from)}`,`Arrival: ${short(from)}`):''):`${short(s)} – ${short(e)}, ${nt(n)}`};
const draw=()=>{$('[data-ct]',dlg).textContent=sel==='d'?K.t('გამგზავრების დღე','Departure day'):K.t('ჩამოსვლის დღე','Arrival day');$('.cm',dlg).innerHTML=month(view)+month(mon(view,1));$('[data-pv]',dlg).disabled=view<=mon(today);$('[data-nx]',dlg).disabled=mon(view,1)>last;shade()};
const one=()=>innerWidth<=760;
const open=(k,btn)=>{ret=btn;if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';document.body.append(dlg);
  dlg.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;
    if(b.dataset.t){const t=+b.dataset.t;if(sel==='a'||t<=from){from=t;sel='d';draw();$(`[data-t="${t}"]`,dlg)?.focus()}else{a=from;d=t;sel='a';dlg.close();paint()}}
    else if('pv'in b.dataset){view=mon(view,-1);draw()}else if('nx'in b.dataset){view=mon(view,1);draw()}else dlg.close()});
  dlg.addEventListener('pointerover',e=>{const b=e.target.closest('[data-t]');if(sel==='d'&&b&&!b.disabled)shade(+b.dataset.t)});
  dlg.addEventListener('focusin',e=>{if(sel==='d'&&e.target.dataset.t)shade(+e.target.dataset.t)});
  dlg.addEventListener('keydown',e=>{const s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],c=document.activeElement;if(!s||!c.dataset.t)return;e.preventDefault();const t=+c.dataset.t+s*DAY;if(t<today||t>last)return;const end=mon(view,one()?1:2);if(t<view||t>=end){view=mon(view,t<view?-1:1);draw()}$(`[data-t="${t}"]`,dlg)?.focus()});
  dlg.addEventListener('close',()=>ret?.focus({preventScroll:true}))}
  dlg.setAttribute('aria-label',K.t('თარიღების არჩევა','Choose dates'));
  dlg.innerHTML=`<div class="ch"><p data-ct></p><div><button type="button" data-pv aria-label="${K.t('წინა თვე','Previous month')}"><i></i></button><button type="button" data-nx aria-label="${K.t('შემდეგი თვე','Next month')}"><i></i></button></div></div><div class="cm"></div><div class="cf"><span data-cn></span><button type="button" class="btn l">${K.t('დახურვა','Close')}</button></div>`;
  sel=k==='d'&&a?'d':'a';from=a;view=mon(a||today);draw();dlg.showModal();
  const b=btn.getBoundingClientRect(),w=dlg.offsetWidth,h=dlg.offsetHeight;dlg.style.left=K.clamp(b.left,16,Math.max(16,innerWidth-w-16))+'px';dlg.style.top=(b.bottom+8+h<innerHeight-8?b.bottom+8:b.top-h-8>8?b.top-h-8:Math.max(8,(innerHeight-h)/2))+'px';
  ($(`[data-t="${(k==='d'?d:a)||today}"]`,dlg)||$('.cg button:not(:disabled)',dlg))?.focus({preventScroll:true})};
document.addEventListener('click',e=>{const c=e.target.closest('[data-cal]');if(c)return open(c.dataset.cal,c);const s=e.target.closest('[data-g]');if(s)setG(g+ +s.dataset.g);
  if(e.target.closest('#menu [data-close]'))$('#menu').close();
  if(e.target.closest('[data-wa]'))K.message({to:'Kazbegi Inn',text:K.t('გამარჯობა! მინდა გავიგო, გაქვთ თუ არა თავისუფალი ოთახი.','Hello! I would like to ask if you have a free room.')+(a?`\n${long(a)} – ${long(d)} (${nt(N())})`:'')+`\n${gt()}`})});
document.addEventListener('change',e=>{if(e.target.matches('[data-room]')){r=e.target.value;paint()}if(e.target.matches('[data-bf]')){bf=e.target.checked;paint()}});
const mb=$('#mb');mb.addEventListener('click',()=>$('#menu').showModal());$('#menu').addEventListener('close',()=>mb.focus());
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&$('#menu').open)$('#menu').close()});

/* the mountain at five times of day: tabs */
S.day=()=>{const b=$$('.dt button'),p=$$('.dp'),im=$$('.dv picture');let i=-1;
  const go=(n,f)=>{n=(n+b.length)%b.length;if(n===i)return;i=n;b.forEach((x,k)=>{x.setAttribute('aria-selected',k===n);x.tabIndex=k===n?0:-1});p.forEach((x,k)=>x.hidden=k!==n);im.forEach((x,k)=>x.classList.toggle('on',k===n));if(f)b[n].focus()};
  b.forEach((x,k)=>{x.addEventListener('click',()=>go(k));x.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();go(i+s,1)}})});
  const v=$('.dv');let x0=null;v.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});v.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)go(i+(dx<0?1:-1))},{passive:true});go(1)};

/* contact page on the phone: the lower button goes to the first empty field, or sends */
if(need)$('[data-bar]').addEventListener('click',e=>{e.preventDefault();const x=['nm','ph'].map(i=>$('#'+i)).find(i=>!i.value.trim());if(x)x.focus();else $('#f').requestSubmit()});

/* form: the short one on the home page and the full one on the contact page */
const f=$('#f');if(f){const v=id=>($('#'+id)?.value||'').trim(),by=$('#by');
  if(by)K.onLang(()=>{const i=Math.max(0,by.selectedIndex);by.innerHTML=[['ჯერ არ ვიცი','Not sure yet'],['მიკროავტობუსით','By minibus'],['საკუთარი მანქანით','In our own car'],['ტაქსით','By taxi']].map(x=>`<option>${K.t(x[0],x[1])}</option>`).join('');by.selectedIndex=i});
  const er=$('#er');f.addEventListener('input',e=>{if(e.target.value)e.target.removeAttribute('aria-invalid');if(!$('[aria-invalid=true]',f))er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const bad=['nm','ph'].filter(i=>i==='ph'?v(i).replace(/\D/g,'').length<6:!v(i));['nm','ph'].forEach(i=>bad.includes(i)?$('#'+i).setAttribute('aria-invalid','true'):$('#'+i).removeAttribute('aria-invalid'));
    if(bad.length){er.hidden=false;er.textContent=bad[0]==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):K.t('ჩაწერეთ ტელეფონის ნომერი, რომ გიპასუხოთ.','Please write a phone number so that we can reply.');$('#'+bad[0]).focus();return}
    const x=[K.t('გამარჯობა! მინდა ოთახის დაჯავშნა.','Hello! I would like to book a room.')];
    if(r)x.push(K.t('ოთახი: ','Room: ')+nm(r));
    if(a)x.push(K.t('ჩამოსვლა: ','Arrival: ')+long(a),K.t('გამგზავრება: ','Departure: ')+long(d)+` (${nt(N())})`);else x.push(K.t('თარიღი ჯერ არ შემირჩევია, მაინტერესებს თავისუფალი დღეები.','No dates yet, which days are free?'));
    x.push(gt()+(bf?K.t(', საუზმით',', with breakfast'):''));
    if(r)x.push(a?K.t('სრული ფასი საიტზე: ','Total on the website: ')+money(total())+' ₾':K.t('ფასი საიტზე: ','Price on the website: ')+R[r][3]+K.t(' ₾ ღამეში',' ₾ a night'));
    if(by&&(by.selectedIndex||v('tm')))x.push(K.t('ჩამოვალთ: ','Coming: ')+(by.selectedIndex?by.value.toLowerCase():'')+(v('tm')?(by.selectedIndex?', ':'')+K.t(`დაახლოებით ${v('tm')}-ზე`,`at about ${v('tm')}`):''));
    if(v('nt'))x.push(v('nt'));x.push(`${v('nm')}, ${v('ph')}`);
    K.message({to:'Kazbegi Inn',text:x.join('\n')})})}
K.onLang(()=>paint());
})();

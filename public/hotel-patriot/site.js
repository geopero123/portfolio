/* S: the stay (arrival, nights, guests, room, changed days), the same on all four pages. Needs kit.js, live.js, plan.js. */
(function(){
const S=window.S={},$=K.$,$$=K.$$,P=PLAN,B=document.documentElement.dataset.b||'',day=864e5;
/* ka, en, sleeps, [October to May, June to September] sample prices a night */
const R=S.R={double:['ორადგილიანი','Double or twin',2,[190,220]],triple:['სამადგილიანი','Triple',3,[240,280]],family:['საოჯახო','Family room',4,[300,350]],suite:['ლუქსი','Suite',3,[340,390]]};
const M=[['იანვარი','იან','January'],['თებერვალი','თებ','February'],['მარტი','მარ','March'],['აპრილი','აპრ','April'],['მაისი','მაი','May'],['ივნისი','ივნ','June'],['ივლისი','ივლ','July'],['აგვისტო','აგვ','August'],['სექტემბერი','სექ','September'],['ოქტომბერი','ოქტ','October'],['ნოემბერი','ნოე','November'],['დეკემბერი','დეკ','December']];
const WD=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']];
const now=L.now(),T0=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),MAXN=7;
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,from=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const LAST=add(T0,400),sat=d=>add(d,(6-d.getDay()+7)%7);
/* first Saturday of the season that is at least a week away */
const first=k=>{let d=sat(add(T0,7));for(let i=0;i<60;i++,d=add(d,7)){const s=P.season(d),e=P.season(add(d,5));if(s===k&&e===k&&(k!=='s'||d.getMonth()>5))return d}return sat(add(T0,7))};
let s={};try{s=JSON.parse(sessionStorage.getItem('patriot')||'{}')}catch(e){}
let a=/^\d{4}-\d\d-\d\d$/.test(s.a||'')?from(s.a):null;if(!(a>=T0&&a<=LAST)){const t=P.season(add(T0,7));a=t==='b'?first(T0.getMonth()<6?'s':'w'):first(t)}
let n=K.clamp(Math.round(+s.n)||5,1,MAXN),g=K.clamp(Math.round(+s.g)||2,1,4),r=Object.hasOwn(R,s.r)?s.r:'double',own=s.own&&typeof s.own==='object'?s.own:{},cur=1,ws=add(a,-1),was=null;
if(ws<T0)ws=T0;
const fit=()=>{if(R[r][2]<g){was=was||r;r=g>3?'family':'triple'}else if(was&&R[was][2]>=g){r=was;was=null}};fit();
const hi=d=>d.getMonth()>4&&d.getMonth()<9?1:0,price=(k,d)=>R[k][3][hi(d)];
const total=k=>{let t=0;for(let i=0;i<n;i++)t+=price(k,add(a,i));return t};
const fm=S.fm=x=>{x=Math.round(x);return(x>999?String(x).replace(/(\d)(\d{3})$/,K.t('$1\u00a0$2','$1,$2')):x)+'\u00a0₾'};
const nm=k=>K.t(R[k][0]+(k==='suite'?'':' ნომერი'),R[k][1]),mn=i=>K.t(M[i][0],M[i][2]),wd=d=>K.t(...WD[d.getDay()]);
const NT=()=>K.t(`${n} ღამე`,`${n} night${n>1?'s':''}`),GT=()=>K.t(`${g} სტუმარი`,`${g} guest${g>1?'s':''}`);
const dm=d=>K.t(`${d.getDate()} ${mn(d.getMonth())}`,`${d.getDate()} ${mn(d.getMonth())}`),short=d=>K.t(`${wd(d)}, ${d.getDate()} ${M[d.getMonth()][1]}`,`${wd(d)}, ${d.getDate()} ${M[d.getMonth()][2].slice(0,3)}`);
const span=()=>{const b=add(a,n),x=a.getMonth(),y=b.getMonth();return x===y?K.t(`${a.getDate()}-${b.getDate()} ${mn(x)}`,`${a.getDate()} to ${b.getDate()} ${mn(x)}`):K.t(`${dm(a)} - ${dm(b)}`,`${dm(a)} to ${dm(b)}`)};
const dates=()=>Array.from({length:n+1},(_,i)=>add(a,i)),plan=()=>P.make(dates(),own);
const look=()=>[11,0,1,2,3].includes(a.getMonth())&&P.season(a)!=='b'||P.season(a)==='w'?'w':'s';
const set=(q,t)=>$$(q).forEach(e=>e.textContent=t);
const extra=[];S.onPaint=f=>{extra.push(f);f()};
const paint=S.paint=()=>{const b=add(a,n),se=P.season(a);cur=K.clamp(cur,0,n);
  try{sessionStorage.setItem('patriot',JSON.stringify({a:iso(a),n,g,r,own}))}catch(e){}
  document.documentElement.dataset.look=look();
  set('[data-nv]',n);set('[data-gv]',g);set('[data-nt]',NT());set('[data-gt]',GT());set('[data-stay]',`${NT()}, ${GT()}`);set('[data-span]',`${span()}, ${NT()}, ${GT()}`);set('[data-dates]',span());
  set('[data-da]',short(a));set('[data-db]',short(b));set('[data-rn]',nm(r));set('[data-tn]',K.t(`${NT()}, სულ`,`for ${NT()}`));
  $$('button[data-n]').forEach(e=>e.disabled=+e.dataset.n<0?n<=1:n>=MAXN);$$('button[data-g]').forEach(e=>e.disabled=+e.dataset.g<0?g<=1:g>=4);
  $$('[data-tot]').forEach(e=>L.num(e,total(r),fm));$$('[data-t]').forEach(e=>L.num(e,total(e.dataset.t),fm));
  $$('[data-lp]').forEach(e=>e.textContent=fm(R[e.dataset.lp][3][0]));$$('[data-hp]').forEach(e=>e.textContent=fm(R[e.dataset.hp][3][1]));$$('[data-now]').forEach(e=>e.textContent=fm(price(e.dataset.now,a)));
  $$('[data-rm]').forEach(e=>e.classList.toggle('small',R[e.dataset.rm][2]<g));
  $$('button[data-se]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.se===se));
  $$('[data-room]').forEach(e=>{e.innerHTML=Object.keys(R).map(k=>`<option value="${k}"${R[k][2]<g?' disabled':''}>${K.esc(K.t(R[k][0],R[k][1]))}</option>`).join('');e.value=r});
  set('[data-lead]',look()==='w'?K.t(`საბაგირომდე 800 მ, თეთნულდამდე 40 წუთი მანქანით. ღამე ${fm(R.double[3][0])}-დან.`,`800 m to the Hatsvali lift, 40 minutes by car to Tetnuldi. From ${fm(R.double[3][0])} a night.`):K.t(`საბაგირომდე 800 მ, უშგულამდე 60-90 წუთი მანქანით. ღამე ${fm(R.double[3][1])}-დან.`,`800 m to the Zuruldi lift, 60 to 90 minutes by car to Ushguli. From ${fm(R.double[3][1])} a night.`));
  set('[data-other]',look()==='w'?K.t('ზაფხული','Summer'):K.t('ზამთარი','Winter'));set('[data-other2]',look()==='w'?K.t('ნახეთ ივლისში','See it in July'):K.t('ნახეთ თოვლში','See it in snow'));
  $$('[data-other-btn]').forEach(e=>e.dataset.go=look()==='w'?'s':'w');
  extra.forEach(f=>f())};
S.season=k=>{if(P.season(a)!==k){a=first(k);own={};cur=1;ws=add(a,-1)}paint()};
S.arrive=d=>{a=d<T0?T0:d>LAST?LAST:d;own={};if(a<ws||add(a,n)>add(ws,7))ws=a;paint()};
S.info=()=>({n,g,r,a,b:add(a,n)});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-n],button[data-g],[data-se],[data-go],[data-pick],[data-cal],[data-day],[data-week],[data-cur],[data-swap],[data-close]');if(!b)return;const d=b.dataset;
  if(d.pick){r=d.pick;was=null;if(R[r][2]<g)g=R[r][2];paint()}
  else if(d.n){n=K.clamp(n+ +d.n,1,MAXN);own={};if(add(a,n)>add(ws,7))ws=a;paint()}
  else if(d.g){g=K.clamp(g+ +d.g,1,4);fit();paint()}
  else if(d.se)S.season(d.se);else if(d.go)S.season(d.go);
  else if(d.day){S.arrive(from(d.day));$(`.wk [data-day="${d.day}"]`)?.focus({preventScroll:true})}
  else if(d.week){ws=add(ws,+d.week);if(ws<T0)ws=T0;extra.forEach(f=>f());b.isConnected||$(`[data-week="${d.week}"]`)?.focus({preventScroll:true})}
  else if(d.cur!==undefined){cur=+d.cur;extra.forEach(f=>f())}
  else if(d.swap!==undefined){const i=+d.swap,p=plan(),x=P.next(add(a,i),p[i]),j=P.season(add(a,i))==='w'?-1:p.findIndex((y,k)=>k!==i&&y===x);
    /* outside the ski season nothing is planned twice: the two days change places */
    if(j>0&&!(p[i]==='mus'&&add(a,j).getDay()===1))own[j-1]=p[i];own[i-1]=x;cur=i;paint();$(`[data-swap="${i}"]`)?.focus({preventScroll:true})}
  else if(d.cal!==undefined)S.calendar(b);
  else if(d.close!==undefined)$('#menu').close()});
document.addEventListener('change',e=>{if(e.target.matches('[data-room]')){r=e.target.value;was=null;paint()}});
/* phone menu */
const mb=$('#mb');mb.addEventListener('click',()=>$('#menu').showModal());$('#menu').addEventListener('close',()=>mb.focus({preventScroll:true}));$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))$('#menu').close()});
matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches&&$('#menu').open)$('#menu').close()});

/* the week sheet: eight days, the stay in blue, what the plan holds under the date */
S.week=()=>{const box=$('#wk');S.onPaint(()=>{const p=plan(),b=add(a,n);
  set('[data-month]',(m=>{const e=add(ws,7);return m.getMonth()===e.getMonth()?`${mn(m.getMonth())} ${m.getFullYear()}`:K.t(`${mn(m.getMonth())}, ${mn(e.getMonth())} ${e.getFullYear()}`,`${mn(m.getMonth())} and ${mn(e.getMonth())} ${e.getFullYear()}`)})(ws));
  $$('[data-week="-7"]').forEach(e=>e.disabled=ws<=T0);
  box.innerHTML=Array.from({length:8},(_,i)=>add(ws,i)).map(d=>{const k=Math.round((d-a)/day),on=k>=0&&k<n,out=k===n;return`<button type="button" data-day="${iso(d)}" class="${on?'on':out?'out':''}"${k===0?' aria-pressed="true"':''} aria-label="${L.date(d)}${on||out?', '+K.t(...P.X[p[k]].s):''}"><span>${wd(d)}</span><b>${d.getDate()}</b><i>${on||out?K.t(...P.X[p[k]].s):''}</i></button>`}).join('')})};

/* the plan: one row a day, the chosen day with photo and facts beside it */
S.plan=()=>{const ul=$('#pl'),fig=$('#pf'),ims={};
  S.onPaint(()=>{const p=plan(),D=dates(),X=P.X[p[cur]],mid=cur>0&&cur<n,se=P.season(add(a,Math.min(1,n)));
  ul.style.setProperty('--rh',n>5?'62px':'76px');ul.innerHTML=p.map((id,i)=>{const x=P.X[id],d=D[i];return`<li><button type="button" data-cur="${i}" aria-pressed="${i===cur}"><b>${d.getDate()}</b><span>${wd(d)}</span><em>${K.t(...x.t)}</em></button></li>`}).join('');
  const k=X.ph==='rest-w'&&look()==='s'?'valley-s':X.ph;if(!ims[k]){const im=new Image();im.src=`${B}img/${k}.webp`;im.width=1200;im.height=900;im.style.objectPosition=X.p||"";ims[k]=im;$('.pp',fig).append(im)}
  Object.entries(ims).forEach(([q,im])=>{im.classList.toggle('on',q===k);im.alt=q===k?(k==='valley-s'?K.t('მესტიის ხეობა ზაფხულში','The valley of Mestia in summer'):K.t(...X.al)):''});
  $('.pt',fig).innerHTML=`<h3>${K.t(...X.t)}</h3><dl><div><dt>${K.t('გზა','Way')}</dt><dd>${K.t(...X.go)}</dd></div><div><dt>${K.t('დრო','Hours')}</dt><dd>${K.t(...X.op)}</dd></div><div><dt>${K.t('ხარჯი','Cost')}</dt><dd>${K.t(...X.co)}</dd></div></dl><p>${K.t(...X.no)}</p>`;
  $('.pw',fig).innerHTML=mid?`<button type="button" class="lk" data-swap="${cur}">${K.t('სხვა გეგმა ამ დღისთვის','Something else for this day')}</button>`:'';
  set('[data-dl]',L.date(D[cur]));
  set('[data-senote]',se==='b'?K.t('ამ თარიღებში საბაგიროები, ჩვეულებრივ, დაკეტილია. გეგმაში მხოლოდ ის არის, რაც ღიაა.','On these dates the lifts are normally closed. The plan holds only what is open.'):se==='w'?K.t('ამინდმა შეიძლება დღეები გადაანაცვლოს. დილით გვკითხეთ, რა არის ღია.','The weather may change the order. Ask us in the morning what is open.'):K.t('ამინდმა შეიძლება დღეები გადაანაცვლოს. საღამოს გვკითხეთ, ხვალ რა სჯობს.','The weather may change the order. Ask us in the evening what suits the next day.'))});
  /* the photos of the other days are fetched when the section comes near */
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();plan().forEach(i=>{const q=P.X[i].ph;if(!ims[q]){const im=new Image();im.src=`${B}img/${q}.webp`;im.width=1200;im.height=900;im.alt='';im.style.objectPosition=P.X[i].p||"";ims[q]=im;$('.pp',fig).append(im)}})}},{rootMargin:'900px'}).observe(ul)};

/* calendar for a date further away: press the day of arrival */
let dlg,view,opener;
S.calendar=btn=>{opener=btn;view=new Date(a.getFullYear(),a.getMonth(),1,12);
  if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';document.body.append(dlg);
    dlg.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;
      if(b.dataset.mv){view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.mv,1,12);return draw(`[data-mv="${b.dataset.mv}"]`)}
      if(b.dataset.x!==undefined)return dlg.close();
      if(b.dataset.d){a=from(b.dataset.d);own={};ws=add(a,-1)<T0?T0:add(a,-1);paint();draw(`[data-d="${b.dataset.d}"]`);setTimeout(()=>dlg.close(),K.reduced?0:320)}});
    dlg.addEventListener('keydown',e=>{const st={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],c=document.activeElement?.dataset?.d;if(!st||!c)return;e.preventDefault();const t=add(from(c),st);if(t<T0||t>LAST)return;
      if(!$(`[data-d="${iso(t)}"]`,dlg)){view=new Date(t.getFullYear(),t.getMonth(),1,12);draw()}$(`[data-d="${iso(t)}"]`,dlg)?.focus()});
    dlg.addEventListener('close',()=>opener?.focus({preventScroll:true}))}
  draw();dlg.showModal();$(`[data-d="${iso(a)}"]`,dlg)?.focus()};
const box=f=>{const y=f.getFullYear(),m=f.getMonth(),pad=(f.getDay()+6)%7,len=new Date(y,m+1,0).getDate(),se=P.season(new Date(y,m,15,12));let h='';
  for(let i=1;i<=len;i++){const d=new Date(y,m,i,12),k=Math.round((d-a)/day);h+=`<button type="button" data-d="${iso(d)}"${i===1?` style="grid-column:${pad+1}"`:''}${d<T0||d>LAST?' disabled':''} class="${k>=0&&k<n?'on':k===n?'out':''}"${k===0?' aria-pressed="true"':''} aria-label="${L.date(d)}">${i}</button>`}
  return`<div class="cm"><p><b>${mn(m)} ${y}</b><span>${se==='w'?K.t('სათხილამურო სეზონი','Ski season'):se==='s'?K.t('ზაფხულის სეზონი','Summer season'):K.t('სეზონებს შორის','Between the seasons')}</span></p><div class="cw" aria-hidden="true">${[1,2,3,4,5,6,0].map(i=>`<i>${K.t(...WD[i])}</i>`).join('')}</div><div class="cd">${h}</div></div>`};
function draw(foc){const f0=view.getFullYear()===T0.getFullYear()&&view.getMonth()<=T0.getMonth(),nx=new Date(view.getFullYear(),view.getMonth()+1,1,12);
  dlg.setAttribute('aria-label',K.t('ჩამოსვლის დღე','Day of arrival'));
  dlg.innerHTML=`<div class="ci"><header><h2>${K.t('როდის ჩამოხვალთ?','When do you arrive?')}</h2><button type="button" class="lk" data-x>${K.t('დახურვა','Close')}</button></header><div class="c2">${box(view)}${box(nx)}</div><footer><button type="button" class="lk" data-mv="-1"${f0?' disabled':''}>${K.t('წინა თვე','Earlier')}</button><p>${span()}, ${NT()}</p><button type="button" class="lk" data-mv="1"${nx>=LAST?' disabled':''}>${K.t('შემდეგი თვე','Later')}</button></footer></div>`;
  if(foc)$(foc,dlg)?.focus()}

/* booking request */
const f=$('#f');if(f){const v=i=>($('#'+i)?.value||'').trim(),er=$('#er');
  S.onPaint(()=>{const p=plan(),D=dates();$('#fp').innerHTML=p.slice(1,-1).map((id,i)=>`<li><b>${D[i+1].getDate()}</b> ${K.t(...P.X[id].s)}</li>`).join('');$('.fpl').hidden=n<2});
  f.addEventListener('input',e=>{if(e.target.value)e.target.removeAttribute('aria-invalid');if(!$('[aria-invalid=true]',f))er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const bad=['nm','ph'].filter(i=>i==='ph'?v(i).replace(/\D/g,'').length<6:!v(i));['nm','ph'].forEach(i=>bad.includes(i)?$('#'+i).setAttribute('aria-invalid','true'):$('#'+i).removeAttribute('aria-invalid'));
    if(bad.length){er.hidden=false;er.textContent=bad[0]==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):K.t('ჩაწერეთ ტელეფონის ნომერი, რომ გიპასუხოთ.','Please write a phone number so that we can reply.');$('#'+bad[0]).focus();return}
    const b=add(a,n),p=plan(),D=dates(),pl=$('#wp').checked&&n>1?K.t('\nჩვენი გეგმა: ','\nOur plan: ')+p.slice(1,-1).map((id,i)=>`${D[i+1].getDate()} ${K.t(M[D[i+1].getMonth()][1],M[D[i+1].getMonth()][2].slice(0,3))} ${K.t(...P.X[id].s)}`).join(', '):'';
    K.message({to:K.t('სასტუმრო პატრიოტი','Hotel Patriot'),text:K.t(`გამარჯობა! ნომრის დაჯავშნა მინდა.\n${nm(r)}\nჩამოსვლა: ${short(a)} ${a.getFullYear()}\nგამგზავრება: ${short(b)} ${b.getFullYear()}\n${NT()}, ${GT()}\nფასი საიტზე: ${fm(total(r))}, საუზმით`,`Hello! I would like to book a room.\n${nm(r)}\nArrival: ${short(a)} ${a.getFullYear()}\nDeparture: ${short(b)} ${b.getFullYear()}\n${NT()}, ${GT()}\nPrice on the site: ${fm(total(r))}, breakfast included`)+pl+(v('nt')?'\n'+v('nt'):'')+`\n${v('nm')}, ${v('ph')}`})})}
if($('#wk'))S.week();if($('#pl'))S.plan();
K.onLang(paint);
})();

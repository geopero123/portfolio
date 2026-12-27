/* Togonidze's Wine Cellar: one booking (visit, date, guests) shared by every form on every page */
{
const {$,$$}=K,P=a=>K.t(a[1],a[0]),J=(h,m,d)=>{for(const k in m)h=h.replaceAll('{'+k+'}',m[k]);return h};
const S={visit:'lunch',date:'',guests:2};
try{Object.assign(S,JSON.parse(sessionStorage.getItem('togo')||'{}'))}catch(e){}
if(!VISITS[S.visit])S.visit='lunch';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const today=iso(L.now());if(S.date&&S.date<=today)S.date='';
const fits=(v,s)=>{const x=VISITS[v];return!x.from||(s.slice(5)>=x.from&&s.slice(5)<=x.to)};
const WK={en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],ka:['კვ','ორ','სა','ოთ','ხუ','პა','შა']};
const short=s=>{const d=day(s),m=d.getMonth();return K.t(`${d.getDate()} ${MN.ka[m]}`,`${WK.en[d.getDay()]} ${d.getDate()} ${MN.en[m].slice(0,3)} ${d.getFullYear()}`)};
const gu=n=>K.t(n+' სტუმარი',n===1?'1 guest':n+' guests'),money=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,' ')+' ₾';
const draw=first=>{try{sessionStorage.setItem('togo',JSON.stringify(S))}catch(e){}
  const v=VISITS[S.visit],sum=v.p*S.guests;
  $$('[data-visit]').forEach(e=>e.value=S.visit);
  $$('[data-date]').forEach(e=>{e.textContent=S.date?short(S.date):K.t('აირჩიეთ დღე','Choose a day');e.classList.toggle('no',!S.date)});
  $$('[data-guests]').forEach(e=>e.textContent=S.guests);
  $$('[data-g]').forEach(b=>b.disabled=b.dataset.g<0?S.guests<2:S.guests>19);
  $$('[data-total]').forEach(e=>L.num(e,sum,money,first?0:420));
  $$('[data-per]').forEach(e=>e.textContent=K.t(`${v.p} ₾ სტუმარზე`,`${v.p} ₾ a guest`)+', '+P(v.h));
  $$('[data-rowvisit]').forEach(e=>e.toggleAttribute('data-on',e.dataset.rowvisit===S.visit))};
const setVisit=v=>{S.visit=v;if(S.date&&!fits(v,S.date)){S.date='';L.toast(K.t('რთვლის დღე 10 სექტემბრიდან 20 ოქტომბრამდეა','Harvest days run from 10 September to 20 October'))}draw()};
K.onLang(()=>{$$('[data-visit]').forEach(e=>e.innerHTML=Object.entries(VISITS).map(([k,x])=>`<option value="${k}">${P(x.n)}, ${x.p} ₾</option>`).join(''));draw(true)});
$$('[data-visit]').forEach(e=>e.addEventListener('change',()=>setVisit(e.value)));
$$('[data-g]').forEach(b=>b.addEventListener('click',()=>{S.guests=K.clamp(S.guests+ +b.dataset.g,1,20);draw()}));
/* links that carry a choice: data-book="visit" */
document.addEventListener('click',e=>{const a=e.target.closest('[data-book]');if(a)setVisit(a.dataset.book)});
const again=()=>{$('.sent')?.remove();$('#f')?.classList.remove('done')};
const toForm=()=>{again();const f=$('#book');f.scrollIntoView({behavior:K.reduced?'auto':'smooth',block:'start'});const go=S.date?$('#fn'):$('#fd');setTimeout(()=>go&&go.focus({preventScroll:true}),K.reduced?0:700)};
$('#quick')?.addEventListener('submit',e=>{e.preventDefault();toForm()});
$$('a[href="#book"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();closeMenu();toForm()}));

/* calendar */
const cal=document.createElement('dialog');cal.className='cal';document.body.append(cal);let ym,src;
const calDraw=()=>{const[y,m]=ym,n=L.now(),first=new Date(y,m,1),pad=(first.getDay()+6)%7,len=new Date(y,m+1,0).getDate(),min=y===n.getFullYear()&&m===n.getMonth(),max=(y-n.getFullYear())*12+m-n.getMonth()>=11;
  const w=[1,2,3,4,5,6,0].map(i=>`<span>${K.t(WK.ka[i],WK.en[i].slice(0,2))}</span>`).join('');let d='';for(let i=0;i<pad;i++)d+='<i></i>';
  for(let i=1;i<=len;i++){const s=iso(new Date(y,m,i));d+=`<button type="button" data-d="${s}"${s<=today||!fits(S.visit,s)?' disabled':''} aria-pressed="${s===S.date}" aria-label="${L.date(new Date(y,m,i))}">${i}</button>`}
  const no=!d.includes('aria-pressed="false" aria-label')||!/data-d="[^"]+" aria/.test(d);
  cal.innerHTML=`<div class="h"><button type="button" class="pv" aria-label="${K.t('წინა თვე','Previous month')}"${min?' disabled':''}></button><b>${K.t(MN.ka[m],MN.en[m])} ${y}</b><button type="button" class="nx" aria-label="${K.t('შემდეგი თვე','Next month')}"${max?' disabled':''}></button></div>
  <p class="q">${no&&VISITS[S.visit].from?K.t('რთვლის დღე 10 სექტემბრიდან 20 ოქტომბრამდეა.','Harvest days run from 10 September to 20 October.'):K.t(MN.ka[m]+' მარანში: ',MN.en[m]+' in the cellar: ')+K.t(YEAR[m].t[1],YEAR[m].t[0].charAt(0).toLowerCase()+YEAR[m].t[0].slice(1))}</p><div class="d">${w}${d}</div><button type="button" class="x">${K.t('დახურვა','Close')}</button>`};
const calOpen=b=>{src=b;let d=S.date?day(S.date):L.now();const v=VISITS[S.visit];if(!S.date&&v.from){const n=L.now(),y=n.getFullYear();d=day(y+'-'+v.from);if(iso(day(y+'-'+v.to))<=today)d=day((y+1)+'-'+v.from);if(d<n)d=n}
  if(!S.date&&!v.from&&startMonth!=null){const n=L.now();d=new Date(n.getFullYear()+(startMonth<n.getMonth()?1:0),startMonth,1)}
  ym=[d.getFullYear(),d.getMonth()];calDraw();cal.style.cssText='';cal.showModal();
  if(innerWidth>700){const r=b.getBoundingClientRect(),h=cal.offsetHeight;cal.style.left=K.clamp(r.left,16,innerWidth-408)+'px';cal.style.top=K.clamp(r.bottom+10+h>innerHeight?r.top-h-10:r.bottom+10,12,Math.max(12,innerHeight-h-12))+'px'}
  (cal.querySelector('[aria-pressed=true]')||cal.querySelector('.d button:not(:disabled)')||cal.querySelector('.nx')).focus()};
let startMonth=null;
$$('[data-date]').forEach(b=>b.addEventListener('click',()=>calOpen(b)));
cal.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===cal||b?.classList.contains('x'))return cal.close();if(!b)return;
  if(b.dataset.d){S.date=b.dataset.d;draw();cal.close();src&&src.focus();return}
  const k=b.classList.contains('nx')?1:-1,d=new Date(ym[0],ym[1]+k,1);ym=[d.getFullYear(),d.getMonth()];calDraw();(cal.querySelector(k>0?'.nx':'.pv')).focus()});
cal.addEventListener('keydown',e=>{const o={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!o||!e.target.dataset.d)return;e.preventDefault();const a=$$('.d button',cal),i=a.indexOf(e.target)+o;for(let j=i;a[j];j+=Math.sign(o)){if(!a[j].disabled){a[j].focus();break}}});

/* the qvevri by month */
const mon=$('#mon');if(mon){const im=$$('.earth .st'),btn=[];let cur=-1,shown=-1;
  const pick=(m,user)=>{const y=YEAR[m],v=VISITS[y.v];cur=m;startMonth=user?m:startMonth;
    if(y.s!==shown){im.forEach(e=>{const k=+e.dataset.s;e.classList.toggle('p',k===shown);e.classList.toggle('a',k===y.s)});shown=y.s}
    btn.forEach((b,i)=>{b.setAttribute('aria-checked',i===m);b.tabIndex=i===m?0:-1});
    $('#qm').textContent=K.t(MN.ka[m],MN.en[m]);$('#qs').textContent=P(y.t);$('#qp').textContent=P(y.p);
    $('#cm').textContent=K.t(`${MN.in[m]} გაგასინჯებთ`,`What you taste in ${MN.en[m]}`);$('#cw').textContent=P(y.w);$('#cf').textContent=P(y.f);
    $('#cv').textContent=P(v.n);$('#cd').textContent=P(v.h);$('#cp').textContent=v.p+' ₾';$('#cb').textContent=K.t(`დაჯავშნეთ ${MN.in[m]}`,`Book a visit in ${MN.en[m]}`)};
  MN.en.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');mon.append(b);btn.push(b);b.addEventListener('click',()=>pick(i,true))});
  mon.addEventListener('keydown',e=>{const o={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[e.key];if(o){e.preventDefault();const n=(cur+o+12)%12;pick(n,true);btn[n].focus()}});
  $('#cb').addEventListener('click',()=>{const n=L.now(),y=n.getFullYear()+(cur<n.getMonth()?1:0);S.visit=YEAR[cur].v;startMonth=cur;if(S.date&&day(S.date).getMonth()!==cur)S.date='';draw();toForm()});
  const load=()=>im.forEach(e=>{if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}});new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'160% 0px'}).observe(mon);
  let now=L.now().getMonth();if(S.date)now=day(S.date).getMonth();
  K.onLang(()=>{btn.forEach((b,i)=>{b.textContent=K.t(MN.kas[i],MN.en[i].slice(0,3));b.setAttribute('aria-label',K.t(MN.ka[i],MN.en[i]))});pick(cur<0?now:cur,false)})}

/* phone menu */
const menu=$('#menu'),mb=$('.mb');
function closeMenu(){if(!menu.classList.contains('on'))return;menu.classList.remove('on');mb.setAttribute('aria-expanded','false');document.body.style.overflow='';$('main').inert=false}
mb.addEventListener('click',()=>{if(menu.classList.contains('on'))return closeMenu();menu.classList.add('on');mb.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';$('main').inert=true;$('a',menu).focus()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){closeMenu();mb.focus()}
  if(e.key==='Tab'&&menu.classList.contains('on')){const a=[mb,...$$('a',menu)],i=a.indexOf(document.activeElement);e.preventDefault();a[(i+(e.shiftKey?-1:1)+a.length)%a.length].focus()}});

/* the request */
const f=$('#f');f?.addEventListener('submit',e=>{e.preventDefault();$$('.err',f).forEach(x=>x.remove());let bad;
  [['#fn',x=>x.trim().length>1,K.t('დაწერეთ სახელი','Please write your name')],['#fp',x=>x.replace(/\D/g,'').length>=6,K.t('დაწერეთ ტელეფონის ნომერი','Please write a phone number')]].forEach(([q,ok,m])=>{const i=$(q),b=!ok(i.value);i.classList.toggle('bad',b);i.setAttribute('aria-invalid',b);if(b){const p=document.createElement('p');p.className='err';p.setAttribute('role','alert');p.textContent=m;i.after(p);bad=bad||i}});
  if(bad)return bad.focus();
  const v=VISITS[S.visit],n=$('#fn').value.trim(),t=$('#fp').value.trim(),q=$('#ft').value.trim(),dt=S.date?short(S.date)+(K.lang==='ka'?', '+day(S.date).getFullYear():''):K.t('დღეზე შევთანხმდეთ','to be agreed'),sum=money(v.p*S.guests);
  const text=K.t(`გამარჯობა! მინდა დავჯავშნო: ${v.n[1]}.\nთარიღი: ${dt}\nსტუმრები: ${S.guests}\nჯამი საიტის მიხედვით: ${sum}\nსახელი: ${n}\nტელეფონი: ${t}${q?'\nშენიშვნა: '+q:''}`,`Hello! I would like to book: ${v.n[0]}.\nDate: ${dt}\nGuests: ${S.guests}\nTotal on the website: ${sum}\nName: ${n}\nPhone: ${t}${q?'\nNote: '+q:''}`);
  K.message({to:K.t('ტოგონიძის ღვინის მარანი','Togonidze’s Wine Cellar'),text});
  setTimeout(()=>f.scrollIntoView({block:'center',behavior:'auto'}),30);
  if(!$('.sent')){const s=document.createElement('div');s.className='sent';f.prepend(s)}
  const s=$('.sent');s.innerHTML=`<h3>${K.t('მოთხოვნა მზადაა','Your request is ready')}</h3><p>${P(v.n)}, ${gu(S.guests)}, ${S.date?short(S.date):K.t('დღეზე შევთანხმდებით','day to be agreed')}. <b>${sum}</b></p><p class="note">${K.t('გიპასუხებთ იმავე დღეს WhatsApp-ზე. სასწრაფოდ დაგვირეკეთ: ','We answer the same day on WhatsApp. If it is urgent, call ')}<a class="lk nb" href="tel:+995591229594">+995 591 22 95 94</a>.</p><button type="button" class="lk">${K.t('შეცვალეთ მოთხოვნა','Change the request')}</button>`;
  f.classList.add('done');$('button',s).onclick=()=>{again();$('#fn').focus()}});
K.onLang(()=>{again();$$('.err').forEach(x=>x.remove())});
L.status(Object.fromEntries(['mon','tue','wed','thu','fri','sat','sun'].map(d=>[d,['10:00','21:00']])));
}

/* Shared by all pages: menu, hours, calendar, booking form. */
{
const $=K.$,$$=K.$$,MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],MG=['იანვრის','თებერვლის','მარტის','აპრილის','მაისის','ივნისის','ივლისის','აგვისტოს','სექტემბრის','ოქტომბრის','ნოემბრის','დეკემბრის'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const H=window.H={date:null,wish:null};
H.d=d=>K.t(`${d.getDate()} ${MK[d.getMonth()]}`,`${d.getDate()} ${ME[d.getMonth()]}`);
/* "by 14 January", with the Georgian ending */
H.by=d=>K.t(`${d.getDate()} ${MG[d.getMonth()].replace(/ს$/,'სთვის')}`,`by ${d.getDate()} ${ME[d.getMonth()]}`);
H.sp=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
L.status({mon:null,tue:['11:00','18:00'],wed:['11:00','18:00'],thu:['11:00','18:00'],fri:null,sat:['11:00','19:00'],sun:['11:00','19:00']});
/* menu */
const m=$('dialog.menu'),mb=$('.top .mb');mb.onclick=()=>{m.showModal();document.documentElement.style.overflow='hidden'};
m.addEventListener('close',()=>{document.documentElement.style.overflow='';mb.focus({preventScroll:true})});$('.mx',m).onclick=()=>m.close();$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()));
/* small panels that hang on a button */
H.pop=(b,p,open)=>{const shut=f=>{if(p.hidden)return;p.hidden=true;b.setAttribute('aria-expanded','false');if(f)b.focus({preventScroll:true})};
  b.addEventListener('click',()=>{if(!p.hidden)return shut();p.hidden=false;b.setAttribute('aria-expanded','true');open&&open();
    const r=p.getBoundingClientRect(),q=b.getBoundingClientRect();p.classList.toggle('up',q.bottom+r.height>innerHeight-(innerWidth<761?84:12)&&q.top>r.height+20);($('[aria-selected=true]:not(:disabled)',p)||$('[data-d]:not(:disabled)',p)||$('button:not(:disabled)',p))?.focus({preventScroll:true})});
  document.addEventListener('pointerdown',e=>{if(!p.contains(e.target)&&!b.contains(e.target))shut()});p.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();shut(true)}});p.addEventListener('focusout',e=>{if(e.relatedTarget&&!p.contains(e.relatedTarget)&&e.relatedTarget!==b)shut()});return shut};
/* calendar: Monday first, past days off */
H.cal=(b,p,{get,set})=>{let v;const now=()=>{const d=L.now();d.setHours(0,0,0,0);return d};
  const draw=f=>{const t=now(),y=v.getFullYear(),mo=v.getMonth(),s=(new Date(y,mo,1).getDay()+6)%7,n=new Date(y,mo+1,0).getDate(),c=get();
    p.innerHTML=`<div class="ch"><button type="button" data-m="-1" aria-label="${K.t('წინა თვე','Previous month')}"${y===t.getFullYear()&&mo===t.getMonth()?' disabled':''}><i></i></button><b>${K.t(MK[mo],ME[mo])} ${y}</b><button type="button" data-m="1" aria-label="${K.t('შემდეგი თვე','Next month')}"><i></i></button></div><div class="cg">${K.t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su').split(' ').map(x=>`<small>${x}</small>`).join('')}${'<span></span>'.repeat(s)}${Array.from({length:n},(_,i)=>{const d=new Date(y,mo,i+1);return`<button type="button" class="num" data-d="${i+1}" aria-label="${H.d(d)}"${d<=t?' disabled':''} aria-selected="${!!c&&+c===+d}">${i+1}</button>`}).join('')}</div>`;
    if(f)$(f,p)?.focus({preventScroll:true})};
  const shut=H.pop(b,p,()=>{const c=get()||new Date(+now()+7*864e5);v=new Date(c.getFullYear(),c.getMonth(),1);draw()});
  p.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.m){v.setMonth(v.getMonth()+ +x.dataset.m);draw(`[data-m="${x.dataset.m}"]`)}else{set(new Date(v.getFullYear(),v.getMonth(),+x.dataset.d));shut(true)}});
  p.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],a=document.activeElement;if(!k||!a.dataset.d)return;e.preventDefault();$(`[data-d="${+a.dataset.d+k}"]:not(:disabled)`,p)?.focus()})};
/* booking form */
const f=$('#f');if(f){
  const days=L.days($('#days'),{name:'visit',skip:[1,5],start:1,count:innerWidth<761?6:7}),sl=$('.slipn',f),done=$('.done'),key='hilda-wish';
  const showW=()=>{const w=H.wish;sl.hidden=!w;if(w)$('p',sl).textContent=w.text()};
  H.setWish=(w,go)=>{H.wish=w;if(w&&w.kind){const r=$(`input[name=kind][value=${w.kind}]`,f);if(r)r.checked=true}showW();if(go){done.hidden=true;f.hidden=false;const s=innerWidth<761?f:$('#book');s.scrollIntoView({behavior:K.reduced?'auto':'smooth'});setTimeout(()=>$('#n').focus({preventScroll:true}),K.reduced?0:900)}};
  $('button',sl).onclick=()=>H.setWish(null);K.onLang(showW);
  f.addEventListener('change',e=>{if(e.target.name==='kind'&&H.wish&&H.wish.kind!==e.target.value)H.setWish(null)});
  $$('[data-kind]').forEach(a=>a.addEventListener('click',()=>{H.setWish(null);$(`input[name=kind][value=${a.dataset.kind}]`,f).checked=true}));
  const from=new URLSearchParams(location.search).get('kind');if(from&&P.kinds[from])$(`input[name=kind][value=${from}]`,f).checked=true;
  const ok=i=>i.id==='t'?i.value.replace(/\D/g,'').length>=9:i.value.trim().length>1,mark=(i,b)=>{i.setAttribute('aria-invalid',!b);i.closest('.fl').querySelector('.er').hidden=b};
  $$('#n,#t',f).forEach(i=>i.addEventListener('input',()=>{if(i.getAttribute('aria-invalid')==='true'&&ok(i))mark(i,true)}));
  f.addEventListener('submit',e=>{e.preventDefault();const n=$('#n'),t=$('#t');[n,t].forEach(i=>mark(i,ok(i)));const bad=[n,t].find(i=>!ok(i));if(bad){bad.focus();return}
    const k=P.kinds[$('input[name=kind]:checked',f).value],note=$('#m')?.value.trim(),day=L.date(days.date);
    const text=[K.t('გამარჯობა! მოზომებაზე ჩაწერა მინდა.','Hello! I would like to book a fitting.'),H.wish?H.wish.text():K.t(k.ka,k.en),K.t('მოსვლის დღე: ','Day of my visit: ')+day,H.date&&!H.wish?.dated?K.t('კაბა მჭირდება: ','I need it on: ')+H.d(H.date):'',note||'',K.t('სახელი: ','Name: ')+n.value.trim(),K.t('ტელეფონი: ','Phone: ')+t.value.trim()].filter(Boolean).join('\n');
    K.message({to:K.t('ატელიე ჰილდა','Atelier Hilda'),text});
    const say=()=>$('#dt').textContent=K.t(`${day}. ${n.value.trim()}, საათზე შესათანხმებლად ამ ნომერზე დაგირეკავთ: ${t.value.trim()}.`,`${L.date(days.date)}. ${n.value.trim()}, we will call you on ${t.value.trim()} to agree on the time.`);
    $('.k-dlg').addEventListener('close',()=>{say();f.hidden=true;done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:K.reduced?'auto':'smooth'})},{once:true})});
  $('.done .lk').onclick=()=>{done.hidden=true;f.hidden=false;$('#n').focus()};
}
}

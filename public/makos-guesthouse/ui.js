/* fields, prices, calendar and the request, the same on every page */
const UI=(()=>{
const{$,$$,t,s,gel,ROOMS,at,iso,sh,lg,nights,guests}=S;let opt=[],subs=[];
const key=r=>r.slice().sort().join('+');
const settle=()=>{opt=S.choices(s.g);if(!opt.some(r=>S.same(r,s.r)))s.r=(opt.find(r=>s.r.every(k=>r.includes(k)))||opt[0]).slice()};
const draw=()=>{const D=S.plan();settle();
 $$('[data-dt]').forEach(e=>e.textContent=sh(at(s.d,e.dataset.dt==='b'?s.n:0)));
 $$('.dt').forEach(e=>{const b=$('b',e).dataset.dt==='b';e.setAttribute('aria-label',(b?t('გამგზავრება','Departure'):t('ჩამოსვლა','Arrival'))+': '+lg(at(s.d,b?s.n:0))+t('. თარიღის შეცვლა','. Change the dates'))});
 $$('[data-v=g]').forEach(e=>e.textContent=s.g);$$('[data-v=n]').forEach(e=>e.textContent=nights(s.n));
 const need=(c=>c?Math.ceil(c/2)+1:1)(S.CAR.filter(k=>s.t.includes(k)).length);
 $$('[data-st]').forEach(e=>{const k=e.dataset.st,v=s[k]+ +e.dataset.d;e.disabled=k==='g'?v<1||v>9:v<need||v>21});
 $$('[data-sel=r]').forEach(e=>{e.innerHTML=opt.map(r=>`<option value="${key(r)}">${S.rn(r)}, ${gel(S.sum(r))}</option>`).join('');e.value=key(s.r)});
 $$('[data-br]').forEach(e=>e.checked=s.b);
 $$('[data-nights]').forEach(e=>e.textContent=nights(s.n)+', '+guests(s.g));
 $$('[data-stay]').forEach(e=>e.textContent=t(`${sh(at(s.d))} – ${sh(at(s.d,s.n))}, ${guests(s.g)}`,`${sh(at(s.d))} to ${sh(at(s.d,s.n))}, ${guests(s.g)}`));
 $$('[data-dates]').forEach(e=>e.textContent=t(`${sh(at(s.d))} – ${sh(at(s.d,s.n))}`,`${sh(at(s.d))} to ${sh(at(s.d,s.n))}`));
 $$('[data-from]').forEach(e=>{const v=S.cost(opt[0]);e.textContent=t(gel(v)+'-\u2060დან','from '+gel(v))});
 $$('[data-total]').forEach(e=>L.num(e,S.cost(s.r),gel));$$('[data-rooms]').forEach(e=>e.textContent=S.rn(s.r));
 $$('[data-cost]').forEach(e=>{const k=e.dataset.cost,small=ROOMS[k].max<s.g;e.textContent=small?t(`${guests(s.g)}: კიდევ ერთი ოთახი დაგჭირდებათ`,`For ${guests(s.g)} you need one more room`):t(`${nights(s.n)}: ${gel(ROOMS[k].p*s.n)}`,`${gel(ROOMS[k].p*s.n)} for ${nights(s.n)}`)});
 $$('[data-pool]').forEach(e=>{const a=S.open(at(s.d)),b=S.open(at(s.d,s.n)),o=a||b;e.dataset.pool=o?'1':'0';e.textContent=o?t('აუზი ამ დღეებში ღიაა','The pool is open on these dates'):t('აუზი ივნისიდან სექტემბრამდეა ღია','The pool is open from June to September')});
 $$('[data-pl]').forEach(e=>{e.hidden=!s.p;$('span',e).textContent=text2(D)});
 subs.forEach(f=>f(D));S.save()};
const text2=D=>D.map((x,i)=>x.q.length?t(`${sh(at(s.d,i))}: ${x.q.map(k=>S.T[k].ka).join(', ')}`,`${sh(at(s.d,i))}: ${x.q.map(k=>S.T[k].en).join(', ')}`):'').filter(Boolean).join(t('; ','; '));
/* ---- calendar: tap the arrival, then the departure */
let dlg,m0,pick=null;
const month=(y,m)=>{const f=new Date(y,m,1),k=(f.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),a=s.d,b=iso(at(s.d,s.n)),td=S.today();let h='';
 for(let i=0;i<k;i++)h+='<i></i>';for(let i=1;i<=n;i++){const d=iso(new Date(y,m,i)),ds=pick||a,de=pick?null:b;h+=`<button type="button" data-day="${d}"${d<td?' disabled':''} class="${d===ds?'a':de&&d===de?'b':de&&d>ds&&d<de?'m':''}${S.open(new Date(y,m,i))?' o':''}" aria-label="${lg(new Date(y,m,i))}"${d===ds||d===de?' aria-pressed="true"':''}>${i}</button>`}
 return`<div class="mo"><h3>${t(S.MK[m],S.ME[m])} ${y}</h3><div class="wd">${(t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su')).split(' ').map(x=>`<span>${x}</span>`).join('')}</div><div class="gd7">${h}</div></div>`};
const cal=()=>{const two=innerWidth>760,n=at(S.today()),mn=new Date(n.getFullYear(),n.getMonth(),1);$('.cb',dlg).innerHTML=month(m0.getFullYear(),m0.getMonth())+(two?month(m0.getFullYear(),m0.getMonth()+1>11?m0.getMonth()+1:m0.getMonth()+1):'');
 $('[data-mv="-1"]',dlg).disabled=m0<=mn;$('.ct',dlg).textContent=pick?t(`ჩამოსვლა ${lg(at(pick))}. ახლა გამგზავრების დღე აირჩიეთ.`,`Arrival ${lg(at(pick))}. Now choose the day you leave.`):t(`${lg(at(s.d))} – ${lg(at(s.d,s.n))}, ${nights(s.n)}`,`${lg(at(s.d))} to ${lg(at(s.d,s.n))}, ${nights(s.n)}`);$('.cn',dlg).textContent=t('ღია აუზის თვეები ხაზითაა მონიშნული. სეზონი სანიმუშოა.','Days with a line: the pool is open. The season is a sample.');$('.cd',dlg).textContent=t('მზადაა','Done')};
const fix=y=>new Date(y.getFullYear(),y.getMonth(),1);
const openCal=()=>{if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';dlg.innerHTML='<div class="cw"><div class="ch"><button type="button" data-mv="-1"><i></i></button><p class="ct" aria-live="polite"></p><button type="button" data-mv="1"><i></i></button></div><div class="cb"></div><div class="cf"><p class="cn"></p><button type="button" class="btn cd"></button></div></div>';document.body.append(dlg);
  dlg.addEventListener('click',e=>{const q=x=>e.target.closest(x),d=q('[data-day]'),v=q('[data-mv]');if(e.target===dlg||q('.cd')){dlg.close();return}if(v){m0=new Date(m0.getFullYear(),m0.getMonth()+ +v.dataset.mv,1);cal();return}
   if(d){const x=d.dataset.day;if(!pick||x<=pick){pick=x;cal()}else{s.d=pick;s.n=Math.min(21,Math.round((at(x)-at(pick))/864e5));pick=null;S.day=1;draw();cal();setTimeout(()=>dlg.close(),320);return}$(`[data-day="${x}"]`,dlg)?.focus()}});dlg.addEventListener('close',()=>{pick=null})}
 $('[data-mv="-1"]',dlg).setAttribute('aria-label',t('წინა თვე','Previous month'));$('[data-mv="1"]',dlg).setAttribute('aria-label',t('შემდეგი თვე','Next month'));dlg.setAttribute('aria-label',t('თარიღები','Dates'));m0=fix(at(s.d));pick=null;cal();dlg.showModal();$('.a',dlg)?.focus({preventScroll:true})};
/* ---- the message a live site would send */
const text=()=>{const v=i=>($(i)?.value||'').trim(),D=S.plan(),tr=s.p?text2(D):'';return t(
 `გამარჯობა! მინდა ოთახის დაჯავშნა.\nჩამოსვლა: ${lg(at(s.d))}\nგამგზავრება: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', საუზმით':''}\nსაიტზე ნაჩვენები ფასი: ${gel(S.cost(s.r))}${tr?`\nდღეების გეგმა: ${tr}`:''}`,
 `Hello! I would like to book a room.\nArrival: ${lg(at(s.d))}\nDeparture: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', with breakfast':''}\nPrice shown on the site: ${gel(S.cost(s.r))}${tr?`\nPlan for the days: ${tr}`:''}`)+`\n\n${v('#nt')?v('#nt')+'\n':''}${v('#nm')}, ${v('#ph')}`};
const go=e=>{const q=x=>e.target.closest(x),st=q('[data-st]'),b=q('[data-pick]');if(q('[data-cal]')){openCal();return}
 if(st){s[st.dataset.st]+= +st.dataset.d;if(st.dataset.st==='n')S.day=Math.min(S.day,s.n);draw()}
 if(b){const k=b.dataset.pick;s.r=(S.choices(s.g).find(r=>r.includes(k))||[k]).slice();draw();$('#book').scrollIntoView()}
 if(q('[data-planned]')){s.p=true;draw()}if(q('[data-unplan]')){s.p=false;draw()}};
const change=e=>{const x=e.target;if(x.dataset.sel==='r')s.r=x.value.split('+');else if('br'in x.dataset)s.b=x.checked;else return;draw()};
const start=()=>{document.addEventListener('click',go);document.addEventListener('change',change);
 $('#f')?.addEventListener('submit',e=>{e.preventDefault();K.message({to:'Makos Guest House',text:text()});$('#sent')?.removeAttribute('hidden')});
 const m=$('#menu'),b=$('#mb');b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});m.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 const h=document.documentElement;K.onLang(l=>{document.title=l==='ka'?h.dataset.tka:h.dataset.ten;draw()})};
return{start,draw,on:f=>{subs.push(f)}}})();

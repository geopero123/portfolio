/* fields, prices, calendar and the request, the same on every page */
const UI=(()=>{
const{$,$$,t,s,gel,ROOMS,at,iso,sh,lg,nights,guests}=S;let opt=[];const subs=[],key=r=>r.slice().sort().join('+');
const settle=()=>{opt=S.choices(s.g);if(!opt.some(r=>S.same(r,s.r)))s.r=(opt.find(r=>s.r.every(k=>r.includes(k)))||opt[0]).slice()};
const draw=()=>{settle();
 $$('[data-dt]').forEach(e=>e.textContent=sh(at(s.d,e.dataset.dt==='b'?s.n:0)));
 $$('[data-cal]').forEach(e=>e.setAttribute('aria-label',t('თარიღები: ','Dates: ')+S.rng()+t('. შეცვლა','. Change')));
 $$('[data-v=g]').forEach(e=>e.textContent=s.g);
 $$('[data-st]').forEach(e=>{const v=s.g+ +e.dataset.d;e.disabled=v<1||v>10});
 $$('[data-sel=r]').forEach(e=>{e.innerHTML=opt.map(r=>`<option value="${key(r)}">${S.rn(r)}, ${gel(S.stay(r))}</option>`).join('');e.value=key(s.r)});
 $$('[data-br]').forEach(e=>e.checked=s.b);
 $$('[data-nights]').forEach(e=>e.textContent=nights(s.n));$$('[data-ng]').forEach(e=>e.textContent=nights(s.n)+', '+guests(s.g));
 $$('[data-dates]').forEach(e=>e.textContent=S.rng());
 $$('[data-from]').forEach(e=>{const v=S.cost(opt[0]);e.textContent=t(gel(v)+'-\u2060დან','from '+gel(v))});
 $$('[data-total]').forEach(e=>L.num(e,S.cost(s.r),gel));$$('[data-rooms]').forEach(e=>e.textContent=S.rn(s.r));
 $$('[data-p]').forEach(e=>L.num(e,ROOMS[e.dataset.p].p[S.season(at(s.d))],gel));
 $$('[data-cost]').forEach(e=>{const k=e.dataset.cost;e.textContent=ROOMS[k].max<s.g?t(`${s.g} სტუმრისთვის კიდევ ერთი ოთახია საჭირო`,`For ${s.g} guests you need one more room`):t(`${nights(s.n)}: ${gel(S.stay([k]))}`,`${gel(S.stay([k]))} for ${nights(s.n)}`)});
 $$('[data-season-of]').forEach(e=>{const k=S.season(at(s.d));e.textContent=t(['ზამთრის ფასი','გაზაფხულის ფასი','ზაფხულის ფასი','რთვლის ფასი'][k],['Winter price','Spring price','Summer price','Harvest price'][k])});
 subs.forEach(f=>f());S.save()};
/* ---- calendar: tap the arrival, then the departure; the night price stands under every day */
let dlg,m0,pick=null;
const month=(y,m)=>{const f=new Date(y,m,1),k=(f.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),a=s.d,b=iso(at(s.d,s.n)),td=S.today();let h='';
 for(let i=0;i<k;i++)h+='<i></i>';for(let i=1;i<=n;i++){const D=new Date(y,m,i),d=iso(D),ds=pick||a,de=pick?null:b,off=d<td;h+=`<button type="button" data-day="${d}"${off?' disabled':''} class="${d===ds?'a':de&&d===de?'b':de&&d>ds&&d<de?'m':''}" aria-label="${lg(D)}${off?'':', '+gel(S.night(opt[0],D))}"${d===ds||d===de?' aria-pressed="true"':''}><b>${i}</b><small>${off?'':S.night(opt[0],D)}</small></button>`}
 return`<div class="mo"><h3>${t(S.MK[m],S.ME[m])} ${y}</h3><div class="wd">${(t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su')).split(' ').map(x=>`<span>${x}</span>`).join('')}</div><div class="gd7">${h}</div></div>`};
const cal=()=>{const two=innerWidth>760,n=at(S.today()),mn=new Date(n.getFullYear(),n.getMonth(),1);$('.cb',dlg).innerHTML=month(m0.getFullYear(),m0.getMonth())+(two?(x=>month(x.getFullYear(),x.getMonth()))(new Date(m0.getFullYear(),m0.getMonth()+1,1)):'');
 $('[data-mv="-1"]',dlg).disabled=m0<=mn;$('.ct',dlg).textContent=pick?t(`ჩამოსვლა: ${lg(at(pick))}. ახლა გამგზავრების დღე აირჩიეთ.`,`Arrival ${lg(at(pick))}. Now choose the day you leave.`):t(`${S.rng()}, ${nights(s.n)}`,`${S.rng()}, ${nights(s.n)}`);$('.cn',dlg).textContent=t(`რიცხვის ქვეშ: ღამის ფასი ლარში, ${guests(s.g)}. ფასები სანიმუშოა.`,`Under each day: price of the night in lari for ${guests(s.g)}. Sample prices.`);$('.cd',dlg).textContent=t('მზადაა','Done')};
const openCal=()=>{if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';dlg.innerHTML='<div class="cw"><div class="ch"><button type="button" data-mv="-1"><i></i></button><p class="ct" aria-live="polite"></p><button type="button" data-mv="1"><i></i></button></div><div class="cb"></div><div class="cf"><p class="cn"></p><button type="button" class="btn cd"></button></div></div>';document.body.append(dlg);
  dlg.addEventListener('click',e=>{const q=x=>e.target.closest(x),d=q('[data-day]'),v=q('[data-mv]');if(e.target===dlg||q('.cd')){dlg.close();return}if(v){m0=new Date(m0.getFullYear(),m0.getMonth()+ +v.dataset.mv,1);cal();return}
   if(d){const x=d.dataset.day;if(!pick||x<=pick){pick=x;cal()}else{s.d=pick;s.n=Math.min(21,Math.round((at(x)-at(pick))/864e5));pick=null;draw();cal();setTimeout(()=>dlg.close(),320);return}$(`[data-day="${x}"]`,dlg)?.focus()}});dlg.addEventListener('close',()=>{pick=null})}
 $('[data-mv="-1"]',dlg).setAttribute('aria-label',t('წინა თვე','Previous month'));$('[data-mv="1"]',dlg).setAttribute('aria-label',t('შემდეგი თვე','Next month'));dlg.setAttribute('aria-label',t('თარიღები','Dates'));const y=at(s.d);m0=new Date(y.getFullYear(),y.getMonth(),1);pick=null;cal();dlg.showModal();$('.a',dlg)?.focus({preventScroll:true})};
/* ---- the message a live site would send */
const text=()=>{const v=i=>($(i)?.value||'').trim();return t(
 `გამარჯობა! მინდა ოთახის დაჯავშნა.\nჩამოსვლა: ${lg(at(s.d))}\nგამგზავრება: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', საუზმით':''}\nსაიტზე ნაჩვენები ფასი: ${gel(S.cost(s.r))}`,
 `Hello! I would like to book a room.\nArrival: ${lg(at(s.d))}\nDeparture: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${S.rn(s.r)}${s.b?', with breakfast':''}\nPrice shown on the site: ${gel(S.cost(s.r))}`)+`\n\n${v('#nt')?v('#nt')+'\n':''}${v('#nm')}, ${v('#ph')}`};
const go=e=>{const q=x=>e.target.closest(x),st=q('[data-st]'),b=q('[data-pick]');if(q('[data-cal]')){openCal();return}
 if(st){s.g=Math.min(10,Math.max(1,s.g+ +st.dataset.d));draw()}
 if(b){const k=b.dataset.pick;s.r=(S.choices(s.g).find(r=>r.includes(k))||[k]).slice();draw();const f=$('#book');if(f){e.preventDefault();f.scrollIntoView()}}};
const change=e=>{const x=e.target;if(x.dataset.sel==='r')s.r=x.value.split('+');else if('br'in x.dataset)s.b=x.checked;else return;draw()};
/* the view moves a little against the wall, so the opening is as deep as it looks */
const depth=()=>{if(K.reduced)return;$$('.view').forEach(v=>K.track(v.parentElement,p=>v.style.setProperty('--py',((p-.5)*-5).toFixed(2)+'%')));
 if(matchMedia('(hover:hover)').matches){let q=0,x=0,c=0;const f=()=>{c+=(x-c)*.09;document.documentElement.style.setProperty('--px',c.toFixed(3)+'%');q=Math.abs(x-c)>.01?requestAnimationFrame(f):0};addEventListener('pointermove',e=>{x=(e.clientX/innerWidth-.5)*-2.4;if(!q)q=requestAnimationFrame(f)},{passive:true})}};
const start=()=>{document.addEventListener('click',go);document.addEventListener('change',change);depth();
 $('#f')?.addEventListener('submit',e=>{e.preventDefault();K.message({to:'Dzveli Galavani',text:text()});$('#sent')?.removeAttribute('hidden')});
 const m=$('#menu'),b=$('#mb');b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});m.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 const h=document.documentElement;K.onLang(l=>{document.title=l==='ka'?h.dataset.tka:h.dataset.ten;draw()})};
return{start,draw,on:f=>{subs.push(f)}}})();

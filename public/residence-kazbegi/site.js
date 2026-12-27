/* Residence Kazbegi: dates, rooms, the view, meals night by night, request */
{
const $=K.$,$$=K.$$,ROOT=$('link[href$="site.css"]').getAttribute('href').replace('site.css','');
/* sample prices in GEL, breakfast included */
const DIN=65,LUN=30,MAXN=14;
const RM={double:['ორადგილიანი ნომერი','Double room',320],twin:['ნომერი ორი საწოლით','Twin room',320],junior:['ნახევარლუქსი','Junior suite',460],suite:['ლუქსი ტერასით','Executive suite',580]};
const SD={'':['სულერთია','No preference'],w:['დასავლეთი, მყინვარწვერი','West, Kazbek'],e:['აღმოსავლეთი, ყუროს ქედი','East, the Kuro ridge']};
const WD=['კვი','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,add=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d+n)};
const dm=d=>K.t(`${d.getDate()} ${MK[d.getMonth()]}`,`${d.getDate()} ${ME[d.getMonth()]}`),sd=d=>K.t(`${WD[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()].slice(0,3)}`,`${WE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`);
const gel=x=>Math.round(x).toLocaleString('en-US').replace(',',K.lang==='ka'?' ':',')+' ₾',today=iso(L.now());
const S={room:'double',from:iso(add(today,14)),n:2,g:2,side:'',d:[],l:[],t:0};
try{const o=JSON.parse(localStorage.getItem('rk-stay2'));if(o&&RM[o.room]&&/^\d{4}-\d\d-\d\d$/.test(o.from)&&o.from>=today&&o.n>0&&o.n<=MAXN&&o.g>0&&o.g<3)Object.assign(S,{room:o.room,from:o.from,n:+o.n,g:+o.g,side:SD[o.side]?o.side:'',t:o.t?1:0,d:Array.isArray(o.d)?o.d:[],l:Array.isArray(o.l)?o.l:[]})}catch(e){}
const cnt=a=>{let c=0;for(let i=0;i<S.n;i++)if(a[i])c++;return c};
const night=i=>RM[S.room][2]+(S.d[i]?DIN*S.g:0)+(S.l[i]?LUN*S.g:0),total=()=>{let t=0;for(let i=0;i<S.n;i++)t+=night(i);return t};
const nights=n=>K.t(n+' ღამე',n+(n===1?' night':' nights')),guests=n=>K.t(n+' სტუმარი',n+(n===1?' guest':' guests')),rname=()=>K.t(...RM[S.room]);
const span=()=>{const a=add(S.from,0),b=add(S.from,S.n),same=a.getMonth()===b.getMonth();return same?K.t(`${a.getDate()}–${dm(b)}`,`${a.getDate()} to ${dm(b)}`):K.t(`${dm(a)} – ${dm(b)}`,`${dm(a)} to ${dm(b)}`)};
const extras=()=>{const a=cnt(S.d),b=cnt(S.l),r=[];if(a)r.push(K.t(`ვახშამი ${a} საღამოს`,`dinner on ${a} evening${a>1?'s':''}`));if(b)r.push(K.t(`საგზალი ${b} დღისთვის`,`packed lunch for ${b} day${b>1?'s':''}`));return r};
const saveS=()=>{try{localStorage.setItem('rk-stay2',JSON.stringify(S))}catch(e){}};

const ledger=()=>{const b=$('#lb');if(!b)return;
 b.innerHTML=Array.from({length:S.n},(_,i)=>{const d=sd(add(S.from,i)),c=(k,a,p,t)=>`<label class="ck"><input type="checkbox" data-k="${k}" data-i="${i}"${a[i]?' checked':''} aria-label="${t}, ${d}"><i></i><span>${gel(p*S.g)}</span></label>`;
  return `<tr><td>${d}</td><td class="c2">${gel(RM[S.room][2])}</td><td>${c('d',S.d,DIN,K.t('ვახშამი','Dinner'))}</td><td>${c('l',S.l,LUN,K.t('საგზალი','Packed lunch'))}</td><td class="num" data-s="${i}">${gel(night(i))}</td></tr>`}).join('')};
const paint=()=>{saveS();const t=total(),x=extras();
 $$('[data-total]').forEach(e=>L.num(e,t,gel));$$('[data-s]').forEach(e=>L.num(e,night(+e.dataset.s),gel,300));
 $$('[data-show]').forEach(e=>{const k=e.dataset.show;e.textContent=k==='g'?guests(S.g):sd(add(S.from,k==='from'?0:S.n))});
 $$('[data-dt]').forEach(e=>{const f=e.dataset.dt==='from';e.min=f?today:iso(add(S.from,1));if(!f)e.max=iso(add(S.from,MAXN));e.value=f?S.from:iso(add(S.from,S.n))});
 $$('[data-g]').forEach(b=>b.disabled=+b.dataset.g<0&&S.g<2);
 $$('[data-when]').forEach(e=>e.textContent=`${span()}, ${guests(S.g)}.`);
 $$('[data-tot]').forEach(e=>{e.textContent=K.t(`${nights(S.n)}: ${gel(RM[e.dataset.tot][2]*S.n)}`,`${gel(RM[e.dataset.tot][2]*S.n)} for ${nights(S.n)}`)});
 $$('[data-sum]').forEach(e=>e.textContent=`${span()}, ${nights(S.n)}, ${guests(S.g)}. ${K.t('საუზმე ფასშია','Breakfast included')}${x.length?', '+x.join(', '):''}.`);
 $$('[data-room]').forEach(e=>e.textContent=rname());$$('[data-line]').forEach(e=>e.textContent=`${span()}, ${nights(S.n)}, ${guests(S.g)}`);
 $$('[data-ex]').forEach(e=>e.textContent=[K.t('საუზმე ფასშია','Breakfast included'),...x,...(S.side?[K.t('მხარე: '+SD[S.side][0],'side: '+SD[S.side][1])]:[])].join(', '));
 $$('[data-bk]').forEach(e=>e.textContent=S.t?K.t('დაჯავშნა, ','Book, ')+gel(t):K.t('თარიღის არჩევა','Check your dates'));
 $$('select[name=rm]').forEach(e=>e.value=S.room);$$('[name=sd2]').forEach(e=>e.value=S.side)};
const all=()=>{ledger();paint();sun()};

/* the view: side and moment */
const V={w:{sunrise:['პირველი სხივი მყინვარწვერს ხვდება','The first light reaches Kazbek','დაბა ამ დროს ჯერ ისევ ჩრდილშია. მწვერვალი 5054 მეტრია.','The town below is still in shade. The summit is 5,054 m high.'],day:['მყინვარწვერი მწვანე კალთების თავზე','Kazbek above the green slopes','დილით ცა უფრო სუფთაა, ნაშუადღევს ხშირად ღრუბლდება.','The sky is clearest in the morning. Clouds often gather after noon.'],sunset:['მზე მყინვარწვერის უკან ჩადის','The sun goes down behind Kazbek','ბორცვზე გერგეტის სამების სილუეტი ჩანს.','On the hill in front you see the outline of Gergeti Trinity Church.'],snow:['მყინვარწვერი თოვლში','Kazbek in snow','ზამთარში თოვლი თითქმის გზამდე ჩამოდის.','In winter the snow comes down almost to the road.']},
e:{sunrise:['ყუროს ქედი მზის ამოსვლამდე','The Kuro ridge before the sun comes over it','მზე ამ ქედის უკნიდან ამოდის, კლდე კი ჯერ ნაცრისფერია.','The sun rises behind this ridge, so the rock is still grey.'],day:['ღრუბლები ყუროს ქედთან','Clouds along the Kuro ridge','მთა დაბის აღმოსავლეთითაა, ყუროს სიმაღლე 4071 მეტრია.','The mountain stands east of the town. Mount Kuro is 4,071 m high.'],sunset:['ბოლო სხივი ყუროს ქედზე','The last sun on the Kuro ridge','საღამოს კლდე ჯერ ოქროსფერი ხდება, მერე ვარდისფერი.','In the evening the rock turns gold and then pink.'],snow:['თოვლიანი კედელი აღმოსავლეთით','The snowy wall to the east','წინ გერგეტის სამებაა. ფოტო ბორცვიდანაა გადაღებული.','Gergeti Trinity Church stands in front. The photo was taken up on the hill.']}};
const W={sd:S.side||'w',mo:'sunrise'},win=$('#win');let pre=false;
/* sunrise and sunset for Stepantsminda, 42.66 N 44.64 E, UTC+4 */
const solar=(d,rise)=>{const r=Math.PI/180,n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1);
 const q=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),c=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const h=Math.acos(Math.cos(90.833*r)/(Math.cos(42.66*r)*Math.cos(c))-Math.tan(42.66*r)*Math.tan(c))/r,m=Math.round(720-4*(44.64+(rise?h:-h))-q+240);return `${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};
const sun=()=>{const e=$('#sun');if(!e)return;const d=add(S.from,0);e.textContent=K.t(`${dm(d)}: მზე ამოდის ${solar(d,1)}-ზე, ჩადის ${solar(d,0)}-ზე.`,`${dm(d)}: sunrise ${solar(d,1)}, sunset ${solar(d,0)}.`)};
const cap=()=>{const v=V[W.sd][W.mo];$('#vt').textContent=K.t(v[0],v[1]);$('#vs').textContent=K.t(v[2],v[3])};
const look=()=>{const src=`${ROOT}img/${W.sd}-${W.mo}.webp`,cur=$('img.a',win);cap();$$('[name=mo]').forEach(r=>r.checked=r.value===W.mo);$$('[name=sd]').forEach(r=>r.checked=r.value===W.sd);if(cur.getAttribute('src')===src)return;
 const im=new Image();im.src=src;im.alt='';const put=()=>{if(src!==`${ROOT}img/${W.sd}-${W.mo}.webp`)return;$$('img',win).slice(0,-1).forEach(x=>x.remove());const old=$('img',win);im.className='a';old.classList.remove('a');old.after(im);if(!K.reduced)im.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease'})};im.decode?im.decode().then(put,put):put()};
if(win){K.onLang(cap);let touched=false;const load=()=>{if(pre)return;pre=true;for(const s of W.sd)for(const m of['sunrise','day','sunset','snow']){const i=new Image();i.src=`${ROOT}img/${s}-${m}.webp`}};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'120% 0px'}).observe(win);
 $('#view').addEventListener('change',e=>{const x=e.target;if(x.name==='sd'||x.name==='mo'){touched=true;W[x.name]=x.value;look();if(x.name==='sd'){pre=false;load()}if(x.name==='sd'){S.side=x.value;S.t=1;paint()}}});
 /* one day passes once by itself */
 if(!K.reduced)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();['day','sunset'].forEach((m,i)=>setTimeout(()=>{if(!touched){W.mo=m;look()}},2600*(i+1)))},{threshold:.6}).observe(win);
 $('[data-side]').addEventListener('click',()=>{S.side=W.sd;S.t=1;paint()});if(S.side)look()}

K.onLang(()=>{$$('select[name=rm]').forEach(e=>e.innerHTML=Object.entries(RM).map(([k,v])=>`<option value="${k}">${K.t(v[0],v[1])}, ${gel(v[2])}</option>`).join(''));
 $$('[name=sd2]').forEach(e=>e.innerHTML=Object.entries(SD).map(([k,v])=>`<option value="${k}">${K.t(v[0],v[1])}</option>`).join(''));all()});
document.addEventListener('change',e=>{const x=e.target;
 if(x.dataset.k){S.t=1;S[x.dataset.k][+x.dataset.i]=x.checked;paint();return}
 if(x.name==='rm'){S.t=1;S.room=x.value;all()}else if(x.name==='sd2'){S.t=1;S.side=x.value;paint()}
 else if(x.dataset.dt){S.t=1;if(x.dataset.dt==='from'){if(x.value&&x.value>=today)S.from=x.value}else if(x.value){const n=Math.round((add(x.value,0)-add(S.from,0))/864e5);S.n=K.clamp(n,1,MAXN)}all()}});
document.addEventListener('click',e=>{const d=e.target.closest('[data-dt]');if(d){try{d.showPicker()}catch(_){}return}
 const g=e.target.closest('[data-g]');if(g){if(S.g===2&&+g.dataset.g>0){L.toast(K.t('მეტი სტუმრისთვის ორი ნომერი მოითხოვეთ შეტყობინებაში','For more guests, ask for two rooms in the message'));return}S.t=1;S.g=K.clamp(S.g+ +g.dataset.g,1,2);all();return}
 const p=e.target.closest('[data-pick]');if(p){S.t=1;S.room=p.dataset.pick;all()}});
$$('form.plate').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();S.t=1;paint();$(f.getAttribute('action')).scrollIntoView({behavior:K.reduced?'auto':'smooth'})}));
const ch=$('#chg');ch?.addEventListener('click',()=>{const b=$('#ed');b.hidden=!b.hidden;ch.setAttribute('aria-expanded',!b.hidden)});
$('#f')?.addEventListener('submit',e=>{e.preventDefault();const v=i=>$(i)?.value.trim()||'',x=extras(),a=sd(add(S.from,0)),b=sd(add(S.from,S.n)),who=[v('#nm'),v('#ph')].filter(Boolean).join(', '),ms=v('#ms')?'\n'+v('#ms'):'';
 K.message({to:'Residence Kazbegi',text:K.t(
 `გამარჯობა! მინდა ნომრის დაჯავშნა.\n${rname()}, ${guests(S.g)}\nჩამოსვლა: ${a}\nგამგზავრება: ${b} (${nights(S.n)})${S.side?'\nსასურველი მხარე: '+SD[S.side][0]:''}\nსაუზმე${x.length?', '+x.join(', '):''}\nსავარაუდო ფასი: ${gel(total())}${ms}\n${who}`,
 `Hello! I would like to book a room.\n${rname()}, ${guests(S.g)}\nArriving: ${a}\nLeaving: ${b} (${nights(S.n)})${S.side?'\nPreferred side: '+SD[S.side][1]:''}\nBreakfast${x.length?', '+x.join(', '):''}\nEstimate: ${gel(total())}${ms}\n${who}`)})});
$('#qs')?.addEventListener('click',e=>{const b=e.target.closest('.q>button');if(!b)return;const o=b.parentElement,y=!o.classList.contains('o');$$('#qs .q').forEach(q=>{const z=q===o&&y;q.classList.toggle('o',z);$('button',q).setAttribute('aria-expanded',z)})});
/* phone menu: modal dialog, Escape closes it */
const m=$('#menu'),mb=$('.mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
$('.hd button',m).addEventListener('click',()=>m.close());m.addEventListener('click',e=>{if(e.target.closest('a'))m.close()});matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&m.open)m.close()});
}

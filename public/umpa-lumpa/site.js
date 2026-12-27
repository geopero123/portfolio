/* Oompa-Loompa: one party plan (date, children, package, start, extras) that every part of the site reads and changes. Sample prices. */
{
const $=K.$,$$=K.$$,t=K.t,gel=n=>Math.round(n)+' ₾',root=document.body.dataset.root||'';
/* inc = children in the price, max = most children, min = minutes, p = [Mon-Thu, Fri-Sun] */
const P=[{ka:'მცირე',en:'Small',inc:10,max:14,min:120,p:[540,600]},{ka:'საშუალო',en:'Medium',inc:20,max:25,min:150,p:[790,880]},{ka:'დიდი',en:'Large',inc:30,max:35,min:180,p:[1080,1190]}];
const CHILD=28,ADULT=22,TIMES=['11:00','14:45','18:30'];
/* k = packages in which it costs extra; in the others it is already in the price */
const X={dj:{ka:'დიჯეი და კარაოკე',en:'DJ and karaoke',pr:120,k:[0]},hero:{ka:'ანიმაციური გმირი',en:'Costumed character',pr:100,k:[0,1]},half:{ka:'კიდევ 30 წუთი',en:'30 more minutes',pr:150,k:[0,1,2]},photo:{ka:'ფოტოგადაღება',en:'Photographer',pr:180,k:[0,1,2]}};
const we=d=>[0,5,6].includes(d.getDay())?1:0,pick=n=>P.findIndex(p=>n<=p.max);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=n=>{const d=L.now();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d};
const first=()=>{let n=10;while(day(n).getDay()!==6)n++;return day(n)};
const name=k=>t(P[k].ka+' პაკეტი',P[k].en+' package'),kids=n=>t(n+' ბავშვი',n+' children'),hrs=m=>t(String(m/60).replace('.',',')+'\u00a0საათი',m/60+'\u00a0hours');
const clock=(s,m)=>{const[a,b]=s.split(':').map(Number),z=a*60+b+m;return(z/60|0)+':'+String(z%60).padStart(2,'0')};

/* the plan: from the link, else from this visit, else a Saturday with 15 children */
const read=()=>{let q=new URLSearchParams(location.search);if(!q.has('n')&&!q.has('k')&&!q.has('d')){try{q=new URLSearchParams(sessionStorage.getItem('umpa')||'')}catch(e){}}
 const r={d:first(),n:15,k:1,t:'14:45',x:[],a:0},d=q.get('d')||'';
 if(/^\d{4}-\d\d-\d\d$/.test(d)){const v=new Date(d+'T12:00');if(!isNaN(v)&&iso(v)>=iso(day(1))&&v<=day(200))r.d=v}
 const n=parseInt(q.get('n')),k=q.get('k')||'';if(/^[012]$/.test(k)){r.k=+k;r.n=P[r.k].inc}if(n>=5&&n<=35){r.n=n;if(!/^[012]$/.test(k)||n>P[r.k].max)r.k=pick(n)}
 if(TIMES.includes(q.get('t')))r.t=q.get('t');r.x=(q.get('x')||'').split('-').filter(i=>Object.hasOwn(X,i));r.a=K.clamp(parseInt(q.get('a'))||0,0,20);return r};
const s=read(),subs=[];
const query=()=>`d=${iso(s.d)}&n=${s.n}&k=${s.k}&t=${s.t}&x=${s.x.join('-')}&a=${s.a}`;
const sum=()=>{const p=P[s.k],base=p.p[we(s.d)],b=Math.max(0,s.n-p.inc)*CHILD,x=s.x.filter(i=>X[i].k.includes(s.k)),c=x.reduce((q,i)=>q+X[i].pr,0),e=s.a*ADULT;return{base,kids:b,x,ad:e,all:base+b+c+e}};
const mins=()=>P[s.k].min+(s.x.includes('half')?30:0);
const set=o=>{const was=s.k;Object.assign(s,o);
 if('k'in o&&s.n>P[s.k].max)s.n=P[s.k].inc;
 if('n'in o&&!('k'in o)&&s.n>P[s.k].max)s.k=pick(s.n);
 if(s.k!==was&&!('k'in o)&&$('#pl'))L.toast(t(`${s.n} ბავშვისთვის ${P[s.k].ka} პაკეტია საჭირო`,`${s.n} children need the ${P[s.k].en.toLowerCase()} package`));
 try{sessionStorage.setItem('umpa',query())}catch(e){}draw()};
const draw=()=>subs.forEach(f=>f());

/* every main button carries the plan */
subs.push(()=>$$('[data-go]').forEach(b=>b.href=$('#form')?'#form':root+'contact/?'+query()));
subs.push(()=>{const z=sum();$$('[data-date]').forEach(e=>{const w=L.date(s.d).split(', ');e.innerHTML=`${w[1]}<small>${w[0]}</small>`});
 $$('[data-total]').forEach(e=>L.num(e,z.all,gel));
 $$('[data-pname]').forEach(e=>e.textContent=name(s.k)+', '+hrs(mins()));
 $$('[data-when]').forEach(e=>e.textContent=L.date(s.d)+', '+s.t+'–'+clock(s.t,mins()));
 $$('[data-sum]').forEach(e=>e.innerHTML=lines().map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''))});
const added=()=>[...sum().x.map(i=>t(X[i].ka,X[i].en)),s.a?t('სუფრა მშობლებისთვის: ','table for parents: ')+s.a:''].filter(Boolean);
const lines=()=>[[t('თარიღი','Date'),L.date(s.d)],[t('დრო','Time'),s.t+'–'+clock(s.t,mins())],[t('ბავშვები','Children'),s.n],[t('პაკეტი','Package'),t(P[s.k].ka,P[s.k].en)+', '+hrs(mins())],added().length&&[t('დამატებით','Extras'),added().join(', ')]].filter(Boolean);

/* minus / number / plus, any number of them for the same value */
const step=(el,key,min,max,label)=>{el.innerHTML='<button type="button"></button><output></output><button type="button"></button>';const[a,b]=$$('button',el),o=$('output',el);
 a.onclick=()=>set({[key]:Math.max(min,s[key]-1)});b.onclick=()=>set({[key]:Math.min(max,s[key]+1)});
 subs.push(()=>{o.textContent=s[key];a.disabled=s[key]<=min;b.disabled=s[key]>=max;a.setAttribute('aria-label',t('ნაკლები: ','Fewer: ')+label());b.setAttribute('aria-label',t('მეტი: ','More: ')+label())})};
$$('[data-kids]').forEach(e=>step(e,'n',5,35,()=>t('ბავშვები','children')));$$('[data-adults]').forEach(e=>step(e,'a',0,20,()=>t('მშობლები','parents')));

/* calendar in a dialog, price of the chosen package under each day */
const MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'],WK=['ორშ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'],WE=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
{const dl=$('#cald'),el=$('#cal'),min=day(1),end=day(200);let y,m,from;
 const cell=i=>{const d=new Date(y,m,i,12),off=iso(d)<iso(min)||d>end;return`<button type="button" data-d="${iso(d)}"${i===1?` style="grid-column:${(d.getDay()+6)%7+1}"`:''} aria-pressed="${iso(d)===iso(s.d)}"${off?' disabled':''} aria-label="${L.date(d)}, ${P[s.k].p[we(d)]} ₾">${i}<small>${off?'':P[s.k].p[we(d)]}</small></button>`};
 const paint=()=>{const n=new Date(y,m+1,0).getDate(),a=y*12+m,pv=a>min.getFullYear()*12+min.getMonth(),nx=a<end.getFullYear()*12+end.getMonth();
  el.innerHTML=`<div class="m"><button type="button" data-m="-1"${pv?'':' disabled'} aria-label="${t('წინა თვე','Previous month')}"></button><b aria-live="polite">${t(MK[m],ME[m])} ${y}</b><button type="button" data-m="1"${nx?'':' disabled'} aria-label="${t('შემდეგი თვე','Next month')}"></button></div><div class="d">${(K.lang==='ka'?WK:WE).map(x=>`<span>${x}</span>`).join('')}${Array.from({length:n},(_,i)=>cell(i+1)).join('')}</div>`;
  $('#calp').textContent=t(`დღის ქვეშ წერია, რა ღირს ${P[s.k].ka} პაკეტი ლარებში. თავისუფალია თუ არა ეს დღე, დარეკვისას გეტყვით. ფასი სანიმუშოა.`,`Under each day is the price of the ${P[s.k].en.toLowerCase()} package in lari. We confirm by phone whether the day is free. Sample prices.`)};
 $$('[data-cal]').forEach(b=>b.addEventListener('click',()=>{from=b;y=s.d.getFullYear();m=s.d.getMonth();paint();dl.showModal();$('[aria-pressed=true]',el)?.focus()}));
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){const a=new Date(y,m+ +b.dataset.m,1);y=a.getFullYear();m=a.getMonth();paint();const f=$(`[data-m="${b.dataset.m}"]`,el);(f.disabled?$('.d button:not(:disabled)',el):f).focus()}else{set({d:new Date(b.dataset.d+'T12:00')});dl.close()}});
 dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.x'))dl.close()});dl.addEventListener('close',()=>from&&from.focus())}

/* the party on one time scale: minutes of every part, clock time under each */
const parts=()=>{const half=s.x.includes('half')?30:0,dj=s.k>0||s.x.includes('dj'),hero=s.k>1||s.x.includes('hero'),kar=dj?[15,20,30][s.k]:0,arr=s.k?20:15,rest=mins()-arr-30-25-kar,play=Math.floor(rest*.42/5)*5;
 return{in:[arr,'შეხვედრა','Welcome'],play:[play,'თამაში','Free play'],ani:[rest-play,hero?'ანიმატორი და გმირი':'ანიმატორი',hero?'Animator and character':'Animator'],kar:[kar,'კარაოკე','Karaoke'],food:[30,'სუფრა','Food'],cake:[25,'ტორტი','Cake']}};
const tip=()=>{const p=P[s.k],low=P.findIndex((o,i)=>i<s.k&&s.n<=o.max),n=t(p.ka+' პაკეტის',p.en+' package');
 if(low>=0){const v=P[low].p[we(s.d)]+Math.max(0,s.n-P[low].inc)*CHILD;return t(`${kids(s.n)} ${P[low].ka} პაკეტშიც ეტევა: ${hrs(P[low].min)}, პაკეტის ფასი ${gel(v)}.`,`${kids(s.n)} also fit the ${P[low].en.toLowerCase()} package: ${hrs(P[low].min)}, package price ${gel(v)}.`)}
 if(s.n>p.inc)return t(`${n} ფასში ${p.inc} ბავშვი შედის. კიდევ ${s.n-p.inc} ბავშვი: ${gel((s.n-p.inc)*CHILD)}.`,`${n}: ${p.inc} children are in the price, ${s.n-p.inc} more cost ${gel((s.n-p.inc)*CHILD)}.`);
 return t(`${n} ფასში ${p.inc} ბავშვი შედის. ფასი სანიმუშოა.`,`${n}: up to ${p.inc} children are in the price. Sample price.`)};
const cost=()=>{const z=sum(),p=P[s.k];return[[name(s.k)+', '+(we(s.d)?t('პარასკევი–კვირა','Friday to Sunday'):t('ორშაბათი–ხუთშაბათი','Monday to Thursday')),z.base],z.kids&&[t(`კიდევ ${s.n-p.inc} ბავშვი`,`${s.n-p.inc} more children`),z.kids],...z.x.map(i=>[t(X[i].ka,X[i].en),X[i].pr]),z.ad&&[t(`სუფრა ${s.a} მშობლისთვის`,`Table for parents: ${s.a}`),z.ad]].filter(Boolean)};
if($('#pl')){
 const sk=L.seg($('[data-pk]'),v=>set({k:+v})),st=L.seg($('[data-time]'),v=>set({t:v})),bar=$('[data-bar]'),ex=$('[data-extras]');
 ex.addEventListener('change',e=>{const i=e.target.value;set({x:e.target.checked?[...s.x,i]:s.x.filter(y=>y!==i)})});let sig='';
 subs.push(()=>{sk.value=s.k;st.value=s.t;const p=parts();let m=0;
  $$('[data-p]',bar).forEach(li=>{const[w,ka,en]=p[li.dataset.p];li.style.setProperty('--m',w);li.classList.toggle('off',!w);$('b',li).textContent=clock(s.t,m);$('.lb span',li).textContent=t(ka,en);m+=w});$('.end b',bar).textContent=clock(s.t,m);
  const now=s.k+K.lang;if(now!==sig){sig=now;ex.innerHTML=Object.entries(X).map(([i,x])=>x.k.includes(s.k)?`<label><input type="checkbox" value="${i}"><span>${t(x.ka,x.en)}<b>+${gel(x.pr)}</b></span></label>`:`<label class="in"><input type="checkbox" checked disabled><span>${t(x.ka,x.en)}<b>${t('ფასში შედის','included')}</b></span></label>`).join('')}
  $$('input:not(:disabled)',ex).forEach(i=>i.checked=s.x.includes(i.value));
  $('[data-tip]').textContent=tip();const c=$('[data-cost]');if(c)c.innerHTML=cost().map(([k,v])=>`<div><dt>${k}</dt><dd class="num">${gel(v)}</dd></div>`).join('')});
}
/* package cards and table */
$$('[data-pack]').forEach(b=>{b.addEventListener('click',()=>{const k=+b.dataset.pack;set({k,n:P[k].inc});$('#plan').scrollIntoView({behavior:K.reduced?'auto':'smooth'})});subs.push(()=>b.classList.toggle('on',s.k===+b.dataset.pack))});

/* forms end in a WhatsApp message with the whole plan */
$$('form[data-ask]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=n=>f.elements[n]?f.elements[n].value.trim():'',x=added().join(', ');
 K.message({to:t('უმპა ლუმპა','Oompa-Loompa'),text:[t('გამარჯობა! მინდა გავიგო, თავისუფალია თუ არა ეს დღე დაბადების დღისთვის.','Hello! I would like to know if this day is free for a birthday party.'),t('თარიღი: ','Date: ')+L.date(s.d)+', '+s.t+'–'+clock(s.t,mins()),t('ბავშვების რაოდენობა: ','Children: ')+s.n,t('პაკეტი: ','Package: ')+t(P[s.k].ka,P[s.k].en)+', '+hrs(mins()),x&&t('დამატებით: ','Extras: ')+x,t('სავარაუდო ჯამი: ','Estimated total: ')+gel(sum().all),v('age')&&t(`იუბილარი ${v('age')} წლის ხდება`,`The birthday child turns ${v('age')}`),v('note'),[v('name'),v('phone')].filter(Boolean).join(', ')].filter(Boolean).join('\n')})}));

/* phone menu, hours, start */
const mb=$('.mb'),mn=$('.menu');mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('.x'))mn.close()});mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
const H=['11:00','22:00'];L.status({mon:H,tue:H,wed:H,thu:H,fri:H,sat:H,sun:H});
K.onLang(draw);
}

{
const $=K.$,$$=K.$$,T=(en,ka)=>K.t(ka,en),day=864e5;
const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MK=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'];
const DE=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],DK=['ორშ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'];
const DL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],DLK=['ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი','კვირა'];
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),sd=d=>d.getDate()+' '+T(M,MK)[d.getMonth()];
/* six weeks from the next Monday; out of season the first six weeks of the next winter */
let m0=L.now();m0=add(m0,(8-m0.getDay())%7||7);
{const n=m0.getMonth()*100+m0.getDate();if(n>=315&&n<1114){let d=new Date(m0.getFullYear(),11,14);m0=add(d,(8-d.getDay())%7)}}
const W=[0,1,2,3,4,5].map(i=>add(m0,i*7)),range=i=>{const a=W[i],b=add(a,6);return a.getMonth()===b.getMonth()?`${a.getDate()}–${sd(b)}`:`${sd(a)} – ${sd(b)}`};
/* sample places left: week by group */
const P=[[2,0,3,1],[0,2,1,4],[4,3,0,2],[5,4,3,3],[3,5,6,4],[6,4,5,6]];
const G=[['First steps, 5 to 7 years','პირველი ნაბიჯები, 5-7 წელი'],['First steps, 8 to 10 years','პირველი ნაბიჯები, 8-10 წელი'],['First turns','პირველი მოსახვევები'],['Blue runs','ლურჯი ტრასები']];
const LV=[['Has never skied','ჯერ არ უსრიალია'],['Can stop and turn','ჩერდება და უხვევს'],['Skis blue runs alone','ლურჯ ტრასაზე თავად სრიალებს']];
const SK=[
[['Boots, balance, sliding on the flat','ფეხსაცმელი, წონასწორობა და სრიალი სწორზე'],['Stopping with a snowplough','გაჩერება „გუთნით“'],['First turns','პირველი მოსახვევები'],['First ride on the beginners’ lift','პირველად დამწყებთა საბაგიროზე'],['Turns from top to bottom','მოსახვევები თავიდან ბოლომდე']],
[['We watch each child ski and set the group','ვნახავთ, ვინ როგორ სრიალებს, და ჯგუფს შევარჩევთ'],['Even turns at a steady speed','თანაბარი მოსახვევები მშვიდი სიჩქარით'],['First blue run','პირველი ლურჯი ტრასა'],['Skis closer together','თხილამურები ერთმანეთთან ახლოს'],['A whole blue run without a stop','მთელი ლურჯი ტრასა გაუჩერებლად']],
[['We watch each child ski and set the group','ვნახავთ, ვინ როგორ სრიალებს, და ჯგუფს შევარჩევთ'],['Parallel turns','პარალელური მოსახვევები'],['Poles and rhythm','ჯოხები და რიტმი'],['A longer blue run','უფრო გრძელი ლურჯი ტრასა'],['A small slalom course','პატარა სლალომი']]];
const RP=['We repeat what was hardest','ვიმეორებთ იმას, რაც ყველაზე მეტად გაუჭირდა'];
const AF=[['Paper and paint','ქაღალდი და საღებავები'],['Snow tubing','ტიუბინგი'],['Board games','სამაგიდო თამაშები'],['Building in the snow','თოვლის ციხესიმაგრე'],['Baking','ვაცხობთ ერთად'],['Snow tubing','ტიუბინგი'],['Drawing and a film','ხატვა და ფილმი']];
const S={age:6,lv:0,prog:'ski',gear:'ours',w:0,d:[0,1,2,3,4]};
try{const o=JSON.parse(sessionStorage.getItem('wk')||'{}');if(Array.isArray(o.d)&&o.d.length&&W[o.w])Object.assign(S,o)}catch(e){}
const save=()=>{try{sessionStorage.setItem('wk',JSON.stringify(S))}catch(e){}};
const grp=()=>S.lv?S.lv+1:S.age>7?1:0,left=i=>S.prog==='ski'?P[i][grp()]:6,lari=n=>Math.round(n).toLocaleString('en-US').replace(',',T(',',' '))+' ₾';
const fix=()=>{if(!left(S.w))S.w=W.findIndex((_,i)=>left(i))};
const price=(g=S.prog)=>{const r=g==='club'?100:g==='priv'?150:S.gear==='own'?270:300,n=S.d.length,s=r*n,o=g==='ski'&&n>4?s*.1:0;return{r,n,s,o,t:s-o}};
const nd=n=>T(n+(n>1?' days':' day'),n+' დღე');
const days=()=>{const a=S.d,run=a.length>1&&a.every((x,i)=>!i||x===a[i-1]+1);return run?T(`${DL[a[0]]} to ${DL[a.at(-1)]}`,`${DLK[a[0]]} – ${DLK[a.at(-1)]}`):a.map(x=>T(DE,DK)[x]).join(', ')};
const prog=()=>S.prog==='priv'?T('Private lesson, 1 hour a day','ინდივიდუალური გაკვეთილი, დღეში 1 საათი'):S.prog==='club'?T('Kids club only','მხოლოდ ბავშვთა კლუბი'):S.gear==='own'?T('Ski school and club, own equipment','სკოლა და კლუბი, საკუთარი აღჭურვილობით'):T('Ski school and club, our equipment','სკოლა და კლუბი, ჩვენი აღჭურვილობით');
const gname=()=>S.prog==='priv'?T('One instructor, one child','ერთი ინსტრუქტორი, ერთი ბავშვი'):S.prog==='club'?T('Kids club, 5 to 10 years','ბავშვთა კლუბი, 5-10 წელი'):T(...G[grp()]);
const tog=i=>{if(S.d.includes(i)){if(S.d.length<2){L.toast(T('Choose at least one day','აირჩიეთ ერთი დღე მაინც'));return}S.d=S.d.filter(x=>x!==i)}else S.d=[...S.d,i].sort((a,b)=>a-b)};
const yrs=()=>T(`${S.age} years old`,`${S.age} წლის`);
const rows=a=>a.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
const sum=()=>rows([[T('Child','ბავშვი'),yrs()],[T('Group','ჯგუფი'),gname()],[T('Week','კვირა'),range(S.w)],[T('Days','დღეები'),days()],[T('Programme','პროგრამა'),prog()]]);
const paint=[];const draw=()=>{fix();save();paint.forEach(f=>f());$$('[data-sum]').forEach(e=>e.innerHTML=sum());$$('[data-tot]').forEach(e=>L.num(e,price().t,lari));$$('[data-days]').forEach(e=>e.textContent=nd(price().n))};
/* message */
const send=f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const v=n=>(f.elements[n]?.value||'').trim(),nt=v('note');
  K.message({to:'Weekendys Snow Club',text:[T('Hello! I would like to book days for my child.','გამარჯობა! მინდა ბავშვისთვის დღეები დავჯავშნო.'),'',`${T('Child','ბავშვი')}: ${yrs()}${S.prog==='club'?'':', '+T(...LV[S.lv]).toLowerCase()}`,`${T('Group','ჯგუფი')}: ${gname()}`,`${T('Week','კვირა')}: ${range(S.w)}`,`${T('Days','დღეები')}: ${days()}`,prog(),`${T('Sample total','სანიმუშო ჯამი')}: ${lari(price().t)}`,nt?`${T('Note','შენიშვნა')}: ${nt}`:'','',`${T('Name','სახელი')}: ${v('name')}`,`${T('Phone','ტელეფონი')}: ${v('tel')}`].filter((x,i,a)=>x||a[i-1]).join('\n')})});
$$('form[data-ask]').forEach(send);
/* short selects on the home and contact pages */
$$('[data-sel]').forEach(s=>{const k=s.dataset.sel;paint.push(()=>{s.innerHTML=(k==='age'?[5,6,7,8,9,10].map(a=>[a,T(a+' years',a+' წლის')]):k==='lv'?LV.map((l,i)=>[i,T(...l)]):k==='prog'?[['ski,ours',T("School and club, our equipment","სკოლა და კლუბი, ჩვენი აღჭურვილობით")],['ski,own',T("School and club, own equipment","სკოლა და კლუბი, საკუთარი აღჭურვილობით")],['club',T('Kids club only','მხოლოდ ბავშვთა კლუბი')],['priv',T('Private lesson, 1 hour a day','ინდივიდუალური გაკვეთილი, დღეში 1 საათი')]]:W.map((_,i)=>[i,range(i)+(left(i)?'':T(', full',', ადგილი არ არის')),!left(i)])).map(([v,t,x])=>`<option value="${v}"${x?' disabled':''}>${t}</option>`).join('');s.value=k==='prog'?S.prog+(S.prog==='ski'?','+S.gear:''):S[k];if(k==='lv')s.closest('.f').hidden=S.prog==='club'&&!s.closest('.qk')});s.addEventListener('change',()=>{if(k==='prog'){const[p,g]=s.value.split(',');S.prog=p;if(g)S.gear=g}else S[k]=+s.value;if(s.closest('.qk'))S.prog='ski';draw()})});
/* price at once: quick start on the photo, total under the week */
const qt=$('[data-qt]');
if(qt)paint.push(()=>{const p=price('ski');L.num(qt,p.t,lari);$('[data-qd]').textContent=S.gear==="own"?T(`${nd(p.n)}, own equipment`,`${nd(p.n)}, საკუთარი აღჭურვილობით`):T(`${nd(p.n)}, equipment and meals`,`${nd(p.n)}, აღჭურვილობით`)});
/* one week on one slope: a press adds or removes a day, the track shows what is learned */
const dy=$('[data-dy]');
if(dy){const lv=$('[data-lvs]'),D7=[0,1,2,3,4,5,6];
  /* per level and day: turns, width of the turns, distance between the skis, kind */
  const TR=[[[0,0,6],[0,0,6,'v'],[1,.17,6],[0,0,6,'l'],[2,.19,6],[2,.19,6],[2,.19,6]],[[1,.15,6],[2,.17,6],[2,.2,6],[2,.2,3.5],[3,.2,3.5],[3,.2,3.5],[3,.2,3.5]],[[1,.15,4],[2,.2,3.5],[3,.16,3.5],[2,.22,3.5],[4,.17,3.5],[4,.17,3.5],[4,.17,3.5]]];
  const st=x=>{x=K.clamp(x);return x*x*(3-2*x)};
  lv.innerHTML=LV.map((_,i)=>`<button type="button" data-l="${i}"></button>`).join('');
  dy.innerHTML=D7.map(i=>`<button type="button" data-d="${i}"><span class="dh"><span><b></b><small></small></span><i></i></span><span class="tk" style="--n:${i}"><svg aria-hidden="true"><path class="lo"/><path class="lo"/><path class="hi"/><path class="hi"/></svg></span><span class="dx"><b></b><span></span></span></button>`).join('');
  const b=$$('button',dy),tk=()=>{const V=innerWidth<=960;b.forEach((x,i)=>{const s=$('svg',x),w=s.clientWidth,h=s.clientHeight;if(!w)return;const a=TR[S.lv],[f,A,g,k]=a[i],len=V?h:w,wd=V?w:h,one=n=>!a[n]||a[n][0]===f&&a[n][1]===A;
    const mid=t=>{let e=1;if(!one(i-1))e*=st(t/.3);if(!one(i+1))e*=st((1-t)/.3);const base=V?.5:.3+.4*(i+t)/7;return(base+e*A*(V?1.25:1)*Math.sin(t*f*6.2832))*wd};
    const rail=q=>{let p='';for(let n=-3;n<=83;n++){const t=n/80,d=.004,sl=(mid(t+d)-mid(t-d))/(2*d*len),m=Math.hypot(1,sl),G=q*(g+(k==='v'?8*Math.sin(K.clamp(t)*Math.PI)**2:0)),X=t*len-G*sl/m,Y=mid(t)+G/m;p+=(p?'L':'M')+(V?[Y,X]:[X,Y]).map(v=>v.toFixed(1)).join(' ')}return p};
    const P=$$('path',s),r=[rail(-1),rail(1)];P.forEach((e,n)=>{e.setAttribute('d',r[n%2]);if(n>1)e.style.strokeDasharray=k==='l'?'1 11':''})})};
  paint.push(()=>{$$('button',lv).forEach((x,i)=>{x.textContent=T(...LV[i]);x.setAttribute('aria-pressed',i===S.lv)});
    b.forEach((x,i)=>{const on=S.d.includes(i),n=S.d.indexOf(i),k=on?n:i,d=add(W[S.w],i);x.setAttribute('aria-pressed',on);$('.dh b',x).textContent=innerWidth>1100||innerWidth<=960&&innerWidth>500?T(DL,DLK)[i]:T(DE,DK)[i];$('.dh small',x).textContent=sd(d);
      $('.dx b',x).textContent=T(...(SK[S.lv][i]||RP));$('.dx span',x).textContent=T(...AF[i])});
    const p=price('ski');$('[data-od]').textContent=T(`${nd(p.n)}: ${days()}`,`${nd(p.n)}: ${days()}`);$('[data-og]').textContent=(S.gear==='own'?T('School and club, own equipment','სკოლა და კლუბი, საკუთარი აღჭურვილობით'):T('School, club, meals and equipment','სკოლა, კლუბი, კვება და აღჭურვილობა'))+(p.o?T(', 10% off included',', 10%-იანი ფასდაკლებით'):'');L.num($('[data-ot]'),p.t,lari);tk()});
  new ResizeObserver(tk).observe(dy);
  lv.addEventListener('click',e=>{const x=e.target.closest('[data-l]');if(x){S.lv=+x.dataset.l;S.prog='ski';draw()}});
  dy.addEventListener('click',e=>{const x=e.target.closest('[data-d]');if(!x)return;tog(+x.dataset.d);S.prog='ski';draw()})}
/* day buttons on the contact page */
const dc=$('[data-dc]');
if(dc){dc.innerHTML=DE.map((_,i)=>`<label class="tile"><input type="checkbox" value="${i}"><span><b></b><small></small></span></label>`).join('');
  paint.push(()=>$$('.tile',dc).forEach((x,i)=>{const n=$('input',x);n.checked=S.d.includes(i);n.setAttribute('aria-label',T(DL,DLK)[i]);$('b',x).textContent=T(DE,DK)[i];$('small',x).textContent=add(W[S.w],i).getDate()}));
  dc.addEventListener('change',e=>{tog(+e.target.value);draw()})}
/* buttons that take a programme along to the form */
document.addEventListener('click',e=>{const a=e.target.closest('[data-set],[data-ski]');if(!a)return;if(a.dataset.set){const[p,g]=a.dataset.set.split(',');S.prog=p;if(g)S.gear=g}else S.prog='ski';draw()});
/* weeks page: the planner */
const pf=$('#plan');
if(pf){const R=(n,v)=>$$(`[name=${n}]`,pf).forEach(x=>x.checked=x.value===String(v)),wb=$('[data-wk]',pf),db=$('[data-dd]',pf);
  paint.push(()=>{
    wb.innerHTML=W.map((_,i)=>{const n=left(i);return`<label class="tile"><input type="radio" name="w" value="${i}"${n?'':' disabled'}><span><b>${range(i)}</b><small>${S.prog!=='ski'?T('places free','ადგილი არის'):n?T(n+(n>1?' places left':' place left'),`დარჩა ${n} ადგილი`):T('full','ადგილი არ არის')}</small></span></label>`}).join('');
    db.innerHTML=DE.map((_,i)=>`<label class="tile"><input type="checkbox" name="d" value="${i}"${S.d.includes(i)?' checked':''} aria-label="${T(DL,DLK)[i]}, ${sd(add(W[S.w],i))}"><span><b>${T(DE,DK)[i]}</b><small>${add(W[S.w],i).getDate()}</small></span></label>`).join('');
    R('age',S.age);R('lv',S.lv);R('prog',S.prog);R('gear',S.gear);R('w',S.w);$('[data-gear]',pf).hidden=S.prog!=='ski';$('[data-lvl]',pf).hidden=S.prog==='club';
    const p=price(),ski=S.prog==='ski';
    $('[data-g]').textContent=gname();$('[data-gd]').textContent=S.prog==='priv'?range(S.w):T(`${range(S.w)}, ${ski?'up to 6 children, ':''}10:00 to 17:00`,`${range(S.w)}, ${ski?'ჯგუფში 6 ბავშვამდე, ':''}10:00-17:00`);
    $('[data-dp]').innerHTML=S.d.map((d,i)=>`<li><b>${T(DE,DK)[d]} ${add(W[S.w],d).getDate()}</b><span>${S.prog==='priv'?T('1 hour with your own instructor','1 საათი პირად ინსტრუქტორთან'):(ski?T(...(SK[S.lv][i]||RP))+'. ':'')+T(...AF[d])}</span></li>`).join('');
    const pk=[['Waterproof jacket and trousers','წყალგაუმტარი ქურთუკი და შარვალი'],['Two pairs of long socks','ორი წყვილი გრძელი წინდა'],['Two pairs of gloves','ორი წყვილი ხელთათმანი'],['Neck warmer','ბაფი'],['Sunscreen','მზისგან დამცავი კრემი'],['Slippers, dry clothes','ჩუსტები და მშრალი ტანსაცმელი'],['Water bottle','წყლის ბოთლი']];
    if(S.prog!=='club')pk.splice(4,0,['Goggles','სათხილამურო სათვალე']);if(S.age<7)pk.push(['Spare trousers','სათადარიგო შარვალი']);
    if(ski&&S.gear==='own')pk.unshift(['Skis, boots, helmet, with a name on each','თხილამურები, ფეხსაცმელი და ჩაფხუტი, წარწერით']);
    $('[data-pk]').innerHTML=pk.map(x=>`<li>${T(...x)}</li>`).join('');
    $('[data-cost]').innerHTML=rows([[`${p.n} × ${lari(p.r)}`,lari(p.s)],...(p.o?[[T('Five days or more, 10% off','5 დღიდან 10%-იანი ფასდაკლება'),'−'+lari(p.o)]]:[])])});
  pf.addEventListener('change',e=>{const{name:n,value:v}=e.target;
    if(n==='d'){const a=$$('[name=d]:checked',pf).map(x=>+x.value);if(!a.length){e.target.checked=true;L.toast(T('Choose at least one day','აირჩიეთ ერთი დღე მაინც'));return}S.d=a}
    else S[n]=n==='prog'||n==='gear'?v:+v;draw();const f=$(`[name=${n}][value="${v}"]`,pf);f&&f.focus({preventScroll:true})});
  pf.addEventListener('submit',e=>e.preventDefault())}
/* weeks page: places by week and group */
const wt=$('[data-wt]');
if(wt){paint.push(()=>{wt.innerHTML=W.map((_,i)=>`<tr><th scope="row">${range(i)}</th>${G.map((g,j)=>`<td data-g="${T(...g).replace(/ to (\d+) years| წელი/,(m,n)=>n?'–'+n:'')}">${P[i][j]?`<button type="button" data-c="${i},${j}" aria-pressed="${S.prog==='ski'&&S.w===i&&grp()===j}" aria-label="${range(i)}, ${T(...g)}: ${T(P[i][j]+' places',P[i][j]+' ადგილი')}"><b>${P[i][j]}</b> ${T('of 6','/ 6')}</button>`:`<div class="no">${T('Full','შევსებულია')}</div>`}</td>`).join('')}<td class="n">1,350 ₾</td></tr>`.replace('1,350 ₾',lari(1350))).join('')});
  wt.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const[i,j]=b.dataset.c.split(',').map(Number);S.prog='ski';S.w=i;S.lv=j<2?0:j-1;if(j===0&&S.age>7)S.age=6;if(j===1&&S.age<8)S.age=8;draw();$('#plan').scrollIntoView({behavior:K.reduced?'auto':'smooth',block:'start'});L.toast(range(i)+': '+T(...G[j]))})}
/* packing list: ticks stay on this phone */
const ck=$$('.ck input');if(ck.length){let o=[];try{o=JSON.parse(localStorage.getItem('wk-pack')||'[]')}catch(e){}ck.forEach((c,i)=>{c.checked=!!o[i];c.addEventListener('change',()=>{try{localStorage.setItem('wk-pack',JSON.stringify(ck.map(x=>x.checked)))}catch(e){}})})}
/* phone menu */
const m=$('.menu'),mb=$('.mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});$('.x',m).addEventListener('click',()=>m.close());m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
K.onLang(draw);
}

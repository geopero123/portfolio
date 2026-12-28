/* parts used on every page: steppers, ages, calendar, raft plan, form, menu */
const UI=(()=>{
const{$,$$,t,s}=S;
/* the raft from above: guide at the stern, up to six guests. sw/sh from the drawing 300 x 132 */
const SEAT=[[205,34],[205,98],[152,30],[152,102],[99,30],[99,102]];
const raft=(list,{guide=true,label=true}={})=>`<svg viewBox="0 0 300 132" aria-hidden="true"><path class="rs" d="M64 12H214C252 12 288 38 290 66C288 94 252 120 214 120H64C34 120 14 98 14 66S34 12 64 12Z"/><path class="ri" d="M68 32H206C232 32 258 50 260 66C258 82 232 100 206 100H68C46 100 34 86 34 66S46 32 68 32Z"/><path class="tw2" d="M116 32V100M168 32V100M222 36V96"/>
${guide?'<g class="sg"><circle cx="42" cy="66" r="13"/><path d="M42 53V79M29 66H55"/></g>':''}${SEAT.map(([x,y],i)=>{const p=list[i];return p===undefined?`<circle class="se" cx="${x}" cy="${y}" r="13"/>`:`<g class="sp${p?' kid':''}"><path d="M${x-4} ${y<66?y-10:y+10}L${x+14} ${y<66?y-26:y+26}" class="pd"/><circle cx="${x}" cy="${y}" r="${p?13:15}"/>${p&&label?`<text x="${x}" y="${y+5}" text-anchor="middle">${p}</text>`:''}</g>`}).join('')}</svg>`;
const crew=()=>[...Array(s.ad).fill(0),...s.kids];
/* group: adults, children, their ages */
const group=el=>{const id=el.dataset.group;
 el.innerHTML=`<div class="gr"><span class="lb"></span><span class="step"><button type="button" data-a="-1"><i></i></button><output aria-live="polite"></output><button type="button" data-a="1"><i class="p"></i></button></span></div><div class="gr"><span class="lb"></span><span class="step"><button type="button" data-c="-1"><i></i></button><output aria-live="polite"></output><button type="button" data-c="1"><i class="p"></i></button></span></div><div class="ages" hidden><span class="lb"></span><div></div></div>`;
 const[la,lc]=$$('.gr .lb',el),[oa,oc]=$$('output',el),box=$('.ages',el);
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)S.set('ad',K.clamp(s.ad+ +b.dataset.a,1,18));else if(b.dataset.c)S.set('kids',+b.dataset.c>0?[...s.kids,8].slice(0,12):s.kids.slice(0,-1))});
 box.addEventListener('change',e=>{const k=[...s.kids];k[+e.target.dataset.i]=+e.target.value;S.set('kids',k)});
 const d=()=>{la.textContent=t('ზრდასრული','Adults');lc.textContent=t('ბავშვი (18\u00a0წლამდე)','Children under 18');$('.lb',box).textContent=t('ბავშვების ასაკი','Their ages');oa.textContent=s.ad;oc.textContent=s.kids.length;
  const[am,ap,cm,cp]=$$('.step button',el);am.disabled=s.ad<=1;cm.disabled=!s.kids.length;[am,ap,cm,cp].forEach((b,i)=>b.setAttribute('aria-label',(i<2?t('ზრდასრული: ','Adults: '):t('ბავშვი: ','Children: '))+(i%2?t('მეტი','more'):t('ნაკლები','fewer'))));
  box.hidden=!s.kids.length;$('div',box).innerHTML=s.kids.map((a,i)=>`<select data-i="${i}" id="${id}a${i}" name="age${i}" aria-label="${t(`ბავშვი ${i+1}, ასაკი`,`Age of child ${i+1}`)}">${[...Array(16)].map((_,k)=>`<option value="${k+2}"${k+2===a?' selected':''}>${k+2}</option>`).join('')}</select>`).join('')};
 S.on(d);K.onLang(d)};
/* calendar in a dialog of its own; one for the whole page */
let cal,cm;const openCal=()=>{if(!cal){cal=document.createElement('dialog');cal.className='cal';document.body.append(cal);cal.addEventListener('click',e=>{if(e.target===cal)return cal.close();const b=e.target.closest('button');if(!b)return;if(b.dataset.x!==undefined)cal.close();else if(b.dataset.m){cm=new Date(cm.getFullYear(),cm.getMonth()+ +b.dataset.m,1);draw()}else if(b.dataset.d){S.setDay(b.dataset.d);cal.close()}})}
 const d=S.at(s.d);cm=new Date(d.getFullYear(),d.getMonth(),1);draw();cal.showModal()};
const draw=()=>{const y=cm.getFullYear(),m=cm.getMonth(),now=S.at(S.iso(L.now())),k=S.season(m),pad=(new Date(y,m,1).getDay()+6)%7,len=new Date(y,m+1,0).getDate(),back=y*12+m>now.getFullYear()*12+now.getMonth(),fwd=y*12+m<now.getFullYear()*12+now.getMonth()+12;
 cal.setAttribute('aria-label',t('აირჩიეთ დღე','Choose a day'));
 cal.innerHTML=`<div class="ch"><button type="button" data-m="-1"${back?'':' disabled'} aria-label="${t('წინა თვე','Previous month')}"><i class="l"></i></button><b>${t(S.MK[m],S.ME[m])} ${y}</b><button type="button" data-m="1"${fwd?'':' disabled'} aria-label="${t('შემდეგი თვე','Next month')}"><i></i></button></div><p class="cs ${k||'off'}">${k==='spr'?t('მაღალი წყალი, 14 წლიდან','High water, from 14 years'):k==='fam'?t('მშვიდი წყალი, 6 წლიდან','Calmer water, from 6 years'):t('ოქტომბრიდან მარტის ჩათვლით არ ვჯომარდობთ','No rafting from October to March')}</p><div class="cg">${[1,2,3,4,5,6,0].map(i=>`<span>${t(S.WS[i],S.WE[i].slice(0,2))}</span>`).join('')}${'<i></i>'.repeat(pad)}${[...Array(len)].map((_,i)=>{const x=S.iso(new Date(y,m,i+1)),off=!k||S.at(x)<=now;return`<button type="button" data-d="${x}"${off?' disabled':''}${x===s.d?' aria-current="date"':''} aria-label="${S.lg(x)}">${i+1}</button>`}).join('')}</div><p class="cn">${t('თვეები სანიმუშოა.','The months are samples.')}</p><button type="button" class="cx" data-x>${t('დახურვა','Close')}</button>`};
/* everything on the page that shows the booking */
const show=()=>{const r=S.run(),c=S.cost(),w=S.warn(),b=S.boats();
 $$('[data-day]').forEach(e=>e.textContent=S.sh(s.d));$$('[data-dayl]').forEach(e=>e.textContent=S.lg(s.d));
 $$('[data-runname]').forEach(e=>e.textContent=t(r.ka,r.en));$$('[data-people]').forEach(e=>e.textContent=S.people()+(s.tb?t(', ტრანსპორტით',', with transport'):''));
 $$('[data-total]').forEach(e=>L.num(e,c,v=>Math.round(v)+' ₾'));
 /* the river section always speaks about one of the two Mtkvari runs */
 const q=s.run==='spr'?'spr':'fam',R=S.RUNS[q];$$('[data-rtotal]').forEach(e=>L.num(e,S.cost(q),v=>Math.round(v)+' ₾'));$$('[data-rname]').forEach(e=>e.textContent=S.people());const rb=$('#rbook');if(rb)rb.dataset.pick=q;
 const tx=(k,v)=>$$(k).forEach(e=>e.textContent=v);tx('[data-rmin]',t(`დაახლოებით ${R.min} წუთი`,`about ${R.min} minutes`));tx('[data-rage]',t(`${R.age} წელი`,`${R.age} years`));tx('[data-rgr]',q==='spr'?t('კატეგორია 3-4','Grade 3 to 4'):t('კატეგორია 2-2.5','Grade 2 to 2.5'));
 tx('[data-rwear]',q==='spr'?t('ჰიდროკოსტიუმს ჩვენ მოგცემთ. თან იქონიეთ საცურაო კოსტიუმი, ძველი კედები და მშრალი ტანსაცმელი.','We give you a wetsuit. Bring swimwear, old trainers that may get wet, and dry clothes for afterwards.'):t('საცურაო კოსტიუმი, მაისური და კედები, რომლებიც ფეხზე კარგად გიმაგრიათ. თან იქონიეთ მშრალი ტანსაცმელი.','Swimwear, a T-shirt and trainers that stay on your feet. Bring dry clothes for afterwards.'));
 $$('[data-raft]').forEach(e=>{const l=crew();e.innerHTML=raft(l.slice(0,6));e.setAttribute('role','img');e.setAttribute('aria-label',t('ნავი ზემოდან: ','The raft from above: ')+S.people())});
 $$('[data-more]').forEach(e=>{e.hidden=b<2;e.textContent=t(`და კიდევ ${b-1} ნავი თქვენი ჯგუფისთვის`,`and ${b-1} more boat${b>2?'s':''} for your group`)});
 $$('[data-warn]').forEach(e=>{e.hidden=!w;if(w)e.innerHTML=`<span>${w.txt}</span>${w.fix?`<button type="button" data-fix="${w.fix}">${t('საოჯახო მარშრუტზე გადასვლა','Switch to the family run')}</button>`:''}`});
 $$('[data-run]').forEach(e=>{if(e.matches('input'))e.checked=e.value===s.run});$$('select[data-runs]').forEach(e=>e.value=s.run)};
/* links that carry a run with them */
document.addEventListener('click',e=>{const a=e.target.closest('[data-pick]'),f=e.target.closest('[data-fix]'),c=e.target.closest('[data-cal]');if(a)S.setRun(a.dataset.pick);if(f)S.setRun(f.dataset.fix);if(c)openCal()});
document.addEventListener('change',e=>{if(e.target.matches('[data-run]'))S.setRun(e.target.value);if(e.target.matches('select[data-runs]'))S.setRun(e.target.value)});
const form=()=>{const f=$('#f');if(!f)return;const ok=$('#sent'),tk=$('#tb');tk.checked=s.tb;tk.addEventListener('change',()=>S.set('tb',tk.checked));f.noValidate=true;
 const err=(i,m)=>{const e=$('#e-'+i.id);i.setAttribute('aria-invalid',!!m);e.hidden=!m;e.textContent=m||''};
 const test=i=>{const v=i.value.trim();const m=i.id==='nm'?(v?'':t('დაწერეთ სახელი','Please write your name')):(v.replace(/\D/g,'').length>=6?'':t('დაწერეთ ნომერი ქვეყნის კოდით','Please write your number with the country code'));err(i,m);return!m};
 ['nm','ph'].forEach(k=>{const i=$('#'+k);i.addEventListener('input',()=>{if(i.getAttribute('aria-invalid')==='true')test(i)})});
 f.addEventListener('submit',e=>{e.preventDefault();const a=test($('#nm')),b=test($('#ph'));if(!a||!b){(a?$('#ph'):$('#nm')).focus();return}
  const r=S.run(),w=S.warn(),nt=$('#nt').value.trim(),y=S.ages(),tb=$('#tb').checked;ok.hidden=false;
  K.message({to:t('ჯომარდობის ცენტრი','Rafting Center'),text:t(`გამარჯობა! მინდა ჯომარდობის დაჯავშნა.\n\nმარშრუტი: ${r.ka}\nდღე: ${S.lg(s.d)}, ${S.at(s.d).getFullYear()}\nვართ: ${S.people()}${y?'\n'+y:''}\nფასი საიტიდან: ${S.cost()} ₾${tb?'\nგვჭირდება ტრანსპორტი თბილისიდან':''}\n\nსახელი: ${$('#nm').value.trim()}\nტელეფონი: ${$('#ph').value.trim()}${nt?'\nშენიშვნა: '+nt:''}`,`Hello! I would like to book a day on the river.\n\nRun: ${r.en}\nDay: ${S.lg(s.d)} ${S.at(s.d).getFullYear()}\nGroup: ${S.people()}${y?'\n'+y:''}\nPrice on the site: ${S.cost()} ₾${tb?'\nWe need transport from Tbilisi':''}\n\nName: ${$('#nm').value.trim()}\nPhone: ${$('#ph').value.trim()}${nt?'\nNote: '+nt:''}`)})})};
const menu=()=>{const d=$('#menu'),b=$('#mb');if(!d)return;b.addEventListener('click',()=>{d.showModal();b.setAttribute('aria-expanded','true')});d.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus()});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a,[data-close]'))d.close()})};
return{raft,crew,openCal,start(){$$('[data-group]').forEach(group);S.on(show);K.onLang(()=>{show();const h=document.documentElement;document.title=K.lang==='ka'?h.dataset.tka:h.dataset.ten});form();menu()}}})();

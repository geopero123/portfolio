/* Shavlego: groups, dated week, quick start, trial form. Needs kit.js and live.js. */
window.S=(function(){
const $=K.$,$$=K.$$,t=K.t;
const DK=['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'],DE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],SK=['კვ','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],SE=DE.map(x=>x.slice(0,3)),
MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
/* sample groups: d = [weekday, from, to] in minutes */
const G=[
{id:'a',f:4,l:5,ka:'მოსამზადებელი ჯგუფი',en:'Preparatory group',p:90,n:8,d:[[2,960,1005],[4,960,1005]]},
{id:'b',f:6,l:8,ka:'პირველი საფეხური',en:'First level',p:120,n:12,d:[[1,960,1020],[3,960,1020],[5,960,1020]]},
{id:'c',f:9,l:11,ka:'მეორე საფეხური',en:'Second level',p:130,n:12,d:[[1,1035,1110],[3,1035,1110],[5,1035,1110]]},
{id:'d',f:12,l:14,ka:'მესამე საფეხური',en:'Third level',p:140,n:12,d:[[2,1020,1110],[4,1020,1110],[6,840,930]]},
{id:'e',f:15,l:17,ka:'უფროსი ჯგუფი',en:'Senior group',p:150,n:12,d:[[1,1140,1230],[3,1140,1230],[6,960,1065]]},
{id:'n',f:9,l:17,ka:'დამწყებები 9 წლიდან',en:'Beginners from 9',p:110,n:8,d:[[2,1140,1215],[4,1140,1215]]}];
const T=m=>(m/60|0)+':'+String(m%60).padStart(2,'0'),span=x=>T(x[1])+'–'+T(x[2]),nm=g=>t(g.ka,g.en),ag=g=>g.id==='n'?'9+':g.f+'–'+g.l,lari=x=>Math.round(x)+' ₾';
/* days that share a time go on one line */
const when=(g,short)=>{const m=new Map();g.d.forEach(x=>{const s=span(x);m.set(s,[...(m.get(s)||[]),t(short?SK:DK,short?SE:DE)[x[0]]])});return[...m].map(([s,d])=>d.join(', ')+(short?' ':', ')+`<span class="nw">${s}</span>`)};
/* what the visitor has chosen, kept while moving between the pages */
const A={age:7,exp:0,free:[],pick:''};
try{const s=JSON.parse(sessionStorage.getItem('shavlego'));if(s&&s.age>3&&s.age<18){A.age=+s.age;A.exp=s.exp?1:0;A.free=Array.isArray(s.free)?s.free.filter(x=>x>0&&x<7):[];A.pick=String(s.pick||'')}}catch(e){}
const cur=()=>A.age>=9&&!A.exp?G[5]:G.find(g=>g.id!=='n'&&A.age>=g.f&&A.age<=g.l);
/* no lessons: 31 December and public holidays */
const OFF=['12-31','1-1','1-2','1-7','1-19','3-3','3-8','4-9','5-9','5-12','5-17','5-26','8-28','10-14','11-23'],off=d=>OFF.includes((d.getMonth()+1)+'-'+d.getDate());
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),day=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
/* a trial can be booked until two hours before the lesson */
const can=(d,x)=>{const n=L.now(),z=day(n,0);return!off(d)&&(d>z||+d===+z&&n.getHours()*60+n.getMinutes()<=x[1]-120)};
const next=(g,c=4)=>{const o=[],n=day(L.now(),0);for(let i=0;o.length<c&&i<70;i++){const d=day(n,i),x=g.d.find(y=>y[0]===d.getDay());if(x&&can(d,x))o.push([d,x])}return o};
const long=([d,x])=>L.date(d)+', '+T(x[1]);
/* the chosen lesson; without a choice the first one on a free day */
const picked=g=>{const N=next(g,24);return N.find(([d])=>key(d)===A.pick)||N.find(([d])=>A.free.includes(d.getDay()))||N[0]};
let week=null;
const monday=d=>day(d,-((d.getDay()+6)%7));
const html=(e,h)=>{if(!e||e._h===h)return;const f=e._h===undefined;e._h=h;e.innerHTML=h;if(!f){e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw')}};
/* do the free days fit the lessons */
const fit=g=>{if(!A.free.length)return['',''];const a=g.d.map(x=>x[0]),k=a.filter(x=>A.free.includes(x)).length;
 if(k===a.length)return['ok',t('ყველა გაკვეთილი თქვენს თავისუფალ დღეებს ემთხვევა.','Every lesson falls on your free days.')];
 if(k)return['',t(`კვირაში ${a.length} გაკვეთილიდან ${k} ემთხვევა თქვენს დღეებს.`,`${k} of the ${a.length} weekly lessons ${k===1?'fits':'fit'} your days.`)];
 return['no',t('ეს ჯგუფი სხვა დღეებში იკრიბება. დაგვირეკეთ და მოვიფიქრებთ.','This group meets on other days. Call us and we will look for a way.')]};
/* the dated week, Monday to Saturday, 14:00 to 21:00 */
const calendar=()=>{const b=$('#wk');if(!b)return;const g=cur(),P=picked(g),first=monday(day(L.now(),1));
 if(!week)week=monday(P[0]);
 const y=m=>((m-840)/420*100).toFixed(3)+'%',last=day(week,5),mo=d=>t(MK,ME)[d.getMonth()];
 const same=week.getMonth()===last.getMonth();
 $('#wkt').textContent=t(same?`${week.getDate()}–${last.getDate()} ${mo(week)}`:`${week.getDate()} ${mo(week)} – ${last.getDate()} ${mo(last)}`,same?`${week.getDate()}–${last.getDate()} ${mo(week)}`:`${week.getDate()} ${mo(week)} – ${last.getDate()} ${mo(last)}`);
 $('#wkp').disabled=+week<=+first;$('#wkn').disabled=+week>=+day(first,35);
 let h='<div class="wh"><span></span>',c='';
 for(let i=0;i<6;i++){const d=day(week,i),n=i+1,o=off(d);
  h+=`<span class="${A.free.includes(n)?'fr2':''}${o?' of':''}">${t(SK,SE)[n]}<b>${d.getDate()}</b></span>`;
  c+=`<div class="cl${o?' of':''}" style="grid-column:${i+2}">`+(o?`<i class="rest">${t('დასვენება','No lessons')}</i>`:G.flatMap(q=>q.d.filter(x=>x[0]===n).map(x=>{const me=q.id===g.id,sel=me&&P&&key(P[0])===key(d),ok=can(d,x);
   return`<button type="button" class="bk${me?' me':''}${sel?' sel':''}" data-g="${q.id}" data-d="${key(d)}"${ok?'':' disabled'} aria-pressed="${sel}" style="top:${y(x[1])};height:calc(${((x[2]-x[1])/420*100).toFixed(3)}% - 3px)" aria-label="${nm(q)}, ${ag(q)}, ${L.date(d)}, ${span(x)}"><b>${ag(q)}</b><i>${T(x[1])}<u>${sel?t(" საცდელი"," trial"):"–"+T(x[2])}</u></i></button>`})).join(''))+'</div>'}
 h+='</div><div class="wb">';for(let m=840;m<1260;m+=60)h+=`<div class="hr" style="top:${y(m)}">${T(m)}</div>`;
 const f=document.activeElement,k=f&&b.contains(f)?f.dataset.g+f.dataset.d:'';b.innerHTML=h+c+'</div>';if(k){const e=$$('.bk',b).find(x=>x.dataset.g+x.dataset.d===k);e&&e.focus({preventScroll:true})}};
const draw=()=>{const g=cur(),P=picked(g),N=next(g,24);try{sessionStorage.setItem('shavlego',JSON.stringify(A))}catch(e){}
 const w=when(g).map(x=>`<span>${x}</span>`).join(''),[fc,ft]=fit(g);
 $$('.ages input').forEach(i=>i.checked=+i.value===A.age);$$('.free input').forEach(i=>i.checked=A.free.includes(+i.value));
 $$('[data-exp]').forEach(e=>{e.hidden=A.age<9;const i=$('input',e);if(i)i.checked=!!A.exp});
 $$('[data-s=n]').forEach(e=>html(e,nm(g)));$$('[data-s=a]').forEach(e=>html(e,t(A.age+' წლის',A.age+' years old')));
 $$('[data-s=w]').forEach(e=>html(e,w));$$('[data-s=l]').forEach(e=>html(e,t(g.n+' გაკვეთილი თვეში',g.n+' lessons a month')));
 $$('[data-s=x]').forEach(e=>html(e,long(P)));
 /* sample plan: concerts in December and June; a child needs about two months before the first one */
 const m=P[0].getMonth(),Y=P[0].getFullYear(),st=m<4?[5,Y]:m<10?[11,Y]:[5,Y+1];$$('[data-s=st]').forEach(e=>html(e,t(`${st[1]} წლის ${MK[st[0]]}, კონცერტი`,`${ME[st[0]]} concert, ${st[1]}`)));$$('[data-s=p]').forEach(e=>L.num(e,g.p,lari));
 $$('[data-fit]').forEach(e=>{e.dataset.fit=fc;e.textContent=ft;e.hidden=!ft});
 $$('[data-c]').forEach(e=>e.classList.toggle('on',e.dataset.c===g.id));
 calendar();
 const fa=$('#fa');if(fa)fa.value=A.age;
 const fd=$('#fd');if(fd){let S4=N.slice(0,4);if(!S4.some(q=>key(q[0])===key(P[0])))S4=[...S4.slice(0,3),P];
  const k=S4.map(q=>key(q[0])).join()+K.lang+g.id;if(fd._k!==k){fd._k=k;fd.innerHTML=S4.map(q=>`<label><input type="radio" name="fd" value="${key(q[0])}" aria-label="${long(q)}"><span><small>${t(DK,DE)[q[0].getDay()]}</small><b>${q[0].getDate()} ${t(MK,ME)[q[0].getMonth()].slice(0,3)}</b><small>${T(q[1][1])}</small></span></label>`).join('')}
  $$('input',fd).forEach(i=>i.checked=i.value===key(P[0]))}};
/* choose a group (card, table row, calendar); the age moves into it if it has to */
const choose=(id,d)=>{const g=G.find(x=>x.id===id);if(id==='n'){A.exp=0;if(A.age<9)A.age=9}else{if(A.age<g.f||A.age>g.l)A.age=g.f;if(g.f>=9)A.exp=1}
 A.pick=d||'';if(!d)week=null;draw()};
const reset=()=>{A.pick='';week=null;draw()};
const init=()=>{
 /* ages 4 to 17, free days */
 $$('.ages').forEach((b,k)=>{b.innerHTML=Array.from({length:14},(_,i)=>`<label><input type="radio" name="age${k}" value="${i+4}"><span>${i+4}</span></label>`).join('');K.onLang(()=>$$('input',b).forEach(i=>i.setAttribute('aria-label',t(i.value+' წლის',i.value+' years old'))));
  b.addEventListener('change',e=>{A.age=+e.target.value;if(A.age<9)A.exp=0;reset()})});
 $$('.free').forEach(b=>{K.onLang(()=>{b.innerHTML=[1,2,3,4,5,6].map(i=>`<label><input type="checkbox" value="${i}" aria-label="${t(DK,DE)[i]}"><span>${t(SK,SE)[i]}</span></label>`).join('')});
  b.addEventListener('change',e=>{const v=+e.target.value;A.free=e.target.checked?[...A.free,v].sort():A.free.filter(x=>x!==v);reset()})});
 $$('[data-exp] input').forEach(i=>i.addEventListener('change',()=>{A.exp=i.checked?1:0;reset()}));
 /* calendar */
 const wk=$('#wk');if(wk){$('#wkp').addEventListener('click',()=>{week=day(week,-7);calendar()});$('#wkn').addEventListener('click',()=>{week=day(week,7);calendar()});
  wk.addEventListener('click',e=>{const b=e.target.closest('.bk');if(b)choose(b.dataset.g,b.dataset.d)})}
 /* trial buttons on the group cards and rows carry their group to the form */
 $$('[data-c] a').forEach(a=>a.addEventListener('click',()=>choose(a.closest('[data-c]').dataset.c)));
 /* what each lesson costs, from the same numbers */
 K.onLang(()=>$$('[data-w]').forEach(e=>{const g=G.find(x=>x.id===e.dataset.w);e.innerHTML=when(g,1).join('<br>')}));
 $$('[data-per]').forEach(e=>{const g=G.find(x=>x.id===e.dataset.per);e.textContent=(g.p/g.n).toFixed(2).replace(/\.?0+$/,'').replace('.',',')+' ₾'});
 /* form */
 const f=$('#f');if(f){const fa=$('#fa');K.onLang(()=>{fa.innerHTML=Array.from({length:14},(_,i)=>`<option value="${i+4}">${t(i+4+' წლის',i+4+' years old')}</option>`).join('');fa.value=A.age});
  fa.addEventListener('change',()=>{A.age=+fa.value;if(A.age<9)A.exp=0;reset()});$('#fd').addEventListener('change',e=>{A.pick=e.target.value;week=null;draw()});
  f.addEventListener('submit',e=>{e.preventDefault();const g=cur(),P=picked(g),v=i=>($(i)?.value||'').trim(),q=v('#fq');
   K.message({to:t('შავლეგო','Shavlego'),text:t(`გამარჯობა! მინდა ბავშვი საცდელ გაკვეთილზე ჩავწერო.\nასაკი: ${A.age} წელი${A.age>=9?(A.exp?', უკვე უცეკვია':', დამწყებია'):''}\nჯგუფი: ${g.ka}\nსაცდელი გაკვეთილი: ${long(P)}\nთვის საფასური საიტიდან: ${g.p} ₾${q?'\n'+q:''}\n${v('#fn')}, ${v('#fp')}`,`Hello! I would like to book a trial lesson for my child.\nAge: ${A.age}${A.age>=9?(A.exp?', has danced before':', a beginner'):''}\nGroup: ${g.en}\nTrial lesson: ${long(P)}\nMonthly price on the site: ${g.p} ₾${q?'\n'+q:''}\n${v('#fn')}, ${v('#fp')}`)})})}
 /* phone menu */
 const m=$('.menu'),o=$('.mb');if(m){o.addEventListener('click',()=>{m.showModal();o.setAttribute('aria-expanded','true')});m.addEventListener('close',()=>{o.setAttribute('aria-expanded','false');o.focus({preventScroll:true})});$('.x',m).addEventListener('click',()=>m.close());$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()))}
 const w=['15:00','21:00'],s=['14:00','21:00'];L.status({mon:w,tue:w,wed:w,thu:w,fri:s,sat:s,sun:null});
 K.onLang(draw)};
return{init,choose,G,A}})();
S.init();

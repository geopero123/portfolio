{
const $=K.$,$$=K.$$,nb='\u00a0',tr=a=>K.t(a[0],a[1]),gel=x=>Math.round(x)+nb+'₾';
/* sample data: age groups, subjects, the week, monthly prices */
const G=[{a:4,b:6,len:45},{a:7,b:9,len:60},{a:10,b:13,len:60},{a:14,b:17,len:75}];
const W=[{d:2,k:'sing',t:['16:00','17:00','18:15','19:30']},{d:3,k:'dance',t:['16:00','17:00','18:15','19:30']},{d:5,k:'sing',t:['16:00','17:00','18:15','19:30']},
 {d:6,k:'theatre',t:['12:00','13:00','14:15','15:30']},{d:6,k:'dance',t:['13:00','14:15','15:30','17:00']},{d:0,k:'theatre',t:['12:00','13:00','14:15','15:30']}];
const S={sing:{n:['სიმღერა','Singing'],w:[0,2],p:[120,140,150,160]},theatre:{n:['თეატრი','Theatre'],w:[3,5],p:[130,150,160,175]},
 dance:{n:['ცეკვა','Dance'],w:[1,4],p:[120,140,150,160]},all:{n:['მთელი პროგრამა','Full programme'],w:[0,3,4,5],p:[210,240,260,280]}};
const DN=[['კვირა','Sunday'],['ორშაბათი','Monday'],['სამშაბათი','Tuesday'],['ოთხშაბათი','Wednesday'],['ხუთშაბათი','Thursday'],['პარასკევი','Friday'],['შაბათი','Saturday']],
 DS=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']],
 MN=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']],
 MS=[['იან','Jan'],['თებ','Feb'],['მარ','Mar'],['აპრ','Apr'],['მაი','May'],['ივნ','Jun'],['ივლ','Jul'],['აგვ','Aug'],['სექ','Sep'],['ოქტ','Oct'],['ნოე','Nov'],['დეკ','Dec']];
const gr=a=>G.findIndex(g=>a>=g.a&&a<=g.b),gn=i=>`${G[i].a}–${G[i].b}`;
const day=d=>`${d.getDate()} ${tr(MN[d.getMonth()])}`,dshort=d=>`${d.getDate()} ${tr(MS[d.getMonth()])}`;
/* no lessons in the summer, around New Year and on public holidays */
const HOL=['1-19','3-3','3-8','4-9','4-30','5-1','5-2','5-3','5-9','5-12','5-26','10-14','11-23'];
const off=d=>{const m=d.getMonth()+1,n=d.getDate();return m===7||m===8||(m===12&&n>28)||(m===1&&n<9)||HOL.includes(m+'-'+n)};
const T0=L.now();T0.setHours(12,0,0,0);
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
/* the next twelve months; late in a month the strip begins with the next one */
const MO=Array.from({length:12},(_,i)=>{const d=new Date(T0);d.setDate(1);d.setMonth(d.getMonth()+i+(T0.getDate()>20?1:0));return d});
/* performances of the sample year: last Sunday of March, second Sunday of June, third Sunday of December */
const sun=(y,m,k)=>{const d=new Date(y,m,1,12);d.setDate(1+(7-d.getDay())%7+7*(k-1));return d};
const EV=[...new Set(MO.map(d=>d.getFullYear()))].flatMap(y=>{const l=sun(y,2,5).getMonth()===2?5:4;return[
 {k:'song',d:sun(y,2,l),n:['სიმღერის კონცერტი','Song concert'],c:['კონცერტი','Concert'],f:['sing','all']},
 {k:'play',d:sun(y,5,2),n:['წლის სპექტაკლი','Play of the year'],c:['სპექტაკლი','Play'],f:['sing','theatre','dance','all']},
 {k:'ny',d:sun(y,11,3),n:['საახალწლო წარმოდგენა','New Year show'],c:['საახალწლო','New Year'],f:['sing','theatre','dance','all']}]});
const lessons=(a,s,from,to,max=400)=>{const g=gr(a),r=[];let d=new Date(from);if(d<=T0)d=add(T0,1);const end=to||add(d,120);
 for(;d<end&&r.length<max;d=add(d,1)){if(off(d))continue;S[s].w.map(i=>W[i]).filter(x=>x.d===d.getDay()).forEach(x=>r.push({d:new Date(d),t:x.t[g],k:x.k}))}return r};
/* the way from a start month to the next performance: six weeks of lessons at least */
const way=(a,s,i)=>{const f=lessons(a,s,MO[i],null,1)[0];if(!f)return null;const e=EV.filter(e=>e.f.includes(s)&&e.d>=add(f.d,40)).sort((x,y)=>x.d-y.d)[0];
 const last=add(MO[11],27);if(!e||e.d>new Date(last.getFullYear(),last.getMonth()+1,0,23))return null;const l=lessons(a,s,f.d,e.d);return{f,e,c:l.length,mid:l[Math.floor(l.length/2)]}};
const can=(s,i)=>{const m=MO[i].getMonth();return m!==6&&m!==7&&!!way(7,s,i)};

/* one state for the whole site, kept while the visitor walks through the pages */
const u=new URLSearchParams(location.search);let sv={};try{sv=JSON.parse(sessionStorage.getItem('lurja')||'{}')}catch(e){}
const pick=(k,d)=>u.get(k)??sv[k]??d,st={a:K.clamp(parseInt(pick('age',7))||7,4,17),s:S[pick('s','sing')]?pick('s','sing'):'sing',m:K.clamp(parseInt(pick('m',0))||0,0,11),n:0};
const fix=()=>{if(!can(st.s,st.m))st.m=Math.max(0,MO.findIndex((_,i)=>can(st.s,i)))};fix();
const subs=[],draw=()=>subs.forEach(f=>f()),set=o=>{Object.assign(st,{n:0},o);fix();try{sessionStorage.setItem('lurja',JSON.stringify({age:st.a,s:st.s,m:st.m}))}catch(e){}draw()};
/* trial dates: one a day, the first four of the chosen month */
const trials=()=>{const r=[];for(const x of lessons(st.a,st.s,MO[st.m],null,12)){if(!r.some(y=>+y.d===+x.d))r.push(x);if(r.length===4)break}return r};
const times=()=>{const g=gr(st.a),by={};S[st.s].w.forEach(i=>(by[W[i].d]=by[W[i].d]||[]).push(W[i].t[g]));const e=Object.entries(by).sort((x,y)=>(+x[0]||7)-(+y[0]||7));
 const same=e.every(x=>x[1].length===1&&x[1][0]===e[0][1][0]);return same?e.map(x=>tr(DS[x[0]])).join(', ')+' '+e[0][1][0]:e.map(x=>tr(DS[x[0]])+' '+x[1].join(K.t(' და ',' and '))).join(', ')};
const num=(e,v)=>L.num(e,v,gel);
/* menu: a native dialog keeps focus inside and closes with Escape */
const mn=$('.menu'),mb=$('.mb');
mb.onclick=()=>{mn.showModal();mb.setAttribute('aria-expanded','true')};
mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
mn.addEventListener('click',e=>{if(e.target.closest('.x,a'))mn.close()});
matchMedia('(min-width:1081px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()});

/* age and subject fields, wherever they stand */
$$('[data-age]').forEach(e=>{e.innerHTML=Array.from({length:14},(_,i)=>`<option value="${i+4}"></option>`).join('');e.onchange=()=>set({a:+e.value});
 subs.push(()=>{[...e.options].forEach(o=>o.textContent=K.t(o.value+' წლის',o.value+' years'));e.value=st.a})});
$$('[data-sub]').forEach(e=>{e.onchange=()=>set({s:e.value});subs.push(()=>{e.innerHTML=Object.entries(S).map(([k,v])=>`<option value="${k}">${tr(v.n)}</option>`).join('');e.value=st.s})});
$$('[data-seg]').forEach((e,i)=>{subs.push(()=>{const f=e.contains(document.activeElement);e.innerHTML=Object.entries(S).map(([k,v])=>`<label><input type="radio" name="sg${i}" value="${k}"${k===st.s?' checked':''}><span>${tr(v.n)}</span></label>`).join('');if(f)$('input:checked',e).focus({preventScroll:true})});
 e.addEventListener('change',x=>set({s:x.target.value}))});
/* values of the chosen group */
subs.push(()=>{const g=gr(st.a),v={g:K.t(gn(g)+' წლის ჯგუფი','Group '+gn(g)),t:times(),s:tr(S[st.s].n),l:K.t(`${S[st.s].w.length} გაკვეთილი კვირაში, თითო ${G[g].len} წუთი`,`${S[st.s].w.length} lessons a week, ${G[g].len} minutes each`)};
 $$('[data-v]').forEach(e=>{if(e.dataset.v==='p')num(e,S[st.s].p[g]);else e.textContent=v[e.dataset.v]})});
/* cards and links that carry a subject to the form */
document.addEventListener('click',e=>{const a=e.target.closest('[data-pick]');if(a)set({s:a.dataset.pick})});

/* from the first lesson to the first performance */
const wy=$('#way');
if(wy){
 const TX={sing:[['ეცნობა ჯგუფს და სწავლობს, როგორ ისუნთქოს სიმღერისას.','Meets the group and learns how to breathe while singing.'],['ჯგუფთან ერთად მღერის და სიმღერის სიტყვები ზეპირად იცის.','Sings with the group and knows the words by heart.'],['ჯგუფთან ერთად ორ სიმღერას მღერის. სოლო მხოლოდ სურვილით.','Sings two songs with the group. A solo only if the child wants one.']],
  theatre:[['ეცნობა ჯგუფს თამაშითა და პატარა ეტიუდებით.','Meets the group through games and short scenes.'],['ხმამაღლა და გარკვევით ლაპარაკობს და თავისი როლი უკვე აქვს.','Speaks loudly and clearly and already has a part.'],['თავის როლს კოსტიუმით თამაშობს, მაყურებლის წინაშე.','Plays the part in costume, in front of an audience.']],
  dance:[['ეცნობა ჯგუფს და რიტმს ტაშით აჰყვება.','Meets the group and claps along to the rhythm.'],['ცეკვის პირველ ნახევარს მუსიკაზე უშეცდომოდ ასრულებს.','Dances the first half of the piece to music.'],['ჯგუფთან ერთად მთელ ცეკვას ასრულებს, კოსტიუმით.','Dances the whole piece with the group, in costume.']],
  all:[['ერთ კვირაში სიმღერასაც, თეატრსაც და ცეკვასაც მოსინჯავს.','Tries singing, theatre and dance within one week.'],['სცენას სიმღერითა და მოძრაობით ერთად გადის.','Runs a scene with singing and movement together.'],['ერთ წარმოდგენაში მღერის, ცეკვავს და თამაშობს.','Sings, dances and acts in one show.']]};
 const IM=[...$$('#wc img')],put=(s,h)=>{const e=$(s);if(e.innerHTML!==h){e.innerHTML=h;if(!K.reduced&&e._r)e.animate([{opacity:.25},{opacity:1}],{duration:420,easing:L.E});e._r=1}};
 $('#mo').addEventListener('change',e=>set({m:+e.target.value}));
 subs.push(()=>{const w=way(st.a,st.s,st.m);if(!w)return;const x=TX[st.s],f=$('#mo').contains(document.activeElement);
  const em=MO.findIndex(d=>d.getMonth()===w.e.d.getMonth()&&d.getFullYear()===w.e.d.getFullYear());
  $('#mo').innerHTML=MO.map((d,i)=>{const e=EV.find(e=>e.f.includes(st.s)&&e.d.getMonth()===d.getMonth()&&e.d.getFullYear()===d.getFullYear()),ok=can(st.s,i),br=[6,7].includes(d.getMonth());
   return`<label class="${i>=st.m&&i<=em?'in ':''}${i===st.m?'a ':''}${i===em?'z ':''}${br?'br':''}"><input type="radio" name="mo" value="${i}"${i===st.m?' checked':''}${ok?'':' disabled'} aria-label="${tr(MN[d.getMonth()])}"><span><b><i class="lg">${tr(MN[d.getMonth()])}</i><i class="sh">${tr(MS[d.getMonth()])}</i></b><small>${i===st.m?K.t('იწყებს','Starts'):e?tr(e.c):br?K.t('დასვენება','Break'):''}</small></span></label>`}).join('');
  if(f)$('#mo input:checked').focus({preventScroll:true});
  put('#w1',`<b>${day(w.f.d)}</b><h3>${K.t('პირველი გაკვეთილი','First lesson')}</h3><p>${tr(x[0])}</p>`);
  put('#w2',`<b>${day(w.mid.d)}</b><h3>${K.t('შუა გზაზე','Half way')}</h3><p>${tr(x[1])}</p>`);
  put('#w3',`<b>${day(w.e.d)}</b><h3>${tr(w.e.n)}</h3><p>${tr(x[2])}</p>`);
  IM.forEach(i=>i.classList.toggle('on',i.dataset.k===w.e.k));
  $('#wd').textContent=day(w.e.d);$('#wn').textContent=tr(w.e.n);L.num($('#wl'),w.c)});
}
/* the week: rows are age groups, columns are days; a press on a lesson chooses it */
const wk=$('#wk');
if(wk){const D=[2,3,5,6,0];
 subs.push(()=>{const g=gr(st.a),ac=document.activeElement,k=wk.contains(ac)&&ac.dataset.k;
  $('#wa').innerHTML=G.map((x,i)=>`<label><input type="radio" name="wa" value="${i}"${i===g?' checked':''}><span>${gn(i)}</span></label>`).join('');
  wk.innerHTML=`<div class="wh"><span>${K.t('ასაკი','Age')}</span>${D.map(d=>`<span>${tr(DN[d])}</span>`).join('')}</div>`+G.map((x,i)=>`<div class="wr${i===g?' on':''}"><button type="button" class="rh" data-g="${i}" data-k="r${i}" aria-pressed="${i===g}"><b>${gn(i)}</b><small>${K.t(x.len+' წუთი',x.len+' min')}</small></button>${D.map(d=>`<div class="wd"><em>${tr(DN[d])}</em>${W.map((l,j)=>l.d!==d?'':`<button type="button" class="ls ${l.k}${i===g&&S[st.s].w.includes(j)?' me':''}" data-g="${i}" data-l="${j}" data-k="${i}-${j}" aria-pressed="${i===g&&S[st.s].w.includes(j)}"><b>${l.t[i]}</b> ${tr(S[l.k].n)}</button>`).join('')}</div>`).join('')}</div>`).join('');
  if(k)$(`[data-k="${k}"]`,wk)?.focus({preventScroll:true})});
 const age=i=>gr(st.a)===i?st.a:G[i].a+(i?0:1);
 $('#wa').addEventListener('change',e=>{set({a:age(+e.target.value)});$('#wa input:checked').focus({preventScroll:true})});
 wk.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.g;if(b.dataset.l===undefined)return set({a:age(i)});
  const l=W[+b.dataset.l];set({a:age(i),s:st.s==='all'?'all':l.k});const n=trials().findIndex(x=>x.d.getDay()===l.d);if(n>0){st.n=n;draw()}});
}

/* booking form, the same on the home and contact pages */
const f=$('#f');
if(f){
 $('#dy').addEventListener('change',e=>{st.n=+e.target.value;sum()});
 const full=x=>`${L.date(x.d)}, ${x.t}`;
 const sum=()=>{const w=way(st.a,st.s,st.m);$('#fw').textContent=w?K.t(`პირველი გამოსვლა: ${day(w.e.d)}, ${tr(w.e.n)}`,`First performance: ${day(w.e.d)}, ${tr(w.e.n)}`):''};
 subs.push(()=>{const t=trials();$('#dy').innerHTML=t.map((x,k)=>`<label><input type="radio" name="day" value="${k}"${k===st.n?' checked':''} aria-label="${full(x)}"><span><small><i class="lg">${tr(DN[x.d.getDay()])}</i><i class="sh">${tr(DS[x.d.getDay()])}</i></small><b>${dshort(x.d)}</b><small>${x.t}</small></span></label>`).join('');sum()});
 const er=$('#er'),show=(m,e)=>{er.textContent=m;er.hidden=!m;$$('[aria-invalid]',f).forEach(x=>x.removeAttribute('aria-invalid'));if(e){e.setAttribute('aria-invalid','true');e.focus()}};
 f.addEventListener('input',()=>show(''));f.noValidate=true;
 f.addEventListener('submit',e=>{e.preventDefault();const n=$('#fn').value.trim(),p=$('#fp').value.trim();
  if(!n)return show(K.t('ჩაწერეთ თქვენი სახელი.','Please enter your name.'),$('#fn'));
  if(p.replace(/\D/g,'').length<9)return show(K.t('ჩაწერეთ ტელეფონის სრული ნომერი.','Please enter the full phone number.'),$('#fp'));
  const g=gr(st.a),x=trials()[st.n],w=way(st.a,st.s,st.m);
  K.message({to:K.t('ლურჯა ცხენები','Lurja Tskhenebi'),text:K.t(`გამარჯობა! მინდა ბავშვი საცდელ გაკვეთილზე ჩავწერო.\nასაკი: ${st.a} წლის (${gn(g)} წლის ჯგუფი)\nრა მოსწონს: ${tr(S[st.s].n)}\nსაცდელი: ${full(x)}\nთვის საფასური: ${gel(S[st.s].p[g])}\nპირველი გამოსვლა: ${day(w.e.d)}, ${tr(w.e.n)}\nსახელი: ${n}\nტელეფონი: ${p}`,`Hello! I would like to book a trial lesson for my child.\nAge: ${st.a} (group ${gn(g)})\nLikes: ${tr(S[st.s].n)}\nTrial lesson: ${full(x)}\nMonthly fee: ${gel(S[st.s].p[g])}\nFirst performance: ${day(w.e.d)}, ${tr(w.e.n)}\nName: ${n}\nPhone: ${p}`)})});
}
/* prices by age on the lessons page */
const col=$$('[data-col]');if(col.length)subs.push(()=>col.forEach(x=>x.classList.toggle('on',+x.dataset.col===gr(st.a))));
K.onLang(draw);
}

{
const $=K.$,$$=K.$$,{st,eff,has,qs,sum,when,dog,extras,on,set,gel,dt,iso,add,short,nN,nD,P,Z,X,LONG}=S;
/* menu: a native dialog keeps focus inside and closes with Escape */
const mn=$('#menu'),mb=$('.mbtn');
mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});
mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
mn.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))mn.close()});
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()});
const h9=['9:00','19:00'];L.status({mon:h9,tue:h9,wed:h9,thu:h9,fri:h9,sat:h9,sun:h9});

/* the dog's day: lanes in real hours, 8:00 to 22:00. w walk, f food, p play, r rest, s sleep. Sample routine */
const dy=$('#dd');if(dy){
 const pl=s=>s.split(' ').map(x=>[x[0],...x.slice(1).split('-').map(Number)]);
 const PL={as:'w8-8.5 r8.5-9 f9-9.5 r9.5-10.5 p10.5-12 r12-15.5 p15.5-17 r17-17.5 f17.5-18 r18-19 w19-19.5 r19.5-21 s21-22',am:'w8-9 f9-9.5 r9.5-10.5 p10.5-12.5 r12.5-15.5 p15.5-17 r17-17.5 f17.5-18 r18-19 w19-20 r20-21 s21-22',al:'w8-9 f9-9.5 r9.5-11 p11-13 r13-15 p15-17 r17-17.5 f17.5-18 r18-19 w19-20 r20-21 s21-22',
  p:'w8-8.5 f8.5-9 r9-10.5 p10.5-11.5 r11.5-13 f13-13.5 r13.5-15.5 p15.5-16.5 r16.5-17.5 f17.5-18 r18-19 w19-19.5 r19.5-21 s21-22',o:'w8-8.5 r8.5-9 f9-9.5 r9.5-11 p11-12 r12-15.5 p15.5-16.5 r16.5-17.5 f17.5-18 r18-19 w19-19.5 r19.5-21 s21-22'};
 const A=8,B=22,hm=x=>Math.floor(x)+':'+String(Math.round(x%1*60)).padStart(2,'0'),
  du=h=>{const m=Math.round(h*60),a=m/60|0,b=m%60;return K.t([a?a+' სთ':'',b?b+' წთ':''],[a?a+' h':'',b?b+' min':'']).filter(Boolean).join(' ')};
 const text=(k,a)=>{const g=st.g,z=st.z,am=a<12;
  if(k==='w')return[am?K.t('დილის გასეირნება','Morning walk'):K.t('საღამოს გასეირნება','Evening walk'),g==='p'?K.t('მოკლე გასეირნება საბელით. ამის გარდა, ლეკვი ეზოში ყოველ 2–3 საათში ერთხელ გადის.','A short walk on the lead. A puppy also goes out to the yard every 2 to 3 hours.'):g==='o'?K.t('ნახევარი საათი ნელი ტემპით, შესვენებებით.','Half an hour at a slow pace, with stops.'):z==='s'?K.t('ნახევარი საათი საბელით, მშვიდი ტემპით.','Half an hour on the lead at an easy pace.'):am?K.t('ერთი საათი საბელით, სანამ დღის სტუმრები მოვლენ.','An hour on the lead before the day guests arrive.'):K.t('ერთი საათი საბელით. დღის სტუმრები ამ დროს უკვე სახლში არიან.','An hour on the lead. The day guests are home by now.')];
  if(k==='f')return[am?K.t('საუზმე','Breakfast'):a<15?K.t('სადილი','Lunch'):K.t('ვახშამი','Dinner'),g==='p'?K.t('ლეკვი დღეში სამჯერ ჭამს, პატარა ულუფებით. საკვებს სახლიდან გვიტოვებთ.','A puppy eats three small meals a day, with the food you bring from home.'):g==='o'?K.t('თქვენი საკვები, თქვენი ულუფა. თუ წამალი აქვს დანიშნული, ამ დროს ვაძლევთ.','Your food, your portion. Any medicine is given now.'):z==='l'?K.t('თქვენი საკვები, თქვენი ულუფა. დიდი ძაღლი ჭამის შემდეგ ისვენებს და არ დარბის.','Your food, your portion. A large dog rests after eating and does not run.'):K.t('თქვენი საკვები, თქვენი ულუფა. ყველა ძაღლი ცალკე ჭამს.','Your food, your portion. Every dog eats on its own.')];
  if(k==='p')return[g==='o'?K.t('მშვიდი თამაში ეზოში','Quiet play in the yard'):K.t('თამაში ეზოში','Play in the yard'),g==='p'?K.t('მოკლე თამაში ერთ ან ორ მშვიდ ძაღლთან, რომ ლეკვი არ გადაიღალოს.','A short game with one or two calm dogs, so the puppy does not get overtired.'):g==='o'?K.t('უნდა, ითამაშებს, უნდა, მზეზე წამოწვება. ახალგაზრდა ძაღლები ცალკე არიან.','It can play or just lie in the sun. Young dogs are kept apart.'):z==='s'?K.t('პატარა ძაღლები ერთად თამაშობენ, დიდებისგან ცალკე.','Small dogs play together, apart from the large ones.'):K.t('ჯგუფს ზომისა და ხასიათის მიხედვით ვარჩევთ. ეზოში ძაღლები მარტო არ რჩებიან.','We choose the group by size and character. Dogs are never left alone in the yard.')];
  if(k==='s')return[K.t('ძილი','Sleep'),K.t('შუქს ვაქრობთ. სახლიდან მოტანილი პლედი საწოლში უდევს.','Lights out, with the blanket from home in its bed.')];
  return[K.t('დასვენება ოთახში','Rest in the room'),g==='p'?K.t('ლეკვს ბევრი ძილი სჭირდება, ამიტომ ყოველი თამაშის შემდეგ ისვენებს.','A puppy needs a lot of sleep, so it rests after every game.'):g==='o'?K.t('დღის უმეტესი ნაწილი სიმშვიდეშია: რბილი საწოლი, წყალი და სიჩუმე.','Most of the day is calm: a soft bed, water and quiet.'):K.t('საკუთარი ოთახი, საწოლი და სუფთა წყალი. კამპუსში ამ დროს სიჩუმეა.','Its own room, bed and fresh water. The campus is quiet at this time.')]};
 const PIC={w:a=>a<12?'d-morning':'d-evening',f:()=>'d-food',p:()=>'d-play',r:()=>'d-rest',s:()=>'d-sleep'};
 const rg=$('#dt'),lanes=$$('.lane',dy);let T=8,cur='';
 const plan=()=>pl(PL[st.g==='a'?'a'+st.z:st.g]);
 const lay=()=>{const p=plan();lanes.forEach(l=>{const k=l.dataset.k,bs=p.filter(x=>x[0]===k||(k==='r'&&x[0]==='s')),tr=$('.tr',l);
   while(tr.children.length<bs.length){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-hidden','true');tr.append(b)}
   [...tr.children].forEach((b,i)=>{const x=bs[i];b.hidden=!x;if(!x)return;b.className='k'+x[0];b.dataset.t=x[1];b.style.left=(x[1]-A)/(B-A)*100+'%';b.style.width=(x[2]-x[1])/(B-A)*100+'%'});
   $('b',l).textContent=du(p.filter(x=>x[0]===k).reduce((a,x)=>a+x[2]-x[1],0))})};
 const show=f=>{const p=plan(),x=p.find(s=>T>=s[1]&&T<s[2])||p[p.length-1],k=x[0]+x[1]+st.g+st.z+K.lang,ph=T>=17&&T<18;
  dy.style.setProperty('--t',(T-A)/(B-A));rg.value=T;rg.setAttribute('aria-valuetext',hm(T)+', '+text(x[0],x[1])[0]);$('#dtime').textContent=hm(T);$('#dph').classList.toggle('on',ph);
  $$('.tr button',dy).forEach(b=>b.classList.toggle('on',+b.dataset.t===x[1]&&b.classList.contains('k'+x[0])));
  if(k===cur&&!f)return;cur=k;const[a,b]=text(x[0],x[1]);$('#dw').textContent=x[0]==='s'?K.t('21:00-დან დილამდე','From 21:00 until morning'):hm(x[1])+'–'+hm(x[2]);$('#dh').textContent=a;$('#dx').textContent=b;const n=PIC[x[0]](x[1]);$$('#dpic img').forEach(i=>i.classList.toggle('on',i.dataset.n===n));
  $('#dm').textContent=K.t(`ბობიმ დღეს ${du(p.filter(s=>s[0]==='p').reduce((a,s)=>a+s[2]-s[1],0))} ითამაშა, ახლა ისვენებს. ვახშამი 17:30-ზე აქვს.`,`Bobi played for ${du(p.filter(s=>s[0]==='p').reduce((a,s)=>a+s[2]-s[1],0))} today and is resting now. Dinner is at 17:30.`)};
 let auto=0,mine=false;const stop=()=>{mine=true;cancelAnimationFrame(auto)};const go=t=>{stop();T=t;show()};
 rg.addEventListener('input',()=>go(+rg.value));dy.addEventListener('click',e=>{const b=e.target.closest('.tr button');if(b)go(+b.dataset.t);if(e.target.closest('#dpb'))go(17)});dy.addEventListener('pointerdown',stop);
 on(()=>{lay();show(1)});K.onLang(()=>{lay();show(1)});
 /* once, when it comes into view, the day runs from morning to the photo at 17:00 */
 if(K.reduced)go(17);else new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(mine)return;const t0=performance.now(),f=n=>{const k=Math.min(1,(n-t0)/6500);T=Math.min(17,8+Math.floor(k*9*4)/4);show();if(k<1&&!mine)auto=requestAnimationFrame(f)};auto=requestAnimationFrame(f)},{threshold:.6}).observe($('.dc',dy))}

/* message of a request, the same for the short and the full form */
const ask=(v,time)=>{const s=eff(),q=sum(s),h=has(),l=[K.t('გამარჯობა!','Hello!')+' '+(st.m==='v'?K.t('მინდა, მოვიდე და კამპუსი ვნახო.','I would like to come and see the campus.'):K.t('მინდა ადგილის დაჯავშნა.','I would like to book a place.'))];
 if(st.m==='v'){if(h)l.push(K.t('დღე: ','Day: ')+when(s))}else if(h){l.push(q.l[0][0],when(s))}else l.push(K.t('თარიღები ჯერ არ ამირჩევია.','I have not chosen the dates yet.'));
 l.push(K.t('ძაღლი: ','Dog: ')+[v.dog,dog(s)].filter(Boolean).join(', '));if(time&&h)l.push((st.m==='v'?K.t('მოვალ: ','I will come at: '):K.t('მოვიყვან: ','We arrive at: '))+time);
 if(st.m!=='v'&&extras(s).length)l.push(K.t('დამატებით: ','Extras: ')+extras(s).join(', '));if(h&&st.m!=='v')l.push(K.t('სავარაუდო ფასი: ','Estimate: ')+gel(q.t));if(v.nt)l.push(v.nt);l.push([v.nm,v.ph].filter(Boolean).join(', '));
 K.message({to:"Mebo's Dog Campus",text:l.join('\n')})};
const val=i=>$(i)?.value.trim()||'';
const f=$('#f');if(f)f.addEventListener('submit',e=>{e.preventDefault();ask({nm:val('#nm'),ph:val('#ph'),dog:val('#dog')})});
const cf=$('#cform');if(cf){const tm=L.times($('#ct'),{list:L.range(9,19)});cf.addEventListener('submit',e=>{e.preventDefault();ask({nm:val('#nm'),ph:val('#ph'),dog:val('#dog'),nt:val('#nt')},tm.text)});
 on(s=>{const v=s.m==='v';$('#dl').textContent=v?K.t('ვიზიტის დღე','Day of the visit'):s.m==='h'?K.t('მიყვანა და წაყვანა','Arrival and departure'):K.t('დღეები','Days');$('#tl').textContent=v?K.t('რომელ საათზე მოხვალთ?','What time will you come?'):K.t('რომელ საათზე მოიყვანთ ძაღლს?','What time will you bring your dog?');
  $('#send').textContent=v?K.t('ვიზიტის დაჯავშნა','Book a visit'):K.t('ადგილის დაჯავშნა','Book a place')})}
/* the line with the chosen stay above both forms */
on(s=>$$('[data-sum]').forEach(e=>{const q=sum(s),h=has(),v=s.m==='v';e.innerHTML=v?`<span><b>${K.t('გასაცნობი ვიზიტი, 30–40 წუთი','First visit, 30 to 40 minutes')}</b><small>${K.t('მოდით ძაღლთან ერთად','Come with your dog')}</small></span><b class="pr">${K.t('უფასო','Free')}</b>`:h?`<span><b>${K.esc(q.l[0][0])}</b><small>${K.esc([S.whenShort(s),dog(s),...extras(s)].join('; '))}</small></span><b class="pr">${gel(q.t)}</b>`:`<span><b>${K.t('თარიღები ჯერ არჩეული არ არის','No dates chosen yet')}</b><small>${s.m==='d'?K.t('ერთი დღე ','One day '):K.t('ერთი ღამე ','One night ')}${gel((s.m==='d'?P.day:P.night)[Z[s.z][0]])}, ${dog(s)}</small></span>`}));

/* services: the calculator with the dated plan */
const calc=$('#calc');if(calc){const wd=matchMedia('(min-width:761px)'),c=S.calendar($('#cal'),{two:()=>wd.matches});wd.addEventListener('change',()=>c.show());$$('input[name=x]').forEach(e=>e.checked=st.x.includes(e.value));
 $('.ex').addEventListener('change',()=>set({x:$$('input[name=x]:checked').map(x=>x.value)}));
 on(s=>{const i=Z[s.z][0],hot=s.m==='h',q=sum(s),g=S.lg();$('#ht').textContent=S.hint();
  $$('[data-x]').forEach(e=>{const k=e.dataset.x;e.textContent=k==='two'?gel((hot?P.n2:P.d2)[i])+(hot?K.t(' / ღამე',' / night'):K.t(' / დღე',' / day')):k==='walk'?gel(P.walk[i])+K.t(' / დღე',' / day'):gel(P[k][i])});
  const pl=[],li=(b,t)=>pl.push(`<li><b>${b}</b><span>${t}</span></li>`);
  if(hot&&q.n){const A=dt(s.a),B=dt(s.b);li(short(s.a),K.t('მოგყავთ, 9:00–\u206019:00','You bring your dog, 9:00–\u206019:00'));if(s.x.includes('walk'))li(K.t('ყოველდღე','Every day'),X.walk[g]);if(s.x.includes('train'))li(short(iso(q.n>1?add(A,1):B)),X.train[g]);li(K.t('ყოველდღე, 17:00','Every day, 17:00'),K.t('ფოტო ან ვიდეო WhatsApp-\u2060ზე','Photo or video on WhatsApp'));li(short(s.b),(s.x.includes('bath')?K.t('ბანაობა დილით, ','Bath in the morning, '):'')+K.t('მიგყავთ 19:00-მდე','you collect by 19:00'))}
  else if(hot)li(short(s.a),K.t('აირჩიეთ წაყვანის დღე','Choose the day you collect'));
  else{const D=s.d.slice(0,4);D.forEach((d,j)=>li(short(d),[j===0&&s.x.includes('train')?X.train[g]:'',j===s.d.length-1&&s.x.includes('bath')?X.bath[g]:'','9:00–19:00'].filter(Boolean).join(', ')));if(s.d.length>4)li(K.t(`კიდევ ${nD(s.d.length-4)}`,`and ${s.d.length-4} more`),K.t('ბოლო: ','Last: ')+short(s.d.at(-1)))}
  $('#pl').innerHTML=pl.join('');$('#ls').innerHTML=q.l.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]<0?'−':''}${gel(Math.abs(x[1]))}</dd></div>`).join('');
  $('#per').textContent=q.n>=LONG?K.t('10% ფასდაკლება უკვე გათვალისწინებულია.','The 10% discount is already included.'):K.t('7 ღამიდან ან 7 დღიდან დარჩენა 10%-ით იაფდება.','From 7 nights or 7 days, the stay costs 10% less.')});
 K.onLang(()=>c.draw());c.show()}
$$('.svc a[data-m]').forEach(e=>on(s=>e.href='services/'+qs({...s,m:e.dataset.m,x:[...new Set([...s.x,...(e.dataset.x?[e.dataset.x]:[])])],...(has()?{}:{a:null,d:[]})})+'#calc'));
K.onLang(()=>S.tell())
}

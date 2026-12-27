{
const $=K.$,$$=K.$$,{C,P,W,E}=DP,T=x=>K.t(x[0],x[1]),TO='Dogs Practical, +995 577 73 85 55',GEL=x=>Math.round(x)+'\u00a0₾';
/* menu */
const mb=$('#mb'),mn=$('#menu');
const shut=()=>{if(mn.hidden)return;mn.hidden=true;mb.setAttribute('aria-expanded','false');document.body.style.overflow='';mb.focus()};
mb.addEventListener('click',()=>{mn.hidden=false;mb.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';$('.x',mn).focus()});
$('.x',mn).addEventListener('click',shut);
$$('a',mn).forEach(a=>a.addEventListener('click',shut));
matchMedia('(min-width:1101px)').addEventListener('change',e=>e.matches&&shut());
addEventListener('keydown',e=>{if(mn.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const f=$$('a,button',mn),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* what the visitor has told us; travels between the pages */
const url=new URLSearchParams(location.search),S={age:'a',size:'m',p:'pull',w:''};let told=false;
{let o={};try{o=JSON.parse(sessionStorage.getItem('dp')||'{}')}catch(e){}
 for(const[k,ok]of[['age',DP.A],['size',DP.Z],['p',P],['w',{us:1,home:1,online:1}]]){const v=url.get(k)||o[k];if(v&&ok[v]){S[k]=v;told=true}}}
const keep=()=>{told=true;try{sessionStorage.setItem('dp',JSON.stringify(S))}catch(e){}};

/* one rule for the whole site: which course, how many lessons, what it costs */
const per=(c,w)=>C[c].b+(w==='home'?DP.home:w==='online'?DP.online:0);
const les=n=>K.t(n+' გაკვეთილი',n+(n===1?' lesson':' lessons')),wks=n=>K.t(n+' კვირა',n+(n===1?' week':' weeks'));
const find=({age,size,p,w:want})=>{const no=[];let c=P[p].c,w,l;
 if(p==='guard'&&(age==='p'||age==='y')){c=age==='p'?'puppy':'general';no.push(K.t('დაცვის კურსი 12 თვიდან იწყება, მანამდე საფუძველს ვამზადებთ.','The guard course starts at 12 months, until then we lay the foundation.'))}
 else if(p==='guard'&&(size==='s'||age==='s')){c='general';no.push(size==='s'?K.t('პატარა ძაღლს დაცვის კურსს არ ვურჩევთ, მორჩილება კი ყველას გამოადგება.','We do not advise the guard course for a small dog, but obedience helps every dog.'):K.t('7 წლის შემდეგ დაცვის კურსს აღარ ვურჩევთ, მორჩილება კი ყველას გამოადგება.','We do not advise the guard course after 7 years, but obedience helps every dog.'))}
 else if(p==='guard')no.push(K.t('ზოგადი კურსი უკვე გავლილი უნდა იყოს.','The general course has to be done first.'));
 else if(age==='p')c='puppy';
 l=C[c].l;w=want||(C[c].p==='home'?'home':'us');
 if(size==='l'&&(p==='pull'||p==='jump')&&age!=='p'){l+=2;no.push(K.t('დიდ ძაღლთან ორი გაკვეთილით მეტს ვგეგმავთ.','For a large dog we plan two more lessons.'))}
 if(age==='s'&&p!=='guard')no.push(K.t('ხანდაზმულ ძაღლთან მეტ შესვენებას ვაკეთებთ.','With an older dog we take more breaks.'));
 if(w==='online'&&!(c==='fix'||c==='puppy')){w='us';no.push(K.t('ამ კურსს ონლაინ არ ვატარებთ. შეგიძლიათ ონლაინ კონსულტაციით დაიწყოთ, 55 ₾.','This course is not taught online. You can start with an online consultation, 55 ₾.'))}
 if(w==='home'&&c==='guard'){w='us';no.push(K.t('დაცვის კურსი მხოლოდ ჩვენთან ტარდება.','The guard course is taught only at our place.'))}
 return{c,l,w,wk:Math.ceil(l/C[c].k),sum:l*per(c,w),one:per(c,w),no}};
const place=(c,w)=>w==='us'?T(C[c].p==='street'?W.street:W.us):T(W[w]);
const link=(s,r)=>'?'+new URLSearchParams({c:r.c,p:s.p,age:s.age,size:s.size,...(s.w?{w:s.w}:{})});
/* writes a result into every [data-r] inside box */
const put=(box,s)=>{const r=find(s),c=C[r.c],V={course:T(c.n),name:T(c.n)+', '+les(r.l),meta:les(r.l)+', '+wks(r.wk)+', '+place(r.c,r.w).toLocaleLowerCase(),
  first:K.t('პირველი გაკვეთილი '+GEL(r.one),'First lesson '+GEL(r.one)),line:T(c.n)+', '+les(r.l)+': '+GEL(r.sum),first1:K.t('პირველ გაკვეთილზე იხდით '+GEL(r.one),'At the first lesson you pay '+GEL(r.one)),
  after:r.l>6&&r.c==='fix'?K.t('დარჩენილ გაკვეთილებზე იმავეს სხვადასხვა სტუმართან ვიმეორებთ.','In the lessons left we repeat it with different guests.'):r.l>6?K.t(`მეშვიდედან ბოლო გაკვეთილამდე იმავეს ხმაურში და ხალხში ვამაგრებთ.`,`From lesson seven to the last we practise the same in noise and among people.`):K.t('მეექვსე გაკვეთილი ბოლოა: ბრძანებებს თქვენ იძლევით.','Lesson six is the last one: you give the commands.'),note:r.no.join(' ')};
 $$('[data-r]',box).forEach(e=>{const k=e.dataset.r;if(k==='sum')L.num(e,r.sum,GEL);else{e.textContent=V[k];if(k==='note')e.hidden=!V[k]}});
 $$('[data-book]',box).forEach(a=>a.href=a.href.split('?')[0]+link(s,r));return r};

/* home */
const qs=$('#qs'),f=$('#f');let tab=P[S.p].L?S.p:'pull';
const goal=(first)=>{const p=P[tab];$('[data-u]').textContent=T(p.g);$$('[data-un]').forEach(e=>e.textContent=T(p.u));
 $$('#plan ol li').forEach((li,i)=>{const x=p.L[i];$('[data-w]',li).textContent=K.t(x[0],x[1]);$('[data-d]',li).textContent=K.t(x[2],x[3]);$('[data-h]',li).textContent=K.t(x[4],x[5]);const n=$('[data-n]',li);if(first)n._v=0;L.num(n,p.n[i])})};
const home=()=>{for(const k of['age','size','p'])qs.elements[k].value=S[k];f.elements.p.value=S.p;
 put(qs,S);put(f,S);const s={...S,p:tab};put($('.sum'),s);
 $$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===tab));goal();
 if(told)$$('.top,.menu,.bar,.why,.steps').forEach(b=>put(b.closest('section')||b,S))};
if(qs){const set=(k,v)=>{S[k]=v;if(k==='p'&&P[v].L)tab=v;keep();home()};
 qs.addEventListener('change',e=>set(e.target.name,e.target.value));qs.addEventListener('submit',e=>e.preventDefault());
 f.elements.p.addEventListener('change',e=>set('p',e.target.value));
 const tb=$$('.tabs button');tb.forEach((b,i)=>{b.addEventListener('click',()=>{set('p',b.dataset.p);const x=b.parentElement;if(x.scrollWidth>x.clientWidth)x.scrollTo({left:b.offsetLeft-(x.clientWidth-b.offsetWidth)/2,behavior:K.reduced?'auto':'smooth'})});
  b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=tb[(i+d+tb.length)%tb.length];n.focus();n.click()}})});
 K.onLang(home);
 if(!K.reduced)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$('#plan').classList.add('go');goal(true)}},{threshold:.35}).observe($('#plan'));else $('#plan').classList.add('go');
 f.addEventListener('submit',e=>{e.preventDefault();const r=find(S),d=$('#dg').value.trim();
  K.message({to:TO,text:[K.t('გამარჯობა! პირველ გაკვეთილზე ჩაწერა მინდა.','Hello! I would like to book the first lesson.'),K.t('ჩემი ძაღლი ','My dog is ')+T(DP.A[S.age])+', '+T(DP.Z[S.size])+K.t(' და ',' and ')+T(P[S.p].s)+'.',
   K.t('კურსი: ','Course: ')+T(C[r.c].n)+', '+les(r.l)+', '+r.sum+' ₾',d?K.t('ძაღლი: ','Dog: ')+d:'',K.t('სახელი: ','Name: ')+$('#nm').value,K.t('ტელეფონი: ','Phone: ')+$('#tl').value].filter(Boolean).join('\n')})})}

/* courses: find the course */
const q=$('#q');
if(q){for(const k of['age','size','p'])q.elements[k].value=S[k];let own=!!S.w;
 const draw=()=>{for(const k of['age','size','p'])S[k]=q.elements[k].value;if(!own)q.elements.w.value=C[find({...S,w:''}).c].p==='home'?'home':'us';S.w=own?q.elements.w.value:'';
  put($('.res'),S);$('#re').textContent=T(E[S.p]);if(told)$$('.top,.menu,.bar').forEach(b=>put(b,S))};
 q.addEventListener('change',e=>{if(e.target.name==='w')own=true;told=true;draw();keep()});q.addEventListener('submit',e=>e.preventDefault());K.onLang(draw)}

/* contact: full booking */
const cf=$('#cf');
if(cf){$$('[data-book]').forEach(a=>a.href='#cf');const el=cf.elements,r0=told?find(S):null,c0=C[url.get('c')]?url.get('c'):r0?r0.c:'general';
 const allowed=c=>c==='guard'?['us']:c==='fix'||c==='puppy'?['us','home','online']:c==='talk'?['us','online']:['us','home'];
 el.c.value=c0;el.w.value=r0&&r0.c===c0?r0.w:C[c0].p==='home'?'home':'us';if(told){el.age.value=S.age;el.p.value=S.p}
 const dy=L.days($('#dy'),{name:'dy',skip:[0],start:1,count:6});
 const now=()=>{const c=el.c.value,l=r0&&r0.c===c?r0.l:C[c].l,w=el.w.value;return{c,l,w,one:per(c,w),sum:l*per(c,w)}};
 const ln=n=>n.c==='talk'?K.t('1 შეხვედრა','1 meeting'):les(n.l);
 const upd=()=>{const ok=allowed(el.c.value);[...el.w].forEach(r=>{r.disabled=!ok.includes(r.value);r.closest('label').hidden=r.disabled});if(!ok.includes(el.w.value))el.w.value='us';
  const n=now();$('#pk span').textContent=T(C[n.c].n)+', '+ln(n);$('#pk small').textContent=n.c==='talk'?'':K.t('პირველ გაკვეთილზე იხდით '+GEL(n.one),'At the first lesson you pay '+GEL(n.one));$('#cf [name=w][value=us]+span').textContent=n.c==='city'?T(W.street):T(W.us);L.num($('#pk b'),n.sum,GEL)};
 cf.addEventListener('change',e=>{if(e.target.name==='c')el.w.value=C[el.c.value].p==='home'?'home':'us';upd()});K.onLang(upd);
 cf.addEventListener('submit',e=>{e.preventDefault();const n=now(),d=$('#cd').value.trim(),x=$('#cx').value.trim(),w={us:n.c==='city'?['ქუჩასა და პარკში','in streets and parks']:['თქვენთან','at your place'],home:['ჩემს სახლში','at my home'],online:['ონლაინ','online']}[n.w];
  K.message({to:TO,text:[K.t('გამარჯობა! პირველ გაკვეთილზე ჩაწერა მინდა.','Hello! I would like to book the first lesson.'),K.t('დღე: ','Day: ')+dy.text,
   K.t('კურსი: ','Course: ')+T(C[n.c].n)+', '+ln(n)+', '+T(w)+', '+n.sum+' ₾',K.t('ჩემი ძაღლი ','My dog is ')+T(DP.A[el.age.value])+K.t(' და ',' and ')+T(P[el.p.value].s)+(d?' ('+d+')':'')+'.',x,K.t('სახელი: ','Name: ')+$('#cn').value,K.t('ტელეფონი: ','Phone: ')+$('#ct').value].filter(Boolean).join('\n')})})}
}

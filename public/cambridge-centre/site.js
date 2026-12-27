/* Cambridge Centre: languages, levels, prices, plans. The sample figures live here once and every page reads them. */
const C=window.C={
 LG:{en:{ka:['ინგლისური','ინგლისურის'],en:'English',max:5},de:{ka:['გერმანული','გერმანულის'],en:'German',max:4},fr:{ka:['ფრანგული','ფრანგულის'],en:'French',max:4},it:{ka:['იტალიური','იტალიურის'],en:'Italian',max:3},es:{ka:['ესპანური','ესპანურის'],en:'Spanish',max:3}},
 LV:[
  {k:'A1',l:39,say:'A coffee, please. How much is it?',ka:'გააცნობთ თავს, შეუკვეთავთ საჭმელს, იკითხავთ გზას და გაიგებთ მოკლე, ნელ პასუხს.',en:'You introduce yourself, order food, ask the way and understand a short, slow answer.'},
  {k:'A2',l:52,say:'We’re moving to Batumi in June.',ka:'ისაუბრებთ სახლზე, სამსახურსა და გეგმებზე, დაწერთ მოკლე წერილს და საქმეს სასტუმროშიც მოაგვარებთ.',en:'You talk about home, work and plans, write a short email and sort things out in a hotel.'},
  {k:'B1',l:65,say:'I’d wait a week and then decide.',ka:'თავისუფლად იმოგზაურებთ, მოჰყვებით ამბავს, ახსნით თქვენს აზრს და ნაცნობ თემაზე საუბარს აჰყვებით.',en:'You travel with ease, tell a story, explain what you think and keep up with a talk on a familiar subject.'},
  {k:'B2',l:78,say:'If I’d known, I’d have called you.',ka:'შეძლებთ ინგლისურად მუშაობას: შეხვედრა, მიმოწერა, პრეზენტაცია. ფილმების უმეტესობას სუბტიტრების გარეშე გაიგებთ.',en:'You can work in English: meetings, emails, presentations. You follow most films without subtitles.'},
  {k:'C1',l:91,say:'It’s less about the price than the timing.',ka:'ზუსტად და ბუნებრივად ილაპარაკებთ რთულ თემებზეც და სწავლას უცხოურ უნივერსიტეტში შეძლებთ.',en:'You speak precisely and naturally on hard subjects too and can study at a university abroad.'}],
 PR:{gen:{2:150,3:210,4:270,5:320},school:{2:140,3:195,4:250,5:300},work:{2:190,3:265,4:340,5:405},exam:{2:200,3:280,4:360,5:430},other:{2:170,3:240}},
 MAX:{gen:8,school:8,work:6,exam:6,other:6},EX:52,
 CN:{gen:['ზოგადი ინგლისური','General English'],school:['ინგლისური მოსწავლეებისთვის','English for school pupils'],work:['ინგლისური სამსახურისთვის','English for work'],exam:['გამოცდისთვის მომზადება','Exam preparation']},
 GO:{gen:['ჩემთვის, სასაუბროდ','For myself, to speak'],school:['სკოლისთვის','For school'],work:['სამსახურისთვის','For work'],exam:['გამოცდისთვის','For an exam']},
 WD:[['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']],
 DD:{2:[2,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5]},
 gel:n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,' ')+' ₾',lang:(l,c=0)=>K.t(C.LG[l].ka[c],C.LG[l].en)};
/* choices for the level list: a language is offered up to its own last level */
C.nowOpts=l=>Object.fromEntries([['0',['ვიწყებ ნულიდან','Starting from zero']],...C.LV.slice(0,C.LG[l].max-1).map((v,i)=>[i+1,[`${v.k} უკვე მაქვს`,`I have ${v.k}`]])]);
C.goOpts=l=>l==='en'?C.GO:{gen:C.GO.gen,school:C.GO.school};
/* p: {lang,now 0-4,goal,to 1-5,days:[1-6],m:Date}. fix() keeps the choices possible together */
C.fix=p=>{const M=C.LG[p.lang].max;if(p.lang!=='en'&&(p.goal==='work'||p.goal==='exam'))p.goal='gen';p.now=Math.min(p.now,M-1);p.to=Math.min(M,Math.max(p.now+1,p.to||0));if(p.lang!=='en')p.days=p.days.slice(0,3);return p};
C.stages=p=>{const L1=(i,c)=>({c:p.lang==='en'?c:'other',lg:p.lang,lv:C.LV[i].k,l:C.LV[i].l}),r=[];
 if(p.goal==='exam'){for(let i=p.now;i<3;i++)r.push(L1(i,'gen'));r.push({c:'exam',lg:'en',lv:'',l:C.EX});return r}
 for(let i=p.now;i<p.to;i++)r.push(L1(i,p.goal==='work'?(i<2?'gen':'work'):p.goal));return r};
C.title=s=>s.c==='exam'?K.t(...C.CN.exam):(s.c==='other'?C.lang(s.lg):K.t(...C.CN[s.c]))+', '+s.lv;
/* real calendar dates, lesson by lesson */
C.months=()=>[1,2,3].map(i=>{const d=L.now();return new Date(d.getFullYear(),d.getMonth()+i,1)});
C.plan=p=>{const m=p.m,d=new Date(m.getFullYear(),m.getMonth(),m.getMonth()===0?11:1),st=C.stages(p),n=p.days.length;
 st.forEach(s=>{let k=0;for(;;d.setDate(d.getDate()+1)){if(!p.days.includes(d.getDay()))continue;k++;if(k===1)s.a=new Date(d);if(k===s.l){s.b=new Date(d);d.setDate(d.getDate()+1);break}}
  s.p=C.PR[s.c][n];s.mo=s.l*12/(52*n)});
 const mo=st.reduce((a,s)=>a+s.mo,0);return{st,first:st[0].a,last:st[st.length-1].b,price:st[0].p,mo,total:st.reduce((a,s)=>a+s.mo*s.p,0),less:st.reduce((a,s)=>a+s.l,0),n}};
C.mo=x=>{const h=Math.round(x*2)/2,t=K.t(String(h).replace('.',','),String(h));return t+K.t(' თვე',h===1?' month':' months')};
const MO=['იანვარს','თებერვალს','მარტს','აპრილს','მაისს','ივნისს','ივლისს','აგვისტოს','სექტემბერს','ოქტომბერს','ნოემბერს','დეკემბერს'];
C.day=d=>L.date(d).split(', ')[1]+(d.getFullYear()!==L.now().getFullYear()?K.t(', ',' ')+d.getFullYear():'');
C.on=d=>K.t(`${d.getFullYear()} წლის ${d.getDate()} ${MO[d.getMonth()]}`,`${L.date(d).split(', ')[1]} ${d.getFullYear()}`);
const TILL=['იანვრამდე','თებერვლამდე','მარტამდე','აპრილამდე','მაისამდე','ივნისამდე','ივლისამდე','აგვისტომდე','სექტემბრამდე','ოქტომბრამდე','ნოემბრამდე','დეკემბრამდე'];
C.till=d=>K.t(`${d.getFullYear()} წლის ${d.getDate()} ${TILL[d.getMonth()]}`,`until ${L.date(d).split(', ')[1]} ${d.getFullYear()}`);
/* later stages can cost more than the first one */
C.then=x=>{const z=x.st[x.st.length-1].p;return z===x.price?'':K.t(`, ბოლო ეტაპზე ${C.gel(z)}`,`, ${C.gel(z)} in the last stage`)};
C.month=d=>L.date(d).split(' ').pop();
C.code=p=>[p.lang,p.now,p.goal,p.to,p.days.join(''),p.m.getFullYear(),p.m.getMonth()+1].join('-');
C.read=()=>{const x=/[?&]plan=(en|de|fr|it|es)-([0-4])-(gen|school|work|exam)-([1-5])-([1-6]{2,5})-(\d{4})-(\d{1,2})/.exec(location.search);
 return x?C.fix({lang:x[1],now:+x[2],goal:x[3],to:+x[4],days:[...new Set(x[5])].map(Number).sort(),m:new Date(+x[6],x[7]-1,1)}):null};
/* one sentence that names the plan, used in the form and in the message */
C.sum=p=>{const x=C.plan(p),f=p.now?C.LV[p.now-1].k:K.t('ნული','zero'),t=p.goal==='exam'?K.t(...C.CN.exam):C.LV[p.to-1].k;
 return{x,t:p.goal==='exam'?t+K.t(p.now?`, ${f}-დან`:', ნულიდან',`, from ${f}`):K.t(`${C.lang(p.lang)}, ${p.now?f+'-დან ':'ნულიდან '}${t}-მდე`,`${C.lang(p.lang)}, from ${f} to ${t}`),
 d:K.t(`კვირაში ${x.n} დღე: ${p.days.map(i=>C.WD[i-1][0]).join(', ')}\nიწყება ${C.on(x.first)}, სრულდება ${C.on(x.last)}\n${C.gel(x.price)} თვეში${C.then(x)}`,`${x.n} days a week: ${p.days.map(i=>C.WD[i-1][1]).join(', ')}\nStarts ${C.day(x.first)}, ends ${C.day(x.last)}\n${C.gel(x.price)} a month${C.then(x)}`)}};
C.opts=(sel,o,v=sel.value)=>{sel.innerHTML=Object.entries(o).map(([k,t])=>`<option value="${k}">${K.t(...t)}</option>`).join('');sel.value=v in o?v:Object.keys(o)[0]};
C.lgOpts=()=>Object.fromEntries(Object.entries(C.LG).map(([k,v])=>[k,[v.ka[0],v.en]]));
C.to=()=>K.t('კემბრიჯ ცენტრი, 593 73 97 93','Cambridge Centre, 593 73 97 93');
C.need=a=>{for(const i of a)if(!i.value.trim()){L.toast(K.t('შეავსეთ სახელი და ტელეფონი','Please fill in your name and phone'));i.focus();return false}return true};
/* shared page parts: phone menu */
C.page=()=>{const $=K.$,m=$('.mp'),b=$('.top .mb');
 b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});
 m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-c],a'))m.close()});
 matchMedia('(min-width:1081px)').addEventListener('change',e=>{if(e.matches&&m.open)m.close()})};

/* Blue Guesthouse: one stay (dates, guests, room, walk) shared by every part of the site. Needs kit.js, live.js, ways.js. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,gel=n=>Math.round(n).toLocaleString('en-US').replace(',',' ')+'\u00a0₾';
/* sample prices for the whole room and night; an extra bed for a third guest in the double room is 20 */
const ROOMS={double:{p:100,max:2,x:1,en:'Double room',ka:'ორადგილიანი ოთახი'},small:{p:80,max:2,x:0,en:'Small double',ka:'პატარა ორადგილიანი'},family:{p:150,max:4,x:0,en:'Family room',ka:'ოჯახის ოთახი'}},XB=20,BR=20;
/* lengths, hours and climbs as published by caucasus-trekking.com; w: clock times in winter; day: 0 = day of arrival, 1 = next day */
const W={
 elia:{img:'elia',wimg:'elia-w',en:'St Elia church',ka:'წმინდა ელიას ეკლესია',km:'5',h:['1.5 hours','საათნახევარი'],up:250,n:1,day:0,c:['15:00','15:50','16:30'],w:['14:30','15:20','16:00'],top:['Church, 1,990 m','ეკლესია, 1 990 მ'],
  say:['Up the slope behind the village. From the church you look across to Kazbek and Gergeti. Short enough for the afternoon you arrive.','აღმართი დაბის თავზე. ეკლესიიდან მყინვარწვერი და გერგეტის სამება პირდაპირ ჩანს. ჩამოსვლის დღესაც მოასწრებთ.']},
 gergeti:{img:'gergeti',wimg:'gergeti-w',en:'Gergeti Trinity Church',ka:'გერგეტის სამება',km:'6',h:['3.5 hours','3,5 საათი'],up:470,n:1,day:1,c:['8:30','10:00','12:00'],w:['9:30','11:00','13:00'],top:['Church, 2,170 m','სამება, 2 170 მ'],
  say:['Over the bridge, through Gergeti village, past the old tower and up. Go early: clouds often cover Kazbek by ten.','ხიდს გადახვალთ, სოფელ გერგეტს გაივლით და ძველ კოშკთან აუყვებით. დილაადრიან გადით: ათი საათისთვის მყინვარწვერს ხშირად ღრუბელი ფარავს.'],
  wsay:['The same way in snow. The path through the forest is easier to follow. Ask us in the evening whether it is trodden.','იგივე გზა თოვლში. ტყის ბილიკით სიარული უფრო ადვილია. საღამოს გვკითხეთ, გაკვალულია თუ არა.']},
 glacier:{img:'glacier',en:'Gergeti glacier',ka:'გერგეტის მყინვარი',km:'20',h:['9 hours','9 საათი'],up:1550,n:2,day:1,c:['7:00','12:00','16:00'],top:['Glacier, 3,265 m','მყინვარი, 3 265 მ'],mid:[['Church, 2,170 m','სამება, 2 170 მ'],['Sabertse Pass, 2,900 m','საბერწის უღელტეხილი, 2 900 მ']],
  say:['The long one: past the church, along the ridge and over Sabertse Pass to the edge of the ice. Open from June to October.','ყველაზე გრძელი გზა: სამების გავლით, ქედზე და საბერწის უღელტეხილით მყინვარის პირამდე. ღიაა ივნისიდან ოქტომბრამდე.']},
 both:{img:'both',wimg:'both-w',en:'Both churches',ka:'ორივე ეკლესია',km:'11',h:['5 hours','5 საათი'],up:720,n:2,day:1,c:['9:00','10:30','14:20','15:00'],top:['Gergeti, 2,170 m','სამება, 2 170 მ'],top2:['St Elia, 1,990 m','ელია, 1 990 მ'],
  say:['Gergeti in the morning, lunch in our kitchen, St Elia in the afternoon. The glacier path is under snow until June.','დილით გერგეტის სამება, შუადღისას სადილი ჩვენს სამზარეულოში, მერე წმინდა ელია. მყინვარის ბილიკზე ივნისამდე თოვლია.'],
  wsay:['Gergeti in the morning, lunch in our kitchen, St Elia in the afternoon. The glacier path is closed by snow in winter.','დილით გერგეტის სამება, შუადღისას სადილი ჩვენს სამზარეულოში, მერე წმინდა ელია. მყინვარის ბილიკი ზამთარში თოვლით იკეტება.']}};
const ME='January February March April May June July August September October November December'.split(' '),MK='იანვარი თებერვალი მარტი აპრილი მაისი ივნისი ივლისი აგვისტო სექტემბერი ოქტომბერი ნოემბერი დეკემბერი'.split(' '),MKS='იან თებ მარ აპრ მაი ივნ ივლ აგვ სექ ოქტ ნოე დეკ'.split(' ');
const DE='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),DK='კვირა ორშაბათი სამშაბათი ოთხშაბათი ხუთშაბათი პარასკევი შაბათი'.split(' ');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,today=()=>iso(L.now());
const at=(x,n=0)=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d+n)};
const sat=d=>{while(d.getDay()!==6)d.setDate(d.getDate()+1);return iso(d)},first=()=>{const d=L.now();d.setDate(d.getDate()+12);return sat(d)};
const s={d:first(),n:2,g:2,r:'double',b:false,l:1,u:0,p:false},KEY='blue-stay2';
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(ROOMS[o.r])s.r=o.r;if(o.n>0&&o.n<15)s.n=o.n;if(o.g>0&&o.g<5)s.g=o.g;if([0,1,2].includes(o.l))s.l=o.l;s.b=!!o.b;s.u=+o.u||0;s.p=!!o.p;if(/^\d{4}-\d\d-\d\d$/.test(o.d)&&o.d>=today())s.d=o.d}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const mon=()=>at(s.d,1).getMonth(),SE=['wi','wi','sp','sp','sp','su','su','su','au','au','au','wi'],season=()=>SE[mon()];
const key=l=>l===0?'elia':l===1?'gergeti':mon()>4&&mon()<10?'glacier':'both',win=()=>season()==='wi',clock=w=>win()&&w.w||w.c;
const goSeason=x=>{if(season()===x)return;const m={wi:11,sp:2,su:5,au:8}[x],n=L.now();n.setDate(n.getDate()+3);let y=n.getFullYear(),d=new Date(y,m,1);
 if(x==='wi'&&n.getMonth()<2)d=n;else{const end=new Date(y,m+3,0);if(end<n)d=new Date(y+1,m,1);else if(d<n)d=n}s.d=sat(new Date(d))};
const fits=k=>s.g<=ROOMS[k].max+ROOMS[k].x,xb=k=>Math.max(0,s.g-ROOMS[k].max),cost=k=>(ROOMS[k].p+xb(k)*XB+(s.b?BR*s.g:0))*s.n;
const rn=k=>t(ROOMS[k].ka,ROOMS[k].en),nights=n=>t(n+' ღამე',n+(n===1?' night':' nights')),guests=n=>t(n+' სტუმარი',n+(n===1?' guest':' guests'));
const sh=d=>t(`${DK[d.getDay()].slice(0,3)}, ${d.getDate()} ${MKS[d.getMonth()]}`,`${DE[d.getDay()].slice(0,3)}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`),lg=d=>t(`${DK[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()]}`,`${DE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`);
const two=a=>t(a[1],a[0]);
let shown='';
const walk=()=>{if(!$('#way'))return;const k=key(s.l),w=W[k],c=clock(w),V=WAYS[k],im=win()&&w.wimg||w.img;
 $$('[data-arm]').forEach(e=>{const i=+e.dataset.arm,x=W[key(i)];$('b',e).textContent=t(x.ka,x.en);$('small',e).textContent=t(`${x.km} კმ, ${x.h[1]}`,`${x.km} km, ${x.h[0]}`);$('input',e).checked=i===s.l});
 $$('[name=sea]').forEach(e=>e.checked=e.value===season());
 $$('#pics img').forEach(e=>e.classList.toggle('on',e.dataset.im===im));
 $('#wn').textContent=t(w.ka,w.en);$('#ws').textContent=two(win()&&w.wsay||w.say);
 $('#wk').innerHTML=[[w.km+t('\u00a0კმ','\u00a0km'),t('ორივე გზა','there and back')],[two(w.h),t('გზაში','on the way')],[w.up.toLocaleString('en-US').replace(',',t('\u00a0',','))+t('\u00a0მ','\u00a0m'),t('აღმართი','climb')]].map(x=>`<div><dt>${x[1]}</dt><dd>${x[0]}</dd></div>`).join('');
 const el=$('#way');el.style.setProperty('--h',V.h+'px');if(shown!==k){const l=$('.ln',el);$('.ar',el).setAttribute('d',V.d+' 1000 100 0 100Z');l.setAttribute('d',V.d);if(shown&&!K.reduced)$('svg',el).animate([{transform:'scaleY(.25)'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.7,.2,1)'});shown=k}
 const P=V.p,m=[[0,c[0],t('გასვლა','Leave'),'a'],[1,c[1],two(w.top),'t']];
 if(k==='both')m.push([2,c[2],two(w.top2),'t'],[3,c[3],t('ჩაი ტერასაზე','Tea on the terrace'),'z']);else m.push([2,c[2],t('ჩაი ტერასაზე','Tea on the terrace'),'z']);
 if(w.mid)w.mid.forEach((x,i)=>m.push([3+i,'',two(x),'m m'+i]));
 $('#pt').innerHTML=m.map(([i,h,x,cl])=>`<li class="${cl}" style="left:${P[i][0]}%;top:${P[i][1]}%"><i></i><p>${h?`<b>${h}</b>`:''}<span>${x}</span></p></li>`).join('');
 const day=at(s.d,w.day),nm=nights(w.n);
 $('#wd').textContent=(t(`${lg(day)}: გასვლა ${c[0]}-ზე, ჩაი ${c[c.length-1]}-ზე.`,`${lg(day)}: leave at ${c[0]}, tea at ${c[c.length-1]}.`)+' '+(s.n>w.n?t('ამ გზისთვის ერთი ღამეც საკმარისია.','One night is enough for this walk.'):w.day?w.n>1?t('წინა და მომდევნო ღამეს ჩვენთან რჩებით.','You sleep here the night before and after.'):t('სანამ დაბრუნდებით, ბარგს შეგინახავთ.','Your bags stay with us until you are back.'):t('ოთახი 13:30-დან მზადაა.','Your room is ready from 13:30.'))).replace(/-(ზე|დან)/g,'-\u2060$1');
 $$('[data-n="-1"]').forEach(e=>e.disabled=s.n<=w.n)};
const draw=()=>{if(!fits(s.r))s.r='family';
 $$('[data-dt]').forEach(e=>e.textContent=sh(at(s.d,e.dataset.dt==='b'?s.n:0)));
 $$('[data-date]').forEach(e=>{const b=e.dataset.date==='b';e.min=b?iso(at(s.d,1)):today();e.max=b?iso(at(s.d,14)):'';e.value=b?iso(at(s.d,s.n)):s.d});
 $$('[data-v]').forEach(e=>e.textContent=e.dataset.v==='n'?nights(s.n):s[e.dataset.v]);$$('[data-st]').forEach(e=>{const k=e.dataset.st,v=s[k]+ +e.dataset.d;e.disabled=k==='g'?v<1||v>4:v<1||v>14});
 $$('[data-sel=r]').forEach(e=>{e.innerHTML=Object.keys(ROOMS).map(k=>`<option value="${k}"${fits(k)?'':' disabled'}>${rn(k)}, ${gel(ROOMS[k].p+xb(k)*XB)}</option>`).join('');e.value=s.r});
 $$('[data-br]').forEach(e=>e.checked=s.b);
 $$('[data-nights]').forEach(e=>e.textContent=nights(s.n)+', '+guests(s.g));$$('[data-stay]').forEach(e=>e.textContent=t(`${sh(at(s.d))} – ${sh(at(s.d,s.n))}, ${guests(s.g)}`,`${sh(at(s.d))} to ${sh(at(s.d,s.n))}, ${guests(s.g)}`));
 $$('[data-from]').forEach(e=>{const v=Math.min(...Object.keys(ROOMS).filter(fits).map(cost));e.textContent=t(gel(v)+'-დან','from '+gel(v))});
 $$('[data-total]').forEach(e=>L.num(e,cost(s.r),gel));
 $$('[data-cost]').forEach(e=>{const k=e.dataset.cost,f=fits(k);e.textContent=!f?t(`${guests(s.g)} აქ ვერ დაეტევა`,`Too small for ${guests(s.g)}`):t(`${nights(s.n)}, ${guests(s.g)}: ${gel(cost(k))}`,`${gel(cost(k))} for ${nights(s.n)}, ${guests(s.g)}`)+(xb(k)?t(', დამატებითი საწოლით',', with an extra bed'):'')});
 $$('[data-pick]').forEach(e=>e.disabled=!fits(e.dataset.pick));
 $$('[data-pl]').forEach(e=>{const w=W[key(s.l)];e.hidden=!s.p;$('span',e).textContent=t(`ბილიკი: ${w.ka}, ${lg(at(s.d,w.day))}`,`Walk: ${w.en}, ${lg(at(s.d,w.day))}`)});
 walk();save()};
const go=e=>{const q=x=>e.target.closest(x),b=q('[data-pick]'),st=q('[data-st]');if(b)s.r=b.dataset.pick;if(b)setTimeout(()=>$('#book').scrollIntoView());if(q('[data-planned]'))s.p=true;if(q('[data-unplan]'))s.p=false;
 const a=q('[data-walk]');if(a){s.l=+a.dataset.walk;s.n=Math.max(W[key(s.l)].n,s.n);s.p=true}
 if(st){const k=st.dataset.st;s[k]+=+st.dataset.d;if(k==='n')s.u=s.n}if(b||st||a||q('[data-planned],[data-unplan]'))draw()};
const change=e=>{const x=e.target,v=x.value;
 if(x.dataset.date==='a'){if(v&&v>=today())s.d=v}else if(x.dataset.date==='b'){const n=Math.round((at(v||s.d)-at(s.d))/864e5);if(n>0&&n<15)s.n=s.u=n}
 else if(x.dataset.sel)s.r=v;else if('br'in x.dataset)s.b=x.checked;else if(x.name==='arm'){s.l=+v;s.n=Math.max(W[key(s.l)].n,s.u)}else if(x.name==='sea'){goSeason(v);s.n=Math.max(s.n,W[key(s.l)].n)}else return;draw()};
/* the guesthouse speaks Georgian and Russian, so a request in English carries the Georgian text too */
const text=()=>{const v=i=>($(i)?.value||'').trim(),w=W[key(s.l)],one=()=>t(
 `გამარჯობა! მინდა ოთახის დაჯავშნა.\nჩამოსვლა: ${lg(at(s.d))}\nგამგზავრება: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${rn(s.r)}${xb(s.r)?', დამატებითი საწოლით':''}${s.b?', საუზმით':''}\nსაიტზე ნაჩვენები ფასი: ${gel(cost(s.r))}${s.p?`\nლაშქრობა: ${w.ka}, ${lg(at(s.d,w.day))}, გასვლა ${clock(w)[0]}-ზე`:''}`,
 `Hello! I would like to reserve a room.\nArrival: ${lg(at(s.d))}\nDeparture: ${lg(at(s.d,s.n))} (${nights(s.n)})\n${guests(s.g)}, ${rn(s.r)}${xb(s.r)?', with an extra bed':''}${s.b?', with breakfast':''}\nPrice shown on the site: ${gel(cost(s.r))}${s.p?`\nWalk: ${w.en}, ${lg(at(s.d,w.day))}, leaving at ${clock(w)[0]}`:''}`),me=`${v('#nt')?v('#nt')+'\n':''}${v('#nm')}, ${v('#ph')}`;
 let m=one();if(K.lang==='en'){K.lang='ka';const g=one();K.lang='en';m+='\n\n'+g}return m+'\n\n'+me};
const send=e=>{e.preventDefault();K.message({to:'Blue Guesthouse',text:text()})};
const start=()=>{document.addEventListener('click',go);document.addEventListener('change',change);$('#f')?.addEventListener('submit',send);
 $$('[data-date]').forEach(e=>e.addEventListener('click',()=>{try{e.showPicker()}catch(x){}}));
 const m=$('#menu'),b=$('#mb');b.addEventListener('click',()=>{m.showModal();b.setAttribute('aria-expanded','true')});m.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))m.close()});m.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus({preventScroll:true})});
 const h=document.documentElement;K.onLang(l=>{document.title=l==='ka'?h.dataset.tka:h.dataset.ten;draw()})};
return{start,s,W,key}})();

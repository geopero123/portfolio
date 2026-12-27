/* ProYav concept: one state for the quick start, the lesson cards, the keyboard, the price table and the booking form */
{
const $=K.$,$$=K.$$,nb='\u00a0',tr=a=>K.t(a[0],a[1]),gel=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,nb)+nb+'₾';
/* sample prices for one lesson at 1, 2 or 3 lessons a week (4, 8, 12 a month); only the first lesson (35) is the studio's own price */
const FIRST=35;
const AGE=[{n:['6–9 წლის ბავშვი','A child aged 6–9'],len:30,p:[36,33,30],d:[2,4,6]},{n:['10–13 წლის ბავშვი','A child aged 10–13'],len:45,p:[50,46,42],d:[1,3,6]},
 {n:['14–17 წლის მოზარდი','A teenager aged 14–17'],len:45,p:[50,46,42],d:[2,5,6]},{n:['მე, 18 წლიდან','Me, 18 or over'],len:60,p:[65,60,55],d:[1,2,4,6]}];
const AS=[['6–9 წლის','age 6–9'],['10–13 წლის','age 10–13'],['14–17 წლის','age 14–17'],['18 წლიდან','18 or over']];
const EXP={no:{n:['ნულიდან ვიწყებ','Starting from zero'],m:[['სუნთქვა და პირველი მელოდიები','Breathing and first melodies'],['მშვიდი ჩასუნთქვა და მარტივი მელოდიები მონიშნულ ნოტებზე.','Calm breathing and simple melodies on the marked notes.']]},
 self:{n:['ჩემთვის ვმღერი','I sing for myself'],m:[['სუნთქვა და ძველი ჩვევები','Breathing and old habits'],['ვნახავთ, რა გიშლით ხელს სიმღერისას, და სუნთქვას მოვაწესრიგებთ.','We see what gets in your way and put the breathing in order.']]},
 been:{n:['ადრე ვსწავლობდი','I had lessons before'],m:[['ხმის შემოწმება და გახსენება','A voice check and refresher'],['ვნახავთ, რა გახსოვთ, და იქიდან გავაგრძელებთ.','We see what you remember and go on from there.']]}};
const WK=[['კვირაში ერთხელ','Once a week'],['კვირაში ორჯერ','Twice a week'],['კვირაში სამჯერ','Three times a week']];
const KIND={solo:['ინდივიდუალური','One to one'],duet:['დუეტი, ორი ადამიანი','Duet, two people'],record:['სიმღერის ჩაწერა','Recording a song']};
const DUO=[90,84,78],REC=230;
/* usual ranges: low = bass and baritone, middle = tenor and alto, high = mezzo and soprano (MIDI numbers); z = training zone for each goal, a sample */
const VOICE={low:{n:['დაბალი ხმა','low voice'],t:['ბანი და ბარიტონი','bass and baritone'],r:[40,69],z:{party:[48,60],choir:[45,64],stage:[43,67],record:[48,65]}},
 mid:{n:['საშუალო ხმა','middle voice'],t:['ტენორი და ალტი','tenor and alto'],r:[48,77],z:{party:[55,67],choir:[53,72],stage:[50,74],record:[55,72]}},
 high:{n:['მაღალი ხმა','high voice'],t:['მეცო-სოპრანო და სოპრანო','mezzo and soprano'],r:[57,84],z:{party:[60,72],choir:[60,81],stage:[59,83],record:[60,77]}}};
const GOAL={party:{n:['სუფრასთან სიმღერა','singing at a party'],w:0,m:[[['სიმღერა თქვენს ტონალობაში','A song in your key'],['ვარჩევთ სიმღერას და ისეთ ტონალობას, რომ მაღალი ნოტი არ გაგიჭირდეთ.','We choose a song and a key in which the high note is not hard.']],
  [['სამი სიმღერა ბოლომდე','Three songs to the end'],['ვმღერით მიკროფონითაც და უმიკროფონოდაც, სხვების თანდასწრებით.','With and without a microphone, with other people in the room.']]]},
 choir:{n:['გუნდში სიმღერა','singing in a choir'],w:0,m:[[['სმენა და სუფთა ბგერა','Ear and clean pitch'],['ვიმეორებთ ნოტებს ჯერ პიანინოსთან ერთად, მერე მის გარეშე.','We repeat notes with the piano first, then without it.']],
  [['მეორე ხმის დაჭერა','Holding the second voice'],['თქვენს პარტიას ინარჩუნებთ მაშინაც, როცა გვერდით სხვა მელოდიას მღერიან.','You keep your part while others sing a different tune.']]]},
 stage:{n:['სცენაზე გამოსვლა','singing on stage'],w:1,m:[[['ორი განსხვავებული სიმღერა','Two contrasting songs'],['ერთი ნელი, ერთი სწრაფი. სუნთქვას ფრაზებზე ვანაწილებთ.','One slow, one fast. We plan the breath phrase by phrase.']],
  [['გამოსვლის რეპეტიცია','Rehearsing the performance'],['მიკროფონი, დგომა, მზერა და ღელვასთან გამკლავება.','Microphone, posture, eye contact and handling nerves.']]]},
 record:{n:['სიმღერის ჩაწერა','recording a song'],w:1,m:[[['სიმღერა ფრაზა-ფრაზა','The song phrase by phrase'],['რთულ ადგილებს ცალკე ვამუშავებთ, თანხლების ტემპში.','We work on the hard spots separately, at the speed of the backing.']],
  [['საცდელი ჩაწერა','A trial recording'],['ვიწერთ, ვუსმენთ და ვასწორებთ, რაც ჩანაწერში ისმის.','We record, listen back and correct what can be heard.']]]}};
const DN=[['კვირა','Sunday'],['ორშაბათი','Monday'],['სამშაბათი','Tuesday'],['ოთხშაბათი','Wednesday'],['ხუთშაბათი','Thursday'],['პარასკევი','Friday'],['შაბათი','Saturday']],
 DS=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']],
 MN=[['იანვარი','January'],['თებერვალი','February'],['მარტი','March'],['აპრილი','April'],['მაისი','May'],['ივნისი','June'],['ივლისი','July'],['აგვისტო','August'],['სექტემბერი','September'],['ოქტომბერი','October'],['ნოემბერი','November'],['დეკემბერი','December']],
 MS=[['იან','Jan'],['თებ','Feb'],['მარ','Mar'],['აპრ','Apr'],['მაი','May'],['ივნ','Jun'],['ივლ','Jul'],['აგვ','Aug'],['სექ','Sep'],['ოქტ','Oct'],['ნოე','Nov'],['დეკ','Dec']];
/* sample free days: chosen weekdays by age, from tomorrow, without public holidays and the days around New Year */
const HOL=['12-31','1-1','1-2','1-3','1-7','1-19','3-3','3-8','4-9','5-9','5-12','5-26','8-28','10-14','11-23'];
const days=()=>{const r=[],d=L.now();d.setHours(12,0,0,0);for(let i=0;i<40&&r.length<4;i++){d.setDate(d.getDate()+1);if(AGE[st.a].d.includes(d.getDay())&&!HOL.includes(`${d.getMonth()+1}-${d.getDate()}`))r.push(new Date(d))}return r};
const full=d=>`${tr(DN[d.getDay()])}, ${d.getDate()} ${tr(MN[d.getMonth()])}`;

const u=new URLSearchParams(location.search);let sv={};try{sv=JSON.parse(sessionStorage.getItem('proyav')||'{}')}catch(e){}
const get=(k,ok,d)=>{const x=u.get(k)??sv[k];return x!=null&&ok(x)?x:d};
const st={a:+get('a',x=>AGE[x],3),e:get('e',x=>EXP[x],'no'),w:+get('w',x=>WK[x],0),k:get('k',x=>KIND[x],'solo'),v:get('v',x=>VOICE[x],'mid'),g:get('g',x=>GOAL[x],'party'),u:+get('u',x=>x==1,0),n:0};
const subs=[],draw=()=>subs.forEach(f=>f());
const set=o=>{if('a' in o&&o.a!==st.a)st.n=0;Object.assign(st,o);const{n,...keep}=st;try{sessionStorage.setItem('proyav',JSON.stringify(keep))}catch(e){}draw()};
const soloM=()=>AGE[st.a].p[st.w]*4*(st.w+1);
const mins=()=>K.t(`${AGE[st.a].len} წუთი`,`${AGE[st.a].len} minutes`);
const put=(k,t)=>$$(`[data-v="${k}"]`).forEach(e=>e.textContent=t),num=(k,v)=>$$(`[data-v="${k}"]`).forEach(e=>L.num(e,v,gel));
/* what the form and the message say about the chosen lesson */
const sum=()=>{const c=4*(st.w+1);
 if(st.k==='record')return{p:REC,u:K.t('ერთი სიმღერა','per song'),t:K.t('ორი გაკვეთილი და ერთი საათი ჩაწერა','Two lessons and one hour of recording')};
 if(st.k==='duet')return{p:DUO[st.w]*c,u:K.t('თვეში, ორისთვის','a month for two'),t:`${tr(WK[st.w])}, ${K.t('60 წუთი','60 minutes')}`};
 return{p:soloM(),u:K.t('თვეში','a month'),t:`${tr(WK[st.w])}, ${mins()}`}};

/* selects: every one on the page follows the state */
const OPT={a:()=>AGE.map((x,i)=>[i,x.n]),e:()=>Object.entries(EXP).map(([k,x])=>[k,x.n]),w:()=>WK.map((x,i)=>[i,x]),k:()=>Object.entries(KIND)};
$$('select[data-s]').forEach(s=>{const k=s.dataset.s;subs.push(()=>{s.innerHTML=OPT[k]().map(([v,n])=>`<option value="${v}">${tr(n)}</option>`).join('');s.value=st[k]});s.addEventListener('change',()=>set({[k]:k==='a'||k==='w'?+s.value:s.value}))});
subs.push(()=>{num('price',soloM());put('len',`${K.t(`${4*(st.w+1)} გაკვეთილი`,`${4*(st.w+1)} lessons`)}, ${K.t(`თითო ${mins()}`,`${mins()} each`)}`);put('day',full(days()[0]))});
/* cards and buttons choose, then the link leads to the form */
$$('[data-kind]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.kind;set(k==='child'?{k:'solo',a:st.a===3?1:st.a,u:0}:{k,a:k==='solo'?3:st.a,u:0})}));
$$('[data-src]').forEach(b=>b.addEventListener('click',()=>set({k:'solo',u:b.dataset.src==='v'?1:0})));

/* the keyboard: C2 to C6, 29 white keys across the window */
const kb=$('#kb');
if(kb){
 const LO=36,HI=84,BL=[1,3,6,8,10],SO=['დო','','რე','','მი','ფა','','სოლ','','ლა','','სი'],EN=['C','','D','','E','F','','G','','A','','B'],OC=['დიდი','მცირე','პირველი','მეორე','მესამე'];
 const wh=[];for(let m=LO;m<=HI;m++)if(!BL.includes(m%12))wh.push(m);
 const W=100/wh.length,oct=m=>Math.floor(m/12)-1,name=m=>K.t(SO[m%12],EN[m%12]+oct(m)),long=m=>K.t(`${OC[oct(m)-2]} ოქტავის ${SO[m%12]}`,EN[m%12]+oct(m)),ix=m=>wh.indexOf(m);
 kb.innerHTML=`<div class="kr"><b class="ra"></b><i></i><b class="rb"></b></div><div class="ks">${wh.map(m=>`<span class="w0" data-m="${m}"><em></em></span>`).join('')}${wh.slice(0,-1).map((m,i)=>BL.includes((m+1)%12)?`<span class="b0" data-m="${m+1}" style="left:${(i+1)*W}%"></span>`:'').join('')}</div><div class="kz"><i></i><b></b></div>`;
 const keys=$$('[data-m]',kb),ra=$('.ra',kb),rb=$('.rb',kb),rl=$('.kr i',kb),zl=$('.kz i',kb),zb=$('.kz b',kb);
 const pos=(e,a,b)=>{e.style.left=ix(a)*W+'%';e.style.width=(ix(b)-ix(a)+1)*W+'%'};
 subs.push(()=>{const v=VOICE[st.v],[a,b]=v.r,[c,d]=v.z[st.g];
  keys.forEach(k=>{const m=+k.dataset.m;k.classList.toggle('r',m>=a&&m<=b);k.classList.toggle('z',m>=c&&m<=d);k.style.transitionDelay=Math.min(18,Math.abs(m-(c+d)/2))*12+'ms';const l=$('em',k);if(l){l.textContent=name(m);k.classList.toggle('c',m%12===0)}});
  const H=m=>long(m).replace(/^(.+ )(?=\S+$)/,"<span>$1</span>");ra.innerHTML=H(a);rb.innerHTML=H(b);pos(rl,a,b);ra.style.left=ix(a)*W+'%';rb.style.right=(wh.length-1-ix(b))*W+'%';
  pos(zl,c,d);const mid=(ix(c)+ix(d)+1)/2*W;zb.style.left=mid+'%';zb.textContent=K.t('სავარჯიშო არე პირველ სამ თვეში','Training zone in the first three months');
  const g=m=>long(m).replace(/სოლ$/,'სოლი');kb.setAttribute('aria-label',K.t(`${tr(v.n)} (${tr(v.t)}): ჩვეულებრივ ${g(a)}დან ${g(b)}მდე. სავარჯიშო არე: ${g(c)}დან ${g(d)}მდე.`,`A ${tr(v.n)} (${tr(v.t)}) usually reaches from ${long(a)} to ${long(b)}. Training zone: ${long(c)} to ${long(d)}.`));
  $$('#vv input').forEach(i=>i.checked=i.value===st.v);$$('#vg input').forEach(i=>i.checked=i.value===st.g);
  const M=[EXP[st.e].m,...GOAL[st.g].m];
  $('#vp').innerHTML=M.map((x,i)=>`<li><span>${K.t(['პირველი თვე','მეორე თვე','მესამე თვე'][i],['First month','Second month','Third month'][i])}</span><h3>${tr(x[0])}</h3><p>${tr(x[1])}</p></li>`).join('');
  num('vprice',soloM());put('vlen',`${tr(WK[st.w])}, ${mins()}, ${tr(AS[st.a])}`)});
 $('#vv').addEventListener('change',e=>set({v:e.target.value,u:1}));
 $('#vg').addEventListener('change',e=>set({g:e.target.value,w:GOAL[e.target.value].w,u:1}));
}

/* price table on the lessons page: a cell chooses age and lessons a week */
const pt=$('.pt');
if(pt){const row=()=>st.a===0?0:st.a===3?2:1;
 subs.push(()=>{$$('button',pt).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.row===row()&&+b.dataset.w===st.w+1));
  $('#pts').innerHTML=K.t(`<b>${tr(AS[st.a])}, ${tr(WK[st.w]).toLowerCase()}</b> <span>${4*(st.w+1)} გაკვეთილი, თითო ${mins()}</span>`,`<b>${tr(AS[st.a]).replace('age','Age')}, ${tr(WK[st.w]).toLowerCase()}</b> <span>${4*(st.w+1)} lessons, ${mins()} each</span>`)});
 pt.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set({a:row()===+b.dataset.row?st.a:[0,1,3][b.dataset.row],w:b.dataset.w-1,k:'solo',u:0})})}

/* booking form, the same on the home and contact pages */
const f=$('#f');
if(f){
 $('#dy').addEventListener('change',e=>{st.n=+e.target.value});
 subs.push(()=>{const s=sum(),D=days();put('fh',tr(KIND[st.k]));put('ft',s.t+(st.u&&st.k==='solo'?K.t(`. ${VOICE[st.v].n[0]}, ${GOAL[st.g].n[0]}`,`. ${VOICE[st.v].n[1].replace(/^./,c=>c.toUpperCase())}, ${GOAL[st.g].n[1]}`):''));num('fp',s.p);put('fu',s.u);
  $('#dy').innerHTML=D.map((d,i)=>`<label><input type="radio" name="day" value="${i}"${i===st.n?' checked':''} aria-label="${full(d)}"><span><small>${tr(DS[d.getDay()])}</small><b>${d.getDate()} ${tr(MS[d.getMonth()])}</b></span></label>`).join('')});
 const er=$('#er'),show=(m,e)=>{er.textContent=m;er.hidden=!m;$$('[aria-invalid]',f).forEach(x=>x.removeAttribute('aria-invalid'));if(e){e.setAttribute('aria-invalid','true');e.focus()}};
 f.addEventListener('input',()=>show(''));f.noValidate=true;
 f.addEventListener('submit',e=>{e.preventDefault();const n=$('#fn').value.trim(),p=$('#fp').value.trim();
  if(!n)return show(K.t('ჩაწერეთ თქვენი სახელი.','Please enter your name.'),$('#fn'));
  if(p.replace(/\D/g,'').length<9)return show(K.t('ჩაწერეთ ტელეფონის სრული ნომერი.','Please enter the full phone number.'),$('#fp'));
  const s=sum(),d=days()[st.n],q=st.u&&st.k==='solo';
  const T=[K.t('გამარჯობა! პირველ გაკვეთილზე ჩაწერა მინდა.','Hello! I would like to book a first lesson.'),
   K.t('დღე: ','Day: ')+full(d),K.t('გაკვეთილი: ','Lesson: ')+tr(KIND[st.k]),K.t('ასაკი: ','Age: ')+tr(AS[st.a]).replace('age ',''),K.t('გამოცდილება: ','Experience: ')+tr(EXP[st.e].n),
   q?K.t('ხმა და მიზანი: ','Voice and goal: ')+tr(VOICE[st.v].n)+', '+tr(GOAL[st.g].n):'',
   K.t('მერე მინდა: ','After that: ')+s.t+', '+gel(s.p)+' '+s.u,K.t('სახელი: ','Name: ')+n,K.t('ტელეფონი: ','Phone: ')+p].filter(Boolean);
  K.message({to:'ProYav Vocal Studio',text:T.join('\n')})});
}

/* phone menu */
const mn=$('.menu'),mb=$('.mb');
if(mn){mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});$('.x',mn).addEventListener('click',()=>mn.close());mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
 matchMedia('(min-width:1141px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()})}
K.onLang(draw);
}

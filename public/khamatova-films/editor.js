/* the wedding day on a strip: scrub it, drag its ends, add cameras; price and dates come from site.js */
{
const $=K.$,$$=K.$$,t=K.t,s=F.s,A=11,B=24,pc=h=>(h-A)/(B-A)*100;
const ed=$('#ed');
if(ed){
const mon=$('.mon',ed),sub=$('.sub',mon),v1=$('.v1 .clips',ed),sel=$('.sel',ed),head=$('.head',ed),tl=$('.tl',ed),play=$('.play',ed);
let at=null,timer=0,clips=[],extra=[],touched=false;
const txt={
 ready:['მზადება: კაბა, მაკიაჟი, ყველა სახლშია','Getting ready: the dress, the make-up, everyone at home'],
 neck:['ბოლო წყნარი წუთები, სანამ დღე დაიწყება','The last quiet minutes before the day begins'],
 hands:['იმ დღეს პირველად ხედავთ ერთმანეთს','You see each other for the first time that day'],
 arch:['ცერემონია, თქვენი ხმა ახლოდან ჩაწერილი','The ceremony, with your voices recorded close up'],
 church:['ცერემონია, თქვენი ხმა ახლოდან ჩაწერილი','The ceremony, with your voices recorded close up'],
 guests:['ოჯახი და მეგობრები, პირველი სადღეგრძელოები','Family and friends, the first toasts'],
 table:['სუფრა ზღვასთან, სანამ სტუმრები სხდებიან','The table by the sea, just before the guests sit down'],
 sea:['გასეირნება ზღვასთან, როცა მზე ჩადის','A walk by the sea while the sun goes down'],
 tbwalk:['გასეირნება ძველ თბილისში, როცა მზე ჩადის','A walk through old Tbilisi while the sun goes down'],
 dance:['პირველი ცეკვა','The first dance'],
 night:['ბოლო სიმღერები ნათურების შუქზე','The last songs under the lights'],
 rings:['მეორე კამერა: ხელები და ბეჭდები','Second camera: hands and rings'],
 bulbs:['მეორე კამერა: მთელი დარბაზი, სანამ ცეკვავთ','Second camera: the whole room while you dance'],
 drone:['დრონი: ბათუმის ბულვარი ზემოდან','Drone: the Batumi boulevard from above'],
 tbdrone:['დრონი: თბილისი ზემოდან','Drone: Tbilisi from above']};
const build=()=>{const tb=s.city==='tb',sun=F.sunset(s.date,s.city),w0=Math.round((sun-5/6)*12)/12,w1=w0+1;
  let base=[['ready',11,12.25],['neck',12.25,13.5],['hands',13.5,15],[tb?'church':'arch',15,16],['guests',16,18],['table',18,21.25],['dance',21.25,22.5],['night',22.5,24]],out=[];
  if(tb)base=base.filter(c=>c[0]!=='table').map(c=>c[0]==='guests'?['guests',16,21.25]:c);
  for(const[c,a,b]of base){if(b<=w0||a>=w1){out.push([c,a,b]);continue}if(a<w0)out.push([c,a,w0]);if(b>w1)out.push([c,w1,b])}
  out.push([tb?'tbwalk':'sea',w0,w1]);clips=out.sort((x,y)=>x[1]-y[1]);
  const dr=K.clamp(w0+.25,s.from+.5,s.to-1);extra=[['cam2','rings',14,16],['cam2','bulbs',18,22.5],['drone',tb?'tbdrone':'drone',dr,dr+.6]];
  v1.innerHTML=clips.map(([c,a,b])=>`<i style="left:${pc(a)}%;width:${(b-a)/(B-A)*100}%;background-image:url(img/${c}.webp)"></i>`).join('');
  $('.sun',ed).textContent=t(`${F.short(s.date)}: მზე ${F.clock(sun)}-ზე ჩადის, ამიტომ გასეირნება ${F.clock(w0)}-ზე იწყება.`,`On ${F.short(s.date)} the sun sets at ${F.clock(sun)}, so the walk starts at ${F.clock(w0)}.`)};
const lanes=()=>{['cam2','drone'].forEach(k=>{const l=$(`.lane[data-k=${k}]`,ed);l.classList.toggle('on',s[k]);$('button',l).setAttribute('aria-pressed',s[k]);
  $('.clips',l).innerHTML=extra.filter(e=>e[0]===k).map(([,c,a,b])=>{const x=Math.max(a,s.from),y=Math.min(b,s.to);return y>x?`<i style="left:${pc(x)}%;width:${(y-x)/(B-A)*100}%;background-image:url(img/${c}.webp)"></i>`:''}).join('')});
  const inn=clips.filter(c=>c[2]>s.from&&c[1]<s.to).map(c=>c[0]).concat(s.cam2?extra.filter(e=>e[0]==='cam2'&&e[3]>s.from&&e[2]<s.to).map(e=>e[1]):[],s.drone?[extra[2][1]]:[]);
  const n={5:3,20:10,40:20}[s.len];$('.film .clips',ed).innerHTML=`<div style="width:${s.len/40*100}%">${Array.from({length:n},(_,i)=>`<i style="background-image:url(img/${inn[i*(n<inn.length?Math.floor(inn.length/n):1)%inn.length]}.webp)"></i>`).join('')}</div>`};
const show=()=>{const h=K.clamp(at,A,B-.001),c=clips.find(x=>h>=x[1]&&h<x[2])||clips[clips.length-1],inside=h>=s.from&&h<=s.to;let k=c[0];
  if(inside){const x=extra.find(e=>s[e[0]]&&e[0]==='drone'&&h>=e[2]&&h<e[3])||extra.find(e=>s[e[0]]&&h>=e[2]&&h<e[3]&&(h*2|0)%2===1);if(x)k=x[1]}
  $$('img',mon).forEach(i=>i.classList.toggle('a',i.dataset.k===k));mon.classList.toggle('off',!inside);
  sub.textContent=inside?t(...txt[k]):t('ეს დრო არჩეულ საათებში არ შედის','Not filmed: outside the hours you chose');
  $('.clk',mon).textContent=F.clock(Math.round(h*12)/12);head.style.left=pc(h)+'%';head.setAttribute('aria-valuenow',h.toFixed(2));head.setAttribute('aria-valuetext',F.clock(Math.round(h*12)/12)+', '+sub.textContent)};
const draw=()=>{sel.style.left=pc(s.from)+'%';sel.style.right=100-pc(s.to)+'%';ed.style.setProperty('--a',pc(s.from)+'%');ed.style.setProperty('--b',100-pc(s.to)+'%');
  [['.ha','from'],['.hb','to']].forEach(([q,k])=>{const e=$(q,ed);e.setAttribute('aria-valuenow',s[k]);e.setAttribute('aria-valuetext',F.clock(s[k]))});
  $$('[name=len]',ed).forEach(i=>i.checked=+i.value===s.len);
  $('.got',ed).innerHTML=[{5:t('5-წუთიანი ფილმი: დღის საუკეთესო წუთები','A film of 5 minutes: the best of the day'),20:t('20-წუთიანი ფილმი: ცერემონია და სიტყვები უფრო ვრცლად','A film of 20 minutes with more of the ceremony and speeches'),40:t('40-წუთიანი ფილმი: ცერემონია და სიტყვები სრულად','A film of 40 minutes with the ceremony and speeches in full')}[s.len],t('მოკლე ვერტიკალური ვიდეო ინსტაგრამისთვის','A short upright video for Instagram'),t('ფილმის ჩამოსატვირთი ბმული','A private link to watch and download')].map(x=>`<li>${x}</li>`).join('');
  lanes();show()};
at=s.from+.6;
F.on(()=>{build();if(at<s.from||at>s.to)at=K.clamp(at,s.from,s.to-.05);draw()});

/* the head */
const hour=x=>{const r=tl.getBoundingClientRect();return K.clamp(A+(x-r.left)/r.width*(B-A),A,B)};
const stop=()=>{touched=true;cancelAnimationFrame(timer);timer=0;play.dataset.p='0';play.setAttribute('aria-label',t('გაშვება','Play'))};
const run=()=>{let l=performance.now();if(at>=s.to-.1)at=s.from;play.dataset.p='1';play.setAttribute('aria-label',t('შეჩერება','Pause'));const f=n=>{at+=(n-l)/1000*.62;l=n;if(at>=s.to){at=s.to-.02;show();stop();return}show();timer=requestAnimationFrame(f)};timer=requestAnimationFrame(f)};
play.addEventListener('click',()=>timer?stop():run());K.onLang(()=>play.setAttribute('aria-label',timer?t('შეჩერება','Pause'):t('გაშვება','Play')));
let mode=null;
tl.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button[data-t]'))return;stop();const h=e.target.closest('.ha,.hb');mode=h?(h.classList.contains('ha')?'from':'to'):'head';tl.setPointerCapture(e.pointerId);if(mode==='head'){at=hour(e.clientX);show()}else h.focus({preventScroll:true})});
tl.addEventListener('pointermove',e=>{if(!mode)return;const h=hour(e.clientX);if(mode==='head'){at=h;show();return}
  const r=Math.round(h*2)/2,v=mode==='from'?K.clamp(r,A,s.to-4):K.clamp(r,s.from+4,B);if(v!==s[mode]){at=mode==='from'?v+.02:v-.02;F.set({[mode]:v})}});
const end=()=>mode=null;tl.addEventListener('pointerup',end);tl.addEventListener('pointercancel',end);
const key=(e,fn)=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();stop();fn(d)}};
$('.ha',ed).addEventListener('keydown',e=>key(e,d=>{F.set({from:K.clamp(s.from+d/2,A,s.to-4)});at=s.from+.02;show()}));
$('.hb',ed).addEventListener('keydown',e=>key(e,d=>{F.set({to:K.clamp(s.to+d/2,s.from+4,B)});at=s.to-.02;show()}));
head.addEventListener('keydown',e=>key(e,d=>{at=K.clamp(at+d/4,A,B);show()}));
$$('[data-t]',ed).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.t,on=!s[k];stop();F.set({[k]:on});if(on){const x=extra.find(e=>e[0]===k&&e[3]>s.from&&e[2]<s.to);if(x){at=Math.max(x[2],s.from)+(k==='cam2'?.6:.1);show()}}}));
$$('[name=len]',ed).forEach(i=>i.addEventListener('change',()=>F.set({len:+i.value})));
/* it plays once by itself */
if(!K.reduced)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!touched){o.disconnect();run()}},{threshold:.6}).observe(mon);
}
}

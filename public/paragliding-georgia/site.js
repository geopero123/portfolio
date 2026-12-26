{
const $=K.$,$$=K.$$,R=K.reduced,TEL='Paragliding Georgia, +995 544 44 72 44',SUB=!!$('script[src^="../"]');
/* phone menu */
{const m=$('#menu'),b=$('#mb');b.onclick=()=>m.showModal();$('[data-close]',m).onclick=()=>m.close();$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()));m.addEventListener('close',()=>b.focus())}
/* flights: heights, minutes and seasons from georgia.travel; prices and exact months are samples */
const FL={kudebi:{n:['კუდები','Kudebi'],p:350,m:[0,1,2,3,4,5,6,7,8,9,10,11]},bidara:{n:['ბიდარა','Bidara'],p:380,m:[5,6,7,8]},gorge:{n:['არაგვის ხეობა','Aragvi gorge'],p:450,m:[5,6,7,8,9]}},KEYS=Object.keys(FL),VID=50;
const KM=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],KIN=['იანვარში','თებერვალში','მარტში','აპრილში','მაისში','ივნისში','ივლისში','აგვისტოში','სექტემბერში','ოქტომბერში','ნოემბერში','დეკემბერში'],EM=['January','February','March','April','May','June','July','August','September','October','November','December'];
const nm=k=>K.t(...FL[k].n),fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,K.lang==='ka'?'\u00a0':','),lari=n=>fmt(Math.round(n))+'\u00a0₾';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,from=v=>{const[y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)},add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const now=L.now(),T0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),MAX=add(T0,365);
const short=d=>K.t(`${d.getDate()} ${KM[d.getMonth()]}`,`${d.getDate()} ${EM[d.getMonth()]}`),ppl=n=>K.t(n+' ადამიანი',n+(n===1?' person':' people'))+(n===8?K.t(' ან მეტი',' or more'):'');
const ask=(k,d)=>k==='kudebi'&&[3,4,9,10].includes(d.getMonth());
const flies=(k,d)=>FL[k].m.includes(d.getMonth()),next=(k,d)=>{while(!flies(k,d))d=new Date(d.getFullYear(),d.getMonth()+1,1);return d>MAX?next(k,T0):d};
/* what the visitor has chosen, kept from page to page */
const S={d:add(T0,1),n:2,f:'kudebi'};let why='';
{const P=new URLSearchParams(location.search);let o={};try{o=JSON.parse(sessionStorage.getItem('pg')||'{}')}catch(e){}
 const g=k=>P.get(k)||o[k];const d=g('d');if(/^\d{4}-\d\d-\d\d$/.test(d||'')){const x=from(d);if(x>=T0&&x<=MAX)S.d=x}const n=+g('n');if(n>=1&&n<=8)S.n=Math.round(n);if(FL[g('f')])S.f=g('f')}
const setF=k=>{S.f=k;why='';if(!flies(k,S.d)){S.d=next(k,S.d);why='day'}},setD=d=>{S.d=d;why='';if($('#fl')&&!flies(S.f,d)){why=S.f;S.f='kudebi'}};
if($('#fl'))setF(S.f);
const subs=[],draw=()=>{subs.forEach(f=>f());try{sessionStorage.setItem('pg',JSON.stringify({d:iso(S.d),n:S.n,f:S.f}))}catch(e){}};
const root=SUB?'../':'',qs=k=>'?'+new URLSearchParams({d:iso(S.d),n:S.n,...(k?{f:k}:{})});
subs.push(()=>{
 $$('[data-d]').forEach(e=>e.textContent=L.date(S.d));$$('[data-nn]').forEach(e=>e.textContent=ppl(S.n));
 $$('[data-n]').forEach(b=>b.disabled=S.n+ +b.dataset.n<1||S.n+ +b.dataset.n>8);
 $$('[data-go]').forEach(a=>a.href=root+'flights/'+qs()+'#'+(a.dataset.go||'list'));$$('[data-book]').forEach(a=>a.href=root+'contact/'+qs(a.dataset.book)+'#f');
 const on=KEYS.filter(k=>flies(k,S.d)),q=$('[data-ql]');
 if(q)q.innerHTML=on.length>1?K.t(`${short(S.d)}: ${on.length===3?'სამივე ფრენა შესაძლებელია':'კუდები და არაგვის ხეობა'}.<br>${ppl(S.n)}: <b>${lari(350*S.n)}-დან</b>`,`${on.length===3?'All three flights':'Kudebi and Aragvi gorge'} on ${short(S.d)}.<br>${ppl(S.n)}: <b>from ${lari(350*S.n)}</b>`):K.t(`${KIN[S.d.getMonth()]} კუდებიდან ვფრინავთ${ask('kudebi',S.d)?', შეთანხმებით':''}.<br>${ppl(S.n)}: <b>${lari(350*S.n)}</b>`,`In ${EM[S.d.getMonth()]} we fly from Kudebi${ask('kudebi',S.d)?' on request':''}.<br>${ppl(S.n)}: <b>${lari(350*S.n)}</b>`);
 $$('[data-av]').forEach(e=>{const k=e.dataset.av,y=flies(k,S.d);e.classList.toggle('y',y&&!ask(k,S.d));e.textContent=ask(k,S.d)?K.t(`${short(S.d)}: შეთანხმებით`,`On request on ${short(S.d)}`):y?K.t(`${short(S.d)}: ვფრინავთ`,`Flying on ${short(S.d)}`):K.t(`შემდეგი ფრენები: ${short(next(k,S.d))}`,`Next flights from ${short(next(k,S.d))}`)});
 $$('[data-tot]').forEach(e=>L.num(e,FL[e.dataset.tot].p*S.n,lari));$$('[data-totn]').forEach(e=>e.textContent=S.n===1?K.t('ერთ ადამიანზე','for one person'):K.t(ppl(S.n)+', თითო '+lari(FL[e.dataset.totn].p),ppl(S.n)+', '+lari(FL[e.dataset.totn].p)+' each'));
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){S.n=K.clamp(S.n+ +b.dataset.n,1,8);draw()}
 if(e.target.closest('[data-wa]'))K.message({to:TEL,text:K.t('გამარჯობა! გუდაურში პარაპლანით ფრენა მინდა. ','Hello! I would like to fly with you in Gudauri. ')+L.date(S.d)+', '+ppl(S.n)+'.'})});
/* calendar */
{let D=null,vw,op;const paint=()=>{const y=vw.getFullYear(),m=vw.getMonth(),lead=(vw.getDay()+6)%7,len=new Date(y,m+1,0).getDate(),on=KEYS.filter(k=>FL[k].m.includes(m));
  $('.ch b',D).textContent=K.t(KM[m],EM[m])+' '+y;const[p,n]=$$('.ch button',D);p.disabled=vw<=T0;n.disabled=new Date(y,m+1,1)>MAX;p.setAttribute('aria-label',K.t('წინა თვე','Previous month'));n.setAttribute('aria-label',K.t('შემდეგი თვე','Next month'));
  $('.cw',D).innerHTML=K.t('ორ სა ოთ ხუ პა შა კვ','Mo Tu We Th Fr Sa Su').split(' ').map(x=>`<span>${x}</span>`).join('');
  $('.cd',D).innerHTML='<i></i>'.repeat(lead)+Array.from({length:len},(_,i)=>{const d=new Date(y,m,i+1);return`<button type="button" data-v="${iso(d)}" aria-label="${L.date(d)}" aria-pressed="${+d===+S.d}"${d<T0||d>MAX?' disabled':''}>${i+1}</button>`}).join('');
  $('.cf',D).textContent=K.t('ამ თვეში ვფრინავთ: ','Flying this month: ')+on.map(nm).join(', ')};
 const open=b=>{op=b;if(!D){D=document.createElement('dialog');D.className='cal';D.innerHTML='<div><div class="ch"><button type="button"></button><b aria-live="polite"></b><button type="button"></button></div><div class="cw"></div><div class="cd"></div><p class="cf"></p></div>';document.body.append(D);
   const[p,n]=$$('.ch button',D),go=k=>{vw=new Date(vw.getFullYear(),vw.getMonth()+k,1);paint()};p.onclick=()=>go(-1);n.onclick=()=>go(1);
   D.addEventListener('click',e=>{if(e.target===D)return D.close();const v=e.target.closest('[data-v]');if(v){setD(from(v.dataset.v));draw();D.close()}});D.addEventListener('close',()=>op.focus({preventScroll:true}))}
  D.setAttribute('aria-label',K.t('აირჩიეთ დღე','Choose a day'));vw=new Date(S.d.getFullYear(),S.d.getMonth(),1);paint();D.showModal();($('[aria-pressed=true]',D)||$('.cd button:not(:disabled)',D)).focus()};
 $$('[data-cal]').forEach(b=>b.addEventListener('click',()=>open(b)))}
/* booking form, the same on the home page and on the contact page */
{const f=$('#f');if(f){const sel=$('#fl'),v=i=>($('#'+i)?.value||'').trim(),vid=()=>!!$('#vid')?.checked,sum=()=>(FL[S.f].p+(vid()?VID:0))*S.n;
 subs.push(()=>{sel.innerHTML=KEYS.map(k=>`<option value="${k}">${nm(k)}, ${lari(FL[k].p)}</option>`).join('');sel.value=S.f;
  L.num($('[data-sum]',f),sum(),lari);$('[data-sumt]',f).textContent=ppl(S.n)+K.t(', იხდით ფრენის შემდეგ',', you pay after the flight');
  const h=$('[data-hint]',f),mo=S.d.getMonth();let t='';
  if(why==='day')t=K.t(`${nm(S.f)} სეზონურია, ამიტომ უახლოესი დღე ავირჩიეთ: ${short(S.d)}. შეგიძლიათ შეცვალოთ.`,`${nm(S.f)} is a seasonal flight, so we chose the next possible day, ${short(S.d)}. You can change it.`);
  else if(why)t=K.t(`${KIN[mo]} ეს ფრენა არ გვაქვს, ამიტომ კუდები ავირჩიეთ.`,`There are no ${nm(why)} flights in ${EM[mo]}, so we chose Kudebi.`);
  else if(ask(S.f,S.d))t=K.t(`${KIN[mo]} საბაგირო შეიძლება არ მუშაობდეს. თარიღს ჯერ დაგიდასტურებთ.`,`In ${EM[mo]} the cable car may be closed. We will confirm the day with you first.`);
  h.textContent=t;h.hidden=!t});
 sel.addEventListener('change',()=>{setF(sel.value);draw()});$('#vid')?.addEventListener('change',draw);
 f.addEventListener('submit',e=>{e.preventDefault();const er=$('.err',f),bad=['nm','tel'].filter(i=>!v(i));['nm','tel'].forEach(i=>$('#'+i).setAttribute('aria-invalid',bad.includes(i)));
  if(bad.length){er.textContent=K.t('ჩაწერეთ სახელი და ტელეფონი.','Please add your name and phone number.');er.hidden=false;$('#'+bad[0]).focus();return}er.hidden=true;
  const l=(a,b,x)=>x?K.t(a,b)+': '+x:'';
  K.message({to:TEL,text:[K.t('გამარჯობა! პარაპლანით ფრენის დაჯავშნა მინდა.','Hello! I would like to book a tandem flight.'),l('ფრენა','Flight',nm(S.f)),l('დღე','Day',L.date(S.d)),l('რამდენი ადამიანი','People',S.n===8?'8+':S.n),vid()?K.t('Insta360-ის ვიდეო ყველასთვის','Insta360 video for everyone'):'',l('ჯამი','Total',lari(sum())),l('სასტუმრო','Hotel',v('hotel')),l('სახელი','Name',v('nm')),l('ტელეფონი','Phone',v('tel')),v('msg')].filter(Boolean).join('\n')})})}}
/* the flight by the minute */
{const box=$('.air');if(box){const ph=$('.ph',box),w=$('.wing',box),r=$('#air-r'),P0=$('.p0',box),P1=$('.p1',box),MX=22,phone=matchMedia('(max-width:760px)');
 /* points of the pilot in parts of the photo: over the cliff, out into the gorge, down to the river */
 const A=[[.79,.445],[.70,.42],[.57,.415],[.44,.45],[.39,.53],[.48,.575],[.555,.61],[.53,.665]],B=[[.86,.47],[.70,.38],[.50,.38],[.34,.45],[.30,.55],[.44,.60],[.52,.66],[.47,.72]];
 const H=[[0,2245],[2,2235],[6,2140],[11,1930],[16,1710],[20,1540],[22,1500]],ST=[[0,'ასაფრენი მეგობრობის არკასთანაა. რამდენიმე ნაბიჯი და უკვე ჰაერში ხართ.','Take-off is near the Friendship Monument. A few steps and you are in the air.'],[2.5,'სავარძელში ჯდებით. მართვა პილოტის საქმეა, თქვენ ხედით ტკბებით.','You sit back in the harness. The pilot steers, you look around.'],[10,'ხეობის შუაგულში ხართ. ვიდეოსთვის საუკეთესო დროა.','You are in the middle of the gorge. This is the best time for the video.'],[17,'სიმაღლე იკლებს და უკვე მდინარე მოჩანს.','You come lower and the river is right ahead.'],[21.6,'თეთრი არაგვის ნაპირზე დაეშვით. სასტუმროში მანქანით დაგაბრუნებთ.','You have landed by the White Aragvi. We drive you back to your hotel.']];
 let len=1,cur=0,raf=0,done=false;
 const size=()=>{const W=ph.clientWidth,h=ph.clientHeight,im=$('picture img',ph),iw=phone.matches?1000:2000,ih=phone.matches?1071:1260,k=Math.max(W/iw,h/ih),[ox,oy]=getComputedStyle(im).objectPosition.split(' ').map(parseFloat),p=(phone.matches?B:A).map(([x,y])=>[(W-iw*k)*ox/100+x*iw*k,(h-ih*k)*oy/100+y*ih*k]);
  let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c}`}
  P0.setAttribute('d',d);P1.setAttribute('d',d);len=P1.getTotalLength();P1.style.strokeDasharray=len+' '+len;show(cur)};
 const show=m=>{cur=m;const t=m/MX,q=P1.getPointAtLength(len*t),z=P1.getPointAtLength(Math.min(len,len*t+6)),y=P1.getPointAtLength(Math.max(0,len*t-6)),s=1-.7*Math.pow(t,.8),dx=z.x-y.x,W=w.offsetWidth,h=w.offsetHeight||W*1.155;
  w.style.transform=`translate(${(q.x-W*.73).toFixed(1)}px,${(q.y-h*.91).toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${(-dx*.55).toFixed(2)}deg)`;P1.style.strokeDashoffset=len*(1-t);
  let a=1500;for(let i=1;i<H.length;i++)if(m<=H[i][0]){const u=H[i-1],v=H[i];a=u[1]+(v[1]-u[1])*(m-u[0])/(v[0]-u[0]);break}
  $('[data-alt-m]',box).textContent=fmt(Math.round(a/5)*5)+K.t(' მ',' m');$('[data-min]',box).textContent=Math.round(m)+K.t(' წთ',' min');
  const st=[...ST].reverse().find(x=>m>=x[0]),e=$('[data-st]',box),tx=K.t(st[1],st[2]);if(e.textContent!==tx)e.textContent=tx;
  r.value=m;r.style.setProperty('--p',t*100+'%');r.setAttribute('aria-valuetext',$('[data-min]',box).textContent+', '+$('[data-alt-m]',box).textContent)};
 const stop=()=>{done=true;cancelAnimationFrame(raf)};
 r.addEventListener('input',()=>{stop();show(+r.value)});r.addEventListener('pointerdown',stop);
 addEventListener('resize',size);subs.push(()=>show(cur));size();$('.wing',box).addEventListener('load',size);addEventListener('load',size);
 if(R){show(8)}else new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting||done)return;o.disconnect();let t0=0;const f=n=>{if(done)return;t0=t0||n;const t=Math.min(1,(n-t0)/9000);show(MX*(t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2));if(t<1)raf=requestAnimationFrame(f)};setTimeout(()=>raf=requestAnimationFrame(f),500)},{threshold:.55}).observe(ph);
}}
K.onLang(draw);

}

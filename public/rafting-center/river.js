/* The river, bend by bend. RIVER (river-data.js): the course of the Mtkvari from OpenStreetMap, one point every 0.1 km, as a fraction of the model picture.
   km are counted along the river from Dviri castle; the runs use 3.0 to 16.0 (spring) and 8.0 to 16.0 (family). */
const River=(()=>{
const{$,$$,t,s}=S,A=3,Z=16,FROM={fam:8,spr:3};
/* what the visitor reads on the way: [from, to, kind, title, text]. Kind and place of the rapids are samples; places and distances are from the map. */
const PART=[
[3,3.8,'calm','დვირი, დასაწყისი','Dviri, where you get in','ნავში ხიდის ქვემოთ სხდებით. აქ წყალი მშვიდია და ყველა ასწრებს, ინსტრუქტორის მითითებები ერთხელ მაინც სცადოს.','You get in below the road bridge. The water is flat here, so everybody can practise the guide\'s commands once.'],
[3.8,7.6,'fast','მოსახვევები დვირის ქვემოთ','The bends below Dviri','მდინარე მდელოებს შორის ერთმანეთის მიყოლებით უხვევს. გაზაფხულზე ყველაზე დიდი ტალღა აქ ხვდებათ.','One bend after another between open meadows. In spring the largest waves are here.'],
[7.6,8.6,'calm','ჩითახევი, საცალფეხო ხიდი','Chitakhevi, the footbridge','დაკიდული ხიდის ქვეშ გაივლით. საოჯახო მარშრუტი აქედან იწყება.','You pass under the hanging footbridge. The family run starts here.'],
[8.6,9.7,'fast','ხეობა ვიწროვდება','The valley closes in','საავტომობილო ხიდის შემდეგ ტყე ორივე მხრიდან წყლამდე ჩამოდის. პირველი ტალღები.','Below the road bridge the forest comes down to the water on both sides. The first waves.'],
[9.7,10.4,'stop','გაჩერება ძველ ხიდთან','Stop at the old bridge','ნაპირზე ჭობისხევის შუა საუკუნეების ხიდის ნანგრევებია. აქ ვისვენებთ და სურათებს ვიღებთ.','On the bank stand the ruins of the medieval Chobiskhevi bridge. We land, rest and take photos.'],
[10.4,13.2,'mix','ტყის გრძელი მონაკვეთი','The long forest stretch','თითქმის სამი კილომეტრი სწორად, ნაძვნარში და კიდევ ერთი დაკიდული ხიდის ქვეშ. ტალღა და მშვიდი წყალი ერთმანეთს ენაცვლება.','Almost three kilometres nearly straight through the forest, under another hanging bridge. Waves and flat water take turns.'],
[13.2,15.5,'fast','ლიკანის დიდი მოსახვევი','The big bend at Likani','მდინარე ჩრდილოეთით უხვევს, ლიკანს უვლის და უკან ბრუნდება. ბოლო ჩქარი მონაკვეთი.','The river swings north, rounds Likani and comes back. The last fast water of the day.'],
[15.5,16.01,'end','დასასრული პეტრეს ციხესთან','The end, near Petre Fortress','ნავიდან დაკიდულ ხიდამდე გადმოვდივართ. ფერდობზე პეტრეს ციხის ნანგრევები ჩანს.','We land just before a hanging bridge. The ruins of Petre Fortress stand on the slope ahead.']];
const FAST=[[4,4.9],[5.6,6.6],[8.7,9.3],[10.9,11.5],[12.5,13],[13.9,14.6]];
const FOAM=[];{let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;for(const[a,b]of FAST)for(let i=0;i<(b-a)*95;i++)FOAM.push({a:a-.06,b:b+.06,p:rnd(),v:(.10+.07*rnd())*.8/(b-a+.12),o:(rnd()-.5)*.74,r:.05+.09*rnd()*rnd()+.02,q:1+3*rnd(),al:.65+.35*rnd()})}
const KIND={calm:['მშვიდი წყალი','Calm water'],fast:['ჩქარი წყალი','Fast water'],mix:['ჩქარი და მშვიდი','Fast and calm in turn'],stop:['გაჩერება, დაახლოებით 10 წუთი','Stop, about 10 minutes'],end:['ნაპირზე','On the bank']};
let box,cams,cv,cx,raft,range,k=8,goal=8,CW=0,CH=0,W=0,H=0,ox=0,oy=0,pts=[],fast=0,auto=null,cur=-1;
const which=()=>s.run==='spr'?'spr':'fam',a0=()=>FROM[which()];
const at=v=>{const i=K.clamp((v-RIVER.k0)/RIVER.st,0,RIVER.x.length-1.001),j=i|0,f=i-j;return[K.lerp(RIVER.x[j],RIVER.x[j+1],f)*CW,K.lerp(RIVER.y[j],RIVER.y[j+1],f)*CH]};
const size=()=>{W=box.clientWidth;H=box.clientHeight;CW=Math.max(H*1.5*RIVER.asp,W*1.32);CH=CW/RIVER.asp;cams.forEach(c=>{c.style.width=CW+'px';c.style.height=CH+'px'});const d=Math.min(devicePixelRatio||1,1.5);cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
 const w=CW*70/10400;pts=[-.3,0,.3].map(o=>{const r=[];for(let i=0;i<RIVER.x.length;i++){const x=RIVER.x[i]*CW,y=RIVER.y[i]*CH,q=Math.min(i+1,RIVER.x.length-1),p=Math.max(i-1,0),dx=RIVER.x[q]*CW-RIVER.x[p]*CW,dy=RIVER.y[q]*CH-RIVER.y[p]*CH,l=Math.hypot(dx,dy)||1;r.push([x-dy/l*w*o,y+dx/l*w*o])}return r});place()};
/* camera: the raft stays a little left of the middle, the way ahead is visible */
const place=()=>{const[x,y]=at(k),wide=W>900;ox=K.clamp(W*(wide?.52:.42)-x,W-CW,0);oy=K.clamp(H*(wide?K.map(k,10.8,12.8,.46,.27):.5)-y,H-CH,0);cams.forEach(c=>c.style.transform=`translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0)`);const[x1,y1]=at(k-.05),[x2,y2]=at(k+.12);
 raft.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${(Math.atan2(y2-y1,x2-x1)*57.2958).toFixed(1)}deg)`};
const line=(p,i0,i1)=>{cx.beginPath();for(let i=i0;i<=i1;i++){const x=p[i][0]+ox,y=p[i][1]+oy;i===i0?cx.moveTo(x,y):cx.lineTo(x,y)}cx.stroke()};
const idx=v=>K.clamp(Math.round((v-RIVER.k0)/RIVER.st),0,RIVER.x.length-1);
const water=T=>{cx.clearRect(0,0,W,H);const w=CW*70/10400,sc=CW/2480;cx.lineCap='round';cx.lineJoin='round';
 [[.22,9,34,26],[.30,16,58,34],[.2,7,29,22]].forEach(([a,d,g,v],n)=>{cx.strokeStyle=`rgba(232,250,245,${a+.12})`;cx.lineWidth=w*.10;cx.setLineDash([d*sc,g*sc]);cx.lineDashOffset=-T*v*sc-n*17;line(pts[n],0,pts[n].length-1)});
 cx.setLineDash([]);cx.fillStyle='#fff';
 /* fast water: small caps of foam that rise, run downstream and dissolve */
 for(const f of FOAM){const u=(f.p+T*f.v)%1,s0=f.a+(f.b-f.a)*u,life=Math.min(1,u*9,(1-u)*9)*(.55+.45*Math.sin(T*f.q+f.p*40)),[x,y]=at(s0),[x2,y2]=at(s0+.05),X=x+ox,Y=y+oy;if(X<-20||X>W+20)continue;const an=Math.atan2(y2-y,x2-x),l=f.o*w;cx.globalAlpha=Math.max(0,life)*f.al;cx.beginPath();cx.ellipse(X-Math.sin(an)*l,Y+Math.cos(an)*l,f.r*w*1.7,f.r*w*.72,an,0,6.3);cx.fill()}cx.globalAlpha=1};
const card=()=>{const i=PART.findIndex(p=>k>=p[0]&&k<p[1]),p=PART[i<0?PART.length-1:i],r=S.RUNS[which()],km=k-a0(),st=which()==='fam'&&i===2;
 $('[data-rk]').textContent=t(`${km.toFixed(1)} კმ, ${Math.round(km/(Z-a0())*r.min)} წთ`,`${km.toFixed(1)} km, ${Math.round(km/(Z-a0())*r.min)} min`);
 const key=i+K.lang+which();if(key===cur)return;cur=key;$('[data-rt]').textContent=st?t('ჩითახევი, დასაწყისი','Chitakhevi, where you get in'):t(p[3],p[4]);$('[data-rx]').textContent=st?t('ნავში დაკიდულ ხიდთან სხდებით. წყალი მშვიდია და ყველა ასწრებს, ინსტრუქტორის მითითებები ერთხელ მაინც სცადოს.','You get in by the hanging footbridge. The water is calm, so everybody can practise the guide\'s commands once.'):t(p[5],p[6]);const e=$('[data-rc]');e.textContent=t(...KIND[p[2]]);e.dataset.k=p[2]};
const draw=()=>{place();card();const e=goal>Z-.3,nb=$('[data-next]');if(nb.classList.contains('go')!==e||nb._l!==K.lang){nb._l=K.lang;nb.classList.toggle('go',e);$('span',nb).textContent=e?t('დღის დაჯავშნა','Book a day'):t('შემდეგი მოსახვევი','Next bend')}range.value=k.toFixed(2);range.style.setProperty('--p',((k-A)/(Z-A)*100).toFixed(2)+'%');range.setAttribute('aria-valuetext',$('[data-rt]').textContent+', '+$('[data-rk]').textContent)};
let used=false;const to=v=>{used=true;auto=null;goal=K.clamp(v,a0(),Z);if(K.reduced){k=goal;draw()}};
const stops=()=>[a0(),...PART.filter(p=>p[0]>a0()+.7&&p[2]!=='end').map(p=>(p[0]+p[1])/2),Z];
const go=d=>{auto=null;const l=stops(),n=d>0?l.find(v=>v>goal+.05):[...l].reverse().find(v=>v<goal-.05);if(n!==undefined)to(n)};
const reset=()=>{if(s.run!=='fam'&&s.run!=='spr'){return}const a=a0();$('.course').style.setProperty('--a',((a-A)/(Z-A)*100)+'%');if(goal<a||reset.r!==s.run){reset.r=s.run;to(a);if(k<a)k=a;cur=-1;draw()}};
const labels=()=>{const M=RIVER.marks,l=[['dviri','დვირი','Dviri',0],['chitakhevi','ჩითახევი','Chitakhevi',0],['chobiskhevi','ჭობისხევი','Chobiskhevi',0],['likani','ლიკანი','Likani',0],['petre','პეტრეს ციხე','Petre Fortress',1],['medbridge','ძველი ხიდი','Old bridge',1]];$('.lbs').innerHTML=l.map(([n,ka,en,c])=>`<span class="${c?'pt':''}${n==='petre'?' r':''}" style="left:${Math.max(M[n][0],.035)*100}%;top:${M[n][1]*100}%">${t(ka,en)}</span>`).join('')};
const start=()=>{box=$('#gorge');if(!box)return;cams=$$('.cam',box);cv=$('canvas',box);cx=cv.getContext('2d');raft=$('.boat',box);range=$('#rr');
 $('.fast').innerHTML=FAST.map(([a,b])=>`<i style="left:${(a-A)/(Z-A)*100}%;width:${(b-a)/(Z-A)*100}%"></i>`).join('');
 k=goal=a0();reset.r=which();S.on(()=>{reset();if(raft){raft.innerHTML=UI.raft(UI.crew().slice(0,6),{label:false})}});size();draw();new ResizeObserver(()=>{size();draw()}).observe(box);K.onLang(()=>{cur=-1;labels();draw()});
 range.addEventListener('input',()=>{auto=null;to(+range.value);if(+range.value<a0())range.value=a0()});
 range.addEventListener('keydown',e=>{const d={ArrowRight:.25,ArrowUp:.25,ArrowLeft:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[e.key];if(d){e.preventDefault();auto=null;to(goal+d)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();to(e.key==='End'?Z:a0())}});
 $('[data-next]').addEventListener('click',()=>{if(goal>Z-.3){S.setRun(which());$('#book').scrollIntoView();return}go(1)});$('[data-prev]').addEventListener('click',()=>go(-1));
 let g0=0;K.drag(box,{start:()=>{auto=null;g0=goal;box.classList.add('dr')},move:({dx})=>to(g0-dx/CW*13.2*1.15),end:()=>box.classList.remove('dr')});
 /* the raft sets off by itself once, until the first stop */
 if(!K.reduced)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!used)auto=a0()+1.7},700)}},{threshold:.55}).observe(box);
 K.loop(box,(T,dt)=>{if(auto){goal=Math.min(auto,goal+dt*.42);if(goal>=auto)auto=null}const d=goal-k;if(Math.abs(d)>.002){k+=d*Math.min(1,dt*4.2);draw()}water(T)})};
return{start}})();

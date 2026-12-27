/* choose a walk: the carved mountains, the sun of the hour, the season, and the nights in the house that go with it */
(()=>{const sec=$('.walks');if(!sec)return;
const st=$('.stage',sec),cv=$('canvas',st),still=$('img',st),small=matchMedia('(max-width:760px)'),P=MAP.places,base=sec.dataset.base||'';
const SNOW=[.8,.8,1.25,1.85,2.35,2.8,3.1,3.25,3.1,2.65,1.95,1.1];
const VIEW={chalaadi:{x:8.9,z:9.8,h:1.9,dist:54,tilt:33,turn:-13},zuruldi:{x:12,z:13.2,h:2,dist:50,tilt:27,turn:-10},koruldi:{x:8.3,z:10.2,h:1.9,dist:53,tilt:31,turn:-12},ushguli:{x:22.6,z:16.4,h:1.6,dist:110,tilt:36,turn:-17}};
const PHONE={chalaadi:{dist:33,x:9.8},zuruldi:{dist:36},koruldi:{dist:36,x:8.7},ushguli:{dist:114,x:21.6,z:15.6}};
const PATH={chalaadi:[['chalaadi'],['chalaadi0']],zuruldi:[['zuruldi'],['zuruldi0','lift']],koruldi:[['koruldi'],[]],ushguli:[['ush1','ush2','ush3','ush4'],[]]};
const firstFri=m=>{let d=new Date(today.getFullYear(),m-1,1);if(day(d,6)<=today)d=new Date(today.getFullYear()+1,m-1,1);while(d.getDay()!==5)d=day(d,1);return d<=today?day(d,7):d};
const open=openIn;
/* what is shown here; it only becomes the stay when the button is pressed */
const C={walk:'koruldi',arr:firstFri(7),n:3,g:S.g,room:S.room,sup:true,leg:0,hr:9};
const take=()=>{C.g=S.g;C.room=S.room;if(S.own){C.arr=S.arr;C.n=S.n;C.sup=S.sup;if(S.walk)C.walk=S.walk;else if(!open(C.walk,S.arr.getMonth()+1))C.walk='zuruldi'}if(C.walk==='ushguli')C.n=Math.max(5,C.n);C.room=set(C.g,C.room)?C.room:'triple'};take();
const mon=()=>C.arr.getMonth(),doy=()=>Math.round((new Date(2027,mon(),15)-new Date(2027,0,0))/864e5),clock=h=>{const m=Math.round(h*60/5)*5;return `${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};
/* labels on the block */
const LB={home:['house',['თქვენი ოთახი','Your room'],''],ushba:['ushba',['უშბა','Ushba'],4710,4.62],tetnuldi:['tetnuldi',['თეთნულდი','Tetnuldi'],4858,4.8],shkhara:['shkhara',['შხარა','Shkhara'],5193,5.16],glacier:['glacier',['მყინვარი','Glacier'],''],lakes:['koruldi',['ტბები','Lakes'],2740],ridge:['zuruldi',['ზურულდი','Zuruldi'],''],lift:['mentashi',['საბაგირო','Top of the lift'],''],zhabeshi:['zhabeshi',['ჟაბეში','Zhabeshi'],''],adishi:['adishi',['ადიში','Adishi'],''],iprari:['iprali',['იფრარი','Iprari'],''],ushguli:['ushguli',['უშგული','Ushguli'],'']};
const SHOW={chalaadi:['home','ushba','glacier'],zuruldi:['home','ushba','lift','ridge'],koruldi:['home','ushba','lakes'],ushguli:['home','ushba','tetnuldi','shkhara','zhabeshi','adishi','iprari','ushguli']};
const lab={};for(const k in LB){const e=document.createElement('div');e.className='lb off'+(k==='home'?' home':'');st.append(e);lab[k]=e}
const head=document.createElement('div');head.className='lb head off';st.append(head);
const words=()=>{for(const k in LB)lab[k].innerHTML=`<span>${T(...LB[k][1])}${LB[k][2]?`<i>${String(LB[k][2]).replace(/\B(?=(\d{3})+$)/g,T(' ',','))} ${T('მ','m')}</i>`:''}</span>`};
/* picture */
let R=null,yarns={},cam={...VIEW[C.walk]},t=0,hr=C.hr,anim=null,dirty=false;
const goal=()=>({...VIEW[C.walk],...(small.matches?PHONE[C.walk]:{}),sx:small.matches?.5:Math.max(.27,(1-460/innerWidth)/2+.0),sy:small.matches?(C.walk==='ushguli'?.56:.62):C.walk==='ushguli'?.57:.59});
const line=()=>{const y=k=>yarns[k]||(yarns[k]=R.yarn(MAP.ways[k].p)),[a,b]=PATH[C.walk];return C.walk==='ushguli'&&C.leg?{line:[y(a[C.leg-1])],rest:a.filter((_,i)=>i!==C.leg-1).map(y)}:{line:a.map(y),rest:b.map(y)}};
const pts=()=>{const a=C.walk==='ushguli'&&C.leg?[PATH.ushguli[0][C.leg-1]]:PATH[C.walk][0];return a.map(k=>MAP.ways[k])};
const draw=()=>{dirty=false;if(!R)return;const l=line();R.set({cam,win:[0,0,MAP.w,MAP.d],sun:sunAt(doy(),hr).v,snow:SNOW[mon()],...l,t});R.draw();const lim=small.matches?st.clientWidth-30:$('.pan',sec).getBoundingClientRect().left-45;
 const place=(e,x,z,h)=>{const[a,b]=R.at(x,z,h);e.style.transform=`translate(${a.toFixed(1)}px,${b.toFixed(1)}px)`;return a>40&&a<lim&&b>30};
 for(const k in LB){const p=P[LB[k][0]],on=SHOW[C.walk].includes(k)&&!(small.matches&&C.walk==='ushguli'&&['tetnuldi','iprari','ushba','shkhara','zhabeshi'].includes(k));lab[k].classList.toggle('off',!place(lab[k],p[0],p[1],(LB[k][3]||p[2]/1000)+.05)||!on)}
 /* the end of the thread carries its height while it is being laid */
 if(t>.02&&t<.985){const w=pts(),tot=w.reduce((a,x)=>a+x.h.length,0);let i=Math.floor(t*(tot-1));for(const x of w){if(i<x.h.length){place(head,x.p[i*2],x.p[i*2+1],x.h[i]/1000+.1);head.innerHTML=`<span>${String(Math.round(x.h[i]/10)*10).replace(/\B(?=(\d{3})+$)/g,T(' ',','))} ${T('მ','m')}</span>`;break}i-=x.h.length}head.classList.remove('off')}else head.classList.add('off')};
const ask=()=>{if(!dirty){dirty=true;requestAnimationFrame(draw)}};
/* fewer pixels while something moves, all of them as soon as it rests */
let rest0=0;const moving=()=>{R.set({fast:true});clearTimeout(rest0);rest0=setTimeout(()=>{if(R){R.set({fast:false});ask()}},180)};
const move=({cams=true,path=true,sun=false}={})=>{if(!R)return;const to=goal();cancelAnimationFrame(anim);if(K.reduced){cam=to;t=1;hr=C.hr;ask();return}const from0={...cam},s=performance.now(),h0=sun?sunAt(doy(),9).up+.35:hr;if(path)t=0;
 const f=n=>{const a=cams?K.clamp((n-s)/1300):1,e=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;for(const k in to)cam[k]=K.lerp(from0[k]??to[k],to[k],e);if(path){const b=K.clamp((n-s-(cams?700:0))/2600);t=b<.5?2*b*b:1-Math.pow(-2*b+2,2)/2}if(sun){const c=K.clamp((n-s)/3000);hr=K.lerp(h0,C.hr,1-Math.pow(1-c,2));slider(hr)}else hr=C.hr;moving();draw();if(n-s<(path?3400:1350)||(sun&&n-s<3100))anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)};
/* share of the path that lies in the sun at this hour, true heights, no trees */
const share=h=>{const v=sunAt(doy(),h).v;if(v[1]<=0)return 0;const L=Math.hypot(v[0],v[2]),dx=v[0]/L,dz=v[2]/L,k=v[1]/L;let on=0,all=0;for(const w of pts())for(let i=0;i<w.h.length;i+=Math.ceil(w.h.length/40)){let ok=1,y=w.h[i]/1000+.03;for(let s=.12;s<11;s+=.06+s*.05){const x=w.p[i*2]+dx*s,z=w.p[i*2+1]+dz*s,r=y+k*s;if(x<0||z<0||x>MAP.w||z>MAP.d||r>5.25)break;if(R.height(x,z)>r+.015){ok=0;break}}on+=ok;all++}return on/all};
const rg=$('input[type=range]',sec),out=$('.sun output',sec),sh=$('[data-share]',sec);
const slider=h=>{const s=sunAt(doy(),12);rg.min=0;rg.max=1000;rg.value=(h-s.up)/(s.down-s.up)*1000;out.textContent=clock(h);rg.setAttribute('aria-valuetext',clock(h))};
const sunText=()=>{const s=sunAt(doy(),12);$('[data-up]',sec).textContent=T('ამოდის ','Sunrise ')+clock(s.up);$('[data-down]',sec).textContent=T('ჩადის ','Sunset ')+clock(s.down);if(!R){sh.textContent='';return}const p=Math.round(share(C.hr)*20)*5;sh.textContent=p>=100?T('მთელი ბილიკი მზეშია','The whole path is in the sun'):p<=0?T('მთელი ბილიკი ჩრდილშია','The whole path is in the shade'):T(`ბილიკის ${p} % მზეშია`,`${p} % of the path is in the sun`)};
rg.addEventListener('input',()=>{const s=sunAt(doy(),12);C.hr=hr=s.up+(s.down-s.up)*rg.value/1000;cancelAnimationFrame(anim);if(R){t=1;Object.assign(cam,goal());moving()}out.textContent=clock(C.hr);rg.setAttribute('aria-valuetext',clock(C.hr));sunText();ask()});
/* panel */
const wl=$('.wl',sec),wf=$('.wf',sec),legs=$('.legs',sec),wn=$('.wn',sec),mo=$('.mo',sec),nc=$('[data-wn]',sec),sup=$('#wsup'),rs=$('#wroom'),tot=$('[data-wt]',sec),go=$('[data-wgo]',sec);
const nDraw=counter(nc,'n',()=>C.n,v=>{C.n=v;panel()},()=>C.walk==='ushguli'?5:1,21,()=>T('ღამეები','Nights'));
const panel=()=>{const w=WALKS[C.walk],m=mon()+1,ok=open(C.walk,m);
 wl.innerHTML=Object.entries(WALKS).map(([k,x])=>`<label><input type="radio" name="walk" value="${k}"${k===C.walk?' checked':''}><b>${T(...x.n)}</b><span>${T(...x.t)}</span></label>`).join('');
 const g=C.walk==='ushguli'&&C.leg?LEGS[C.leg-1]:null;const cell=(a,b)=>`<div><dt>${a}</dt><dd class="num">${b}</dd></div>`,u=g?g[3]:w.up,nr=String(u).replace(/\B(?=(\d{3})+$)/g,T(' ',','));
 wf.innerHTML=cell(g||C.walk==='ushguli'?T('სიგრძე','long'):T('იქით და აქეთ','there and back'),`${g?g[2]:T(w.km.replace('.',','),w.km)} ${T('კმ','km')}`)+cell(T('აღმართი','climb'),`${nr} ${T('მ','m')}`)+cell(g?T(['პირველი დღე','მეორე დღე','მესამე დღე','მეოთხე დღე'][C.leg-1],`day ${C.leg}`):T('სავალი დრო','on foot'),T(...(g?g[4]:w.t)));
 legs.hidden=C.walk!=='ushguli';if(!legs.hidden)legs.innerHTML=LEGS.map((l,i)=>`<button type="button" aria-pressed="${C.leg===i+1}" data-l="${i+1}">${T('დღე ','Day ')}${i+1}</button>`).join('');
 wn.innerHTML=ok?T(...w.note):closed(C.walk,mon());
 mo.innerHTML=MK.map((x,i)=>`<button type="button" data-m="${i+1}" class="${open(C.walk,i+1)?'o':'x'}" aria-pressed="${i===mon()}" aria-label="${T(x,ME[i])}, ${open(C.walk,i+1)?T('ღიაა','open'):T('თოვლი','snow')}">${T(x,ME[i]).slice(0,3)}</button>`).join('');
 nDraw();sup.checked=C.sup;fillRoom(rs);rs.value=C.room;const q=total({...C,bre:false}),d2=day(C.arr,C.n);
 $('[data-wd]',sec).innerHTML=`${D2(C.arr)} ${T('-','to')} ${D2(d2)}`;$('[data-wnn]',sec).textContent=C.walk==='ushguli'?T(`აქედან ${q.n} ჩვენთან, 3 გზაში`,`${q.n} with us, 3 on the trail`):T(`ამ ბილიკს მინიმუმ ${w.need} ღამე სჭირდება`,`${w.need} or more for this walk`);
 tot.innerHTML=`<span>${gst(C.g)}, ${nts(q.n)}${C.sup?T(',<br>ვახშმით',',<br>with supper'):''}</span><b class="num">${gel(q.sum)}</b>`;slider(hr);sunText()};
const pick=(k)=>{C.walk=k;C.leg=0;C.n=k==='ushguli'?5:Math.min(C.n,3)<WALKS[k].need?WALKS[k].need:Math.min(C.n,3);if(!R)swap();panel();move()};
wl.addEventListener('change',e=>{pick(e.target.value);$(`input[value=${C.walk}]`,wl).focus()});
legs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const l=+b.dataset.l;C.leg=C.leg===l?0:l;panel();$(`[data-l="${l}"]`,legs).focus();move({cams:false})});
mo.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;C.arr=firstFri(+b.dataset.m);const s=sunAt(doy(),12);C.hr=hr=K.clamp(C.hr,s.up+.6,s.down-.4);panel();$(`[data-m="${b.dataset.m}"]`,mo).focus();ask()});
sup.onchange=()=>{C.sup=sup.checked;panel()};rs.onchange=()=>{C.room=rs.value;panel()};
go.addEventListener('click',()=>stay({arr:C.arr,n:C.n,room:C.room,sup:C.sup,walk:C.walk}));
onStay(()=>{const w=C.walk,m=mon();take();panel();if(w!==C.walk)move();else if(m!==mon())ask()});
/* without WebGL the block stays as a picture for every walk */
const swap=()=>{const u=`${base}map/still-${C.walk}${small.matches?'-m':''}.webp`;$('source',st)?.remove();still.src=u};
K.onLang(()=>{words();panel();ask()});
let asked=false;const start=async()=>{if(asked)return;asked=true;try{R=await Relief(cv,base+'map/')}catch(e){console.info('still picture:',e.message)}if(!R){st.classList.add('nogl');return}Object.assign(cam,goal());t=0;if(K.reduced)t=1;draw();st.classList.add('gl');sunText();window.RELIEF={R,C,pick,draw,set:o=>{Object.assign(C,o);hr=C.hr;t=1;Object.assign(cam,goal());draw()}};
 new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();move({cams:false,sun:true})}},{threshold:.35}).observe(st);
 new ResizeObserver(()=>{Object.assign(cam,goal());ask()}).observe(st)};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();R=null;st.classList.remove('gl');swap()});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();start()}},{rootMargin:'120% 0px'}).observe(sec);
})();

/* home page: the long board under moving light, the order slip, the planner */
{
const $=K.$,$$=K.$$,P=PN,q=P.q;
/* ---- first screen */
const hb=$('#hb'),hc=$('#hc'),hs=$('#hs'),fit=[1,.5],phone=()=>innerWidth<=820;
const REST=-2.5;
/* the cut edge (127 cm from the left end of the 230 cm board) stays right of the headline at every width */
const place=()=>{if(phone()){fit[0]=.5;fit[1]=.55;hs.style.objectPosition='';return}const a=hb.clientWidth/hb.clientHeight,vis=Math.min(230,a*100),room=230-vis;fit[0]=room<1?.5:K.clamp((127-.505*vis)/room);fit[1]=.5;hs.style.objectPosition=`${fit[0]*100}% 50%`};
place();addEventListener('resize',place);
let hero=null;
const wake=async()=>{const m=phone();hero=await RL(hc,{map:m?'img/hero-m-map.webp':'img/hero-map.webp',height:m?'img/hero-m-h.webp':'img/hero-h.webp',wood:'img/w-lime.webp',cm:m?[62,120]:[230,100],tile:128,fit,light:{az:REST,el:.5,key:1.62}});if(!hero||K.reduced||hero.slow)return;
 const li=RLight(hero,{k:.045});let px=0,py=0;const aim=()=>{const s=K.clamp(scrollY/(hb.clientHeight*.9));li.go(REST+px*.75+s*1.35,.5+py*.14-s*.08)};
 addEventListener('scroll',()=>{if(scrollY<hb.clientHeight+80)aim()},{passive:true});
 if(matchMedia('(hover:hover)').matches)$('.hero').addEventListener('pointermove',e=>{px=(e.clientX/innerWidth-.5)*2;px=px*.8;py=.5-e.clientY/innerHeight;aim()},{passive:true});
 /* once, when the page has opened: the light passes over the board and rests */
 if(scrollY<60){px=.55;aim();setTimeout(()=>{if(px===.55){px=0;aim()}},1300)}};
const later=f=>document.readyState==='complete'?setTimeout(f,60):addEventListener('load',()=>setTimeout(f,60));later(wake);
/* ---- order slip */
const sk=$('#sk'),ss=$('#ss'),st=$('#st');
const slip=()=>{sk.innerHTML=Object.entries(P.KN).map(([k,n])=>`<option value="${k}"${k===q.k?' selected':''}>${K.t(...n)}</option>`).join('');ss.innerHTML=P.sizes(q).map((_,i)=>`<option value="${i}"${i===q.s?' selected':''}>${P.size(q,i)}</option>`).join('')};
K.onLang(slip);
sk.addEventListener('change',()=>P.set({k:sk.value}));ss.addEventListener('change',()=>P.set({s:+ss.value}));st.value=q.t;st.addEventListener('input',()=>P.set({t:st.value.trim()},0));
$('#slip').addEventListener('submit',e=>{e.preventDefault();P.set({t:st.value.trim()});$('.card').scrollIntoView({block:innerWidth>1100?'center':'start'});setTimeout(()=>$('#nm').focus({preventScroll:true}),K.reduced?0:700)});
/* ---- planner */
const pb=$('#pb'),pc=$('#pc'),rc=$('#rc'),still=$('#ps0'),pl=$('#pl'),pd=$('#pd'),lf=$('#lf'),li1=$('#pi1');
let R=null,LT=null,busy=false,shown='',letter='',view={m:q.k==='box'||q.k==='orn'?'vine':q.m};
const az=()=>-2.98+pl.value/100*2.82,el=()=>.40+.20*Math.sin(pl.value/100*Math.PI);
const mini=cv=>{const x=rc.getContext('2d');if(rc.width!==300){rc.width=300;rc.height=400}x.imageSmoothingQuality='high';x.drawImage(cv,0,0,300,400)};
const start=async()=>{if(R||busy)return;busy=true;const m=view.m;R=await RL(pc,{map:`img/m-${m}-map.webp`,height:`img/m-${m}-h.webp`,wood:`img/w-${q.w}.webp`,cm:[60,80],tile:102,dpr:2,light:{az:az(),el:el(),key:1.6,depth:q.d},after:mini});busy=false;if(!R)return;LT=RLight(R,{k:.16});shown=m;letter='';show()};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();start()}},{rootMargin:'900px 0px'}).observe($('#panel'));
const show=async()=>{const m=view.m;
 lf.hidden=m!=='initial';if(document.activeElement!==li1)li1.value=q.l;
 $$('[name=pm]').forEach(i=>i.checked=i.value===m);$$('[name=ps]').forEach(i=>i.checked=+i.value===Math.min(q.s,3));$$('[name=pw]').forEach(i=>i.checked=i.value===q.w);
 if(document.activeElement!==pd)pd.value=Math.round(q.d*100);
 const o={...q,k:m==='shield'?'arms':m==='initial'?'initial':'panel',m},[w,h]=P.SZ[q.s];
 $('#do').textContent=P.dec(P.deep(o))+' '+P.cm();L.num($('#pt'),P.price(o),P.gel);$('#pk').textContent=K.t('სავარაუდოდ, ','estimate, ')+P.wk(P.weeks(o));
 $('#dm').textContent=`${w} × ${h} ${P.cm()}`+($('.room').clientWidth>240?K.t(', ნამდვილ მასშტაბში',', true scale'):'');
 /* true scale: the sofa in the picture is 145 cm wide */
 const rm=$('.room'),sc=rm.clientWidth*1.2/145,sofa=rm.clientWidth*1.2*.5667*.57;rm.style.setProperty('--rw',(w*sc).toFixed(1)+'px');rm.style.setProperty('--rb',(sofa+(120-h)*.16*sc+(rm.clientWidth>240?44:32)).toFixed(1)+'px');
 still.src=`img/t-${m}.webp`;still.alt=K.t('ნაკვეთი პანო: ','Carved panel: ')+K.t(P.MO[m][0],P.MO[m][1]);
 if(!R){rc.style.backgroundImage=`url(img/t-${m}.webp)`;return}
 const jobs=[];if(shown!==m)jobs.push(R.load(`img/m-${m}-map.webp`,`img/m-${m}-h.webp`).then(ok=>{if(ok)shown=m}));jobs.push(R.wood(`img/w-${q.w}.webp`));await Promise.all(jobs);if(view.m!==m)return;
 if(m==='initial'){if(letter!==q.l){await document.fonts.load('700 40px "Noto Serif Georgian"',q.l).catch(()=>{});R.letter(q.l,30,37.6,33);letter=q.l}}else if(letter){R.letter('');letter=''}
 R.set({depth:q.d,key:q.w==='walnut'?1.85:q.w==='oak'?1.7:1.6})};
P.on(()=>{if(q.k!=='box'&&q.k!=='orn')view.m=q.m;show();slip();$$('[data-now]').forEach(e=>L.num(e,P.price(q),P.gel));$('#sw').textContent=(q.k==='orn'?K.t('1 მეტრი, ','per metre, '):K.t('სავარაუდოდ, ','estimate, '))+P.wk(P.weeks(q))});
$('#pf').addEventListener('submit',e=>e.preventDefault());
$('#pf').addEventListener('change',e=>{const n=e.target.name,v=e.target.value;if(n==='pm')P.set({m:v,k:v==='shield'?'arms':v==='initial'?'initial':'panel'});else if(n==='ps')P.set({s:+v,k:kind(),m:view.m});else if(n==='pw')P.set({w:v,k:kind(),m:view.m})});
const kind=()=>view.m==='shield'?'arms':view.m==='initial'?'initial':'panel';
pd.addEventListener('input',()=>P.set({d:pd.value/100,k:kind(),m:view.m}));
li1.addEventListener('input',()=>{const c=[...li1.value.trim()].pop();if(!c)return;const u=/[a-z]/.test(c)?c.toUpperCase():c;li1.value=u;P.set({l:u,k:'initial',m:'initial'})});li1.addEventListener('focus',()=>li1.select());
$('#pgo').addEventListener('click',()=>P.set({k:kind(),m:view.m}));
const lamp=()=>LT&&LT.jump(az(),el());pl.addEventListener('input',lamp);
/* the light follows a finger or the mouse on the panel itself */
let drag=false;const move=e=>{const r=pb.getBoundingClientRect();pl.value=K.clamp((e.clientX-r.left)/r.width)*100;lamp()};
pb.addEventListener('pointerdown',e=>{drag=true;move(e)});pb.addEventListener('pointermove',e=>{if(drag||e.pointerType==='mouse')move(e)});for(const n of['pointerup','pointercancel','pointerleave'])pb.addEventListener(n,()=>drag=false);
/* it starts by itself once */
if(!K.reduced)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||!LT||R.slow)return;o.disconnect();const a=+pl.value,t0=performance.now(),f=t=>{const k=(t-t0)/2600;if(k>=1||drag)return;pl.value=a+34*Math.sin(k*Math.PI);lamp();requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.7}).observe(pb);
addEventListener('resize',()=>show());addEventListener('load',()=>show());K.onLang(()=>show());
}

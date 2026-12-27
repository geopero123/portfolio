/* The room on screen: rendered picture of the flat for the chosen size, sun and place of the unit; over the cut plane the calculated air. Needs data.js, air.js. */
{
const {$,t,s,NB,dec}=S,box=$('#stage');
if(box){
const X0=-.7,X1=10.2,Z0=-.28,Z1=3.08,HT=2.8,cv=$('canvas',box),cx=cv.getContext('2d'),pic=$('.pic',box),box_u=$('.un',box),tip=$('.pil',box),clk=$('.clk',box),bar=$('.clk i',box);
let A=null,L=0,seen=false,P=[],W=0,H=0,ox=0,oy=0,m=1,dpr=1,tt=0,wait=0,over=0;
const key=()=>s.a+({n:'n',e:'l',s:'h',w:'l'})[s.s];
/* pictures: the new one lies on top as soon as it is decoded */
let cur='';const show=()=>{const k=key();if(k===cur)return;cur=k;const im=new Image();im.alt='';im.decoding='async';im.src=(box.dataset.dir||'')+'img/room/'+k+'.webp';const put=()=>{if(cur!==k)return;im.className='in';pic.append(im);while(pic.children.length>2)pic.firstChild.remove();size()};im.decode?im.decode().then(put,put):im.onload=put};
const small=document.createElement('canvas'),sc=small.getContext('2d');let im;
const size=()=>{W=box.clientWidth;H=box.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 L=S.LEN[s.a];const phone=W<760;
 /* on a phone the frame closes in on the room, on a wide screen it always shows the same stretch of coast */
 if(phone){const need=L+.25+1.15;m=Math.min(W/need,(H-46)/3.36);ox=-(-.25)*m+(W-need*m)/2;oy=H-(-Z0)*m}else{m=W/(X1-X0);ox=-X0*m;oy=H-(-Z0)*m}
 const pw=(X1-X0)*m,ph=(Z1-Z0)*m;pic.style.width=pw+'px';pic.style.height=ph+'px';pic.style.transform=`translate(${ox+X0*m}px,${oy-Z1*m}px)`;
 const py=oy-1.02*m,px=ox+.48*m,free=oy-Z1*m;
 /* on a phone the small label moves above the flat when there is room, with a line down to the pillow */
 const up=phone&&free>118,ty=up?free-10:py;tip.style.transform=`translate(${px}px,${ty}px)`;tip.classList.toggle('up',up);tip.style.setProperty('--ln',(up?py-ty+.16*m:0)+'px');
 /* the large figures stand over the sea: a long flat leaves them less room */
 if(!phone){const rest=W-(ox+(L+.22)*m),r=Math.max(20,Math.min(Math.max(48,W/2-620),rest-196)),wd=Math.min(180,rest-r-14);clk.style.right=r+'px';clk.style.setProperty('--cw',wd+'px');$('b',clk).style.fontSize=Math.min(84,wd/1.75)+'px'}else{clk.style.right='';$('b',clk).style.fontSize=''}
 /* the unit in section, on the wall where the air comes from */
 const l=s.p==='b';box_u.style.width=.205*m+'px';box_u.style.height=.295*m+'px';box_u.style.transform=`translate(${ox+(l?0:L-.205)*m}px,${oy-2.66*m}px) scaleX(${l?1:-1})`};
const start=()=>{const n=Math.round(S.LEN[s.a]/.1);if(!A||A.nx!==n){A=Air(S.LEN[s.a]);small.width=A.nx+2;small.height=A.nz+2;im=sc.createImageData(A.nx+2,A.nz+2)}A.target=s.m==='cool'?24:22;A.reset(s.m==='cool'?31:14);tt=0;over=0;
 const k=Math.round(70+A.nx*1.9);P=Array.from({length:k},()=>born({}))};
const born=o=>{const l=S.LEN[s.a];if(Math.random()<.38){const left=s.p==='b';o.x=left?.24+Math.random()*.25:l-.24-Math.random()*.25;o.z=HT-.52+Math.random()*.2}else{o.x=.1+Math.random()*(l-.2);o.z=.1+Math.random()*(HT-.2)}o.t=0;o.e=1.6+Math.random()*3.2;o.q=[];return o};
/* colour of the air: sea for cool, a warm haze for warm, clear when it is right */
const tone=(T,o)=>{const c=T<24.4?T-24.4:T>26.4?T-26.4:0;if(c<=0){const k=Math.min(1,-c/9);o[0]=18+26*(1-k);o[1]=138+36*(1-k);o[2]=172+24*(1-k);o[3]=8+(s.m==='cool'?146:104)*Math.pow(k,.9)}else{const k=Math.min(1,c/7);o[0]=246;o[1]=172-22*k;o[2]=104-20*k;o[3]=74*Math.pow(k,1.1)}};
const cfg=()=>{const u=S.unit();return{cool:s.m==='cool',pos:s.p,kw:u.kw,top:s.f==='top',first:s.f==='first',sun:{n:0,h:1.1,l:3}[{n:'n',e:'l',s:'h',w:'l'}[s.s]],load:.55+S.load()/(s.a*100)*.45}};
const o4=[0,0,0,0];
const draw=dt=>{const w=A.nx+2,h=A.nz+2,D=im.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=Math.min(A.nx-1,Math.max(0,i-1)),b=Math.min(A.nz-1,Math.max(0,h-2-j)),k=(i+j*w)*4;tone(A.T[a+b*A.nx],o4);D[k]=o4[0];D[k+1]=o4[1];D[k+2]=o4[2];D[k+3]=o4[3]}sc.putImageData(im,0,0);
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const rx=ox,ry=oy-HT*m,rw=S.LEN[s.a]*m,rh=HT*m,c=A.h*m;cx.save();cx.beginPath();cx.rect(rx,ry,rw,rh);cx.clip();cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.globalCompositeOperation='multiply';cx.drawImage(small,.5,.5,w-1,h-1,rx-c/2,ry-c/2,rw+c,rh+c);cx.globalCompositeOperation='source-over';
 /* fine lines that travel with the air */
 cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=W<760?1:1.25;
 for(const o of P){const l=o.q.length;if(l<6)continue;const sp=Math.hypot(o.u,o.v),a=Math.min(1,o.t*2)*Math.min(1,(o.e-o.t)*1.6)*Math.min(.78,.10+sp*.62);if(a<=.02)continue;const T=A.Tat(o.x,o.z);cx.strokeStyle=T>25.6&&s.m==='warm'?`rgba(176,84,22,${a})`:`rgba(8,96,124,${a})`;cx.beginPath();cx.moveTo(ox+o.q[0]*m,oy-o.q[1]*m);for(let i=2;i<l;i+=2)cx.lineTo(ox+o.q[i]*m,oy-o.q[i+1]*m);cx.stroke()}
 cx.restore()};
const move=dt=>{const l=S.LEN[s.a];for(const o of P){o.u=A.U(o.x,o.z);o.v=A.V(o.x,o.z);o.x+=o.u*dt;o.z+=o.v*dt;o.t+=dt*.55;o.q.push(o.x,o.z);if(o.q.length>30)o.q.splice(0,2);if(o.t>o.e||o.x<.03||o.x>l-.03||o.z<.03||o.z>HT-.03||A.solid[(o.x/A.h|0)+(o.z/A.h|0)*A.nx])born(o)}};
/* the clock runs with the temperature of the room: the estimate in minutes is reached when the room is */
let pT=null,pV=0,lab='';const read=()=>{const a=s.m==='cool'?31:14,g=A.target,k=K.clamp((A.mean-a)/(g-a+(s.m==='cool'?.5:-.5))),mi=Math.round(S.mins()*(1-Math.pow(1-k,1.35)));if(k>=1)over++;const x=.36,z=.82;let T=0,V=0;for(let i=0;i<5;i++){T+=A.Tat(x+i*.09,z+.06);V+=Math.hypot(A.U(x+i*.09,z+.06),A.V(x+i*.09,z+.06))}T/=5;V/=5;pT=pT===null?T:pT+(T-pT)*.18;pV+=(V-pV)*.12;
 bar.style.transform=`scaleX(${k})`;const now=`${k>=1?g:Math.round(A.mean)}°`,n2=k>=1?t(`${S.mins()} წუთში ${g}°`,`${g}° after ${S.mins()} min`):t(`${mi} წუთი`,`${mi} min`);$('b',clk).textContent=now;$('span',clk).textContent=n2;
 const w=pV<.13?t('ჰაერი თითქმის უძრავია','air almost still'):pV<.28?t('მსუბუქი ნაკადი','light movement'):t('ნაკადს იგრძნობთ','you feel the draught');lab=`<b>${Math.round(pT)}°</b><span>${t('ბალიშთან','at the pillow')}<br>${w}</span>`;if(tip.innerHTML!==lab)tip.innerHTML=lab};
let last=0,rt=0;const loop=n=>{if(!seen)return;const dt=Math.min(.034,(n-last)/1000||.016);last=n;if(!document.hidden){const c=cfg(),z=.055;A.step(z,c);if(dt>.02||A.mean>26||A.mean<20)A.step(z,c);move(z*1.15);tt+=dt;draw(dt);rt+=dt;if(rt>.12){rt=0;read()}}requestAnimationFrame(loop)};
const still=()=>{const c=cfg();for(let i=0;i<1500;i++)A.step(.055,c);for(let i=0;i<40;i++)move(.05);draw(0);pT=null;read()};
const fresh=()=>{size();start();pT=null;pV=0;show();if(K.reduced)still();else{draw(0);read()}};
size();S.on(k=>{if(k==='a'||k==='m'||k==='p'||k===undefined)fresh();else{show();size();start();if(K.reduced)still()}});K.onLang(()=>A&&read());
new ResizeObserver(()=>{size();if(A)draw(0)}).observe(box);
$('.again',box)?.addEventListener('click',fresh);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen&&!K.reduced){seen=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)seen=false},{rootMargin:'0px 0px -12% 0px'}).observe(box);
window.STAGE={get air(){return A},fresh,step(n){const c=cfg();for(let i=0;i<n;i++){A.step(.055,c);move(.052)}draw(0);read()}};
}}

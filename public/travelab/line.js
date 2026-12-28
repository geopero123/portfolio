/* The week on one line: the same line is the road on the map and the heights along it. Canvas, no library. */
(function(){
const box=K.$('#line');if(!box)return;
const t=K.t,P=PLAN,cv=K.$('canvas',box),cx=cv.getContext('2d'),strip=K.$('.dn',box),rel=K.$('.rel',box),N=72,INK='#651d18',phone=()=>W<700;
const IM={},img=k=>{if(!IM[k]){const i=new Image;i.decoding='async';i.src=S.B+'img/'+k+'.webp';i.onload=()=>go();IM[k]=i}return IM[k]};
const PL={Tbilisi:[8,20,'l'],Sighnaghi:[0,24,'c'],Telavi:[10,-8,'l'],Stepantsminda:[10,-6,'l'],Akhaltsikhe:[0,24,'c'],Kutaisi:[0,-14,'c'],Batumi:[10,18,'l'],Mestia:[0,-14,'c']};
let W=0,H=0,plan=[],cur=0,ws=[],goal=[],mode=1,T=1,R=1,run=0,last=0,mark=1,near=false,told=false;
const ease=x=>{x=K.clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},sm=x=>{x=K.clamp(x);return x*x*(3-2*x)};
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cx.setTransform(d,0,0,d,0,0);const f=frame();rel.style.cssText=`left:${f[0]}px;top:${f[1]}px;width:${f[2]}px;height:${f[3]}px`;aim(true)};
/* the chosen day gets more room */
const aim=now=>{const n=plan.length,big=phone()?(n>7?2.7:2.4):n>7?2.9:2.6,u=W/(n-1+big);goal=plan.map((_,i)=>i===cur?u*big:u);if(now||ws.length!==n)ws=goal.slice()};
const pts=(id,flat)=>P.day(id).e||null;
const data=id=>{const d=P.day(id);if(d.e)return d;return data.f||(data.f={u:Array(N).fill(2856),v:Array(N).fill(3063),e:Array(N).fill(425),at:0})};
const frame=()=>{const m=Math.min(W*(phone()?1:.94),H*1500/797),h=m*797/1500;return[(W-m)/2,(H-h)/2,m,h]};
const draw=()=>{if(!W)return;cx.clearRect(0,0,W,H);const n=plan.length,sea=H*(phone()?.40:.36),top=phone()?46:52,k=(H-sea-top)/2450,[mx,my,mw,mh]=frame();let x=0;const cols=[],pos=[];
  for(let i=0;i<n;i++){const d=data(plan[i]),w=ws[i],a=[],tt=ease(T*1.7-(n>1?i/(n-1):0)*.7);for(let j=0;j<N;j++){const px=x+w*j/(N-1),py=H-sea-d.e[j]*k,qx=mx+d.u[j]/4095*mw,qy=my+d.v[j]/4095*mh;a.push([K.lerp(qx,px,tt),K.lerp(qy,py,tt)])}pos.push(a);cols.push([x,w,tt]);x+=w}
  /* pictures under the line */
  for(let i=0;i<n;i++){const[a,w,tt]=cols[i],al=sm((tt-.72)/.28);if(al<=0)continue;const im=img(P.X[plan[i]][0]);cx.save();cx.beginPath();cx.moveTo(pos[i][0][0],H);for(const p of pos[i])cx.lineTo(p[0],p[1]);cx.lineTo(pos[i][N-1][0],H);cx.closePath();cx.clip();cx.globalAlpha=al;
    if(im.complete&&im.naturalWidth){let y0=H;for(const p of pos[i])y0=Math.min(y0,p[1]);const bw=w+2,bh=Math.max(H-y0,(H-y0)),s=Math.max(bw/im.naturalWidth,bh/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s;cx.drawImage(im,a-1-(iw-bw)/2,y0-(ih-bh)*.45,iw,ih);if(i!==cur){cx.fillStyle='rgba(255,255,255,.16)';cx.fillRect(a,y0,w,H-y0)}}
    else{cx.fillStyle='#dfe6e8';cx.fillRect(a,0,w,H)}
    cx.restore()}
  cx.fillStyle='#fff';for(let i=1;i<n;i++){const al=sm((cols[i][2]-.72)/.28);if(al>0){cx.globalAlpha=al;cx.fillRect(cols[i][0]-1.5,pos[i][0][1],3,H)}}cx.globalAlpha=1;
  /* the line */
  const total=n*N,upto=Math.max(1,Math.round(R*total));cx.lineJoin=cx.lineCap='round';cx.strokeStyle=INK;
  const path=(i0,i1,lim)=>{cx.beginPath();let c=i0*N,f=true;for(let i=i0;i<i1;i++)for(const p of pos[i]){if(c++>=lim)return cx.stroke();f?cx.moveTo(p[0],p[1]):cx.lineTo(p[0],p[1]);f=false}cx.stroke()};
  if(T<.5){cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=7;path(0,n,upto);cx.strokeStyle=INK}
  cx.lineWidth=phone()?2.4:3;path(0,n,upto);if(R>=1){cx.lineWidth=phone()?4.5:6;path(cur,cur+1,1e9)}
  /* where the nights are */
  const seen={};for(let i=0;i<n;i++){const e=pos[i][N-1],nt=P.X[plan[i]][8];if((i+1)*N>upto||!nt)continue;const mapAl=1-sm(T*2.4);if(seen[nt]&&T<.5)continue;seen[nt]=1;cx.beginPath();cx.arc(e[0],e[1],phone()?3.6:5,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=2;cx.stroke();
    if(mapAl>0&&PL[nt]){const q=PL[nt];cx.globalAlpha=mapAl;cx.font=`500 ${phone()?14:16}px FiraGO, sans-serif`;cx.textAlign=q[2]==='l'?'left':'center';cx.lineWidth=4;cx.strokeStyle='rgba(255,255,255,.92)';const s=t(P.X[plan[i]][7],nt);cx.strokeText(s,e[0]+q[0],e[1]+q[1]);cx.fillStyle='#1c2326';cx.fillText(s,e[0]+q[0],e[1]+q[1]);cx.globalAlpha=1;cx.strokeStyle=INK}}
  /* highest point of the chosen day, and the traveller */
  const c=plan[cur],X=P.X[c],d=data(c),pa=sm((T-.9)/.1);if(pa>0&&R>=1){const p=pos[cur][d.at||0],nm=X[10]?t(X[9],X[10]):d.top?t('უმაღლესი წერტილი','Highest point'):t(X[1],X[2]),m=Math.round((d.top||430)/10)*10,s=nm+', '+t(S.num(m)+' მ',S.num(m)+' m');cx.globalAlpha=pa;cx.font=`500 ${phone()?14:16}px FiraGO, sans-serif`;const w=cx.measureText(s).width,lx=K.clamp(p[0],w/2+12,W-w/2-12);cx.textAlign='center';cx.fillStyle='#1c2326';cx.fillText(s,lx,p[1]-20);cx.lineWidth=1.5;cx.beginPath();cx.moveTo(p[0],p[1]-13);cx.lineTo(p[0],p[1]-4);cx.stroke();cx.globalAlpha=1}
  if(mark<1&&R>=1){const f=ease(mark)*(N-1),i=Math.floor(f),a=pos[cur][i],b=pos[cur][Math.min(N-1,i+1)];cx.beginPath();cx.arc(K.lerp(a[0],b[0],f-i),K.lerp(a[1],b[1],f-i),phone()?6:8,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=3;cx.stroke()}
  rel.style.opacity=1-sm(T*2);strip.style.gridTemplateColumns=ws.map(w=>w.toFixed(2)+'px').join(' ')};
S.num=x=>String(x).replace(/\B(?=(\d{3})+$)/g,t('\u00a0',','));
/* one clock for everything that moves */
let film=0;const step=n=>{const dt=Math.min(.05,(n-last)/1000||.016);last=n;let on=false;
  if(film===1){R=Math.min(1,R+dt/1.25);if(R>=1){film=2;hold=.4}on=true}else if(film===2){hold-=dt;if(hold<=0){film=0;mode=1}on=true}
  if(T!==mode){T=mode>T?Math.min(1,T+dt/1.25):Math.max(0,T-dt/1.2);on=true;if(T===1)mark=0}
  for(let i=0;i<ws.length;i++){const d=goal[i]-ws[i];if(Math.abs(d)>.3){ws[i]+=d*(1-Math.exp(-dt*9));on=true}else ws[i]=goal[i]}
  if(mark<1&&film===0){mark=Math.min(1,mark+dt/2.2);on=true}
  draw();if(on)run=requestAnimationFrame(step);else run=0};let hold=0;
const go=()=>{if(K.reduced){T=mode;R=1;mark=1;film=0;ws=goal.slice();draw();return}if(!run&&near){last=performance.now();run=requestAnimationFrame(step)}else if(!near)draw()};
/* the words of the chosen day */
const tell=()=>{const id=plan[cur],X=P.X[id],d=P.day(id),q=(s,x)=>K.$$(s,box).forEach(e=>e.textContent=x);
  q('[data-t]',t(X[3],X[4]));q('[data-x]',t(X[5],X[6]));q('[data-n]',t(`დღე ${cur+1}`,`Day ${cur+1}`)+(S.st.a?', '+S.date(S.add(S.arrive(),cur)):''));q('[data-dr]',d.min?S.dur(d.min):t('არ გჭირდებათ','not needed'));q('[data-km]',d.km?t(d.km+' კმ',d.km+' km'):t('ფეხით','on foot'));q('[data-ng]',X[7]?t(X[7],X[8]):t('გზაში','on the way home'));q('[data-note]',S.note());
  K.$$('button',strip).forEach((b,i)=>b.setAttribute('aria-pressed',i===cur));K.$$('[data-go]',box).forEach(b=>b.disabled=+b.dataset.go<0?cur===0:cur===plan.length-1)};
const pick=(i,quiet)=>{i=K.clamp(i,0,plan.length-1);if(i!==cur){cur=i;aim();mark=quiet?1:0}tell();go()};
S.on(p=>{const same=plan.join()===p.join();if(!same){const fresh=!plan.length;plan=p.slice();cur=fresh?1:Math.min(cur,plan.length-1);strip.innerHTML=plan.map((id,i)=>`<button type="button" data-i="${i}"><b>${i+1}</b><span></span></button>`).join('');aim(true);mark=1;if(near)plan.forEach(id=>img(P.X[id][0]));if(told&&!fresh&&!K.reduced&&mode===1){R=0;film=0;const g=()=>{R=Math.min(1,R+.045);if(R<1)requestAnimationFrame(g);draw()};g()}}
  K.$$('button',strip).forEach((b,i)=>{const X=P.X[plan[i]];b.lastChild.textContent=t(X[1],X[2]);b.setAttribute('aria-label',t(`დღე ${i+1}: ${X[3]}`,`Day ${i+1}: ${X[4]}`))});
  K.$$('[data-sum]',box).forEach(e=>{const km=plan.reduce((a,id)=>a+P.day(id).km,0),mn=plan.reduce((a,id)=>a+P.day(id).min,0);e.textContent=t(`${S.days(plan.length)}, ${S.num(km)} კმ, მანქანაში სულ ${S.dur(Math.round(mn/60)*60)}`,`${S.days(plan.length)}, ${S.num(km)} km, ${S.dur(Math.round(mn/60)*60)} in the car in all`)});tell();go()});
strip.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});
strip.addEventListener('keydown',e=>{const q={ArrowRight:1,ArrowLeft:-1}[e.key];if(q){e.preventDefault();pick(cur+q);K.$$('button',strip)[cur].focus()}});
cv.addEventListener('click',e=>{if(T<1)return;const r=cv.getBoundingClientRect();let x=e.clientX-r.left,i=0;while(i<ws.length-1&&x>ws[i]){x-=ws[i];i++}pick(i)});
let tx=0;cv.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});cv.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>48)pick(cur+(d<0?1:-1))},{passive:true});
box.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)return pick(cur+ +g.dataset.go);const v=e.target.closest('[data-view]');if(v){film=0;R=1;told=true;mode=+v.dataset.view;K.$$('[data-view]',box).forEach(b=>b.setAttribute('aria-pressed',b===v));go()}});
new ResizeObserver(()=>{size();draw()}).observe(cv);
new IntersectionObserver(e=>{near=e[0].isIntersecting;if(near){plan.forEach(id=>img(P.X[id][0]));go()}},{rootMargin:'900px 0px'}).observe(cv);
/* once, when it comes into view: the road is drawn on the map, then it turns into the heights */
if(!K.reduced){T=0;mode=0;R=0;mark=1;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!told){told=true;film=1;go()}}},{threshold:.4}).observe(cv)}
document.fonts&&document.fonts.ready.then(()=>draw());
})();

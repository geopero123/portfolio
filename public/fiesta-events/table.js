/* the buffet table from above, drawn to scale: FT(stage, {menu, guests, china, waiters}) */
window.FT=(()=>{
const {D,Q}=FD,DEEP=.98,GAP=.05,MAX=6;
/* how many tables and how many columns give the largest drawing */
const plan=(L,W,H)=>{let b=null;for(let n=Math.ceil(L/MAX);n<=8;n++)for(let c=1;c<=Math.min(n,3);c++){const r=Math.ceil(n/c),l=L/n;if(n>1&&l<1.8)continue;
  const s=Math.min(W/(c*(l+.34)+.1),H/(r*(DEEP+.5)+.12),215);if(!b||s>b.s*1.02)b={n,c,r,l,s}}return b};
/* one line of platters: as many as fit, then evenly spread */
const line=(q,from,a,b)=>{const it=[];let w=0,i=from;for(let miss=0;miss<q.length;i++){const k=q[i%q.length],d=D[k];if(w+d[0]+GAP*(it.length?1:0)>b-a){miss++;continue}miss=0;it.push(k);w+=d[0]+(it.length>1?GAP:0)}i-=q.length;
  const sum=it.reduce((t,k)=>t+D[k][0],0),g=it.length>1?(b-a-sum)/(it.length-1):0;let x=a;return{next:i,out:it.map(k=>{const p={k,x:x+D[k][0]/2};x+=D[k][0]+g;return p})}};
const pool=(box,cls,tag)=>{const a=[];return{put(i,css,f){let e=a[i],fresh=!e;if(fresh){e=a[i]=document.createElement(tag);e.className=cls;box.append(e)}
  if(fresh||e.hidden){e.hidden=false;if(!K.reduced){e.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.transition=''))}}
  f&&f(e);Object.assign(e.style,css)},cut(n){a.forEach((e,i)=>{if(i>=n)e.hidden=true})}}};
return st=>{const box=K.$('.tbs',st),T=pool(box,'tb','div'),W=pool(box,'wt','i'),A=pool(box,'pl','img'),B=pool(box,'pl','img'),C=pool(box,'dk','i'),px=x=>x.toFixed(1)+'px';let last;
 const draw=o=>{last=o||last;o=last;const w=st.clientWidth,h=st.clientHeight-46;if(!w||!o)return;const L=Math.max(2.5,o.guests/10),p=plan(L,w,h),s=p.s,q=Q[o.menu];
  const cw=(p.l+.34)*s,ch=(DEEP+.5)*s,x0=(w-cw*p.c)/2+.17*s,y0=(h-ch*p.r)/2+.34*s;let ia=0,ib=Math.floor(0),na=0,nb=0,nc=0,wn=0;
  for(let t=0;t<p.n;t++){const col=t%p.c,row=Math.floor(t/p.c),inRow=Math.min(p.c,p.n-row*p.c),x=x0+col*cw+(p.c-inRow)*cw/2,y=y0+row*ch;
   T.put(t,{left:px(x),top:px(y),width:px(p.l*s),height:px(DEEP*s)});
   const a=t?.07:.42,z=p.l-(t===p.n-1?.36:.07);
   const f=(ln,yy,P,n)=>{ln.out.forEach(v=>{const d=D[v.k];P.put(n++,{width:px(d[0]*s),height:px(d[1]*s),left:px(x+(v.x-d[0]/2)*s),top:px(y+(yy-d[1]/2)*s),borderRadius:d[2]?'50%':px(.03*s)},e=>{if(e._k!==v.k){e._k=v.k;e.alt='';e.src=document.body.dataset.root+'img/t-'+v.k+'.webp'}})});return n};
   const l1=line(q[0],ia,a,z),l2=line(q[1],ib,a,z);na=f(l1,.265,A,na);nb=f(l2,.725,B,nb);ia=l1.next;ib=l2.next;
   if(!t)[[.22,.27],[.22,.71]].forEach(([cx,cy])=>C.put(nc++,{width:px(.29*s),height:px(.29*s),left:px(x+(cx-.145)*s),top:px(y+(cy-.145)*s)},e=>e.className='dk '+(o.china?'cn':'kr')));
   if(t===p.n-1)for(let g=0;g<8;g++){const r=.095;C.put(nc++,{width:px(r*s),height:px(r*s),left:px(x+(p.l-.28+(g%2)*.125)*s),top:px(y+(.2+Math.floor(g/2)*.16+(g%2)*.05)*s)},e=>e.className='dk '+(o.china?'gl':'cp'))}
   const mine=Math.floor((o.waiters*(t+1))/p.n)-Math.floor((o.waiters*t)/p.n);for(let g=0;g<mine;g++)W.put(wn++,{width:px(.46*s),height:px(.24*s),left:px(x+(p.l*(g+1)/(mine+1)-.23)*s),top:px(y-.28*s)})}
  T.cut(p.n);A.cut(na);B.cut(nb);C.cut(nc);W.cut(wn);st.dataset.len=L};
 new ResizeObserver(()=>draw()).observe(st);return draw}
})();

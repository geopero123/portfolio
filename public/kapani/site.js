/* Kapani: drawings to scale, prices, shared choice, menu, forms. Lengths in cm. */
const KP=(()=>{
const I='#171c20',S='#c3d0d9',r=(x,y,w,h,f=I)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}"/>`,
ln=(a,b,c,d,w=1,s=I)=>`<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}" stroke="${s}" stroke-width="${w}" fill="none"/>`;
/* patterns between the frame */
const fill=(x,y,w,h,p)=>{let o='';const n=Math.max(1,Math.ceil(w/12)),st=w/n;
 if(p==='bars')for(let i=1;i<n;i++)o+=r(x+i*st-1,y,2,h);
 if(p==='slats'){const m=Math.max(1,Math.round(h/13)),q=h/m;for(let i=0;i<m;i++)o+=r(x,y+i*q+1.8,w,q-3.6)}
 if(p==='sheet'){o+=r(x,y,w,h,S);const m=Math.max(1,Math.round(w/45));for(let i=1;i<m;i++)o+=ln(x+i*w/m,y,x+i*w/m,y+h,1)}
 if(p==='orn'){const b=y+h*.56,k=Math.min(st,h*.3);for(let i=1;i<n;i++)o+=r(x+i*st-.9,y,1.8,h);o+=r(x,b,w,2.4)+r(x,b+k+2.4,w,2.4);
  for(let i=0;i<n;i++){const c=x+(i+.5)*st;o+=`<circle cx="${c.toFixed(1)}" cy="${(b+2.4+k/2).toFixed(1)}" r="${(k/2-1).toFixed(1)}" fill="none" stroke="${I}" stroke-width="1.6"/>`}
  for(let i=0;i<n;i+=2){const c=x+(i+1)*st,t=y+h*.12;if(i+1<n)o+=`<path d="M${(c-st*.8).toFixed(1)} ${(t+7).toFixed(1)}c-2 -9 9 -10 ${(st*.8).toFixed(1)} 5c${(st*.8-9).toFixed(1)} -15 ${(st*.8+2).toFixed(1)} -14 ${(st*.8).toFixed(1)} -5" fill="none" stroke="${I}" stroke-width="1.6"/>`}}
 return o};
const frame=(x,y,w,h,t,p)=>fill(x+t,y+t,w-2*t,h-2*t,p)+r(x,y,w,t)+r(x,y+h-t,w,t)+r(x,y,t,h)+r(x+w-t,y,t,h);
const door=(w,h,p,left)=>{let o=r(0,0,w,h)+r(5,5,w-10,h-5,S);const a=9,b=9,W=w-18,H=h-15;
 if(p==='bars'){const n=Math.round(W/10);for(let i=1;i<n;i++)o+=ln(a+i*W/n,b+6,a+i*W/n,b+H-6,1.2)}
 if(p==='slats'){const n=Math.round(H/14);for(let i=1;i<n;i++)o+=ln(a,b+i*H/n,a+W,b+i*H/n,1.2)}
 if(p==='sheet')for(const[y,q]of[[b+6,H*.52],[b+H*.52+18,H*.48-26]])o+=`<rect x="${a+8}" y="${y.toFixed(1)}" width="${W-16}" height="${q.toFixed(1)}" fill="none" stroke="${I}" stroke-width="1.2"/>`;
 if(p==='orn'){const n=Math.max(3,Math.round(W/16)),m=Math.round(H/16),q=W/n,k=H/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=a+i*q+1.5,y=b+j*k+1.5,X=x+q-3,Y=y+k-3;o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}M${X.toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${Y.toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}H${X.toFixed(1)}V${Y.toFixed(1)}H${x.toFixed(1)}z" fill="none" stroke="${I}" stroke-width=".9"/>`}}
 const hx=left?w-15:11;return o+r(hx,h-106,4,20)+r(left?hx-10:hx,h-102,14,3.4)};
/* gate leaves are groups, so that they can open */
const gate=(w,h,p,slide)=>{const post=x=>r(x,-8,14,h+8,'#5a6e7c')+r(x-2,-12,18,4,'#5a6e7c');
 if(slide){let o=frame(1,0,w-2,h-7,5,p)+r(0,h-7,w,3);for(const x of[w*.18,w*.82])o+=`<circle cx="${x}" cy="${h-3.5}" r="3.5" fill="${I}"/>`;return `<g class="lf s" style="--w:${w}px">${o+r(9,h-115,3,24,S)}</g>`+post(-14)+post(w)}
 const g=w/2-1.5;return `<g class="lf l">${frame(1,0,g,h-6,5,p)+r(w/2-14,h-112,12,3.4,S)}</g><g class="lf r" style="transform-origin:${w}px 0">${frame(w/2+.5,0,g,h-6,5,p)+r(w/2+3,h-112,12,3.4,S)}</g>`+post(-14)+post(w)};
const railing=(w,h,p)=>{let o=r(0,0,w,4.5);const n=Math.max(1,Math.round(w/125)),q=(w-4)/n;for(let i=0;i<=n;i++)o+=r(i*q,0,4,h);for(let i=0;i<n;i++){const x=i*q+4,W=q-4;
 if(p==='slats')for(let k=1;k<=5;k++)o+=r(x,4+k*(h-14)/5.6,W,2);else o+=fill(x,p==='orn'?14:12,W,h-(p==='orn'?28:26),p)+r(x,12,W,2.5)+r(x,h-14,W,2.5)}return o};
const fence=(w,h,p)=>{let o='';const n=Math.max(1,Math.round(w/240)),q=(w-6)/n;for(let i=0;i<n;i++)o+=frame(i*q+6,6,q-6,h-14,3.5,p);for(let i=0;i<=n;i++)o+=r(i*q,0,6,h);return o};
const draw=(t,w,h,p,o)=>t==='gate'?gate(w,h,p,o==='slide'):t==='door'?door(w,h,p,o==='left'):t==='rail'?railing(w,h,p):fence(w,h,p);
/* sample prices: per m2, railing per metre at 100 cm height */
const PR={gate:{bars:290,slats:350,sheet:330,orn:460},door:{bars:560,slats:580,sheet:520,orn:690},rail:{bars:170,slats:195,sheet:230,orn:270},fence:{bars:160,slats:210,sheet:190,orn:290}},
KG={gate:{bars:21,slats:27,sheet:26,orn:30},door:{bars:46,slats:46,sheet:45,orn:49},rail:{bars:14,slats:13,sheet:20,orn:18},fence:{bars:15,slats:20,sheet:19,orn:22}};
const AUTO={swing:1900,slide:1450},SLIDE=450;
const est=c=>{const a=c.w*c.h/1e4,k=c.t==='rail'?c.w/100*(.4+.6*c.h/100):a;let v=k*PR[c.t][c.p];if(c.t==='gate'){if(c.o==='slide')v+=SLIDE;if(c.a)v+=AUTO[c.o]}
 const q=c.t==='rail'?c.w/100*c.h/100:a,kg=Math.round((q*KG[c.t][c.p]+(c.t==='gate'&&c.o==='slide'?25:0))/5)*5,x=c.t==='gate'?9+a*.4:c.t==='door'?7+a*.6:5+c.w/100*.35,d=Math.round(x+(c.p==='orn'?3:0)+(c.a&&c.t==='gate'?2:0));
 return{lo:Math.round(v*.94/10)*10,hi:Math.round(v*1.08/10)*10,kg:Math.max(5,kg),d,D:d+3}};
const N={gate:['ეზოს ჭიშკარი','Yard gate'],door:['ლითონის კარი','Metal door'],rail:['მოაჯირი','Railing'],fence:['ღობე','Fence'],bars:['ვერტიკალური ღეროები','Vertical bars'],slats:['ჰორიზონტალური ზოლები','Horizontal slats'],sheet:['ყრუ, ლითონის ფურცლით','Solid sheet'],orn:['ორნამენტი','Ornament'],swing:['ორფრთიანი','Two leaves'],slide:['გასაწევი','Sliding'],left:['ანჯამა მარცხნივ','Hinges on the left'],right:['ანჯამა მარჯვნივ','Hinges on the right']};
const n=k=>K.t(...N[k]),f=x=>Math.round(x).toLocaleString('en-US').replace(/,/g,'\u00a0'),m=x=>String(Math.round(x)/100).replace('.',K.lang==='ka'?',':'.'),M=x=>m(x)+K.t('\u00a0მ','\u00a0m');
const text=c=>[n(c.t),`${m(c.w)} × ${M(c.h)}`,n(c.p),c.t==='gate'||c.t==='door'?n(c.o):'',c.t==='gate'&&c.a?K.t('ავტომატიკით','with automation'):''].filter(Boolean).map((s,i)=>i?s.toLowerCase():s).join(', ');
const money=c=>{const e=est(c);return `${f(e.lo)}\u2060–\u2060${f(e.hi)}\u00a0₾`},days=c=>{const e=est(c);return K.t(`${e.d}–${e.D} სამუშაო დღე`,`${e.d}–${e.D} working days`)};
/* limits: min width, max width, usual width, min height, max height, usual height */
const R0={gate:[240,600,360,140,240,200],door:[70,160,90,190,240,210],rail:[100,800,300,80,120,100],fence:[200,1200,600,100,220,160]},OP={gate:['swing','slide'],door:['left','right']};
const usual=t=>({t,p:'bars',w:R0[t][2],h:R0[t][5],o:(OP[t]||[''])[0],a:false});
const read=()=>{const q=new URLSearchParams(location.search),t=q.get('t');if(!R0[t])return null;const c=usual(t),r=R0[t],num=(k,a,b,d)=>{const v=Math.round(+q.get(k)/5)*5;return v>=a&&v<=b?v:d};if(PR.gate[q.get('p')])c.p=q.get('p');c.w=num('w',r[0],r[1],r[2]);c.h=num('h',r[3],r[4],r[5]);if(OP[t]&&OP[t].includes(q.get('o')))c.o=q.get('o');c.a=t==='gate'&&q.get('a')==='1';return c};
const link=c=>`?t=${c.t}&w=${c.w}&h=${c.h}&p=${c.p}&o=${c.o}&a=${c.a?1:0}`;
return{draw,fill,frame,est,PR,AUTO,SLIDE,n,f,m,M,text,money,days,R0,OP,usual,read,link,I,S,r,ln}})();
/* menu on phones: full panel, Escape closes, focus stays inside */
{const h=K.$('.top'),b=K.$('.mb'),nav=K.$('.top nav');
const set=o=>{if(o)h.style.setProperty('--ht',h.getBoundingClientRect().bottom+'px');h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?K.t('დახურვა','Close'):K.t('მენიუ','Menu');document.documentElement.style.overflow=o?'hidden':''};
b.addEventListener('click',()=>set(!h.classList.contains('open')));K.onLang(()=>set(h.classList.contains('open')));
addEventListener('keydown',e=>{if(!h.classList.contains('open'))return;if(e.key==='Escape'){set(false);b.focus()}
 if(e.key==='Tab'){const l=K.$$('a,button',h).filter(x=>x.offsetWidth),i=l.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();l.at(-1).focus()}else if(!e.shiftKey&&i===l.length-1){e.preventDefault();l[0].focus()}}});
K.$$('a',nav).forEach(a=>a.addEventListener('click',()=>set(false)));matchMedia('(min-width:1101px)').addEventListener('change',()=>set(false))}
/* questions */
K.$$('.q>button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.parentElement.classList.toggle('o'))));
/* small pattern pictures in the choices */
KP.thumbs=(t='gate')=>K.$$('[data-th]').forEach(i=>{const p=i.dataset.th;i.innerHTML=t==='door'?`<svg viewBox="-55 0 200 150" aria-hidden="true">${KP.draw('door',90,150,p,'left')}</svg>`:`<svg viewBox="0 0 120 90" aria-hidden="true">${KP.frame(0,0,120,90,6,p)}</svg>`});
/* slider with its dark part */
KP.range=(e,a,b,v)=>{e.min=a;e.max=b;e.value=v;e.style.setProperty('--v',(v-a)/(b-a)*100+'%')};
/* gate from the front with sizes, and from above with the room it needs */
KP.front=(c,bw=800,bh=360)=>{const s=c.o==='slide',W=Math.max(s?Math.max(2*c.w+150,(2*c.w+20)*bw/(bw-76)):Math.max(560,c.w+200,c.w*bw/(bw-140)),(c.h+(bh<300?50:90))*bw/bh),k=W/bw,x=s?Math.max(72*k,(W-2*c.w)/2):(W-c.w)/2,H=W*bh/bw,g=H-36*k,y=g-c.h,wl='#cfd9e0',cp='#b7c5ce',wh=c.h-18;
 const wall=(a,b)=>KP.r(a,g-wh,b-a,wh,wl)+KP.r(a,g-wh-7,b-a,7,cp),fs=16*k,tx=(a,b,s,q='')=>`<text x="${a}" y="${b}" text-anchor="middle" style="font-size:${fs}px" ${q}>${s}</text>`,dy=g+20*k;
 return `<svg viewBox="0 0 ${W} ${H}">${KP.r(0,g,W,H-g,'#fff')}${wall(0,x-14)}${wall(x+c.w+14,W)}<g transform="translate(${x} ${y})">${KP.draw('gate',c.w,c.h,c.p,c.o)}</g>${KP.r(0,g,W,2)}
 ${KP.ln(x,dy,x+c.w,dy,1.2*k)}${KP.ln(x,dy-6*k,x,dy+6*k,1.2*k)}${KP.ln(x+c.w,dy-6*k,x+c.w,dy+6*k,1.2*k)}<rect x="${x+c.w/2-42*k}" y="${dy-12*k}" width="${84*k}" height="${24*k}" fill="#fff"/>${tx(x+c.w/2,dy+6*k,KP.M(c.w))}
 ${KP.ln(x-32*k,y,x-32*k,g,1.2*k)}${KP.ln(x-38*k,y,x-26*k,y,1.2*k)}<rect x="${x-62*k}" y="${y+c.h/2-13*k}" width="${60*k}" height="${26*k}" fill="${wl}"/>${tx(x-32*k,y+c.h/2+6*k,KP.M(c.h))}</svg>`};
KP.plan=(c,o)=>{const s=c.o==='slide',W=s?Math.max(760,2*c.w+90):Math.max(560,c.w+160),x=s?44:(W-c.w)/2,D=s?96:Math.max(200,c.w/2+46),t=22,k=W/360,q=c.w/2,w='#93a3ae';
 let v=KP.r(0,0,x,t,w)+KP.r(x+c.w,0,W-x-c.w,t,w);
 if(s)v+=`<rect x="${x+c.w}" y="${t+4}" width="${c.w}" height="26" fill="#dbe4ea"/><g class="pv" style="transform:translateX(${o?c.w:0}px)">${KP.r(x,t+10,c.w,12)}</g>`;
 else v+=`<path d="M${x} ${t}V${t+q}A${q} ${q} 0 0 0 ${x+q} ${t}zM${x+c.w} ${t}V${t+q}A${q} ${q} 0 0 1 ${x+c.w-q} ${t}z" fill="#dbe4ea"/><g class="pv" style="transform-origin:${x}px ${t}px;transform:rotate(${o?90:0}deg)">${KP.r(x,t-10,q-2,10)}</g><g class="pv" style="transform-origin:${x+c.w}px ${t}px;transform:rotate(${o?-90:0}deg)">${KP.r(x+c.w-q+2,t-10,q-2,10)}</g>`;
 return `<svg viewBox="0 0 ${W} ${D}">${v}<text x="${s?x+c.w*1.5:W/2}" y="${s?t+58:D-10}" text-anchor="middle" style="font-size:${15*k}px">${K.t('ეზო','yard')}</text></svg>`};

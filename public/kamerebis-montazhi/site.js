/* PLANS: four places seen from above, 800 x 520 units.
   m: units in a metre, reach: how far a camera sees (m), cams: x, y, direction (degrees, 90 is down), order = our proposal
   zones: floor that counts, solid: blocks the view, walls: lines that block the view, see: points that matter */
window.PLANS={
yard:{m:32,reach:12,
 cams:[[326,304,165],[475,306,90],[752,48,142],[752,472,212],[326,106,215],[194,184,60],[626,304,50],[626,106,-40]],
 zones:[[40,40,760,480]],solid:[[330,110,620,300],[60,60,190,180]],
 walls:[[40,40,760,40],[760,40,760,480],[760,480,40,480],[40,480,40,40]],
 see:[[165,440,'ჭიშკარი','Gate','r'],[475,352,'სახლის კარი','Front door'],[138,214,'ავტოფარეხი','Garage'],[430,76,'უკანა ეზო','Back yard','r'],[690,206,'სახლის გვერდი','Side of the house','','გვერდი','Side']],
 art:'<path class="fl" d="M95 180h62v300H95zM440 300h70v180h-70z"/><rect class="ob" x="103" y="262" width="46" height="96" rx="12"/><path class="ln" d="M109 284h34M109 338h34"/><g class="gr"><circle cx="262" cy="396" r="24"/><circle cx="672" cy="420" r="30"/><circle cx="694" cy="112" r="22"/><circle cx="246" cy="84" r="20"/><circle cx="586" cy="420" r="18"/></g>',
 top:'<path class="rf" d="M330 110h290v190H330zM60 60h130v120H60z"/><path class="ln" d="M330 110l95 95h100l95-95M330 300l95-95M620 300l-95-95M125 60v120"/><path class="wl" d="M90 480H40V40H760V480H262M212 480h18"/><path class="gt" d="M90 480h122M230 480h32"/><path class="gt" d="M452 300h46M80 180h90"/>'},
shop:{m:48,reach:9,
 cams:[[68,48,42],[552,48,132],[432,452,-90],[732,48,140],[68,452,-40],[552,452,222],[342,48,90],[175,468,90]],
 zones:[[60,40,740,460]],solid:[[290,120,326,384],[378,120,414,384],[466,120,502,384]],
 walls:[[60,40,740,40],[740,40,740,460],[740,460,60,460],[60,460,60,40],[560,40,560,210],[560,262,560,460]],
 see:[[140,152,'სალარო','Till'],[175,416,'შესასვლელი','Way in','u'],[352,250,'თაროები, რიგი ა','Shelves, aisle A','','ა','A'],[440,250,'თაროები, რიგი ბ','Shelves, aisle B','','ბ','B'],[650,150,'საწყობი','Storeroom'],[664,352,'უკანა კარი','Back door']],
 art:'<path class="fl" d="M130 460h90v60h-90z"/><path class="ob" d="M84 92h126v26H84zM600 270h30v150h-30z"/>',
 top:'<path class="rf" d="M290 120h36v264h-36zM378 120h36v264h-36zM466 120h36v264h-36z"/><path class="ln" d="M308 120v264M396 120v264M484 120v264"/><path class="wl" d="M140 460H60V40H740V330M740 382V460H210M560 40V210M560 262V460"/><path class="dr" d="M140 460a70 70 0 0 1 70-70v70M560 210a52 52 0 0 1 52 52h-52M740 330a52 52 0 0 0-52 52h52"/>'},
office:{m:48,reach:10,
 cams:[[282,452,222],[732,250,180],[68,48,42],[732,452,215],[732,48,140],[512,48,138],[68,452,-45],[492,452,222],[68,228,20]],
 zones:[[60,40,740,460]],solid:[],
 walls:[[60,40,740,40],[740,40,740,460],[740,460,60,460],[60,460,60,40],[60,220,196,220],[246,220,416,220],[466,220,556,220],[606,220,740,220],[290,280,326,280],[376,280,636,280],[686,280,740,280],[290,40,290,220],[290,280,290,460],[520,40,520,220],[500,280,500,460]],
 see:[[160,408,'შესასვლელი','Way in','u'],[480,252,'დერეფანი','Corridor'],[170,140,'სამუშაო ოთახი','Work room'],[404,140,'შეხვედრები','Meetings'],[632,140,'ბუღალტერია','Accounts'],[620,372,'სერვერი','Server']],
 art:'<path class="fl" d="M118 460h84v60h-84z"/><path class="ob" d="M86 70h70v30H86zM184 70h70v30h-70zM86 168h70v30H86zM340 100h128v26H340zM556 70h70v30h-70zM650 170h66v28h-66zM214 316h30v96h-30zM316 420h150v26H316zM532 330h28v100h-28zM680 330h28v100h-28z"/>',
 top:'<path class="wl" d="M130 460H60V40H740V460H190M60 220H196M246 220H416M466 220H556M606 220H740M290 280H326M376 280H636M686 280H740M290 40V220M290 280V460M520 40V220M500 280V460"/><path class="dr" d="M130 460a60 60 0 0 1 60-60v60M196 220a50 50 0 0 1 50-50v50M416 220a50 50 0 0 1 50-50v50M556 220a50 50 0 0 1 50-50v50M326 280a50 50 0 0 0 50 50v-50M636 280a50 50 0 0 0 50 50v-50"/>'},
entrance:{m:60,reach:8,
 cams:[[395,58,90],[474,350,125],[188,58,45],[612,332,235],[316,350,130],[188,332,-45]],
 zones:[[180,50,620,340],[180,340,620,470]],solid:[],
 walls:[[180,50,620,50],[620,50,620,340],[620,340,432,340],[358,340,180,340],[180,340,180,50],[180,150,290,150],[290,150,290,126],[290,76,290,50]],
 see:[[395,288,'კარი შიგნიდან','Door, inside','u'],[395,404,'კარი გარედან','Door, outside','r'],[318,102,'ლიფტი','Lift','r'],[548,150,'კიბე','Stairs'],[236,102,'კაბინა','Lift cabin'],[232,462,'ეზოს მხარე','Yard side','r']],
 art:'<path class="fl" d="M340 340h110v180H340z"/><path class="ln" d="M500 62V190M516 62V190M532 62V190M548 62V190M564 62V190M580 62V190M596 62V190M500 190h120"/><path class="ob" d="M40 372h104v50H40zM40 440h104v50H40z"/><g class="gr"><circle cx="694" cy="410" r="28"/><circle cx="742" cy="446" r="18"/></g>',
 top:'<path class="wl" d="M358 340H180V50H620V340H432M180 150H290V126M290 76V50"/><path class="dr" d="M358 340a74 74 0 0 1 74-74v74M180 226h-10v56h10M620 226h10v56h-10"/><path class="gt" d="M290 76v50"/>'}
};
/* C: the chosen set (place, cameras with direction, days), prices and texts, shared by every page */
{
const $=K.$,$$=K.$$,nb='\u00a0',C=window.C={},root=document.documentElement.dataset.root||'';
C.PL={yard:['სახლი ეზოთი','House with a yard',190,30,4],shop:['მაღაზია','Shop',150,15,4],office:['ოფისი','Office',150,20,5],entrance:['სადარბაზო','Entrance hall',150,15,2]};
C.name=p=>K.t(C.PL[p][0],C.PL[p][1]);
C.nf=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,nb);
/* sample prices: camera, fitting, cable, recorder, disk */
C.calc=(p,c,d)=>{const[,,cam,m]=C.PL[p],gb=c*d*21,k=[[1,190],[2,270],[4,420],[8,820]].find(x=>gb<=x[0]*1000),n=c<=4?[4,260]:c<=8?[8,390]:[16,690],t=c*(cam+70+m*2)+n[1]+k[1],r=x=>Math.floor(x/10+.5)*10;
 return{lo:r(t*.92),hi:r(t*1.1),disk:k[0],nvr:n[0],m:c*m,days:c<=4?1:2,rows:[c*cam,c*70,c*m*2,n[1],k[1]]}};
C.range=q=>C.nf(q.lo)+'–'+C.nf(q.hi)+nb+'₾';
C.cams=c=>c+nb+K.t('კამერა',c===1?'camera':'cameras');
C.rec=d=>K.t('ჩანაწერი '+d+nb+'დღე',d+nb+'days of recording');
C.work=n=>K.t(n+nb+'სამუშაო დღე',n+nb+(n===1?'working day':'working days'));

/* state: from the address, else from this visit, else the usual shop */
const u=new URLSearchParams(location.search);let s=null;try{s=JSON.parse(sessionStorage.getItem('kam')||'null')}catch(e){}
const preset=(p,n)=>P[p].cams.slice(0,n).map((c,i)=>({i,a:c[2]}));
const P=C.P=window.PLANS;
C.max=()=>P[S.p].cams.length;
const S=C.S={p:'yard',d:14,on:null,set:false};
if(s&&P[s.p]&&Array.isArray(s.on)){S.p=s.p;S.d=s.d;S.on=s.on.filter(o=>P[s.p].cams[o.i]);S.set=!!s.set}
if(P[u.get('p')]){S.p=u.get('p');S.d=[7,14,30].includes(+u.get('d'))?+u.get('d'):14;S.on=preset(S.p,K.clamp(parseInt(u.get('c'))||C.PL[S.p][4],1,P[S.p].cams.length));S.set=true}
if(!S.on)S.on=preset(S.p,C.PL[S.p][4]);
Object.defineProperty(S,'c',{get:()=>S.on.length});
const subs=[];C.sub=f=>{subs.push(f);K.onLang(f)};
C.up=()=>{S.set=true;try{sessionStorage.setItem('kam',JSON.stringify({p:S.p,d:S.d,on:S.on,set:true}))}catch(e){}subs.forEach(f=>f())};
C.place=p=>{S.p=p;S.on=preset(p,C.PL[p][4]);C.up()};
C.count=n=>{n=K.clamp(n,1,C.max());while(S.on.length>n)S.on.pop();for(const c of preset(S.p,99))if(S.on.length<n&&!S.on.some(o=>o.i===c.i))S.on.push(c);C.up()};
C.days=d=>{S.d=d;C.up()};
C.now=()=>C.calc(S.p,S.c,S.d);
C.line=()=>C.name(S.p)+', '+C.cams(S.c)+', '+C.rec(S.d);

/* controls: radio groups data-in="p|d" and steppers, as many as a page needs, always in step with each other */
$$('[data-in]').forEach((box,n)=>{const k=box.dataset.in;if(!['p','d'].includes(k))return;
 const list=k==='p'?Object.keys(C.PL):[7,14,30];
 box.innerHTML=list.map(v=>`<label><input type="radio" name="${k}${n}" value="${v}"><span></span></label>`).join('');
 box.addEventListener('change',e=>k==='p'?C.place(e.target.value):C.days(+e.target.value));
 C.sub(()=>$$('label',box).forEach((l,i)=>{const v=list[i];$('span',l).textContent=k==='p'?C.name(v):v+nb+K.t('დღე','days');$('input',l).checked=String(S[k])===String(v)}))});
$$('.stp').forEach(b=>{b.addEventListener('click',e=>{const x=e.target.closest('button');if(x)C.count(S.c+ +x.dataset.z)});
 C.sub(()=>{$('output',b).textContent=S.c;$('[data-z="-1"]',b).disabled=S.c<=1;$('[data-z="1"]',b).disabled=S.c>=C.max()})});

/* live texts */
C.sub(()=>{const q=C.now(),T={price:C.range(q),line:C.line(),time:C.work(q.days),cams:C.cams(S.c),rec:C.rec(S.d),place:C.name(S.p)};
 $$('[data-v]').forEach(e=>e.textContent=T[e.dataset.v]);
 $$('[data-bill]').forEach(t=>{const N=[[K.t('კამერები ღამის ხედვით','Cameras with night vision'),S.c+nb+K.t('ცალი','pcs')],[K.t('მონტაჟი და გამართვა','Fitting and setup'),C.work(q.days)],[K.t('კაბელი არხით','Cable in trunking'),q.m+nb+K.t('მეტრამდე','m or less')],[K.t('ჩამწერი','Recorder'),q.nvr+nb+K.t('არხი','channels')],[K.t('დისკი','Disk'),q.disk+nb+K.t('ტბ','TB')+', '+C.rec(S.d)]];
  t.innerHTML=N.map((r,i)=>`<tr><th scope="row">${r[0]}<small>${r[1]}</small></th><td>${C.nf(q.rows[i])}${nb}₾</td></tr>`).join('')});
 $$('[data-sum]').forEach(e=>{const[p,c,d]=e.dataset.sum.split(' ');const r=C.calc(p,+c,+d);e.textContent=e.dataset.full!==undefined?C.range(r):K.t(C.nf(r.lo)+nb+'₾-დან','from '+C.nf(r.lo)+nb+'₾')});
 $$('.set').forEach(e=>e.hidden=!S.set);$$('.noset').forEach(e=>e.hidden=S.set)});

/* menu and header */
const mn=$('.menu'),mb=$('.mbtn');
if(mn){mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
 mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('.x,a'))mn.close()});matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()})}
}
/* the plan from above: true lines of sight against walls and shelves */
{
const $=K.$,$$=K.$$,W=800,H=520,FOV=90,RAD=Math.PI/180;
const segs=P=>P._s||(P._s=[...P.walls,...P.solid.flatMap(([a,b,c,d])=>[[a,b,c,b],[c,b,c,d],[c,d,a,d],[a,d,a,b]])]);
/* how far one ray gets */
const ray=(P,x,y,a,R)=>{const dx=Math.cos(a),dy=Math.sin(a);let t=R;for(const[x1,y1,x2,y2]of segs(P)){const ex=x2-x1,ey=y2-y1,q=dx*ey-dy*ex;if(Math.abs(q)<1e-9)continue;const u=((x1-x)*ey-(y1-y)*ex)/q,v=((x1-x)*dy-(y1-y)*dx)/q;if(u>.5&&u<t&&v>=-.001&&v<=1.001)t=u}return t};
const cone=(P,x,y,d)=>{const R=P.reach*P.m,A=[];for(let k=-FOV/2;k<=FOV/2+.01;k+=.75)A.push((d+k)*RAD);
 for(const[x1,y1,x2,y2]of segs(P))for(const[px,py]of[[x1,y1],[x2,y2]]){const b=Math.atan2(py-y,px-x);for(const e of[-.0006,.0006]){let z=b+e-d*RAD;z=Math.atan2(Math.sin(z),Math.cos(z));if(Math.abs(z)<=FOV/2*RAD)A.push(d*RAD+z)}}
 return'M'+x+' '+y+A.sort((p,q)=>p-q).map(a=>{const t=ray(P,x,y,a,R);return'L'+(x+Math.cos(a)*t).toFixed(1)+' '+(y+Math.sin(a)*t).toFixed(1)}).join('')+'Z'};
const sees=(P,x,y,d,px,py)=>{const l=Math.hypot(px-x,py-y);if(l>P.reach*P.m)return false;let z=Math.atan2(py-y,px-x)-d*RAD;z=Math.atan2(Math.sin(z),Math.cos(z));return Math.abs(z)<=FOV/2*RAD&&ray(P,x,y,Math.atan2(py-y,px-x),l)>=l-1};
const inR=(r,x,y)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3];
const grid=P=>{if(P._g)return P._g;const g=[];for(let x=10;x<W;x+=16)for(let y=10;y<H;y+=16)if(P.zones.some(r=>inR(r,x,y))&&!P.solid.some(r=>inR(r,x,y)))g.push([x,y]);return P._g=g};
/* result(p,on): which points are seen, share of the floor that is seen */
C.result=(p,on)=>{const P=C.P[p],L=on.map(o=>[P.cams[o.i][0],P.cams[o.i][1],o.a]),see=(x,y)=>L.some(c=>sees(P,c[0],c[1],c[2],x,y)),g=grid(P);
 return{pts:P.see.map(q=>[K.t(q[2],q[3]),see(q[0],q[1])]),share:Math.round(g.filter(q=>see(q[0],q[1])).length/g.length*100)}};

/* svg of a plan; the same drawing is used for the small fixed plans on the work page */
C.svg=(p,on)=>{const P=C.P[p],r=C.result(p,on),z=P.zones.map(([a,b,c,d])=>`<path d="M${a} ${b}H${c}V${d}H${a}Z"/>`).join(''),D=on.map(o=>cone(P,P.cams[o.i][0],P.cams[o.i][1],o.a)),id='z'+p+Math.random().toString(36).slice(2,7);
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${K.t('გეგმა ზემოდან: ','Plan from above: ')}${C.name(p)}, ${K.t('ჩანს','covered')} ${r.share}%"><g class="fz">${z}</g><g class="s1">${D.map(d=>`<path d="${d}"/>`).join('')}</g>${P.art}<g class="s2">${D.map(d=>`<path d="${d}"/>`).join("")}</g>${P.top}<g class="pt">${P.see.map((q,i)=>`<g class="${r.pts[i][1]?'y':'n'}"><circle cx="${q[0]}" cy="${q[1]}" r="7"/><text x="${q[0]+(q[4]==="r"?17:0)}" y="${q[1]}" ${q[4]==="r"?`style="text-anchor:start" dy=".34em"`:q[4]==="u"?`dy="-.95em"`:`dy="1.75em"`}>${K.t(q[5]||q[2],q[6]||q[3])}</text></g>`).join('')}</g></svg>`};

/* the working plan */
$$('.plan[data-live-plan]').forEach(box=>{const cv=$('.cv',box),art=$('.art',box),mk=$('.mk',box),st=$('.say',box);let shown='';
 const pct=(x,y)=>`left:${x/W*100}%;top:${y/H*100}%`,S=C.S;
 const marks=()=>{const P=C.P[S.p];mk.innerHTML=P.cams.map((c,i)=>`<button type="button" class="cm" data-i="${i}" style="${pct(c[0],c[1])}"><i></i><b></b></button>`).join('')};
 const draw=()=>{const P=C.P[S.p];if(shown!==S.p){shown=S.p;marks()}
  art.innerHTML=C.svg(S.p,S.on);
  $$('.cm',mk).forEach((b,i)=>{const n=S.on.findIndex(o=>o.i===i),o=S.on[n];b.classList.toggle('on',n>=0);$('b',b).textContent=n>=0?n+1:'+';b.setAttribute('aria-pressed',n>=0);b.setAttribute('aria-label',n>=0?K.t(`კამერა ${n+1}, მოხსნა. ისრებით მობრუნდება`,`Camera ${n+1}, remove. Arrow keys turn it`):K.t('კამერის დაყენება ამ კუთხეში','Put a camera in this corner'));$('i',b).style.transform=o?`rotate(${o.a}deg)`:''});
  const r=C.result(S.p,S.on),un=r.pts.filter(x=>!x[1]);
  $$('.seen',box).forEach(l=>l.innerHTML=r.pts.map(x=>`<li class="${x[1]?'y':'n'}">${x[0]}<span>${x[1]?K.t('ჩანს','covered'):K.t('არ ჩანს','not covered')}</span></li>`).join(''));
  $$('.share',box).forEach(e=>{$('b',e).textContent=r.share+'%';$('i',e).style.transform=`scaleX(${r.share/100})`});
  if(st)st.textContent=un.length?K.t('ბრმა ზონა: ','Blind spot: ')+un.map(x=>x[0].toLowerCase()).join(', '):K.t('ყველა მნიშვნელოვანი ადგილი ჩანს','Every important point is covered')};
 C.sub(draw);
 const toggle=i=>{const n=S.on.findIndex(o=>o.i===i);if(n>=0){if(S.c<2){L.toast(K.t('ერთი კამერა მაინც უნდა დარჩეს','At least one camera has to stay'));return}S.on.splice(n,1)}else S.on.push({i,a:C.P[S.p].cams[i][2]});C.up()};
 /* tap: on or off. drag: turn */
 let g=null;
 mk.addEventListener('pointerdown',e=>{const b=e.target.closest('.cm');if(!b||e.button)return;const i=+b.dataset.i;g={b,i,x:e.clientX,y:e.clientY,mv:false,o:S.on.find(o=>o.i===i)};b.setPointerCapture(e.pointerId)});
 mk.addEventListener('pointermove',e=>{if(!g||!g.o)return;if(!g.mv&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<8)return;g.mv=true;const r=cv.getBoundingClientRect(),c=C.P[S.p].cams[g.i],x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(Math.hypot(x-c[0],y-c[1])<12)return;const a=Math.round(Math.atan2(y-c[1],x-c[0])/RAD/3)*3;if(a!==g.o.a){g.o.a=a;C.up()}});
 let skip=false;const end=()=>{if(g&&g.mv)skip=true;g=null};mk.addEventListener('pointerup',end);mk.addEventListener('pointercancel',end);
 mk.addEventListener('click',e=>{if(skip){skip=false;return}const b=e.target.closest('.cm');if(b)toggle(+b.dataset.i)});
 mk.addEventListener('keydown',e=>{const b=e.target.closest('.cm'),k={ArrowLeft:-15,ArrowRight:15}[e.key];if(!b||!k)return;const o=S.on.find(o=>o.i===+b.dataset.i);if(!o)return;e.preventDefault();o.a+=k;C.up()});
 const rs=$('.rs',box);if(rs)rs.addEventListener('click',()=>C.place(S.p))});
}
/* fixed plans, forms, small things */
{
const $=K.$,$$=K.$$,val=i=>{const e=$(i);return e?e.value.trim():''};
$$('[data-plan]').forEach(b=>{const[p,c]=b.dataset.plan.split(' '),on=C.P[p].cams.slice(0,+c).map((x,i)=>({i,a:x[2]}));
 K.onLang(()=>{b.innerHTML=C.svg(p,on)+on.map((o,n)=>`<span class="cm on" style="left:${C.P[p].cams[o.i][0]/8}%;top:${C.P[p].cams[o.i][1]/5.2}%"><i style="transform:rotate(${o.a}deg)"></i><b>${n+1}</b></span>`).join('')})});
/* every link to the form focuses the first field */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#ask"],a[href="#f"]');if(!a||!$('#nm'))return;setTimeout(()=>$('#nm').focus({preventScroll:true}),650)});
/* cards and examples on the home page load the plan without leaving */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-take]');if(!a)return;const[p,c,d]=a.dataset.take.split(' ');C.S.p=p;C.S.d=+d;C.S.on=[];C.count(+c)});
/* visit day and time on the contact page */
let when=null;if($('#dy')){const late=L.now().getHours()>=17,tt=()=>{const h=L.now().getHours()+2,a=L.range(10,20,120),l=dy.offset===0?a.filter(x=>parseInt(x)>=h):a;tm.set(l.length?l:a)};
 const dy=L.days($('#dy'),{start:late?1:0,change:()=>tt()}),tm=L.times($('#tm'),{list:L.range(10,20,120)});tt();when=()=>dy.text+', '+tm.text}
const f=$('#f');if(f)f.addEventListener('submit',e=>{e.preventDefault();if($('#dy'))C.S.set=true;const S=C.S,q=C.now(),r=C.result(S.p,S.on),un=r.pts.filter(x=>!x[1]).map(x=>x[0].toLowerCase());
 K.message({to:K.t('კამერების მონტაჟი','Kamerebis Montazhi'),text:[K.t('გამარჯობა! კამერების დაყენება მინდა და სპეციალისტის მოსვლა მჭირდება.','Hello! I would like cameras installed and need someone to visit.'),
  S.set&&K.t('ობიექტი: ','Place: ')+C.line(),S.set&&K.t('სავარაუდო ფასი საიტიდან: ','Estimate from the website: ')+C.range(q),S.set&&un.length&&K.t('გეგმაზე არ ჩანს: ','Not covered on my plan: ')+un.join(', '),
  when&&K.t('მოსვლის დრო: ','Time of the visit: ')+when(),val('#ad')&&K.t('მისამართი: ','Address: ')+val('#ad'),val('#nt'),val('#nm')+', '+val('#ph')].filter(Boolean).join('\n')})});
}

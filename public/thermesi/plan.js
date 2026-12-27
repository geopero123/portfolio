/* The floor plan: rooms, windows, furniture, radiators in true length, pipe pairs, floor spirals and the boiler. T.Plan(svg,change) */
(function(){
const n=(ka,en)=>[ka,en],L=n('მისაღები','Living room'),B=n('საძინებელი','Bedroom'),K1=n('სამზარეულო','Kitchen'),H=n('ჰოლი','Hall'),Z=n('აბაზანა','Bathroom'),BR=n('საქვაბე','Boiler');
/* room: id, name, [x,y,w,h], rads [[x,y,vertical?,path]], floor [path to the room, corner, vertical first] ; furniture as [x,y,w,h,r] */
const P={
2:{W:640,H:440,a:55,min:30,max:90,boil:[38,412],lab:{k:[24,-2]},
 rooms:[['l',L,[0,0,370,260],[[195,16,0,[[70,410],[70,282],[52,282],[52,16]]]],[[70,410],[70,282],[52,282]],'bl',1,'f'],
  ['b1',B,[370,0,270,260],[[515,16,0,[[70,410],[70,282],[402,282],[402,16]]]],[[70,410],[70,282],[402,282]],'bl',1],
  ['k',K1,[0,260,230,180],[[16,352,1,[[70,410],[70,400],[16,400]]]],[[70,410]],'bl',1,'f'],
  ['z',Z,[450,260,190,180],[[624,350,1,[[70,410],[70,282],[624,282]]]],[[70,410],[70,282],[482,282]],'tl',1,'f']],
 walls:[[370,0,370,260],[0,260,640,260],[230,260,230,440],[450,260,450,440]],doors:[[300,260,0],[430,260,0],[230,370,1],[450,370,1],[340,440,0,1]],
 wins:[[115,0,160,0],[440,0,150,0],[0,300,0,104]],furn:[[96,180,150,54,8,'l'],[530,150,100,92,8,'l','b'],[120,388,100,42,3,'k'],[548,394,82,36,16,'z']]},
3:{W:720,H:460,a:80,min:55,max:130,boil:[38,432],lab:{k:[22,-8],z:[-13,0],b1:[12,0],b2:[12,0]},
 rooms:[['l',L,[0,0,300,250],[[165,16,0,[[70,430],[70,272],[42,272],[42,16]]]],[[70,430],[70,272],[42,272]],'bl',1,'f'],
  ['b1',B,[300,0,210,250],[[415,16,0,[[70,430],[70,272],[332,272],[332,16]]]],[[70,430],[70,272],[332,272]],'bl',1],
  ['b2',B,[510,0,210,250],[[625,16,0,[[70,430],[70,272],[542,272],[542,16]]]],[[70,430],[70,272],[542,272]],'bl',1],
  ['k',K1,[0,250,250,210],[[16,350,1,[[70,430],[70,418],[16,418]]]],[[70,430]],'bl',1,'f'],
  ['z',Z,[590,250,130,210],[[704,350,1,[[70,430],[70,272],[704,272]]]],[[70,430],[70,272],[622,272]],'tl',1,'f']],
 walls:[[300,0,300,250],[510,0,510,250],[0,250,720,250],[250,250,250,460],[590,250,590,460]],doors:[[270,250,0],[372,250,0],[562,250,0],[250,395,1],[590,395,1],[380,460,0,1]],
 wins:[[90,0,150,0],[350,0,130,0],[560,0,130,0],[0,295,0,110]],furn:[[84,172,140,54,8,'l'],[404,148,96,92,8,'b1','b'],[614,148,96,92,8,'b2','b'],[128,408,112,42,3,'k'],[606,414,100,34,16,'z']]},
4:{W:780,H:490,a:110,min:80,max:180,boil:[38,462],lab:{k:[24,0],z:[0,-6],b1:[14,0],b2:[14,0],b3:[-15,0]},
 rooms:[['l',L,[0,0,320,265],[[175,16,0,[[70,460],[70,287],[42,287],[42,16]]]],[[70,460],[70,287],[42,287]],'bl',1,'f'],
  ['b1',B,[320,0,230,265],[[445,16,0,[[70,460],[70,287],[352,287],[352,16]]]],[[70,460],[70,287],[352,287]],'bl',1],
  ['b2',B,[550,0,230,265],[[675,16,0,[[70,460],[70,287],[582,287],[582,16]]]],[[70,460],[70,287],[582,287]],'bl',1],
  ['k',K1,[0,265,240,225],[[16,365,1,[[70,460],[70,446],[16,446]]]],[[70,460]],'bl',1,'f'],
  ['z',Z,[240,370,180,120],[[340,474,0,[[70,460],[70,287],[270,287],[270,474]]]],[[70,460],[70,287],[272,287]],'tl',0,'f'],
  ['b3',B,[610,265,170,225],[[764,375,1,[[70,460],[70,287],[764,287]]]],[[70,460],[70,287],[642,287]],'tl',1]],
 walls:[[320,0,320,265],[550,0,550,265],[0,265,780,265],[240,265,240,490],[610,265,610,490],[240,370,420,370],[420,370,420,490]],doors:[[280,265,0],[395,265,0],[580,265,0],[240,330,1],[350,370,0],[610,330,1],[510,490,0,1]],
 wins:[[95,0,160,0],[380,0,130,0],[610,0,130,0],[0,305,0,120],[780,315,0,120]],furn:[[84,190,150,54,8,'l'],[444,162,96,92,8,'b1','b'],[674,162,96,92,8,'b2','b'],[126,438,106,42,3,'k'],[672,394,98,86,8,'b3','b']]},
h:{W:820,H:500,a:140,min:80,max:300,boil:[282,472],lab:{b3:[-36,6],z:[0,4],b1:[14,0],b2:[14,0]},
 rooms:[['l',L,[0,0,400,270],[[120,16,0,[[318,470],[318,292],[42,292],[42,16]]],[290,16,0,[[318,470],[318,292],[376,292],[376,16]]]],[[318,470],[318,292],[42,292]],'bl',1,'f'],
  ['b1',B,[400,0,210,270],[[515,16,0,[[318,470],[318,292],[432,292],[432,16]]]],[[318,470],[318,292],[432,292]],'bl',1],
  ['b2',B,[610,0,210,270],[[725,16,0,[[318,470],[318,292],[642,292],[642,16]]]],[[318,470],[318,292],[642,292]],'bl',1],
  ['k',K1,[0,270,260,230],[[16,390,1,[[318,470],[318,292],[16,292]]]],[[318,470],[318,292],[228,292]],'tr',1,'f'],
  ['z',Z,[370,350,170,150],[[470,484,0,[[318,470],[318,292],[400,292],[400,484]]]],[[318,470],[318,292],[402,292]],'tl',0,'f'],
  ['b3',B,[540,350,280,150],[[690,484,0,[[318,470],[318,292],[572,292],[572,484]]]],[[318,470],[318,292],[572,292]],'tl',0]],
 walls:[[400,0,400,270],[610,0,610,270],[0,270,820,270],[260,270,260,500],[540,350,540,500],[260,350,820,350],[370,350,370,500]],doors:[[330,270,0],[480,270,0],[690,270,0],[260,325,1],[500,350,0],[620,350,0],[286,350,0],[340,500,0,1]],
 wins:[[60,0,120,0],[230,0,120,0],[450,0,130,0],[660,0,130,0],[0,330,0,120],[630,500,120,0]],furn:[[96,192,170,56,8,'l'],[504,166,96,92,8,'b1','b'],[714,166,96,92,8,'b2','b'],[90,448,150,42,3,'k'],[722,362,88,88,8,'b3','b']]}};
T.P=P;
/* a line with square corners, moved sideways by d (left of the way is minus) */
const off=(p,d)=>{const q=p.filter((v,i)=>!i||v[0]!==p[i-1][0]||v[1]!==p[i-1][1]);const nm=i=>{const x=Math.sign(q[i+1][0]-q[i][0]),y=Math.sign(q[i+1][1]-q[i][1]);return[-y*d,x*d]};
 return q.map((v,i)=>{const a=i?nm(i-1):nm(0),b=i<q.length-1?nm(i):a;return i&&i<q.length-1&&(a[0]!==b[0]||a[1]!==b[1])?[v[0]+a[0]+b[0],v[1]+a[1]+b[1]]:[v[0]+a[0],v[1]+a[1]]})};
const round=(p,r)=>p.map((v,i)=>{if(!i)return`M${v[0]} ${v[1]}`;if(i===p.length-1)return`L${v[0]} ${v[1]}`;const a=p[i-1],b=p[i+1],l=(u)=>Math.abs(u[0]-v[0])+Math.abs(u[1]-v[1]),t=(u,k)=>{const m=l(u)||1;return[v[0]+(u[0]-v[0])/m*k,v[1]+(u[1]-v[1])/m*k]},k1=Math.min(r,l(a)/2),k2=Math.min(r,l(b)/2),s=t(a,k1),e=t(b,k2);return`L${s[0]} ${s[1]}Q${v[0]} ${v[1]} ${e[0]} ${e[1]}`}).join('');
/* spiral from a corner to the middle; pitch g */
const spiral=([x,y,w,h],c,vert,g=20)=>{const l=x+32,t=y+22,r=x+w-32,b=y+h-22,fx=c[1]==='r',fy=c[0]==='b';let a0=0,c0=0,a1=vert?b-t:r-l,c1=vert?r-l:b-t;const o=[[0,0]],k=g*.6;
 for(;;){o.push([a1,c0]);c0+=g;if(c1-c0<k-g)break;o.push([a1,c1]);a1-=g;if(a1-a0<k)break;o.push([a0,c1]);c1-=g;if(c1-c0<k)break;o.push([a0,c0]);a0+=g;if(a1-a0<k)break}
 return o.map(([u,v])=>{const X=vert?v:u,Y=vert?u:v;return[fx?r-X:l+X,fy?b-Y:t+Y]})};
T.geo={off,round,spiral};
T.Plan=(svg,change)=>{let key,sys='r',area=80,w=0,offR=new Set(),old=0;
 const E=K.esc,share=()=>{const p=P[key],A=r=>r[2][2]*r[2][3],all=p.rooms.reduce((s,r)=>s+A(r),0),on=p.rooms.filter(r=>!offR.has(r[0]));return{all,on,f:on.reduce((s,r)=>s+A(r),0)/all,A}};
 const st=()=>{const s=share();return{h:key==='h'?'house':'mid',w,a:Math.max(1,Math.round(area*s.f)),s:sys,n:old,rooms:key,off:[...offR]}};
 const sections=q=>{const s=share(),L=s.on.filter(r=>sys==='r'||!r[6]),T0=L.reduce((x,r)=>x+s.A(r),0);if(!L.length||!q.sec)return{};let raw=L.map(r=>[r[0],q.sec*s.A(r)/T0]),o={},left=q.sec;raw.forEach(([i,v])=>{o[i]=Math.floor(v);left-=o[i]});raw.sort((a,b)=>b[1]%1-a[1]%1).forEach(([i])=>{if(left>0){o[i]++;left--}});return o};
 const draw=(fresh)=>{const p=P[key],q=T.calc(st()),sec=sections(q),u=Math.sqrt(p.W*p.H/area),m=20;svg.setAttribute('viewBox',`-5 -6 ${p.W+10} ${p.H+46}`);
  let g=`<rect class="fl" width="${p.W}" height="${p.H}"/>`;
  p.rooms.forEach(r=>{const[x,y,W,H2]=r[2],on=!offR.has(r[0]);g+=`<rect class="rm${on?' on':''}" x="${x}" y="${y}" width="${W}" height="${H2}"/>`});
  p.furn.forEach(f=>{const rr=p.rooms.find(r=>r[0]===f[5]);if(!offR.has(f[5])&&(sys==='f'||(sys==='b'&&rr[6])))return;g+=`<rect class="fu" x="${f[0]}" y="${f[1]}" width="${f[2]}" height="${f[3]}" rx="${f[4]}"/>`;if(f[6])g+=`<rect class="pi" x="${f[0]+f[2]-28}" y="${f[1]+7}" width="20" height="${f[3]/2-11}" rx="5"/><rect class="pi" x="${f[0]+f[2]-28}" y="${f[1]+f[3]/2+4}" width="20" height="${f[3]/2-11}" rx="5"/>`});
  let sup='',ret='',rad='';
  p.rooms.forEach(r=>{if(offR.has(r[0]))return;const fl=sys==='f'||(sys==='b'&&r[6]);
   if(fl){const sp=spiral(r[2],r[4],r[5]),c=[...r[3].f.slice(0,-1),r[3].f.at(-1)],last=c.at(-1),s0=sp[0],j=last[0]!==s0[0]&&last[1]!==s0[1]?[[s0[0],last[1]]]:[],full=[...c,...j,...sp];const cl=clean(full),a=off(cl,-5),b=off(cl,5);sup+=`<path pathLength="1" d="${round(a,9)}L${b.at(-1)}"/>`;ret+=`<path pathLength="1" d="${round(b,9)}"/>`;return}
   r[3].forEach((d,i)=>{const nS=Math.round((sec[r[0]]||0)*(i+1)/r[3].length)-Math.round((sec[r[0]]||0)*i/r[3].length),len=Math.max(26,Math.min(nS*.08*u,d[2]?r[2][3]-70:r[2][2]-84)),e=d[2]?(d[3].at(-1)[1]>d[1]?d[1]+len/2:d[1]-len/2):(d[3].at(-1)[0]>d[0]?d[0]+len/2:d[0]-len/2),pt=clean([...d[3],d[2]?[d[0],e]:[e,d[1]]]);
    sup+=`<path pathLength="1" d="${round(off(pt,-5),9)}"/>`;ret+=`<path pathLength="1" d="${round(off(pt,5),9)}"/>`;
    const a=d[2]?[d[0]-9,d[1]-len/2,18,len]:[d[0]-len/2,d[1]-9,len,18];rad+=`<rect class="ra" x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="3"/>`;const k=Math.max(2,Math.min(nS,24));let ln='';for(let z=1;z<k;z++)ln+=d[2]?`M${a[0]+3} ${a[1]+len*z/k}h12`:`M${a[0]+len*z/k} ${a[1]+3}v12`;rad+=`<path class="rl" d="${ln}"/>`})});
  const [bx,by]=p.boil;
  g+=`<g class="ret${fresh?' go':''}">${ret}</g><g class="sup${fresh?' go':''}">${sup}</g>${rad}`;
  let wl='';p.walls.forEach(v=>wl+=`M${v[0]} ${v[1]}L${v[2]} ${v[3]}`);g+=`<path class="wi" d="${wl}"/>`;
  p.doors.forEach(d=>{if(d[3]===undefined)g+=`<path class="do" d="${d[2]?`M${d[0]} ${d[1]-24}v48`:`M${d[0]-24} ${d[1]}h48`}"/>`});
  g+=`<rect class="wo" width="${p.W}" height="${p.H}"/>`;const ed=p.doors.find(d=>d[3]===1);g+=`<path class="do out" d="M${ed[0]-26} ${ed[1]}h52"/>`;
  p.wins.forEach(v=>{g+=`<path class="wn" d="M${v[0]} ${v[1]}l${v[2]} ${v[3]}"/><path class="wm" d="M${v[0]} ${v[1]}l${v[2]} ${v[3]}"/>`});
  /* pipes pass through walls: draw them again thinly above the inner walls */
  g+=`<g class="bo"><rect x="${bx}" y="${by-14}" width="76" height="34" rx="5"/><text x="${bx+38}" y="${by+9}">${q.b}${T.nb}${T.kw()}</text></g>`;
  p.rooms.forEach(r=>{const[x,y,W,H2]=r[2],on=!offR.has(r[0]),nm=K.t(...r[1]),a=Math.round(area*r[2][2]*r[2][3]/(p.W*p.H)),fl=on&&(sys==='f'||(sys==='b'&&r[6])),sub=on?(fl?K.t('თბილი იატაკი','warm floor'):(sec[r[0]]||0)+' '+K.t('სექცია','sections')):K.t('გათბობის გარეშე','no heating'),lo=p.lab[r[0]]||[0,0],cx=x+W/2+lo[0],cy=(H2>235&&!fl?y+94:y+H2/2)+lo[1],tw=K.lang==='ka'?Math.max(nm.length*12.4,sub.length*9.2)+14:Math.max(nm.length*10.4,sub.length*8)+14;
   g+=`<g class="tx${on?'':' no'}" role="button" tabindex="0" data-r="${r[0]}" aria-pressed="${on}" aria-label="${E(nm)}, ${a} ${T.m2()}, ${E(sub)}"><rect class="hit" x="${x}" y="${y}" width="${W}" height="${H2}"/><rect class="lb" x="${cx-tw/2}" y="${cy-34}" width="${tw}" height="68" rx="6"/><text class="t1" x="${cx}" y="${cy-14}">${E(nm)}</text><text class="t2" x="${cx}" y="${cy+6}">${a}${T.nb}${T.m2()}</text><text class="t3" x="${cx}" y="${cy+25}">${E(sub)}</text><rect class="pb" x="${cx-46}" y="${cy-24}" width="92" height="46" rx="8"/><text class="pm" x="${cx}" y="${cy+10}">${on?a+T.nb+T.m2():K.t('არა','off')}</text></g>`});
  const mt=u*2;g+=`<g class="sc"><path d="M0 ${p.H+24}v10h${mt}v-10"/><text x="${mt+12}" y="${p.H+38}">2${T.nb}${K.t('მ','m')}</text></g>`;
  const f=document.activeElement?.closest?.('[data-r]')?.dataset.r;svg.innerHTML=g;if(f)svg.querySelector(`[data-r="${f}"]`)?.focus({preventScroll:true});change&&change(st(),q)};
 const clean=p=>{const o=[];p.forEach(v=>{const a=o.at(-1),b=o.at(-2);if(a&&a[0]===v[0]&&a[1]===v[1])return;if(b&&((b[0]===a[0]&&a[0]===v[0])||(b[1]===a[1]&&a[1]===v[1])))o.pop();o.push(v)});return o};
 const tog=e=>{const t=e.target.closest('[data-r]');if(!t)return;const i=t.dataset.r;if(offR.has(i))offR.delete(i);else if(offR.size<P[key].rooms.length-1)offR.add(i);else return L2();draw(true)},L2=()=>window.L.toast(K.t('ერთი ოთახი მაინც უნდა დარჩეს','At least one room has to stay'));
 svg.addEventListener('click',tog);svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(e)}});
 return{set(o){let fresh=false;if(o.key&&o.key!==key){key=o.key;offR.clear();area=o.a||P[key].a;fresh=true}if(o.a)area=K.clamp(o.a,P[key].min,P[key].max);if(o.s&&o.s!==sys){sys=o.s;fresh=true}if('w' in o)w=o.w;if('n' in o)old=o.n;draw(fresh)},draw,get key(){return key},get area(){return area},get state(){return st()},get p(){return P[key]},toggle(i){tog({target:svg.querySelector(`[data-r="${i}"]`)})},isOff:i=>offR.has(i)}};
/* tidy the room lists: r[3]=rads (with .f = path for the floor loop), r[4]=corner, r[5]=vertical first, r[6]=floor in the mixed system */
Object.values(P).forEach(p=>p.rooms=p.rooms.map(r=>{const rads=r[3];rads.f=r[4];return[r[0],r[1],r[2],rads,r[5],r[6],r[7]==='f']}));
})();

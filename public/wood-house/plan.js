/* floor plans drawn to scale from the same numbers as the 3D house; and the request form */
{const $=K.$,T=K.t,E=.3,I=.12,n1=v=>T(v.toFixed(1).replace('.',','),v.toFixed(1));
H.num=n1;
H.plan=(el,key,lv,terr,ratio=.62)=>{const p=window.WHP&&WHP[key];if(!p)return;const{L,W}=p,{r,o}=p.v[lv]||p.v[0];terr=terr&&!lv;
  const liv=p.v[0].r[0][2],tx=p.k>1?Math.max(6,liv+1.6):Math.min(L,6.4),td=terr?20/tx+.1:.1,wpx=el.clientWidth||460,V=ratio?Math.max(12.6,L+.1,(W+td+.1)/ratio):Math.max(12.6,L+.1),h=ratio?V*ratio:W+td+.1,k=wpx/V,X=s=>L-s,Y=y=>W-y,f=v=>+v.toFixed(3);
  const ox=(V-L)/2,oy=(h-W-td)/2;let s='';const R=(c,x,y,w,q,a='')=>s+=`<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(q)}" ${a}/>`,Q=(d,w=1.2,c='pl')=>s+=`<path class="${c}" d="${d}" stroke-width="${f(w/k)}"/>`;
  if(terr){R('pd',X(tx),W+.03,tx,td-.1,`stroke-width="${f(1/k)}"`);let d='';for(let y=.6;y<td-.2;y+=.6)d+=`M${f(X(tx))} ${f(W+y)}h${f(tx)}`;s+=`<path d="${d}" fill="none" stroke="#dcc190" stroke-width="${f(1/k)}"/>`}
  R('pw',0,0,L,W);const e0=(v,m)=>v<.001||Math.abs(v-m)<.001?E:I/2;
  const N=r.map(([n,a,b,c,d,q])=>({n,q,a,b,c,d,x:X(b)+e0(b,L),y:Y(d)+e0(d,W),w:b-a-e0(a,L)-e0(b,L),h:d-c-e0(c,W)-e0(d,W)}));N.forEach(m=>R('pf',m.x,m.y,m.w,m.h));
  /* doors between rooms */
  const way=['corridor','landing','hall','stairs','living'];N.forEach(m=>{if(m.n==='living')return;const c=N.filter(z=>z!==m&&way.includes(z.n)&&way.indexOf(z.n)<(way.includes(m.n)&&m.n!=='living'?way.indexOf(m.n)+9:9)).sort((a,b)=>way.indexOf(a.n)-way.indexOf(b.n));
    for(const z of c){if(way.includes(m.n)&&way.indexOf(z.n)<way.indexOf(m.n))continue;
      if(Math.abs(z.b-m.a)<.01||Math.abs(z.a-m.b)<.01){const lo=Math.max(z.c,m.c),hi=Math.min(z.d,m.d);if(hi-lo<1)continue;const x=X(Math.abs(z.b-m.a)<.01?m.a:m.b),y=Y(m.n==='bath'?lo+1.25:hi-(hi===W?.45:.2)),sg=Math.abs(z.b-m.a)<.01?-1:1;R('pf',x-.07,y,.14,.8);Q(`M${f(x)} ${f(y)}h${sg*.8}a.8 .8 0 0 ${sg<0?0:1} ${-sg*.8} .8`);break}
      if(Math.abs(z.d-m.c)<.01||Math.abs(z.c-m.d)<.01){const lo=Math.max(z.a,m.a),hi=Math.min(z.b,m.b);if(hi-lo<1)continue;const up=Math.abs(z.d-m.c)<.01,y=Y(up?m.c:m.d),x=X(lo+1.02),sg=up?-1:1;R('pf',x,y-.07,.8,.14);Q(`M${f(x)} ${f(y)}v${sg*.8}a.8 .8 0 0 ${sg<0?1:0} .8 ${-sg*.8}`);break}}});
  /* furniture */
  N.forEach(m=>{const{x,y,w,h:q}=m;let lx=x+w/2,ly=y+q/2;
    if(m.n==='living'){const kw=Math.min(3.2,w-1.4);Q(`M${f(x+.3)} ${f(y+.6)}h${f(kw)}v-.6M${f(x+.3+kw*.35)} ${f(y+.12)}h.55v.36h-.55zM${f(x+.3)} ${f(y)}v.6`);const cx=x+w*.36,cy=y+q*.42;Q(`M${f(cx-.8)} ${f(cy-.4)}h1.6v.8h-1.6z`);[-.45,.45].forEach(d=>[-1,1].forEach(u=>Q(`M${f(cx+d-.2)} ${f(cy+u*.5+(u<0?-.36:0))}h.4v.36h-.4z`)));Q(`M${f(x+w-1)} ${f(y+q*.36)}h.85v2h-.85zM${f(x+w-.4)} ${f(y+q*.36)}v2`);ly=y+q-1.05}
    else if(m.n==='bed'||m.n==='office'&&0){const v=w>q*1.25&&w>2.9,bw=Math.min(1.6,(v?q:w)-.5);if(bw>.8){const top=m.d>W-.01||m.c>.01;if(v){Q(`M${f(x)} ${f(y+(q-bw)/2)}h2v${f(bw)}h-2zM${f(x+.12)} ${f(y+(q-bw)/2+.12)}h.4v${f(bw-.24)}h-.4z`);lx=x+2+(w-2)/2}else{const by=top?y:y+.05,bx=x+(w-bw)/2;Q(`M${f(bx)} ${f(by)}h${f(bw)}v2h${f(-bw)}zM${f(bx+.12)} ${f(by+.12)}h${f(bw-.24)}v.4h${f(.24-bw)}z`);ly=q>3.1?by+2+(q-2)/2:by+1.3}}}
    else if(m.n==='bath'){const sh=Math.min(.95,w-.7);Q(`M${f(x+w-sh)} ${f(y)}v.95h${f(sh)}M${f(x+w-sh)} ${f(y+.95)}L${f(x+w)} ${f(y)}M${f(x+.12)} ${f(y)}h.42v.2h-.42zM${f(x+.13)} ${f(y+.2)}v.22a.2 .24 0 0 0 .4 0v-.22`);ly=y+Math.max(1.5,q*.62)}
    else if(m.n==='stairs'||m.n==='landing'){const sw=.95,ln=Math.min(q-.9,3);let d='';for(let i=0;i<=ln;i+=.25)d+=`M${f(x)} ${f(y+i)}h${sw}`;Q(d+`M${f(x+sw)} ${f(y)}v${f(ln)}M${f(x+sw/2)} ${f(y+ln)}V${f(y+.2)}m-.14 .2l.14-.2l.14 .2`);lx=x+sw+(w-sw)/2}
    if(m.w*k>30)s+=`<text class="pt" x="${f(lx)}" y="${f(ly+5/k)}" style="font-size:${f(15.5/k)}px">${n1(m.q)}</text>`});
  /* windows and doors in the outer walls */
  o.forEach(([w,a,b,kd])=>{const c=kd==='d'?'pf':'pg',st=`stroke-width="${f(1.5/k)}"`;if(w==='F'||w==='B'){const y=w==='F'?W-E:0;R('pf',X(b),y,b-a,E);if(kd==='d'){const yy=w==='F'?W-E:E,g=w==='F'?-1:1;Q(`M${f(X(b))} ${f(yy)}v${f(g*(b-a))}a${f(b-a)} ${f(b-a)} 0 0 ${g<0?1:0} ${f(b-a)} ${f(-g*(b-a))}`)}else R(c,X(b),y+.1,b-a,.1,st)}
    else{const x=w==='R'?L-E:0;R('pf',x,Y(b),E,b-a);R(c,x+.1,Y(b),.1,b-a,st)}});
  el.innerHTML=`<svg viewBox="${f(-ox)} ${f(-oy)} ${f(V)} ${f(h)}" role="img" aria-label="${T('სახლის გეგმა','Floor plan')}: ${key.split('-')[1]} ${T('მ²','m²')}">${s}</svg>`};
H.rooms=key=>{const p=WHP[key],a=p.v.flatMap(v=>v.r),c=n=>a.filter(x=>x[0]===n).length;return{bed:p.b,bath:c('bath'),liv:a[0][5]}};
H.roomsay=key=>{const m=H.rooms(key);return T(`მისაღები სამზარეულოთი ${n1(m.liv)} მ², ${m.bed} საძინებელი, ${m.bath} აბაზანა`,`Living room with kitchen ${n1(m.liv)} m², ${m.bed} bedroom${m.bed>1?'s':''}, ${m.bath} bathroom${m.bath>1?'s':''}`)};
/* the request */
const f=$('#f');if(f){const days=L.days($('#days'),{start:1,count:10,skip:[0]}),ok=$('.ok',f),bad=(i,b)=>{const p=i.closest('.f');p.classList.toggle('bad',b);i.setAttribute('aria-invalid',b);$('em',p).hidden=!b};
  /* six days, without Sundays, 1, 2 and 7 January */
  K.onLang(()=>{const d=L.now();let n=0;K.$$('#days label').forEach(l=>{do d.setDate(d.getDate()+1);while(d.getDay()===0);const off=d.getMonth()===0&&[1,2,7].includes(d.getDate());if(off||n>5)l.remove();else n++})});
  const good={name:v=>v.trim().length>1,tel:v=>v.replace(/\D/g,'').replace(/^995/,'').length>=9};
  ['name','tel'].forEach(n=>f[n].addEventListener('input',()=>{if(f[n].closest('.f').classList.contains('bad')&&good[n](f[n].value))bad(f[n],false)}));f.addEventListener('input',()=>ok.hidden=true);
  f.addEventListener('submit',e=>{e.preventDefault();const w=['name','tel'].filter(n=>{const b=!good[n](f[n].value);bad(f[n],b);return b});if(w.length){f[w[0]].focus();return}
    const x=[T('გამარჯობა! ნაკვეთზე ვიზიტის დაჯავშნა მინდა.','Hello! I would like to book a visit to my plot.'),T('დღე: ','Day: ')+L.date(days.date)];if(f.place.value.trim())x.push(T('ნაკვეთი: ','Plot: ')+f.place.value.trim());
    x.push(T('სახლი: ','House: ')+H.say(),T('ფასი საიტზე: ','Price on the site: ')+H.range()+', '+H.weeks()+T(' კვირა',' weeks'),T('სახელი: ','Name: ')+f.name.value.trim(),T('ტელეფონი: ','Phone: ')+f.tel.value.trim());
    ok.hidden=false;ok.textContent=T(`მოთხოვნა მზადაა: ${L.date(days.date)}. რეალურ საიტზე იმავე დღეს დაგირეკავენ და საათს შეგითანხმებენ.`,`Your request is ready: ${L.date(days.date)}. On the live site you get a call the same day to agree the hour.`);
    K.message({to:'Wood House',text:x.join('\n')})})}
}

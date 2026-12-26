{
const $=K.$,$$=K.$$,T=K.t,BASE=new URL('.',document.currentScript.src).href,NB='\u00a0';
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,NB);
L.status({mon:['10:00','17:00'],tue:['10:00','17:00'],wed:['10:00','17:00'],thu:['10:00','17:00'],fri:['10:00','17:00'],sat:['11:00','17:00'],sun:['10:00','17:00']});
/* phone menu */
const m=$('.menu'),mb=$('.mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});$('.x',m).addEventListener('click',()=>m.close());m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus({preventScroll:true})});
$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()));
/* what can be ordered: sizes, prices and times are samples */
const FB=[['კრემისფერი ქსოვილი','Cream weave',1,'cream'],['ნაცრისფერი ქსოვილი','Grey weave',1,'grey'],['ლურჯი ხავერდი','Blue velvet',2,'petrol'],['მდოგვისფერი ხავერდი','Mustard velvet',2,'mustard'],['მწვანე ხავერდი','Green velvet',2,'green'],['ნატურალური ტყავი','Natural leather',3,'leather']];
const MF=[0,1,1.15,1.7],KN={s:['სწორი დივანი','Straight sofa'],c:['კუთხის დივანი','Corner sofa'],h:['დივანი შეზლონგით','Sofa with a chaise'],a:['სავარძელი','Armchair'],b:['რბილი საწოლი','Upholstered bed'],r:['აღდგენა','Restoration']};
const LR={s:[150,300],c:[220,380],h:[220,340]},IT=[['სკამი','chair',60,90,1],['სავარძელი','armchair',350,480,1],['სამადგილიანი დივანი','three-seat sofa',690,920,3],['კუთხის დივანი','corner sofa',1150,1500,5]];
const isS=o=>'sch'.includes(o.k),r10=x=>Math.round(x/10)*10;
const cost=o=>{const f=MF[FB[o.fb][2]];if(o.k==='r'){const i=IT[o.it];return[r10(i[2]*f+o.fo*55*i[4]),r10(i[3]*f+o.fo*90*i[4])]}
  let p;if(o.k==='a')p=(690*f+o.lg)*o.n;else if(o.k==='b')p=(1490+(o.w-140)*6.6)*f+260*o.st;
  else p=({s:250+5.2*o.l,c:350+5.2*(o.l+o.l2-o.d),h:670+5.2*o.l}[o.k]+{85:0,95:60,105:130}[o.d]+380*o.z)*f+35*o.cu+o.lg;return[r10(p*.94),r10(p*1.08)]};
const weeks=o=>{if(o.k==='r')return[T('2-3 დღეში','in 2 to 3 days'),T('1 კვირაში','in 1 week'),T('1-2 კვირაში','in 1 to 2 weeks'),T('2 კვირაში','in 2 weeks')][o.it];const a=('ch'.includes(o.k)?4:3)+(FB[o.fb][2]===3?1:0);return T(`${a}-${a+1} კვირაში`,`in ${a} to ${a+1} weeks`)};
const range=c=>`${nf(c[0])}–${nf(c[1])}${NB}₾`,cm=n=>n+NB+T('სმ','cm'),fab=o=>T(FB[o.fb][0],FB[o.fb][1].toLowerCase()),nm=o=>T(...KN[o.k]);
const words=o=>(isS(o)?[nm(o)+', '+(o.k==='c'?`${o.l} × ${cm(o.l2)}`:o.k==='h'?`${o.l} × ${cm(165)}`:`${o.l} × ${cm(o.d)}`),fab(o),o.k!=='s'&&o.d!==95?T('სიღრმე ','depth ')+cm(o.d):'',o.z?T('გასაშლელი','fold-out'):'',o.cu?o.cu+T(' ბალიში',' cushions'):'',o.lg?T('ლითონის ფეხები','metal legs'):'']
  :o.k==='a'?[nm(o)+', '+o.n+T(' ცალი',o.n>1?' pieces':' piece'),fab(o),o.lg?T('ლითონის ფეხები','metal legs'):'']:o.k==='b'?[nm(o)+`, ${o.w} × ${cm(200)}`,fab(o),o.st?T('თეთრეულის ყუთით','with a storage box'):'']
  :[nm(o)+' ('+T(IT[o.it][0],IT[o.it][1])+')',fab(o),o.fo?T('ღრუბლის შეცვლით','with new foam'):'']).filter(Boolean).join(', ');
const pr=new URLSearchParams(location.search),snap=(v,a,b)=>Math.min(b,Math.max(a,Math.round(v/5)*5));
const read=()=>{const i=(k,d)=>{const v=parseInt(pr.get(k),10);return Number.isFinite(v)?v:d},one=(k,a,d)=>a.includes(i(k,d))?i(k,d):d,k=KN[pr.get('k')]?pr.get('k'):'s',R=LR[k]||LR.s,l=snap(i('l',{s:220,c:280,h:250}[k]||220),...R);
  return{k,l,l2:snap(i('l2',200),160,280),d:one('d',[85,95,105],95),z:one('z',[0,1],0),cu:one('cu',[0,2,4],0),lg:one('lg',[0,60],0),fb:one('fb',[0,1,2,3,4,5],1),n:one('n',[1,2],1),w:one('w',[140,160,180,200],160),st:one('st',[0,1],0),it:one('it',[0,1,2,3],1),fo:one('fo',[0,1],0),wl:snap(i('wl',l+80),Math.max(180,l),500)}};
const query=o=>'?'+['k','fb',...(isS(o)?['l',...(o.k==='c'?['l2']:[]),'wl','d','z','cu','lg']:o.k==='a'?['n','lg']:o.k==='b'?['w','st']:['it','fo'])].map(n=>n+'='+o[n]).join('&');
/* request form; a chosen piece travels into it */
const f=$('#f');let mine=null;
const setMine=o=>{mine=o&&{...o};if(!f)return;$('.mine',f).hidden=!mine;$('.kd',f).hidden=!!mine;if(mine){f.elements.k.value=o.k;$('.mt',f).textContent=words(o);$('.mp',f).textContent=range(cost(o));const a=$('.mch',f);a.href=a.getAttribute('href').split(/[?#]/)[0]+query(o)+'#calc'}};
if(f){
  if($('#calc'))$('.mch',f).addEventListener('click',e=>{e.preventDefault();$('#calc').scrollIntoView()});
  else if(pr.has('fb')&&pr.has('k'))mine=read();else if(KN[pr.get('k')])f.elements.k.value=pr.get('k');
  K.onLang(()=>setMine(mine));
  f.addEventListener('submit',e=>{e.preventDefault();const v=f.elements,g=n=>v[n].value.trim(),w=v.k.options[v.k.selectedIndex].textContent;
    K.message({to:'HomeArt',text:[T('გამარჯობა!','Hello!'),mine?T('მინდა შევუკვეთო: ','I would like to order: ')+words(mine)+'.'+(isS(mine)&&mine.wl?T(` კედელი ${cm(mine.wl)}.`,` The wall is ${cm(mine.wl)}.`):'')+T(' საიტზე სავარაუდო ფასი: ',' Estimate on the site: ')+range(cost(mine))+'.':T('მაინტერესებს: ','I am interested in: ')+w.toLowerCase()+'.',g('note'),T('სახელი: ','Name: ')+g('name'),T('ტელეფონი: ','Phone: ')+g('tel')].filter(Boolean).join('\n')})});
}
/* first screen: kind and size, then the price */
const q=$('#q');
if(q){const k=$('#qk'),v=$('#qv'),J={s:'l',c:'l',h:'l',a:'n',b:'w',r:'it'},mm=a=>()=>a.map(n=>[n,cm(n)]);
  const V={s:mm([160,180,200,220,240,260,280,300]),c:()=>[[240,180],[260,200],[280,200],[300,220],[340,240],[380,280]].map(a=>[a.join('x'),`${a[0]} × ${cm(a[1])}`]),h:mm([220,240,260,280,300,340]),a:()=>[[1,T('1 ცალი','1')],[2,T('2 ცალი','2')]],b:mm([140,160,180,200]),r:()=>IT.map((x,i)=>[i,T(x[0],x[1][0].toUpperCase()+x[1].slice(1))])};
  const D={s:'220',c:'280x200',h:'260',a:'1',b:'160',r:'1'};
  const fill=keep=>{const o=v.value;v.innerHTML=V[k.value]().map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');v.value=keep&&o?o:D[k.value];$('#ql').textContent={s:T('სიგრძე','Length'),c:T('ზომა','Size'),h:T('სიგრძე','Length'),a:T('რაოდენობა','How many'),b:T('სიგანე','Width'),r:T('რა ავეჯია?','Which piece?')}[k.value]};
  k.addEventListener('change',()=>fill());K.onLang(()=>fill(true));
  q.addEventListener('submit',e=>{e.preventDefault();const[a,b]=v.value.split('x');location.href='prices/?k='+k.value+'&'+J[k.value]+'='+a+(b?'&l2='+b:'')+'#calc'})}
/* the sofa that grows */
const gf=$('#gf');
if(gf){const sofa=$('.room .sofa'),s=$('#gl'),o={k:'s',l:225,l2:200,d:95,z:0,cu:0,lg:0,fb:4,n:1,w:160,st:0,it:0,fo:0};
  const len=v=>{const t=(v-150)/70;sofa.style.setProperty('--t',t.toFixed(4));sofa.style.setProperty('--h',(t-1).toFixed(4));$('.pc-m2 img').style.visibility=t>1.01?'':'hidden';$('#gc').textContent=Math.round(v);s.style.setProperty('--p',(v-150)/1.4+'%')};
  const txt=()=>{const c=cost(o);$('#gl-o').textContent=cm(o.l);$('#gpr').textContent=range(c);$('#gwk').textContent=T('მზად იქნება ','Ready ')+weeks(o)+T('. ფასი სანიმუშოა.','. The price is a sample.');$('#gfn').textContent=fab(o);$('#gmore').href='prices/'+query(o)+'#calc'};
  let sh='green',ti=0,mv=0;const paint=async()=>{const k=FB[o.fb][3];if(k===sh)return;const n=++ti,im=$$('img',sofa),src=im.map(i=>`${BASE}img/sf-${k}-${i.dataset.q}.webp`);await Promise.all(src.map(u=>{const x=new Image;x.src=u;return x.decode().catch(()=>{})}));if(n!==ti)return;im.forEach((i,j)=>i.src=src[j]);sh=k};
  s.addEventListener('input',()=>{cancelAnimationFrame(mv);seen=true;o.l=+s.value;len(o.l);txt()});gf.addEventListener('change',e=>{if(e.target.name==='gfb'){o.fb=+e.target.value;txt();paint()}});
  gf.addEventListener('submit',e=>{e.preventDefault();setMine(o);$('#order').scrollIntoView();f.elements.name.focus({preventScroll:true})});
  len(o.l);K.onLang(txt);
  /* once, when it comes into view, it shows what it can do */
  let seen=K.reduced;new IntersectionObserver((es,ob)=>{if(!es[0].isIntersecting||seen)return;ob.disconnect();seen=true;const t0=performance.now(),go=t=>{const p=Math.min(1,(t-t0)/2600),v=225+(p<.35?-55*Math.sin(p/.35*Math.PI/2):-55+(55+20)*(1-Math.pow(1-(p-.35)/.65,3)));o.l=p<1?Math.round(v/5)*5:245;len(p<1?v:245);s.value=o.l;txt();if(p<1)mv=requestAnimationFrame(go)};mv=requestAnimationFrame(go)},{threshold:.7}).observe($('.room'))}
/* examples: filter */
const fl=$('.flt');
if(fl)fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',fl).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.cat li').forEach(l=>l.hidden=!!b.dataset.f&&l.dataset.f!==b.dataset.f)});
/* price calculator with the piece seen from above, to scale */
const cf=$('#cf');
if(cf){const el=cf.elements,box=$('#plan'),o=read(),q=n=>$('#'+n),SL=['l','l2','wl'],RD=['k','fb','d','z','cu','lg','n','w','st','it','fo'];
  const put=()=>{for(const n of RD){const i=$$(`input[name=${n}]`,cf).find(x=>x.value===String(o[n]));if(i)i.checked=true}lim();q('l').value=o.l;q('l2').value=o.l2;q('wl').value=o.wl};
  const lim=()=>{const R=LR[o.k]||LR.s;q('l').min=R[0];q('l').max=R[1];q('wl').min=R[0]};
  const dim=(x1,x2,y,t,below)=>x2-x1<4?'':`<path d="M${x1} ${y}H${x2}M${x1} ${y-6}v12M${x2} ${y-6}v12"/><text x="${(x1+x2)/2}" y="${below?y+20:y-9}" text-anchor="middle">${t}</text>`;
  const PT=()=>`<defs><pattern id="pt" width="90" height="90" patternUnits="userSpaceOnUse"><image href="${BASE}img/s-${FB[o.fb][3]}.webp" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern></defs>`;
  /* armchairs and beds from above */
  const small=W=>{const k=1.12,b=o.k==='b',H=b?300:210,w=(b?o.w+12:78)*k,h=(b?212:82)*k,n=b?1:o.n,g=50,x0=(W-n*w-(n-1)*g)/2,y=b?14:30;let s='';const R=(x,y,w,h,c,rx=0)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
    for(let i=0;i<n;i++){const x=x0+i*(w+g);s+=R(x,y,w,h,'so',8)+R(x,y,w,h,'fi',8);
      if(b){const m=6*k,p=(o.w*k-30)/2;s+=R(x+m,y+16*k,o.w*k,h-22*k,'mt',6)+R(x+m+10,y+24*k,p,42*k,'pl',9)+R(x+m+20+p,y+24*k,p,42*k,'pl',9)+`<path class="st" d="M${x+m} ${y+84*k}h${o.w*k}"/>`}
      else s+=`<g class="ov">${R(x,y,w,20*k,'',8)}${R(x,y+20*k,14*k,h-20*k,'')}${R(x+w-14*k,y+20*k,14*k,h-20*k,'')}</g>`}
    const x=x0;box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${PT()}${s}<g class="dm">${b?dim(x+6*k,x+6*k+o.w*k,y+h+16,cm(o.w),true):dim(x,x+w,y+h+16,cm(78),true)}</g></svg>`;box.setAttribute('aria-label',T('ხედი ზემოდან: ','View from above: ')+words(o))};
  const draw=()=>{const W=box.clientWidth;if(!W||o.k==='r')return;if(!isS(o))return small(W);
    const D=o.d,cor=o.k==='c',bw=o.k==='h'?165:cor?o.l2:D,need=Math.max(bw,o.z?D+(o.k==='s'?100:75):0),k=Math.min((W-(cor?60:8))/o.wl,175/need),c=n=>n*k;
    const R=c(o.wl),x0=(W-R-(cor?52:0))/2,Y=46,X=cor?x0:x0+(R-c(o.l))/2,lw=c(o.l),d=c(D),b=c(24),a=c(18),n=Math.max(2,Math.round((o.l-36)/80));let shape,over,seats='',bot=d;
    const r=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if(o.k==='s'){shape=`M${X} ${Y}h${lw}v${d}h${-lw}z`;over=r(X,Y,lw,b)+r(X,Y+b,a,d-b)+r(X+lw-a,Y+b,a,d-b);for(let i=1;i<n;i++)seats+=`M${X+a+(lw-2*a)*i/n} ${Y+b}V${Y+d}`}
    if(o.k==='h'){const cw=c(95),ch=c(165),m2=Math.max(1,Math.round((o.l-113)/80));bot=ch;shape=`M${X} ${Y}h${lw}v${ch}h${-cw}v${d-ch}H${X}z`;over=r(X,Y,lw,b)+r(X,Y+b,a,d-b);for(let i=1;i<=m2;i++)seats+=`M${X+a+(lw-cw-a)*i/m2} ${Y+b}V${Y+d}`}
    if(cor){const h2=c(o.l2),m3=Math.max(1,Math.round((o.l-D-18)/80));bot=h2;shape=`M${X} ${Y}h${lw}v${d}H${X+d}V${Y+h2}H${X}z`;over=r(X,Y,lw,b)+r(X,Y+b,b,h2-b)+r(X+lw-a,Y+b,a,d-b)+r(X+b,Y+h2-a,d-b,a);seats=`M${X+d} ${Y+b}V${Y+d}M${X+b} ${Y+d}H${X+d}`;for(let i=1;i<m3;i++)seats+=`M${X+d+(lw-d-a)*i/m3} ${Y+b}V${Y+d}`}
    let cu='';for(let i=0;i<o.cu;i++){const s=c(38),g=i>1?s*1.1:0,p=i%2?X+lw-a-s*1.15-g:X+(cor?b:a)+s*.1+g;cu+=`<rect x="${p}" y="${Y+b*.75}" width="${s}" height="${s*.5}" rx="${c(5)}"/>`}
    let bed='';if(o.z){const[x,w,h]=o.k==='s'?[X+a,lw-2*a,c(100)]:o.k==='h'?[X+a,lw-a-c(95),c(75)]:[X+d,lw-d-a,c(75)];bed=`<rect class="bd" x="${x}" y="${Y+d}" width="${w}" height="${h}"/>`;bot=Math.max(bot,d+h)}
    const H=Y+bot+42,wt=T('კედელი ','Wall ')+cm(o.wl);
    box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${PT()}<text x="${x0+R/2}" y="24" text-anchor="middle">${wt}</text><path class="wall" d="M${x0} ${Y-5}h${R}"/><path class="wside" d="M${x0+1} ${Y}V${H-34}${cor?'':`M${x0+R-1} ${Y}V${H-34}`}"/>
${bed}<path class="so" d="${shape}"/><path class="fi" d="${shape}"/><g class="ov">${over}</g><path class="st" d="${seats}"/><g class="cu">${cu}</g>
<g class="dm">${dim(X,X+lw,Y+bot+14,cm(o.l),true)}${cor?`<path d="M${X+d+16} ${Y+d+12}V${Y+c(o.l2)}m-6 0h12"/><text x="${X+d+26}" y="${Y+c(o.l2)-4}">${cm(o.l2)}</text>`:''}</g></svg>`;
    box.setAttribute('aria-label',T(`ხედი ზემოდან: კედელი ${cm(o.wl)}, ${words(o)}`,`View from above: wall ${cm(o.wl)}, ${words(o)}`))};
  const upd=()=>{for(const n of RD)o[n]=n==='k'?el.k.value:+el[n].value;lim();
    o.l=+q('l').value;if(+q('wl').value<o.l)q('wl').value=o.l;for(const n of SL){o[n]=+q(n).value;q('o-'+n).textContent=cm(o[n]);const e=q(n);e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%')}
    $$('[data-for]',cf).forEach(e=>e.hidden=!e.dataset.for.includes(o.k));$$('.vw img',cf).forEach(i=>i.hidden=i.dataset.k!==o.k);box.hidden=o.k==='r';
    const c=cost(o),fr=o.wl-o.l;q('pr').textContent=range(c);q('wk').textContent=T('მზად იქნება ','Ready ')+weeks(o);
    q('fit').hidden=!isS(o);q('fit').textContent=fr<=0?T('დივანი მთელ კედელს იკავებს.','The sofa fills the whole wall.'):o.k==='c'?T(`კედელთან ${cm(fr)} დარჩება.`,`${cm(fr)} of the wall stays free.`):T(`კედელთან ორივე მხარეს ${cm(fr/2)} დარჩება.`,`${cm(fr/2)} stays free on each side.`);
    q('fbn').textContent=fab(o)+', '+[,T('ფასში შედის','included'),'+15%','+70%'][FB[o.fb][2]];
    q('go').href='../contact/'+query(o)+'#order';const bb=$('#bgo');if(bb){bb.href=touched?q('go').href:'#calc';bb.textContent=touched?T(`შეკვეთა, ${nf(c[0])}${NB}₾-დან`,`Order, from ${nf(c[0])}${NB}₾`):T('გაიგეთ ფასი','Get a price')}
    setMine(touched?o:null);draw()};
  let touched=pr.has('k');
  put();cf.addEventListener('input',()=>{touched=true;upd()});cf.addEventListener('submit',e=>e.preventDefault());K.onLang(upd);
  $$('a[data-k]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();o.k=a.dataset.k;touched=true;put();upd();$('#calc').scrollIntoView()}));
  let bw=0;new ResizeObserver(()=>{if(box.clientWidth!==bw){bw=box.clientWidth;draw()}}).observe(box.parentNode)}
}

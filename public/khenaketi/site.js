{
const $=K.$,$$=K.$$,T=K.t,root=$('.top .logo').getAttribute('href')==='./'?'':'../';
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,' ');
/* phone menu */
const m=$('.menu'),mb=$('.mb');mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});$('.x',m).addEventListener('click',()=>m.close());m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
$$('a',m).forEach(a=>a.addEventListener('click',()=>m.close()));
/* sample prices, the same sums as in the tables: name, length range, width range, base, factor, weeks */
const KD={t:['სასადილო მაგიდა','Dining table',[120,280,180],[70,110,90],500,900,4],k:['სამზარეულო','Kitchen',[180,500,300],[60,60,60],600,1500,7],s:['კიბე','Stairs',[8,22,16],[70,120,90],900,300,6],
d:['კარი','Door',[190,240,200],[70,110,80],420,360,4],b:['საწოლი','Bed',[190,210,200],[90,200,160],560,390,4],h:['თარო','Shelving',[60,260,120],[80,260,200],320,430,3]};
const WD={a:['იფანი','ash',.92],o:['მუხა','oak',1],b:['წიფელი','beech',.85],w:['კაკალი','walnut',1.4]},FN={c:['უფერო ზეთი','clear oil',1],d:['მუქი ზეთი','dark oil',1.05]};
const cost=o=>{const k=KD[o.k],q=o.k==='k'?o.l/100:o.k==='s'?o.l*(.4+.6*o.d/90):o.l*o.d/1e4,p=(k[4]+q*k[5])*WD[o.w][2]*FN[o.f][2],r=x=>Math.floor(x/10+.5)*10;return[r(p*.95),r(p*1.1)]};
const range=o=>{const c=cost(o);return`${nf(c[0])}–${nf(c[1])} ₾`};
const weeks=o=>{const a=KD[o.k][6];return T(`${a}-${a+1} კვირა`,`${a} to ${a+1} weeks`)};
const size=o=>o.k==='s'?T(`${o.l} საფეხური, სიგანე ${o.d} სმ`,`${o.l} steps, ${o.d} cm wide`):o.k==='k'?T(`${o.l} სმ სიგრძე`,`${o.l} cm long`):(o.k==='d'||o.k==='b'?`${o.d} × ${o.l}`:`${o.l} × ${o.d}`)+T(' სმ',' cm');
const words=o=>`${T(KD[o.k][0],KD[o.k][1])}, ${size(o)}, ${T(WD[o.w][0],WD[o.w][1])}, ${T(FN[o.f][0],FN[o.f][1])}`;
const pr=new URLSearchParams(location.search);
const read=()=>{const k=KD[pr.get('k')]?pr.get('k'):'t',D=KD[k],n=(q,r)=>{const v=parseInt(pr.get(q),10);return Number.isFinite(v)?Math.min(r[1],Math.max(r[0],v)):r[2]};
  return{k,l:n('l',D[2]),d:n('d',D[3]),w:WD[pr.get('w')]?pr.get('w'):'o',f:FN[pr.get('f')]?pr.get('f'):'c'}};
/* quick start: piece and a usual size, carried to the price page */
const q=$('#q');
if(q){const SZ={t:[[140,80,4],[160,90,6],[180,90,6],[220,100,8],[260,100,10]],k:[[240,60],[300,60],[360,60],[420,60]],s:[[12,90],[14,90],[16,90],[18,90]],d:[[200,70],[200,80],[200,90],[220,90]],b:[[200,90],[200,140],[200,160],[200,180]],h:[[80,200],[120,200],[180,220],[240,240]]},ix={t:2,k:1,s:2,d:1,b:2,h:1},v=$('#qv');
  const fill=()=>{const k=q.elements.k.value,old=v.dataset.k===k?v.selectedIndex:ix[k];v.dataset.k=k;v.innerHTML=SZ[k].map(([l,d,n])=>`<option value="${l}-${d}">${k==='s'?T(l+' საფეხური',l+' steps'):k==='k'?T(`${l/100} მეტრი`,`${l/100} metres`).replace('.',T(',','.')):(k==='d'||k==='b'?`${d} × ${l}`:`${l} × ${d}`)+T(' სმ',' cm')+(n?T(`, ${n} ადამიანი`,`, seats ${n}`):'')}</option>`).join('');v.selectedIndex=old};
  q.addEventListener('change',e=>{if(e.target.name==='k')fill()});K.onLang(fill);
  q.addEventListener('submit',e=>{e.preventDefault();const[l,d]=v.value.split('-');location.href=`prices/?k=${q.elements.k.value}&l=${l}&d=${d}#calc`})}
/* one table in four woods and two oils */
const wf=$('#wf');
if(wf){const box=$('.wv'),mq=matchMedia('(max-width:760px)'),src=(w,f)=>`img/t-${w}${f}${mq.matches?'-m':''}.webp`,o={k:'t',l:180,d:90,w:'o',f:'c'};let turn=0;
  new IntersectionObserver((e,s)=>{if(e[0].isIntersecting){s.disconnect();for(const w in WD)for(const f in FN)new Image().src=src(w,f)}},{rootMargin:'600px'}).observe(box);
  const show=async()=>{const t=++turn,im=new Image(mq.matches?800:1400,mq.matches?576:933);im.alt='';im.className='nw';im.src=src(o.w,o.f);try{await im.decode()}catch(e){return}if(t!==turn)return;box.append(im);setTimeout(()=>{$$('img.nw',box).forEach(x=>{if(x!==im&&im.isConnected)x.remove()})},500)};
  const text=()=>{$('#wpr').textContent=range(o);$('#wwk').textContent=T('მზად იქნება '+weeks(o).replace('კვირა','კვირაში')+'. ფასი სანიმუშოა.','Ready in '+weeks(o)+'. Sample price.');$$('[data-w]',wf).forEach(e=>e.textContent=T(nf(cost({...o,w:e.dataset.w})[0])+' ₾-დან','from '+nf(cost({...o,w:e.dataset.w})[0])+' ₾'));$('#wmore').href='prices/?'+new URLSearchParams(o)+'#calc'};
  wf.addEventListener('change',()=>{o.w=wf.elements.w.value;o.f=wf.elements.f.value;text();show()});wf.addEventListener('submit',e=>{e.preventDefault();location.href='contact/?'+new URLSearchParams(o)});K.onLang(text)}
/* price page: the piece drawn to scale from the front, with real grain and blue measuring lines */
const cf=$('#cf');
if(cf){const o=read(),el=cf.elements,box=$('#draw');
  const LB={t:[['სიგრძე','Length'],['სიგანე','Width']],k:[['კედლის სიგრძე','Length of the wall'],['','']],s:[['საფეხურების რაოდენობა','Number of steps'],['კიბის სიგანე','Width of the stairs']],d:[['სიმაღლე','Height'],['სიგანე','Width']],b:[['სიგრძე','Length'],['სიგანე','Width']],h:[['სიგანე','Width'],['სიმაღლე','Height']]};
  const lim=()=>{const k=KD[o.k];for(const n of'kwf')$$(`input[name=${n}]`,cf).forEach(i=>i.checked=i.value===o[n]);for(const[n,r,i]of[['l',k[2],0],['d',k[3],1]]){const x=el[n];x.min=r[0];x.max=r[1];x.step=o.k==='s'&&n==='l'?1:5;x.value=o[n];$('#'+n+'n').textContent=T(...LB[o.k][i])}$('#dr').hidden=o.k==='k'};
  const draw=()=>{const W=box.clientWidth,ph=W<560,k=o.k,A=k==='t'?(ph?330:470):ph?300:440,mL=ph?44:84,mR=ph?14:40,top=ph?18:30,bot=ph?52:64;if(!W)return;
    /* real size of what is drawn: width, height */
    const w=k==='s'?o.l*27:k==='d'||k==='b'?o.d:o.l,h={t:75,k:220,s:o.l*17.5,d:o.l,b:100,h:o.d}[k],mx={t:[280,212],k:[500,235],s:[w,h],d:[190,240],b:[260,120],h:[260,260]}[k];
    const s=Math.min((W-mL-mR)/mx[0],(A-top-bot)/mx[1]),X=mL+(W-mL-mR-w*s)/2,FY=top+(A-top-bot)/2+Math.min(A-top-bot,(k==='t'?100+o.d:mx[1])*s)/2,G=[];
    const R=(x,y,a,b,v,sh=0,rd=0)=>{const c=`x="${(X+x*s).toFixed(1)}" y="${(FY-(y+b)*s).toFixed(1)}" width="${(a*s).toFixed(1)}" height="${(b*s).toFixed(1)}" rx="${rd}"`;G.push(`<rect ${c} fill="url(#${v?'gv':'gh'})"/><rect ${c} fill="var(--tn)"/>`+(sh?`<rect ${c} fill="rgba(31,16,8,${sh})"/>`:''))},P=(x,y,a,b,c)=>G.push(`<rect x="${(X+x*s).toFixed(1)}" y="${(FY-(y+b)*s).toFixed(1)}" width="${(a*s).toFixed(1)}" height="${(b*s).toFixed(1)}" fill="${c}"/>`);
    if(k==='t'){R(13,62,w-26,9,0,.28);R(8,0,8,71,1);R(w-16,0,8,71,1);R(0,71,w,4,0,.06);const n=Math.round(o.d/13),a=o.d/n;for(let i=0;i<n;i++)R(0,100+i*a,w,a,0,[.03,.09,0,.06,.02][i%5])}
    if(k==='h'){const n=Math.max(1,Math.round(w/60)),r=Math.max(2,Math.round(h/36)),a=(w-3)/n,b=(h-10)/r;R(0,0,w,h,1,.5);P(3,8,w-6,h-11,'#ece7df');for(let j=0;j<=r;j++)R(0,j?7+j*b:0,w,j?3:8,0,j?.04:.2);for(let i=0;i<=n;i++)R(i*a,0,3,h,1,.1)}
    if(k==='d'){R(-9,0,w+18,h+9,1,.22);R(0,0,w,h,1);const a=w-28;for(const[y,b]of[[14,h*.36],[h*.36+26,h*.64-40]]){R(14,y,a,b,1,.3);R(16.5,y+2.5,a-5,b-5,1,.08)}P(w-8,98,2.4,14,'#1f1713');P(w-15,107,9,2,'#1f1713')}
    if(k==='b'){R(-4,0,w+8,100,1,.06);for(let i=1;i<6;i++)P((w+8)*i/6-4,46,.5,52,'rgba(31,16,8,.4)');P(2,34,w-4,24,'#fbfaf7');for(let i=0,n=w>=140?2:1,a=Math.min(66,(w-14)/n-6);i<n;i++){const x=n>1?(i?w/2+4:w/2-4-a):(w-a)/2;G.push(`<rect x="${X+x*s}" y="${FY-78*s}" width="${a*s}" height="${24*s}" rx="${8*s}" fill="#fff" stroke="#d6cfc5"/>`)}P(0,24,w,16,'#efeae2');R(-6,14,w+12,14,0);R(-4,0,8,14,1,.2);R(w-4,0,8,14,1,.2)}
    if(k==='k'){const n=Math.max(3,Math.round(w/60)),a=w/n;P(0,0,w,9,'#3a2d26');for(let i=0;i<n;i++){const dr=i===1;if(dr)for(let j=0;j<3;j++){R(i*a+.4,9.500+j*25.500,a-.8,24.700,0,.03);P(i*a+a/2-8,9.500+j*25.500+19,16,1.200,'#1f1713')}else{R(i*a+.4,9.500,a-.8,75.700,1,.03);P(i*a+(i%2?5:a-6.200),60,1.200,16,'#1f1713')}
      if(i===n-1){R(i*a+.4,89,a-.8,130,1,.03);P(i*a+5,96,1.200,22,'#1f1713')}else if(i!==1||n<4){R(i*a+.4,145,a-.8,74,1,.03);P(i*a+(i%2?5:a-6.200),149,1.200,14,'#1f1713')}else{R(i*a+.4,180,a-.8,39,1,.12)}}P(-1,86,w+2-(a),3.400,'#8d857c')}
    if(k==='s'){const n=o.l;G.push(`<path d="M${X} ${FY}L${X+27*s} ${FY}L${X+w*s} ${FY-(h-22)*s}L${X+w*s} ${FY-(h-4)*s}z" fill="url(#gh)"/><path d="M${X} ${FY}L${X+27*s} ${FY}L${X+w*s} ${FY-(h-22)*s}L${X+w*s} ${FY-(h-4)*s}z" fill="rgba(31,16,8,.4)"/>`);for(let i=0;i<n;i++)R(i*27-2,(i+1)*17.5-4,31,4,0);G.push(`<path d="M${X+10*s} ${FY-107*s}L${X+(w-10)*s} ${FY-(h+82)*s}" stroke="url(#gh)" stroke-width="${6*s}"/>`);for(let i=0;i<n;i++)P(i*27+12.5,(i+1)*17.5,1.400,82,'#2a211c')}
    const L_=X-(k==='d'?9*s:k==='b'?6*s:0)-(ph?12:22),yb=FY+(ph?16:22),dm=(a,b,c,d)=>`M${a} ${b}L${c} ${d}`+(b===d?`M${a} ${b-6}v12M${c} ${b-6}v12`:`M${a-6} ${b}h12M${a-6} ${d}h12`),hh=h,yt=FY-100*s;
    box.innerHTML=`<svg width="${W}" height="${A}" viewBox="0 ${k==='s'?-88*s:0} ${W} ${A+(k==='s'?88*s:0)}" aria-hidden="true"><defs><pattern id="gh" width="${150*s}" height="${150*s}" patternUnits="userSpaceOnUse"><image href="../img/n-${o.w}.webp" width="${150*s+1}" height="${150*s+1}"/></pattern><pattern id="gv" href="#gh" patternTransform="rotate(90)"/></defs>
${k==='t'?'':`<path d="M0 ${FY+.5}H${W}" stroke="#b9afa5"/>`}${G.join('')}<path class="dim" d="${dm(X,yb,X+w*s,yb)}${dm(L_,FY,L_,FY-hh*s)}${k==='t'?dm(L_,yt,L_,yt-o.d*s):''}"/><g class="dt" style="font-size:${17*(k==='s'?1+88*s/A:1)}px"><text x="${X+w*s/2}" y="${yb+(ph?25:29)}" text-anchor="middle">${Math.round(w)} ${T('სმ','cm')}</text><text x="${L_-9}" y="${FY-hh*s/2+6}" text-anchor="end">${Math.round(hh)}</text>${k==='t'?`<text x="${L_-9}" y="${yt-o.d*s/2+6}" text-anchor="end">${o.d}</text>`:''}</g></svg>`;
    box.style.setProperty('--tn',o.f==='d'?'rgba(52,26,12,.5)':'rgba(255,255,255,0)');box.setAttribute('aria-label',T('ნახაზი ზომებით: ','Drawing to scale: ')+words(o))};
  const upd=()=>{const u=T(' სმ',' cm');$('#lv').textContent=o.l+(o.k==='s'?'':u);$('#dv').textContent=o.d+u;$('#pv').textContent=range(o);$('#wv').textContent=T('მზად იქნება '+weeks(o).replace('კვირა','კვირაში'),'Ready in '+weeks(o));$('#sv').textContent=words(o);
    const h='../contact/?'+new URLSearchParams(o);$('#go').href=h;const bb=$('.bar .btn:not(.l)');bb.href=h;bb.removeAttribute('data-alt');bb.textContent=T('შეკვეთა, ','Order, from ')+range(o).split('–')[0]+T(' ₾-დან',' ₾');draw()};
  cf.addEventListener('input',e=>{const n=e.target.name;if(n==='k'){o.k=e.target.value;o.l=KD[o.k][2][2];o.d=KD[o.k][3][2];lim()}else o[n]=n==='l'||n==='d'?+e.target.value:e.target.value;upd()});
  cf.addEventListener('submit',e=>e.preventDefault());K.onLang(()=>{lim();upd()});let w0=0;new ResizeObserver(()=>{if(box.clientWidth!==w0){w0=box.clientWidth;draw()}}).observe(box)}
/* form: carries the choice, ends in the message */
const f=$('#f');
if(f){const has=!!KD[pr.get('k')]&&root!=='',o=has?read():null,sel=f.elements.k;
  if(has){sel.value=o.k;$('.mine').hidden=false;$('.kd').hidden=true;$('.mch').href='../prices/?'+new URLSearchParams(o)+'#calc';K.onLang(()=>{$('.mt').textContent=words(o);$('.mp').textContent=`${range(o)}, ${weeks(o)}`})}
  f.addEventListener('submit',e=>{e.preventDefault();const v=f.elements,L=[T('გამარჯობა!','Hello!'),T('მინდა შევუკვეთო: ','I would like to order: ')+(has?words(o):sel.options[sel.selectedIndex].text.toLowerCase())];
    if(has)L.push(T('საიტზე გამოთვლილი ფასი: ','Price from the website: ')+range(o));const n=v.note.value.trim();if(n)L.push(n);L.push(T('სახელი: ','Name: ')+v.name.value.trim(),T('ტელეფონი: ','Phone: ')+v.tel.value.trim());
    K.message({to:T('ხენაკეთი','Khenaketi'),text:L.join('\n')})})}
}

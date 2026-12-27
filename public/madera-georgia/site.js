{
const $=K.$,$$=K.$$,B=document.body.dataset,T=K.t;
const store={get(){try{return JSON.parse(sessionStorage.getItem('madera-pro'))}catch(e){return null}},set(v){try{v?sessionStorage.setItem('madera-pro',JSON.stringify(v)):sessionStorage.removeItem('madera-pro')}catch(e){}dispatchEvent(new Event('piece'))}};
const money=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,T(' ',','));
K.onLang(()=>$$('img[data-en]').forEach(i=>{i._ka??=i.alt;i.alt=T(i._ka,i.dataset.en)}));
/* menu */
{const m=$('.menu'),b=$('.mb');b.addEventListener('click',()=>m.showModal());$('[data-close]',m).addEventListener('click',()=>m.close());m.addEventListener('click',e=>{if(e.target.closest('a'))m.close()});matchMedia('(min-width:901px)').addEventListener('change',()=>m.open&&m.close())}
/* questions: open on a wide screen, one by one on the phone */
{const q=$$('.qg details'),w=matchMedia('(min-width:901px)'),f=()=>q.forEach((d,i)=>d.open=w.matches||i===0);f();w.addEventListener('change',f);$$('.qg summary').forEach(s=>s.addEventListener('click',e=>w.matches&&e.preventDefault()))}
/* pieces: tables have base + area * rate, the others a price for each size */
const PC={dining:['სასადილო მაგიდა','Dining table'],coffee:['ჟურნალების მაგიდა','Coffee table'],desk:['საწერი მაგიდა','Desk'],console:['კონსოლი','Console table'],bed:['საწოლი','Bed'],commode:['კომოდი','Chest'],bookcase:['წიგნების თარო','Bookcase'],bench:['გრძელი სკამი','Bench'],lamp:['ხის სანათი','Wooden lamp'],parquet:['პარკეტი','Parquet'],panels:['კედლის პანელები','Wall panels'],many:['რამდენიმე ნივთი','Several pieces']};
const TN={grey:['ნაცრისფერი ტონი','grey tone'],light:['ღია ტონი','light tone'],honey:['თაფლისფერი ტონი','honey tone'],dark:['მუქი ტონი','dark tone']},LG={wood:['მუხის ფეხები','oak legs'],metal:['ლითონის ფეხები','metal legs']};
const TB={dining:{b:510,l:[120,320,200],w:[70,120,90],k:5,z:[[160,80],[200,90],[260,100],[320,100]]},desk:{b:320,l:[100,220,140],w:[50,90,70],k:4,z:[[120,60],[140,70],[180,80]]},coffee:{b:157,l:[70,160,110],w:[40,90,60],k:3,z:[[90,50],[110,60],[140,70]]},console:{b:339,l:[80,200,120],w:[25,50,35],k:3,z:[[100,35],[120,35],[160,40]]}};
const cm=s=>[s+' სმ',s+' cm'],m2=n=>[n+' მ²',n+' m²'];
const FX={bed:{k:6,d:1,z:[[cm('140 × 200'),2700],[cm('160 × 200'),2900],[cm('180 × 200'),3100]]},commode:{k:6,d:1,z:[[cm('100 × 45 × 80'),1960],[cm('120 × 45 × 80'),2200],[cm('160 × 45 × 80'),2680]]},bookcase:{k:6,d:1,z:[[cm('120 × 35 × 220'),1820],[cm('180 × 35 × 220'),2600],[cm('280 × 35 × 220'),3900]]},bench:{k:4,d:1,z:[[cm('140 × 45'),820],[cm('180 × 45'),980],[cm('220 × 45'),1140]]},lamp:{k:2,d:1,z:[[cm('80'),210],[cm('100'),240],[cm('140'),300]]},parquet:{k:4,d:0,z:[[m2(20),2800],[m2(40),5600],[m2(80),11200]]},panels:{k:3,d:0,z:[[m2(10),1600],[m2(20),3200],[m2(40),6400]]}};
const calc=o=>{const t=TB[o.p],n=o.t&&o.t!=='light';let lo,wk;if(t){const a=o.l*o.w/1e4;lo=t.b+a*(1050+(n?90:0))+(o.g==='metal'?180:0);wk=t.k+(o.l>=260?1:0)}else{const f=FX[o.p];lo=f.z[o.s][1];wk=f.k}if(o.x)lo+=980;lo=Math.round(lo/10)*10;return{lo,hi:Math.round(lo*1.12/10)*10,wk}};
const rng=c=>`${money(c.lo)}–${money(c.hi)} ₾`,roll=(el,c)=>L.num(el,c.lo,v=>`${money(v)}–${money(v===c.lo?c.hi:v*1.12)} ₾`);
const ready=w=>{const d=L.now();d.setDate(d.getDate()+w*7);if(d.getDay()===0)d.setDate(d.getDate()+1);return L.date(d).replace(/(\d+) /,'$1\u00a0')},when=c=>T(`მზად იქნება ${c.wk} კვირაში`,`Ready in ${c.wk} weeks`);
const seatsAt=(l,w)=>{const s=Math.floor((l-20)/60),e=w>=80?1:0;return[s,e,s*2+e*2]};
const size=o=>TB[o.p]?`${o.l} × ${o.w} ${T('სმ','cm')}`:T(...FX[o.p].z[o.s][0]);
const say=o=>[T(...PC[o.p]),size(o),o.t&&T(...TN[o.t]),o.g&&TB[o.p]&&T(...LG[o.g]),o.x&&T('სკამი 180 სმ','bench 180 cm')].filter(Boolean).join(', ');
const opts=(el,a,v)=>{el.innerHTML=a.map(([k,t])=>`<option value="${k}"${String(k)===String(v)?' selected':''}>${t}</option>`).join('')};
const sizes=(p,sh)=>TB[p]?TB[p].z.map((z,i)=>[i,`${z[0]} × ${z[1]} ${T('სმ','cm')}`+(p==='dining'&&!sh?T(`, ${seatsAt(...z)[2]} ადამიანი`,`, seats ${seatsAt(...z)[2]}`):'')]):FX[p].z.map((z,i)=>[i,T(...z[0])]);
const make=(p,i,x={})=>TB[p]?{p,l:TB[p].z[i][0],w:TB[p].z[i][1],...x}:{p,s:i,...x};
/* quick start in the first screen */
if($('#qs')){let p='dining',z=1;const qp=$('#qp'),qz=$('#qz'),o=()=>make(p,z),up=()=>{const c=calc(o());roll($('#qr'),c);$('#qw').textContent=p==='dining'?T(`${seatsAt(...TB[p].z[z])[2]} ადამიანი, ${c.wk} კვირა`,`Seats ${seatsAt(...TB[p].z[z])[2]}, ${c.wk} weeks`):when(c)};
 K.onLang(()=>{opts(qp,Object.keys(PC).filter(k=>k!=='many').map(k=>[k,T(...PC[k])]),p);opts(qz,sizes(p,1),z);up()});
 qp.addEventListener('change',()=>{p=qp.value;z=1;opts(qz,sizes(p,1),z);up();store.set(o())});qz.addEventListener('change',()=>{z=+qz.value;up();store.set(o())});
 $('#qs').addEventListener('submit',e=>{e.preventDefault();store.set(o());location.href=B.root+'contact/#f'})}
/* the same boards in four tones */
if($('#tb')){let t='light',z=1;const im=$('#fin img'),fl=$('#fl'),sz=$('#tz'),o=()=>make('dining',z,{t});['grey','honey','dark'].forEach(k=>new Image().src=`${B.root}img/t-${k}.webp`);
 const up=()=>{const c=calc(o());roll($('#tpr'),c);$('#twk').textContent=when(c)+', '+ready(c.wk);fl.textContent=T('დამუშავებული, ','Finished, ')+T(...TN[t])};
 $('.tones').addEventListener('change',e=>{t=e.target.value;const n=im.cloneNode();n.src=`${B.root}img/t-${t}.webp`;n.loading='eager';$$('#fin img').slice(0,-1).forEach(x=>x.remove());$('#fin').append(n);if(!K.reduced)n.animate([{clipPath:'inset(0 67% 0 33%)'},{clipPath:'inset(0 0 0 33%)'}],{duration:800,easing:L.E});up();store.set(o())});
 K.onLang(()=>{opts(sz,sizes('dining'),z);up()});sz.addEventListener('change',()=>{z=+sz.value;up();store.set(o())});$('#tgo').addEventListener('click',()=>store.set(o()))}
/* the table to scale, on the page with prices */
if($('#tool')){
 const s0=store.get(),q=new URLSearchParams(location.search).get('p'),o=Object.assign({p:'dining',l:200,w:90,t:'light',g:'wood'},!q&&s0&&TB[s0.p]?{...s0,x:undefined}:{}),svg=$('#plan'),ln=$('#ln'),wd=$('#wd');
 const set=p=>{o.p=p;o.l=TB[p].l[2];o.w=TB[p].w[2]};if(TB[q])set(q);
 const two=()=>o.p==='dining'||o.p==='coffee',need=()=>({dining:[90,90],desk:[30,90],coffee:[45,90],console:[20,90]})[o.p];
 const seats=()=>o.p==='dining'?seatsAt(o.l,o.w):o.p==='desk'?[1,0,1]:[0,0,0];
 const draw=()=>{const[s,e]=seats(),d=two(),[nx,ny]=need(),mx=TB[o.p],VW=mx.l[1]+nx*2+70,VH=mx.w[1]+ny*(d?2:1)+60,px=Math.min((svg.clientWidth||600)/VW,(svg.clientHeight||380)/VH),f=16/px,st=1.4/px,cm=T('სმ','cm');
  svg.setAttribute('viewBox',`0 0 ${VW} ${VH}`);
  const RW=o.l+nx*2,RH=o.w+ny*(d?2:1),rx=(VW-RW)/2,ry=(VH-RH)/2+4/px,x=rx+nx,y=ry+(d?ny:0);
  const chair=(cx,cy,a)=>`<g transform="translate(${cx} ${cy}) rotate(${a})"><rect x="-22" y="-20" width="44" height="42" rx="4" fill="#fff" stroke="#2a1b12" stroke-width="${st}"/><rect x="-22" y="-26" width="44" height="7" rx="2" fill="#2a1b12"/></g>`;
  let c='';for(let i=0;i<s;i++){const cx=x+(i+.5)*(o.l/s);if(d)c+=chair(cx,y-14,0);c+=chair(cx,y+o.w+14,180)}
  if(e)c+=chair(x-14,y+o.w/2,-90)+chair(x+o.l+14,y+o.w/2,90);
  const t=(tx,ty,v,r='')=>`<text x="${tx}" y="${ty}" font-size="${f}" fill="#2a1b12" text-anchor="middle" ${r}>${v}</text>`;
  svg.innerHTML=`<rect x="${rx}" y="${ry}" width="${RW}" height="${RH}" fill="#eaefed" stroke="#8d9d97" stroke-width="${st}" stroke-dasharray="${6/px} ${5/px}"/>${d?'':`<path d="M${rx-10} ${ry}h${RW+20}" stroke="#2a1b12" stroke-width="${5/px}"/>`}${c}<image href="${B.root}img/t-${o.t}.webp" x="${x}" y="${y}" width="${o.l}" height="${o.w}" preserveAspectRatio="xMidYMid slice"/><rect x="${x}" y="${y}" width="${o.l}" height="${o.w}" fill="none" stroke="${o.g==='metal'?'#1b1b1b':'#2a1b12'}" stroke-width="${st}"/>`
   +t(rx+RW/2,ry-9/px,`${RW} ${cm}`)+t(rx-10/px,ry+RH/2,`${RH} ${cm}`,`transform="rotate(-90 ${rx-10/px} ${ry+RH/2})"`)};
 const upd=()=>{const c=calc(o),t=TB[o.p],n=seats()[2],[nx,ny]=need(),u=T(' სმ',' cm');
  ln.min=t.l[0];ln.max=t.l[1];ln.value=o.l;wd.min=t.w[0];wd.max=t.w[1];wd.value=o.w;[ln,wd].forEach(r=>r.style.setProperty('--v',(r.value-r.min)/(r.max-r.min)));
  $('#lv').textContent=o.l+u;$('#wv').textContent=o.w+u;roll($('#price'),c);
  $('#seat').textContent=n>1?T(`${n} ადამიანისთვის`,`Seats ${n}`):n?T('ერთი სამუშაო ადგილი','One place to work'):'';
  $('#room').textContent=(T('საჭირო ადგილი: ','Room needed: ')+`${((o.l+nx*2)/100).toFixed(1)} × ${((o.w+ny*(two()?2:1))/100).toFixed(1)} `).replace(/\./g,T(',','.'))+T('მ','m');
  $('#when').textContent=when(c)+', '+ready(c.wk);draw()};
 const marks=()=>[['pc',o.p],['tn',o.t||(o.t='light')],['lg',o.g||(o.g='wood')]].forEach(([n,v])=>{$(`#tool input[name=${n}][value=${v}]`).checked=true});marks();
 $('#tool').addEventListener('input',e=>{const i=e.target;if(i.name==='pc')set(i.value);else if(i.name==='tn')o.t=i.value;else if(i.name==='lg')o.g=i.value;else if(i===ln)o.l=+i.value;else o.w=+i.value;store.set(o);upd()});
 $$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{set(a.dataset.pick);marks();store.set(o);upd()}));
 $('#go').addEventListener('click',()=>store.set(o));
 K.onLang(upd);new ResizeObserver(draw).observe(svg)}
/* a piece from the list or the photos goes to the form with its size */
$$('[data-o]').forEach(a=>a.addEventListener('click',()=>store.set(JSON.parse(a.dataset.o))));
/* the request form */
if($('#f')){const q=new URLSearchParams(location.search).get('p');let o=q?null:store.get();if(o&&!TB[o.p]&&!FX[o.p])o=null;let v=o?o.p:PC[q]?q:'dining';const pc=$('#pc'),car=()=>{$('#car').hidden=!o;$('#pcl').hidden=!!o;if(o){const c=calc(o);$('#cart').innerHTML=`<b>${K.esc(say(o))}</b><span class="pr">${rng(c)}</span>${when(c)}`}};
 addEventListener('piece',()=>{const n=store.get();o=n&&(TB[n.p]||FX[n.p])?n:null;car()});
 K.onLang(()=>{opts(pc,Object.keys(PC).map(k=>[k,T(...PC[k])]),v);car()});pc.addEventListener('change',()=>v=pc.value);
 $('#cx').addEventListener('click',()=>{store.set(null);pc.focus()});
 $('#f').addEventListener('submit',e=>{e.preventDefault();const g=i=>$(i).value.trim(),l=[o?T('გამარჯობა! მინდა შევუკვეთო:','Hello! I would like to order:'):T('გამარჯობა! მინდა ფასის გაგება:','Hello! I would like a price for:'),o?say(o):T(...PC[v])];
  if(o)l.push(T('ფასი საიტზე: ','Price on the site: ')+rng(calc(o)));if(g('#nt'))l.push(g('#nt'));l.push(g('#nm')+', '+g('#ph'));K.message({to:T('მადერა ჯორჯია','Madera Georgia'),text:l.join('\n')})})}
const h=['09:00','18:00'];L.status({mon:h,tue:h,wed:h,thu:h,fri:h,sat:h,sun:null});
}

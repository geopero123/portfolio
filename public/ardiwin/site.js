/* Shared by all four pages: menu, prices, scale drawing, window builder, request form. */
window.A={};{
const $=K.$,$$=K.$$,T=K.t;
const root=document.documentElement.dataset.root||'';
/* menu panel: a modal dialog, so Escape and focus work by themselves */
const m=$('.menu'),mb=$('.mbtn');
mb.addEventListener('click',()=>{m.showModal();mb.setAttribute('aria-expanded','true')});
m.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
$('.x',m).addEventListener('click',()=>m.close());
matchMedia('(min-width:1001px)').addEventListener('change',e=>e.matches&&m.open&&m.close());

/* sample price list. o = {k kind, w, h (cm), s sash codes, p profile, g glass, c colour, n net, r sill, i fitting, q quantity} */
A.P={a:['მეტალოპლასტმასი, 60 მმ','PVC, 60 mm',230],b:['მეტალოპლასტმასი, 70 მმ','PVC, 70 mm',285],c:['ალუმინი, იზოთერმული','Aluminium, thermally broken',520]};
A.G={2:['ორმაგი მინაპაკეტი','Double glazing',0],e:['ორმაგი, ენერგოდამზოგი','Double, low-energy',40],3:['სამმაგი მინაპაკეტი','Triple glazing',85]};
A.C={w:['თეთრი','White','#ffffff','#aebbb9'],a:['ანტრაციტი','Anthracite','#3b4347','#20262a'],n:['კაკლისფერი','Walnut','#7a4f33','#4d301d']};
A.K={w:['ფანჯარა','Window'],d:['აივნის კარი','Balcony door'],s:['სასრიალო კარი','Sliding door']};
A.O={f:['ყრუ, არ იღება','Fixed'],l:['იღება, ანჯამა მარცხნივ','Turns, hinges left'],r:['იღება, ანჯამა მარჯვნივ','Turns, hinges right'],m:['იღება და იხრება, ანჯამა მარცხნივ','Turns and tilts, hinges left'],n:['იღება და იხრება, ანჯამა მარჯვნივ','Turns and tilts, hinges right'],k:['მხოლოდ იხრება ზემოდან','Tilts from the top only'],a:['სრიალებს მარცხნივ','Slides left'],b:['სრიალებს მარჯვნივ','Slides right']};
A.KO={w:'flrmnk',d:'flrmn',s:'fab'};
A.R={w:[40,360,40,240],d:[70,360,190,270],s:[150,360,190,270]};
A.n=(x,l)=>T(l[x][0],l[x][1]);
A.def={k:'w',w:140,h:140,s:'fn',p:'a',g:'2',c:'w',n:1,r:1,i:1,q:1};
A.calc=o=>{const area=Math.max(.8,o.w*o.h/1e4),al=o.p==='c',op=[...o.s].filter(x=>x!=='f');
 let one=area*(A.P[o.p][2]+A.G[o.g][2])*(o.c!=='w'&&!al?1.2:1);
 op.forEach(x=>one+=(o.k==='s'?350:o.k==='d'?220:70)*(al?1.5:1)+('mn'.includes(x)?35:0));
 if(o.n)one+=45*op.length*(o.k==='w'?1:2);if(o.r&&o.k==='w')one+=o.w/100*40;if(o.i)one+=area*30;
 const t=one*o.q,f=x=>Math.round(x/10)*10;let d=al?[12,16]:o.c==='w'?[7,10]:[14,18];const ad=(o.k==='s'?3:0)+(o.g==='3'?1:0)+(o.q>5?3:0);
 return{lo:f(t*.93),hi:f(t*1.1),d:[Math.min(17,d[0]+ad),Math.min(20,d[1]+ad)]}};
A.money=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
A.range=c=>A.money(c.lo)+'–'+A.money(c.hi)+'\u00a0₾';
A.q=o=>Object.entries(o).map(([k,v])=>k+'='+v).join('&');
A.read=(qs)=>{const u=new URLSearchParams(qs===undefined?location.search:qs);if(!u.get('s'))return null;const o={...A.def},k=u.get('k');if(A.K[k])o.k=k;const r=A.R[o.k];
 const num=(x,a,b,d)=>{const v=parseInt(u.get(x),10);return Number.isFinite(v)?K.clamp(v,a,b):d};
 o.w=num('w',r[0],r[1],o.w);o.h=num('h',r[2],r[3],o.h);o.q=num('q',1,30,1);for(const x of'nri')o[x]=num(x,0,1,1);
 if(A.P[u.get('p')])o.p=u.get('p');if(A.G[u.get('g')])o.g=u.get('g');if(A.C[u.get('c')])o.c=u.get('c');
 o.s=[...u.get('s')].slice(0,4).map(x=>A.KO[o.k].includes(x)?x:'f').join('');return o};
A.text=o=>{const c=A.calc(o),y=[o.n&&T('მწერების ბადე','insect screen'),o.r&&o.k==='w'&&T('რაფა','sill'),o.i&&T('მონტაჟი','fitting')].filter(Boolean).join(', ');
 return`${A.n(o.k,A.K)}: ${o.w} × ${o.h} ${T('სმ','cm')}, ${o.q} ${T('ცალი',o.q>1?'pieces':'piece')}\n`+[...o.s].map((x,i)=>`${T('ფრთა','Sash')} ${i+1}: ${A.n(x,A.O)}`).join('\n')+`\n${A.n(o.p,A.P)}, ${A.n(o.c,A.C)}\n${A.n(o.g,A.G)}${y?'\n'+T('დამატებით: ','With: ')+y:''}\n${T('სავარაუდო ფასი: ','Estimate: ')}${A.range(c)}`};
A.root=root;
}
{
const T=K.t;let uid=0;
/* A.draw(box, order, {dims, person, sel, pick}): elevation in centimetres, seen from inside the room. Always true to scale. */
A.draw=(box,o,{dims=true,person=true,sel=-1,maxW=0,top=0,tight=false,thin=false}={})=>{
 const cw=box.clientWidth||320,ch=box.clientHeight||320,al=o.p==='c',id='av'+(++uid);
 const head=dims?46:12,foot=dims?34:12,left=person?74:8,right=dims?64:8;
 let H=Math.max(top,o.k==='w'&&!tight?Math.max(236,o.h+14):o.h+14)+head+foot,W=H*cw/ch;const need=(maxW||o.w)+left+right;
 if(W<need){W=need;H=W*ch/cw}
 const u=W/cw,fs=15*u,fl=H-foot,sill=o.k==='w'&&!tight?Math.max(0,220-o.h):0,x=left+(W-left-right-o.w)/2,y=fl-sill-o.h,col=A.C[o.c],F=al?5:6.5,S=al?5.5:7.5,n=o.s.length,ln=(thin?.9:1.5)*u;
 const p=[],R=(a,b,c,d,f,e='')=>p.push(`<rect x="${a.toFixed(1)}" y="${b.toFixed(1)}" width="${Math.max(0,c).toFixed(1)}" height="${Math.max(0,d).toFixed(1)}" fill="${f}" ${e}/>`);
 const L=(d,e='')=>p.push(`<path d="${d}" fill="none" stroke="#23292c" stroke-width="${ln}" ${e}/>`);
 R(-W,fl,3*W,2.5,'#a9c3be');
 if(person)p.push(`<g transform="translate(${Math.max(26,x-46)} ${fl})" fill="#5f9c97"><ellipse cx="0" cy="-158.5" rx="7.5" ry="10.5"/><path d="M-5-149V-144C-9-142-19-141-21-133L-25-100L-27-79C-27-74-21-74-21-79L-18-100L-15-122L-14-88L-14-45L-12-5L-16 0H-5L-4-45L-1-82H1L4-45L5 0H16L12-5L14-45L14-88L15-122L18-100L21-79C21-74 27-74 27-79L25-100L21-133C19-141 9-142 5-144V-149Z"/></g>`);
 if(o.k==='w'&&o.r)R(x-6,fl-sill,o.w+12,3.5,'#fff',`stroke="#93a8a4" stroke-width="${u}"`);
 R(x,y,o.w,o.h,col[2],`stroke="${col[3]}" stroke-width="${1.2*u}"`);
 const iw=(o.w-F*(n+1))/n,ih=o.h-2*F;let clip='',lines='';
 [...o.s].forEach((c,i)=>{const sx=x+F+i*(iw+F),sy=y+F,open=c!=='f',g=open?S:0,ov=open?2.5:0;
  if(open)R(sx-ov,sy-ov,iw+2*ov,ih+2*ov,col[2],`stroke="${col[3]}" stroke-width="${1.2*u}"`);
  const gx=sx+g,gy=sy+g,gw=iw-2*g,gh=ih-2*g;clip+=`<rect x="${gx}" y="${gy}" width="${Math.max(1,gw)}" height="${Math.max(1,gh)}"/>`;
  const q=d=>lines+=`<path d="${d}" fill="none" stroke="#23292c" stroke-width="${ln}"/>`,r=gx+gw,b=gy+gh,my=gy+gh/2,mx=gx+gw/2;
  if('lm'.includes(c))q(`M${gx} ${gy}L${r} ${my}L${gx} ${b}`);if('rn'.includes(c))q(`M${r} ${gy}L${gx} ${my}L${r} ${b}`);
  if('mnk'.includes(c))q(`M${gx} ${b}L${mx} ${gy}L${r} ${b}`);
  if('ab'.includes(c)){const z=c==='a'?-1:1,k=Math.min(26,gw*.32);q(`M${mx-k*z} ${my}H${mx+k*z}M${mx+(k-9)*z} ${my-8}L${mx+k*z} ${my}L${mx+(k-9)*z} ${my+8}`)}
  const hc=o.c==='w'?'#7d8d8a':'#e6ebea',hy=o.k==='w'?sy+ih/2:Math.max(sy+20,fl-105);
  if('lm'.includes(c))lines+=`<rect x="${sx+iw-S/2-1.2}" y="${hy-2}" width="2.6" height="13" rx="1" fill="${hc}"/>`;
  if('rn'.includes(c))lines+=`<rect x="${sx+S/2-1.4}" y="${hy-2}" width="2.6" height="13" rx="1" fill="${hc}"/>`;
  if(c==='k')lines+=`<rect x="${mx-6.5}" y="${sy+S/2-1.3}" width="13" height="2.6" rx="1" fill="${hc}"/>`;
  if('ab'.includes(c))lines+=`<rect x="${c==='a'?sx+iw-S/2-1.3:sx+S/2-1.3}" y="${hy-10}" width="2.6" height="22" rx="1" fill="${hc}"/>`;
  if(i===sel)lines+=`<rect x="${sx-ov}" y="${sy-ov}" width="${iw+2*ov}" height="${ih+2*ov}" fill="none" stroke="#1f7a6e" stroke-width="${3.5*u}"/>`;
  lines+=`<rect data-s="${i}" x="${sx-ov}" y="${sy-ov}" width="${iw+2*ov}" height="${ih+2*ov}" fill="transparent"/>`});
 p.push(`<clipPath id="${id}">${clip}</clipPath><g clip-path="url(#${id})"><image href="${A.root}img/view.webp" x="${x}" y="${y}" width="${o.w}" height="${o.h}" preserveAspectRatio="xMidYMid slice"/><rect x="${x}" y="${y}" width="${o.w}" height="${o.h}" fill="#e6f1ef" fill-opacity=".5"/></g>${lines}`);
 if(dims){const t=(a,b,s,e='middle')=>p.push(`<text x="${a}" y="${b}" font-size="${fs}" text-anchor="${e}" fill="#23292c">${s}</text>`),k=4*u,dy=y-14*u,dx=x+o.w+16*u,cm=T('სმ','cm');
  L(`M${x} ${dy}H${x+o.w}M${x} ${dy-k}v${2*k}M${x+o.w} ${dy-k}v${2*k}`);t(x+o.w/2,dy-8*u,`${o.w} ${cm}`);
  L(`M${dx} ${y}V${y+o.h}M${dx-k} ${y}h${2*k}M${dx-k} ${y+o.h}h${2*k}`);t(dx+8*u,y+o.h/2+fs*.35,o.h,'start');
  if(person)t(Math.max(26,x-46),fl+fs*1.25,`170 ${cm}`);
  if(sill>24){const sx=x+o.w/2;t(sx,fl-sill/2+fs*.35,T('იატაკიდან ','From the floor ')+sill+' '+cm)}}
 box.innerHTML=`<svg viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" role="img" aria-label="${K.esc(A.n(o.k,A.K)+' '+o.w+' × '+o.h+' '+T('სმ','cm')+': '+[...o.s].map(c=>A.n(c,A.O)).join('; '))}">${p.join('')}</svg>`};
}
/* the chosen window: one order for the first screen, the builder, the form and the other pages */
{
const KEY='ardiwin-order',parse=q=>{const u=new URLSearchParams(q);return u.get('s')?q:null};
A.saved=()=>{try{return parse(sessionStorage.getItem(KEY)||'')}catch(e){return null}};
const subs=[];
A.o=null;A.on=false; /* on: the visitor has really chosen something */
A.init=()=>{const own=A.read();if(own){A.o=own;A.on=true}else{const s=A.saved();if(s){A.o=A.read(s);A.on=true}else A.o={...A.def}}};
A.sub=f=>{subs.push(f)};
A.emit=(src)=>subs.forEach(f=>f(src));
A.set=(ch,src)=>{Object.assign(A.o,ch);A.on=true;try{sessionStorage.setItem(KEY,A.q(A.o))}catch(e){}A.emit(src)};
A.clear=()=>{A.on=false;A.o={...A.def};try{sessionStorage.removeItem(KEY)}catch(e){}A.emit('clear')};
A.start={w:{k:'w',w:140,h:140,s:'fn',p:'a',c:'w'},d:{k:'d',w:90,h:220,s:'r',p:'a',c:'w'},s:{k:'s',w:240,h:220,s:'fa',p:'c',c:'w'}};
A.lay={w:['','n','fn','mfn','mffn'],d:['','r','fr','frf','flrf'],s:['','b','fa','faf','fabf']};
A.short=o=>`${A.n(o.k,A.K)}, ${o.w} × ${o.h} ${K.t('სმ','cm')}${o.q>1?', '+o.q+K.t(' ცალი',' pieces'):''}`;
A.days=c=>c.d.join('–')+K.t(' სამუშაო დღე',' working days');
/* fixed examples: price from the same list */
A.examples=()=>K.$$('[data-c]').forEach(e=>{const o=A.read(e.dataset.c);e.textContent=A.range(A.calc(o))});
}
/* first screen: type, width, height, price */
A.quick=box=>{const $=(q)=>K.$(q,box),T=K.t;const ty=$('.kinds');
 const tiles=()=>{ty.innerHTML=['w','d','s'].map(k=>`<label><input type="radio" name="qk" value="${k}"${A.o.k===k?' checked':''}><span><i></i>${A.n(k,A.K)}</span></label>`).join('');
  K.$$('i',ty).forEach((e,i)=>A.draw(e,{...A.def,...A.start['wds'[i]],n:0,r:0},{dims:false,person:false,tight:true,thin:true}))};
 const show=src=>{const o=A.o,R=A.R[o.k];for(const[i,a,b]of[['w',R[0],R[1]],['h',R[2],R[3]]]){const e=$('[data-f='+i+']');e.min=a;e.max=b;if(document.activeElement!==e||src!=='quick')e.value=o[i]}
  K.$$('input[name=qk]',ty).forEach(x=>x.checked=x.value===o.k);$('.pr').textContent=A.range(A.calc(o))};
 box.addEventListener('change',e=>{const t=e.target;if(t.name==='qk')A.set({...A.start[t.value]},'kind');
  else if(t.dataset.f){const R=A.R[A.o.k],i=t.dataset.f,v=K.clamp(parseInt(t.value,10)||A.o[i],...(i==='w'?R.slice(0,2):R.slice(2)));t.value=v;A.set({[i]:v},'quick')}});
 box.addEventListener('input',e=>{const t=e.target,i=t.dataset.f;if(!i)return;const v=parseInt(t.value,10),R=A.R[A.o.k];if(v>=R[i==='w'?0:2]&&v<=R[i==='w'?1:3])A.set({[i]:v},'quick')});
 box.addEventListener('submit',e=>{e.preventDefault();A.set({},'go');A.toForm()});
 K.onLang(()=>{tiles();show()});A.sub(show)};
A.toForm=()=>{const f=K.$('#ask');if(!f)return;f.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});setTimeout(()=>K.$('#nm').focus({preventScroll:true}),700)};
/* window builder. Short on the home page, with every option (data-full) on the prices page */
A.builder=box=>{const $=q=>K.$(q,box),$$=q=>K.$$(q,box),T=K.t,full=box.hasAttribute('data-full');let sel=0;
 const ic=c=>{const P={f:'',l:'M2 2L28 18L2 34',r:'M28 2L2 18L28 34',m:'M2 2L28 18L2 34M2 34L15 2L28 34',n:'M28 2L2 18L28 34M2 34L15 2L28 34',k:'M2 34L15 2L28 34',a:'M22 18H8M13 12L7 18L13 24',b:'M8 18H22M17 12L23 18L17 24'};return`<svg viewBox="0 0 30 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="26" height="32"/><path d="${P[c]}"/></svg>`};
 const rad=(id,list,cur)=>{const e=$('[data-o='+id+']');if(e)e.innerHTML=list.map(([v,h,al])=>`<label><input type="radio" name="b${id}" value="${v}"${al?` aria-label="${al}"`:''}${String(v)===String(cur)?' checked':''}><span>${h}</span></label>`).join('')};
 /* the short version chooses the hinge side by itself: hinges stand on the outer side */
 const side=i=>i<A.o.s.length/2&&A.o.s.length>1?0:1;
 const how=i=>{const o=A.o,z=side(i);if(o.k==='s')return full?[['f',T('ყრუ','Fixed')],['a',T('მარცხნივ სრიალებს','Slides left')],['b',T('მარჯვნივ სრიალებს','Slides right')]]:[['f',T('ყრუ','Fixed')],[i===0?'b':'a',T('სრიალებს','Slides')]];
  if(full)return[...A.KO[o.k]].map(c=>[c,A.n(c,A.O)]);
  return[['f',T('ყრუ','Fixed')],['lr'[z],T('იღება','Opens')],['mn'[z],T('იღება და იხრება','Opens and tilts')],...(o.k==='w'?[['k',T('მხოლოდ იხრება','Tilts only')]]:[])]};
 const norm=(c,i)=>{if(full)return c;const z=side(i);return'lr'.includes(c)?'lr'[z]:'mn'.includes(c)?'mn'[z]:'ab'.includes(c)?(i===0?'b':'a'):c};
 const sash=()=>{const o=A.o;sel=Math.min(sel,o.s.length-1);rad('si',[...o.s].map((c,i)=>[i,T('ფრთა ','Sash ')+(i+1)]),sel);$('[data-o=si]').hidden=o.s.length<2;rad('h',how(sel).map(([c,t])=>[c,ic(c)+t]),norm(o.s[sel],sel))};
 const first=()=>{sel=Math.max(0,[...A.o.s].findIndex(c=>c!=='f'))};
 const panel=()=>{const o=A.o;rad('k',['w','d','s'].map(k=>[k,A.n(k,A.K)]),o.k);rad('n',(o.k==='s'?[2,3,4]:[1,2,3,4]).map(n=>[n,n]),o.s.length);
  rad('p',full?Object.keys(A.P).map(k=>[k,A.n(k,A.P)]):[['a',T('მეტალოპლასტმასი','PVC')],['c',T('ალუმინი','Aluminium')]],full?o.p:o.p==='c'?'c':'a');
  rad('c',Object.keys(A.C).map(k=>[k,`<i style="background:${A.C[k][2]}"></i>`+(full?A.n(k,A.C):''),A.n(k,A.C)]),o.c);rad('g',['2','e','3'].map(k=>[k,A.n(k,A.G)]),o.g);
  const x=$('[data-o=x]');if(x)x.innerHTML=[['n','მწერების ბადე','Insect screen'],['r','რაფა','Window sill'],['i','მონტაჟი','Fitting']].filter(z=>z[0]!=='r'||o.k==='w').map(z=>`<label><input type="checkbox" value="${z[0]}"${o[z[0]]?' checked':''}><span>${T(z[1],z[2])}</span></label>`).join('');sash()};
 const tips=()=>{const o=A.o,r=[],sw=Math.round(o.w/o.s.length),op=[...o.s].some(c=>c!=='f');
  if(!op)r.push(o.k==='w'?T('არც ერთი ფრთა არ იღება, ოთახს ვერ გაანიავებთ.','No sash opens, so you cannot air the room.'):T('კარს ერთი ფრთა მაინც უნდა ეღებოდეს.','At least one door sash has to open.'));
  else if(o.k!=='s'&&sw>(o.k==='w'?90:100))r.push(T(`ფრთა ${sw} სმ სიგანისაა და მძიმე იქნება. გირჩევთ, ფრთები დაამატოთ.`,`The sash is ${sw} cm wide and will be heavy. We suggest more sashes.`));
  else if(sw<(o.k==='w'?40:60))r.push(T(`ფრთა მხოლოდ ${sw} სმ სიგანისაა. გირჩევთ ნაკლებ ფრთას.`,`Each sash is only ${sw} cm wide. We suggest fewer sashes.`));
  if(o.s[0]==='a'||o.s[o.s.length-1]==='b')r.push(T('კიდეში მდგომი ფრთა კედლისკენ ვერ გასრიალდება. შეუცვალეთ მიმართულება.','A sash at the edge cannot slide towards the wall. Change its direction.'));
  if(o.w*o.h>50000&&o.p!=='c')r.push(T('ასეთი დიდი ზომისთვის ალუმინი უფრო მტკიცეა.','For something this large, aluminium is stiffer.'));$('.tip').textContent=r[0]||''};
 const draw=()=>A.draw($('.el'),A.o,{sel:A.o.s.length>1?sel:-1});
 const upd=()=>{const o=A.o,R=A.R[o.k],c=A.calc(o);for(const[i,a,b]of[['w',R[0],R[1]],['h',R[2],R[3]]]){const e=$('[data-r='+i+']');e.min=a;e.max=b;e.value=o[i];e.style.setProperty('--p',(o[i]-a)/(b-a)*100+'%');e.setAttribute('aria-valuetext',o[i]+' '+T('სმ','cm'));const n=$('[data-n='+i+']');n.min=a;n.max=b;if(document.activeElement!==n)n.value=o[i]}
  const q=$('[data-n=q]');if(q&&document.activeElement!==q)q.value=o.q;tips();draw();const cn=$('.cn');if(cn)cn.textContent=A.n(o.c,A.C);$('.pr').textContent=A.range(c);$('.dd').textContent=A.days(c);const v=$('.vt');if(v)v.textContent=o.k==='s'?T('ხედი ოთახიდან. ისარი აჩვენებს, საით სრიალებს ფრთა.','Seen from inside the room. The arrow shows which way the sash slides.'):T('ხედი ოთახიდან. სამკუთხედის წვერი სახელურის მხარესაა.','Seen from inside the room. The tip of the triangle is on the handle side.')};
 const size=(i,v)=>{const R=A.R[A.o.k];return i==='q'?K.clamp(v,1,30):K.clamp(v,...(i==='w'?R.slice(0,2):R.slice(2)))};
 box.addEventListener('change',e=>{const t=e.target,n=t.name.slice(1),v=t.value;
  if(n==='k'){A.set({...A.start[v]},'kind');K.$(`[name=bk][value=${v}]`,box).focus({preventScroll:true})}
  else if(n==='n'){A.set({s:A.lay[A.o.k][+v]},'b');first();sash();upd()}
  else if(n==='si'){sel=+v;sash();draw();K.$$('[name=bsi]',box)[sel].focus({preventScroll:true})}
  else if(n==='h')A.set({s:[...A.o.s].map((c,i)=>i===sel?v:c).join('')},'b');
  else if('pcg'.includes(n)&&n)A.set({[n]:v},'b');else if(t.type==='checkbox')A.set({[v]:+t.checked},'b');
  else if(t.dataset.n){const x=size(t.dataset.n,parseInt(v,10)||A.o[t.dataset.n]);t.value=x;A.set({[t.dataset.n]:x},'b')}});
 box.addEventListener('input',e=>{const t=e.target;if(t.dataset.r)A.set({[t.dataset.r]:size(t.dataset.r,+t.value)},'b')});
 box.addEventListener('click',e=>{const s=e.target.dataset&&e.target.dataset.s;if(s!==undefined){sel=+s;sash();draw()}const z=e.target.closest('[data-z]');if(z)A.set({q:size('q',A.o.q+ +z.dataset.z)},'b');
  if(e.target.closest('.go')){A.set({},'go');if(K.$('#ask')){e.preventDefault();A.toForm()}}});
 let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(draw,80)}).observe($('.el'));
 first();A.sub(src=>{if(src!=='b'){if(src!=='go')first();panel()}upd()});K.onLang(()=>{panel();upd()})};
/* request form, the same on the home and contact pages: id="f". The chosen window goes along, if there is one */
A.form=()=>{const $=K.$,f=$('#f'),T=K.t;let dy,tv=0;const TM=[['დილით','Morning'],['შუადღისას','Midday'],['საღამოს','Late afternoon']];
 if($('#dy'))dy=L.days($('#dy'),{start:1,skip:[0],count:6});
 if($('#tm')){K.onLang(()=>$('#tm').innerHTML=TM.map((x,i)=>`<label><input type="radio" name="time" value="${i}"${i===tv?' checked':''}><span>${T(...x)}</span></label>`).join(''));$('#tm').addEventListener('change',e=>tv=+e.target.value)}
 const ord=$('.ord'),none=$('.noord');
 const show=()=>{ord.hidden=!A.on;if(none)none.hidden=A.on;if(!A.on)return;const o=A.o,c=A.calc(o);$('.ot',ord).textContent=A.short(o);$('.ox',ord).textContent=[A.n(o.p,A.P),A.n(o.c,A.C).toLowerCase(),A.n(o.g,A.G).toLowerCase()].join(', ');$('.op',ord).textContent=A.range(c);
  A.draw($('.el',ord),o,{dims:false,person:false,tight:true,thin:true});const ch=$('.oc',ord);if(!ch.getAttribute('href').startsWith('#'))ch.href=A.root+'windows/?'+A.q(o)+'#calc'};
 A.sub(show);K.onLang(show);$('.od',ord).addEventListener('click',()=>{A.clear();if(location.search)try{history.replaceState(null,'',location.pathname)}catch(e){}$('#nm').focus()});
 const v=i=>{const e=$(i);return e?e.value.trim():''};
 f.addEventListener('submit',e=>{e.preventDefault();
  K.message({to:'ARDIWIN',text:[T('გამარჯობა! მინდა, ფანჯრები ამიზომოთ.','Hello! I would like to book a measuring visit.'),A.on?'\n'+A.text(A.o)+'\n':'',v('#wh')&&T('მისამართი: ','Address: ')+v('#wh'),dy&&T('სასურველი დრო: ','Preferred time: ')+dy.text+', '+T(...TM[tv]).toLowerCase(),v('#nt'),v('#nm')+(v('#ph')?', '+v('#ph'):'')].filter(Boolean).join('\n')})})};
/* phone: the fixed button carries the price of the chosen window */
A.bar=()=>{const b=K.$('.bar .m');if(!b)return;const f=()=>{b.innerHTML=K.t('ჩაეწერეთ აზომვაზე','Book a measuring visit')+(A.on?`<small>${A.range(A.calc(A.o))}</small>`:'')};A.sub(f);K.onLang(f)};
A.go=()=>{A.init();K.$$('.quick').forEach(A.quick);K.$$('.builder').forEach(A.builder);if(K.$('#f'))A.form();A.examples();A.bar();
 /* links to the form on this page */
 K.$$('a[href="#ask"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();A.toForm()}))};

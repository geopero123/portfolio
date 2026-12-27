/* Event menus as listed on ebill.ge/events/erahall, read 26 Dec 2026 */
const DISH=[["შოთის პური","Shoti bread"],["იმერული ხაჭაპური","Imeretian khachapuri"],["ლობიანი","Lobiani, bean bread"],["მჭადი","Mchadi, corn bread"],["ხორციანი ბლინი","Meat pancakes"],["პიცა მარგარიტა","Pizza Margherita"],["იმერული ყველი","Imeretian cheese"],["ნადუღი სულგუნის ფირფიტებში","Nadughi in sulguni sheets"],["ყველის ასორტი: იმერული, სულგუნი","Cheese plate: Imeretian, sulguni"],["ყველის ასორტი: იმერული, სულგუნი, შებოლილი","Cheese plate: Imeretian, sulguni, smoked"],["ფხალის ასორტი","Pkhali selection"],["სოკოს სალათი ნიგვზით","Mushroom salad with walnuts"],["ქათმის სალათი","Chicken salad"],["კიტრი და პომიდორი მწვანილით","Cucumber and tomato with herbs"],["კიტრისა და პომიდვრის სალათი","Cucumber and tomato salad"],["შავი და მწვანე ზეთისხილი","Black and green olives"],["მწნილის ასორტი","Pickles"],["ხბოს ხორცის სალათი","Veal salad"],["სალათი „ოქროს შემოდგომა“","Golden Autumn salad"],["ცეზარი","Caesar salad"],["ბერძნული სალათი","Greek salad"],["შემწვარი გოჭი","Roast suckling pig"],["წიწილა ტაბაკა","Chicken tabaka"],["წიწილა კივისა და ტარხუნის სოუსში","Chicken in kiwi and tarragon sauce"],["წიწილა ტყემალში","Chicken in tkemali"],["შემწვარი წიწილა","Fried chicken"],["წიწილა ალუბლის სოუსში","Chicken in cherry sauce"],["მოხარშული დედალი ბაჟეში","Boiled hen in bazhe, walnut sauce"],["მოხარშული ასატრინა","Boiled sturgeon"],["სათალი","Satali fish"],["ორაგული ქინძმარში","Salmon in coriander vinegar"],["შემწვარი სკუმბრია","Fried mackerel"],["შემწვარი კალმახი","Fried trout"],["ოსტრი, საქონლის ცხარე","Ostri, spicy beef stew"],["კახური ხაშლამა","Kakhetian khashlama"],["ცხვრის შილაფლავი","Shila pilaf with lamb"],["ლობიო","Lobio, bean stew"],["ხბოს ჩაშუშული","Veal chashushuli"],["ხბოს ნეკნები აჯიკით","Veal ribs with adjika"],["ტოლმა ვაზის ფოთოლში","Tolma in vine leaves"],["აფხაზურა","Abkhazura"],["იმერული კუპატი","Imeretian kupati sausage"],["მეგრული კუპატი","Megrelian kupati sausage"],["იმერული კუჭმაჭი","Imeretian kuchmachi"],["კუჭმაჭი ნიგვზით","Kuchmachi with walnuts"],["„მადამ ბოვარი“","Madame Bovary"],["ხბოს ჯიგარი კეცზე","Veal liver in a clay pan"],["ოჯახური ღორის ხორცით","Ojakhuri with pork"],["ღორის მწვადი","Pork mtsvadi"],["ქათმის მწვადი","Chicken mtsvadi"],["ორაგულის მწვადი","Salmon mtsvadi"],["შემწვარი მწყერი","Roast quail"],["ქაბაბი","Kebab"],["კარტოფილი კამით","Potatoes with dill"],["კარტოფილი მექსიკურად","Mexican-style potatoes"],["კარტოფილი ფრი","French fries"],["სოკო კეცზე","Mushrooms in a clay pan"],["სოკო კეცზე სულგუნით","Mushrooms with sulguni in a clay pan"],["ტყემალი","Tkemali, plum sauce"],["ტომატის საწებელი","Tomato sauce"],["ტკბილი ფლავი","Sweet pilaf"],["სეზონური ხილი","Seasonal fruit"],["ლიმონათი „ზედაზენი“","Zedazeni lemonade"],["ბორჯომი","Borjomi"],["წყალი","Water"],["წყალი შუშის ბოთლით","Water in glass bottles"]];
const CAT=[["ცომეული","Breads and pastry"],["ყველი","Cheese"],["სალათები და ცივი კერძები","Cold starters and salads"],["ხორცის კერძები","Main meat dishes"],["თევზი","Fish"],["ცხელი კერძები","Hot dishes"],["მაყალზე","From the grill"],["ბოსტნეული","Vegetables"],["სოუსი","Sauces"],["დესერტი","Dessert"],["უალკოჰოლო სასმელი","Soft drinks"]];
const MENU=[{"p":58,"c":[[0,[0,1,2,3,4]],[1,[6,7]],[2,[10,18,19,14,15,16]],[5,[33,41,45]],[6,[48,49]],[7,[55,56]],[8,[58]],[9,[61]],[10,[62,63]]]},{"p":60,"c":[[0,[0,1,2,3,4]],[1,[6,7]],[2,[10,11,12,13,15,16]],[4,[30,31]],[5,[33,34,35,36]],[7,[53,56]],[8,[58]],[9,[60]],[10,[62,63]]]},{"p":65,"c":[[0,[0,1,3,4]],[1,[8,7]],[2,[10,19,14,15]],[4,[32]],[5,[47,41,45]],[6,[48,52]],[7,[54]],[8,[58,59]],[10,[62,63,64]]]},{"p":70,"c":[[0,[0,1,5,4]],[1,[8]],[2,[10,19,14,15]],[5,[47,39,45]],[6,[48,49]],[7,[54,56]],[8,[58]],[10,[62,63,64]]]},{"p":75,"c":[[0,[0,1,3,4]],[1,[9]],[2,[10,18,20,13,15,16]],[3,[24]],[5,[37,47,42,34]],[6,[48,49]],[7,[55,57]],[8,[58]],[9,[61]],[10,[62,63,64]]]},{"p":80,"c":[[0,[0,1,3,4]],[1,[8]],[2,[10,18,13,15,16]],[3,[21,25]],[4,[29]],[5,[33,39,41,45]],[6,[48,49]],[7,[54,56]],[8,[58]],[9,[61]],[10,[62,63,64]]]},{"p":90,"c":[[0,[0,1,3,4]],[1,[8,7]],[2,[10,18,19,14,15,16]],[3,[21,26]],[4,[29]],[5,[33,40,34,45]],[6,[48]],[7,[54,57]],[8,[58]],[9,[61]],[10,[62,63,64]]]},{"p":110,"c":[[0,[0,1,3,4]],[1,[8]],[2,[10,18,13,15,16,44]],[3,[21,22]],[4,[29]],[5,[33,39,41,46,34,45]],[6,[48,50]],[7,[54,57]],[8,[58]],[9,[61]],[10,[62,63,64]]]},{"p":120,"c":[[0,[0,1,3,4]],[1,[8]],[2,[10,12,13,15,16,17]],[3,[21,23]],[4,[29]],[5,[33,38,39,40,34,45]],[6,[48,50,51]],[7,[54,57]],[8,[58]],[9,[61]],[10,[62,63,64]]]},{"p":135,"c":[[0,[0,1,3,4]],[1,[8,7]],[2,[10,12,13,15,16,17]],[3,[21,22]],[4,[28,29]],[5,[37,38,39,40,43,34,45]],[6,[48,50]],[7,[54,57]],[8,[58]],[9,[61]],[10,[62,63,65]]]},{"p":170,"c":[[0,[0,1,3,4]],[1,[8,7]],[2,[10,12,13,15,16]],[3,[21,27,22]],[4,[29]],[5,[33,38,39,41,46,34,45]],[6,[48,50]],[7,[54,57]],[8,[58]],[9,[61]],[10,[62,63,64]]]}];
/* Seating drawn from above. 10 units = 1 metre. Returns {svg,w,h,tables,max} */
const plan=(g,shape,{dance=true,couple=false}={})=>{
  const o=[],f=x=>+x.toFixed(1);let W,H,t=0,mx=0,n,dz=null;const rest=couple?g-2:g;
  const chair=(x,y,a)=>`<rect class="ch" x="-2.1" y="-1.7" width="4.2" height="3.4" rx="1.3" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"/>`;
  const split=(n)=>Array.from({length:n},(_,i)=>Math.floor(rest/n)+(i<rest%n?1:0));
  if(shape==='round'){
    n=Math.ceil(rest/10);const S=split(n),P=36,dw=dance&&n>3?(n>13?3:2):0,dh=dw?(n>20?2:1):0;
    let cols=Math.max(dw?dw+2:2,Math.round(Math.sqrt((n+dw*dh)*1.7)));if(dw&&(cols-dw)%2)cols++;if(!dw)cols=Math.min(cols,n);
    let i=0,r=0;const top=dance&&!dw?34:couple&&!dw?16:4;const pos=[];
    while(i<n){const side=r<dh,free=side?cols-dw:cols,k=Math.min(free,n-i);
      for(let c=0;c<k;c++){const x=side?(c<free/2?c:c+dw):c+(cols-k)/2;pos.push([x*P+P/2+4,r*P+P/2+top])}i+=k;r++}
    W=cols*P+8;H=Math.max(r,dh)*P+top+4;
    if(dw)dz=[4+(cols-dw)/2*P+4,couple?18:8,dw*P-8,dh*P-(couple?16:8)+2];else if(dance)dz=[W/2-24,couple?14:6,48,couple?20:26];
    pos.forEach(([x,y],k)=>{const s=S[k];mx=Math.max(mx,s);let c='';for(let q=0;q<s;q++){const a=q/s*360;c+=chair(x+12.2*Math.sin(a*Math.PI/180),y-12.2*Math.cos(a*Math.PI/180),a)}
      o.push(`<g style="--n:${k}">${c}<circle class="tb" cx="${f(x)}" cy="${f(y)}" r="9"/></g>`)});t=n;
  }else{
    n=Math.max(1,Math.ceil(rest/24));const S=split(n),ranks=n>7?2:1,cols=Math.ceil(n/ranks),P=31,sp=6.4;
    const L=Math.ceil(Math.max(...S)/2)*sp+3,top=dance?46:couple?20:8;W=Math.max(cols*P+10,dance?84:44);H=top+ranks*(L+12)+2;
    if(dance)dz=[W/2-Math.min(W-16,96)/2,couple?18:8,Math.min(W-16,96),couple?24:32];
    S.forEach((s,k)=>{const r=Math.floor(k/cols),inr=r===ranks-1?n-cols*(ranks-1):cols,x=W/2+((k%cols)-(inr-1)/2)*P,y=top+r*(L+12)+3,l=Math.ceil(s/2)*sp+1.5;mx=Math.max(mx,s);let c='';
      for(let q=0;q<s;q++){const left=q%2===0;c+=chair(x+(left?-7.6:7.6),y+Math.floor(q/2)*sp+sp/2+.8,90)}
      o.push(`<g style="--n:${k}">${c}<rect class="tb" x="${f(x-4.8)}" y="${f(y)}" width="9.6" height="${f(l)}" rx=".8"/></g>`)});t=n;
  }
  let pre='';if(dz)pre+=`<rect class="dz" x="${f(dz[0])}" y="${f(dz[1])}" width="${f(dz[2])}" height="${f(dz[3])}"/><text class="dt" x="${f(dz[0]+dz[2]/2)}" y="${f(dz[1]+dz[3]/2+1.8)}">${K.t('საცეკვაო','Dancing')}</text>`;
  if(couple){pre+=`${chair(W/2-4,3.6,0)}${chair(W/2+4,3.6,0)}<rect class="tb hd" x="${f(W/2-13)}" y="5.4" width="26" height="8" rx=".8"/>`}
  return{w:W,h:H,tables:t+(couple?1:0),max:mx,svg:`<svg viewBox="-1 -1 ${f(W+2)} ${f(H+2)}" role="img" aria-label="${K.t(`${g} სტუმრის განლაგება ზემოდან`,`Seating for ${g} guests from above`)}"><rect class="rm" x="0" y="0" width="${f(W)}" height="${f(H)}"/>${pre}${o.join('')}</svg>`}};
const $=K.$,$$=K.$$,TEL='ერა ჰოლი';
const HOURS=Object.fromEntries(['mon','tue','wed','thu','fri','sat','sun'].map(d=>[d,['11:00','01:00']]));
const KIND={wedding:['ქორწილი','Wedding',120],birthday:['დაბადების დღე','Birthday',70],christening:['ნათლობა','Christening',80],company:['კორპორატივი','Company evening',90],memorial:['ქელეხი','Memorial meal',60]};
const TAG={60:['ქელეხის მენიუ','Memorial menu'],70:['დაბადების დღისთვის','For a birthday'],120:['საქორწილო მენიუ','Wedding menu'],135:['საქორწილო მენიუ','Wedding menu'],170:['150 სტუმრიდან','From 150 guests']};
const menu=p=>MENU.find(m=>m.p===+p),count=m=>m.c.reduce((a,c)=>a+c[1].length,0);
const tag=p=>TAG[p]?K.t(...TAG[p]):K.t('ყველა ზეიმისთვის','For any celebration');
const mname=p=>p+' ₾'+(TAG[p]&&p!=170?', '+tag(p).replace(' მენიუ','').replace(' menu',''):'');
const kn=k=>K.t(...KIND[k]);
const money=x=>Math.round(x).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0')+' ₾';
const dishes=m=>m.c.map(([c,d])=>`<div class="dg"><h4>${K.t(...CAT[c])}</h4><ul>${d.map(i=>`<li>${K.t(...DISH[i])}</li>`).join('')}</ul></div>`).join('');
/* the plan travels between pages */
let S={k:'wedding',g:80,m:120,s:'round',d:''};
try{const s=JSON.parse(sessionStorage.getItem('era-plan')||'null');if(s)S={...S,...s}}catch(e){}
{const q=new URLSearchParams(location.search);if(KIND[q.get('k')]){S.k=q.get('k');S.m=KIND[S.k][2]}if(menu(q.get('m')))S.m=+q.get('m');if(+q.get('g')>=10&&+q.get('g')<=500)S.g=Math.round(+q.get('g'))}
if(S.m===170&&S.g<150)S.g=150;
const total=()=>S.g*S.m,low=()=>S.m===170&&S.g<150;
const save=()=>{try{sessionStorage.setItem('era-plan',JSON.stringify(S))}catch(e){}};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=s=>{if(!s)return'';const[y,m,d]=s.split('-').map(Number);const[w,x]=L.date(new Date(y,m-1,d)).split(', ');return K.t(`${y} წლის ${x}, ${w}`,`${w}, ${x} ${y}`)};
const tomorrow=()=>{const d=L.now();d.setDate(d.getDate()+1);return iso(d)};
if(S.d&&S.d<tomorrow())S.d='';
/* phone menu */
{const p=$('#mn');if(p){$('.mb').addEventListener('click',()=>p.showModal());$('.mx',p).addEventListener('click',()=>p.close());$$('a',p).forEach(a=>a.addEventListener('click',()=>p.close()))}}
/* one plan S for the whole site: every form writes to it, set() redraws whatever is on the page */
const subs=[],set=(o,src)=>{Object.assign(S,o);save();subs.forEach(f=>f(src))},G=g=>K.t(`${g} სტუმარი`,`${g} guests`);
const opts=(el,list,v)=>{el.innerHTML=list.map(([a,b])=>`<option value="${a}"${''+a===''+v?' selected':''}>${b}</option>`).join('')};
const shortDay=s=>{if(!s)return K.t('აირჩიეთ დღე','Choose a day');const[y,m,d]=s.split('-').map(Number),x=new Date(y,m-1,d);return L.date(x).split(', ')[1]};
/* fields with the same names behave the same everywhere */
const fields=f=>{const q=n=>f.elements[n],w=$('.dw',f),d=q('d');if(d){d.min=tomorrow();d.addEventListener('click',()=>{try{d.showPicker()}catch(e){}});d.addEventListener('change',()=>set({d:d.value}))}
  q('k').addEventListener('change',()=>set({k:q('k').value,m:KIND[q('k').value][2]}));
  if(q('m'))q('m').addEventListener('change',()=>set({m:+q('m').value}));
  const g=q('g');if(g){g.addEventListener('input',()=>{if(+g.value>=10&&+g.value<=500)set({g:Math.round(+g.value)},g)});g.addEventListener('change',()=>set({g:K.clamp(Math.round(+g.value)||S.g,10,500)}))}
  $$('[data-st]',f).forEach(b=>b.addEventListener('click',()=>set({g:K.clamp(S.g+ +b.dataset.st,10,500)})));
  const up=src=>{q('k').value=S.k;if(q('m'))q('m').value=S.m;if(g&&src!==g)g.value=S.g;if(d){d.value=S.d;$('[data-day]',w).textContent=shortDay(S.d);w.classList.toggle('no',!S.d)}};
  K.onLang(()=>{opts(q('k'),Object.keys(KIND).map(k=>[k,kn(k)]),S.k);if(q('m'))opts(q('m'),MENU.map(m=>[m.p,mname(m.p)]),S.m);up()});subs.push(up)};
/* first screen: quick start */
{const f=$('#qk');if(f){fields(f);const up=()=>{$('[data-q1]',f).textContent=K.t(`${G(S.g)}, ${S.m} ₾-იანი მენიუ`,`${G(S.g)}, the ${S.m} ₾ menu`);L.num($('[data-tot]',f),total(),money)};K.onLang(up);subs.push(up);
  f.addEventListener('submit',e=>{e.preventDefault();$('#menus').scrollIntoView({behavior:K.reduced?'auto':'smooth'})})}}
/* occasion cards choose their menu */
$$('.kl a[data-k]').forEach(a=>a.addEventListener('click',()=>set({k:a.dataset.k,m:KIND[a.dataset.k][2]})));
/* eleven plates, the chosen one opens its list */
{const row=$('#plates');if(row){const box=$('#cloth');let was=0;
  const up=()=>{$$('button',row).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===S.m));const m=menu(S.m);if(was!==S.m+K.lang){was=S.m+K.lang;
    box.innerHTML=`<div class="chd"><p class="cp">${S.m} ₾</p><p class="ct">${tag(S.m)}</p><p class="cs">${K.t(`${count(m)} დასახელება, ფასი ერთ სტუმარზე`,`${count(m)} items, price per guest`)}</p><p class="cg"><span></span><b></b></p><a class="btn" href="#ask">${K.t('შეამოწმეთ თარიღი','Check your date')}</a><a class="a" href="#plan">${K.t('ნახეთ მაგიდების განლაგება','See the seating')}</a></div><div class="cds">${dishes(m)}</div>`;
    const s=row.parentElement;const b=$('[aria-pressed=true]',row);if(row.scrollWidth>row.clientWidth+2)row.scrollTo({left:b.offsetLeft-row.clientWidth/2+b.offsetWidth/2,behavior:'auto'})}
    $('.cg span',box).textContent=low()?K.t('150 სტუმრიდან მზადდება','For 150 guests or more'):G(S.g);$('.cg b',box).textContent=low()?money(150*170):money(total())};
  K.onLang(()=>{row.innerHTML=MENU.map(m=>`<button type="button" data-p="${m.p}" aria-label="${K.t(`${m.p} ლარიანი მენიუ, ${tag(m.p)}`,`The ${m.p} GEL menu, ${tag(m.p)}`)}"><b>${m.p}\u00a0₾</b></button>`).join('');was=0;up()});subs.push(up);addEventListener('load',()=>{was=0;up()});
  row.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set({m:+b.dataset.p})})}}
/* seating from above, with the total */
{const w=$('#planner');if(w){fields(w);const q=n=>w.elements[n],r=q('r'),dr=$('#draw');let last='';
  const up=()=>{const mem=S.k==='memorial',cp=S.k==='wedding',p=plan(S.g,S.s,{dance:!mem,couple:cp}),key=[S.g,S.s,mem,cp,K.lang].join();if(key!==last){dr.innerHTML=p.svg;last=key}
    r.value=S.g;r.style.setProperty('--p',(Math.min(S.g,250)-10)/240*100+'%');q('s').value=S.s;$('#gn').textContent=S.g;
    const n=p.tables-(cp?1:0);$('#rs').textContent=K.t(`${n} მაგიდა, თითოსთან ${p.max} სტუმრამდე${cp?', და ნეფე-პატარძლის მაგიდა':''}.`,`${n} ${n>1?'tables':'table'} with up to ${p.max} guests${n>1?' at each':''}${cp?', and one for the couple':''}.`);
    $('#rg').textContent=`${S.g} × ${S.m} ₾`;L.num($('#rt'),total(),money,300);$('.warn',w).hidden=!low()};
  K.onLang(up);subs.push(up);r.addEventListener('input',()=>set({g:+r.value}));
  $$('[name=s]',w).forEach(x=>x.addEventListener('change',()=>set({s:x.value})));
  $('[data-fix]',w).addEventListener('click',()=>set({g:150}));w.addEventListener('submit',e=>e.preventDefault())}}
/* the request */
$$('form.rq').forEach(f=>{fields(f);const q=n=>f.elements[n],o=$('[data-sum]',f);
  const up=()=>{o.innerHTML=low()?`<span>${K.t('170 ₾-იანი მენიუ 150 სტუმრიდან მზადდება.','The 170 ₾ menu is for 150 guests or more.')}</span>`:`<span>${S.g} × ${S.m} ₾</span><b>${money(total())}</b>`};K.onLang(up);subs.push(up);
  f.addEventListener('submit',e=>{e.preventDefault();const n=q('note')?.value.trim(),v=x=>q(x).value.trim(),sh=S.s==='long';
    K.message({to:K.t('ერა ჰოლი','Era Hall'),text:K.t(`გამარჯობა! მაინტერესებს, თავისუფალია თუ არა დარბაზი ამ დღეს.\n\nღონისძიება: ${kn(S.k)}\nთარიღი: ${day(S.d)||'ჯერ არ აგვირჩევია'}\nსტუმრები: ${S.g}\nმაგიდები: ${sh?'გრძელი':'მრგვალი'}\nმენიუ: ${S.m} ₾ ერთ სტუმარზე${low()?' (ვიცი, რომ 150 სტუმრიდან მზადდება)':`\nჯამი: ${money(total())}`}${n?`\nდამატებით: ${n}`:''}\n\nსახელი: ${v('n')}\nტელეფონი: ${v('t')}`,
     `Hello! I would like to know if the hall is free on this day.\n\nOccasion: ${kn(S.k)}\nDate: ${day(S.d)||'not chosen yet'}\nGuests: ${S.g}\nTables: ${sh?'long':'round'}\nMenu: ${S.m} ₾ per guest${low()?' (I know it is for 150 guests or more)':`\nTotal: ${money(total())}`}${n?`\nNote: ${n}`:''}\n\nName: ${v('n')}\nPhone: ${v('t')}`)})})});
/* hall page: plans at one common scale */
K.onLang(()=>$$('[data-plan]').forEach(e=>{const[g,s,c]=e.dataset.plan.split(' ');e.innerHTML=plan(+g,s,{couple:c==='c',dance:c!=='n'}).svg}));
/* menus page: compare all eleven */
{const led=$('#ledger');if(led){const show=[3,4,5,6,2];K.onLang(()=>{const op=$$('details[open]',led).map(d=>d.dataset.p);
  led.innerHTML=`<div class="lhd" aria-hidden="true"><span>${K.t('ფასი','Price')}</span><span>${K.t('მენიუ','Menu')}</span>${show.map(c=>`<span>${K.t(...CAT[c])}</span>`).join('')}<span></span></div>`+MENU.map(m=>{const n=c=>(m.c.find(x=>x[0]===c)||[0,[]])[1].length;
   return `<details data-p="${m.p}" id="m${m.p}"${op.includes(''+m.p)?' open':''}><summary><b class="lp">${m.p} ₾</b><span class="ln">${tag(m.p)}<small>${K.t(`სულ ${count(m)} დასახელება`,`${count(m)} items`)}</small></span>${show.map(c=>`<span class="lc${n(c)?'':' no'}"><i>${K.t(...CAT[c])}</i>${n(c)||K.t('არა','none')}</span>`).join('')}<span class="lx" aria-hidden="true"></span></summary><div class="lb"><div class="cds">${dishes(m)}</div><button type="button" class="btn ol" data-pick="${m.p}">${K.t('ნახეთ ჯამი ამ მენიუთი','See the total for this menu')}</button></div></details>`}).join('')});
  led.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;const m=+b.dataset.pick;set({m,g:m===170?Math.max(150,S.g):S.g});$('#plan').scrollIntoView({behavior:K.reduced?'auto':'smooth'})})}}
L.status(HOURS);

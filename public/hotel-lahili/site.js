/* S: the stay (arrival, nights, guests, room), shared by the four pages and kept while the visitor moves between them. Needs kit.js and live.js. */
(function(){
const S=window.S={},$=K.$,$$=K.$$;
/* name ka, name en, sleeps, [October to June, July to September] sample prices a night */
const R={double:['ორადგილიანი ოთახი','Standard double',2,[310,370]],junior:['ნახევრად ლუქსი','Junior suite',2,[430,520]],economy:['ეკონომი, ორი საწოლით','Economy twin',2,[240,290]],twin:['ოთახი ორი საწოლით','Standard twin',2,[290,350]],suite:['ლუქსი ოთხ სტუმარზე','Suite for four',4,[560,680]]};
/* ka, short ka, "in" ka, "from" ka, en */
const M=[['იანვარი','იან','იანვარში','იანვრიდან','January'],['თებერვალი','თებ','თებერვალში','თებერვლიდან','February'],['მარტი','მარ','მარტში','მარტიდან','March'],['აპრილი','აპრ','აპრილში','აპრილიდან','April'],['მაისი','მაი','მაისში','მაისიდან','May'],['ივნისი','ივნ','ივნისში','ივნისიდან','June'],['ივლისი','ივლ','ივლისში','ივლისიდან','July'],['აგვისტო','აგვ','აგვისტოში','აგვისტოდან','August'],['სექტემბერი','სექ','სექტემბერში','სექტემბრიდან','September'],['ოქტომბერი','ოქტ','ოქტომბერში','ოქტომბრიდან','October'],['ნოემბერი','ნოე','ნოემბერში','ნოემბრიდან','November'],['დეკემბერი','დეკ','დეკემბერში','დეკემბრიდან','December']];
const WD=[['კვი','Sun'],['ორშ','Mon'],['სამ','Tue'],['ოთხ','Wed'],['ხუთ','Thu'],['პარ','Fri'],['შაბ','Sat']];
S.M=M;S.R=R;
const day=864e5,now=L.now(),T0=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const from=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)},diff=(a,b)=>Math.round((b-a)/day);
const LAST=add(T0,365),MAXN=21;
let s={};try{s=JSON.parse(sessionStorage.getItem('lahili')||'{}')}catch(e){}
/* a stay to begin with: the Friday about three weeks from now, three nights, two guests */
let a0=add(T0,21+(12-T0.getDay())%7),a=/^\d{4}-\d\d-\d\d$/.test(s.a||'')?from(s.a):a0;if(!(a>=T0&&a<=LAST))a=a0;
let n=K.clamp(Math.round(+s.n)||3,1,MAXN),g=K.clamp(Math.round(+s.g)||2,1,4),r=Object.hasOwn(R,s.r)?s.r:'double';
const fits=()=>{if(R[r][2]<g)r='suite'};fits();
const high=d=>d.getMonth()>5&&d.getMonth()<9?1:0;
const total=k=>{let t=0;for(let i=0;i<n;i++)t+=R[k][3][high(add(a,i))];return t};
const mixed=()=>high(a)!==high(add(a,n-1));
const fm=x=>{x=Math.round(x);return(x>999?String(x).replace(/(\d)(\d{3})$/,K.t('$1\u00a0$2','$1,$2')):x)+'\u00a0₾'};
const nm=k=>K.t(R[k][0],R[k][1]),mn=i=>K.t(M[i][0],M[i][4]);
const NT=()=>K.t(`${n} ღამე`,`${n} night${n>1?'s':''}`),GT=()=>K.t(`${g} სტუმარი`,`${g} guest${g>1?'s':''}`);
const short=d=>K.t(`${WD[d.getDay()][0]}, ${d.getDate()} ${M[d.getMonth()][1]}`,`${WD[d.getDay()][1]}, ${d.getDate()} ${M[d.getMonth()][4].slice(0,3)}`);
const span=()=>{const b=add(a,n),x=a.getMonth(),y=b.getMonth();return x===y?K.t(`${a.getDate()}-${b.getDate()} ${mn(x)}`,`${a.getDate()} to ${b.getDate()} ${mn(x)}`):K.t(`${a.getDate()} ${mn(x)} - ${b.getDate()} ${mn(y)}`,`${a.getDate()} ${mn(x)} to ${b.getDate()} ${mn(y)}`)};
const set=(q,t)=>$$(q).forEach(e=>e.textContent=t);
const extra=[];S.onPaint=f=>{extra.push(f);f()};
Object.defineProperties(S,{m:{get:()=>a.getMonth()},stay:{get:()=>({a:iso(a),n,g,r,total:total(r)})}});
const paint=S.paint=()=>{try{sessionStorage.setItem('lahili',JSON.stringify({a:iso(a),n,g,r}))}catch(e){}
  const b=add(a,n),low=g>2?'suite':'economy';
  set('[data-da]',short(a));set('[data-db]',short(b));set('[data-gv]',g);set('[data-nv]',n);
  $$('button[data-n]').forEach(e=>e.disabled=+e.dataset.n<0?n<=1:n>=MAXN);$$('button[data-g]').forEach(e=>e.disabled=+e.dataset.g<0?g<=1:g>=4);
  set('[data-stay]',`${NT()}, ${GT()}`);$$('[data-from]').forEach(e=>L.num(e,total(low),x=>K.t(`${fm(x)}-დან`,`from ${fm(x)}`)));
  set('[data-stay2]',`${span()}, ${GT()}.`);set('[data-tn]',K.t(` ${NT()}`,` for ${NT()}`));
  $$('[data-lp]').forEach(e=>e.textContent=fm(R[e.dataset.lp][3][0]));$$('[data-hp]').forEach(e=>e.textContent=fm(R[e.dataset.hp][3][1]));
  $$('.se>[data-se]').forEach(e=>e.classList.toggle('on',mixed()||+e.dataset.se===high(a)));
  $$('[data-t]').forEach(e=>L.num(e,total(e.dataset.t),fm));$$('[data-tot]').forEach(e=>L.num(e,total(r),fm));
  $$('[data-k].rm').forEach(e=>{const ok=R[e.dataset.k][2]>=g;e.classList.toggle('no',!ok)});
  set('[data-rn]',nm(r));set('[data-sum]',`${span()}, ${NT()}, ${GT()}`);set('[data-sum2]',`${span()}, ${NT()}, ${GT()}`);
  $$('[data-room]').forEach(e=>{e.innerHTML=Object.keys(R).map(k=>`<option value="${k}"${R[k][2]<g?' disabled':''}>${K.esc(nm(k))}</option>`).join('');e.value=r});
  extra.forEach(f=>f())};
S.month=m=>{if(m!==a.getMonth()){const f=y=>{const d=new Date(y,m,12,12);return add(d,(12-d.getDay())%7)};let d=f(T0.getFullYear());if(d<T0)d=m===T0.getMonth()?add(T0,2):f(T0.getFullYear()+1);a=d>LAST?LAST:d}paint()};
S.range=(x,k)=>{a=x;n=K.clamp(k,1,MAXN);paint()};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-n],button[data-g],button[data-m],[data-pick],[data-cal],#menu [data-close]');if(!b)return;const d=b.dataset;
  if(d.pick){r=d.pick;if(R[r][2]<g)g=R[r][2];paint()}
  else if(d.cal)S.calendar(d.cal,b);
  else if(d.n){n=K.clamp(n+ +d.n,1,MAXN);paint()}else if(d.g){g=K.clamp(g+ +d.g,1,4);if(g<=2&&r==='suite'&&+d.g<0&&S.was)r=S.was;const o=r;fits();if(o!==r)S.was=o;paint()}
  else if(d.m!==undefined)S.month(+d.m);else $('#menu').close()});
document.addEventListener('change',e=>{if(e.target.matches('[data-room]')){r=e.target.value;S.was=null;paint()}});
/* phone menu */
const mb=$('#mb');mb.addEventListener('click',()=>$('#menu').showModal());$('#menu').addEventListener('close',()=>mb.focus({preventScroll:true}));
matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches&&$('#menu').open)$('#menu').close()});

/* calendar: two months (one on the phone), first press arrival, second press departure */
let dlg,view,pick=null,opener;
S.calendar=(which,btn)=>{opener=btn;pick=which==='b'?a:null;view=new Date(a.getFullYear(),a.getMonth(),1,12);
  if(!dlg){dlg=document.createElement('dialog');dlg.className='cal';document.body.append(dlg);
    dlg.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;
      if(b.dataset.go){view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.go,1,12);return draw(`[data-go="${b.dataset.go}"]`)}
      if(b.dataset.x!==undefined)return dlg.close();
      const d=from(b.dataset.d);if(!pick||d<=pick||diff(pick,d)>MAXN){pick=d;return draw(`[data-d="${b.dataset.d}"]`)}
      S.range(pick,diff(pick,d));pick=null;draw(`[data-d="${b.dataset.d}"]`);setTimeout(()=>dlg.close(),K.reduced?0:260)});
    dlg.addEventListener('keydown',e=>{const st={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],c=document.activeElement?.dataset?.d;if(!st||!c)return;e.preventDefault();const t=add(from(c),st);if(t<T0||t>LAST)return;
      if(!$(`[data-d="${iso(t)}"]`,dlg)){view=new Date(t.getFullYear(),t.getMonth(),1,12);draw()}$(`[data-d="${iso(t)}"]`,dlg)?.focus()});
    dlg.addEventListener('close',()=>opener?.focus({preventScroll:true}))}
  draw();dlg.showModal();$(`[data-d="${iso(which==='b'?add(a,n):a)}"]`,dlg)?.focus()};
const monthBox=f=>{const y=f.getFullYear(),m=f.getMonth(),pad=(f.getDay()+6)%7,len=new Date(y,m+1,0).getDate(),b=pick?null:add(a,n),A=pick||a,lo=R.economy[3][high(f)];
  let h='';for(let i=1;i<=len;i++){const d=new Date(y,m,i,12),off=d<T0||d>LAST,c=+d===+A?'a':b&&+d===+b?'b':b&&d>A&&d<b?'i':'';h+=`<button type="button" data-d="${iso(d)}"${i===1?` style="grid-column:${pad+1}"`:''}${off?' disabled':''} class="${c}"${c==='a'||c==='b'?' aria-pressed="true"':''} aria-label="${L.date(d)}">${i}</button>`}
  return`<div class="cm"><p><b>${mn(m)} ${y}</b><span>${K.t(`ღამე ${fm(lo)}-დან`,`from ${fm(lo)} a night`)}</span></p><div class="cw" aria-hidden="true">${[1,2,3,4,5,6,0].map(i=>`<i>${K.t(...WD[i])}</i>`).join('')}</div><div class="cd">${h}</div></div>`};
function draw(foc){const first=view.getFullYear()===T0.getFullYear()&&view.getMonth()<=T0.getMonth(),nx=new Date(view.getFullYear(),view.getMonth()+1,1,12),end=nx>=LAST;
  dlg.setAttribute('aria-label',K.t('აირჩიეთ თარიღები','Choose your dates'));
  dlg.innerHTML=`<div class="ci"><header><h2>${pick?K.t('როდის გაემგზავრებით?','When do you leave?'):K.t('როდის ჩამოხვალთ?','When do you arrive?')}</h2><button type="button" data-x aria-label="${K.t('დახურვა','Close')}">×</button></header><div class="c2">${monthBox(view)}${monthBox(nx)}</div><footer><button type="button" class="lk" data-go="-1"${first?' disabled':''}>${K.t('წინა თვე','Earlier')}</button><p>${pick?K.t(`ჩამოსვლა: ${short(pick)}`,`Arrival ${short(pick)}`):`${span()}, ${NT()}`}</p><button type="button" class="lk" data-go="1"${end?' disabled':''}>${K.t('შემდეგი თვე','Later')}</button></footer></div>`;
  if(foc)$(foc,dlg)?.focus()}

/* the year in Svaneti, January first: o open, p depends on snow or weather, x closed */
const A=S.A=[
['ooopxxxxxxxp',['თხილამურებით სრიალი','Skiing at Hatsvali and Tetnuldi'],['ჰაწვალი და თეთნულდი, ორივე 50 ₾ დღეში','One pass for both, 50 ₾ a day'],{3:['მხოლოდ თვის დასაწყისში','Only at the start of the month'],11:['2026-ში 20 დეკემბერს გაიხსნა','In 2026 it opened on 20 December']}],
['xxxoooooooox',['ჭალაადის მყინვარი','Chalaadi Glacier'],['წასვლა-წამოსვლა 5,2 კმ, 2 საათი','5.2 km there and back, 2 hours'],{}],
['xxxxxpooopxx',['ქორულდის ტბები','Koruldi Lakes'],['წასვლა-წამოსვლა 14 კმ, 6-10 საათი','14 km there and back, 6 to 10 hours'],{5:['მაღლა შეიძლება თოვლი იდოს','There can still be snow higher up'],9:['მაღლა შეიძლება თოვლი იდოს','There may already be snow higher up']}],
['xxxxpoooopxx',['ერთი დღით უშგულში','Day trip to Ushguli'],['46 კმ, ადგილი მანქანაში 70 ₾-მდე','46 km, a seat in a van up to 70 ₾'],{4:['თოვლმა შეიძლება გზა ჩაკეტოს','Snow can still close the road'],9:['თოვლმა შეიძლება გზა ჩაკეტოს','Snow can already close the road']}],
['xxxxxppooxxx',['ჰაწვალის საბაგირო ზაფხულში','Hatsvali chairlift in summer'],['ზურულდის ქედამდე, დაახლოებით 25 ₾','To the Zuruldi ridge, about 25 ₾'],{5:['ჩვეულებრივ, შუა ივნისიდან','Usually from the middle of June'],6:['2026-ში მხოლოდ 8 აგვისტოს გაიხსნა','In 2026 it opened only on 8 August']}],
['oooooooooooo',['სვანეთის მუზეუმი და კოშკები','Svaneti museum and old towers'],['კოშკებში შესვლა 5-15 ₾, ნაღდი ფულით','Towers cost 5 to 15 ₾, cash only'],{}]];
const TREK=['xxxxxpooopxx',['ლაშქრობა უშგულამდე','Trek to Ushguli'],['ოთხი დღე ფეხით, 57 კმ','Four days on foot, 57 km'],{}];
const count=(i,c)=>A.filter(x=>x[0][i]===c).length,score=i=>count(i,'o')+count(i,'p')/2;
const nextOpen=(z,i)=>{for(let k=1;k<12;k++)if(z[(i+k)%12]!=='x')return(i+k)%12};
const PHO=['winter','winter','winter','spring','spring','summer','summer','summer','september','october','november','winter'];
S.months=()=>{const box=$('#mos'),ul=$('#wl'),figs=$$('[data-ph]');
  K.onLang(()=>{box.innerHTML=M.map((x,i)=>`<button type="button" data-m="${i}" aria-label="${mn(i)}: ${K.t(`ღიაა ${count(i,'o')} ადგილი`,`${count(i,'o')} places open`)}"><i style="--h:${score(i)}"></i><span aria-hidden="true">${K.t(x[1],x[4].slice(0,3))}</span></button>`).join('');
    ul.innerHTML=A.map((x,k)=>`<li data-k="${k}"><div><b>${K.t(...x[1])}</b><p></p></div><span></span></li>`).join('');show()});
  function show(){const m=S.m,o=count(m,'o'),p=count(m,'p');$$('button',box).forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
    figs.forEach(f=>f.classList.toggle('on',f.dataset.ph===PHO[m]));
    $('#wt').textContent=K.t(`${M[m][2]} 6-დან ${o} ღიაა${p?`, ${p} ამინდზეა`:''}`,`${M[m][4]}: ${o} of 6 open${p?`, ${p} uncertain`:''}`);
    $('#pt').textContent=K.t(`ოთახი ${M[m][2]}`,`Your room in ${M[m][4]}`);
    const li=Object.fromEntries($$('li',ul).map(e=>[e.dataset.k,e])),rk={o:0,p:1,x:2},ord=A.map((x,k)=>k).sort((x,y)=>rk[A[x][0][m]]-rk[A[y][0][m]]||x-y);
    A.forEach((x,k)=>{const c=x[0][m],e=li[k];e.className=c;$('p',e).textContent=K.t(...(c==='p'?x[3][m]:x[2]));$('div+span',e).textContent=c==='o'?K.t('ღიაა','Open'):c==='p'?K.t('გააჩნია','Depends'):K.t(M[nextOpen(x[0],m)][3],'From '+M[nextOpen(x[0],m)][4])});
    if(ord.join()!==$$('li',ul).map(e=>e.dataset.k).join())L.flip(ul,()=>ord.forEach(k=>ul.append(li[k])))}
  S.onPaint(()=>ul.children.length&&show())};

/* Mestia page: the same year as a table, the month of the stay marked */
S.matrix=()=>{const box=$('#mx'),B=[...A.slice(0,4),TREK,...A.slice(4)],w={o:['ღიაა','open'],p:['გააჩნია','depends'],x:['დაკეტილია','closed']};
  K.onLang(()=>{box.innerHTML=`<div class="mh"><span></span><div>${M.map((x,i)=>`<button type="button" data-m="${i}" aria-label="${mn(i)}">${K.t(x[1],x[4].slice(0,3))}</button>`).join('')}</div></div>`+B.map(x=>`<div class="mr"><div><b>${K.t(...x[1])}</b><p>${K.t(...x[2])}</p></div><div role="img" aria-label="${M.map((y,i)=>mn(i)+' '+K.t(...w[x[0][i]])).join(', ')}">${[...x[0]].map(c=>`<i class="${c}"></i>`).join('')}</div></div>`).join('');show()});
  function show(){const m=S.m;$$('.mh button',box).forEach((b,i)=>b.setAttribute('aria-pressed',i===m));$$('.mr [role=img]',box).forEach(e=>[...e.children].forEach((c,i)=>c.classList.toggle('s',i===m)));
    const op=B.filter(x=>x[0][m]==='o').length;set('[data-mline]',K.t(`${M[m][2]} შვიდიდან ღიაა ${op}. ოთახი საუზმით ${fm(R.economy[3][high(new Date(2027,m,5))])}-დან.`,`In ${M[m][4]} ${op} of 7 are open. Rooms from ${fm(R.economy[3][high(new Date(2027,m,5))])} a night with breakfast.`))}
  S.onPaint(()=>box.children.length&&show())};

/* booking request */
const f=$('#f');if(f){const v=i=>($('#'+i)?.value||'').trim(),er=$('#er');
  f.addEventListener('input',e=>{if(e.target.value)e.target.removeAttribute('aria-invalid');if(!$('[aria-invalid=true]',f))er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const bad=['nm','ph'].filter(i=>i==='ph'?v(i).replace(/\D/g,'').length<6:!v(i));['nm','ph'].forEach(i=>bad.includes(i)?$('#'+i).setAttribute('aria-invalid','true'):$('#'+i).removeAttribute('aria-invalid'));
    if(bad.length){er.hidden=false;er.textContent=bad[0]==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):K.t('ჩაწერეთ ტელეფონის ნომერი, რომ გიპასუხოთ.','Please write a phone number so that we can reply.');$('#'+bad[0]).focus();return}
    const b=add(a,n);K.message({to:K.t('სასტუმრო ლაჰილი','Hotel Lahili'),text:K.t(`გამარჯობა! მინდა ოთახის დაჯავშნა.\nოთახი: ${nm(r)}\nჩამოსვლა: ${short(a)} ${a.getFullYear()}\nგამგზავრება: ${short(b)} ${b.getFullYear()}\n${NT()}, ${GT()}\nფასი საიტზე: ${fm(total(r))}, საუზმით`,`Hello! I would like to book a room.\nRoom: ${nm(r)}\nArrival: ${short(a)} ${a.getFullYear()}\nDeparture: ${short(b)} ${b.getFullYear()}\n${NT()}, ${GT()}\nPrice on the site: ${fm(total(r))}, breakfast included`)+(v('nt')?'\n'+v('nt'):'')+`\n${v('nm')}, ${v('ph')}`})})}
K.onLang(paint);
})();

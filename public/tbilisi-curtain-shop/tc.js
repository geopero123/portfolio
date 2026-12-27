/* Tbilisi Curtain Shop: one window (cloth, width, height) that goes through the quick start, the room, the price page and the form. */
{
const $=K.$,$$=K.$$;
const C={sheer:['ტიული','Sheer curtain',22],day:['დღის ფარდა','Day curtain',38],roman:['რომაული ფარდა','Roman blind',95],roller:['რულონური ფარდა','Roller blind',45],black:['ბლექაუთი','Blackout curtain',42]};
const SEW=7,RAIL=22,HANG=35,R=x=>Math.floor(x+.5),LIM={w:[60,500],h:[80,320]};
const gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾',cm=()=>K.t('სმ','cm'),D=n=>K.t(String(n).replace('.',','),String(n));
const area=k=>k==='roman'||k==='roller';
/* curtains: twice the rail width for the folds, cloth is 3 m wide and runs sideways up to 270 cm; blinds by the square metre, at least one */
const price=({k,w,h})=>{if(area(k)){const m=Math.max(1,w*h/1e4),fabric=R(m*C[k][2]);return{m,fabric,sew:0,rail:0,hang:HANG,total:fabric+HANG}}
  const d=(w+40)*2,m=h<=270?Math.ceil(+((d+20)/10).toFixed(4))/10:Math.ceil(d/280)*(h+30)/100,fabric=R(m*C[k][2]),sew=R(m*SEW),rail=R((w+40)/100*RAIL);return{m,fabric,sew,rail,hang:HANG,total:fabric+sew+rail+HANG}};
const name=k=>K.t(C[k][0],C[k][1]),low=k=>K.t(C[k][0],C[k][1].toLowerCase());
const query=q=>'?'+new URLSearchParams({k:q.k,w:q.w,h:q.h});
const read=s=>{const p=new URLSearchParams(s),o={};for(const n of 'wh'){const v=parseFloat(p.get(n));if(isFinite(v))o[n]=K.clamp(Math.round(v),...LIM[n])}if(C[p.get('k')])o.k=p.get('k');return o};
const q={k:'day',w:180,h:250},subs=[];let chosen=false;
const here=read(location.search);let old='';try{old=sessionStorage.getItem('tc-window')||''}catch(e){}
if(Object.keys(here).length){Object.assign(q,here);chosen=true}else if(old){Object.assign(q,read(old));chosen=true}
const set=(o,quiet)=>{Object.assign(q,o);if(!quiet){chosen=true;try{sessionStorage.setItem('tc-window',query(q))}catch(e){}}subs.forEach(f=>f())};
window.TC={C,LIM,q,price,name,low,query,read,gel,D,cm,area,set,on:f=>{subs.push(f);f()},get chosen(){return chosen}};
/* every size field and every price on the page follows the same window */
$$('input[data-q]').forEach(i=>{const k=i.dataset.q,[a,b]=LIM[k];
  i.addEventListener('input',()=>{const v=+i.value;if(v>=a&&v<=b)set({[k]:Math.round(v)})});
  if(i.type==='number')i.addEventListener('blur',()=>{const v=+i.value;if(v&&v!==q[k])set({[k]:Math.round(K.clamp(v,a,b))});i.value=q[k]})});
$$('[data-ks]').forEach(b=>b.addEventListener('change',e=>{if(e.target.name.startsWith('k'))set({k:e.target.value})}));
const up=()=>{const p=price(q);
  $$('input[data-q]').forEach(i=>{if(document.activeElement!==i||i.type==='range')i.value=q[i.dataset.q];if(i.type==='range')i.style.setProperty('--f',(q[i.dataset.q]-i.min)/(i.max-i.min))});
  $$('[data-ks] input[type=radio]').forEach(i=>i.checked=i.value===q.k);
  $$('[data-total]').forEach(e=>L.num(e,p.total,gel));$$('[data-pk]').forEach(e=>L.num(e,price({...q,k:e.dataset.pk}).total,gel));
  $$('[data-dim]').forEach(e=>e.textContent=q[e.dataset.dim]+' '+cm());$$('[data-kn]').forEach(e=>e.textContent=name(q.k))};
subs.push(up);
/* menu */
const mn=$('.menu'),mb=$('.top .mb');mb.addEventListener('click',()=>mn.showModal());$('.mx',mn).addEventListener('click',()=>mn.close());
mn.addEventListener('close',()=>mb.focus({preventScroll:true}));$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.close()));
matchMedia('(min-width:1021px)').addEventListener('change',e=>e.matches&&mn.open&&mn.close());
addEventListener('scroll',()=>$('.top').classList.remove('hid'),{passive:true});
/* a booking button takes the window shown beside it; on the phone it goes straight to the form */
$$('a[data-take]').forEach(a=>a.addEventListener('click',()=>set({})));
if($('#f'))$$('a[href="#visit"]').forEach(a=>a.addEventListener('click',e=>{if(innerWidth>820)return;e.preventDefault();$('#f').scrollIntoView()}));
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(x=>x!==d&&(x.open=false))}));
/* visit form */
if($('#f')){const f=$('#f'),day=L.days($('#dy'),{name:'dy',start:1,count:6}),er=$('#er');let bad='';
  const line=()=>`${name(q.k)}, ${q.w} × ${q.h} ${cm()}, ${K.t('დაახლოებით','about')} ${gel(price(q).total)}`;
  const mine=()=>{$('#mt').textContent=chosen?line():K.t('ზომას ვიზიტზე ავიღებთ','We measure it on the visit');$('#mc').textContent=chosen?K.t('შეცვლა','Change'):K.t('ფასის გამოთვლა','Work out a price');const a=$('#mc');a.href=a.pathname+(chosen?query(q):'')+'#calc'};
  subs.push(mine);
  const err=()=>{er.hidden=!bad;er.textContent=bad==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):bad==='ph'?K.t('ჩაწერეთ ტელეფონის ნომერი, მინიმუმ 9 ციფრი.','Please write a phone number with at least 9 digits.'):''};
  $$('input',f).forEach(i=>i.addEventListener('input',()=>{if(bad===i.id){bad='';err();i.removeAttribute('aria-invalid')}}));
  K.onLang(err);
  f.addEventListener('submit',e=>{e.preventDefault();const v=i=>$(i)?$(i).value.trim():'',nm=v('#nm'),ph=v('#ph'),ad=v('#ad'),n=$('input[name=nw]:checked',f).value;bad=nm.length<2?'nm':ph.replace(/\D/g,'').length<9?'ph':'';err();
    if(bad){const i=$('#'+bad);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','er');i.focus();return}
    K.message({to:K.t('ფარდები, Tbilisi Curtain Shop','Tbilisi Curtain Shop'),text:[K.t('გამარჯობა! მინდა, სახლში კატალოგებით მოხვიდეთ და ფანჯრები გაზომოთ.','Hello! I would like you to come to my home with the catalogues and measure my windows.'),K.t('დღე: ','Day: ')+day.text,K.t('ფანჯრები: ','Windows: ')+(n==='5'?K.t('5 ან მეტი','5 or more'):n),chosen?K.t('ერთი ფანჯარა: ','One window: ')+line():'',ad?K.t('მისამართი: ','Address: ')+ad:'',K.t('სახელი: ','Name: ')+nm,K.t('ტელეფონი: ','Phone: ')+ph].filter(Boolean).join('\n')})})}
K.onLang(()=>subs.forEach(f=>f()));
}

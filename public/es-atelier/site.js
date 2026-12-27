/* E.S. Atelier: one window (size, fabric, second layer) that goes through the quick start, the light picture, the price page and the form. */
{
const $=K.$,$$=K.$$;
const F={tulle:['ტიული','Tulle',28],linen:['სელი','Linen',46],jacquard:['ჟაკარდი','Jacquard',52],velvet:['ხავერდი','Velvet',58],blackout:['ბლექაუთი','Blackout',44]};
const SEW=8,RAIL=24,RAIL2=38,HANG=40,ROLL=300,R=x=>Math.floor(x+.5);
const D=n=>K.t(String(n).replace('.',','),String(n)),gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+' ₾',cm=()=>K.t('სმ','cm');
/* fabric in metres: up to 280 cm the 3 m wide cloth runs sideways, above that it is cut in drops */
const metres=(w,h,f)=>{const n=(w+40)*f;return h+20<=ROLL?Math.ceil(+((n+20)/10).toFixed(4))/10:Math.ceil(n/280)*(h+30)/100};
const price=({w,h,f=2,x,l})=>{const m=metres(w,h,f),m2=l?metres(w,h,2):0,fabric=R(m*F[x][2])+(l?R(m2*F.tulle[2]):0),sew=R((m+m2)*SEW),rail=R((w+40)/100*(l?RAIL2:RAIL));return{m,m2,fabric,sew,rail,hang:HANG,total:fabric+sew+rail+HANG}};
const name=q=>K.t(F[q.x][0],F[q.x][1].toLowerCase())+(q.l?K.t(' და ტიული',' and tulle'):'');
const query=q=>'?'+new URLSearchParams({w:q.w,h:q.h,f:q.f,x:q.x,l:q.l?1:0});
const LIM={w:[60,600],h:[100,340]};
const read=s=>{const p=new URLSearchParams(s),q={},n=k=>{const v=parseFloat(p.get(k));return isFinite(v)?K.clamp(Math.round(v),...LIM[k]):0};
  if(n('w'))q.w=n('w');if(n('h'))q.h=n('h');if([1.5,2,2.5].includes(+p.get('f')))q.f=+p.get('f');if(F[p.get('x')])q.x=p.get('x');if(p.has('l'))q.l=p.get('l')==='1'&&q.x!=='tulle'?1:0;return q};
const q={w:200,h:260,f:2,x:'linen',l:0};let chosen=false;const subs=[];
const here=read(location.search);let old='';try{old=sessionStorage.getItem('es-window')||''}catch(e){}
if(Object.keys(here).length){Object.assign(q,here);chosen=true}else if(old){Object.assign(q,read(old));chosen=true}
const set=(o,quiet)=>{Object.assign(q,o);if(q.x==='tulle')q.l=0;if(!quiet){chosen=true;try{sessionStorage.setItem('es-window',query(q))}catch(e){}}subs.forEach(f=>f())};
window.ES={F,ROLL,q,price,name,query,read,gel,D,cm,LIM,set,on:f=>subs.push(f),get chosen(){return chosen}};
/* menu */
const mn=$('.menu'),mb=$('.top .mb');mb.addEventListener('click',()=>mn.showModal());$('.mx',mn).addEventListener('click',()=>mn.close());
mn.addEventListener('close',()=>mb.focus({preventScroll:true}));$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.close()));
matchMedia('(min-width:1061px)').addEventListener('change',e=>e.matches&&mn.open&&mn.close());
/* the header stays, only its shadow changes */
const hd=$('.top');addEventListener('scroll',()=>hd.classList.remove('hid'),{passive:true});
/* on the phone the main button goes straight to the form */
if($('#f'))$$('a[href="#visit"]').forEach(a=>a.addEventListener('click',e=>{if(innerWidth>760)return;e.preventDefault();$('#f').scrollIntoView()}));
/* questions: one open at a time */
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(x=>x!==d&&(x.open=false))}));
/* visit form */
if($('#f')){const f=$('#f'),day=L.days($('#dy'),{name:'dy',skip:[6],start:1,count:6}),er=$('#er');let bad='';
  const line=()=>`${q.w} × ${q.h} ${cm()}, ${name(q)}, ${K.t('დაახლოებით','about')} ${gel(price(q).total)}`;
  const mine=()=>{$('#mt').textContent=chosen?line():K.t('ზომა ჯერ არ აგირჩევიათ, ვიზიტზე გავზომავთ','No size chosen yet, we measure on the visit');$('#mine .ul').textContent=chosen?K.t('შეცვლა','Change'):K.t('არჩევა','Choose');const a=$('#mine .ul');if(a.pathname.includes('/services/'))a.href='../services/'+(chosen?query(q):'')+'#calc'};
  subs.push(mine);
  const err=()=>{er.hidden=!bad;er.textContent=bad==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):bad==='ph'?K.t('ჩაწერეთ ტელეფონის ნომერი, მინიმუმ 9 ციფრი.','Please write a phone number with at least 9 digits.'):''};
  $$('input',f).forEach(i=>i.addEventListener('input',()=>{if(bad===i.id){bad='';err();i.removeAttribute('aria-invalid')}}));
  K.onLang(()=>{err();mine()});
  f.addEventListener('submit',e=>{e.preventDefault();const nm=$('#nm').value.trim(),ph=$('#ph').value.trim(),ad=$('#ad')?$('#ad').value.trim():'';bad=nm.length<2?'nm':ph.replace(/\D/g,'').length<9?'ph':'';err();
    if(bad){const i=$('#'+bad);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','er');i.focus();return}
    K.message({to:K.t('E.S. ატელიე','E.S. Atelier'),text:[K.t('გამარჯობა! ფარდებისთვის სახლში ვიზიტი მინდა.','Hello! I would like a home visit for curtains.'),K.t('დღე: ','Day: ')+day.text,chosen?K.t('ფანჯარა: ','Window: ')+line():'',ad?K.t('მისამართი: ','Address: ')+ad:'',K.t('სახელი: ','Name: ')+nm,K.t('ტელეფონი: ','Phone: ')+ph].filter(Boolean).join('\n')})})}
}

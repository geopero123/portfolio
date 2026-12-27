/* Dicioni: menu, sample prices, quick start, request form. Needs kit.js and live.js. */
{
const $=K.$,$$=K.$$,esc=K.esc,root=document.documentElement;
const S=window.S={};

/* menu panel on phones: a real dialog, so focus stays inside and Escape closes it */
const pan=$('#pan'),mb=$('.mb');
mb.addEventListener('click',()=>{pan.showModal();mb.setAttribute('aria-expanded','true');root.style.overflow='hidden'});
pan.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');root.style.overflow='';mb.focus({preventScroll:true})});
$('.x',pan).addEventListener('click',()=>pan.close());$$('a',pan).forEach(a=>a.addEventListener('click',()=>pan.close()));
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&pan.open)pan.close()});

/* numbers: thin groups, comma or point by language */
S.nf=n=>{const s=String(Math.round(n));return s.length<4?s:s.replace(/\B(?=(\d{3})+$)/g,K.t(' ',','))};
S.dec=(v,d=1)=>v.toFixed(d).replace(/\.?0+$/,'').replace('.',K.t(',','.'));
S.m=v=>S.dec(v,v<1?2:1)+K.t(' მ',' m');
S.range=(a,b)=>a===b?S.nf(a)+' ₾':`${S.nf(a)}–${S.nf(b)} ₾`;
S.days=d=>`${d.join('–')} ${K.t('სამუშაო დღე','working days')}`;

/* all prices are samples, in lari */
S.T={letters:['მოცულობითი ასოები','Raised letters'],box:['ლაითბოქსი','Light box'],banner:['ბანერი ჩარჩოზე','Framed banner'],window:['ვიტრინის გაფორმება','Window graphics'],car:['ავტომობილის გაფორმება','Vehicle graphics'],canopy:['მცირე გადახურვა','Small canopy'],clad:['ფასადის შეფუთვა','Facade cladding']};
S.L={none:['განათების გარეშე','unlit'],face:['წინიდან ანათებს','front-lit'],halo:['უკნიდან ანათებს','halo-lit'],inside:['შიდა განათებით','lit from inside'],spot:['პროჟექტორებით','with spotlights']};
S.PER={none:1.5,face:2.6,halo:3.1};
S.fit=w=>120+w*20;
S.round=(sum,days)=>({lo:Math.round(sum*.093)*10,hi:Math.round(sum*.117)*10,days});
S.letters=(n,h,light,w)=>({...S.round(n*h*S.PER[light]+S.fit(w),light==='none'?[6,8]:[8,12]),make:n*h*S.PER[light],inst:S.fit(w)});
S.boxp=(w,h,lit)=>{const make=Math.max(140,w*h*(lit?420:230));return{...S.round(make+S.fit(w),[5,8]),make,inst:S.fit(w)}};
S.banner=(w,h,lit)=>{const make=Math.max(60,w*h*63)+(lit?Math.max(2,Math.round(w/1.5))*70:0);return{...S.round(make+S.fit(w),[2,4]),make,inst:S.fit(w)}};

/* what the visitor has chosen; the main buttons carry it to the form */
let est=null;const sum=$('#sum');
const KEYS=['t','l','w','s','p','d'];
const line=e=>[S.T[e.t]?K.t(...S.T[e.t]):'',e.l&&S.L[e.l]?K.t(...S.L[e.l]):''].filter(Boolean).join(', ');
const price=e=>S.range(...e.p.split('-').map(Number)),size=e=>{const[k,...v]=e.s.split('_');
  return k==='n'?K.t(`${v[0]} ასო, ${v[1]} სმ`,`${v[0]} letters, ${v[1]} cm`):k==='x'?`${S.dec(+v[0],2)} × ${S.m(+v[1])}`:k==='c'?K.t(...S.CAR[v[0]]):''};
S.CAR={door:['კარი ლოგოთი და ტელეფონით','a door with logo and phone'],back:['უკანა კარი','back doors'],side:['ერთი გვერდი','one side'],full:['მთლიანი გადაკვრა','full wrap']};
const show=()=>{if(!sum)return;sum.classList.toggle('on',!!est);
  sum.innerHTML=est?`<p><b>${est.w?'„'+esc(est.w)+'“, ':''}${price(est)}</b><span>${esc(line(est))}. ${size(est)}. ${S.days(est.d.split('-'))}</span></p><button type="button">${K.t('წაშლა','Remove')}</button>`
  :`<p><span>${K.t('ზომა ჯერ არ აგირჩევიათ. შეთავაზებისთვის აუცილებელი არ არის.','No size chosen yet. You do not need one to get an offer.')}</span></p><a class="u" href="${$('#top')?'#top':'../services/#calc'}">${K.t('არჩევა','Choose')}</a>`};
S.use=e=>{est=e;show();const h=$('#f')?'#f':'../contact/?'+new URLSearchParams(e)+'#f';$$('[data-go]').forEach(a=>a.href=h)};
{const q=new URLSearchParams(location.search);if(S.T[q.get('t')]&&/^\d+-\d+$/.test(q.get('p')||'')&&/^(n_\d+_\d+|x_[\d.]+_[\d.]+|c_(door|back|side|full))$/.test(q.get('s')||'')&&/^\d+-\d+$/.test(q.get('d')||''))est=Object.fromEntries(KEYS.map(k=>[k,(q.get(k)||'').slice(0,40)]))}
sum?.addEventListener('click',e=>{if(e.target.closest('button')){est=null;show();$('#nm').focus()}});
K.onLang(show);

/* quick start in the first screen */
const qf=$('#quick');
if(qf){const w=$('#qw'),val=()=>K.clamp(parseFloat(w.value.replace(',','.'))||5,1.5,20);let e=null;
 const run=()=>{const t=$('#qk').value,F=val(),lit=$('input[name=ql]:checked').value==='1';let r,s,l;
  if(t==='letters'){const h=K.clamp(Math.round(F*7),25,45),n=Math.max(3,Math.round(F*60/(h*.95)));l=lit?'face':'none';r=S.letters(n,h,l,F*.6);s=`n_${n}_${h}`}
  else if(t==='box'){const W=+(F*.6).toFixed(2);l=lit?'inside':'none';r=S.boxp(W,.7,lit);s=`x_${W}_0.7`}
  else{const W=+(F*.9).toFixed(2);l=lit?'spot':'none';r=S.banner(W,1,lit);s=`x_${W}_1`}
  e={t,l,w:'',s,p:r.lo+'-'+r.hi,d:r.days.join('-')};
  $('#qp').textContent=S.range(r.lo,r.hi);$('#qd').innerHTML=size(e)+'<br>'+S.days(r.days);
  $$('[data-d]',qf).forEach(b=>b.disabled=+b.dataset.d<0?F<=1.5:F>=20)};
 const opt=()=>[...$('#qk').options].forEach(o=>o.textContent=K.t(...S.T[o.value]));
 const live=()=>{run();if(est)S.use(e)};
 qf.addEventListener('input',live);qf.addEventListener('submit',x=>x.preventDefault());
 w.addEventListener('blur',()=>{w.value=S.dec(val());live()});
 qf.addEventListener('click',x=>{const b=x.target.closest('[data-d]');if(b){w.value=S.dec(K.clamp(val()+b.dataset.d*.5,1.5,20));live()}
  if(x.target.closest('[data-go]'))S.use(e)});
 K.onLang(()=>{opt();w.value=S.dec(val());run()})}

/* request: the message a customer would send */
$('#f')?.addEventListener('submit',x=>{x.preventDefault();const v=i=>$(i)?.value.trim()||'',r=$('input[name=ty]:checked');
 const l=[K.t('გამარჯობა! შეთავაზების მიღება მინდა.','Hello! I would like an offer.'),!est&&r&&r.value!=='any'&&K.t('რა მჭირდება: ','I need: ')+r.nextElementSibling.textContent.trim(),est&&est.w&&K.t('წარწერა: ','Text: ')+est.w,est&&K.t('ტიპი: ','Type: ')+line(est),est&&K.t('ზომა: ','Size: ')+size(est),est&&K.t('სავარაუდო ფასი საიტიდან: ','Estimate from the site: ')+price(est),v('#ad')&&K.t('მისამართი: ','Address: ')+v('#ad'),v('#nt'),[v('#nm'),v('#ph')].filter(Boolean).join(', ')];
 K.message({to:K.t('დისიონი','Dicioni'),text:l.filter(Boolean).join('\n')})});
}

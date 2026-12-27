/* Pano: one order (what, size, wood, depth, letter, idea) that goes through the first screen, the planner, the examples and the form */
{
const $=K.$,$$=K.$$;
const SZ=[[30,40],[45,60],[60,80],[90,120]],BX=[[20,14,120],[30,20,180],[40,30,260]],OR=[[10,90],[20,180],[40,420]];
const KN={panel:['პანო','Relief panel'],arms:['საგვარეულო გერბი','Family coat of arms'],initial:['ინიციალი','Initial'],box:['სასაჩუქრე ყუთი','Gift box'],orn:['ჩუქურთმა კარსა და ავეჯზე','Ornament for doors and furniture']};
const MO={vine:['ვაზი','vine',1.15],ornament:['ჩუქურთმა','Georgian ornament',1],initial:['ასო','letter',.85],shield:['გერბი','coat of arms',1.2]};
const WD={lime:['ცაცხვი','lime wood',1],oak:['მუხა','oak',1.25],walnut:['კაკალი','walnut',1.55]};
const kindOf=m=>m==='shield'?'arms':m==='initial'?'initial':'panel',motOf=k=>k==='arms'?'shield':k==='initial'?'initial':'vine';
const gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₾',cm=()=>K.t('სმ','cm'),dec=n=>K.t(n.toFixed(1).replace('.',','),n.toFixed(1));
/* panels: a start for the drawing plus the carved area, times motif, wood and depth. d = share of the full depth, .4 to 1.1 */
const price=q=>{if(q.k==='box')return BX[Math.min(q.s,2)][2];if(q.k==='orn')return OR[Math.min(q.s,2)][1];const[w,h]=SZ[q.s];return Math.round((110+900*Math.pow(w*h/1e4,.85))*MO[q.m][2]*WD[q.w][2]*(1+(q.d-.4)*.9)/10)*10};
const weeks=q=>{if(q.k==='box')return 1+Math.min(q.s,2);if(q.k==='orn')return q.s>1?3:2;const[w,h]=SZ[q.s];return Math.max(2,Math.ceil(1.5+4*Math.pow(w*h/1e4,.7)*(.6+.6*q.d)*MO[q.m][2]-.15))};
const deep=q=>3.2*SZ[q.s][0]/60*q.d;
const size=(q,i=q.s)=>q.k==='box'?`${BX[Math.min(i,2)].slice(0,2).join(' × ')} ${cm()}`:q.k==='orn'?K.t(`სიგანე ${OR[Math.min(i,2)][0]} სმ`,`${OR[Math.min(i,2)][0]} cm wide`):`${SZ[i].join(' × ')} ${cm()}`;
const sizes=q=>q.k==='box'?BX:q.k==='orn'?OR:SZ;
const wk=n=>K.t(`${n}\u00a0კვირა`,n===1?'1\u00a0week':`${n}\u00a0weeks`);
const q={k:'panel',m:'vine',s:1,w:'lime',d:.75,l:'გ',t:'',on:0};
const clean=o=>{const r={};if(KN[o.k])r.k=o.k;if(MO[o.m])r.m=o.m;if(WD[o.w])r.w=o.w;if(o.s!=null&&SZ[+o.s])r.s=+o.s;if(o.d!=null&&isFinite(+o.d))r.d=K.clamp(+o.d,.4,1.1);if(o.l)r.l=String(o.l).slice(0,1);if(o.t!=null)r.t=String(o.t).slice(0,300);if(o.on)r.on=1;return r};
try{Object.assign(q,clean(JSON.parse(sessionStorage.getItem('pano-order')||'{}')))}catch(e){}
const U=Object.fromEntries(new URLSearchParams(location.search));if(U.k){Object.assign(q,clean(U));q.on=1;if(!U.m)q.m=motOf(q.k)}
const subs=[],set=(o,touch=1)=>{if(o.k&&o.k!==q.k&&!o.m)o.m=o.k==='panel'&&(q.m==='vine'||q.m==='ornament')?q.m:motOf(o.k);if(o.m&&!o.k)o.k=kindOf(o.m);Object.assign(q,o);q.s=Math.min(q.s,sizes(q).length-1);if(touch)q.on=1;try{sessionStorage.setItem('pano-order',JSON.stringify(q))}catch(e){}subs.forEach(f=>f())};
const name=()=>q.k==='panel'?K.t(q.m==='vine'?'პანო ვაზით':'პანო ჩუქურთმით',q.m==='vine'?'Relief panel with a vine':'Relief panel with ornament'):q.k==='initial'?K.t(`ინიციალი „${q.l}“`,`Initial “${q.l}”`):K.t(...KN[q.k]);
const plain=q=>q.k==='box'||q.k==='orn';
const line=()=>[name(),size(q),plain(q)?'':K.t(...WD[q.w]),plain(q)?'':K.t(`რელიეფი ${dec(deep(q))}\u00a0სმ`,`relief ${dec(deep(q))}\u00a0cm`)].filter(Boolean).join(', ');
const cost=()=>K.t(`დაახლოებით ${gel(price(q))}${q.k==='orn'?' მეტრზე':''}, ${wk(weeks(q))}`,`about ${gel(price(q))}${q.k==='orn'?' per metre':''}, ${wk(weeks(q))}`);
window.PN={q,set,SZ,BX,OR,KN,MO,WD,gel,cm,dec,price,weeks,deep,size,sizes,wk,name,line,cost,on:f=>{subs.push(f);f()}};
/* prices written in the page follow the same formula: data-p="k|m|s|w|d" */
$$('[data-p]').forEach(e=>{const[k,m,s,w,d]=e.dataset.p.split('|');e.textContent=gel(price({k,m,s:+s,w,d:+d}))});
const wks=()=>$$('[data-wk]').forEach(e=>{const[k,m,s,w,d]=e.dataset.wk.split('|');e.textContent=wk(weeks({k,m,s:+s,w,d:+d}))});K.onLang(wks);
/* menu */
const mn=$('.menu'),mb=$('.top .mb');mb.addEventListener('click',()=>mn.showModal());$('.mx',mn).addEventListener('click',()=>mn.close());
mn.addEventListener('close',()=>mb.focus({preventScroll:true}));$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.close()));
matchMedia('(min-width:821px)').addEventListener('change',e=>e.matches&&mn.open&&mn.close());
addEventListener('scroll',()=>$('.top').classList.remove('hid'),{passive:true});
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(x=>x!==d&&(x.open=false))}));
/* "order one like this" */
$$('[data-take]').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.idea){set({k:'initial',m:'initial',on:0,t:K.t(...a.dataset.idea.split('|'))},0);return}const[k,m,s,w,d,l]=a.dataset.take.split('|');set({k,m,s:+s,w,d:+d,...(l?{l}:{})})}));
/* on the phone the order button goes straight to the form */
const f=$('#f');if(f)$$('a[href="#order"]').forEach(a=>a.addEventListener('click',e=>{if(innerWidth>1100)return;e.preventDefault();$('.card').scrollIntoView({block:'start'})}));
if(f){const er=$('#er'),idea=$('#idea'),pic=$('#pic');let bad='',files=[];
 idea.value=q.t;idea.addEventListener('input',()=>set({t:idea.value.trim()},0));
 $('#fk').addEventListener('change',e=>set({k:e.target.value}));
 const say=()=>{$$('#fk input').forEach(i=>i.checked=i.value===q.k);$('#mt').textContent=q.on?line():K.t('ზომასა და ხეს ერთად შევარჩევთ','We choose size and wood together');$('#mp').textContent=q.on?cost():K.t('ფასს ესკიზთან ერთად გეტყვით','We tell you the price with the sketch');
  $('#mc').textContent=q.on?K.t('შეცვლა','Change'):K.t('ფასის გამოთვლა','Work out a price');if(document.activeElement!==idea)idea.value=q.t};
 subs.push(say);K.onLang(say);
 const fl=()=>{const b=$('#pn');b.textContent=files.length?files.length===1?files[0].name:K.t(`არჩეულია ${files.length} ფოტო`,`${files.length} photos chosen`):K.t('დაამატეთ ფოტო ან ნახატი','Add a photo or drawing');const im=$('#pi');if(im.src)URL.revokeObjectURL(im.src);const p=files.find(x=>x.type.startsWith('image/'));im.hidden=!p;if(p)im.src=URL.createObjectURL(p);else im.removeAttribute('src')};
 pic.addEventListener('change',()=>{files=[...pic.files];fl()});K.onLang(fl);
 const err=()=>{er.hidden=!bad;er.textContent=bad==='nm'?K.t('ჩაწერეთ თქვენი სახელი.','Please write your name.'):bad==='tl'?K.t('ჩაწერეთ ტელეფონის ნომერი, მინიმუმ 9 ციფრი.','Please write a phone number with at least 9 digits.'):''};K.onLang(err);
 $$('input',f).forEach(i=>i.addEventListener('input',()=>{if(bad===i.id){bad='';err();i.removeAttribute('aria-invalid')}}));
 f.addEventListener('submit',e=>{e.preventDefault();const nm=$('#nm').value.trim(),tl=$('#tl').value.trim(),t=idea.value.trim();bad=nm.length<2?'nm':tl.replace(/\D/g,'').length<9?'tl':'';err();
  if(bad){const i=$('#'+bad);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','er');i.focus();return}
  K.message({to:K.t('პანო','Pano'),text:[K.t('გამარჯობა! მინდა, ხეზე ნაკვეთი ნამუშევარი შეგიკვეთოთ.','Hello! I would like to order a carving.'),K.t('შეკვეთა: ','Order: ')+(q.on?line():name()),q.on?K.t('ფასი საიტზე: ','Price on the site: ')+cost():K.t('ზომა და ხე: შევთანხმდეთ','Size and wood: let us agree'),t?K.t('იდეა: ','Idea: ')+t:'',files.length?K.t('ფოტოს ამ შეტყობინებას მოვაყოლებ.','I will send the photo right after this message.'):'',K.t('სახელი: ','Name: ')+nm,K.t('ტელეფონი: ','Phone: ')+tl].filter(Boolean).join('\n')})})}
K.onLang(()=>subs.forEach(f=>f()));
}

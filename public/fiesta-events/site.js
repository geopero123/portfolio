{
const $=K.$,$$=K.$$,nb='\u00a0',R=document.body.dataset.root,{M,E,P,I,X,S}=FD,tr=a=>K.t(a[0],a[1]);
/* menu panel: a native dialog keeps focus inside and closes with Escape */
const mn=$('#menu'),mb=$('.mbtn');
mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});
mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('[data-close],a'))mn.close()});
matchMedia('(min-width:1041px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()});

const nf=x=>{x=String(Math.round(x));return x.length<4?x:x.replace(/\B(?=(\d{3})+$)/g,nb)},gel=x=>nf(x)+nb+'₾';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=(d,n)=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return x};
const today=L.now(),pd=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');if(!m)return null;const d=new Date(+m[1],m[2]-1,+m[3],12);return isNaN(d)?null:d};
/* one set of sums for every page */
const SUG={bd:'geo',we:'full',co:'eur',cf:'cof',ge:'eur'},wt=g=>Math.max(1,Math.ceil(g/20));
const calc=()=>{const m=M[s.m],g=s.g,l=[[tr(m.n),g*m.p]],w=s.s&&s.m!=='trk'?wt(g):0;if(w)l.push([K.t(`${w} მიმტანი`,`${w} ${w>1?'waiters':'waiter'}`),w*S]);
 s.i.forEach(k=>l.push([tr(I[k]).toLowerCase(),I[k][2]*g]));s.x.forEach(k=>l.push([k==='dj'?'DJ':tr(X[k]).toLowerCase(),X[k][2]]));
 const t=l.reduce((a,b)=>a+b[1],0),lead=Math.max(m.d,g>100?7:g>60?5:0,s.x.length?7:0,s.e==='we'?14:0);return{m,l,t,w,lead,pp:t/g,low:g<m.min}};
/* the choice: from the address, else from the last page, else a birthday for 40 */
let old={};try{old=JSON.parse(sessionStorage.getItem('fiesta')||'{}')}catch(e){}
const u=new URLSearchParams(location.search),fu=u.has('m')||u.has('e'),gv=k=>fu?u.get(k):old[k],ls=(k,o)=>String(gv(k)||'').split('.').filter(x=>o[x]);
const s={e:E[gv('e')]?gv('e'):'bd',o:P[gv('o')]?gv('o'):'in',g:K.clamp(parseInt(gv('g'))||40,10,300),s:gv('s')==='1',i:ls('i',I),x:ls('x',X),d:pd(gv('d'))>today?gv('d'):iso(day(today,21))};
s.m=M[gv('m')]?gv('m'):SUG[s.e];let own=M[gv('m')]&&gv('m')!==SUG[s.e];
const flat=()=>({e:s.e,g:s.g,m:s.m,o:s.o,s:s.s?1:0,i:s.i.join('.'),x:s.x.join('.'),d:s.d}),qs=()=>'?'+Object.entries(flat()).filter(x=>x[1]!=='').map(x=>x.join('=')).join('&');

const forms=$$('[data-form]'),stage=$('#stage'),table=stage&&FT(stage);
const put=()=>forms.forEach(f=>{for(const el of f.elements){const n=el.name;if(!n||el===document.activeElement&&el.type==='number')continue;
  if(el.type==='radio')el.checked=el.value===s[n];else if(el.type==='checkbox')el.checked=n==='s'?s.s:s[n].includes(el.value);
  else if(n==='g'){el.value=s.g;if(el.type==='range')el.style.setProperty('--v',K.clamp((s.g-el.min)/(el.max-el.min)))}else if(n in s)el.value=s[n]}});
const out=(k,v)=>$$(`[data-o="${k}"]`).forEach(e=>{typeof v==='string'?(e.textContent=v):L.num(e,v[0],v[1])});
const render=()=>{put();const c=calc(),m=c.m,tk=s.m==='trk',ev=pd(s.d),far=s.o==='far',g=s.g;
 out('pp',[c.pp,gel]);out('tot',[c.t,gel]);out('g',String(g));
 out('for',K.t(`სულ, ${g} სტუმარი`,`total, ${g} guests`));out('ppl',K.t(`სულ, ${gel(c.pp)} ერთ სტუმარზე`,`total, ${gel(c.pp)} per guest`));
 out('qline',c.low?K.t(`${tr(m.n)} ${m.min} სტუმრიდან მზადდება`,`The ${tr(m.n)} starts at ${m.min} guests`):K.t(`${tr(m.n)}, სულ ${gel(c.t)}`,`${tr(m.n)}, ${gel(c.t)} in total`));
 out('line',K.t(`${tr(E[s.e])}, ${g} სტუმარი, ${c.l.map(x=>x[0]).join(', ')}`,`${tr(E[s.e])}, ${g} guests, ${c.l.map(x=>x[0]).join(', ')}`)+(far?K.t(', თბილისის გარეთ',', outside Tbilisi'):''));
 const lt=ev&&day(ev,-c.lead),late=lt&&lt<day(today,0);
 $$('[data-o=last]').forEach(e=>{e.classList.toggle('w',!!late);e.innerHTML=late?K.t(`ამ შეკვეთას ${c.lead} დღე სჭირდება. დაგვირეკეთ, იქნებ მოვასწროთ.`,`This order needs ${c.lead} days. Call us, we may still make it.`):lt?K.t(`შეუკვეთეთ არა უგვიანეს: <b>${L.date(lt)}</b>`,`Order no later than <b>${L.date(lt)}</b>`):K.t(`შეუკვეთეთ ${c.lead} დღით ადრე`,`Order ${c.lead} days ahead`)});
 out('low',c.low?K.t(`ეს მენიუ ${m.min} სტუმრიდან მზადდება. ნაკლებისთვის დაგვირეკეთ.`,`This menu starts at ${m.min} guests. For fewer, please call us.`):far?K.t('ფასს გზის საფასური დაემატება.','A travel charge comes on top.'):'');
 out('ps','+'+gel(wt(g)*S));for(const k in I)out('p-'+k,'+'+gel(I[k][2]*g));for(const k in X)out('p-'+k,'+'+gel(X[k][2]));
 const len=Math.max(2.5,g/10);out('cap',tk?K.t(`ფუდთრაკს სწორი ადგილი და დენი სჭირდება. ${nf(g*m.pc)} პორცია.`,`The food truck needs level ground and electricity. ${nf(g*m.pc)} portions.`):K.t(`${String(len).replace('.',',')} მეტრი მაგიდა, ${m.c} დასახელება, ${nf(g*m.pc)} პატარა პორცია${c.w?`, ${c.w} მიმტანი`:''}`,`${len} metres of table, ${m.c} dishes, ${nf(g*m.pc)} small portions${c.w?`, ${c.w} waiter${c.w>1?'s':''}`:''}`));
 if(stage){$('.tbs',stage).hidden=tk;$('.trk',stage).hidden=!tk;if(!tk)table({menu:s.m,guests:g,china:s.i.includes('ch'),waiters:c.w})}
 $$('.tf [name=s]').forEach(x=>x.disabled=tk);
 $$('[data-pick]').forEach(b=>{const y=b.dataset.pick===s.m;b.setAttribute('aria-pressed',y);b.textContent=y?K.t('არჩეულია','Chosen'):K.t('აირჩიეთ ეს მენიუ','Choose this menu')});
 if(!$('#offer'))$$('[data-go]').forEach(a=>a.href=R+'contact/'+qs()+'#offer');else $$('[data-go]').forEach(a=>a.setAttribute('href','#offer'));
 try{sessionStorage.setItem('fiesta',JSON.stringify(flat()))}catch(e){}};
const set=el=>{const n=el.name;if(n==='g'){const v=Math.round(+el.value);if(v>=10&&v<=300)s.g=v}else if(n==='s')s.s=el.checked;else if(n==='i'||n==='x')s[n]=$$(`[name=${n}]:checked`,el.form).map(c=>c.value);
 else if(n==='e'){s.e=el.value;if(!own)s.m=SUG[s.e];if(s.m==='trk')s.o='out'}else if(n==='m'){s.m=el.value;own=true;if(s.m==='trk'&&s.o==='in')s.o='out'}else if(n==='o'||n==='d')s[n]=el.value;else return;render()};
forms.forEach(f=>{f.addEventListener('input',e=>set(e.target));f.addEventListener('focusout',e=>{if(e.target.name==='g')render()});
 $$('[name=d]',f).forEach(d=>d.min=iso(day(today,1)));
 $$('[data-st]',f).forEach(b=>b.addEventListener('click',()=>{s.g=K.clamp((b.dataset.st>0?Math.floor(s.g/5):Math.ceil(s.g/5))*5+ +b.dataset.st,10,300);render()}))});
$$('[data-pick]').forEach(b=>b.addEventListener('click',()=>{s.m=b.dataset.pick;own=true;if(s.m==='trk'&&s.o==='in')s.o='out';render();$('#table').scrollIntoView({behavior:K.reduced?'auto':'smooth'})}));
/* quick start: takes the values to the request form */
$$('[data-quick]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const o=$('#offer');o.scrollIntoView({behavior:K.reduced?'auto':'smooth'});$('[name=n]',o).focus({preventScroll:true})}));
/* request form: shows the message a live site would send */
$$('[data-offer]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const c=calc(),v=n=>f.elements[n].value.trim(),dt=pd(s.d);
 K.message({to:K.t('ფიესტა ივენთს','Fiesta Events'),text:[K.t('გამარჯობა! შეთავაზება მინდა.','Hello! I would like an offer.'),`${tr(E[s.e])}, ${s.g} ${K.t('სტუმარი','guests')}`,dt&&K.t('თარიღი: ','Date: ')+L.date(dt),K.t('ადგილი: ','Place: ')+tr(P[s.o]),K.t('შეკვეთა: ','Order: ')+c.l.map(x=>x[0]).join(', '),K.t('ჯამი საიტიდან: ','Total from the website: ')+gel(c.t)+K.t(`, ${gel(c.pp)} სტუმარზე`,`, ${gel(c.pp)} per guest`),v('c'),v('n')+', '+v('t')].filter(Boolean).join('\n')})}));
K.onLang(render);
}

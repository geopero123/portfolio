/* G&T concept: the estimate and the forms, shared by all four pages. Prices come from prices.js and are samples. */
{
const G=window.G={},{$,$$}=K,NB='\u00a0',WJ='\u2060',up=document.documentElement.dataset.up||'';
const item=i=>PR.items.find(x=>x[0]===i),mat=m=>PR.mats.find(x=>x[0]===m),nm=x=>K.t(x[1],x[2]);
const r5=v=>Math.round(v/5)*5,r10=v=>Math.round(v/10)*10;
const nf=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,NB);
const gel=n=>nf(n)+NB+'₾',rng=a=>nf(a[0])+WJ+'–'+WJ+nf(a[1])+NB+'₾';
const days=d=>{const s=d[0]===d[1]?d[0]:d[0]+WJ+'–'+WJ+d[1];return K.t(s+' სამუშაო დღე',s+' working day'+(d[1]===1?'':'s'))};
/* s = {i:item, l:'10000' layers, m:material, q:quantity, v:collection} */
G.calc=s=>{const x=item(s.i),q=s.q||1,on=[...s.l].map((c,k)=>c==='1'&&(k===0||x[4+k]>0)),L=[];let d;
 if(on[0]){const m=mat(s.m||'fabric');L.push([K.t('გადაკვრის სამუშაო','Reupholstery work'),x[3]]);if(m[3])L.push([nm(m)+', '+String(x[4]*q).replace('.',K.t(',','.'))+NB+K.t('მ','m'),x[4]*m[3]]);d=[...x[9]]}
 else if(on[1]||on[2]||on[3]){L.push([K.t('ძველი ქსოვილის მოხსნა და დაბრუნება','Taking the old cover off and putting it back'),r5(x[3]*.4)]);d=[Math.ceil(x[9][0]*.4),Math.ceil(x[9][1]/2)]}
 else d=on[4]?[1,1]:[0,0];
 for(let k=1;k<5;k++)if(on[k]){L.push([K.t(PR.layers[k][0],PR.layers[k][1]),x[4+k]]);const a=[[0,1],[1,1],[0,1],[1,2]][k-1];d[0]+=a[0];d[1]+=a[1]}
 L.forEach(a=>a[1]*=q);if(s.v)L.push([K.t('წაღება და მოტანა','Collection and return'),PR.move]);
 const t=L.reduce((a,b)=>a+b[1],0);return{lines:L,none:!on.some(Boolean),range:[r5(t),r10(t*1.12)],days:d.map(a=>a+Math.ceil((q-1)*a*.35-1e-9)),metres:on[0]?x[4]*q:0}};
G.what=s=>(s.q>1?s.q+K.t(' ',' × '):'')+nm(item(s.i));
G.works=s=>{const x=item(s.i);return[...s.l].map((c,k)=>c==='1'&&(k===0||x[4+k]>0)?K.t(PR.layers[k][0],PR.layers[k][1])+(k===0&&s.m&&s.m!=='fabric'?' ('+nm(mat(s.m)).toLowerCase()+')':''):0).filter(Boolean)};
G.query=s=>'?i='+s.i+'&l='+s.l+(s.m&&s.m!=='fabric'?'&m='+s.m:'')+(s.q>1?'&q='+s.q:'')+(s.v?'&v=1':'');
G.read=()=>{const p=new URLSearchParams(location.search);if(!item(p.get('i')))return null;return{i:p.get('i'),l:/^[01]{5}$/.test(p.get('l'))?p.get('l'):'10000',m:mat(p.get('m'))?p.get('m'):'fabric',q:K.clamp(parseInt(p.get('q'))||1,1,12),v:p.has('v')}};
G.gel=gel;G.rng=rng;G.days=days;G.item=item;
/* the bottom bar on the phone keeps the chosen values */
G.carry=s=>$$('[data-carry]').forEach(a=>a.href=up+'contact/'+(s&&!G.calc(s).none?G.query(s):''));

/* phone menu: a native dialog, so Escape and focus work by themselves */
const pan=$('.menu'),mb=$('.mb');
mb.addEventListener('click',()=>{pan.showModal();mb.setAttribute('aria-expanded','true')});
pan.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
pan.addEventListener('click',e=>{if(e.target===pan||e.target.closest('[data-x]')||e.target.closest('a[href]'))pan.close()});
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&pan.open)pan.close()});

/* quick start in the first screen */
const Q=$('#q');if(Q){const map={f:[0],s:[1,2,3],w:[4]};
 const st=()=>{const l=[0,0,0,0,0];$$('input:checked',Q).forEach(c=>map[c.value].forEach(k=>l[k]=1));return{i:Q.i.value,l:l.join(''),q:1,m:'fabric'}};
 const dr=()=>{const s=st(),c=G.calc(s);$('#qp').textContent=c.none?K.t('მონიშნეთ, რა სჭირდება','Tick what it needs'):rng(c.range);$('#qd').textContent=c.none?'':days(c.days);G.carry(s)};
 Q.addEventListener('change',dr);K.onLang(dr);Q.addEventListener('submit',e=>{e.preventDefault();location.href=up+'contact/'+(G.calc(st()).none?'':G.query(st()))})}

/* forms: home and contact */
const F=$('#f');if(F){const S=G.read(),box=$('.mine',F);
 const dr=()=>{if(!S)return;const c=G.calc(S);box.hidden=false;$('.kd',F).hidden=true;$('.mt',box).textContent=G.what(S)+': '+G.works(S).join(', ').toLowerCase()+(S.v?K.t(', წაღება და მოტანა',', collection and return'):'');$('.mp',box).textContent=rng(c.range)+', '+days(c.days);$('.mch',box).href=up+'services/'+G.query(S)+'#calc'};
 K.onLang(dr);
 F.addEventListener('submit',e=>{e.preventDefault();if(!F.reportValidity())return;const n=F.elements.name.value.trim(),t=F.elements.tel.value.trim(),o=F.elements.note.value.trim(),k=F.elements.k;let m;
  if(S){const c=G.calc(S);m=K.t('მინდა შევაკეთო: ','I would like to restore: ')+G.what(S)+'\n'+K.t('სამუშაო: ','Work: ')+G.works(S).join(', ')+(S.v?K.t(', წაღება და მოტანა',', collection and return'):'')+'\n'+K.t('საიტის სავარაუდო ფასი: ','Estimate from the site: ')+rng(c.range)+', '+days(c.days)}
  else m=K.t('მინდა შევაკეთო: ','I would like to restore: ')+k.selectedOptions[0].textContent;
  K.message({to:'G&T',text:K.t('გამარჯობა! ','Hello! ')+m+(o?'\n'+o:'')+'\n'+K.t('ფოტოს ახლავე გამოგიგზავნით.','I am sending the photo now.')+'\n'+n+', '+t})})}
}

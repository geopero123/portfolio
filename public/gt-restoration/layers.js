/* One armchair cut open: tick a worn layer and it is renewed in the picture. 32 pictures, one per combination, loaded only when needed. */
{
const {$,$$}=K,B=$('#lay');
if(B){const im=[...$$('.pic img',B)],bx=$$('.ly input',B),sp=$$('.spot',B),have=new Map();let cur=0,shown='10000',want='10000',touched=false;
 const src=s=>'img/k-'+s+'.webp',get=s=>{if(!have.has(s)){const i=new Image();i.src=src(s);have.set(s,i.decode().then(()=>i).catch(()=>null))}return have.get(s)};
 const code=()=>bx.map(b=>b.checked?1:0).join('');
 const near=()=>{const s=code();for(let k=0;k<5;k++)get(s.slice(0,k)+(s[k]==='1'?'0':'1')+s.slice(k+1))};
 const show=s=>{want=s;get(s).then(ok=>{if(!ok||want!==s||shown===s)return;shown=s;const n=im[1-cur],o=im[cur];n.src=src(s);const go=()=>{n.style.zIndex=1;o.style.zIndex=0;if(!K.reduced)n.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease'});n.classList.add('a');n.removeAttribute('aria-hidden');o.setAttribute('aria-hidden','true');cur=1-cur;setTimeout(()=>{if(im[cur]===n)o.classList.remove('a')},430)};n.decode?n.decode().then(go,go):go()})};
 const S=()=>({i:'arm',l:code(),m:'fabric',q:1});
 const draw=()=>{const s=S(),c=G.calc(s),p=$('#lp');
  if(c.none){p.textContent=K.t('მონიშნეთ, რა გაუფუჭდა','Tick what is worn out');$('#ld').textContent=''}else{L.num(p,c.range[0],v=>{const a=Math.round(v/5)*5;return G.rng([a,v===c.range[0]?c.range[1]:Math.round(a*1.12/10)*10])},420);$('#ld').textContent=G.days(c.days)}
  $('#ln').hidden=s.l[0]==='1'||c.none||s.l==='00001';
  sp.forEach((b,k)=>{b.setAttribute('aria-pressed',bx[k].checked);b.classList.toggle('on',bx[k].checked)});
  $('#lgo').href='contact/'+(c.none?'':G.query(s));if(touched)G.carry(s)};
 const hot=k=>{sp.forEach((b,j)=>b.classList.toggle('hot',j===k));$$('.ly label',B).forEach((l,j)=>l.classList.toggle('hot',j===k))};
 bx.forEach((b,k)=>{b.addEventListener('change',()=>{touched=true;show(code());draw();near()});const l=b.closest('label');l.addEventListener('pointerenter',()=>hot(k));l.addEventListener('pointerleave',()=>hot(-1))});
 sp.forEach((b,k)=>{b.addEventListener('click',()=>{bx[k].checked=!bx[k].checked;bx[k].dispatchEvent(new Event('change',{bubbles:true}))});b.addEventListener('pointerenter',()=>hot(k));b.addEventListener('pointerleave',()=>hot(-1))});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near();o.disconnect()}},{rootMargin:'120% 0px'}).observe(B);
 have.set('10000',Promise.resolve(im[0]));K.onLang(draw)}
}

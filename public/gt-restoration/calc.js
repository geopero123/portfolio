/* price calculator on the services page */
{
const {$,$$}=K,C=$('#c');
const s=G.read()||{i:'arm',l:'10000',m:'fabric',q:1,v:false},W=$$('[name=l]',C);
const put=()=>{C.i.value=s.i;W.forEach((w,k)=>w.checked=s.l[k]==='1');$(`[name=m][value=${s.m}]`,C).checked=true;C.v.checked=s.v};
const draw=()=>{const x=G.item(s.i),c=G.calc(s);W.forEach((w,k)=>w.closest('label').classList.toggle('off',k>0&&!x[4+k]));
 $('#cq').textContent=s.q;$('.mt2',C).classList.toggle('off',s.l[0]!=='1');
 $('#cw').textContent=G.what(s);$('#cl').innerHTML=c.lines.map(a=>`<li><span>${K.esc(a[0])}</span><b>${G.gel(a[1])}</b></li>`).join('');
 $('#cp').textContent=c.none?K.t('მონიშნეთ სამუშაო','Tick the work'):G.rng(c.range);$('#cd').textContent=c.none?'':G.days(c.days);G.carry(s)};
C.addEventListener('change',()=>{s.i=C.i.value;s.l=W.map(w=>w.checked?1:0).join('');s.m=$('[name=m]:checked',C).value;s.v=C.v.checked;draw()});
$$('[data-q]',C).forEach(b=>b.addEventListener('click',()=>{s.q=K.clamp(s.q+ +b.dataset.q,1,12);draw()}));
C.addEventListener('submit',e=>{e.preventDefault();location.href='../contact/'+(G.calc(s).none?'':G.query(s))});
/* a piece in the table goes straight into the calculator */
$$('[data-pick]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();s.i=a.dataset.pick;s.l='10000';put();draw();$('#calc').scrollIntoView({behavior:K.reduced?'auto':'smooth'})}));
put();K.onLang(draw);
}

/* quick start on the first screen: age, experience and times a week give a group and a price */
{
const $=K.$,t=K.t,q=$('.quick'),s=M.st;
M.on(()=>{M.opts(q.elements.qa,M.age,s.a);M.opts(q.elements.qe,M.exp,s.e);q.elements.qw.value=s.w;
 const k=M.c[s.c].once?M.pick(s.a,s.e):s.c,c=M.c[k],n=s.w==='1'?4:8;
 $('[data-qp]').innerHTML=`${M.price(k,s.w)} ₾ <small>${t('თვეში','a month')}</small>`;
 $('[data-qt]').innerHTML=t(`${M.name(k)}<br>${n} გაკვეთილი, თითო ${M.dur(k)}`,`${M.name(k)}<br>${n} lessons, ${M.dur(k)} each`)});
q.addEventListener('change',e=>{const x={a:q.elements.qa.value,e:q.elements.qe.value,w:q.elements.qw.value};if(e.target.name!=='qw')x.c=M.pick(x.a,x.e);Object.assign(s,x);M.set({})});
q.addEventListener('submit',e=>{e.preventDefault();$('#book').scrollIntoView({behavior:K.reduced?'auto':'smooth'});setTimeout(()=>$('#f').elements.name.focus({preventScroll:true}),K.reduced?0:700)});
}

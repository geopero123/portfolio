/* courses page: the chosen course is marked in the list and in the week, and goes into the form */
{
const $=K.$,$$=K.$$,t=K.t,box=$('.week');
const DN={2:['სამშაბათი','Tuesday'],3:['ოთხშაბათი','Wednesday'],4:['ხუთშაბათი','Thursday'],5:['პარასკევი','Friday'],6:['შაბათი','Saturday']};
const mm=s=>{const[a,b]=s.split(':').map(Number);return a*60+b},hh=m=>`${m/60|0}:${String(m%60).padStart(2,'0')}`;
const jump=()=>$('#book').scrollIntoView({behavior:K.reduced?'auto':'smooth'});
M.on(()=>{const s=M.st;
 $$('.row').forEach(r=>{const on=r.id===s.c;r.classList.toggle('on',on);const b=$('.pick',r);b.setAttribute('aria-pressed',on);b.textContent=on?t('არჩეულია','Chosen'):t('აირჩიეთ','Choose')});
 box.innerHTML=Object.keys(DN).map(d=>{const L=Object.keys(M.c).flatMap(k=>M.c[k].d.filter(x=>x[0]===+d).map(x=>({k,a:mm(x[1])}))).sort((a,b)=>a.a-b.a);
  return `<div class="day"><b>${t(...DN[d])}</b>${L.map(x=>{const e=x.a+M.c[x.k].min;return `<button type="button" class="sl0${x.k===s.c?' on':''}" data-k="${x.k}" style="top:${46+(x.a-900)*1.0}px;height:${Math.max(56,M.c[x.k].min-4)}px"><strong>${M.name(x.k)}</strong><span class="num">${hh(x.a)}–${hh(e)}</span></button>`}).join('')}</div>`}).join('')});
box.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){M.set({c:b.dataset.k});jump()}});
$$('.row .pick').forEach(b=>b.addEventListener('click',()=>{M.set({c:b.closest('.row').id});jump()}));
}

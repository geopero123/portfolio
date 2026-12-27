/* examples: filter by kind of curtain */
{
const g=K.$('#gal');
K.$('#fl').addEventListener('change',e=>{const v=e.target.value;L.flip(g,()=>{g.classList.toggle('few',v!=='all');[...g.children].forEach(x=>x.hidden=v!=='all'&&x.dataset.kd!==v)})});
}

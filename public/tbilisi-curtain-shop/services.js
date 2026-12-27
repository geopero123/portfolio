/* price page: every item of the bill follows the chosen window */
{
const $=K.$,$$=K.$$,{q,price,gel,D,cm,name,set,read,query,area}=TC;
const up=()=>{const p=price(q),a=area(q.k),rate=TC.C[q.k][2];
  $('#bn').textContent=`${name(q.k)}, ${q.w} × ${q.h} ${cm()}`;
  $('#bf').textContent=a?K.t(`ქსოვილი მექანიზმით, ${D(+p.m.toFixed(2))} მ²`,`Cloth with mechanism, ${D(+p.m.toFixed(2))} m²`):K.t(`ქსოვილი, ${D(p.m)} მ`,`Cloth, ${D(p.m)} m`);
  $('#bs').hidden=$('#br').hidden=a;$$('[data-b]').forEach(e=>L.num(e,p[e.dataset.b],gel));
  $('#why').textContent=a?K.t(`კვადრატული მეტრი ${rate} ₾ ღირს. ერთ კვადრატულ მეტრზე პატარა ფანჯარაც ერთად ითვლება.`,`A square metre costs ${rate} ₾. Windows under one square metre count as one.`):q.h<=270?K.t(`ქსოვილი მეტრში ${rate} ₾ ღირს. ნაკეცებისთვის კარნიზის სიგანეს ვაორმაგებთ.`,`The cloth costs ${rate} ₾ a metre. For the folds we take twice the width of the rail.`):K.t(`ქსოვილი მეტრში ${rate} ₾ ღირს. 270 სმ-ზე მაღალ ფარდას ქსოვილი მეტი მიაქვს.`,`The cloth costs ${rate} ₾ a metre. Curtains over 270 cm need more cloth.`);
  $('#go').href='../contact/'+query(q)+'#visit'};
TC.on(up);K.onLang(up);
$$('.tab td a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();set(read(a.search));$('#calc').scrollIntoView()}));
}

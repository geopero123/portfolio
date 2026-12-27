/* What is open in which month, the month of the stay marked. Needs plan.js and site.js. */
(function(){
const X=PLAN.X,M=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],E=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* o open, p only part of the month or depends on snow */
const ROWS=[['hats','ooo........p'],['tet','ooop.......p'],['zur','.....pooo...'],['uss','pppppooooopp'],['cha','...oooooooo.'],['kor','.....pooop..'],['mus','oooooooooooo']];
S.months=()=>{const box=document.getElementById('mx');const draw=()=>{const m=S.info().a.getMonth();
  box.innerHTML=`<div class="mr mh" aria-hidden="true"><span></span><div>${M.map((x,i)=>`<b class="${i===m?'s':''}"><span>${K.t(x,E[i])}</span><u>${i+1}</u></b>`).join('')}</div></div>`+ROWS.map(([id,s])=>{const x=X[id];return`<div class="mr"><span class="mi"><img src="../img/${x.ph}.webp" alt="" width="1200" height="900" loading="lazy"></span><div class="mn"><h3>${id==='mus'?K.t('მუზეუმი და კოშკები','Museum and towers'):K.t(...x.t)}</h3><p>${K.t(...x.go)}<br>${K.t(...x.op)}<br>${K.t(...x.co)}</p></div><div class="mc" role="img" aria-label="${[...s].map((c,i)=>K.t(M[i],E[i])+' '+(c==='o'?K.t('ღიაა','open'):c==='p'?K.t('ნაწილობრივ','partly'):K.t('დაკეტილია','closed'))).join(', ')}">${[...s].map((c,i)=>`<i class="${c==='o'?'o':c==='p'?'p':''}${i===m?' s':''}"></i>`).join('')}</div></div>`}).join('')+`<p class="mk"><span><i class="o"></i>${K.t('ღიაა','Open')}</span><span><i class="p"></i>${K.t('თვის ნაწილი, ან თოვლზეა დამოკიდებული','Part of the month, or depends on snow')}</span></p>`};
  S.onPaint(draw)};
})();

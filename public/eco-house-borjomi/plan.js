/* "Your weekend in the forest": the spruce log. Year rings are minutes on foot. The forest lies in shade, the sun falls on what suits the guests, a trail of berries leads there. */
(function(){
const $=K.$,$$=K.$$,E=Eco,S=E.S;
/* minutes and kilometres: OpenStreetMap router, from the cottages, 27 Dec 2026 */
const P={
 fire:{at:'house',r:9,ka:'ცეცხლი ფარდულის ქვეშ',en:'Fire under the pavilion roof',when:()=>true},
 table:{at:'house',r:8,ka:'მაგიდა გარეთ',en:'The table outside',when:l=>l('quiet')||l('bbq')},
 pool:{at:'house',r:9,ka:'თბილი აუზი',en:'Heated pool',when:l=>season()&&(l('water')||S.ch>0),note:['ივნისიდან სექტემბრამდე','June to September']},
 tramp:{at:'house',r:7,ka:'ბატუტი',en:'Trampoline',when:()=>S.ch>0},
 convent:{min:16,km:1.2,ka:'წმინდა გიორგის დედათა მონასტერი',en:'St George’s Convent',sh:['მონასტერი','Convent'],when:l=>l('quiet')},
 fall:{min:21,km:1.4,ka:'ჭალის ჩანჩქერი',en:'Tchala waterfall',sh:['ჩანჩქერი','Waterfall'],when:l=>l('walks')||l('quiet')},
 tba:{min:23,km:1.7,ka:'სოფელი ტბა',en:'Tba village',sh:['ტბა','Tba'],when:l=>l('quiet')||l('walks')&&S.n>2},
 bridge:{min:33,km:2.5,ka:'ძველი ხიდი',en:'The old bridge',sh:['ძველი ხიდი','Old bridge'],when:l=>l('walks')},
 sulphur:{min:41,km:3,ka:'გოგირდის აბანოები',en:'Tsar’s Sulphur Baths',sh:['აბანოები','Sulphur baths'],when:l=>l('water')},
 eiffel:{min:59,km:4.4,ka:'ეიფელის ხიდი, ცემი',en:'Eiffel Bridge, Tsemi',sh:['ეიფელის ხიდი','Eiffel Bridge'],when:l=>l('walks')},
 park:{car:12,km:7.4,at:[13,12],ka:'ბორჯომის პარკი',en:'Borjomi Central Park',sh:['ბორჯომის პარკი','Borjomi park'],when:l=>l('water')||S.ch>0},
 shops:{car:14,km:8.9,at:[29,4.5],ka:'მაღაზიები ბორჯომში',en:'Shops in Borjomi',sh:['მაღაზიები','Shops'],when:l=>l('bbq')},
 tsagveri:{car:10,km:6.7,at:[92,63],ka:'წაღვერის წყაროები',en:'Tsagveri mineral springs',sh:['წაღვერი','Tsagveri'],when:l=>l('water')},
 timotesubani:{car:16,km:10.8,at:[93,33],ka:'ტიმოთესუბნის მონასტერი',en:'Timotesubani Monastery',sh:['ტიმოთესუბანი','Timotesubani'],when:l=>l('quiet')&&S.n>1||S.n>3},
 bakuriani:{car:22,km:18.4,at:[80,82],ka:'ბაკურიანი',en:'Bakuriani',sh:['ბაკურიანი','Bakuriani'],when:l=>S.n>2||snow()&&l('walks'),note:()=>snow()?['თხილამურები','skiing']:null}};
const mon=()=>E.un(S.from).getMonth(),season=()=>mon()>4&&mon()<9,snow=()=>[11,0,1,2].includes(mon());
const like=k=>S.likes.includes(k);
E.places=P;E.time=p=>p.min?K.t(`${p.min} წუთი ფეხით`,`${p.min} min on foot`):p.car?K.t(`${p.car} წუთი მანქანით`,`${p.car} min by car`):K.t('კართან','at your door');
window.Plan={start(){const box=$('.log');if(!box)return;const sky=$('.suns',box),svg=$('svg',box),tags=$('.tags',box),list=$('.near'),R=LOG.ratio,over={};
  const sun=(x,y,w)=>{const h=w*R*.86,e=document.createElement('i');e.style.cssText=`left:${x-w/2}%;top:${y-h/2}%;width:${w}%;height:${h}%;background-size:${1e4/w}% ${1e4/h}%;background-position:${(x-w/2)/(100-w)*100}% ${(y-h/2)/(100-h)*100}%`;sky.append(e);return e};
  svg.setAttribute('viewBox',`0 0 ${(100*R).toFixed(2)} 100`);
  const H={};for(const k of['log1','a1','a2','log2']){const[x,y]=LOG.house[k];H[k]=sun(x,y-3,19)}
  for(const k in P){const p=P[k],far=!!p.car,q=p.at==='house'?LOG.house[k]:far?p.at:LOG.place[k];p.xy=q;if(!far)p.sun=sun(q[0],q[1]-1.5,p.at==='house'?p.r+4:17);
    if(p.min){const g=document.createElementNS('http://www.w3.org/2000/svg','g'),T=LOG.trail[k];let d=0,h='',n=0;for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],dx=(b[0]-a[0])*R,dy=b[1]-a[1],l=Math.hypot(dx,dy);while(d<=l){const x=a[0]*R+dx*d/l,y=a[1]+dy*d/l;h+=`<g style="--k:${n*24}ms"><ellipse cx="${(x+.25).toFixed(2)}" cy="${(y+.35).toFixed(2)}" rx=".62" ry=".4"/><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r=".56"/></g>`;d+=1.75;n++}d-=l}g.innerHTML=h;svg.append(g);p.trail=g}
    if(p.at!=='house'){const b=document.createElement('button');b.type='button';b.className='tag'+(far?' far':'')+(q[0]>84?' l':'');b.style.left=q[0]+'%';b.style.top=(far?q[1]:q[1]+({fall:6,convent:5,eiffel:-12,tba:6}[k]??4))+'%';b.dataset.k=k;b.addEventListener('click',()=>{over[k]=!p.on;draw()});tags.append(b);p.tag=b}}
  const rg=$('.rg',box);for(const m of[10,20,30,40,50,60]){const s=document.createElement('span');s.style.left=LOG.rings[m][0]+'%';s.style.top=LOG.rings[m][1]+'%';s.textContent=m;rg.append(s)}
  let key='';
  const draw=()=>{const nk=[S.ad,S.ch,S.n,S.from,S.likes].join();if(key&&nk!==key)for(const k in over)delete over[k];key=nk;
    const on=[];for(const k in P){const p=P[k];p.on=k in over?over[k]:!!p.when(like);if(p.on)on.push(k);p.sun?.classList.toggle('on',p.on);p.trail?.classList.toggle('on',p.on);
      if(p.tag){p.tag.classList.toggle('on',p.on);p.tag.setAttribute('aria-pressed',p.on);p.tag.setAttribute('aria-label',`${K.t(p.ka,p.en)}, ${E.time(p)}`);const m=p.min||p.car;p.tag.innerHTML=`<b>${m}<em>${K.t(' წთ',' min')}</em></b><span>${K.t(...p.sh)}</span>`}}
    const h=E.HOUSES[E.pack()];for(const k in H)H[k].classList.toggle('on',h.includes(k));
    const near=on.filter(k=>P[k].at==='house'),go=on.filter(k=>P[k].at!=='house').sort((a,b)=>(P[a].min||P[a].car+60)-(P[b].min||P[b].car+60)).slice(0,6);
    const nt=p=>{const n=typeof p.note==='function'?p.note():p.note;return n?`, ${K.t(...n)}`:''};
    list.innerHTML=(near.length?`<li class="door"><span>${near.map(k=>K.t(P[k].ka,P[k].en)).join(', ')}</span><b>${K.t('კართან','at your door')}</b></li>`:'')+go.map(k=>`<li><span>${K.t(P[k].ka,P[k].en)}${nt(P[k])}</span><b>${E.time(P[k])}</b></li>`).join('')+(on.length?'':`<li class="none">${K.t('მონიშნეთ, რა გიყვართ, და გაჩვენებთ, რა არის ახლოს.','Tick what you like and we show what is near.')}</li>`)};
  E.on(draw);K.onLang(draw);
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){box.classList.add('go');o.disconnect()}},{rootMargin:'0px 0px -20% 0px'}).observe(box)}};
})();

/* price page: the window drawn to scale, metres and price */
{
const $=K.$,$$=K.$$,{q,price,gel,D,F,ROLL,LIM,set,query,read}=ES;
const C={tulle:['#ffffff',.6,.16],linen:['#c6c1c0',.95,.3],jacquard:['#4a4752',1,.42],velvet:['#54467a',1,.5],blackout:['#8d8ba0',1,.42]},SEE={tulle:80,linen:45,jacquard:20,velvet:8,blackout:1};
const box=$('#stage'),sv=$('svg',box),A=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])},G=id=>$('#g-'+id);let open=0;
const draw=()=>{const full=q.h>=200,bot=full?-2:-78,top=bot-q.h,rl=q.w+40,cw=box.clientWidth||600,ch=box.clientHeight||400,sm=cw<520,k=Math.max((rl+(sm?96:190))/cw,(-top+(sm?70:64)+(sm?22:42))/ch),W=cw*k,H=ch*k,fl=sm?22:42,wt=top+15,wb=full?-46:-90;
  A(sv,{viewBox:`${-W/2} ${fl-H} ${W} ${H}`});A(G('wall'),{x:-W/2,y:fl-H,width:W,height:H});A(G('floor'),{x:-W/2,y:0,width:W,height:fl});A(G('dark'),{x:-W/2,y:fl-H,width:W,height:H});
  A(G('win'),{x:-q.w/2,y:wt,width:q.w,height:wb-wt});const nb=Math.max(2,Math.round(q.w/90));let bars='';for(let i=1;i<nb;i++){const x=-q.w/2+q.w*i/nb;bars+=`M${x} ${wt}V${wb}`}A(G('bars'),{d:bars||'M0 0'});A(G('sill'),{x:-q.w/2-5,y:wb,width:q.w+10,height:4});
  A(G('rail'),{x:-rl/2-3,y:top-5,width:rl+6,height:4});
  const Lp=rl/2,lay=(id,x,f)=>{const[c,o,sh]=C[x],n=Math.max(3,Math.round(Lp*f/20)),fw=Lp/n,p=G('p'+id);A(p,{width:fw,height:q.h+6,x:0,y:0});const d=`M0 0H${fw+.3}V${q.h-1.5}Q${fw/2} ${q.h+2.5} 0 ${q.h-1.5}Z`;p.innerHTML=`<path d="${d}" fill="${c}" opacity="${o}"/><path d="${d}" fill="url(#g-sh)" opacity="${sh*1.7}"/>`;
    A(G(id+'l'),{transform:`translate(${-rl/2} ${top})`});A(G(id+'r'),{transform:`translate(${rl/2} ${top}) scale(-1 1)`});$$(`#g-${id}l rect,#g-${id}r rect`).forEach(r=>A(r,{width:Lp,height:q.h+2}));return n*2};
  lay('b','tulle',2);G('bl').style.display=G('br').style.display=q.l?'':'none';const folds=lay('a',q.x,q.f);
  $$('.pn',sv).forEach(e=>{const main=e.parentNode.id.startsWith('g-a');e.style.transform=`scaleX(${open&&main?.17+.035*q.f:1})`});
  const T=SEE[q.x]/100,lt=open?(q.l?.8:1):T*(q.l?.8:1);G('dark').style.opacity=(1-lt)*.3;G('ray').style.opacity=lt*.8;A(G('ray'),{d:`M${-q.w/2} 0H${q.w/2}L${q.w/2+fl*1.5} ${fl}H${-q.w/2+fl*1.5}Z`});
  const fs=(sm?14:16)*k,dy=top-(sm?18:22)*k,dx=rl/2+(sm?16:28)*k,t=5*k;A(G('dim'),{d:`M${-q.w/2} ${dy}H${q.w/2}M${-q.w/2} ${dy-t}V${dy+t}M${q.w/2} ${dy-t}V${dy+t}M${dx} ${top}V${bot}M${dx-t} ${top}H${dx+t}M${dx-t} ${bot}H${dx+t}`,'stroke-width':k});
  const tx=(e,x,y,s)=>{A(e,{x,y,'font-size':fs});e.textContent=s};tx(G('tw'),0,dy-8*k,`${q.w} ${ES.cm()}`);tx(G('th'),dx+(sm?6:10)*k,(top+bot)/2,sm?q.h:`${q.h} ${ES.cm()}`);
  $('#cap').textContent=(open?(q.l?K.t('დღისით მხოლოდ ტიულია ჩამოფარებული','By day only the tulle is closed'):K.t('ფარდა გახსნილია','Curtains open')):T<.02?K.t('ოთახში თითქმის ბნელა','The room is almost dark'):K.t(`შემოდის სინათლის ${Math.round(lt*100)}%`,`${Math.round(lt*100)}% of the light gets in`))+K.t(`, ${folds} ნაკეცი`,`, ${folds} folds`)};
const up=()=>{const p=price(q),n=(q.w+40)*q.f;draw();
  for(const k of 'wh'){const r=$('#r'+k),i=$('#n'+k),[a,b]=LIM[k];r.value=q[k];r.style.setProperty('--f',(q[k]-a)/(b-a));if(document.activeElement!==i)i.value=q[k]}
  $('#ly').disabled=q.x==='tulle';$('#ly').checked=!!q.l;
  $$('#sum [data-k]').forEach(e=>L.num(e,p[e.dataset.k],gel));$('#sfm').textContent=`${D(p.m)} ${K.t('მ','m')}${q.l?` + ${D(p.m2)} ${K.t('მ ტიული','m tulle')}`:''}`;
  $('#ssm').textContent=`${D(+(p.m+p.m2).toFixed(1))} ${K.t('მ','m')}`;$('#srm').textContent=`${D((q.w+40)/100)} ${K.t('მ','m')}, ${q.l?K.t('ორი ხაზი','two tracks'):K.t('ერთი ხაზი','one track')}`;
  $('#why').textContent=q.h+20<=ROLL?K.t(`კარნიზი ფანჯარაზე 40 სმ-ით გრძელია. ნაკეცებისთვის ქსოვილს ${D(q.f)}-ჯერ მეტს ვიღებთ: ${n} სმ-ს და გვერდებისთვის კიდევ 20 სმ-ს.`,`The rail is 40 cm longer than the window. For the folds we take ${q.f} times as much fabric: ${n} cm, plus 20 cm for the sides.`):K.t(`ამ სიმაღლეზე 3-მეტრიანი ქსოვილი გრძივად იჭრება: ${Math.ceil(n/280)} ნაჭერი, თითო ${q.h+30} სმ.`,`At this height the 3 m wide fabric is cut lengthwise: ${Math.ceil(n/280)} pieces of ${q.h+30} cm each.`);
  $('#go').href='../contact/'+query(q)+'#visit'};
const sf=L.seg($('#ff'),v=>set({f:+v}));L.seg($('#oc'),v=>{open=+v;draw()});
const sync=()=>{$(`#ff input[value="${q.f}"]`).checked=true;$(`#fx input[value="${q.x}"]`).checked=true;sf.mv();up()};
ES.on(up);
for(const k of 'wh'){$('#r'+k).addEventListener('input',e=>set({[k]:+e.target.value}));const i=$('#n'+k),[a,b]=LIM[k];
  i.addEventListener('input',()=>{const v=+i.value;if(v>=a&&v<=b)set({[k]:Math.round(v)})});i.addEventListener('blur',()=>{const v=+i.value;if(v&&v!==q[k])set({[k]:Math.round(K.clamp(v,a,b))});i.value=q[k]})}
$('#fx').addEventListener('change',e=>set({x:e.target.value}));$('#ly').addEventListener('change',e=>set({l:e.target.checked?1:0}));
$$('.tabs td a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();set(read(a.search));sync();$('#calc').scrollIntoView()}));
K.onLang(sync);new ResizeObserver(draw).observe(box);
}

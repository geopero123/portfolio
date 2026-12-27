{
const $=K.$,$$=K.$$,nb=T.nb,R=document.body.dataset.root;
/* menu: a native dialog keeps focus inside and closes with Escape */
const mn=$('#menu'),mb=$('.mbtn');
mb.addEventListener('click',()=>{mn.showModal();mb.setAttribute('aria-expanded','true')});
mn.addEventListener('close',()=>{mb.setAttribute('aria-expanded','false');mb.focus()});
mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('[data-close],a'))mn.close()});
matchMedia('(min-width:1041px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()});
/* questions: all open where there is room, one tap on the phone */
const qs=$$('.qa details'),mq=matchMedia('(min-width:900px)'),qo=()=>qs.forEach((d,i)=>d.open=mq.matches||i===0);if(qs.length){qo();mq.addEventListener('change',qo);qs.forEach(d=>$('summary',d).addEventListener('click',e=>{if(mq.matches)e.preventDefault()}))}

const val=i=>$(i)?$(i).value.trim():'',to=()=>K.t('თერმესი','Thermesi');
const rs=(e,min,max)=>e.style.setProperty('--v',(e.value-min)/(max-min));
let pick=null; /* what the visitor chose last; the form shows it */

/* home */
const qf=$('#qf');if(qf){
 const st={h:'mid',a:80,s:'r',n:0,w:0},ar=$('#qa');
 const plan=T.Plan($('#pl'),(s,q)=>{$('#pk').textContent=q.b+nb+T.kw();$('#pmp').textContent=T.pr(q);$('#pmd').textContent=T.days(q);$('#pn').textContent=K.t('გათბობა ','heating ')+T.dc(q.kw)+nb+T.kw();
  $('#ps').textContent=[q.sec&&q.sec+nb+K.t('სექცია','sections'),q.m&&T.nf(q.m)+nb+K.t('მ მილი იატაკში','m of floor pipe')].filter(Boolean).join(', ');$('#psl').textContent=s.s==='r'?K.t('რადიატორები','Radiators'):s.s==='f'?K.t('თბილი იატაკი','Warm floor'):K.t('რადიატორები და იატაკი','Radiators and floor');
  $('#pd').textContent=T.days(q)+(s.n?K.t(', ძველის მოხსნით',', old one removed'):'');L.num($('#plo'),q.lo,T.nf);L.num($('#phi'),q.hi,T.nf);cur=s;if(pick&&pick.src==='plan')show('plan')});
 let cur=null,touched=false;
 const keyFor=(h,a)=>h==='house'?'h':a<=67?'2':a<=95?'3':'4',pr=$('#pr'),lim=()=>{pr.min=plan.p.min;pr.max=plan.p.max;pr.value=plan.area;rs(pr,+pr.min,+pr.max);$('#pa').textContent=plan.area+nb+T.m2();$('#pmin').textContent=pr.min+nb+T.m2();$('#pmax').textContent=pr.max+nb+T.m2()};
 const chips=()=>{$('#pc').innerHTML=[...plan.p.rooms].sort((a,b)=>'lbkz'.indexOf(a[0][0])-'lbkz'.indexOf(b[0][0])).map(r=>`<button type="button" data-t="${r[0]}" aria-pressed="${!plan.isOff(r[0])}">${K.t(...r[1])}${plan.p.rooms.filter(x=>x[1]===r[1]).length>1?' '+(plan.p.rooms.filter(x=>x[1]===r[1]).indexOf(r)+1):''}</button>`).join('')};
 const up=()=>{const q=T.calc(st);$('#qk').textContent=q.b+nb+T.kw();$('#qd').textContent=T.days(q);L.num($('#qlo'),q.lo,T.nf);L.num($('#qhi'),q.hi,T.nf);$('#qt').textContent=st.n===2?K.t('ქვაბის შეცვლა','Boiler replacement'):K.t('სრული სისტემა რადიატორებით','Complete system with radiators');
  if(!touched){const k=keyFor(st.h,st.a);plan.set({key:k,a:K.clamp(st.a,T.P[k].min,T.P[k].max),n:st.n===1?1:0});$(`input[name=pk][value="${k}"]`).checked=true;pkS.mv();lim();chips()}
  if(pick&&pick.src==='q')show('q')};
 const setA=v=>{st.a=K.clamp(Math.round(v)||80,25,300);up()};
 qf.addEventListener('submit',e=>{e.preventDefault();ar.value=st.a;show('q');$(innerWidth<761?'#f':'#contact').scrollIntoView({behavior:K.reduced?'auto':'smooth'})});
 qf.addEventListener('change',e=>{if(e.target.name==='qh'){st.h=e.target.value;const d={mid:80,house:140}[st.h];if(!ar.dataset.own){ar.value=d;st.a=d}}if(e.target.id==='qn')st.n=+e.target.value;if(e.target===ar)ar.value=st.a;up()});
 ar.addEventListener('input',()=>{ar.dataset.own=1;const v=parseInt(ar.value);if(v>=25&&v<=300)setA(v)});
 $$('[data-st]',qf).forEach(b=>b.addEventListener('click',()=>{ar.dataset.own=1;setA(Math.round((st.a+ +b.dataset.st)/5)*5);ar.value=st.a}));
 L.seg($('#qhs'));const pkS=L.seg($('#pks'),v=>{touched=true;plan.set({key:v,a:T.P[v].a});lim();chips()});L.seg($('#pss'),v=>{touched=true;plan.set({s:v})});L.seg($('#pws'),v=>{touched=true;plan.set({w:+v})});
 pr.addEventListener('input',()=>{touched=true;plan.set({a:+pr.value});rs(pr,+pr.min,+pr.max);$('#pa').textContent=pr.value+nb+T.m2()});
 $('#pl').addEventListener('click',()=>{touched=true;chips()});$('#pl').addEventListener('keyup',chips);$('#pc').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){touched=true;const i=b.dataset.t;plan.toggle(i);chips();$(`[data-t="${i}"]`,$('#pc')).focus()}});
 /* the chosen values in the request form */
 const offN=s=>s.off.map(i=>K.t(...T.P[s.rooms].rooms.find(r=>r[0]===i)[1]).toLowerCase());
 const text=()=>{if(pick.src==='q')return[T.line(st),T.pr(T.calc(st))];const o=offN(cur);return[T.line({...cur,a:plan.area})+(o.length?K.t(', გათბობის გარეშე: ',', without heating: ')+o.join(', '):''),T.pr(T.calc(cur))]};
 const show=src=>{const first=!pick||pick.src!==src;pick={src};if(first||src==='q')$('#fw').value=src==='q'?['new','old','boiler'][st.n]:cur.n?'old':'new';const t=text();$('#est').hidden=false;$('#ed').textContent=t[0];$('#ev').textContent=t[1];$('#ec').href=src==='q'?'#qf':'#plan'};
 $('#pgo').addEventListener('click',()=>show('plan'));
 $$('[data-want]').forEach(a=>a.addEventListener('click',()=>{const e=$(`#fw`);if(e)e.value=a.dataset.want}));
 K.onLang(()=>{up();lim();chips();if(pick)show(pick.src)});document.fonts?.ready.then(()=>up());
 const f=$('#f');f.addEventListener('submit',e=>{e.preventDefault();const w=T.W[$('#fw').value],l=pick&&text();
  K.message({to:to(),text:[K.t('გამარჯობა! ვიზიტის დაჯავშნა მინდა.','Hello! I would like to book a visit.'),K.t('მჭირდება: ','I need: ')+T.w2(w).toLowerCase(),l&&K.t('საიტზე გამოთვლილი: ','Estimate from the website: ')+l[0]+', '+l[1],val('#fad')&&K.t('მისამართი: ','Address: ')+val('#fad'),val('#fnm')+', '+val('#fph')].filter(Boolean).join('\n')})});
 /* the first pipes run when the plan comes into view */
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){plan.draw(true);o.disconnect()}}),{threshold:.35}).observe($('#pl'));
}

/* services: calculator */
const cf=$('#cf');if(cf){const u=T.read(),st=u.o,ar=$('#ar');const ck=(n,v)=>{const e=$(`input[name=${n}][value="${v}"]`);if(e)e.checked=true};['h','w','s','n'].forEach(k=>ck('c'+k,st[k]));ar.value=st.a;
 const up=()=>{const q=T.calc(st);$('#ao').textContent=st.a+nb+T.m2();rs(ar,25,300);$('#cs').disabled=st.n===2;$('#cs').classList.toggle('dim',st.n===2);
  $('#bk').textContent=q.b+nb+T.kw();$('#bw').textContent=q.b===24?K.t(`გათბობას ${T.dc(q.kw)} კვტ სჭირდება. კედლის ქვაბები, ჩვეულებრივ, 24 კვტ-დან იწყება, დანარჩენი ცხელ წყალს ხმარდება.`,`Heating needs ${T.dc(q.kw)} kW. Wall boilers usually start at 24 kW, and hot water uses the rest.`):K.t(`გათბობას ${T.dc(q.kw)} კვტ სჭირდება. ქვაბს მცირე მარაგიც უნდა ჰქონდეს.`,`Heating needs ${T.dc(q.kw)} kW. The boiler should also keep a small reserve.`);
  L.num($('#lo'),q.lo,T.nf);L.num($('#hi'),q.hi,T.nf);$('#dy').textContent=T.days(q);
  const li=(n,v)=>v?`<li><span>${n}</span><b>${T.nf(v)}${nb}₾</b></li>`:'';
  $('#bd').innerHTML=li(K.t(`ქვაბი ${q.b} კვტ, მონტაჟით`,`Boiler ${q.b} kW, fitted`),q.bp)+li(K.t(`რადიატორები, ${q.sec} სექცია`,`Radiators, ${q.sec} sections`),q.rad)+li(K.t('მილები და მონტაჟი','Pipes and fitting'),q.pipe)+li(K.t(`თბილი იატაკი, ${q.fm} მ²`,`Warm floor, ${q.fm} m²`),q.fl)+li(K.t('ძველის მოხსნა და გატანა','Old equipment removed'),q.old);
  $('#go').href=R+'contact/'+T.qs(st)+'#ask'};
 cf.addEventListener('submit',e=>e.preventDefault());ar.addEventListener('input',()=>{st.a=+ar.value;up()});
 cf.addEventListener('change',e=>{const n=e.target.name;if(n&&n[0]==='c'&&n.length===2)st[n[1]]=n==='ch'||n==='cs'?e.target.value:+e.target.value;up()});
 L.seg($('#cws'));L.seg($('#css'));K.onLang(up)}

/* contact page */
const af=$('#ask-form');if(af){const u=T.read();let o=u.o;if(u.want)$('#cw').value=u.want;else if(u.has)$('#cw').value=o.n===2?'boiler':o.n===1?'old':'new';if(u.has)$('#car').value=o.a;
 if(u.has){$('#est').hidden=false;$('#ec').href=R+'services/'+T.qs(o)+'#calc';K.onLang(()=>{$('#ed').textContent=T.line(o);$('#ev').textContent=T.pr(T.calc(o))})}
 const dy=L.days($('#cd'),{start:1,skip:[0],count:8});K.onLang(()=>$$('#cd label').forEach(l=>{l.hidden=/(^|\D)(1|2|7) (იანვარი|January)$/.test($('input',l).getAttribute('aria-label'))}));
 af.addEventListener('submit',e=>{e.preventDefault();const late=$('input[name=tm]:checked').value==='1',sq=val('#car'),ad=val('#cad'),nt=val('#cnt');
  K.message({to:to(),text:[K.t('გამარჯობა! ვიზიტის დაჯავშნა მინდა.','Hello! I would like to book a visit.'),K.t('მჭირდება: ','I need: ')+T.w2(T.W[$('#cw').value]).toLowerCase(),u.has&&K.t('საიტზე გამოთვლილი: ','Estimate from the website: ')+T.line(o)+', '+T.pr(T.calc(o)),K.t('დღე: ','Day: ')+dy.text+', '+(late?K.t('შუადღის შემდეგ','after noon'):K.t('შუადღემდე','before noon')),ad&&K.t('მისამართი: ','Address: ')+ad,sq&&!u.has&&K.t('ფართობი: ','Floor area: ')+sq+' '+T.m2(),nt,val('#cnm')+', '+val('#cph')].filter(Boolean).join('\n')})})}
T.fill();
}

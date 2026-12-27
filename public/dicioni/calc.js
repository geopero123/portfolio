/* Price calculator on the services page: seven kinds of work, each with its own fields. All prices are samples. */
{
const $=K.$,f=$('#cf'),box=$('#flds'),t=K.t;let kind='letters',est=null;
const V={n:9,h:35,lt:'face',w:3,hh:.7,lit:'1',two:false,bw:4,bh:1,spot:false,ww:2.5,wh:1.5,car:'door',cw:2.5,cd:1.2,cv:'poly',fw:5,fh:3,fm:'comp'};
const num=(k,ka,en,min,max,st)=>`<div class="f"><label for="c-${k}">${t(ka,en)}</label><div class="stp"><button type="button" data-k="${k}" data-d="-${st}" aria-label="${t('შემცირება','Less')}">−</button><input id="c-${k}" data-k="${k}" data-min="${min}" data-max="${max}" inputmode="decimal" autocomplete="off" value="${S.dec(+V[k],2)}"><button type="button" data-k="${k}" data-d="${st}" aria-label="${t('გაზრდა','More')}">+</button></div></div>`;
const rad=(k,ka,en,o)=>`<fieldset class="f full"><legend>${t(ka,en)}</legend><div class="opts">${o.map(([v,a,b,p])=>`<label><input type="radio" name="c-${k}" data-k="${k}" value="${v}"${V[k]===v?' checked':''}><span>${t(a,b)}${p?`<b class="num">${p}</b>`:''}</span></label>`).join('')}</div></fieldset>`;
const chk=(k,ka,en)=>`<label class="ck full"><input type="checkbox" data-k="${k}"${V[k]?' checked':''}><span>${t(ka,en)}</span></label>`;
const m2=n=>`${n} ₾ / ${t('მ²','m²')}`,W=['სიგანე, მ','Width, m'],H=['სიმაღლე, მ','Height, m'];
const F={
 letters:()=>num('n','ასოების რიცხვი','Letters, number',1,40,1)+num('h','ასოს სიმაღლე, სმ','Letter height, cm',12,120,5)+rad('lt','განათება','Lighting',[['none','გარეშე','Unlit'],['face','წინიდან','Front'],['halo','უკნიდან','Behind']]),
 box:()=>num('w',...W,.5,12,.5)+num('hh',...H,.3,3,.1)+rad('lit','განათება','Lighting',[['1','შიდა განათებით','Lit from inside'],['0','გარეშე','Unlit']])+(V.lit==='1'?chk('two','ორმხრივი, ფასადიდან გამოწეული','Two-sided, projecting from the facade'):''),
 banner:()=>num('bw',...W,1,20,.5)+num('bh',...H,.5,8,.5)+chk('spot','პროჟექტორები აბრის ზემოთ','Spotlights above the sign'),
 window:()=>num('ww',...W,.5,15,.5)+num('wh',...H,.5,4,.5),
 car:()=>rad('car','რას ვაფორმებთ?','Which part?',[['door','კარი, ლოგო და ტელეფონი','Door with logo and phone','90 ₾'],['back','უკანა კარი','Back doors','160 ₾'],['side','ერთი გვერდი','One side','380 ₾'],['full','მთლიანი გადაკვრა','Full wrap',t('1 900 ₾-დან','from 1,900 ₾')]]),
 canopy:()=>num('cw',...W,1,8,.5)+num('cd','სიღრმე, მ','Depth, m',.6,3,.1)+rad('cv','საფარი','Cover',[['poly','პოლიკარბონატი','Polycarbonate',m2(290)],['fab','ქსოვილი','Fabric',m2(340)]]),
 clad:()=>num('fw',...W,1,30,.5)+num('fh',...H,1,12,.5)+rad('fm','მასალა','Material',[['comp','კომპოზიტის პანელი','Composite panel',m2(160)],['ban','ბანერი','Banner',m2(38)]])};
const area=(a,b)=>[t('ფართობი','Area'),`${S.dec(a*b,1)} ${t('მ²','m²')}`],xx=(a,b)=>`x_${+(+a).toFixed(2)}_${+(+b).toFixed(2)}`;
const calc=()=>{let r,s,l='',rows;
 if(kind==='letters'){const w=V.n*V.h*.95/100;r=S.letters(V.n,V.h,V.lt,w);l=V.lt;s=`n_${V.n}_${V.h}`;rows=[[t('სიგანე','Width'),t('დაახლოებით ','about ')+S.m(w)],[t('ერთი ასო','One letter'),S.nf(V.h*S.PER[l])+' ₾']]}
 else if(kind==='box'){const lit=V.lit==='1';r=S.boxp(V.w,V.hh,lit);if(lit&&V.two){const mk=Math.max(140,V.w*V.hh*610);r={...S.round(mk+S.fit(V.w),[5,8]),make:mk,inst:S.fit(V.w)}}l=lit?'inside':'none';s=xx(V.w,V.hh);rows=[area(V.w,V.hh)]}
 else if(kind==='banner'){r=S.banner(V.bw,V.bh,V.spot);l=V.spot?'spot':'';s=xx(V.bw,V.bh);rows=[area(V.bw,V.bh)]}
 else if(kind==='window'){const a=V.ww*V.wh,mk=Math.max(26,a*26),i=40+a*10;r={...S.round(mk+i,[2,3]),make:mk,inst:i,how:1};s=xx(V.ww,V.wh);rows=[area(V.ww,V.wh)]}
 else if(kind==='car'){const c={door:90,back:160,side:380,full:1900}[V.car];r={lo:c,hi:V.car==='full'?2400:c,days:V.car==='full'?[5,7]:[2,4],make:c};s='c_'+V.car;rows=[]}
 else if(kind==='canopy'){const mk=V.cw*V.cd*(V.cv==='poly'?290:340);r={...S.round(mk,[7,10]),make:mk};s=xx(V.cw,V.cd);rows=[area(V.cw,V.cd)]}
 else{const mk=V.fw*V.fh*(V.fm==='comp'?160:38);r={...S.round(mk,[10,14]),make:mk};s=xx(V.fw,V.fh);rows=[area(V.fw,V.fh)]}
 rows.push([r.inst?t('დამზადება','Making'):t('დამზადება და დამაგრება','Making and fixing'),S.nf(r.make)+' ₾']);if(r.inst)rows.push([r.how?t('დაკვრა','Applying'):t('მონტაჟი','Fitting'),S.nf(r.inst)+' ₾']);rows.push([t('ვადა','Time'),S.days(r.days)]);
 $('#cp').textContent=S.range(r.lo,r.hi);$('#cl').innerHTML=rows.map(x=>`<div><dt>${x[0]}</dt><dd class="num">${x[1]}</dd></div>`).join('');
 S.use(est={t:kind,l,w:'',s,p:r.lo+'-'+r.hi,d:r.days.join('-')})};
const put=()=>{box.innerHTML=F[kind]();calc()};
const set=(k,v)=>{const i=$('#c-'+k);V[k]=+K.clamp(Math.round(v*100)/100,+i.dataset.min,+i.dataset.max).toFixed(2)};
f.addEventListener('submit',e=>e.preventDefault());
f.addEventListener('input',e=>{const x=e.target,k=x.dataset.k;if(x.name==='ck'){kind=x.value;put();return}if(!k)return;
 if(x.type==='checkbox')V[k]=x.checked;else if(x.type==='radio'){V[k]=x.value;if(k==='lit'){put();$(`[data-k=lit][value="${x.value}"]`).focus();return}}else{const v=parseFloat(x.value.replace(',','.'));if(!(v>0))return;set(k,v)}calc()});
f.addEventListener('focusout',e=>{const x=e.target;if(x.dataset.min)x.value=S.dec(V[x.dataset.k],2)});
f.addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const k=b.dataset.k;set(k,V[k]+ +b.dataset.d);$('#c-'+k).value=S.dec(V[k],2);calc()});
{const q=new URLSearchParams(location.search).get('t');if(F[q]){kind=q;$(`input[name=ck][value=${q}]`).checked=true}}
K.onLang(put);
}

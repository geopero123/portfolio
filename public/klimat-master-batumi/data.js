/* Klimat Master: one room (size, floor, sun, season, place of the unit) shared by every part of the site. Prices, powers and times are samples. Needs kit.js, live.js. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,NB='\u00a0',gel=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,NB)+NB+'₾',num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,NB),dec=(n,d=1)=>{const s=n.toFixed(d);return t(s.replace('.',','),s)};
/* power classes: BTU in thousands, kW, sample price with standard installation, quiet mode dB at 1 m, width of the unit in cm, hours of work */
const U=[{b:7,kw:2.1,p:1350,db:21,w:72,h:3,to:18},{b:9,kw:2.6,p:1500,db:22,w:78,h:3,to:25},{b:12,kw:3.5,p:1850,db:23,w:84,h:3,to:35},{b:18,kw:5.3,p:2900,db:29,w:97,h:4,to:50},{b:24,kw:7,p:3700,db:32,w:108,h:4,to:70}];
const AREAS=[12,16,22,30,40],LEN={12:3.75,16:4.7,22:5.8,30:7.1,40:8.6};
const FL={first:['პირველი','First'],mid:['შუა','Middle'],top:['ბოლო','Top']},SU={n:['ჩრდილოეთით','North'],e:['აღმოსავლეთით','East'],s:['სამხრეთით','South'],w:['დასავლეთით','West']};
const RO={bed:['საძინებელი','Bedroom'],liv:['მისაღები','Living room'],stu:['სტუდიო','Studio'],off:['ოფისი','Office'],oth:['სხვა','Other']};
const s={a:16,f:'mid',s:'w',m:'cool',p:'b'},KEY='klimat-room';
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(AREAS.includes(o.a))s.a=o.a;if(FL[o.f])s.f=o.f;if(SU[o.s])s.s=o.s;if(o.m==='warm')s.m='warm';if(o.p==='d')s.p='d'}catch(e){}
/* heat that comes into the room, watts; the unit gets ten percent in hand */
const load=(q=s)=>q.a*100*({first:.95,mid:1,top:1.18}[q.f])*({n:.92,e:1.05,s:1.12,w:1.2}[q.s]);
const unit=(q=s)=>U.find(u=>u.kw*1000>=load(q)*1.1)||U[U.length-1];
/* minutes: air, furniture and the skin of the walls (20 kJ per m2 and degree) against what the unit gives more than the room gains */
const mins=(q=s)=>{const u=unit(q),d=q.m==='cool'?7:8,net=q.m==='cool'?u.kw*1100-load(q)*.55:u.kw*1200-q.a*({first:45,mid:32,top:50}[q.f]);return Math.max(10,Math.round(q.a*20000*d/net/60/5)*5)};
const pillow=(q=s)=>{const x=q.p==='b'?.3:LEN[q.a]-.45;return Math.hypot(x,1.7)},noise=(q=s)=>Math.round(unit(q).db-11.6*Math.log10(pillow(q)));
const subs=[],save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}},on=f=>{subs.push(f);f()},set=(k,v)=>{if(s[k]===v)return;s[k]=v;save();subs.forEach(f=>f(k))};
const btu=u=>num(u.b*1000)+NB+'BTU',room=()=>t(`${s.a} მ², ${FL[s.f][0]} სართული, ფანჯარა ${SU[s.s][0]}`,`${s.a} m², ${FL[s.f][1].toLowerCase()} floor, window facing ${SU[s.s][1].toLowerCase()}`);
/* every [data-set="key:value"] radio and every [data-out] text follows the room */
const bind=()=>{$$('[data-set]').forEach(e=>{const[k,v]=e.dataset.set.split(':'),val=k==='a'?+v:v;e.addEventListener('change',()=>set(k,val));on(()=>{e.checked=s[k]===val})});
 const O={price:()=>gel(unit().p),btu:()=>btu(unit()),kw:()=>dec(unit().kw)+NB+t('კვტ','kW'),area:()=>s.a+NB+t('მ²','m²'),db:()=>noise()+NB+t('დბ','dB'),mins:()=>mins()+NB+t('წთ','min'),room,hours:()=>unit().h+NB+t('სთ','h')};
 const f=()=>$$('[data-out]').forEach(e=>e.textContent=O[e.dataset.out]());on(f);K.onLang(f)};
return{$,$$,t,NB,gel,num,dec,U,AREAS,LEN,FL,SU,RO,s,load,unit,mins,noise,pillow,on,set,btu,room,bind}})();

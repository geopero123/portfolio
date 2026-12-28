/* S: the booking in progress. Runs, seasons, ages, prices. Shared by all pages. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,KEY='rafting-center';
const MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'],
WK=['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'],WE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],WS=['კვ','ორ','სა','ოთ','ხუ','პა','შა'];
const MD=['იანვარს','თებერვალს','მარტს','აპრილს','მაისს','ივნისს','ივლისს','აგვისტოს','სექტემბერს','ოქტომბერს','ნოემბერს','დეკემბერს'];
const p2=v=>String(v).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,at=x=>{const[a,b,c]=x.split('-').map(Number);return new Date(a,b-1,c)};
const lg=x=>{const d=at(x);return t(`${WK[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()]}`,`${WE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`)},sh=x=>{const d=at(x);return t(`${WK[d.getDay()].slice(0,3)}, ${d.getDate()} ${MK[d.getMonth()]}`,`${WE[d.getDay()].slice(0,3)}, ${d.getDate()} ${ME[d.getMonth()]}`)};
/* Lengths: spring run 13 km and Rioni 25 km from the company's former site, family run about 8 km from a Borjomi operator. Ages, prices and months of the other rivers are samples. */
const RUNS={
 fam:{ka:'საოჯახო მარშრუტი',en:'Family run',m:[6,7,8],age:6,km:8,min:70,a:70,c:50,boat:360},
 spr:{ka:'გაზაფხულის მარშრუტი',en:'Spring run',m:[3,4,5],age:14,km:13,min:60,a:90,c:90,boat:450},
 ara:{ka:'არაგვი, ფასანაური',en:'Aragvi, Pasanauri',m:[3,4,5,6,7,8],age:14,km:0,min:0,a:90,c:90,boat:450},
 rio:{ka:'რიონი, რაჭა',en:'Rioni, Racha',m:[4,5,6,7,8],age:16,km:25,min:0,a:150,c:150,boat:780}},SEATS=6;
const season=m=>m>=6&&m<=8?'fam':m>=3&&m<=5?'spr':null;
/* the river sleeps from October to March: the first Saturday of the next season is the first proposal */
const first=()=>{const n=L.now(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+2);if(d.getMonth()>8)d.setFullYear(d.getFullYear()+1,3,1);else if(d.getMonth()<3)d.setMonth(3,1);while(d.getDay()!==6)d.setDate(d.getDate()+1);if(d.getMonth()>8)d.setFullYear(d.getFullYear()+1,3,3);return iso(d)};
const s={run:null,d:first(),ad:2,kids:[],own:false,tb:false};
try{const o=JSON.parse(sessionStorage.getItem(KEY)||'{}');if(o.d&&at(o.d)>=at(iso(L.now())))Object.assign(s,o)}catch(e){}
s.run=s.run||season(at(s.d).getMonth())||'spr';
const subs=[],on=f=>{subs.push(f);f()},emit=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(s))}catch(e){}subs.forEach(f=>f())};
const run=()=>RUNS[s.run],n=()=>s.ad+s.kids.length,boats=()=>Math.ceil(n()/SEATS);
/* price per head, but a boat never costs more than the boat price */
const cost=(k=s.run)=>{const r=RUNS[k],h=[...Array(s.ad).fill(r.a),...s.kids.map(a=>a<14?r.c:r.a)].sort((x,y)=>y-x);let v=0;for(let i=0;i<h.length;i+=SEATS)v+=Math.min(r.boat,h.slice(i,i+SEATS).reduce((a,b)=>a+b,0));return v+(s.tb?60*n():0)};
const young=(k=s.run)=>s.kids.filter(a=>a<RUNS[k].age);
/* next day in season for a run, starting at the chosen day */
const fit=(k,from=s.d)=>{const d=at(from);for(let i=0;i<420;i++){if(RUNS[k].m.includes(d.getMonth()))return iso(d);d.setDate(d.getDate()+1)}return from};
const setRun=(k,own=true)=>{s.own=own;s.run=k;const now=iso(L.now());if(!RUNS[k].m.includes(at(s.d).getMonth())){let d=at(fit(k,now));while(d.getDay()!==6)d.setDate(d.getDate()+1);s.d=iso(d)}emit()};
const setDay=x=>{s.own=true;s.d=x;const m=at(x).getMonth();if(!run().m.includes(m)||s.run==='fam'||s.run==='spr')s.run=run().m.includes(m)?s.run:season(m)||'spr';emit()};
const set=(k,v)=>{s[k]=v;if(k==='kids'&&!s.own){const y=s.kids.filter(a=>a>5&&a<14).length;if(y&&s.run==='spr')return setRun('fam',false);if(!y&&s.run==='fam'&&season(at(first()).getMonth())==='spr'){s.d=first();s.run='spr'}}emit()};
const people=()=>{const a=s.ad,c=s.kids.length;return t(`${a} ზრდასრული${c?`, ${c} ბავშვი`:''}`,`${a} adult${a>1?'s':''}${c?`, ${c} child${c>1?'ren':''}`:''}`)};
const ages=()=>s.kids.length?t(`ბავშვების ასაკი: ${s.kids.join(', ')}`,`Ages of the children: ${s.kids.join(', ')}`):'';
/* one sentence about the group and the river, null when all is well */
const warn=()=>{const y=young();if(!y.length){const m=Math.min(...s.kids,99);return !s.own&&s.run==='fam'&&m<14?{txt:t('ბავშვებთან ერთად ზაფხულში გავდივართ, როცა წყალი უფრო მშვიდია.','With children we go in summer, when the water is calmer.')}:null}const r=run(),k=Math.min(...y);
 if(k<6)return{txt:t(`${k} წლის ბავშვს ნავში ვერ ავიყვანთ. საოჯახო მარშრუტი 6 წლიდანაა.`,`We cannot take a ${k}-year-old on the water. The family run starts at 6 years.`)};
 return{txt:t(`ეს მარშრუტი ${r.age} წლიდანაა. ბავშვებისთვის ივლისიდან სექტემბრამდე საოჯახო მარშრუტი გვაქვს.`,`This run is from ${r.age} years. For children we have the family run, July to September.`),fix:'fam'}};
return{$,$$,t,s,on,emit,set,setRun,setDay,RUNS,SEATS,MK,ME,MD,WS,WE,iso,at,lg,sh,run,n,boats,cost,young,warn,people,ages,season,gel:v=>`${v} ₾`}})();

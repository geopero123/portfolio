/* Dzveli Galavani: one stay (dates, guests, room, breakfast) shared by every part of the site. Needs kit.js, live.js. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,NB='\u00a0',gel=n=>Math.round(n).toLocaleString('en-US').replace(',',t(NB,','))+NB+'₾';
/* sample prices for the whole room and night: winter, spring, summer, harvest */
const SEA=['winter','spring','summer','harvest'];
const ROOMS={tri:{p:[120,140,140,170],max:3,en:'Triple room',ka:'სამადგილიანი'},exe:{p:[140,160,160,190],max:3,en:'Triple with fireplace',ka:'ბუხრიანი ოთახი'},fam:{p:[160,190,190,230],max:4,en:'Family suite',ka:'საოჯახო ნომერი'}},IDS=['tri','exe','fam'],BR=20;
const ME='January February March April May June July August September October November December'.split(' '),MK='იანვარი თებერვალი მარტი აპრილი მაისი ივნისი ივლისი აგვისტო სექტემბერი ოქტომბერი ნოემბერი დეკემბერი'.split(' '),MKS='იან თებ მარ აპრ მაი ივნ ივლ აგვ სექ ოქტ ნოე დეკ'.split(' ');
const DE='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),DK='კვირა ორშაბათი სამშაბათი ოთხშაბათი ხუთშაბათი პარასკევი შაბათი'.split(' ');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,at=(x,n=0)=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d+n)},today=()=>iso(L.now());
/* spring March to May, summer June to 14 September, harvest 15 September to October, winter November to February */
const season=d=>{const m=d.getMonth(),q=d.getDate();return m>9||m<2?0:m<5?1:m<8||m===8&&q<15?2:3};
/* the first Friday two weeks from now, or the best known days of a season */
const fri=d=>{while(d.getDay()!==5)d.setDate(d.getDate()+1);return d};
const first=k=>{const n=L.now();n.setHours(0,0,0,0);const e=new Date(n);e.setDate(e.getDate()+14);const f=fri(e);if(k===undefined||season(f)===k)return iso(f);const[m,q]=[[11,4],[3,23],[5,18],[8,24]][k];let x=fri(new Date(n.getFullYear(),m,q));if(x<e)x=fri(new Date(n.getFullYear()+1,m,q));return iso(x)};
const s={d:first(),n:2,g:2,r:['tri'],b:false},KEY='galavani-stay';
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(/^\d{4}-\d\d-\d\d$/.test(o.d)&&o.d>=today())s.d=o.d;if(o.n>0&&o.n<22)s.n=o.n;if(o.g>0&&o.g<11)s.g=o.g;if(Array.isArray(o.r)&&o.r.length&&o.r.every(x=>ROOMS[x]))s.r=o.r;s.b=!!o.b}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
/* every choice of rooms that sleeps the group with no room too many, cheapest first */
const cap=r=>r.reduce((a,k)=>a+ROOMS[k].max,0),night=(r,d)=>r.reduce((a,k)=>a+ROOMS[k].p[season(d)],0),stay=(r,d=s.d,n=s.n)=>{let v=0;for(let i=0;i<n;i++)v+=night(r,at(d,i));return v};
const choices=g=>{const A=[];for(let m=1;m<8;m++){const r=IDS.filter((_,i)=>m>>i&1);if(cap(r)>=g&&r.every(k=>cap(r)-ROOMS[k].max<g))A.push(r)}return A.sort((a,b)=>stay(a)-stay(b)||a.length-b.length)};
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),cost=r=>stay(r)+(s.b?BR*s.g*s.n:0),rn=r=>r.map(k=>t(ROOMS[k].ka,ROOMS[k].en)).join(' + ');
const nights=n=>t(n+' ღამე',n+(n===1?' night':' nights')),guests=n=>t(n+' სტუმარი',n+(n===1?' guest':' guests'));
const sh=d=>t(`${DK[d.getDay()].slice(0,3)}, ${d.getDate()} ${MKS[d.getMonth()]}`,`${DE[d.getDay()].slice(0,3)}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`),lg=d=>t(`${DK[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()]}`,`${DE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`),rng=()=>t(`${sh(at(s.d))} – ${sh(at(s.d,s.n))}`,`${sh(at(s.d))} to ${sh(at(s.d,s.n))}`);
return{$,$$,t,s,gel,ROOMS,IDS,SEA,BR,at,iso,today,season,first,choices,same,cost,stay,night,rn,nights,guests,sh,lg,rng,save,ME,MK}})();

/* S: the stay. Landing day and hour, nights, guests, rooms; which night to book; the sun over Kutaisi. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,KEY='mebohouse';
const WK=['კვ','ორშ','სამ','ოთხ','ხუთ','პარ','შაბ'],WE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MS=['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],
MK=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'],
WL=['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'],WLE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const p2=v=>String(v).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,at=(x,n=0)=>{const[a,b,c]=x.split('-').map(Number);return new Date(a,b-1,c+n)},today=()=>iso(L.now());
const sh=d=>t(`${WK[d.getDay()]}, ${d.getDate()} ${MS[d.getMonth()]}`,`${WE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`),lg=d=>t(`${WL[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()]}`,`${WLE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`);
/* Georgian dative for "on the night of": შაბათს, 5 ივნისს */
const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return`${p2(m/60|0)}:${p2(m%60)}`},r5=m=>Math.round(m/5)*5;
const gel=v=>`${v} ₾`,nights=n=>t(`${n} ღამე`,n===1?'1 night':`${n} nights`),guests=n=>t(`${n} სტუმარი`,n===1?'1 guest':`${n} guests`);
/* samples: prices. From the listings: sizes and beds */
const ROOMS={fam:{ka:'საოჯახო',en:'Family room',p:160,max:4,m:25},king:{ka:'დიდი ორადგილიანი',en:'King room',p:110,max:2,m:16},twin:{ka:'ორადგილიანი',en:'Double or twin',p:100,max:2,m:15},tri:{ka:'სამადგილიანი',en:'Triple room',p:130,max:3,m:15},small:{ka:'პატარა ორადგილიანი',en:'Small double',p:90,max:2,m:10}},BR=20,OUT=45,DRIVE=32;
const RK=Object.keys(ROOMS),sum=r=>r.reduce((a,k)=>a+ROOMS[k].p,0),rn=r=>r.map(k=>t(ROOMS[k].ka,ROOMS[k].en)).join(' + ');
const choices=g=>{const o=[];for(let i=1;i<1<<RK.length;i++){const r=RK.filter((_,k)=>i>>k&1),c=r.reduce((a,k)=>a+ROOMS[k].max,0);if(c>=g&&r.every(k=>c-ROOMS[k].max<g))o.push(r)}return o.sort((a,b)=>a.length-b.length||sum(a)-sum(b)).slice(0,8)};
/* a sample stay in early summer until the visitor chooses a date */
const first=()=>{const n=L.now(),m=n.getMonth(),d=m>3&&m<9?new Date(n.getFullYear(),m,n.getDate()+12):new Date(n.getFullYear()+(m>8?1:0),5,1);while(d.getDay()!==6)d.setDate(d.getDate()+1);return iso(d)};
const s={l:first(),h:160,n:2,g:2,r:['king'],b:false,air:true,car:false};
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(o.l>=today())Object.assign(s,o)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
/* which night: whoever is at the house before six in the morning sleeps the night that began the evening before */
const arr=()=>s.h+(s.air?OUT+DRIVE:0),night=()=>at(s.l,Math.floor((arr()-360)/1440)),leave=()=>{const d=night();d.setDate(d.getDate()+s.n);return d};
const past=()=>{const a=((arr()%1440)+1440)%1440;return a<360?'late':a<780?'early':'ok'};
const cost=(r=s.r)=>(sum(r)+(s.b?BR*s.g:0))*s.n;
/* sun: height in degrees over Kutaisi (42.27 N, 42.71 E, UTC+4) at minute m of day d */
const sun=(d,m)=>{const R=Math.PI/180,x=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5-10957.5)+(m-240)/1440,g=(357.529+.98560028*x)*R,q=280.459+.98564736*x,l=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=23.439*R,ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l)),dc=Math.asin(Math.sin(e)*Math.sin(l)),lst=((18.697374558+24.06570982441908*x)%24*15+42.713)*R,H=lst-ra;
 return Math.asin(Math.sin(42.272*R)*Math.sin(dc)+Math.cos(42.272*R)*Math.cos(dc)*Math.cos(H))/R};
const mix=(T,a)=>{if(a<=T[0][0])return T[0].slice(1);for(let i=1;i<T.length;i++)if(a<=T[i][0]){const k=(a-T[i-1][0])/(T[i][0]-T[i-1][0]);return T[i].slice(1).map((v,j)=>T[i-1][j+1]+(v-T[i-1][j+1])*k)}return T.at(-1).slice(1)};
const SKY=[[-18,17,24,62],[-10,27,38,98],[-5,68,76,158],[-1,196,140,166],[2,246,190,150],[7,203,216,240],[18,160,196,238],[60,128,176,232]],sky=a=>`rgb(${mix(SKY,a).map(Math.round)})`;
return{$,$$,t,s,ROOMS,RK,BR,OUT,DRIVE,WE,WK,MK,ME,iso,at,today,sh,lg,hm,r5,gel,nights,guests,rn,sum,choices,arr,night,leave,past,cost,sun,mix,sky,save}})();

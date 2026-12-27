/* Makos Guest House: one stay (dates, guests, rooms, trips) shared by every part of the site. Needs kit.js, live.js. */
const S=(()=>{
const $=K.$,$$=K.$$,t=K.t,NB='\u00a0',gel=n=>Math.round(n).toLocaleString('en-US').replace(',',t(NB,','))+NB+'₾';
/* sample prices for the whole room and night */
const ROOMS={large:{p:150,max:2,en:'Large double',ka:'დიდი ორადგილიანი'},double:{p:130,max:2,en:'Double',ka:'ორადგილიანი'},twin:{p:130,max:2,en:'Twin',ka:'ორსაწოლიანი'},extra:{p:180,max:3,en:'Double and single',ka:'სამადგილიანი'}},IDS=['double','twin','large','extra'],BR=25,IN=[5,8];
/* sights: minutes from the house, km, hours there, ticket. Between: minutes from one to the other */
const T={
 prom:{en:'Prometheus Cave',ka:'პრომეთეს მღვიმე',min:35,km:22,h:1.75,img:'prometheus'},
 mart:{en:'Martvili Canyon',ka:'მარტვილის კანიონი',min:65,km:51,h:1.5,img:'martvili'},
 oka:{en:'Okatse Canyon',ka:'ოკაცეს კანიონი',min:60,km:45,h:2.5,img:'okatse'},
 gel:{en:'Gelati and Motsameta',ka:'გელათი და მოწამეთა',min:15,km:10,h:2.5,img:'gelati'},
 bag:{en:'Bagrati Cathedral',ka:'ბაგრატის ტაძარი',min:10,km:0,h:1,img:'bagrati'}},CAR=['prom','mart','oka','gel'];
const BET={'mart-prom':51,'oka-prom':31,'mart-oka':37,'gel-prom':43,'gel-mart':75,'gel-oka':69},bet=(a,b)=>BET[[a,b].sort().join('-')];
const ME='January February March April May June July August September October November December'.split(' '),MK='იანვარი თებერვალი მარტი აპრილი მაისი ივნისი ივლისი აგვისტო სექტემბერი ოქტომბერი ნოემბერი დეკემბერი'.split(' '),MKS='იან თებ მარ აპრ მაი ივნ ივლ აგვ სექ ოქტ ნოე დეკ'.split(' ');
const DE='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),DK='კვირა ორშაბათი სამშაბათი ოთხშაბათი ხუთშაბათი პარასკევი შაბათი'.split(' ');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,at=(x,n=0)=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d+n)},today=()=>iso(L.now());
const open=d=>d.getMonth()>=IN[0]&&d.getMonth()<=IN[1];
/* first suggestion: a Friday two weeks from now, or the first Friday of the pool season */
const first=()=>{let d=L.now();d.setDate(d.getDate()+14);if(!open(d))d=new Date(d.getFullYear()+(d.getMonth()>IN[1]?1:0),IN[0],1);while(d.getDay()!==5)d.setDate(d.getDate()+1);return iso(d)};
const s={d:first(),n:3,g:2,r:['double'],b:false,t:['prom','bag'],p:false},KEY='makos-stay';let day=1,hour=null;
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(/^\d{4}-\d\d-\d\d$/.test(o.d)&&o.d>=today())s.d=o.d;if(o.n>0&&o.n<22)s.n=o.n;if(o.g>0&&o.g<10)s.g=o.g;if(Array.isArray(o.r)&&o.r.length&&o.r.every(x=>ROOMS[x]))s.r=o.r;if(Array.isArray(o.t))s.t=o.t.filter(x=>T[x]);s.b=!!o.b;s.p=!!o.p}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
/* rooms: every choice that sleeps the group with no room too many, cheapest first */
const sum=r=>r.reduce((a,k)=>a+ROOMS[k].p,0),cap=r=>r.reduce((a,k)=>a+ROOMS[k].max,0);
const choices=g=>{const A=[];for(let m=1;m<16;m++){const r=IDS.filter((_,i)=>m>>i&1);if(cap(r)>=g&&r.every(k=>cap(r)-ROOMS[k].max<g))A.push(r)}return A.sort((a,b)=>sum(a)-sum(b)||a.length-b.length)};
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),cost=r=>(sum(r)+(s.b?BR*s.g:0))*s.n;
const rn=r=>{const n=r.map(k=>t(ROOMS[k].ka,ROOMS[k].en));return n.join(t(' + ',' + '))};
const nights=n=>t(n+' ღამე',n+(n===1?' night':' nights')),guests=n=>t(n+' სტუმარი',n+(n===1?' guest':' guests'));
const sh=d=>t(`${DK[d.getDay()].slice(0,3)}, ${d.getDate()} ${MKS[d.getMonth()]}`,`${DE[d.getDay()].slice(0,3)}, ${d.getDate()} ${ME[d.getMonth()].slice(0,3)}`),lg=d=>t(`${DK[d.getDay()]}, ${d.getDate()} ${MK[d.getMonth()]}`,`${DE[d.getDay()]}, ${d.getDate()} ${ME[d.getMonth()]}`);
const ck=h=>{const m=Math.round(h*12)*5;return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`},dur=m=>m<60?t(m+NB+'წთ',m+NB+'min'):t(Math.round(m/6)/10===Math.round(m/60)?Math.round(m/60)+NB+'სთ':(m/60).toFixed(1).replace('.',',')+NB+'სთ',(m%60?(m/60).toFixed(1):m/60)+NB+'h');
/* which day for which trip: at most two a day, Gelati at the weekend, no caves on Mondays */
const plan=()=>{const car=CAR.filter(k=>s.t.includes(k)),need=car.length?Math.ceil(car.length/2)+1:1;if(s.n<need)s.n=need;const N=Math.min(s.n-1,6),D=[];let best=null,bc=1e9;
 if(car.length)for(let c=0;c<Math.pow(N,car.length);c++){let x=c;const a=car.map(()=>{const v=x%N;x=(x-v)/N;return v}),by={};let w=0;a.forEach((v,i)=>{(by[v]=by[v]||[]).push(car[i]);const wd=at(s.d,v+1).getDay();if(car[i]==='gel'&&wd%6)w+=40;if(car[i]!=='gel'&&wd===1)w+=14;w+=v*.3});
  for(const v in by){if(by[v].length>2)w+=1e4;if(by[v].length===2)w+=6+bet(...by[v])/20}if(w<bc){bc=w;best=by}}
 for(let i=0;i<=s.n;i++){const q=(best&&best[i-1]||[]).slice().sort((a,b)=>T[a].min-T[b].min);if(i===0)D.push({arr:1,q:s.t.includes('bag')?['bag']:[]});else if(i===s.n)D.push({dep:1,q:[]});else D.push({q})}
 return D};
/* one day by the clock */
const clock=(i,D)=>{const d=at(s.d,i),x=D[i],E=[],ss=Sun.set(d),pool=open(d),O={ss,pool,back:0,E};let h;
 if(x.arr){E.push(['in',15,15.5]);h=15.5;if(x.q.length){const a=Math.min(17.5,ss-1.4);E.push(['swim',15.5,a],['go',a,a+.17],['bag',a+.17,a+1.17],['go',a+1.17,a+1.34]);h=a+1.34}O.back=15.5}
 else if(x.dep){E.push(['eat',8.5,9.5],['swim',9.5,12],['out',12,12.5]);h=12.5;O.back=9.5}
 else{E.push(['eat',8.5,9.5]);h=9.5;if(x.q.length){let p=null;for(const k of x.q){const m=(p?bet(p,k):T[k].min)/60;E.push(['go',h,h+m]);h+=m;E.push([k,h,h+T[k].h]);h+=T[k].h;if(!p&&x.q.length>1){E.push(['lunch',h,h+.75]);h+=.75}p=k}E.push(['go',h,h+T[p].min/60]);h+=T[p].min/60;h=Math.ceil(h*12-1e-6)/12;E[E.length-1][2]=h}O.back=h}
 if(!x.dep){if(ss>h+.1)E.push(['swim',h,ss]);E.push(['eve',Math.max(h,ss),23])}
 return O};
return{$,$$,t,s,gel,ROOMS,T,CAR,BR,at,iso,today,open,choices,same,cost,sum,rn,nights,guests,sh,lg,ck,dur,plan,clock,save,ME,MK,DE,DK,get day(){return day},set day(v){day=v},get hour(){return hour},set hour(v){hour=v}}})();

/* T: one set of sums for the first screen, the floor plan, the calculator, the examples and the forms. All prices are samples. */
(function(){
const nb='\u00a0',T=window.T={nb};
/* watts per square metre: insulated, not insulated */
T.H={mid:['ბინა','Flat',55,75],edge:['ბინა პირველ ან ბოლო სართულზე','Flat, ground or top floor',70,95],house:['კერძო სახლი','House',85,120]};
T.S={r:['რადიატორები','radiators'],f:['თბილი იატაკი','warm floor'],b:['რადიატორები და თბილი იატაკი','radiators and warm floor']};
T.N=[['ახალი სისტემა','new system'],['ძველი სისტემის შეცვლა','old system replaced'],['მხოლოდ ქვაბის შეცვლა','boiler replacement only']];
T.W={new:['ახალი სისტემა','New system'],old:['ძველი სისტემის შეცვლა','Old system replaced'],boiler:['ქვაბის შეცვლა','Boiler replacement'],floor:['თბილი იატაკი','Warm floor'],rad:['რადიატორები','Radiators'],fix:['მოვლა და შეკეთება','Service and repair']};
const B=T.B=[[24,2600],[28,3100],[35,3900],[42,5200]],r100=x=>Math.round(x/100)*100;
T.calc=({h='mid',w=0,a=80,s='r',n=0})=>{
 const kw=a*T.H[h][2+ +w]/1000,b=B.find(x=>x[0]>=kw*1.15)||B[3];
 if(n===2)return{kw,b:b[0],bp:b[1],old:100,sec:0,fm:0,m:0,rad:0,pipe:0,fl:0,t:b[1]+100,lo:b[1]+100,hi:r100((b[1]+100)*1.15),d:1,d2:1};
 const rs={r:1,f:0,b:.6}[s],fs={r:0,f:.8,b:.35}[s],sec=Math.ceil(kw*rs*1000/130),fm=Math.round(a*fs),rad=sec*30,pipe=rs?Math.round(a*rs*22/10)*10:0,fl=fs?fm*85+900:0,
  old=n===1?100+40*Math.ceil(Math.ceil(kw*1000/130)/8):0,t=b[1]+rad+pipe+fl+old,d=Math.ceil(s==='r'?1.5+a/40:s==='f'?2+a/30:2+a/28)+(n===1?1:0);
 return{kw,b:b[0],bp:b[1],old,sec,fm,m:Math.round(fm*.65)*10,rad,pipe,fl,t,lo:r100(t*.9),hi:r100(t*1.15),d,d2:d+1+(a>150)}};
T.nf=x=>{x=String(Math.round(x));return x.length<4?x:x.replace(/\B(?=(\d{3})+$)/g,K.t(nb,','))};
T.dc=x=>x.toFixed(1).replace('.',K.t(',','.'));
T.kw=()=>K.t('კვტ','kW');T.m2=()=>K.t('მ²','m²');
T.pr=q=>T.nf(q.lo)+'–'+T.nf(q.hi)+nb+'₾';
T.from=q=>K.t(T.nf(q.lo)+nb+'₾-დან','from '+T.nf(q.lo)+nb+'₾');
T.days=q=>q.d===q.d2?K.t('1 დღე','1 day'):K.t(`${q.d}–${q.d2}\u00a0დღე`,`${q.d}–${q.d2}\u00a0days`);
T.w2=v=>K.t(v[0],v[1]);
/* one line that says what was chosen */
T.line=o=>{const q=T.calc(o);return[T.w2(T.H[o.h]),o.a+nb+T.m2(),o.n===2?T.w2(T.N[2]):T.w2(T.S[o.s]),o.n===1&&T.w2(T.N[1]),o.w&&K.t('დაუთბუნებელი კედლები','walls not insulated'),K.t('ქვაბი ','boiler ')+q.b+nb+T.kw()].filter(Boolean).join(', ')};
T.qs=o=>`?h=${o.h}&w=${+o.w||0}&a=${o.a}&s=${o.s}&n=${o.n||0}`;
T.read=()=>{const u=new URLSearchParams(location.search);return{has:u.has('a'),o:{h:T.H[u.get('h')]?u.get('h'):'mid',w:u.get('w')==='1'?1:0,a:K.clamp(parseInt(u.get('a'))||80,25,300),s:T.S[u.get('s')]?u.get('s'):'r',n:K.clamp(parseInt(u.get('n'))||0,0,2)},want:T.W[u.get('want')]?u.get('want'):null}};
/* <span data-q="h=mid&a=80&s=r" data-f="pr"> */
T.fill=()=>K.onLang(()=>K.$$('[data-q]').forEach(e=>{const u=new URLSearchParams(e.dataset.q),q=T.calc({h:u.get('h')||'mid',w:+u.get('w')||0,a:+u.get('a')||80,s:u.get('s')||'r',n:+u.get('n')||0}),f=e.dataset.f;
 e.textContent=f==='pr'?T.pr(q):f==='from'?T.from(q):f==='days'?T.days(q):f==='kw'?q.b+nb+T.kw():f==='need'?T.dc(q.kw)+nb+T.kw():f==='sec'?q.sec+nb+K.t('სექცია','sections'):f==='m'?T.nf(q.m)+nb+K.t('მ','m'):T.nf(q[f])+nb+'₾'}));
})();

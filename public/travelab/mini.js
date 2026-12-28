/* trips page: the line of each trip in small, drawn from the same road data */
(function(){
const NS='http://www.w3.org/2000/svg';
K.$$('.mini').forEach(s=>{const ids=s.dataset.ids.split(' '),n=ids.length,W=1280,pt=[],hs=ids.map(id=>PLAN.day(id).e||Array(72).fill(425)),hi=Math.max(...hs.flat()),H=Math.round(34+hi*.078);
  hs.forEach((e,i)=>e.forEach((h,j)=>pt.push([W*(i+j/71)/n,H-26-h*.078])));s.style.aspectRatio=W+'/'+H*(innerWidth<700?2.1:1);
  const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e);return e},d='M'+pt.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.setAttribute('preserveAspectRatio','none');
  mk('path',{d:d+`L${W} ${H}L0 ${H}Z`,fill:'#e9eef0'});const l=mk('path',{d,fill:'none',stroke:'#651d18','stroke-width':3,'stroke-linejoin':'round','vector-effect':'non-scaling-stroke',pathLength:1});
  for(let i=1;i<n;i++)mk('path',{d:`M${W*i/n} ${pt[i*72][1]}V${H}`,stroke:'#fff','stroke-width':3,'vector-effect':'non-scaling-stroke'});
  if(!K.reduced&&s.animate){l.setAttribute('stroke-dasharray','1 1');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();l.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1500,easing:'cubic-bezier(.3,.1,.2,1)'}).onfinish=()=>l.removeAttribute('stroke-dasharray')}},{threshold:.2}).observe(s)}});
})();

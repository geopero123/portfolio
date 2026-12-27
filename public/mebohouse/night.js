/* From the plane to your bed: honest times for the chosen landing hour, and one real bedroom photo relit through that night.
   Two pictures: the photo in even light, and masks (red: where the lamp reaches, green: window glass, blue: where morning sun can fall). */
{const{$,$$,t,s,hm,at}=S,box=$('#night');if(box){
const cv=$('canvas',box),rg=$('#hr'),clock=$('.clk',box),say=$('.say',box),list=$('.tl',box),strip=$('.sky',box);const u=box.dataset.u||'',im=$('.scr img',box);let nogl=false,R=[],T=0,A0=0,A1=1,base=0,sleep=0,lamp=1,auto=null,seen=false,on=-1;
const FR=`uniform vec3 a_amb,a_sky;uniform vec4 a_sun,a_p;uniform float a_lamp;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float bx(float q,float k){return clamp((.5-abs(q))/k+.5,0.,1.);}
void main(){vec2 uv=cover(v_uv,u_asp0);vec3 b=lin(texture2D(u_img0,uv).rgb);vec3 m=texture2D(u_img1,uv).rgb;float X=uv.x,Y=.125+.8*(1.-uv.y);
float u=(X-a_p.x)/a_p.z,v=((Y-a_p.y)*1.5-a_sun.y*(X-a_p.x))/a_p.w,k=a_sun.z;float pat=bx(u+.1*v,k)*bx(v,k)*clamp((abs(v+.16)-.035)/k+.5,0.,1.);
vec3 c=b*a_amb+b*m.r*1.6*vec3(1.,.58,.23)*a_lamp+b*m.b*pat*vec3(1.,.74,.45)*a_sun.x;c=mix(c,b*a_sky,m.g);c=1.-exp(-c*1.25);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`;
/* sun height, then light in the room and light in the window */
const LT=[[-14,.018,.032,.085,.018,.032,.095],[-6,.045,.06,.135,.08,.11,.30],[-1,.17,.165,.25,.60,.40,.42],[4,.36,.34,.40,.98,.72,.58],[10,.56,.54,.56,1.15,.98,.85],[28,.93,.94,.95,1.4,1.35,1.25],[60,1,1,1,1.45,1.42,1.36]];
const day=()=>at(s.l),alt=m=>S.sun(day(),m),sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const uni=()=>{const h=alt(T),x=S.mix(LT,h),up=alt(T+4)>h,q=1-sm(3,9,h),lt=(1-sm(sleep-3,sleep+3,T))*q,k=Math.min(1,Math.max(0,(h-3)/42));lamp+=(lt-lamp)*(K.reduced?1:.16);
 return{a_amb:[x[0]+.014*lamp,x[1]+.014*lamp,x[2]+.02*lamp],a_sky:[x[3],x[4],x[5]],a_lamp:lamp*2.6,a_sun:[up?1.75*sm(1.5,8,h)*(1-sm(60,68,h)):0,.30-.10*k,.10+.05*k,0],a_p:[.80-.14*k,.31+.33*k,.34,.30-.05*k]}};
/* ---- the times */
const row=(m,h,x,o={})=>({m,h,x,...o});
const plan=()=>{const L0=s.h,out=L0+S.OUT,a=out+S.DRIVE,nd=Math.floor((a-360)/1440);base=(nd+1)*1440;const dayT=((a%1440)+1440)%1440,late=dayT<360,early=dayT>=360&&dayT<780;
 sleep=late||dayT>=1350?a+30:nd*1440+1380;const wake=Math.max(base+480,Math.min(sleep+480,base+630)),city=wake+60,hrs=Math.round((wake-sleep)/30)/2,o=out%1440,odd=Math.min(1500,(Math.ceil((o/60-1)/2)*2+1)*60),mor=at(s.l,nd+1),wd=mor.getDay(),we=wd===0||wd===6;
 R=[row(L0,t('თვითმფრინავი დაფრინდა','The plane lands'),t('ქუთაისის აეროპორტი დღე და ღამე მუშაობს.','Kutaisi airport is open round the clock.')),
 row(out,t('პასპორტი და ბარგი','Passport and bags are done'),t('როგორც წესი, 30-60 წუთი. სამოგზაურო დაზღვევა ხელთ იქონიეთ.','It usually takes 30 to 60 minutes. Keep your travel insurance at hand.')),
 row(out+8,t('გზა სახლამდე','The road to the house'),t(`23 კმ, 32 წუთი. Bolt 25-30 ₾. ავტობუსი 5 ₾, უახლოესი ${hm(odd)}-ზე.`,`23 km, 32 minutes. Bolt 25 to 30 ₾. Airport bus 5 ₾, next one at ${hm(odd)}.`)),
 row(a,t('გასაღები','The key'),late?t('შესვლა შუაღამემდეა. სახლს მოთხოვნაშივე ვკითხავთ, ვინ დაგხვდებათ.','Check-in is listed until midnight. Your request asks the house who lets you in.'):early?t('ოთახი 13:00-იდანაა. სახლს ვკითხავთ, შეგიძლიათ თუ არა ბარგის დატოვება.','Rooms are ready from 13:00. Your request asks if you can leave your bags.'):t('შესვლა ღიაა 13:00-იდან შუაღამემდე.','Check-in is open from 13:00 to midnight.'),{q:late||early}),
 row(sleep,t('ძილი','Sleep'),t(`დაახლოებით ${String(hrs).replace('.',',')} საათი, საუზმემდე.`,`About ${hrs} hours, and you still make breakfast.`)),
 row(wake,t('საუზმე','Breakfast'),t(`8:00-იდან 11:00-მდე, ერთ სტუმარზე ${S.BR} ₾. თბილ ამინდში ეზოში.`,`8:00 to 11:00, ${S.BR} ₾ a person. In the garden when it is warm.`)),
 row(city,t('ქალაქი ჯერ კიდევ ღიაა','The city is still open'),t(`მწვანე ბაზარი 18:00-მდე, ${wd===1?'':'ისტორიის მუზეუმი 18:00-მდე, '}პრომეთეს მღვიმე 17:00-მდე${we?', გელათი (მხოლოდ შაბათ-კვირას)':''}.`,`Green Bazaar until 18:00, ${wd===1?'':'history museum until 18:00, '}Prometheus Cave until 17:00${we?', Gelati (weekends only)':''}.`))];
 A0=L0-15;A1=Math.max(base+810,city+60);rg.min=A0;rg.max=A1;
 list.innerHTML=R.map((r,i)=>`<li><button type="button" data-i="${i}"><time>${hm(S.r5(r.m))}</time><span><b>${r.h}</b>${r.q?`<em>${t('ვაზუსტებთ','we confirm')}</em>`:''}<small>${r.x}</small></span></button></li>`).join('');
 const n=36;strip.style.background=`linear-gradient(90deg,${Array.from({length:n+1},(_,i)=>S.sky(alt(A0+(A1-A0)*i/n))).join(',')})`;
 $('.tk',box).innerHTML=R.map((r,i)=>`<i style="left:${((r.m-A0)/(A1-A0)*100).toFixed(2)}%"></i>`).join('');on=-1;set(Math.min(A1,Math.max(A0,T||a)))};
const set=m=>{T=m;rg.value=m;let i=0;R.forEach((r,k)=>{if(m>=r.m-1)i=k});clock.textContent=hm(S.r5(m));rg.setAttribute('aria-valuetext',hm(S.r5(m))+', '+R[i].h);const dy=alt(m)>1.5&&(nogl||cv.classList.contains('gl'));box.classList.toggle('day',dy);if(nogl){const p=u+(dy?'img/room.webp':'img/room-eve.webp');if(im.getAttribute('src')!==p)im.src=p}
 if(i!==on){on=i;say.textContent=m<R[0].m-1?t('ლამპა ანთია','The lamp is on'):[t('ოთახი გელოდებათ','Your room is ready'),t('ოთახი გელოდებათ','Your room is ready'),t('გზაში ხართ','You are on the road'),t('თქვენი ოთახი','Your room'),t('ტკბილი ძილი','Sleep well'),t('დილა მშვიდობისა','Good morning'),t('ქალაქი გელოდებათ','Time for the city')][i];$$('li',list).forEach((e,k)=>{e.classList.toggle('on',k===i);e.classList.toggle('dn',k<i)})}};
const stop=()=>{cancelAnimationFrame(auto);auto=null};
const run=(a,b,ms)=>{stop();if(K.reduced){set(b);return}const t0=performance.now();const f=n=>{const k=Math.min(1,Math.max(0,n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;set(a+(b-a)*e);if(k<1)auto=requestAnimationFrame(f)};auto=requestAnimationFrame(f)};
rg.addEventListener('input',()=>{stop();set(+rg.value)});list.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){const m=R[b.dataset.i].m+1;run(T,m,900)}});
box.addEventListener('change',e=>{if('hh'in e.target.dataset||'mm'in e.target.dataset)setTimeout(()=>{s.air=true;seen=true;T=0;UI.draw();run(A0,R[5].m+20,9000)})});
UI.on(plan);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!seen){seen=true;o.disconnect();run(A0,R[5].m+20,11000)}},{threshold:.45}).observe($('.scr',box));
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(location.protocol!=='file:')K.shader(cv,FR,{images:[u+'img/room.webp',u+'img/room-m.webp'],uniforms:uni,dpr:1.5}).then(x=>{nogl=!x;set(T)});else nogl=true},{rootMargin:'120% 0px'}).observe(cv)}}

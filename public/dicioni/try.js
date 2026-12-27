/* The shop's name as a lit sign on a photo of a shopfront. Units of the drawing: 3.7 per centimetre, middle of the fascia at 1108, 218. */
{
const $=K.$,esc=K.esc,C=3.7,X=1108,Y=218,svg=$('#sv'),box=$('#shop'),f=$('#tf'),st={text:'',type:'letters',h:32};
let touched=false,cap=.714,ka=.76,est=null;
const sample=()=>K.t('ყვავილები','Flowers');
const cv=document.createElement('canvas').getContext('2d'),FF='"Noto Sans Georgian"';
const measure=()=>{cv.font=`700 200px ${FF}`;const a=cv.measureText('Ა').actualBoundingBoxAscent/200,b=cv.measureText('H').actualBoundingBoxAscent/200;if(a>.4&&a<1)ka=a;if(b>.4&&b<1)cap=b};
const LIM={letters:40,box:26};
const draw=()=>{
 const word=(st.text.trim()||sample()).replace(/\s+/g,' ').toUpperCase(),geo=/[^\x00-\x7f]/.test(word),r=geo?ka:cap;
 svg.innerHTML='<text id="ms" class="sg" font-size="100"></text>';const ms=$('#ms');ms.textContent=word;const per=ms.getComputedTextLength()/100/r; /* width of the word for letter height 1 */
 const max=(st.type==='box'?362:370);let h=st.h;const W=h=>st.type==='box'?h*per+h*1.3:h*per;
 if(W(h)>max)h=Math.max(8,Math.floor(st.type==='box'?max/(per+1.3):max/per));
 const w=W(h),n=[...word.replace(/\s/g,'')].length,fs=h*C/r,by=Y+h*C/2,H=st.type==='box'?Math.min(50,h*1.9):h;
 const tx=(fill,dx=0,dy=0,ex='')=>`<text class="sg" x="${X+dx}" y="${by+dy}" font-size="${fs}" text-anchor="middle" fill="${fill}" ${ex}>${esc(word)}</text>`;
 let day='',eve='';
 if(st.type==='letters'){const d=Math.max(4,h*.32);let side='';for(let i=Math.round(d);i>0;i-=2)side+=tx('#aeb6c6',i*.8,i);
  day=tx('#07102a',d*1.7,d*2.1,'filter="url(#b1)" opacity=".65"')+side+tx('#fff');
  eve=tx('#ffe2a6',0,0,'filter="url(#b3)" opacity=".95"')+tx('#fff1cf',0,0,'filter="url(#b2)"')+tx('#fffdf6')}
 else{const x=X-w*C/2,y=Y-H*C/2,R=(c,dx,dy,ex='')=>`<rect x="${x+dx}" y="${y+dy}" width="${w*C}" height="${H*C}" fill="${c}" ${ex}/>`;
  day=R('#07102a',12,16,'filter="url(#b1)" opacity=".6"')+R('#9aa4b8',7,8)+R('#fbfbf8',0,0,'stroke="#c9cfda" stroke-width="4"')+tx('#c51d1f');
  eve=R('#ffe3ad',0,0,'filter="url(#b3)" opacity=".9"')+R('#fff6df',0,0,'stroke="#fff" stroke-width="3"')+tx('#cf1f1e')}
 const wx=w*C/2,l=(a,b)=>`<path d="M${X-a} 80H${X+a}M${X-a} 68V92M${X+a} 68V92" class="dl"/>`;
 svg.innerHTML=`<defs><filter id="b1" x="-20%" y="-60%" width="140%" height="240%"><feGaussianBlur stdDeviation="9"/></filter><filter id="b2" x="-20%" y="-60%" width="140%" height="240%"><feGaussianBlur stdDeviation="8"/></filter><filter id="b3" x="-30%" y="-140%" width="160%" height="380%"><feGaussianBlur stdDeviation="34"/></filter></defs><g class="gd">${day}</g><g class="ge">${eve}</g>${l(wx)}<text class="dm" x="${X}" y="58" text-anchor="middle">${S.m(w/100)}</text>`;
 const wm=w/100,Hm=H/100,q=st.type==='letters'?S.letters(n,h,'face',wm):S.boxp(wm,Hm,true);
 $('#th').textContent=h+K.t(' სმ',' cm');$('#tp').textContent=S.range(q.lo,q.hi);
 $('#td').textContent=(st.type==='letters'?K.t(`${n} ასო, სიგანე ${S.m(wm)}. `,`${n} letters, ${S.m(wm)} wide. `):`${S.dec(wm,2)} × ${S.m(Hm)}. `)+S.days(q.days);
 $('#tw').textContent=h<st.h?K.t(`სახელი გრძელია, ამიტომ ამ ფასადზე ${h} სმ-იანი ასოები ეტევა.`,`The name is long, so ${h} cm letters fit on this shopfront.`):K.t(`კარგად იკითხება დაახლოებით ${Math.round(h*1.2)} მეტრამდე.`,`Easy to read from up to about ${Math.round(h*1.2)} metres.`);
 const s=$('#tr');s.style.setProperty('--v',(s.value-s.min)/(s.max-s.min));
 est={t:st.type,l:st.type==='box'?'inside':'face',w:(st.text.trim()||sample()).slice(0,40),s:st.type==='letters'?`n_${n}_${h}`:`x_${wm.toFixed(2)}_${Hm.toFixed(2)}`,p:q.lo+'-'+q.hi,d:q.days.join('-')}};
const light=v=>box.classList.toggle('ev',v);
f.addEventListener('submit',e=>e.preventDefault());
f.addEventListener('input',e=>{const t=e.target;if(t.id==='tn'){touched=true;st.text=t.value}
 if(t.id==='tr')st.h=+t.value;
 if(t.name==='tt'){st.type=t.value;const s=$('#tr');s.max=LIM[st.type];st.h=st.type==='box'?22:32;s.value=st.h}
 draw()});
f.addEventListener('click',e=>{if(e.target.closest('[data-go]'))S.use(est)});
/* by day first, then the lights go on once when the visitor gets here */
let user=false;const pick=v=>{$(`input[name=dn][value=${v}]`).checked=true;light(v==='e')};
box.addEventListener('change',e=>{if(e.target.name==='dn'){user=true;light(e.target.value==='e')}});
if(!K.reduced){pick('d');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!user)pick('e')},1100)}},{threshold:.55}).observe(box)}
K.onLang(()=>{if(!touched){st.text=sample();$('#tn').value=st.text}draw()});
document.fonts?.load(`700 100px ${FF}`,'Აა').then(()=>document.fonts.ready).then(()=>{measure();draw()}).catch(()=>{});
}

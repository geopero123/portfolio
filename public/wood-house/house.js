/* Your house: the picture, the measures on it and the plan follow the choice */
{const $=K.$,$$=K.$$,T=K.t,st=H.st,box=$('.stage'),dm=$('.dm',box),W0=1600,H0=672,AY=.73;
let view=null,lv=0,busy=0,cur=$('.bg',box);const cache=new Map();
const url=o=>`img/c/${o.f}-${o.a}-${o.t}-${o.d}.webp`;
const load=u=>{if(!cache.has(u)){const i=new Image();i.src=u;cache.set(u,(i.decode?i.decode():new Promise(r=>i.onload=r)).then(()=>i,()=>null))}return cache.get(u)};
const show=async o=>{const u=url(o),me=++busy;if(cur.getAttribute('src')===u)return;const im=await load(u);if(me!==busy||!im)return;
  const n=im.cloneNode();n.alt='';n.className='n';n.width=W0;n.height=H0;cur.after(n);void n.offsetWidth;n.classList.add('on');const old=cur;cur=n;n.alt=old.alt;setTimeout(()=>{old.remove()},K.reduced?0:360)};
/* measures: points come from the camera of the render */
const place=o=>{const p=window.WHP&&WHP[o.f+'-'+o.a],g=p&&(p['g'+o.t]||p.g1||p.g0);if(!g)return;const w=box.clientWidth,h=box.clientHeight,s=Math.max(w/W0,h/H0),ox=parseFloat(getComputedStyle(box).getPropertyValue('--ox')||'50')/100,X=(w-W0*s)*ox,Y=(h-H0*s)*AY,P=q=>[q[0]*W0*s+X,(1-q[1])*H0*s+Y];
  const[fl,,rl,rr]=g.map(P),up=w<700?16:24,a=[rl[0],rl[1]-up],b=[rr[0],rr[1]-up],hx=Math.max(14,Math.min(fl[0],rl[0])-(w<700?22:44)),y0=fl[1]+4,y1=rl[1];
  dm.setAttribute('viewBox',`0 0 ${w} ${h}`);dm.setAttribute('preserveAspectRatio','none');
  dm.innerHTML=`<path d="M${a}L${b}M${a[0]} ${a[1]-7}v14M${b[0]} ${b[1]-7}v14M${hx} ${y0}V${y1}M${hx-7} ${y0}h14M${hx-7} ${y1}h14"/>`;
  const put=(k,x,y,t)=>{const e=$(`[data-g=${k}]`,box);e.textContent=t;const m=e.offsetWidth/2+6;e.style.transform=`translate(${Math.max(m,Math.min(w-m,x)).toFixed(1)}px,${Math.max(18,y).toFixed(1)}px)`};
  put('l',(a[0]+b[0])/2,(a[1]+b[1])/2,H.num(p.L)+T(' მ',' m'));put('h',hx,(y0+y1)/2,H.num(p.H-.28)+T(' მ',' m'));
  if(p.m){const q=P(p.m[1]);put('m',q[0]+(w<700?0:6),q[1]-18,T('176 სმ','176 cm'))}};
const plan=()=>{const o=view||st,k=o.f+'-'+o.a;if(+o.f===1)lv=0;const c=$('.lv');c.hidden=+o.f===1;$$('button',c).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lv===lv));H.plan($('.pp'),k,lv,+o.t);$('[data-say=plan]').textContent=H.roomsay(k)};
$$('.lv button').forEach(b=>b.addEventListener('click',()=>{lv=+b.dataset.lv;plan()}));
const near=()=>{const l=H.list(),i=l.indexOf(st.a);[{a:l[i+1]},{a:l[i-1]},{d:st.d==='r'?'s':'r'},{t:1-st.t}].forEach(x=>{const o={...st,...x};if(o.a)load(url(o))})};
let seen=false,demo=false;
const draw=()=>{const o=view||st;show(o);place(o);plan();$('[data-say=inc]').textContent=st.d==='r'?T('კარკასს ემატება ფასადი, კედლები, იატაკი, ელექტროობა, წყალი, გათბობა და აბაზანა. ავეჯი ცალკეა.','On top of the shell: facade, walls, floors, electricity, water, heating and bathroom. Furniture is separate.'):T('საძირკველი, ხის კარკასი, დათბუნება, სახურავი, ფანჯრები და კარი. ფასადსა და შიდა სამუშაოს თქვენ ასრულებთ.','Foundation, timber frame, insulation, roof, windows and door. You do the facade and the inside.');if(seen&&!demo)near()};
H.on(draw);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{place(view||st);plan()},120)});
/* once, when the section comes into view, the house grows to the chosen size */
new IntersectionObserver((e,ob)=>{if(!e[0].isIntersecting)return;ob.disconnect();seen=true;const l=H.list(),i=l.indexOf(st.a);if(K.reduced||i<2||navigator.connection&&navigator.connection.saveData){near();return}
  const seq=l.slice(0,i+1).slice(-5).map(a=>({...st,a}));demo=true;let stop=false;const end=()=>{if(!demo)return;demo=false;stop=true;view=null;draw()};['pointerdown','keydown','input','change'].forEach(n=>$('#house').addEventListener(n,end,{capture:true,once:true}));
  Promise.all(seq.map(o=>load(url(o)))).then(async()=>{for(const o of seq){if(stop)return;view=o;show(o);place(o);plan();await new Promise(r=>setTimeout(r,430))}end()})},{threshold:.45}).observe(box);
}

/* K: small helpers shared by the demo sites. Plain script, no dependencies. */
(function(){
const K=window.K={}; const root=document.documentElement;
K.reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
K.clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
K.lerp=(a,b,t)=>a+(b-a)*t;
K.map=(v,a,b,c,d)=>c+(d-c)*K.clamp((v-a)/(b-a));
K.$=(s,r=document)=>r.querySelector(s);
K.$$=(s,r=document)=>[...r.querySelectorAll(s)];
K.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Language. Page is written in its default language; put the other one in data-alt
   (or data-alt-placeholder / data-alt-label). K.t('ka text','en text') for script strings. */
const def=root.lang||'en', other=def==='ka'?'en':'ka'; const subs=[];
/* <html data-first>: always opens in its own language; a switch is remembered in this tab only */
const mem=()=>root.hasAttribute('data-first')?sessionStorage:localStorage;
K.lang=def; K.t=(ka,en)=>K.lang==='ka'?ka:en; K.onLang=f=>{subs.push(f);f(K.lang)};
K.setLang=l=>{K.lang=l;root.lang=l;
  K.$$('[data-alt]').forEach(e=>{if(e._d===undefined)e._d=e.innerHTML;e.innerHTML=l===def?e._d:e.dataset.alt});
  K.$$('[data-alt-placeholder]').forEach(e=>{if(e._p===undefined)e._p=e.placeholder;e.placeholder=l===def?e._p:e.dataset.altPlaceholder});
  K.$$('[data-alt-label]').forEach(e=>{if(e._l===undefined)e._l=e.getAttribute('aria-label')||'';e.setAttribute('aria-label',l===def?e._l:e.dataset.altLabel)});
  K.$$('.k-lang').forEach(b=>{b.textContent=l==='ka'?'EN':'ქარ';b.setAttribute('aria-label',l==='ka'?'Switch to English':'გადართეთ ქართულზე')});
  subs.forEach(f=>f(l)); try{mem().setItem('k-lang',l)}catch(e){}};
K.initLang=()=>{K.$$('.k-lang').forEach(b=>b.addEventListener('click',()=>K.setLang(K.lang==='ka'?'en':'ka')));
  let s=null;try{s=mem().getItem('k-lang')}catch(e){} K.setLang(s===other&&K.$('.k-lang')?other:def)};

/* Opening hours: K.hours({mon:['10:00','19:00'],sun:null},'Asia/Tbilisi') -> {open,today,label(),week()} */
const D=['sun','mon','tue','wed','thu','fri','sat'], mins=s=>{const[a,b]=s.split(':').map(Number);return a*60+b};
const DN={ka:['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
K.hours=(h,tz)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=D.indexOf(p.weekday.toLowerCase().slice(0,3)), m=(+p.hour%24)*60+ +p.minute;
  const span=i=>{const v=h[D[(i+7)%7]];if(!v)return null;let a=mins(v[0]),b=mins(v[1]);if(b<=a)b+=1440;return[a,b,v]};
  const y=span(d-1),t=span(d); let open=false,end='';
  if(t&&m>=t[0]&&m<t[1]){open=true;end=t[2][1]} else if(y&&m+1440<y[1]){open=true;end=y[2][1]}
  let next=null; if(!open)for(let i=0;i<8;i++){const s=span(d+i);if(s&&(i>0||m<s[0])){next=[i,(d+i)%7,s[2][0]];break}}
  return{open,day:d,minutes:m,label:()=>{const all=t&&t[1]-t[0]>=1439;
    if(open)return all?K.t('ღიაა 24 საათი','Open 24 hours'):K.t('ახლა ღიაა, იკეტება '+end+'-ზე','Open now, closes '+end);
    if(!next)return K.t('დაკეტილია','Closed');
    return next[0]===0?K.t('იხსნება დღეს '+next[2]+'-ზე','Opens today at '+next[2]):next[0]===1?K.t('იხსნება ხვალ '+next[2]+'-ზე','Opens tomorrow at '+next[2]):K.t('იხსნება: '+DN.ka[next[1]]+', '+next[2],'Opens '+DN.en[next[1]]+' at '+next[2])},
    week:()=>[1,2,3,4,5,6,0].map(i=>({today:i===d,name:DN[K.lang==='ka'?'ka':'en'][i],time:h[D[i]]?h[D[i]].join('–'):K.t('დაკეტილია','Closed')}))}};
K.bindHours=(h,tz)=>K.onLang(()=>{const o=K.hours(h,tz);K.$$('[data-open]').forEach(e=>{e.textContent=o.label();e.dataset.state=o.open?'open':'closed'});
  K.$$('[data-week]').forEach(e=>e.innerHTML=o.week().map(r=>`<div${r.today?' data-today':''}><dt>${r.name}</dt><dd>${r.time}</dd></div>`).join(''))});

/* Scroll. K.track(el,cb): cb(p) with p 0..1 from the element entering the bottom of the screen to leaving the top.
   K.pin(el,cb): for a tall section with a sticky child, p 0..1 while the child is stuck. */
const tr=[];let tick=false;
const run=()=>{tick=false;const vh=innerHeight;for(const o of tr){const r=o.el.getBoundingClientRect();if(!o.pin&&(r.bottom<-vh||r.top>vh*2))continue;
  const p=o.pin?K.clamp(-r.top/Math.max(1,r.height-vh)):K.clamp((vh-r.top)/(vh+r.height));if(p!==o.p){o.p=p;o.cb(p,o.el)}}};
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(run)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{tr.forEach(o=>o.p=-1);ask()});addEventListener('load',ask);
K.track=(el,cb)=>{tr.push({el,cb,p:-1});ask()}; K.pin=(el,cb)=>{tr.push({el,cb,p:-1,pin:true});ask()};
/* K.loop(el,fn): requestAnimationFrame loop that only runs while el is on screen. fn(seconds,dt) */
K.loop=(el,fn)=>{let on=false,last=0,t=0;const f=n=>{if(!on)return;const dt=Math.min(.05,(n-last)/1000);last=n;t+=dt;fn(t,dt);requestAnimationFrame(f)};
  if(K.reduced){fn(0,0);return}
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(f)}else if(!v)on=false}).observe(el)};
/* K.words(el): wraps words in <span class=w>, returns them */
K.words=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w">${K.esc(w)}</span>`).join(' ');return K.$$('.w',el)};
/* K.drag(el,{start,move,end}): pointer drag with dx,dy and velocity */
K.drag=(el,h)=>{let a=null;el.addEventListener('pointerdown',e=>{if(e.button)return;a={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:e.timeStamp,vx:0,vy:0};el.setPointerCapture(e.pointerId);h.start&&h.start(e)});
  el.addEventListener('pointermove',e=>{if(!a)return;const dt=Math.max(1,e.timeStamp-a.t);a.vx=(e.clientX-a.lx)/dt;a.vy=(e.clientY-a.ly)/dt;a.lx=e.clientX;a.ly=e.clientY;a.t=e.timeStamp;h.move&&h.move({dx:e.clientX-a.x,dy:e.clientY-a.y,vx:a.vx,vy:a.vy,e})});
  const up=e=>{if(!a)return;const b=a;a=null;h.end&&h.end({dx:e.clientX-b.x,dy:e.clientY-b.y,vx:b.vx,vy:b.vy,e})};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)};
/* K.spring(from,cb,{k,c}): critically tunable spring. s.to(v) */
K.spring=(v,cb,{k=170,c=22}={})=>{let x=v,to=v,vel=0,on=false,l=0;const f=n=>{const dt=Math.min(.032,(n-l)/1000||.016);l=n;vel+=(-k*(x-to)-c*vel)*dt;x+=vel*dt;if(Math.abs(vel)<.001&&Math.abs(x-to)<.001){x=to;vel=0;on=false;cb(x);return}cb(x);requestAnimationFrame(f)};
  return{to(t){to=t;if(K.reduced){x=t;cb(x);return}if(!on){on=true;l=performance.now();requestAnimationFrame(f)}},set(t){x=to=t;vel=0;cb(x)},get value(){return x}}};

/* K.shader(canvas,frag,{images:['img/a.webp'],uniforms:()=>({name:number|[x,y]|[x,y,z]})}): WebGL full-canvas fragment shader.
   Built-ins: u_t seconds, u_res pixels, u_m pointer 0..1 (y up), u_img0.., u_asp0.. (image aspect), v_uv 0..1. Adds class "gl" when it is drawing,
   so keep an <img> behind the canvas as the fallback. images may also be canvas elements; the result has setImage(i,canvas). Helper cover(uv,asp) gives object-fit:cover coordinates. */
K.shader=async(cv,frag,{images=[],uniforms=()=>({}),dpr=1.5}={})=>{try{
  const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});if(!gl)return null;
  const bm=await Promise.all(images.map(async s=>{if(typeof s!=='string')return s;const b=await(await fetch(s)).blob();return createImageBitmap(b,{imageOrientation:'flipY'})}));
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v_uv;void main(){v_uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(P,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v_uv;uniform float u_t;uniform vec2 u_res;uniform vec2 u_m;'+images.map((_,i)=>`uniform sampler2D u_img${i};uniform float u_asp${i};`).join('')+
   'vec2 cover(vec2 uv,float a){float r=u_res.x/u_res.y;vec2 s=r>a?vec2(1.,a/r):vec2(r/a,1.);return (uv-.5)*s+.5;}\n'+frag));
  gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U={},u=n=>U[n]??(U[n]=gl.getUniformLocation(P,n));
  const T=[];bm.forEach((b,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]=gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!!b.getContext);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);
    for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.uniform1i(u('u_img'+i),i);gl.uniform1f(u('u_asp'+i),b.width/b.height)});
  const m={x:.5,y:.5,tx:.5,ty:.5};(cv.closest('section,header,div')||cv).addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.tx=(e.clientX-r.left)/r.width;m.ty=1-(e.clientY-r.top)/r.height},{passive:true});
  const size=()=>{const q=Math.min(devicePixelRatio||1,dpr),w=Math.round(cv.clientWidth*q),h=Math.round(cv.clientHeight*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
  const draw=t=>{size();m.x+=(m.tx-m.x)*.08;m.y+=(m.ty-m.y)*.08;gl.uniform1f(u('u_t'),t);gl.uniform2f(u('u_res'),cv.width,cv.height);gl.uniform2f(u('u_m'),m.x,m.y);
    const x=uniforms();for(const n in x){const v=x[n];typeof v==='number'?gl.uniform1f(u(n),v):v.length===2?gl.uniform2f(u(n),...v):v.length===3?gl.uniform3f(u(n),...v):gl.uniform4f(u(n),...v)}gl.drawArrays(gl.TRIANGLES,0,3)};
  draw(0);cv.classList.add('gl');K.loop(cv,draw);if(K.reduced)addEventListener('resize',()=>draw(0));return{draw,setImage(i,c){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!!c.getContext);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)}}}catch(e){console.info('shader fallback:',e.message);return null}};

/* K.message({to,text}): shows the WhatsApp message a live site would open. Demo only, sends nothing. */
K.message=({to,text})=>{let d=K.$('.k-dlg');if(!d){d=document.createElement('dialog');d.className='k-dlg';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()})}
  d.innerHTML=`<div><header><span>${K.esc(to)}</span><button type="button" data-x aria-label="${K.t('დახურვა','Close')}">×</button></header><p class="bub">${K.esc(text)}</p><p class="note">${K.t('ეს დემოა: არაფერი იგზავნება. რეალურ საიტზე ეს შეტყობინება პირდაპირ WhatsApp-ში გაიხსნება.','This is a demo, so nothing is sent. On the live site this message opens in WhatsApp, ready to send.')}</p><div class="row"><button type="button" data-c>${K.t('ტექსტის კოპირება','Copy text')}</button><button type="button" data-x>${K.t('დახურვა','Close')}</button></div></div>`;
  K.$$('[data-x]',d).forEach(b=>b.onclick=()=>d.close());K.$('[data-c]',d).onclick=async e=>{try{await navigator.clipboard.writeText(text);e.target.textContent=K.t('დაკოპირდა','Copied')}catch(_){e.target.textContent=K.t('ვერ დაკოპირდა','Could not copy')}};d.showModal()};
})();

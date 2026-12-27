/* The picture that grows lesson by lesson. Five matched layers of one painting; the order map tells the shader
   which stroke is laid when, so the paint arrives stroke by stroke, exactly as it was painted. No library. */
{
const $=K.$,$$=K.$$,t=K.t;
/* [name ka,en, what ka,en, material ka,en, amount of the picture 0..5] */
const T=[
['კომპოზიცია','Composition','ტილოზე საგნების ადგილს ვპოულობთ: ღერძები, ელიფსები, მაგიდის ხაზი.','We find the place of each object on the canvas: axes, ellipses, the line of the table.','ფანქარი HB','HB pencil',.45],
['ზუსტი ხაზი','The exact line','პროპორციას თვალით და ფანქრით ვზომავთ, კონტურს ვაზუსტებთ.','We measure proportions by eye and pencil and correct the outline.','ფანქარი HB, საშლელი','HB pencil, eraser',1],
['შუქი და ჩრდილი','Light and shadow','ვადგენთ, საიდან ეცემა შუქი, და პირველ ჩრდილს ვდებთ.','We see where the light comes from and lay the first shadow.','ფანქარი 2B','2B pencil',1.5],
['ტონი','Tone','ნახევარტონებით საგანი მრგვალდება. ხატვის ნაწილი დასრულებულია.','Half-tones make the forms round. The drawing part is finished.','ფანქარი 4B','4B pencil',2],
['პირველი ფენა','The first layer','მთელ სურათს ერთი ყავისფერით, თხელად ვფარავთ.','We cover the whole picture thinly with a single brown.','ზეთი, უმბრა, განიერი ფუნჯი','Oil, umber, a wide brush',2.55],
['ფორმა ერთ ფერში','Form in one colour','შუქს ქსოვილით ვწმენდთ, ჩრდილს ვამუქებთ. სურათი უკვე იკითხება.','We wipe out the lights and deepen the shadows. The picture already reads.','ზეთი, უმბრა, ქსოვილი','Oil, umber, a rag',3],
['დიდი ფერები','Large colours','კედელს და მაგიდას მსხვილი მონასმებით ვწერთ.','We paint the wall and the table in broad strokes.','ზეთი, ბრტყელი ფუნჯი','Oil, a flat brush',3.36],
['ბროწეულის წითელი','Pomegranate red','ერთ წითელს ოთხნაირად ვურევთ: შუქში, ჩრდილში, კიდეზე, ანარეკლში.','We mix one red in four ways: in light, in shadow, on the edge, in the reflection.','ზეთი, 5 ფერი','Oil, 5 colours',3.7],
['ფერი ჩრდილში','Colour in shadow','მწვანეს და ცივ ჩრდილებს ვამატებთ, ტილო მთლიანად დაფარულია.','We add the greens and the cool shadows; the canvas is fully covered.','ზეთი, 5 ფერი','Oil, 5 colours',4],
['მარცვლები','The seeds','მარცვლებს სათითაოდ კი არა, ჯგუფებად ვწერთ.','We paint the seeds in groups, not one by one.','ზეთი, საშუალო ფუნჯი','Oil, a medium brush',4.4],
['კიდეები და ფოთლები','Edges and leaves','ვწყვეტთ, სად იყოს კიდე მკვეთრი და სად რბილი.','We decide where an edge is sharp and where it is soft.','ზეთი, წვრილი ფუნჯი','Oil, a fine brush',4.72],
['ბოლო შუქი','The last light','სქელი ღია მონასმები და ხელმოწერა. სურათი სახლში მიგაქვთ.','Thick light strokes and your signature. You take the picture home.','ზეთი, თეთრი','Oil, white',5]];
const box=$('.cv'),r=$('#les'),cv=$('canvas',box),im=$('img',box),bt=$$('.tabs button'),ends=[2,4,6,9,12];
let w='1',gl=null,cur=.3,goal=.3,raf=0,user=false;
const FR='precision mediump float;varying vec2 v;uniform sampler2D A,B,O;uniform float k,row,p;void main(){vec2 q=vec2(v.x,v.y);vec3 a=texture2D(A,q).rgb,b=texture2D(B,q).rgb;float o=texture2D(O,vec2(q.x,(row+clamp(q.y,.003,.997))/5.)).r;float e=k*1.04;float m=smoothstep(o-.004,o+.012,e);if(o<.012)m=smoothstep(0.,.3,k);float wet=m*(1.-smoothstep(.0,.05,e-o))*p;vec3 c=mix(a,b,m);gl_FragColor=vec4(c*(1.+wet*.10),1.);}';
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
const start=async()=>{if(gl)return;try{
 const g=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!g)return;
 const ims=await Promise.all([0,1,2,3,4,5].map(i=>load(`img/p${i}.webp`)).concat(load('img/order.webp')));
 const sh=(ty,s)=>{const o=g.createShader(ty);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},P=g.createProgram();
 g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FR));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error('link');g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const tx=ims.map(i=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);return x});
 const u=n=>g.getUniformLocation(P,n),U={k:u('k'),row:u('row'),p:u('p')};['A','B','O'].forEach((n,i)=>g.uniform1i(u(n),i));
 gl=(x,mv)=>{const q=Math.min(devicePixelRatio||1,1.5),s=Math.min(1080,Math.round(cv.clientWidth*q));if(cv.width!==s){cv.width=cv.height=s;g.viewport(0,0,s,s)}
  const i=Math.min(4,Math.floor(x)),n=[tx[i],tx[i+1],tx[6]];n.forEach((z,j)=>{g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,z)});g.uniform1f(U.k,x-i);g.uniform1f(U.row,i);g.uniform1f(U.p,mv);g.drawArrays(g.TRIANGLES,0,3)};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.classList.remove('gl');gl=null;still()});
 show(0);cv.classList.add('gl')}catch(e){console.info('picture without WebGL:',e.message);still()}};
/* still version: the nearest finished layer */
const still=()=>{const n=Math.max(1,Math.round(goal));const s=`img/p${n}.webp`;if(im.getAttribute('src')!==s)im.src=s};
const show=mv=>gl?gl(cur,mv):0;
const go=()=>{if(!gl){still();return}if(K.reduced){cur=goal;show(0);return}cancelAnimationFrame(raf);let l=performance.now();
 const f=n=>{const dt=Math.min(.2,(n-l)/1000);l=n;const d=goal-cur;if(Math.abs(d)<.0015){cur=goal;show(0);return}cur+=Math.sign(d)*Math.min(Math.abs(d),Math.max(.16,Math.abs(d)*1.7)*dt);show(1);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
const text=()=>{const n=+r.value,x=T[n-1];$('[data-no]').textContent=t(`გაკვეთილი ${n} / 12`,`Lesson ${n} of 12`);$('[data-nm]').textContent=t(x[0],x[1]);$('[data-wh]').textContent=t(x[2],x[3]);$('[data-ma]').textContent=t(x[4],x[5]);
 r.style.setProperty('--p',((n-1)/11*100).toFixed(1)+'%');r.setAttribute('aria-valuetext',t(`გაკვეთილი ${n}: ${x[0]}`,`Lesson ${n}: ${x[1]}`));bt.forEach((b,i)=>b.setAttribute('aria-pressed',n<=ends[i]&&n>(ends[i-1]||0)));
 cv.setAttribute('aria-label',t(`სანიმუშო ნატურმორტი ბროწეულებით, ${x[0]}`,`Sample still life with pomegranates, ${x[1]}`))};
const lesson=n=>{r.value=n;goal=T[n-1][6];text();go()};
const sum=()=>{const m=M.price('oil',w),mon=w==='1'?3:1.5;$('[data-m]').textContent=m+' ₾';
 $('[data-tot]').textContent=w==='1'?t(`12 გაკვეთილი 3 თვეში, სულ ${m*mon} ₾`,`12 lessons in 3 months, ${m*mon} ₾ in total`):t(`12 გაკვეთილი თვენახევარში, სულ ${m*mon} ₾`,`12 lessons in 6 weeks, ${m*mon} ₾ in total`)};
r.addEventListener('input',()=>{user=true;lesson(+r.value)});
bt.forEach((b,i)=>b.addEventListener('click',()=>{user=true;lesson(ends[i])}));
$$('[name=pw]').forEach(x=>x.addEventListener('change',()=>{w=x.value;sum()}));
$('[data-pic]').addEventListener('click',()=>M.set({c:'oil',w,a:M.c.oil.ages.includes(M.st.a)?M.st.a:'a4'}));
K.onLang(()=>{text();sum()});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();start().then(()=>{if(!user&&K.reduced)lesson(12);else if(user||goal>cur)go()})}},{rootMargin:'120% 0px'}).observe(box);
/* once by itself, slowly, when the picture is really on screen; any touch takes over */
if(!K.reduced)new IntersectionObserver((e,o)=>{if(!e.some(x=>x.isIntersecting))return;o.disconnect();if(user)return;let n=2;lesson(n);const id=setInterval(()=>{if(user||n>=12){clearInterval(id);return}if(gl||n>2)lesson(++n)},900)},{threshold:.35}).observe(box);
addEventListener('resize',()=>show(0));
}

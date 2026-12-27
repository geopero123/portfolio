/* The room: every light (sky, sun by the hour, lamp, street lamp) was rendered on its own for every curtain. Light adds up, so the page adds the layers in linear light
   with the strength they have at the chosen hour (room-data.js) and then applies one tone curve. Without WebGL there are finished pictures. */
{
const $=K.$,{q,set,name}=TC,A=ROOM,box=$('.rp'),cv=$('#rc'),old=$('#ro'),im=$('#ri'),rh=$('#rh'),bl=$('#rl'),bx=$('#rx');
let hour=9,shown=9,lamp=null,open=false,touched=false,G=null;
const cloth=()=>open?'open':A.scale[q.k]?q.k:'day';
const lampAt=h=>lamp===null?h>=21&&h<23.01:lamp;
/* table row between two half hours: sky rgb, sun rgb, exposure without and with lamp, street */
const row=h=>{const x=K.clamp((h-5)*2,0,A.day.length-1),i=Math.min(A.day.length-2,Math.floor(x)),t=x-i;return A.day[i].map((v,k)=>v+(A.day[i+1][k]-v)*t)};
const weights=h=>{const r=row(h),W={sky:r.slice(0,3)},s=r.slice(3,6);
  if(h<6)W.s6=s.map(v=>v*Math.max(0,1-(6-h)*2));else if(h<12){const a=Math.floor(h),t=h-a;W['s'+a]=s.map(v=>v*(1-t));if(t>.001)W['s'+(a+1)]=s.map(v=>v*t)}else if(h<13)W.s12=s.map(v=>v*(13-h));
  const on=lampAt(h);if(on)W.lamp=[1,1,1];if(r[8]>.003)W.street=[r[8],r[8],r[8]];return{W,ex:on?r[7]:r[6]}};
/* WebGL: up to five layers in one pass */
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D a0,a1,a2,a3,a4;uniform vec3 w[5];uniform vec4 c;uniform float ex;
vec3 L(sampler2D s,vec3 k,vec2 u){return k.x+k.y+k.z>0.?pow(texture2D(s,u).rgb,vec3(2.2))*k:vec3(0.);}
vec3 f(vec3 x){return (x*(.22*x+.03)+.002)/(x*(.22*x+.3)+.06)-.0333;}
void main(){vec2 u=c.xy+vec2(v.x,1.-v.y)*c.zw;vec3 s=L(a0,w[0],u)+L(a1,w[1],u)+L(a2,w[2],u)+L(a3,w[3],u)+L(a4,w[4],u);
s=clamp(f(s*ex*2.)/f(vec3(9.)),0.,1.);s=mix(12.92*s,1.055*pow(max(s,1e-6),vec3(1./2.4))-.055,step(.0031308,s));
s+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(s,1.);}`;
const start=()=>{const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error('link');gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(P,n),u={w:U('w'),c:U('c'),ex:U('ex')};for(let i=0;i<5;i++)gl.uniform1i(U('a'+i),i);return{gl,u,T:{}}};
const texture=i=>{const{gl}=G,t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const wait={},need=(c,k)=>{const n=c+'-'+k;return wait[n]||(wait[n]=(async()=>{const i=new Image();i.src=`img/room/${n}.webp`;await i.decode();G.T[n]=texture(i)})().catch(()=>{delete wait[n]}))};
const ready=(c,h)=>Object.keys(weights(h).W).every(k=>G.T[c+'-'+k]);
let drawn='day';
const draw=()=>{if(!G||!ready(drawn,shown))return false;const{gl,u}=G,{W,ex}=weights(shown),d=Math.min(devicePixelRatio||1,1.5),w=Math.round(box.clientWidth*d),h=Math.round(box.clientHeight*d);if(!w)return false;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  /* same cut as object-fit:cover, on narrow screens moved to window and bed */
  const a=A.w/A.h,b=w/h,px=innerWidth<=820?.24:.5,py=.74,sx=b<a?b/a:1,sy=b<a?1:a/b;gl.uniform4f(u.c,(1-sx)*px,(1-sy)*py,sx,sy);gl.uniform1f(u.ex,ex);
  const f=new Float32Array(15);Object.keys(W).forEach((k,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,G.T[drawn+'-'+k]);const m=A.scale[drawn][k];W[k].forEach((v,j)=>f[i*3+j]=v*m)});gl.uniform3fv(u.w,f);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('gl');return true};
/* the clock runs smoothly to the chosen hour */
let raf=0;const run=()=>{raf=0;const d=hour-shown;if(Math.abs(d)<.01)shown=hour;else shown+=Math.sign(d)*Math.min(Math.abs(d),Math.max(.03,Math.abs(d)*.14));draw();if(shown!==hour)raf=requestAnimationFrame(run)};
const go=()=>{if(K.reduced){shown=hour;draw();return}if(!raf)raf=requestAnimationFrame(run)};
/* another curtain or lamp: the old picture lies on top and fades out */
const swap=async()=>{const c=cloth();if(!G){still();return}
  await Promise.all(Object.keys(weights(hour).W).map(k=>need(c,k)));if(c!==cloth())return;
  if(cv.classList.contains('gl')&&!K.reduced){old.width=cv.width;old.height=cv.height;old.getContext('2d').drawImage(cv,0,0);old.classList.add('gl');old.getAnimations().forEach(a=>a.cancel());old.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease',fill:'forwards'}).onfinish=()=>old.classList.remove('gl')}
  drawn=c;shown=hour;draw();rest(c)};
const rest=c=>A.layers.forEach((k,i)=>setTimeout(()=>c===cloth()&&need(c,k).then(()=>draw()),120+i*60));
const still=()=>{const t=hour<12?9:hour<20.5?15:22;im.src=`img/r-${cloth()}-${t}.webp`};
const SAY={
 sheer:{m:['ოთახი ნათელია და მზე საწოლამდე აღწევს. დილით ადრე გაგაღვიძებთ.','The room is bright and the sun reaches the bed. It will wake you early.'],d:['ნათელია, მაგრამ არ გჭრით თვალს. ქუჩიდან თითქმის არ ჩანს.','Bright without glare, and hardly visible from the street.'],e:['როცა შუქი ანთია, ოთახი ქუჩიდან ჩანს. საღამოსთვის მეორე ფარდაც დაგჭირდებათ.','With the light on, people can see in. For the evening you will want a second curtain.'],n:['ქუჩის შუქი ოთახში შემოდის.','The street light comes into the room.']},
 day:{m:['სინათლე თბილი და რბილია. მისაღებისთვის კარგია, დიდხანს ძილისთვის ნაკლებად.','Warm, soft light. Good for a living room, less so for sleeping late.'],d:['ოთახი თბილ ფერს იღებს, მზე კი თვალს არ გჭრით.','The room takes on a warm colour and the sun does not glare.'],e:['ქუჩიდან მხოლოდ სილუეტი ჩანს.','From the street only outlines are visible.'],n:['ქუჩის შუქი ცოტათი მაინც ჩანს.','A little of the street light still shows.']},
 roller:{m:['მზე ქსოვილზე ჩერდება და ოთახში თანაბარი სინათლეა.','The sun stops at the cloth and the light in the room is even.'],d:['სამუშაო მაგიდასთან კარგია: ეკრანი არ ირეკლავს.','Good at a desk: no glare on the screen.'],e:['ქუჩიდან ოთახი არ ჩანს, მხოლოდ შუქი.','People outside see only the light, not the room.'],n:['ქუჩის შუქი სუსტად აღწევს და კიდეებიდანაც შემოდის.','The street light comes through faintly and at the edges.']},
 black:{m:['მზე უკვე მაღლაა, ოთახში კი ღამეა. სინათლე მხოლოდ კიდეებიდან შემოდის.','The sun is up, but the room stays night. Light comes in only at the edges.'],d:['შუადღისითაც ბნელა. კარგია ბავშვის ძილისთვის და კინოსთვის.','Dark even at midday. Good for a child’s nap or a film.'],e:['ქუჩიდან არაფერი ჩანს, შუქიც კი არ გადის.','Nothing shows outside, not even the light.'],n:['ბნელა. ქუჩის შუქი თითქმის არ შემოდის.','Almost none of the street light gets in.']},
 open:{m:['ასეთია ოთახი ფარდის გარეშე. ახლა ჩამოაფარეთ და შეადარეთ.','This is the room without a curtain. Now close it and compare.'],d:['ასეთია ოთახი ფარდის გარეშე. ახლა ჩამოაფარეთ და შეადარეთ.','This is the room without a curtain. Now close it and compare.'],e:['ფარდის გარეშე ოთახი ქუჩიდან მთლიანად ჩანს.','Without a curtain the whole room is visible from the street.'],n:['ქუჩის შუქი პირდაპირ საწოლს ეცემა.','The street light falls straight on the bed.']}};
const clock=h=>h===24?'0:00':h+':00';
const up=()=>{const c=cloth(),t=hour<11?'m':hour<20.5?'d':lampAt(hour)?'e':'n',day=hour>=6&&hour<=20,s=day?A.share[c][hour-6]:0;
  rh.value=hour;rh.style.setProperty('--f',(hour-5)/19);rh.parentElement.style.setProperty('--f',(hour-5)/19);$('#rt').textContent=clock(hour);rh.setAttribute('aria-valuetext',clock(hour));
  $('#rs1').textContent=c==='open'?K.t('ფარდა გადაწეულია','The curtain is open'):day?(s<1?K.t('სინათლის 1%-ზე ნაკლები რჩება','Less than 1% of the light stays'):K.t(`სინათლის ${s}% რჩება`,`${s}% of the light stays`)):t==='e'?K.t('საღამო, ნათურა ანთია','Evening, the lamp is on'):hour<6?K.t('გათენებამდე','Before sunrise'):K.t('ღამე, ნათურა ჩამქრალია','Night, the lamp is off');
  $('#rs2').textContent=K.t(...SAY[c][t]);
  const on=lampAt(hour);bl.setAttribute('aria-pressed',on);bl.textContent=on?K.t('ჩააქრეთ ნათურა','Lamp off'):K.t('აანთეთ ნათურა','Lamp on');
  bx.setAttribute('aria-pressed',open);bx.textContent=open?K.t('ჩამოაფარეთ ფარდა','Close the curtain'):K.t('გადასწიეთ ფარდა','Open the curtain')};
rh.addEventListener('input',()=>{touched=true;hour=+rh.value;lamp=null;up();if(!G)return still();Promise.all(Object.keys(weights(hour).W).map(k=>need(cloth(),k))).then(go);go()});
bl.addEventListener('click',()=>{touched=true;lamp=!lampAt(hour);up();swap()});
bx.addEventListener('click',()=>{touched=true;open=!open;up();swap()});
$('.rg [data-ks]').addEventListener('change',()=>{touched=true;open=false;up();swap()});
let lk='',near=false;TC.on(()=>{if(q.k===lk)return;lk=q.k;up();if(near)swap()});K.onLang(up);
new ResizeObserver(()=>draw()).observe(box);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();near=true;try{G=start()}catch(x){G=null}if(!G)return still();
  cv.addEventListener('webglcontextlost',x=>{x.preventDefault();G=null;cv.classList.remove('gl');still()});drawn=cloth();swap()},{rootMargin:'90% 0px'}).observe(box);
/* the first time the room is on screen the morning runs once by itself */
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(K.reduced||!G)return;let h=7;const step=()=>{if(touched||h>9)return;hour=h++;up();Promise.all(Object.keys(weights(hour).W).map(k=>need(cloth(),k))).then(()=>{go();setTimeout(step,750)})};step()},{threshold:.55}).observe(box);
}

/* HG.start(canvas,opts) draws the form and returns {set(choice),spin(to),dims()}. Needs dress-geo.js and dress-light.js. */
{
const lerp=(a,b,t)=>a+(b-a)*t,reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(l,r,b,t,n,f)=>new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]);
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,c)=>{const z=norm(e.map((v,i)=>v-c[i])),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
const SIL=['straight','aline','fishtail','full'],FAB=['silk','crepe','wool','linen'],NECK=['round','v','square','strapless'],LEN={knee:.60,midi:.82,floor:1.035},SLV={none:0,short:.17,three:.42,long:.585};
HG.LEN=LEN;
const STIFF=[[62,5],[80,6.5],[150,15],[120,11]];
HG.start=(cv,o={})=>{
  const gl=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.keep});if(!gl)return null;
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}};
  /* no graphics chip, or a very slow one: the dress changes in one step instead of moving */
  const dbg=gl.getExtension('WEBGL_debug_renderer_info'),weak=!o.force&&/swiftshader|llvmpipe|software|basic render/i.test(dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'');let still=reduced||!!o.still||weak,low=weak?.5:1;
  let D,G;try{D=prog(HG.vs.replace('${GEO}',HG.glsl),HG.fs);G=prog(HG.bgv,HG.bgf)}catch(e){console.info('dress:',e.message);return null}
  const small=innerWidth<800||(weak&&!o.still),grid=(nx,ny)=>{const v=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[k++]=i/nx;v[k++]=j/ny}k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.set([a,b,a+1,a+1,b,b+1],k);k+=6}
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);return{vao,n:ix.length}};
  const mD=grid(small?480:640,small?90:130),mF=grid(120,110),mS=grid(64,70),mL=grid(48,64),mQ=grid(1,1);
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,256,1,0,gl.RGBA,gl.FLOAT,HG.table());for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
  const SZ=small?1024:1536,sh=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,sh);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SZ,SZ,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sh,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const L=[-2.6,3.1,2.9],LV=mul(ortho(-1.25,1.25,-1.25,1.25,1.5,7.5),look(L,[0,.72,0]));
  /* targets t, current c (springs), all choices as weights so that every change is a movement */
  const wt=(l,k)=>l.map(x=>x===k?1:0),S={},ks={sil:[26,8.5],fab:[60,14],neck:[70,16],len:[34,8],slv:[40,10],arm:[60,15],col:[50,14],bg:[40,13],rot:[30,10]};
  const init=(k,v)=>{S[k]={c:[...v],v:v.map(()=>0),t:[...v]}};
  const goal=c=>({sil:wt(SIL,c.sil),fab:wt(FAB,c.fab),neck:wt(NECK,c.neck),len:[LEN[c.len]],slv:[c.neck==='strapless'?0:SLV[c.slv]],arm:[c.neck==='strapless'||c.slv==='none'?1:0],col:lin(c.col),bg:lin(c.bg)});
  let ch={sil:'aline',len:'floor',slv:'none',neck:'v',fab:'silk',col:'#5b5724',bg:'#eee9e0',...o.choice};{const g=goal(ch);for(const k in g)init(k,g[k]);init('rot',[o.rot??-.42])}
  const N=10,ang=Array(N).fill(S.rot.c[0]),av=Array(N).fill(0),ox=Array(N).fill(0),oz=Array(N).fill(0),vx=Array(N).fill(0),vz=Array(N).fill(0);let kick=0,spin=0,t=0,cam={};
  const step=dt=>{t+=dt;for(const k in S){const s=S[k],[K,C]=ks[k];for(let i=0;i<s.c.length;i++){s.v[i]+=(K*(s.t[i]-s.c[i])-C*s.v[i])*dt;s.c[i]+=s.v[i]*dt}}
    const f=S.fab.c,K=STIFF.reduce((a,x,i)=>a+x[0]*f[i],0),C=STIFF.reduce((a,x,i)=>a+x[1]*f[i],0);
    ang[0]=S.rot.c[0];ox[0]=oz[0]=0;const air=reduced?0:.0028+.004*Math.max(0,Math.sin(t*.37))**3,full=.35+S.sil.c[1]*.5+S.sil.c[3]*.8+S.sil.c[2]*.4;
    for(let i=1;i<N;i++){av[i]+=(K*6*(ang[i-1]-ang[i])-C*1.1*(av[i]-av[i-1]*.55))*dt;ang[i]+=av[i]*dt;
      const w=(i/N)**1.4*full,gx=ox[i-1]*1.05+air*w*Math.sin(t*1.15-i*.33)*2.2+kick*w*.02,gz=oz[i-1]*1.05+air*w*Math.cos(t*.83-i*.29);vx[i]+=(K*2.2*(gx-ox[i])-C*vx[i])*dt;vz[i]+=(K*2.2*(gz-oz[i])-C*vz[i])*dt;ox[i]+=vx[i]*dt;oz[i]+=vz[i]*dt}
    kick*=Math.exp(-dt*3);spin+=(Math.min(1,Math.abs(S.rot.v[0])*.16)-spin)*Math.min(1,dt*4)};
  const size=()=>{const q=Math.min(devicePixelRatio||1,small?2:1.75)*(o.still?1:low),w=Math.round(cv.clientWidth*q),h=Math.round(cv.clientHeight*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
  const camera=()=>{const w=cv.width,h=cv.height,a=w/h,p=o.place?o.place(cv.clientWidth,cv.clientHeight):{x:.5,top:.06,foot:.94};
    /* the form (0 .. 1.58 m) fills the height between top and foot */
    const H=1.61/(p.foot-p.top),mid=1.58-H*(.5-p.top),dist=6.2,fov=2*Math.atan(H/2/dist),e=[0,1.02,dist];const V=look([0,1.02,dist],[0,1.02,0]),P=persp(fov,a,1.5,14);
    P[9]=(1.02-mid)/(H/2)*-1;cam={VP:mul(P,V),e,shift:p.x*2-1,x:p.x,p,H,w:cv.clientWidth,h:cv.clientHeight}};
  const uni=(d)=>{const u=D.u;gl.uniform1i(u.uBody,0);gl.uniform1i(u.uSh,1);gl.uniform4fv(u.uSil,S.sil.c);gl.uniform4fv(u.uFab,S.fab.c);gl.uniform1f(u.uLen,S.len.c[0]);gl.uniform1f(u.uSleeve,Math.max(.001,S.slv.c[0]));gl.uniform1f(u.uSpin,spin);
    const off=new Float32Array(20),r=S.rot.c[0],c=Math.cos(r),s=Math.sin(r);for(let i=0;i<N;i++){off[i*2]=c*ox[i]-s*oz[i];off[i*2+1]=s*ox[i]+c*oz[i]}gl.uniform2fv(u.uOff,off);gl.uniform1fv(u.uTw,new Float32Array(ang.map(a=>a-r)));
    gl.uniformMatrix4fv(u.uVP,false,cam.VP);gl.uniformMatrix4fv(u.uLVP,false,LV);gl.uniform1f(u.uRot,r);gl.uniform1f(u.uShift,cam.shift);gl.uniform1i(u.uDepth,d?1:0);
    if(!d){gl.uniform4fv(u.uNeck,S.neck.c);gl.uniform1f(u.uArm,Math.min(1,Math.max(0,S.arm.c[0])));gl.uniform3fv(u.uCol,S.col.c.map(x=>Math.max(0,x)));gl.uniform3f(u.uEye,-cam.shift*cam.H/2*cam.w/cam.h,cam.e[1],cam.e[2])}else{gl.uniform4fv(u.uNeck,S.neck.c);gl.uniform1f(u.uArm,Math.min(1,Math.max(0,S.arm.c[0])))}};
  const part=(m,p,sd=1)=>{gl.uniform1i(D.u.uPart,p);gl.uniform1f(D.u.uSide,sd);gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)};
  const body=()=>{part(mF,1);part(mL,3,1);part(mL,3,-1);part(mD,0);if(S.slv.c[0]>.03){part(mS,2,1);part(mS,2,-1)}};
  const draw=()=>{size();camera();gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(D.p);uni(true);body();
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,sh);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const u=G.u;gl.useProgram(G.p);gl.uniformMatrix4fv(u.uVP,false,cam.VP);gl.uniformMatrix4fv(u.uLVP,false,LV);gl.uniform1f(u.uShift,cam.shift);gl.uniform1i(u.uSh,1);gl.uniform3fv(u.uBg,S.bg.c.map(x=>Math.pow(Math.max(0,x),1/2.2)));gl.uniform3fv(u.uCol,S.col.c.map(x=>Math.max(0,x)));gl.uniform2f(u.uRes,cv.width,cv.height);gl.uniform1f(u.uCx,cam.x);
    const l=S.len.c[0],lw=Math.max(0,(l-.6)/.435);gl.uniform1f(u.uHemR,lerp(.17,S.sil.c[0]*.17+S.sil.c[1]*.38+S.sil.c[2]*.42+S.sil.c[3]*.58,lw**3));
    gl.depthMask(false);gl.uniform1i(u.uFloor,0);gl.bindVertexArray(mQ.vao);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_INT,0);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(u.uFloor,1);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_INT,0);gl.depthMask(true);
    gl.useProgram(D.p);uni(false);body()};
  let due=false;const once=()=>{if(!due){due=true;requestAnimationFrame(()=>{due=false;draw();o.frame&&o.frame()})}};
  const api={set(c){Object.assign(ch,c);const g=goal(ch);for(const k in g)S[k].t=g[k];if(!reduced)kick+=c.sil||c.len?2.2:.7;if(still){for(const k in S){S[k].c=[...S[k].t];S[k].v.fill(0)}ang.fill(S.rot.c[0]);once()}},
    turn(r){S.rot.t=[r];if(still){S.rot.c=[r];ang.fill(r);once()}},get rot(){return S.rot.t[0]},get choice(){return ch},
    /* screen place of a height on the form, in CSS pixels */
    at(y,x=0){const p=cam.p;return[cam.x*cam.w+x/cam.H*cam.h,(p.top+(1.58-y)/1.61*(p.foot-p.top))*cam.h]},settle(n=240){for(let i=0;i<n;i++)step(1/60);draw()},draw,ready:true};
  draw();cv.classList.add('gl');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.classList.remove('gl')});
  const quiet=()=>{still=true;for(const k in S){S[k].c=[...S[k].t];S[k].v.fill(0)}ang.fill(S.rot.c[0]);spin=0;new ResizeObserver(once).observe(cv)};
  if(!still){let on=false,last=0,cnt=0,sum=0;const f=n=>{if(!on||still)return;const gap=n-last;let dt=Math.min(.05,gap/1000);last=n;
      if(++cnt>3){sum+=gap;if(cnt%20===0){if(sum/20>34&&!o.force){if(low>.7)low-=.2;else if(sum/20>70)return quiet()}sum=0}}for(;dt>0;dt-=1/90)step(Math.min(dt,1/90));draw();o.frame&&o.frame();requestAnimationFrame(f)};
    new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(f)}else if(!v)on=false},{rootMargin:'80px'}).observe(cv)}
  else quiet();
  return api};
}

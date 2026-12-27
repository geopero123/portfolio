/* Carved wood under side light. Own WebGL2, no library.
   RL(canvas,{map,height,wood,cm:[w,h],tile,fit}) -> {set({az,el,depth,key}),wood(url),letter(txt),draw(),ready}
   map: three grey pictures one above the other (slope x, slope y, shade); height: 1 = face of the board, 0 = 5 cm down.
   The still picture under the canvas is this same shader's own output, so the page looks the same without WebGL. */
{
const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D M,Z,W,T;uniform vec4 crop;uniform vec2 cm;uniform float az,el,dep,key,tile,hpx;uniform vec4 lt;
vec3 tl(vec2 u){u.y=clamp(u.y,.0008,.9992);return vec3(texture(M,vec2(u.x,u.y/3.)).r,texture(M,vec2(u.x,(u.y+1.)/3.)).r,texture(M,vec2(u.x,(u.y+2.)/3.)).r);}
vec4 let4(vec2 u){vec2 q=(u*cm-lt.xy)/lt.z+.5;if(lt.w<.5||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(.5,.5,0.,0.);return texture(T,q);}
float hg(vec2 u,float l){float h=(textureLod(Z,u,l).r-1.)*5.;if(lt.w>.5){vec4 t=let4(u);h=mix(h,(t.b-1.)*5.,t.a);}return h*dep;}
void main(){
 vec2 u=crop.xy+v*crop.zw;vec3 m=tl(u);vec4 t=let4(u);
 vec2 n2=mix(m.xy,t.xy,t.a)*2.-1.;float nz=sqrt(max(.03,1.-dot(n2,n2)));vec3 N=normalize(vec3(n2/nz*dep,1.));
 float ao=mix(m.z,max(m.z,.93),t.a);ao=pow(ao,mix(.55,1.,min(dep,1.)));
 float H=hg(u,0.);vec2 c=u*cm;
 vec3 wd=pow(texture(W,(c+H*vec2(.35,1.)*.9)/tile).rgb,vec3(2.2));
 vec3 L=vec3(cos(az)*cos(el),sin(az)*cos(el),sin(el));float tz=tan(el),S=1.;
 float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 float reach=max(1.2,4.6*dep/tz),k=pow(reach/.13,1./26.),r=.13*pow(k,j);
 for(int i=0;i<27;i++){float s=r*(k-1.);float hh=hg(u+L.xy/cos(el)*r/cm,clamp(log2(s*hpx*1.1),0.,3.5));S=min(S,clamp(.5+4.5*(H+r*tz-hh)/r,0.,1.));r*=k;}
 S=S*S*(3.-2.*S);
 vec2 q=v-.5;float fall=1.+.20*dot(q,L.xy);
 float d=max(dot(N,L),0.)*S*(.42+.58*ao)*fall;vec3 hv=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(N,hv),0.),26.)*S;
 vec3 kc=vec3(1.,.97,.925)*key,sc=vec3(.88,.95,1.05)*.42;
 vec3 E=d*kc+ao*(.65+.35*N.z)*sc+(1.-ao)*.22*kc*wd;
 vec3 x=wd*mix(.86,1.,ao)*E+sp*.09*kc;x=x/(1.+max(x-.75,0.)*.55);
 o=vec4(pow(clamp(x,0.,1.),vec3(1./2.2))+(j-.5)/255.,1.);}`;
const bmp=async s=>createImageBitmap(await(await fetch(s)).blob(),{colorSpaceConversion:'none'});
/* distance to the edge inside a mask (Felzenszwalb), for the letter that is cut on request */
const edt=(m,n)=>{const f=new Float32Array(n*n),v=new Int16Array(n),z=new Float32Array(n+1),g=new Float32Array(n),INF=1e7;for(let i=0;i<n*n;i++)f[i]=m[i]?INF:0;
 const line=(o,s)=>{for(let i=0;i<n;i++)g[i]=f[o+i*s];let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<n;q++){let s1;do{const r=v[k];s1=(g[q]+q*q-g[r]-r*r)/(2*q-2*r)}while(s1<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s1;z[k+1]=INF}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k];f[o+q*s]=(q-r)*(q-r)+g[r]}};
 for(let x=0;x<n;x++)line(x,n);for(let y=0;y<n;y++)line(y*n,1);return f.map(Math.sqrt)};
const cut=(txt,cm,D)=>{const n=448,p=n/cm,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.font=`700 ${n*.80}px "Noto Serif Georgian",serif`;x.fillStyle='#fff';
 let b=x.measureText(txt),w=b.actualBoundingBoxLeft+b.actualBoundingBoxRight,h=b.actualBoundingBoxAscent+b.actualBoundingBoxDescent;const s=Math.min(1.5,n*.80/w,n*.72/h);x.setTransform(s,0,0,s,n/2,n/2);x.fillText(txt,b.actualBoundingBoxLeft-w/2,b.actualBoundingBoxAscent-h/2);
 const a=x.getImageData(0,0,n,n).data,m=new Uint8Array(n*n);for(let i=0;i<n*n;i++)m[i]=a[i*4+3]>127?1:0;const d=edt(m,n),H=new Float32Array(n*n);
 for(let i=0;i<n*n;i++){const e=d[i]/p;H[i]=m[i]?-1.25+Math.pow(Math.min(e/1.0,1),.8)*1.02+.05*Math.min(e,1.5):-D}
 const o=new Uint8Array(n*n*4),bl=(i,j)=>{let s=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const q=Math.min(n-1,Math.max(0,j+y))*n+Math.min(n-1,Math.max(0,i+x));s+=m[q]?H[q]:-1.25}return s/9};
 const B=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)B[j*n+i]=bl(i,j);
 for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){const q=j*n+i,sx=-(B[q+1]-B[q-1])/2*p,sy=-(B[q+n]-B[q-n])/2*p,z=1/Math.sqrt(1+sx*sx+sy*sy);o[q*4]=127.5+127.5*sx*z;o[q*4+1]=127.5+127.5*sy*z;o[q*4+2]=255*(1+(m[q]?H[q]:-1.25)/5);o[q*4+3]=m[q]?255:0}
 return{n,o}};
window.RL=async(cv,o)=>{try{
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error('link');gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const U=n=>U[n]??(U[n]=gl.getUniformLocation(P,n)),T=[0,1,2,3].map(()=>gl.createTexture());['M','Z','W','T'].forEach((n,i)=>gl.uniform1i(U(n),i));
 const put=(i,b,rgb,rep)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  if(b.o)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,b.n,b.n,0,gl.RGBA,gl.UNSIGNED_BYTE,b.o);else rgb?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,b):gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,b);
  const mip=i===1||i===2;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w)};
 const cache={},get=u=>cache[u]??(cache[u]=bmp(u));let slow=false,maps='',wd='',lt=[0,0,1,0],hp=1;
 const S={az:-2.5,el:.5,depth:1,key:1.65,...o.light},cm=o.cm;
 const load=async(m,h)=>{maps=m;const[a,b]=await Promise.all([get(m),get(h)]);if(maps!==m)return false;put(0,a);put(1,b);hp=b.width/cm[0];return true};
 const wood=async u=>{wd=u;const b=await get(u);if(wd!==u)return false;put(2,b,1,1);return true};
 const letter=(t,x,y,s,D=3.2)=>{if(!t){lt=[0,0,1,0];return}put(3,cut(t,s,D));lt=[x,y,s,1]};
 put(3,{n:1,o:new Uint8Array([128,128,0,0])});await Promise.all([load(o.map,o.height),wood(o.wood)]);
 const draw=()=>{const q=Math.min(devicePixelRatio||1,o.dpr||1.5)*(slow?.75:1),w=Math.max(2,Math.round(cv.clientWidth*q)),h=Math.max(2,Math.round(cv.clientHeight*q));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  /* like object-fit: cover, held at fit = [x,y] */
  const a=w/h,b=cm[0]/cm[1],f=o.fit||[.5,.5],cw=a>b?1:a/b,ch=a>b?b/a:1;
  gl.uniform4f(U('crop'),(1-cw)*f[0],(1-ch)*f[1],cw,ch);gl.uniform2f(U('cm'),...cm);gl.uniform1f(U('tile'),o.tile||128);gl.uniform1f(U('hpx'),hp);gl.uniform4f(U('lt'),...lt);
  gl.uniform1f(U('az'),S.az);gl.uniform1f(U('el'),S.el);gl.uniform1f(U('dep'),S.depth);gl.uniform1f(U('key'),S.key);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('gl');o.after&&o.after(cv)};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.classList.remove('gl');cv.hidden=true});
 /* how long one picture takes: on a machine without a graphics chip the light stands still instead of stuttering */
 const px=new Uint8Array(4),time=()=>{const t=performance.now();draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-t};
 let rq=0;const ask=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;draw()})};new ResizeObserver(ask).observe(cv);time();slow=time()>55;if(slow)draw();let seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);
 return{S,get slow(){return slow},get seen(){return seen},set(x){Object.assign(S,x);ask()},load,wood,letter,draw,ask}}catch(e){console.info('relief: still picture,',e.message);return null}};
/* light that follows softly: go(az,el) sets the goal, the drawing stops when it is reached */
window.RLight=(r,{k=.07}={})=>{let ta=r.S.az,te=r.S.el,on=false,l=0;const f=n=>{const a=ta-r.S.az,e=te-r.S.el;if(!r.seen||Math.abs(a)<.002&&Math.abs(e)<.002){on=false;return}const w=1-Math.pow(1-k,Math.min(6,(n-l)/16.7||1));l=n;r.S.az+=a*w;r.S.el+=e*w;r.draw();requestAnimationFrame(f)};
 return{go(a,e){ta=a;te=e??te;if(K.reduced||r.slow)return;if(!on){on=true;l=performance.now();requestAnimationFrame(f)}},jump(a,e){ta=r.S.az=a;te=r.S.el=e??te;r.ask()}}};
}

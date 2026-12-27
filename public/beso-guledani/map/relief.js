/* Relief(canvas): draws the carved block. set({cam,sun,snow,line,rest,t}) and draw(); at(x,z,h) gives the place on the canvas in css pixels */
const Relief=async(cv,base)=>{
 const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'});if(!gl)return null;
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float')){/* the shade map is RGBA8, nothing else needed */}
 const F=Float32Array,W=MAP.w,D=MAP.d,C=MAP.core;
 const load=async n=>createImageBitmap(await(await fetch(base+n)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
 const [bb,cb,sk]=await Promise.all(['big.webp','core.webp','sky.webp'].map(load));
 const heights=b=>{const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);const p=x.getImageData(0,0,b.width,b.height).data,w=b.width,h=b.height,a=new F(w*h),o=new F(w*h);
  for(let i=0;i<a.length;i++)a[i]=((p[i*4]*256+p[i*4+1])*4+600)/1000;
  /* the file keeps steps of 4 m: smooth them away */
  for(let y=0;y<h;y++)for(let i=y*w,e=i+w,k=i;k<e;k++)o[k]=(a[k>i?k-1:k]+2*a[k]+a[k<e-1?k+1:k])/4;
  for(let y=0;y<h;y++){const u=y?-w:0,d=y<h-1?w:0;for(let k=y*w,e=k+w;k<e;k++)a[k]=(o[k+u]+2*o[k]+o[k+d])/4}return{a,w,h}};
 const slopes=(m,kw,kh)=>{const{a,w,h}=m,o=new F(w*h*2),fx=w/kw/2,fz=h/kh/2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,l=x?i-1:i,r=x<w-1?i+1:i,u=y?i-w:i,d=y<h-1?i+w:i;o[i*2]=(a[r]-a[l])*fx;o[i*2+1]=(a[d]-a[u])*fz}return o};
 const big=heights(bb),core=heights(cb);
 const tex=(u,int,f,t,w,h,d,lin=true)=>{gl.activeTexture(gl.TEXTURE0+u);const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);d&&d.close?gl.texImage2D(gl.TEXTURE_2D,0,int,f,t,d):gl.texImage2D(gl.TEXTURE_2D,0,int,w,h,0,f,t,d);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,lin?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_MAG_FILTER,lin?gl.LINEAR:gl.NEAREST]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x};
 tex(0,gl.R16F,gl.RED,gl.FLOAT,big.w,big.h,big.a);tex(1,gl.R16F,gl.RED,gl.FLOAT,core.w,core.h,core.a);
 tex(2,gl.RG16F,gl.RG,gl.FLOAT,big.w,big.h,slopes(big,W,D));tex(3,gl.RG16F,gl.RG,gl.FLOAT,core.w,core.h,slopes(core,C[2]-C[0],C[3]-C[1]));
 tex(4,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,0,0,sk);
 const SW=innerWidth<800?448:704,SH=Math.round(SW*.8),shade=tex(5,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,SW,SH,null),fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,shade,0);
 const prog=(v,f)=>{const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(P,o)}gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));const U={};return{P,u:n=>n in U?U[n]:U[n]=gl.getUniformLocation(P,n)}};
 const pr={shade:prog(RS.quad,RS.shade),land:prog(RS.landV,RS.landF),side:prog(RS.sideV,RS.sideF),table:prog(RS.tableV,RS.tableF),yarn:prog(RS.yarnV,RS.yarnF)};
 const mesh=(p,list,idx)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const[n,s,d]of list){const l=gl.getAttribLocation(p.P,n);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new F(d),gl.STATIC_DRAW);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,0,0)}}
  if(idx){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW)}gl.bindVertexArray(null);return{v,n:idx?idx.length:list[0][2].length/list[0][1]}};
 const quad=mesh(pr.shade,[['a',2,[-1,-1,3,-1,-1,3]]]),table=mesh(pr.table,[['a',2,[0,0,1,0,0,1,1,1]]]);
 const GX=innerWidth<800?230:400,GZ=innerWidth<800?230:360,gv=[],gi=[];for(let z=0;z<=GZ;z++)for(let x=0;x<=GX;x++)gv.push(x/GX,z/GZ);for(let z=0;z<GZ;z++)for(let x=0;x<GX;x++){const i=z*(GX+1)+x;gi.push(i,i+GX+1,i+1,i+1,i+GX+1,i+GX+2)}
 const land=mesh(pr.land,[['a',2,gv]],gi);
 const sa=[],sb=[],si=[];for(const[x0,z0,x1,z1,nx,nz]of[[0,1,1,1,0,1],[0,0,0,1,-1,0],[1,0,1,1,1,0]])for(let i=0;i<=300;i++){const t=i/300,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,k=sa.length/3;sa.push(x,z,0,x,z,1);sb.push(nx,0,nz,nx,0,nz);if(i)si.push(k-2,k-1,k,k,k-1,k+1)}
 const side=mesh(pr.side,[['a',3,sa],['b',3,sb]],si);
 /* a path [x,z,x,z...] in km becomes a ribbon */
 const yarn=q=>{const p=q.slice(),n=p.length/2,a=[],t=[],ix=[];let u=0;for(let k=0;k<7;k++){const o=p.slice();for(let i=1;i<n-1;i++)for(const c of[0,1])p[i*2+c]=(o[i*2-2+c]+2*o[i*2+c]+o[i*2+2+c])/4}for(let i=0;i<n;i++){const x=p[i*2],z=p[i*2+1];if(i)u+=Math.hypot(x-p[i*2-2],z-p[i*2-1]);const j=Math.max(0,i-3),k=Math.min(n-1,i+3),dx=p[k*2]-p[j*2],dz=p[k*2+1]-p[j*2+1],l=Math.hypot(dx,dz)||1;a.push(x,z,u,-1,x,z,u,1);t.push(dx/l,dz/l,dx/l,dz/l);if(i){const q=i*2;ix.push(q-2,q-1,q,q,q-1,q+1)}}return Object.assign(mesh(pr.yarn,[['a',4,a],['t',2,t]],ix),{len:u})};
 const mul=(a,b)=>{const o=new F(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
 let S={},VP,eye,cw=1,ch=1;const BASE=.35;
 /* cam: x,z,h of the point looked at, dist in km, tilt and turn in degrees, sx,sy = where that point sits on the canvas (0..1) */
 const camera=()=>{const c=S.cam,f=1/Math.tan(11*Math.PI/180),as=cw/ch,ti=c.tilt*Math.PI/180,tu=c.turn*Math.PI/180;const d=[Math.sin(tu)*Math.cos(ti),Math.sin(ti),Math.cos(tu)*Math.cos(ti)];eye=[c.x+d[0]*c.dist,c.h+d[1]*c.dist,c.z+d[2]*c.dist];
  const z=d,xl=Math.hypot(z[2],z[0]),x=[z[2]/xl,0,-z[0]/xl],y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],dt=v=>-(v[0]*eye[0]+v[1]*eye[1]+v[2]*eye[2]);
  const V=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,dt(x),dt(y),dt(z),1],n=c.dist*.3,r=c.dist*2.2+40,k=as<1?1:1;const P=[f*k/as,0,0,0,0,f*k,0,0,-(c.sx*2-1),-(1-c.sy*2),(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0];VP=mul(P,V)};
 const at=(x,z,h)=>{const p=[x,h,z,1],o=[0,1,2,3].map(r=>VP[r]*p[0]+VP[4+r]*p[1]+VP[8+r]*p[2]+VP[12+r]);return[(o[0]/o[3]+1)/2*cw,(1-o[1]/o[3])/2*ch]};
 const com=p=>{gl.useProgram(p.P);['uBig','uCore','uBigS','uCoreS','uSky','uShade'].forEach((n,i)=>gl.uniform1i(p.u(n),i));gl.uniform4fv(p.u('uCoreR'),C);gl.uniform2f(p.u('uSize'),W,D);gl.uniform4fv(p.u('uWin'),S.win);gl.uniform3fv(p.u('uSun'),S.sun);gl.uniform1f(p.u('uSnow'),S.snow);gl.uniformMatrix4fv(p.u('uVP'),false,VP);gl.uniform1f(p.u('uBase'),BASE);gl.uniform2f(p.u('uPx'),cw,ch);return p};
 const run=(m,mode=gl.TRIANGLES)=>{gl.bindVertexArray(m.v);gl.drawElements(mode,m.n,gl.UNSIGNED_INT,0)};
 const draw=()=>{const q=Math.min(devicePixelRatio||1,S.fast?1.2:innerWidth<800?2:1.75);cw=cv.clientWidth;ch=cv.clientHeight;const w=Math.round(cw*q),h=Math.round(ch*q);if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}camera();
  const key=[...S.win,...S.sun].map(v=>v.toFixed(3)).join();let p;
  if(key!==S.key){S.key=key;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SW,SH);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,null);com(pr.shade);gl.bindVertexArray(quad.v);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindTexture(gl.TEXTURE_2D,shade)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  com(pr.table);gl.bindVertexArray(table.v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.DEPTH_TEST);com(pr.side);run(side);p=com(pr.land);gl.uniform3fv(p.u('uEye'),eye);run(land);
  p=com(pr.yarn);const rad=S.cam.dist*(cw<700?.0026:.0016),so=[-S.sun[0],-S.sun[2]],sl=Math.hypot(...so)||1;gl.uniform1f(p.u('uRad'),rad);gl.depthMask(false);
  const ln=(m,t,mode,wide,lift,off,al,col,r=1)=>{gl.uniform1f(p.u('uRad'),rad*r);gl.uniform1f(p.u('uT'),t);gl.uniform1f(p.u('uMode'),mode);gl.uniform1f(p.u('uWide'),wide);gl.uniform1f(p.u('uLift'),lift);gl.uniform2f(p.u('uOff'),so[0]/sl*off,so[1]/sl*off);gl.uniform1f(p.u('uAlpha'),al);gl.uniform3fv(p.u('uCol'),col);run(m)};
  for(const m of S.rest||[])ln(m,1e4,2,1,1.1,0,1,[.92,.88,.80],.62);
  const red=[.80,.035,.055];let left=S.t*S.line.reduce((a,m)=>a+m.len,0);
  for(const m of S.line){const t=Math.min(left,m.len);left-=m.len;if(t<=0)break;ln(m,t,0,2.1,.35,.9,.6,red);gl.depthFunc(gl.GREATER);ln(m,t,1,.55,1,0,.30,red);gl.depthFunc(gl.LEQUAL);ln(m,t,1,1.12,1.15,0,1,red)}
  gl.depthMask(true)};gl.depthFunc(gl.LEQUAL);
 return{set:o=>Object.assign(S,o),draw,at,yarn,S,height:(x,z)=>{const i=Math.min(big.w-1,Math.max(0,x/W*big.w|0)),j=Math.min(big.h-1,Math.max(0,z/D*big.h|0));return big.a[j*big.w+i]}}};
/* where the sun stands: day of the year, clock time in Tbilisi (UTC+4), at Mestia */
const sunAt=(doy,hour)=>{const r=Math.PI/180,B=(doy-81)*2*Math.PI/365,eq=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.45*Math.sin(B)*r,la=43.04*r,ha=(hour-4+42.72/15+eq/60-12)*15*r;
 const y=Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha),e=-Math.cos(dec)*Math.sin(ha),n=Math.cos(la)*Math.sin(dec)-Math.sin(la)*Math.cos(dec)*Math.cos(ha);const h0=Math.acos(-Math.tan(la)*Math.tan(dec)+(-.0145)/(Math.cos(la)*Math.cos(dec)))/r/15,noon=12+4-42.72/15-eq/60;return{v:[e,y,-n],up:noon-h0,down:noon+h0}};

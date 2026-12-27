/* Water in the first photo: the pool part of the same picture, moved by small waves. The photo itself stays underneath. */
const Water=(()=>{
const V='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
const F=`precision highp float;varying vec2 v;uniform sampler2D I;uniform vec4 B;uniform float T,R;
void main(){vec2 q=vec2(v.x*R,1.-v.y);float d=q.y;vec2 g=vec2(0.);float a=1.,pr=1./(d*1.1+.30);vec2 w=vec2((q.x-R*.5)*pr*1.2,pr*3.4);
 for(int i=0;i<6;i++){float f=float(i);vec2 k=vec2(cos(f*2.1+.4)*1.7,sin(f*2.1+.4)*2.6+.8)*(1.6+f*1.2);g+=k*cos(dot(k,w)+T*(.75+f*.24))*a*.09;a*=.72;}
 float am=smoothstep(0.,.16,d)*(.25+d);vec2 o=g*am*vec2(.0042,.011);vec2 u=vec2(B.x+(v.x)*B.z,B.y-(1.-v.y)*B.w)+o*vec2(1.,1.);u.y=min(u.y,B.y-.002);
 vec3 c=texture2D(I,u).rgb;float s=g.y*.5+g.x*.35;float l=smoothstep(.62,1.15,s)*am;c+=vec3(.95,1.,1.)*l*.34;c*=1.+.05*s*am;gl_FragColor=vec4(c,smoothstep(0.,.03,d));}`;
const start=(cv,line)=>{if(!cv)return;const im=K.$('img',cv.parentNode),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,powerPreference:'low-power'});if(!gl||K.reduced){cv.remove();return}
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){cv.remove();return}
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(p,n),b=U('B'),t=U('T'),r=U('R');let on=false,raf=0,src='',slow=0,last=0,pt=0,q=1;
 const tex=()=>{src=im.currentSrc;gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
 /* where the photo lies in its frame (object-fit: cover, right edge, any height) */
 const size=()=>{const W=im.clientWidth,H=im.clientHeight,k=Math.max(W/im.naturalWidth,H/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k,wl=line[im.naturalWidth<im.naturalHeight?1:0],[px,py]=getComputedStyle(im).objectPosition.split(' ').map(x=>parseFloat(x)/100),top=Math.min(H-2,(H-ih)*py+ih*wl);cv.style.top=top+'px';cv.style.height=H-top+'px';
  const d=Math.min(devicePixelRatio||1,1.5)*q,w=Math.round(W*d),h=Math.round((H-top)*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}gl.uniform4f(b,(1-W/iw)*px,1-wl,W/iw,(H-top)/ih);gl.uniform1f(r,W/(H-top))};
 const frame=n=>{raf=0;if(!on)return;if(im.currentSrc!==src&&im.complete)tex();if(last&&n-last>34){if(++slow>20&&q>.4){q*=.75;slow=0}}else slow=Math.max(0,slow-.4);last=n;if(n-pt>30){pt=n;size();gl.uniform1f(t,n/1000);gl.drawArrays(gl.TRIANGLES,0,3)}cv.classList.add('on');raf=requestAnimationFrame(frame)};
 const go=()=>new IntersectionObserver(([e])=>{on=e.isIntersecting;last=0;if(on&&!raf)raf=requestAnimationFrame(frame)}).observe(cv.parentNode);cv.addEventListener('webglcontextlost',()=>{on=false;cv.remove()});im.complete?go():im.addEventListener('load',go,{once:true})};
return{start}})();

/* The garden from above, lit by the real sun of Kutaisi. A baked scene (daylight, lamps, normals, height) and one shader:
   shadows are walked through the height picture, the pool gets waves, caustics and glitter, lamps go on at dusk.
   Without WebGL the still picture under the canvas stays. */
const Sun=(()=>{const R=Math.PI/180,LAT=42.274*R,LON=42.695;
 const at=(d,h)=>{const n=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2000,0,1,12))/864e5+(h-4)/24,g=(357.529+.98560028*n)*R,L=(280.459+.98564736*n+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-4e-7*n)*R,
  ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dc=Math.asin(Math.sin(e)*Math.sin(L)),H=((18.697374558+24.06570982441908*n)*15+LON)*R-ra;
  return{el:Math.asin(Math.sin(LAT)*Math.sin(dc)+Math.cos(LAT)*Math.cos(dc)*Math.cos(H)),x:-Math.cos(dc)*Math.sin(H),y:Math.cos(LAT)*Math.sin(dc)-Math.sin(LAT)*Math.cos(dc)*Math.cos(H)}};
 const set=d=>{let a=15,b=23;for(let i=0;i<22;i++){const m=(a+b)/2;at(d,m).el>-.833*R?a=m:b=m}return a};return{at,set}})();
const Garden=(()=>{
const V='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
const F=`precision highp float;varying vec2 v;uniform sampler2D S,L,G;uniform vec3 D;uniform vec4 C;uniform float T,E,A;uniform vec2 px;
const vec4 P=vec4(-3.1,-1.7,3.1,1.35);
float geo(vec2 u,float i){u=clamp(u,.001,.999);return texture2D(G,vec2(u.x,1.-(i+1.-u.y)/4.)).r;}
float hh(vec2 u){return geo(u,2.)*6.4-1.4;}
vec2 uv(vec2 m){return vec2(m.x/16.+.5,m.y/10.+.5);}
float n1(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shade(vec3 q){ if(D.z<.01)return 0.;vec2 d=D.xy/D.z;float r=n1(gl_FragCoord.xy),s=1.,l=length(d);vec2 w=vec2(sin(T*.9+q.x),cos(T*.7+q.y*1.3))*.022*A;
 float mx=min((4.7-q.z),9./max(l,.01));for(int i=0;i<56;i++){float f=(float(i)+r)/56.;float z=mx*f*f+.02;vec2 m=q.xy+d*z;vec2 u=uv(m);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
  u+=w/vec2(16.,10.)*step(.8,q.z+z);float h=hh(u)-(q.z+z);float t=geo(u,3.)*6.4;if(h>0.&&h<t+.06)s=min(s,1.-smoothstep(0.,.03+z*.05,h)*smoothstep(t+.12,t,h));if(s<.02)break;}return s;}
float ca(vec2 p,float t){vec2 q=mod(p*6.2831,6.2831)-250.,i=q;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=q+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));
  c+=1./length(vec2(q.x/(sin(i.x+k)/.005),q.y/(cos(i.y+k)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
vec2 wave(vec2 m,float t){vec2 g=vec2(0.);float a=1.;for(int i=0;i<5;i++){float f=float(i);vec2 k=vec2(cos(f*2.4+.6),sin(f*2.4+.6))*(1.9+f*1.35);g+=k*cos(dot(k,m)+t*(1.1+f*.33))*a*.021;a*=.74;}return g;}
void main(){vec2 u=v*C.xy+C.zw,m=(u-.5)*vec2(16.,10.);bool w=m.x>P.x&&m.x<P.z&&m.y>P.y&&m.y<P.w;float z=hh(u);w=w&&z<.05;
 vec3 sun=D.z>0.?vec3(2.62,2.42,2.12)*pow(vec3(.985,.78,.50),vec3(.40/(D.z+.05)))*1.18:vec3(0.);
 float day=smoothstep(-.14,.26,E);vec3 sky=mix(vec3(.018,.028,.060),vec3(.40,.47,.56),day)+vec3(.030,.020,.024)*smoothstep(-.10,.03,E)*(1.-smoothstep(.05,.3,E));float lm=1.-smoothstep(-.09,.05,E);
 vec3 c;if(w){vec2 g=wave(m,T*A);float dep=clamp((-z)/1.1,.25,1.);vec2 o=g*dep*vec2(.055,.088);vec2 r=clamp(u+o,uv(P.xy+.02),uv(P.zw-.02));vec3 b=texture2D(S,r).rgb;b*=b;
  float s=shade(vec3(m,-.02)),k=ca(m*.55+g*.25,T*.42*A+23.);vec3 tint=mix(vec3(.95),vec3(.52,.96,1.),dep);
  c=b*tint*(sky*1.15+sun*s*(.34+.95*k)*max(D.z,.12)*1.05);c+=vec3(.05,.13,.15)*day*dep*.55;vec3 lt=texture2D(L,r).rgb;c+=lt*lt*lm*(.75+.8*k)*1.25;
  vec3 n=normalize(vec3(-g*7.,1.));float sp=pow(max(dot(reflect(-D,n),vec3(0.,0.,1.)),0.),240.);c+=sun*s*sp*.9+sky*pow(1.-n.z,1.5)*.5;
  float e=min(min(m.x-P.x,P.z-m.x),min(m.y-P.y,P.w-m.y));c*=mix(.80,1.,smoothstep(0.,.05,e));}
 else{vec3 b=texture2D(S,u).rgb;b*=b;vec3 n=vec3(geo(u,0.)*2.-1.,geo(u,1.)*2.-1.,0.);n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));float nl=pow(max(dot(n,D),0.),.62);
  float s=nl>0.?shade(vec3(m,z+.03)):0.;c=b*(sky*1.05+sun*nl*s*.62+sun*.045*smoothstep(1.,0.,s));vec3 lt=texture2D(L,u).rgb;c+=lt*lt*lm*1.05;}
 float ex=mix(1.45,.95,day);c*=ex;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.88);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u});
const make=async(cv,base)=>{const o={alpha:false,antialias:false,powerPreference:'low-power'};const gl=cv.getContext('webgl',o);if(!gl||!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision)return null;
 const sm=Math.min(innerWidth,cv.clientWidth*devicePixelRatio)<760,im=await Promise.all(['sky','lamp','geo'].map(n=>load(`${base}g-${n}${sm?'-m':''}.webp`)));
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(p,'p'),2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);im.forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,i===2?gl.LUMINANCE:gl.RGB,i===2?gl.LUMINANCE:gl.RGB,gl.UNSIGNED_BYTE,x);
  for(const[k,q]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,q)});
 const U=n=>gl.getUniformLocation(p,n),u={S:U('S'),L:U('L'),G:U('G'),D:U('D'),C:U('C'),T:U('T'),E:U('E'),A:U('A')};gl.uniform1i(u.S,0);gl.uniform1i(u.L,1);gl.uniform1i(u.G,2);
 let q=1,dead=false;cv.addEventListener('webglcontextlost',()=>{dead=true;cv.classList.remove('on')});
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,sm?1.6:1.5)*q,W=Math.round(w*d),H=Math.round(h*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
  const a=w/h/1.6,sx=Math.min(1,a),sy=Math.min(1,1/a),f=+getComputedStyle(cv).getPropertyValue('--fx')||.5;gl.uniform4f(u.C,sx,sy,(1-sx)*f,(1-sy)*.5)};
 const draw=(s,t,anim)=>{if(dead)return;size();const c=Math.cos(s.el),l=Math.hypot(s.x,s.y)||1;gl.uniform3f(u.D,s.x/l*c,s.y/l*c,Math.sin(s.el));gl.uniform1f(u.E,s.el);gl.uniform1f(u.T,t);gl.uniform1f(u.A,anim?1:.999);gl.drawArrays(gl.TRIANGLES,0,3)};
 return{draw,slower:()=>{q=Math.max(.5,q*.82)},get q(){return q}}};
return{make}})();

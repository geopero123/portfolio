/* the mountains around Mestia as a carved walnut block: shaders */
const RS={};
RS.common=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uBig,uCore,uBigS,uCoreS,uSky,uShade;
uniform vec4 uCoreR;uniform vec2 uSize;uniform vec4 uWin;uniform vec3 uSun;uniform float uSnow;
float inCore(vec2 p){vec2 a=(p-uCoreR.xy)/.9,b=(uCoreR.zw-p)/.9;return smoothstep(0.,1.,min(min(a.x,a.y),min(b.x,b.y)));}
float H(vec2 p){float h=textureLod(uBig,p/uSize,0.).r,k=inCore(p);if(k>0.)h=mix(h,textureLod(uCore,(p-uCoreR.xy)/(uCoreR.zw-uCoreR.xy),0.).r,k);return h;}
vec2 S(vec2 p){vec2 h=texture(uBigS,p/uSize).rg;float k=inCore(p);if(k>0.)h=mix(h,texture(uCoreS,(p-uCoreR.xy)/(uCoreR.zw-uCoreR.xy)).rg,k);return h;}
float h1(float n){return fract(sin(n*91.7)*43758.5453);}
float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float N(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
/* wood cut from one trunk that lies east to west under the block: yearly rings show as lines on every slope */
vec3 wood(vec3 p,out float gloss){
 vec3 q=p;q.y+=.35*N(vec3(p.x*.13,p.y*.5,p.z*.35));q.z+=1.3*N(vec3(p.x*.09+7.,p.y*.3,p.z*.16));
 float d=length(vec2(q.y+7.5+.05*q.x,(q.z-13.)*.62));
 float r=d*6.5+.8*N(vec3(d*1.7,3.,p.x*.05));float f=fract(r),y=h1(floor(r));
 float late=smoothstep(.35,.96,f)*(1.-smoothstep(.96,1.,f));
 float fib=N(vec3(p.x*3.,p.y*42.,p.z*42.)),pore=smoothstep(.7,.95,N(vec3(p.x*6.,p.y*70.,p.z*70.)));
 vec3 a=mix(vec3(.142,.068,.037),vec3(.098,.046,.026),y),b=vec3(.040,.019,.012);
 vec3 c=mix(a,b,late*.72);c*=.80+.40*fib;c*=1.-.35*pore;c*=.86+.3*N(vec3(p.x*.22,p.y*.6,p.z*.5));gloss=.35+.4*fib;return c;}
vec3 sunCol(){float e=clamp(uSun.y,0.,1.);return mix(vec3(1.,.50,.22),vec3(1.,.95,.87),smoothstep(.02,.42,e))*mix(1.9,2.7,smoothstep(0.,.35,e))*smoothstep(-.03,.05,uSun.y);}
vec3 skyCol(){return mix(vec3(.60,.62,.82),vec3(.74,.84,1.),smoothstep(0.,.4,uSun.y))*mix(.62,.80,smoothstep(0.,.3,uSun.y));}
vec3 tone(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`;
/* shadow of the mountains for the sun of this hour, over the visible part of the block */
RS.quad=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`;
RS.shade=RS.common+`in vec2 v;out vec4 o;
void main(){vec2 p=mix(uWin.xy,uWin.zw,v);float h0=H(p)+.012,l=1.;vec2 dir=normalize(uSun.xz+1e-5);float t=max(uSun.y,.001)/max(length(uSun.xz),.001),s=.05;
 for(int i=0;i<56;i++){vec2 q=p+dir*s;if(q.x<0.||q.y<0.||q.x>uSize.x||q.y>uSize.y)break;float r=h0+t*s;if(r>5.3)break;l=min(l,.5+(r-H(q))/(s*.055+.02));if(l<0.)break;s+=.05+s*.055;}
 l=clamp(l,0.,1.);o=vec4(l*l*(3.-2.*l),0,0,1);}`;
/* the ground: a grid that always covers the visible part, so close views stay fine */
RS.landV=RS.common+`in vec2 a;uniform mat4 uVP;out vec3 w;void main(){vec2 p=mix(uWin.xy,uWin.zw,a);w=vec3(p.x,H(p),p.y);gl_Position=uVP*vec4(w,1.);}`;
RS.landF=RS.common+`in vec3 w;out vec4 o;uniform vec3 uEye;
void main(){vec2 s=S(w.xz);vec3 n=normalize(vec3(-s.x,1.,-s.y));float g;vec3 c=wood(w,g);
 float line=uSnow+.35*(N(vec3(w.x*1.4,2.,w.z*1.4))-.5)-.22*n.z;float sn=smoothstep(line-.10,line+.16,w.y)*smoothstep(.40,.66,n.y);
 float fib=N(vec3(w.x*3.,w.y*42.,w.z*42.));c=mix(c,vec3(.80,.84,.88)*(.88+.14*fib),sn*(.90+.1*fib));
 /* fine marks of the gouge along the slope */
 float cut=N(vec3(w.x*9.,w.y*16.,w.z*9.))-.5;n=normalize(n+vec3(cut*.10,0.,cut*.08)*(1.-.6*sn));
 float sh=texture(uShade,(w.xz-uWin.xy)/(uWin.zw-uWin.xy)).r,ao=texture(uSky,w.xz/uSize).r;ao=.30+.70*ao;
 float nl=max(dot(n,uSun),0.);vec3 v=normalize(uEye-w),h=normalize(v+uSun);
 vec3 L=sunCol()*nl*sh+skyCol()*ao*(.42+.30*n.y)+vec3(.20,.13,.09)*(1.-n.y)*ao;
 float sp=pow(max(dot(n,h),0.),26.)*.10*g*(1.-sn)*sh*smoothstep(0.,.1,uSun.y);
 o=vec4(tone(c*L+sunCol()*sp),1.);}`;
/* the four cut sides of the block */
RS.sideV=RS.common+`in vec3 a;in vec3 b;uniform mat4 uVP;uniform float uBase;out vec3 w;out vec3 m;void main(){vec2 p=a.xy*uSize;float h=H(clamp(p,vec2(.03),uSize-.03));w=vec3(p.x,mix(uBase,h,a.z),p.y);m=b;gl_Position=uVP*vec4(w,1.);}`;
RS.sideF=RS.common+`in vec3 w;in vec3 m;out vec4 o;uniform float uBase;
void main(){float g;vec3 c=wood(w,g)*1.25;float nl=max(dot(m,uSun),0.);float ao=.55+.45*smoothstep(uBase,uBase+1.2,w.y);
 o=vec4(tone(c*(sunCol()*nl+skyCol()*.55*ao)),1.);}`;
/* soft shadow of the block on the table */
RS.tableV=`#version 300 es
in vec2 a;uniform mat4 uVP;uniform vec2 uSize;uniform float uBase;out vec2 p;void main(){p=mix(vec2(-14.),uSize+14.,a);gl_Position=uVP*vec4(p.x,uBase,p.y,1.);}`;
RS.tableF=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec2 uSize;uniform vec3 uSun;
float box(vec2 q,float r){vec2 a=smoothstep(-r,r,q)*smoothstep(-r,r,uSize-q);return a.x*a.y;}
void main(){vec2 d=-normalize(uSun.xz+1e-5);float l=min(1.1/max(uSun.y/max(length(uSun.xz),.01),.3),3.2);
 float s=0.;for(int i=1;i<=8;i++){float k=float(i)/8.;s=max(s,box(p-d*l*k,.35+k*l*.28)*(1.-.45*k));}
 float c=box(p,1.0)*.8;o=vec4(.05,.06,.08,1.)*max(s*.42*smoothstep(-.02,.08,uSun.y),c*.42);}`;

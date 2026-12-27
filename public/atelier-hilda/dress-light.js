/* Light and cloth: how silk, crepe, wool and linen answer the same window. */
HG.vs=`#version 300 es
precision highp float;precision highp int;
layout(location=0) in vec2 aP;
${'${GEO}'}
uniform int uPart;uniform float uSide;uniform mat4 uVP,uLVP;uniform float uRot,uShift;uniform bool uDepth;
out vec3 vO,vW,vN;out vec4 vL;out vec3 vF;
vec3 at(vec2 p,out float f){f=0.;
  if(uPart==0)return pDress((p.x-.5)*2.*PI,p.y*2.,f);
  if(uPart==1)return pForm((p.x-.5)*2.*PI,mix(.72,1.53,p.y));
  if(uPart==2)return pSleeve((p.x-.5)*2.*PI,p.y*uSleeve,uSide);
  /* neck cap, pole and foot, turned on a lathe */
  float th=(p.x-.5)*2.*PI,v=p.y,r,y;
  if(uSide>0.){float k=v*PI*.5;y=1.53+.020*sin(k)+.030*smoothstep(.72,1.,v);r=v<.72?.0455*pow(max(cos(k),0.),.45):mix(.016,.0,smoothstep(.72,1.,v)*smoothstep(.86,1.,v))+.004*sin((v-.72)/.28*PI);}
  else{float k=clamp(v/.45,0.,1.);if(v<.45){r=.17*sqrt(max(1.-k*k*.985,0.));r=max(r,.013);y=.012+.030*k;if(v<.02){y=0.;}}else{y=mix(.042,.76,(v-.45)/.55);r=.0125;}}
  return vec3(r*sin(th),y,r*cos(th));}
vec3 turn(vec3 p){float c=cos(uRot),s=sin(uRot);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void main(){float f,g;vec3 p=at(aP,f);if(uDepth){vec3 w=turn(p);vO=p;vW=w;vN=vec3(0.,1.,0.);vF=vec3(f,aP.x,aP.y);vL=vec4(0.);gl_Position=uLVP*vec4(w,1.);return;}vec2 e=uPart==2?vec2(.004,.006):vec2(.0022,.0022);
  float vv=aP.y;vec2 up=vec2(0.,e.y);if(uPart==0&&vv<.5&&vv+e.y>=.5)up=vec2(0.,-e.y);if(vv+up.y>1.)up=-up;
  vec3 du=at(aP+vec2(e.x,0.),g)-at(aP-vec2(e.x,0.),g),dv=(at(aP+up,g)-p)*sign(up.y);
  vec3 n=cross(dv,du);if(uPart==1||uPart==3)n=-n;if(uPart==2)n=-n*uSide;n=normalize(n+1e-9);
  vO=p;vec3 w=turn(p);vW=w;vN=turn(n);vF=vec3(f,aP.x,aP.y);vL=uLVP*vec4(w,1.);
  gl_Position=(uDepth?uLVP:uVP)*vec4(w,1.);if(!uDepth)gl_Position.x+=uShift*gl_Position.w;}`;
HG.fs=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
in vec3 vO,vW,vN;in vec4 vL;in vec3 vF;out vec4 o;
uniform int uPart;uniform float uSide;uniform bool uDepth;uniform vec4 uFab,uNeck,uSil;uniform vec3 uCol,uEye;uniform float uArm,uLen,uSleeve;uniform sampler2DShadow uSh;
const float WY=1.05;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
/* cut lines: below 0 the cloth is there. Each neckline has a front and a back */
float neck(vec3 p){float x=abs(p.x),fr=smoothstep(-.012,.012,p.z+.014);
  float back=p.y-(1.432+x*x*9.);
  float r=p.y-(1.372+x*x*11.5),v=p.y-(1.262+x*2.02),q=-smoothstep(.0,.01,x-.082)*.05+(p.y-1.352)*.9;q=min(p.y-1.352,.086-x);
  float st=p.y-mix(1.262,1.318-.020*exp(-x*x/.0008)+.006*sin(min(x,.12)*26.),fr);
  return mix(back,r,fr)*uNeck.x+mix(back,v,fr)*uNeck.y+mix(back,q,fr)*uNeck.z+st*uNeck.w;}
float armh(vec3 p){vec2 d=vec2(abs(p.x)-.180,p.y-1.376)/vec2(.043,.092);return (1.-length(d))*.045-(1.-uArm)*.08;}
float shade(vec3 l){if(l.x<0.||l.x>1.||l.y<0.||l.y>1.)return 1.;float s=0.;float a=h2(gl_FragCoord.xy)*6.283;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.0085,t=float(i)*2.39996+a;s+=texture(uSh,vec3(l.xy+r*vec2(cos(t),sin(t)),l.z-.0022));}return s/12.;}
float box(vec3 r,vec4 b,float k){float az=atan(r.x,r.z),el=asin(clamp(r.y,-1.,1.));return smoothstep(b.x-k,b.x+k,az)*(1.-smoothstep(b.y-k,b.y+k,az))*smoothstep(b.z-k,b.z+k,el)*(1.-smoothstep(b.w-k,b.w+k,el));}
float studio(vec3 r,float k){return box(r,vec4(-1.35,-.50,-.35,1.05),k)*1.15+box(r,vec4(.95,1.45,-.7,1.1),k*.8)*.55+box(r,vec4(-3.1,-2.35,-.6,.9),k)*.8+box(r,vec4(2.2,2.9,-.6,.9),k)*.7;}
void main(){
  float cut=-1.,edge=1.;
  if(uPart==0&&vF.z<.5){float n=neck(vO),a=armh(vO);cut=max(n,a);edge=-cut;}
  float al=1.;
  if(uPart==0&&vF.z<.5){float w=max(fwidth(cut),1e-5);al=clamp(.5-cut/w,0.,1.);if(uDepth?cut>0.:al<.02)discard;}
  if(uDepth){o=vec4(1);return;}
  vec3 V=normalize(uEye-vW),N=normalize(vN);float gv=min(length(fwidth(vN)),1.);bool inside=dot(N,V)<-.14;if(inside)N=-N;
  vec3 K=normalize(vec3(-.62,.50,.68)),F=normalize(vec3(.92,.12,.40)),R=normalize(vec3(.55,.42,-.80));
  float th=(vF.y-.5)*6.2832;vec2 uv;
  if(uPart==2)uv=vec2(th*.055,vF.z*uSleeve);else uv=vec2(th*(vO.y<WY?mix(.14,.32,clamp((WY-vO.y),0.,1.)):.13),vO.y);
  vec3 T=normalize(cross(vec3(0,1,0),N)+1e-4),B=cross(N,T);
  vec3 col=uCol;float spec=0.,rough=.4,sheen=0.,wrap=.25,mic=1.;
  if(uPart==1||uPart==3){ /* form: natural canvas; wood and iron for the rest */
    if(uPart==1){float wv=sin(uv.x*1500.)*sin(uv.y*1500.);col=vec3(.70,.60,.47)*(.95+.05*wv+.08*(fb(uv*160.)-.5));
      float sm=min(abs(abs(th)-.62),min(abs(th),abs(abs(th)-3.1416)));col*=1.-.30*smoothstep(.0055,.0025,sm*.13);col*=1.-.55*smoothstep(.0030,.0012,abs(vO.y-1.05));N=normalize(N+T*(fb(uv*240.)-.5)*.10);}
    else if(uSide>0.){col=mix(vec3(.23,.13,.07),vec3(.34,.20,.11),fb(vec2(th*2.,vO.y*90.)));spec=.25;rough=.35;}
    else{col=vec3(.060,.055,.05);spec=.22;rough=.35;}
  }else{
    /* crease field for linen, soft drag lines for silk */
    vec2 g=uv*vec2(26.,17.);float cr=fb(g),cx=fb(g+vec2(.06,0.)),cy=fb(g+vec2(0.,.06));vec2 cg=vec2(cx-cr,cy-cr)/.06;
    vec2 c2=uv*vec2(9.,5.);float s0=fb(c2+3.),sx=fb(c2+3.+vec2(.05,0.)),sy=fb(c2+3.+vec2(0.,.05));vec2 sg=vec2(sx-s0,sy-s0)/.05;
    N=normalize(N+(T*cg.x-B*cg.y)*(uFab.w*.115+uFab.z*.02)+(T*sg.x-B*sg.y)*(uFab.x*.055+uFab.y*.035+uFab.w*.05));
    float fade=1.;
    float peb=fb(uv*vec2(420.,420.))-.5;
    float tw=sin((uv.x+uv.y)*1050.)*.5+.5,hea=fb(uv*vec2(300.,520.))-.5;
    float wx=ns(vec2(uv.x*900.,uv.y*70.)),wy=ns(vec2(uv.x*70.,uv.y*900.));float slub=(wx+wy)*.5-.5;
    mic=1.+fade*(uFab.y*peb*.14+uFab.z*(hea*.34+(tw-.5)*.09)+uFab.w*slub*.42);
    N=normalize(N+(T*(peb)+B*(fb(uv*420.+9.)-.5))*uFab.y*.16+T*hea*uFab.z*.10);
    spec=uFab.x*1.75+uFab.y*.16+uFab.z*.03+uFab.w*.07;rough=uFab.x*.24+uFab.y*.60+uFab.z*.8+uFab.w*.62;
    sheen=uFab.x*.06+uFab.y*.12+uFab.z*.42+uFab.w*.10;wrap=uFab.x*.12+uFab.y*.28+uFab.z*.40+uFab.w*.30;
    /* seams and edges */
    float seam=0.;if(uPart==0){seam=max(seam,smoothstep(.0030,.0010,abs(vO.y-WY))*.55);
      if(vO.y>WY){seam=max(seam,smoothstep(.0022,.0006,abs(abs(th)-.62-.10*(vO.y-1.05))*.13)*.38);seam=max(seam,smoothstep(.0022,.0006,abs(abs(th)-3.1416)*.10)*.5);}
      if(vF.z<.5){seam=max(seam,smoothstep(.0085,.0070,edge)*smoothstep(.0055,.0070,edge)*.30);col*=1.+.10*smoothstep(.006,.002,edge);}
      float hm=(1.-(vF.z*2.-1.))*uLen;if(vF.z>.5)seam=max(seam,smoothstep(.0225,.0205,hm)*smoothstep(.0185,.0205,hm)*(.25*(uFab.w+uFab.z)+.08));}
    if(uPart==2){float he=(1.-vF.z)*uSleeve;seam=max(seam,smoothstep(.0225,.0205,he)*smoothstep(.0185,.0205,he)*.22);}
    col*=mic*(1.-seam);
  }
  float ndv=clamp(dot(N,V),0.,1.);
  float ao=1.;if(uPart==0&&vF.z>.5){float d=WY-vO.y;float am=(uSil.x*.10+uSil.y*.75+uSil.z*.65*smoothstep(uLen-.4,uLen,d)+uSil.w)*smoothstep(.0,.35,d+uSil.w*.25);ao=mix(1.,smoothstep(-1.15,.55,vF.x)*.80+.20,clamp(am,0.,1.)*.92);}
  if(uPart==0)ao*=1.-.30*exp(-pow((vO.y-1.175)/.030,2.))*smoothstep(1.2,.5,abs(th));
  if(uPart==0)ao*=1.-.22*exp(-pow((vO.y-1.035)/.030,2.))*uSil.w;
  float sh=shade(vL.xyz/vL.w*.5+.5);
  float kd=max((dot(N,K)+wrap)/(1.+wrap),0.)*mix(.22,1.,sh),fd=max((dot(N,F)+.4)/1.4,0.),rd=max(dot(N,R),0.);
  vec3 lit=vec3(1.,.965,.91)*kd*1.06+vec3(.80,.88,1.)*fd*.16*ao+vec3(1.,.97,.93)*rd*.22+mix(vec3(.20,.18,.16),vec3(.33,.345,.36),N.y*.5+.5)*ao*.80;
  vec3 c=col*lit*mix(.70,1.,ao);
  vec3 r=reflect(-V,N);float fr=.35+.65*pow(1.-ndv,4.);
  /* satin: long floats of weft spread the light sideways */
  rough+=gv*.8;spec*=1.-.55*gv; /* narrow folds seen from afar: a softer shine instead of flicker */
  float e=studio(r,rough*1.15)*.5+studio(normalize(r+T*.22),rough*1.15)*.25+studio(normalize(r-T*.22),rough*1.15)*.25;
  float occ=mix(.25,1.,sh)*ao;
  vec3 tint=mix(col*2.5+.02,vec3(1.,.97,.93)*(.35+dot(col,vec3(.4))),uPart==0||uPart==2?.13:.8);
  c+=tint*e*spec*fr*occ*(uPart==0||uPart==2?1.15:.5);
  c*=1.-uFab.x*.12*float(uPart==0||uPart==2);
  c+=(col*.7+.10)*sheen*pow(1.-ndv,2.6)*(.45+.75*kd)*ao*1.3;
  if(inside)c*=.38;
  c=c/(1.+max(max(c.r,max(c.g,c.b))-.72,0.)*.62);
  o=vec4(pow(max(c,0.),vec3(1./2.2))+(h2(gl_FragCoord.xy+.5)-.5)/255.,al);}`;
/* wall, window light on it, and the floor with the shadow */
HG.bgv=`#version 300 es
precision highp float;layout(location=0) in vec2 aP;uniform bool uFloor;uniform mat4 uVP,uLVP;uniform float uShift;out vec2 vP;out vec3 vW;out vec4 vL;
void main(){if(uFloor){vec3 w=vec3((aP.x-.5)*9.,0.,mix(-3.2,1.75,aP.y));vW=w;vL=uLVP*vec4(w,1.);gl_Position=uVP*vec4(w,1.);gl_Position.x+=uShift*gl_Position.w;vP=aP;}
else{vP=aP;gl_Position=vec4(aP*2.-1.,.9999,1.);}}`;
HG.bgf=`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec2 vP;in vec3 vW;in vec4 vL;out vec4 o;uniform bool uFloor;uniform vec3 uBg,uCol;uniform vec2 uRes;uniform float uCx,uHemR;uniform sampler2DShadow uSh;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bx(vec2 p,vec2 a,vec2 b,float k){vec2 l=smoothstep(a-k,a+k,p)*(1.-smoothstep(b-k,b+k,p));return l.x*l.y;}
void main(){
  if(!uFloor){vec2 p=vec2((vP.x-uCx)*uRes.x/uRes.y,vP.y);vec2 q=vec2(p.x+p.y*.42,p.y-p.x*.10);float k=.016,g=0.;
    for(int i=0;i<2;i++)for(int j=0;j<3;j++){vec2 a=vec2(-.12+float(i)*.36,.30+float(j)*.225);g+=bx(q,a,a+vec2(.325,.20),k+float(j)*.004);}
    vec3 c=uBg*(1.+.0*p.x);c=mix(c,vec3(1.,.992,.972),g*.62*smoothstep(1.02,.86,vP.y)*smoothstep(.20,.34,vP.y));c+=(h2(gl_FragCoord.xy)-.5)/255.;o=vec4(c,1.);return;}
  vec3 l=vL.xyz/vL.w*.5+.5;float s=0.,a=h2(gl_FragCoord.xy)*6.283;
  for(int i=0;i<20;i++){float r=sqrt((float(i)+.5)/20.)*.040,t=float(i)*2.39996+a;s+=(l.x<0.||l.x>1.||l.y<0.||l.y>1.)?1.:texture(uSh,vec3(l.xy+r*vec2(cos(t),sin(t)),l.z-.004));}
  s=1.-s/20.;float d=length(vW.xz);float ct=exp(-pow(max(d-uHemR*.8,0.)/.16,1.1))*.55;
  float al=clamp(s*.34*exp(-d*.55)+ct*.42,0.,.7);o=vec4(mix(vec3(.16,.13,.11),pow(uCol,vec3(.4545))*.35,.45),al);}`;

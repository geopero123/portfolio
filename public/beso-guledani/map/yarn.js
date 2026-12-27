/* the red wool thread that is pulled along the path */
RS.yarnV=RS.common+`in vec4 a;in vec2 t;uniform mat4 uVP;uniform vec2 uPx;uniform float uRad,uLift,uWide;uniform vec2 uOff;out vec2 v;
void main(){vec2 g=a.xy+uOff*uRad;vec3 c=vec3(g.x,H(g)+uRad*uLift,g.y);vec2 e=g+t*uRad*1.5;vec4 p=uVP*vec4(c,1.),q=uVP*vec4(e.x,H(e)+uRad*uLift,e.y,1.),r=uVP*vec4(c+vec3(0.,uRad,0.),1.);
 vec2 d=normalize((q.xy/q.w-p.xy/p.w)*uPx+vec2(1e-5,0.)),n=vec2(-d.y,d.x);float px=length((r.xy/r.w-p.xy/p.w)*uPx)*1.3;
 p.xy+=n*a.w*px*uWide/uPx*p.w;v=vec2(a.z,a.w);gl_Position=p;}`;
RS.yarnF=RS.common+`in vec2 v;out vec4 o;uniform float uRad,uT,uAlpha,uMode;uniform vec3 uCol;
void main(){if(v.x>uT)discard;float s=v.y,u=v.x/uRad;
 if(uMode<.5){float a=1.-smoothstep(.15,1.,abs(s));o=vec4(.02,.012,.01,1.)*a*uAlpha;return;}
 if(uMode>1.5&&fract(u*.16)>.55)discard;
 float ply=fract(u*.30+s*.42),k=abs(ply-.5)*2.,fz=h1(floor(u*7.)+floor(s*6.)*13.);
 float edge=1.-.16*k-.07*fz;float a=1.-smoothstep(edge-.12,edge,abs(s));if(a<.02)discard;
 float y=sqrt(max(0.,1.-s*s));float round=.42+.58*y;float strand=.55+.45*(1.-k*k);
 vec3 c=uCol*round*strand*(.9+.2*fz);c+=uCol*vec3(1.,.55,.5)*.35*pow(y*(1.-k),2.);
 vec3 L=sunCol()*.24+skyCol()*.42;o=vec4(tone(c*L),1.)*a*uAlpha;}`;

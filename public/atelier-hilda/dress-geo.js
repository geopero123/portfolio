/* The dress form and the cloth on it, as shader functions. Units are metres, y = 0 is the floor. Own code, no library. */
window.HG={};
/* half width, half depth, centre depth of the form at each height */
HG.keys=[[.70,.120,.095,0],[.76,.154,.114,0],[.82,.166,.122,-.004],[.88,.160,.118,-.006],[.95,.133,.102,-.004],[1.0,.112,.090,0],[1.05,.101,.083,.002],[1.10,.104,.086,.002],[1.16,.117,.093,0],[1.22,.129,.099,-.002],[1.28,.136,.100,-.004],[1.33,.145,.094,-.008],[1.375,.160,.082,-.012],[1.405,.158,.071,-.014],[1.43,.128,.061,-.014],[1.45,.090,.054,-.012],[1.468,.060,.049,-.008],[1.49,.047,.046,-.004],[1.52,.044,.044,0],[1.575,.044,.044,0]];
/* smooth curve through the keys, 256 samples from y .70 to 1.575 */
HG.table=()=>{const k=HG.keys,n=256,o=new Float32Array(n*4);
  for(let i=0;i<n;i++){const y=.70+.875*i/(n-1);let j=0;while(j<k.length-2&&y>k[j+1][0])j++;
    const a=k[j],b=k[j+1],h=b[0]-a[0],t=(y-a[0])/h,p=k[Math.max(0,j-1)],q=k[Math.min(k.length-1,j+2)];
    for(let c=1;c<4;c++){const ma=j?(b[c]-p[c])/(b[0]-p[0])*h:b[c]-a[c],mb=j<k.length-2?(q[c]-a[c])/(q[0]-a[0])*h:b[c]-a[c],t2=t*t,t3=t2*t;
      o[i*4+c-1]=(2*t3-3*t2+1)*a[c]+(t3-2*t2+t)*ma+(3*t2-2*t3)*b[c]+(t3-t2)*mb}}
  return o};
HG.glsl=`
const float WY=1.05; const float TOP=1.462; const float PI=3.14159265;
uniform sampler2D uBody;
uniform vec4 uSil;      /* straight, a-line, fishtail, full */
uniform vec4 uFab;      /* silk, crepe, wool, linen */
uniform float uLen,uSleeve,uSpin,uTime;
uniform vec2 uOff[10]; uniform float uTw[10];
vec3 body(float y){float f=clamp((y-.70)/.875,0.,1.)*255.;float i=min(floor(f),254.);return mix(texelFetch(uBody,ivec2(int(i),0),0).xyz,texelFetch(uBody,ivec2(int(i)+1,0),0).xyz,f-i);}
float smax(float a,float b,float k){float h=clamp(.5+.5*(a-b)/k,0.,1.);return mix(b,a,h)+k*h*(1.-h);}
float gs(float x,float s){return exp(-x*x/(s*s));}
/* the form itself */
vec3 pForm(float th,float y){vec3 b=body(y);float s=sin(th),c=cos(th);vec3 p=vec3(b.x*s,y,b.y*c+b.z);
  float bu=(gs(th-.60,.40)+gs(th+.60,.40))*gs(y-1.258,.058)*.036;p+=vec3(s*.5,-.1,c)*bu;return p;}
/* one fold: broad rounded back, narrow valley */
float crest(float x){float c=cos(x*.5);return 2.*pow(c*c+.055,.48)-1.;}
float foldF(float th,float d){
  float w=th+.075*sin(3.*th+1.3)+.050*sin(5.*th+2.1)+.035*sin(2.*th+d*2.2);
  float lo=smoothstep(.12,.75,d);
  float a=crest(10.*w+.35*sin(d*3.1)),b=crest(15.*w+1.7-d*.5),c=crest(26.*w+.4+d*.8);
  float f=uFab.x*(.42*a+.42*b+.20*c*lo)+uFab.y*(.40*a+.46*b+.14*c*lo)+uFab.z*(.80*a+.18*b)+uFab.w*(.50*a+.36*b+.16*c);
  return f*(.78+.26*sin(2.*w+.8)+.12*sin(3.*w+4.));}
/* skirt: half width, half depth, fold depth */
vec3 skirt(float d){float y=WY-d;vec3 b=body(max(y,.80));
  float ha=b.x+.007,hb=b.y+.007,low=smoothstep(.20,.80,d);
  vec3 s0=vec3(ha-.012*low,hb-.004*low,.0030+.0030*low);
  float jn=smoothstep(.0,.13,d);vec3 s1=vec3(mix(ha,smax(ha,.100+d*.285,.075),jn),mix(hb,smax(hb,.084+d*.270,.070),jn),.005+.046*smoothstep(.0,1.0,d));
  float st=max(uLen-.44,.24),f=clamp((d-st)/max(uLen-st,.05),0.,1.);f=pow(f,1.7);float am=.25*smoothstep(.25,1.,uLen)+.03;
  vec3 s2=vec3(ha-.020*smoothstep(.20,.62,d)+am*f,hb-.012*smoothstep(.20,.62,d)+am*.95*f,.0026+.062*f*smoothstep(.3,1.,uLen));
  float g=(1.-exp(-d*1.9))/(1.-exp(-1.9));
  vec3 s3=vec3(.103+.415*g,.086+.40*g,.014+.060*smoothstep(0.,.75,d));
  vec3 r=s0*uSil.x+s1*uSil.y+s2*uSil.z+s3*uSil.w;
  r.z*=uFab.x*1.02+uFab.y*.95+uFab.z*.74+uFab.w*.84;
  r.xy*=1.+uSpin*.34*d;return r;}
vec2 chainO(float k){float f=clamp(k,0.,1.)*9.;int i=int(min(floor(f),8.));return mix(uOff[i],uOff[i+1],f-float(i));}
float chainT(float k){float f=clamp(k,0.,1.)*9.;int i=int(min(floor(f),8.));return mix(uTw[i],uTw[i+1],f-float(i));}
/* the dress: q 0..1 bodice from the neck to the waist, 1..2 skirt from the waist to the hem. out f = fold value */
vec3 pDress(float th,float q,out float f){f=0.;
  if(q<1.){float y=mix(TOP,WY,q);vec3 b=body(y);float s=sin(th),c=cos(th);vec3 p=vec3((b.x+.006)*s,y,(b.y+.006)*c+b.z);
    float wd=smoothstep(1.35,.45,abs(th));float bu=mix((gs(th-.60,.44)+gs(th+.60,.44)),wd,.55)*gs(y-1.256,.064)*.041;p+=vec3(s*.5,-.1,c)*bu;
    float dr=(uFab.x*.5+uFab.w+uFab.y*.4)*.0016*sin(th*9.+y*70.)*gs(y-1.10,.05);p.xz+=vec2(s,c)*dr;return p;}
  float d=(q-1.)*uLen;vec3 r=skirt(d);float k=d/1.05,t=th+chainT(k)*smoothstep(.0,.25,d);
  f=foldF(th,d);float s=sin(t),c=cos(t);float near=smoothstep(0.,.05,d);
  float rr=r.z*f*near;vec2 e=vec2((r.x+rr)*s,(r.y+rr)*c);
  float cz=mix(body(max(WY-d,.80)).z,0.,smoothstep(.2,.7,d));
  vec3 p=vec3(e.x,WY-d+.010*f*r.z/.06*smoothstep(.5,1.,d/uLen),e.y+cz);p.xz+=chainO(k);return p;}
/* sleeve: l metres along the arm, th round it, sd side */
vec3 sPath(float l,float sd){float e=1.-exp(-l/.085);return vec3(sd*(.124+.060*e+.050*l),1.386-l+.050*e,-.012+.05*l*l);}
vec3 pSleeve(float th,float l,float sd){vec3 c=sPath(l,sd),t=normalize(sPath(l+.004,sd)-c);vec3 z=normalize(vec3(0.,0.,1.)-t*t.z),n=normalize(cross(z,t));
  float k=l/.58;float rz=mix(.056,.038,k),rn=mix(.049,.029,k);rn*=smoothstep(-.03,.05,l)*.35+.65;
  float wr=((.0007+.0026*gs(l-.30,.07))*sin(l*88.+3.2*sin(th*2.+1.)+th*2.)*(.6+.4*sin(th+l*23.))+.0014*sin(l*37.+2.*sin(th+2.)+1.))*(uFab.x*1.1+uFab.y*.8+uFab.z*.5+uFab.w*1.1)*smoothstep(.05,.16,l)+.0026*crest(3.*th+.6+l*4.)*smoothstep(.08,.40,l);
  vec3 p=c+z*(rz+wr)*cos(th)+n*(rn+wr)*sin(th);p.xz+=chainO(clamp(l*.5,0.,1.))*.5;return p;}
`;

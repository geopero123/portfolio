/* Rings: draws real-looking bands from their true measures (millimetres). One still picture per change, no running loop.
   Rings.make(canvas) -> {draw(cfg)} or null when the browser has no WebGL (then the baked picture stays).
   cfg: {scene:'pair'|'slot', metal, shape, finish, width, thick, a, b (inner diameters), stones, text} */
{
const V = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F = `precision highp float;
uniform vec2 u_res,u_jit;uniform float u_scene,u_shape,u_fin,u_w,u_th,u_st,u_zoom;uniform vec2 u_R;uniform vec3 u_f0,u_gr;uniform vec4 u_look;uniform sampler2D u_tx;uniform float u_tw;
const float PI=3.14159265;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 CA,CB;mat3 MA,MB;
/* the cut through the band: q.x outwards from the middle of the metal, q.y along the finger */
float prof(vec2 q){float hw=u_w*.5,ht=u_th*.5,r=.22;vec2 d=abs(q)-vec2(ht,hw)+r;float b=length(max(d,0.))+min(max(d.x,d.y),0.)-r;
 if(u_shape>.5&&u_shape<1.5){float k=min(abs(q.y)/hw,1.25),s=(q.x-(ht-u_th*.52*k*k))*.8;float h=clamp(.5+.5*(b-s)/.12,0.,1.);return mix(s,b,h)+.12*h*(1.-h);}
 if(u_shape>1.5){float s=(q.x-ht+max(0.,abs(q.y)-hw*.56)*.95)*.72;float h=clamp(.5+.5*(b-s)/.05,0.,1.);return mix(s,b,h)+.05*h*(1.-h);}
 return b;}
float ring(vec3 p,float R){return prof(vec2(length(p.xz)-R-u_th*.5,p.y));}
float map(vec3 p){float a=ring(MA*(p-CA),u_R.x);if(u_scene>.5)return a;return min(a,ring(MB*(p-CB),u_R.y));}
vec3 nor(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float box(vec2 p,vec2 c,vec2 s,float b){vec2 d=abs(p-c)-s;return (1.-smoothstep(-b,b,d.x))*(1.-smoothstep(-b,b,d.y));}
/* a light studio: pale room, large soft window at the left, long strip at the right, dark card behind the camera */
vec3 env(vec3 d,float ro){float el=asin(clamp(d.y,-1.,1.))/PI*2.,az=atan(d.x,-d.z)/PI,aa=abs(az);float b=.06+ro*.35;
 vec3 c=mix(vec3(.115,.108,.105),vec3(.52,.515,.51),smoothstep(-.15-b,.60+b,el));
 c+=vec3(1.75,1.72,1.66)*box(vec2(az,el),vec2(-.42,.40),vec2(.18,.25),b);
 c+=vec3(1.35,1.37,1.44)*box(vec2(az,el),vec2(.55,.36),vec2(.07,.34),b);
 c+=vec3(.95)*box(vec2(az,el),vec2(.04,.84),vec2(.6,.10),b);
 c+=vec3(.55)*box(vec2(az,el),vec2(-.86,.30),vec2(.05,.22),b);
 c*=1.-.80*smoothstep(.62-b,.80+b,aa)*(1.-smoothstep(.02,.02+.12+b,aa-.985))*(1.-smoothstep(.30,.52+b,el))*step(-.86,az-.0);
 c*=1.-.62*box(vec2(az,el),vec2(.14,.20),vec2(.13,.15),b*1.3);
 return c;}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=0;i<5;i++){float h=.12+.75*float(i);o+=max(0.,h-map(p+n*h))*s;s*=.62;}return clamp(1.-o*.26,0.,1.);}
float shadow(vec3 p,vec3 l){float t=.15,r=1.;for(int i=0;i<44;i++){float d=map(p+l*t);r=min(r,5.5*d/t);t+=clamp(d*.6,.10,.9);if(r<.02||t>32.)break;}return smoothstep(0.,1.,clamp(r,0.,1.));}
float march(vec3 o,vec3 d,float tm){float t=.0;for(int i=0;i<72;i++){vec3 p=o+d*t;float h=map(p);if(h<.0025)return t;t+=h*.92;if(t>tm)break;}return -1.;}
float hammer(vec2 u){float m=9.;vec2 i=floor(u);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+7.7));vec2 r=g+o*.75+.12-fract(u);m=min(m,dot(r,r));}return m;}
const vec3 KEY=vec3(-.52,.74,-.02);
vec3 ground(vec3 p){return u_gr*(.16+.40*ao(p,vec3(0,1,0)));}
vec4 shot(vec2 fc){
 vec2 uv=(fc-.5*u_res)/u_res.y;
 float e=u_look.x;vec3 ta=vec3(u_look.z,u_look.w,0.),ro=ta+vec3(0.,sin(e),cos(e))*150.;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);
 vec3 rd=normalize(f+(uv.x*r+uv.y*u)*u_look.y);
 /* start close to the rings */
 float t0=max(0.,(18.-ro.y)/rd.y);ro+=rd*t0;
 float tg=-ro.y/rd.y;float t=march(ro,rd,tg);
 if(t<0.){vec3 p=ro+rd*tg;float a;
  if(u_scene>.5){vec3 q=MA*(p-CA);float s=abs(q.y)-u_w*.5-.35,l=abs(q.x)-u_R.x-u_th-.9;float d=max(s,l);float in_=1.-smoothstep(-.35,.12,d);float lip=(1.-smoothstep(0.,1.5,d))*.10;
   float g=1.-ao(p,vec3(0,1,0));float sh=1.-shadow(p,KEY);a=max(in_*.5,max(lip,0.))+(1.-in_)*(g*.5+sh*.22);}
  else{float g=1.-ao(p,vec3(0,1,0));float sh=1.-shadow(p,KEY);a=g*.62+sh*.26*(1.-g*.6);}
  return vec4(vec3(.09,.10,.15)*a,a);}
 vec3 col=vec3(0.),thr=vec3(1.),o=ro,d=rd;
 for(int b=0;b<4;b++){
  if(b>0){float gt=d.y<-.001?-o.y/d.y:1e4;t=march(o,d,min(gt,60.));if(t<0.){vec3 ev=env(d,.02);col+=thr*(gt<60.?mix(ground(o+d*gt),ev,smoothstep(6.,58.,gt)):ev);break;}}
  vec3 p=o+d*t,n=nor(p);
  bool A=true;if(u_scene<.5)A=ring(MA*(p-CA),u_R.x)<ring(MB*(p-CB),u_R.y);
  vec3 q=A?MA*(p-CA):MB*(p-CB);mat3 M=A?MA:MB;float R=A?u_R.x:u_R.y;vec3 nl=M*n;vec2 rad=normalize(q.xz);float outw=dot(nl.xz,rad);
  float an=atan(q.x,-q.z);vec3 tan_=vec3(cos(an),0.,sin(an));
  vec3 f0=u_f0;float rough=.02;
  if(outw>.25){
   float sx=0.;bool st=false;
   if(u_st>.5&&!A){float af=atan(q.x,q.z)*(R+u_th);float ds=2.45;float k=u_st>1.5?clamp(floor(af/ds+.5),-2.,2.):0.;vec2 s=vec2(af-k*ds,q.y);float rs=min(u_st>1.5?1.0:1.12,u_w*.34);float l=length(s);
    if(l<rs+.16){st=true;if(l>rs){f0*=.42;nl=normalize(nl+vec3(tan_*s.x+vec3(0,1,0)*s.y)*.35);}
     else{float sec=floor((atan(s.y,s.x)/PI+1.)*8.),rr=l/rs;float ringk=rr<.52?0.:rr<.78?1.:2.;vec2 g=vec2(h21(vec2(sec+3.,ringk+k*7.)),h21(vec2(ringk+1.7,sec+k*3.)))-.5;
      vec3 nn=normalize(nl+(tan_*g.x+vec3(0,1,0)*g.y)*(ringk<.5?.10+.5*step(.5,fract(sec*.5)):1.5));vec3 rr3=reflect(M*d,nn);vec3 e2=env(rr3*M,.02);float lum=dot(e2,vec3(.33));
      vec3 c=mix(vec3(.62,.64,.67),vec3(1.7,1.72,1.75),smoothstep(.22,.62,lum));c*=.7+.75*h21(vec2(sec,ringk*3.+k));col+=thr*c;return vec4(col,1.);}}}
   if(!st){
    if(u_fin>1.5){vec2 hu=vec2(an*(R+u_th)*.62,q.y*.62)+3.;float e1=.06;float h0=hammer(hu);vec2 g=vec2(hammer(hu+vec2(e1,0.))-h0,hammer(hu+vec2(0.,e1))-h0)/e1;nl=normalize(nl+(tan_*g.x+vec3(0,1,0)*g.y)*.13);}
    else if(u_fin>.5){vec2 bu=vec2(an*(R+u_th)*.35,q.y*22.);float g=vn(bu+u_jit*3.)-.5+(vn(bu*vec2(3.,2.3)+9.)-.5)*.7;nl=normalize(nl+vec3(0,1,0)*g*.42+tan_*(h21(fc+u_jit*91.)-.5)*.16);rough=.5;f0*=.94;}
   }
  }else if(outw<-.6&&u_tw>0.){float arc=(an+(A?.24:-.16))*R;float hgt=min(1.85,u_w*.47);vec2 tc=vec2(arc/(hgt*16.)+.5,.5+q.y/(hgt*2.));if(tc.x>0.&&tc.x<1.&&tc.y>0.&&tc.y<1.){float e3=.004;float m=texture2D(u_tx,tc).r;float mx=texture2D(u_tx,tc+vec2(e3*.25,0.)).r-m,my=texture2D(u_tx,tc+vec2(0.,e3*4.)).r-m;f0*=mix(1.,.26,m);nl=normalize(nl+tan_*mx*.8-vec3(0,1,0)*my*.8);rough=mix(rough,.4,m);}}
  n=normalize(nl*M);if(dot(n,d)>0.)n=normalize(n-d*dot(n,d)*1.02);
  float fr=pow(1.-clamp(-dot(n,d),0.,1.),5.);thr*=mix(f0,vec3(1.),fr);
  d=reflect(d,n);o=p+n*.02+d*.01;
  if(b==3)col+=thr*env(d,.3)*.7;
  if(rough>.1){float occ=ao(p,n);col+=thr*mix(u_gr*.62,env(d,rough),smoothstep(-.45,.25,d.y))*mix(.5,1.,occ);break;}
 }
 col*=1.12;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);
 return vec4(pow(clamp(col,0.,1.),vec3(.4545)),1.);}
void main(){
 if(u_scene<.5){float ti=.40;float rb=u_R.y+u_th;MA=mat3(1.);CA=vec3(-6.4,u_w*.5,-6.5);
  /* the smaller ring leans on the larger one */
  mat3 T=rx(-ti)*ry(-.34);MB=T;CB=vec3(8.2,sin(ti)*rb+cos(ti)*u_w*.5,9.2);}
 else{MA=rx(PI*.5)*ry(-.62);CA=vec3(0.,u_R.x*.30,0.);MB=MA;CB=CA;}
 vec4 c=vec4(0.);for(int i=0;i<4;i++){float k=float(i);vec2 j=vec2(fract(.25+k*.5+u_jit.x),fract(.125+k*.25+u_jit.y));c+=shot(gl_FragCoord.xy-.5+j);}
 c*=.25;gl_FragColor=c+(h21(gl_FragCoord.xy+u_jit*177.)-.5)*step(.004,c.a)*step(c.a,.99)/170.*vec4(.1,.1,.15,1.);}`;
const MET = {y585: [1., .71, .335], y750: [1., .70, .27], w585: [.74, .705, .655], r585: [1., .63, .46], s925: [.93, .925, .905]};
const SH = {flat: 0, dome: 1, bevel: 2}, FI = {gloss: 0, satin: 1, hammer: 2};
window.Rings = {make(cv, {dpr = 2, passes = 4} = {}) {
  let gl, P, tx; const off = document.createElement('canvas'), txc = document.createElement('canvas'); txc.width = 2048; txc.height = 256;
  try {
    gl = off.getContext('webgl', {alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false}); if (!gl) return null;
    const sh = (t, s) => {const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o};
    P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, V)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  } catch (e) {console.info('rings: ' + e.message); return null}
  const U = {}, u = n => U[n] ?? (U[n] = gl.getUniformLocation(P, n)); let last = null, run = 0;
  const text = s => {const c = txc.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 256); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '500 168px "Katagami Serif",serif'; const w = c.measureText(s).width; if (w > 1960) c.font = `500 ${Math.floor(168 * 1960 / w)}px "Katagami Serif",serif`; c.fillText(s, 1024, 132);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, txc); gl.generateMipmap(gl.TEXTURE_2D)};
  const draw = cfg => {
    last = cfg; const id = ++run, q = Math.min(devicePixelRatio || 1, dpr), w = Math.round(cv.clientWidth * q), h = Math.round(cv.clientHeight * q); if (!w || !h) return;
    if (off.width !== w || off.height !== h) {off.width = w; off.height = h} gl.viewport(0, 0, w, h);
    const slot = cfg.scene === 'slot', L = cfg.look || (slot ? [.44, .132, .9, 4.6] : [.56, .222, .6, 3.2]);
    const asp = w / h, wide = slot ? 1 : Math.max(1, 1.52 / asp); /* a narrow picture needs a wider look so that both rings stay inside */
    gl.uniform2f(u('u_res'), w, h); gl.uniform1f(u('u_scene'), slot ? 1 : 0); gl.uniform1f(u('u_shape'), SH[cfg.shape]); gl.uniform1f(u('u_fin'), FI[cfg.finish]); gl.uniform1f(u('u_w'), cfg.width); gl.uniform1f(u('u_th'), cfg.thick); gl.uniform1f(u('u_st'), cfg.stones === 5 ? 2 : cfg.stones ? 1 : 0);
    gl.uniform2f(u('u_R'), cfg.b / 2, cfg.a / 2); gl.uniform3f(u('u_f0'), ...MET[cfg.metal]); gl.uniform3f(u('u_gr'), ...(cfg.ground || [.84, .81, .78])); gl.uniform4f(u('u_look'), L[0], L[1] * wide, L[2], L[3]); gl.uniform1i(u('u_tx'), 0);
    const s = (cfg.text || '').trim(); gl.uniform1f(u('u_tw'), s ? 1 : 0); text(s);
    /* four passes of four samples each, added up; the picture on the page changes only when it is complete */
    const sum = document.createElement('canvas'); sum.width = w; sum.height = h; const c = sum.getContext('2d'); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 / passes;
    return new Promise(done => {let n = 0; const step = () => {if (id !== run) return done(false);
      gl.uniform2f(u('u_jit'), (n * .25 + .06) % 1 * .5, (n * .5 + .03) % 1 * .25); gl.drawArrays(gl.TRIANGLES, 0, 3); c.drawImage(off, 0, 0);
      if (++n < passes) return setTimeout(step, 0);
      cv.width = w; cv.height = h; cv.getContext('2d').drawImage(sum, 0, 0); cv.classList.add('on'); done(true)}; step()})};
  let rt; new ResizeObserver(() => {clearTimeout(rt); rt = setTimeout(() => {const q = Math.min(devicePixelRatio || 1, dpr); if (last && cv.classList.contains('on') && Math.abs(cv.width - cv.clientWidth * q) > 2) draw(last)}, 160)}).observe(cv);
  return {draw}}};
}

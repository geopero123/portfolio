/* The view from your room. Own WebGL: one real photo of the gorge, a map (sky, distance, relief) and a rendered wooden window
   in three light passes. The hour is a number from 0 (morning mist) over 1 (midday) and 2 (evening) to 3 (stars). */
window.VIEW = (() => {
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;
uniform sampler2D uT,uM,uW,uL;uniform vec2 uR;uniform vec4 uC;uniform float uTime,uExp,uSat,uMist,uMistTop,uHaze,uStar,uSunK,uRays,uCloud,uKd,uKl,uKs;
uniform vec3 uTop,uMid,uHor,uAmb,uSun,uMistC,uHazeC,uWd,uWl,uWs;uniform vec2 uSunP;uniform float uDpr;uniform vec4 uF;
/* packed masks: full size in the upper two thirds, two half-size ones below */
float pA(sampler2D s,vec2 t){return texture2D(s,vec2(t.x,(1.+2.*clamp(t.y,.002,.998))/3.)).r;}
float pB(sampler2D s,vec2 t){return texture2D(s,vec2(clamp(t.x,.002,.998)*.5,clamp(t.y,.004,.996)/3.)).r;}
float pC(sampler2D s,vec2 t){return texture2D(s,vec2(.5+clamp(t.x,.002,.998)*.5,clamp(t.y,.004,.996)/3.)).r;}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.62,1.18,-1.18,1.62)*p+7.3;a*=.5;}return s;}
vec3 star(vec2 q){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=k==0?9.:(k==1?24.:58.);vec2 g=q*s,i=floor(g),f=fract(g)-.5;float r=h1(i+float(k)*17.);if(r>(k==0?.72:(k==1?.74:.7))){vec2 o=(vec2(h1(i+3.1),h1(i+9.7))-.5)*.7;float d=length(f-o)/s*uR.y;float b=h1(i+5.5);float m=(k==0?1.15:(k==1?.5:.26))*(.35+1.1*b*b);m*=.86+.14*sin(uTime*(1.+2.*r)+r*90.);float w=.75*uDpr*(k==0?1.25:1.);c+=mix(vec3(.75,.85,1.),vec3(1.,.93,.8),h1(i+1.7))*m*1.25*exp(-d*d/(w*w));}}return c;}
void main(){
 vec2 uv=uC.xy+(v-.5)*uC.zw;vec2 t=clamp(uv,vec2(.001),vec2(.999));
 float sky=uv.y>1.?1.:smoothstep(.04,.96,pA(uM,t)),dist=pB(uM,t),rel=pC(uM,t);
 vec3 c=texture2D(uT,t).rgb;c=c*c;
 float el=uv.y;vec2 q=vec2(uv.x*1.78,uv.y);
 vec3 s=mix(uHor,uMid,smoothstep(.62,.95,el));s=mix(s,uTop,smoothstep(.85,1.35,el));
 float sd=distance(q,uSunP);s+=uSun*uRays*exp(-sd*sd*5.)*.55;
 float cl=fb(vec2(q.x*1.7+uTime*.006,q.y*5.2+3.));cl=smoothstep(.5,.82,cl)*smoothstep(.7,.95,el);
 s=mix(s,mix(uHor,uSun,.35)*1.06,cl*uCloud);
 if(uStar>.01){float mw=fb(vec2(q.x*1.2-q.y*1.4,q.y*2.+q.x)*2.2);s+=star(q)*uStar*smoothstep(.72,1.,el)+vec3(.05,.065,.1)*uStar*smoothstep(.42,.8,mw)*smoothstep(.8,1.2,el)*.45;}
 float lum=dot(c,vec3(.25,.65,.1));c=mix(vec3(lum),c,uSat);
 float side=smoothstep(-.1,.9,(uv.x-.5)*1.2+(el-.28)*1.7);
 float lit=smoothstep(.3,.85,rel)*side*(1.-.35*dist);
 vec3 g=c*uAmb*uExp+c*uSun*uSunK*lit*uExp*2.1;
 float hz=uHaze*smoothstep(.12,1.,dist);g=mix(g,uHazeC,hz);
 vec3 o=mix(g,s,sky);
 float w1=fb(vec2(q.x*2.1-uTime*.014,q.y*4.2+uTime*.004)),w2=fb(vec2(q.x*5.2-uTime*.03,q.y*8.-uTime*.008)+w1*2.6);
 float n=w1*.66+w2*.34;
 float lay=smoothstep(uMistTop+.2,uMistTop-.16,el+(n-.5)*.62);
 float db=(dist+pB(uM,t+vec2(.012,.02))+pB(uM,t+vec2(-.014,.024))+pB(uM,t+vec2(.002,.045)))*.25;
 float dep=smoothstep(.12,.72,db+(w2-.5)*.5)*(1.-sky*.55);
 float low=smoothstep(.34,.1,el)*.45*smoothstep(.02,.2,dist+.1);
 float mist=clamp((lay*dep*1.12+low*lay)*uMist*smoothstep(.22,.66,n+lay*.16),0.,.97);
 vec3 mc=uMistC*(.86+.26*smoothstep(.3,.72,n));mc+=uSun*uRays*.18*exp(-sd*sd*2.2);
 o=mix(o,mc,mist);
 o=o/(1.+max(o-.82,0.)*.9);
 vec2 f=v*uF.zw+uF.xy;vec4 W=texture2D(uW,f);vec3 l=vec3(pB(uL,f),pC(uL,f),smoothstep(.03,.97,pA(uL,f)));vec3 wd=W.rgb*W.rgb;float wl=max(dot(wd,vec3(.3,.59,.11)),.012);vec3 ch=wd/wl;
 vec3 wood=wd*uWd*uKd+ch*l.r*l.r*uWl*uKl+ch*l.g*l.g*uWs*uKs;
 o=mix(wood,o,l.b);
 o=sqrt(max(o,0.));o+=(h1(gl_FragCoord.xy+fract(uTime))-.5)/220.;
 gl_FragColor=vec4(o,1.);}`;
  /* light of the four hours; colours in linear light */
  const H = [
    { exp: 1.02, sat: .8, mist: 1.05, mistTop: .68, haze: .46, star: 0, sunK: .16, rays: .5, cloud: .15, kd: 1.12, kl: 0, ks: 0, top: [.70, .80, .84], mid: [.86, .91, .90], hor: [.99, .97, .92], amb: [.82, .96, 1.02], sun: [1, .90, .70], mistC: [.92, .945, .935], hazeC: [.72, .79, .80], wd: [.88, .98, 1.04], wl: [1, .62, .3], ws: [1, .86, .66], sunP: [1.15, .80] },
    { exp: 1.14, sat: 1, mist: 0, mistTop: .2, haze: .14, star: 0, sunK: .32, rays: 0, cloud: .8, kd: 1.08, kl: 0, ks: .5, top: [.10, .30, .62], mid: [.28, .50, .76], hor: [.62, .77, .88], amb: [1, 1, .96], sun: [1, .98, .88], mistC: [.9, .92, .92], hazeC: [.42, .56, .68], wd: [1, 1, .97], wl: [1, .62, .3], ws: [1, .95, .84], sunP: [.4, 1.9] },
    { exp: .66, sat: 1, mist: .16, mistTop: .34, haze: .34, star: 0, sunK: 1.35, rays: .75, cloud: .75, kd: .5, kl: .28, ks: 1, top: [.16, .23, .43], mid: [.52, .43, .46], hor: [1, .60, .32], amb: [.62, .64, .82], sun: [1, .56, .24], mistC: [.80, .56, .44], hazeC: [.56, .38, .34], wd: [.86, .84, 1], wl: [1, .62, .3], ws: [1, .68, .42], sunP: [.18, .74] },
    { exp: .105, sat: .34, mist: .3, mistTop: .36, haze: .5, star: 1, sunK: .12, rays: 0, cloud: 0, kd: .035, kl: 1, ks: 0, top: [.007, .015, .046], mid: [.016, .034, .085], hor: [.052, .088, .15], amb: [.42, .66, 1.15], sun: [.6, .78, 1], mistC: [.07, .105, .16], hazeC: [.022, .04, .075], wd: [.5, .7, 1.1], wl: [1, .70, .44], ws: [.6, .7, 1], sunP: [.9, 1.3] }
  ];
  const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * t) : a + (b - a) * t;
  const at = h => { h = Math.min(3, Math.max(0, h)); const i = Math.min(2, Math.floor(h)), t = h - i, e = t * t * (3 - 2 * t), o = {}; for (const k in H[0]) o[k] = mix(H[i][k], H[i + 1][k], e); return o };
  const NAME = { exp: 'uExp', sat: 'uSat', mist: 'uMist', mistTop: 'uMistTop', haze: 'uHaze', star: 'uStar', sunK: 'uSunK', rays: 'uRays', cloud: 'uCloud', kd: 'uKd', kl: 'uKl', ks: 'uKs', top: 'uTop', mid: 'uMid', hor: 'uHor', amb: 'uAmb', sun: 'uSun', mistC: 'uMistC', hazeC: 'uHazeC', wd: 'uWd', wl: 'uWl', ws: 'uWs', sunP: 'uSunP' };
  /* make(canvas, {tex,map,wood,light}) -> {hour, cam, draw(t)}; cam = [centre x, centre y, width of the picture that is seen] */
  const make = async (cv, src) => {
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: !!src.keep }); if (!gl) throw Error('no webgl');
    if (gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision < 20) throw Error('precision');
    const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
    const im = await Promise.all([src.tex, src.map, src.wood, src.light].map(load)), P = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(P, o) });
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const tex = [], put = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i] || (tex[i] = gl.createTexture())); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v)) };
    im.forEach((x, i) => put(i, x)); const U = {}, u = n => n in U ? U[n] : (U[n] = gl.getUniformLocation(P, n)); ['uT', 'uM', 'uW', 'uL'].forEach((n, i) => gl.uniform1i(u(n), i)); const asp = im[0].width / im[0].height; let wa = im[2].width / im[2].height;
    const me = { scale: 1, hour: 0, cam: [.5, .6, .9], async wood(w, l) { const x = await Promise.all([load(w), load(l)]); wa = x[0].width / x[0].height; put(2, x[0]); put(3, x[1]) },
      draw(t) { const q = Math.min(devicePixelRatio || 1, 1.5) * (cv.clientWidth > 1500 ? 1500 / cv.clientWidth : 1) * me.scale, w = Math.round(cv.clientWidth * q), h = Math.round(cv.clientHeight * q); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h } gl.viewport(0, 0, w, h);
        const o = at(me.hour); for (const k in o) { const x = o[k], l = u(NAME[k]); typeof x === 'number' ? gl.uniform1f(l, x) : x.length === 2 ? gl.uniform2fv(l, x) : gl.uniform3fv(l, x) }
        gl.uniform1f(u('uTime'), t); gl.uniform2f(u('uR'), w, h); gl.uniform1f(u('uDpr'), Math.max(1, h / 620)); const va = w / h, sx = Math.min(1, va / wa), sy = Math.min(.985, wa / va); gl.uniform4f(u('uF'), (1 - sx) / 2, Math.max(.015, (1 - sy) * .4), sx, sy); gl.uniform4f(u('uC'), me.cam[0], me.cam[1], me.cam[2], me.cam[2] * h / w * asp); gl.drawArrays(gl.TRIANGLES, 0, 3) } };
    return me };
  return { make, at };
})();

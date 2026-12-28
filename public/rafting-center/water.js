/* The water in the first photo runs. A small map (hero-flow) says where there is water and which way it goes;
   the photo is pushed along that way in two overlapping passes. Everything that is not water stays the photo itself. */
{const c=document.querySelector('#flow');if(c&&!K.reduced&&!(navigator.connection&&navigator.connection.saveData)){const m=matchMedia('(max-width:760px)').matches,b=c.dataset.b||'img/',n=m?'hero-m':'hero';
const go=()=>K.shader(c,`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=cover(v_uv,u_asp0);vec4 f=texture2D(u_img1,uv);float m=smoothstep(.06,.75,f.b);
 if(m<.01){gl_FragColor=vec4(0.);return;}
 vec2 d=(f.rg-.5)*2.;d=vec2(d.x,-d.y*u_asp0)*${m?'.040':'.026'}*m;
 float t=u_t*.30+no(uv*vec2(7.,5.))*.9,a=fract(t),b=fract(t+.5);
 vec2 w=vec2(no(uv*42.+u_t*.7),no(uv*42.-u_t*.6)+0.)-.5;w*=.0022*m;
 vec3 x=texture2D(u_img0,uv-d*(a-.5)+w).rgb,y=texture2D(u_img0,uv-d*(b-.5)+w).rgb;
 vec3 q=mix(x,y,abs(2.*a-1.));gl_FragColor=vec4(q,smoothstep(0.,.35,m));}`,{images:[b+n+'.webp',b+n+'-flow.webp'],dpr:m?1.5:1.25});
document.readyState==='complete'?go():addEventListener('load',()=>setTimeout(go,150))}}

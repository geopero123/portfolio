/* The curtain of the first screen moves a little, as if the air from the unit reached it. The photo stays below as it is; without WebGL or with reduced motion nothing moves. Needs kit.js. */
{
const box=K.$('.hp');
if(box&&!K.reduced){const go=()=>{const cv=K.$('canvas',box),im=K.$('img',box),m=matchMedia('(max-width:759px)').matches?'-m':'';
K.shader(cv,`
uniform vec2 u_pos;
vec2 fit(vec2 uv,float a){float r=u_res.x/u_res.y;vec2 s=r>a?vec2(1.,a/r):vec2(r/a,1.);vec2 q=vec2(uv.x,1.-uv.y);q=q*s+(1.-s)*u_pos;return vec2(q.x,1.-q.y);}
void main(){
 vec2 p=fit(v_uv,u_asp0);float w=texture2D(u_img1,p).r;
 float t=u_t*.62,a=p.x*1.15+p.y*.55,b=p.x*.5-p.y;
 float g=.62+.38*sin(u_t*.21)*sin(u_t*.13+1.3);
 float s1=sin(a*10.5-t*2.1),s2=sin(a*21.-t*3.1+b*4.),s3=sin(b*7.+t*1.4);
 vec2 d=vec2(.0085*s1+.0026*s2+.0045*s3,.0062*s3+.0030*s1)*w*g*u_go;
 float l=(cos(a*10.5-t*2.1)*.6+cos(a*21.-t*3.1+b*4.)*.4)*w*g*u_go;
 vec4 c=texture2D(u_img0,clamp(p+d,.001,.999));
 gl_FragColor=vec4(c.rgb+l*.017,1.);
}`.replace('uniform vec2 u_pos;','uniform vec2 u_pos;uniform float u_go;'),{images:[im.currentSrc||im.src,`img/mask${m}.webp`],dpr:1.4,uniforms:(()=>{let g=0;return()=>{g=Math.min(1,g+.008);return{u_pos:[.5,m?0:.16],u_go:g*g*(3-2*g)}}})()})};
const st=()=>setTimeout(go,350);document.readyState==='complete'?st():addEventListener('load',st);
/* the phone and the wide picture are different files */
matchMedia('(max-width:759px)').addEventListener('change',()=>K.$('canvas',box).remove())}
}

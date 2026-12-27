/* The air in a room, cut open lengthwise: two-dimensional flow with buoyancy (warm air rises, cool air sinks), solved on a small grid.
   Air(L) -> {step(), u, v, T, nx, nz, h}. Metres, seconds, degrees. Cell (i,j): i from the left wall, j from the floor. */
const Air=(()=>{
const HT=2.8,h=.1,nz=28;
return function(L){
const nx=Math.round(L/h),N=nx*nz,NU=(nx+1)*nz,NV=nx*(nz+1);
let u=new Float32Array(NU),u2=new Float32Array(NU),v=new Float32Array(NV),v2=new Float32Array(NV),T=new Float32Array(N),T2=new Float32Array(N);const p=new Float32Array(N),d=new Float32Array(N),solid=new Uint8Array(N);
const q={nx,nz,h,L,mean:31,power:1,target:24};
/* the bed: air flows around it */
for(let i=1;i<21&&i<nx;i++)for(let j=1;j<6;j++)solid[i+j*nx]=1;
const lerp2=(f,w,H,x,y)=>{x=x<0?0:x>w-1.001?w-1.001:x;y=y<0?0:y>H-1.001?H-1.001:y;const i=x|0,j=y|0,a=x-i,b=y-j,k=i+j*w;return(f[k]*(1-a)+f[k+1]*a)*(1-b)+(f[k+w]*(1-a)+f[k+w+1]*a)*b};
q.U=(x,z)=>lerp2(u,nx+1,nz,x/h,z/h-.5);q.V=(x,z)=>lerp2(v,nx,nz+1,x/h-.5,z/h);q.Tat=(x,z)=>lerp2(T,nx,nz,x/h-.5,z/h-.5);
q.reset=t0=>{u.fill(0);v.fill(0);p.fill(0);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)T[i+j*nx]=t0+(j/nz-.5)*1.6;q.mean=t0;q.power=1};
/* c: {cool, pos:'b'|'d', kw, top, sun: metres of sunlit floor, load 0..1} */
q.step=(dt,c)=>{
 const g=9.81/300*dt,Tm=q.mean,cool=c.cool;
 /* the unit slows down as the room gets to its temperature, like an inverter does */
 const gap=cool?Tm-q.target:q.target-Tm,want=Math.min(1,Math.max(.10,.20+gap*.8));q.power+=(want-q.power)*Math.min(1,dt*.8);
 const pw=q.power,sp=(1.25+.16*c.kw)*(cool?1.45:2.05)*(cool?.82+.18*pw:.62+.38*pw),dT=(cool?-11.5:19)*(.10+.90*pw),left=c.pos==='b';
 const iu=left?1:nx-2,ju=nz-5,dir=left?1:-1,ang=cool?.10:-1.12; /* cool air is sent along the ceiling, warm air towards the floor */
 /* forces */
 for(let j=1;j<nz;j++)for(let i=0;i<nx;i++)v[i+j*nx]+=g*((T[i+j*nx]+T[i+(j-1)*nx])*.5-Tm);
 /* the outlet, two cells high, and the intake above it */
 const face=left?iu+1:iu,ux=dir*sp*Math.cos(ang),vz=sp*Math.sin(ang),intake=T[(left?0:nx-1)+(nz-1)*nx],Ts=intake+dT;
 const put=()=>{for(let k=0;k<2;k++){u[face+(ju-k)*(nx+1)]=ux;if(!cool)v[(left?iu+1:iu-1)+(ju-k)*nx]=vz}};put();
 /* project: no air is made or lost, except through the unit */
 d.fill(0);const Q=sp*2/h*Math.cos(ang);
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=i+j*nx;if(!solid[k])d[k]=(u[i+1+j*(nx+1)]-u[i+j*(nx+1)]+v[k+nx]-v[k])/h}
 /* the unit takes in at the top what it blows out below */
 const su=left?iu:iu,a=Q/2;d[su+ju*nx]-=a;d[su+(ju-1)*nx]-=a;const b=Q/3;for(let k=0;k<3;k++)d[(left?k:nx-1-k)+(nz-1)*nx]+=b;
 const h2=h*h,W=1.72;for(let it=0;it<20;it++)for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=i+j*nx;if(solid[k])continue;let n=0,s=0;
  if(i>0&&!solid[k-1]){n++;s+=p[k-1]}if(i<nx-1&&!solid[k+1]){n++;s+=p[k+1]}if(j>0&&!solid[k-nx]){n++;s+=p[k-nx]}if(j<nz-1&&!solid[k+nx]){n++;s+=p[k+nx]}
  if(n)p[k]+=W*((s-d[k]*h2)/n-p[k])}
 let av=0;for(let k=0;k<N;k++)av+=p[k];av/=N;for(let k=0;k<N;k++)p[k]-=av;
 for(let j=0;j<nz;j++)for(let i=1;i<nx;i++){const k=i+j*nx;u[i+j*(nx+1)]=solid[k]||solid[k-1]?0:u[i+j*(nx+1)]-(p[k]-p[k-1])/h}
 for(let j=1;j<nz;j++)for(let i=0;i<nx;i++){const k=i+j*nx;v[k]=solid[k]||solid[k-nx]?0:v[k]-(p[k]-p[k-nx])/h}
 put();
 /* carry speed and warmth along with the air */
 const dr=1-dt*.10;
 for(let j=0;j<nz;j++)for(let i=0;i<=nx;i++){const k=i+j*(nx+1);if(i===0||i===nx){u2[k]=0;continue}const x=i*h,z=(j+.5)*h;u2[k]=lerp2(u,nx+1,nz,(x-dt*u[k])/h,(z-dt*q.V(x,z))/h-.5)*dr}
 for(let j=0;j<=nz;j++)for(let i=0;i<nx;i++){const k=i+j*nx;if(j===0||j===nz){v2[k]=0;continue}const x=(i+.5)*h,z=j*h;v2[k]=lerp2(v,nx,nz+1,(x-dt*q.U(x,z))/h-.5,(z-dt*v[k])/h)*dr}
 let m=0,c0=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=i+j*nx,x=(i+.5)*h,z=(j+.5)*h;if(solid[k]){T2[k]=Tm;continue}let a=q.Tat(x-dt*q.U(x,z),z-dt*q.V(x,z));if(i>0&&i<nx-1&&j>0&&j<nz-1)a+=dt*.55*((T[k-1]+T[k+1]+T[k-nx]+T[k+nx])*.25-T[k]);T2[k]=a}
 /* what comes in from outside: roof, sunlit floor, the glass door; in winter the same places are cold */
 const f=dt*.020*c.load,hot=cool?1:-1;
 for(let i=0;i<nx;i++){T2[i+(nz-1)*nx]+=f*hot*(c.top?9:2);T2[i]+=f*hot*(c.first&&!cool?6:0);if(i>nx-1-c.sun*10)T2[i]+=f*(cool?20:9)}
 for(let j=0;j<22;j++){T2[nx-1+j*nx]+=f*hot*2.5;T2[nx-2+j*nx]+=f*hot*1.5}
 /* depth of the room, which the cut does not show: it mixes in evenly */
 const bulk=dt*(cool?-.085:.11)*(pw>.2?pw:0);const mix=dt*(cool?.045:.075);for(let k=0;k<N;k++)T2[k]+=bulk+(Tm-T2[k])*mix;
 for(let k=0;k<2;k++)for(let e=0;e<2;e++)T2[(left?iu+1+e:iu-1-e)+(ju-k)*nx]=Ts;
 for(let k=0;k<N;k++)if(!solid[k]){m+=T2[k];c0++}
 q.mean=m/c0;[u,u2]=[u2,u];[v,v2]=[v2,v];[T,T2]=[T2,T];q.T=T;q.u=u;q.v=v};
q.T=T;q.u=u;q.v=v;q.solid=solid;q.reset(31);return q}})();

/* Sample prices of the atelier in one place. Everything on the site that shows a sum or a day counts with these. */
window.P={
/* own = the customer brings the fabric, ours = fabric included; fit = fittings, days = from the first visit */
kinds:{
  evening:{ka:'საღამოს კაბა',en:'Evening dress',own:390,ours:490,fit:2,days:21},
  wedding:{ka:'საქორწინო კაბა',en:'Wedding dress',own:1200,ours:1600,fit:4,days:60},
  day:{ka:'ყოველდღიური კაბა',en:'Day dress',own:260,ours:320,fit:2,days:12},
  suit:{ka:'ორეული',en:'Two-piece',own:380,ours:560,fit:2,days:18},
  alter:{ka:'გადაკეთება',en:'Alteration',own:20,ours:20,fit:1,days:4}},
sil:{straight:{ka:'სწორი',en:'Straight',w:260,m:[1.6,2,2.4],d:12},aline:{ka:'A-სილუეტი',en:'A-line',w:290,m:[2,2.6,3.4],d:13},fishtail:{ka:'თევზის კუდი',en:'Fishtail',w:460,m:[2.2,2.8,3.8],d:20,fit:1},full:{ka:'განიერი',en:'Full skirt',w:400,m:[3,4.2,5.6],d:16}},
len:{knee:{ka:'მუხლამდე',en:'Knee',i:0,w:0,d:0},midi:{ka:'მიდი',en:'Midi',i:1,w:40,d:1},floor:{ka:'იატაკამდე',en:'Floor',i:2,w:90,d:3}},
slv:{none:{ka:'უსახელო',en:'None',w:0,m:0},short:{ka:'მოკლე',en:'Short',w:30,m:.3},three:{ka:'სამი მეოთხედი',en:'Three-quarter',w:50,m:.6},long:{ka:'გრძელი',en:'Long',w:60,m:.8}},
neck:{round:{ka:'მრგვალი',en:'Round',w:0},v:{ka:'V-ის ფორმის',en:'V-neck',w:15},square:{ka:'კვადრატული',en:'Square',w:20},strapless:{ka:'ბრეტელების გარეშე',en:'Strapless',w:120,d:4,fit:1}},
fab:{silk:{ka:'აბრეშუმი',en:'Silk',k:1.25,m:95,d:3},crepe:{ka:'კრეპი',en:'Crepe',k:1.1,m:45,d:0},wool:{ka:'შალი',en:'Wool',k:1.15,m:80,d:2},linen:{ka:'სელი',en:'Linen',k:1,m:40,d:0}},
/* a composed dress: metres, price from and to, fittings, days */
dress(c){const s=P.sil[c.sil],l=P.len[c.len],n=P.neck[c.neck],v=c.neck==='strapless'?P.slv.none:P.slv[c.slv],f=P.fab[c.fab],m=s.m[l.i]+v.m,w=(s.w+l.w+v.w+n.w)*f.k,sum=w+(c.own?0:m*f.m),r=x=>Math.round(x/10)*10;
  return{m:Math.round(m*10)/10,from:r(sum),to:r(sum*1.15),fabric:r(m*f.m),fit:2+(s.fit||0)+(n.fit||0),days:s.d+l.d+(n.d||0)+f.d+(v.w?1:0)}},
/* open Tuesday to Thursday, Saturday and Sunday: a dress is never ready on a closed day */
ready(days,from){const d=from?new Date(from):L.now();d.setHours(0,0,0,0);d.setDate(d.getDate()+days);while([1,5].includes(d.getDay()))d.setDate(d.getDate()+1);return d},
gap(a,b){return Math.round((b-a)/864e5)}};

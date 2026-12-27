/* home page: quick start, the window with its light, the price list */
{
const $=K.$,$$=K.$$,{q,price,gel,set,LIM,D,cm}=ES;
const OPT=['tulle','linen','velvet','blackout','pair'],SEE={tulle:80,linen:45,velvet:8,blackout:1};
const key=()=>q.l?'pair':q.x,of=k=>k==='pair'?{x:'blackout',l:1}:{x:k,l:0};
if(!OPT.includes(q.x)||(q.l&&q.x!=='blackout')||q.f!==2)set({x:OPT.includes(q.x)?q.x:'linen',l:q.l&&q.x==='blackout'?1:0,f:2},true);
let time='d';
const SAY={
 m:{tulle:['ოთახი ნათელია და ქუჩიდან თითქმის არ ჩანს.','The room is bright and hardly visible from the street.'],linen:['დილის სინათლე რბილად შემოდის და თვალს არ გჭრით.','Morning light comes in softly, without glare.'],velvet:['ოთახში ბინდია, მზე არ გაგაღვიძებთ.','The room stays dim, so the sun will not wake you.'],blackout:['თითქმის ბნელა. კარგია, თუ გვიან იღვიძებთ.','Almost dark. Good if you sleep late.'],pair:['ბლექაუთი გაწეულია, ტიული დილის სინათლეს ატარებს.','The blackout is drawn aside and the tulle lets the morning in.']},
 d:{tulle:['ოთახი ნათელია და ქუჩიდან თითქმის არ ჩანს.','The room is bright and hardly visible from the street.'],linen:['სინათლე რბილია და ეკრანზე არ ირეკლება.','The light is soft, with no glare on the screen.'],velvet:['შუადღისითაც ბინდია. ზაფხულში ოთახი ნაკლებად ცხელდება.','Dim even at midday. In summer the room heats up less.'],blackout:['დღისითაც თითქმის ბნელა. კარგია ბავშვის ძილისთვის.','Almost dark even by day. Good for a child’s nap.'],pair:['დღისით ტიულია ჩამოფარებული და ოთახი ნათელია.','By day only the tulle is closed and the room is bright.']},
 e:{tulle:['შუქი რომ ანთია, ოთახი ქუჩიდან ჩანს. ტიულს მეორე ფარდა სჭირდება.','With the light on, people can see in. Tulle needs a second curtain.'],linen:['ქუჩიდან მხოლოდ სილუეტი ჩანს.','From the street only outlines are visible.'],velvet:['ქუჩიდან არაფერი ჩანს.','Nothing is visible from the street.'],blackout:['ქუჩიდან არაფერი ჩანს.','Nothing is visible from the street.'],pair:['საღამოს ბლექაუთსაც აფარებთ და ქუჩიდან არაფერი ჩანს.','In the evening you close the blackout too, and nothing is visible from the street.']},
 n:{tulle:['ქუჩის შუქი ოთახში შემოდის.','The street light comes into the room.'],linen:['ქუჩის შუქი უფრო სუსტია, მაგრამ მაინც შემოდის.','The street light is weaker, but it still comes in.'],velvet:['ქუჩის შუქი თითქმის აღარ შემოდის.','Hardly any street light comes in.'],blackout:['ბნელა. ქუჩის შუქი ძილში ხელს არ გიშლით.','Dark. The street light does not disturb your sleep.'],pair:['ბნელა. ქუჩის შუქი ძილში ხელს არ გიშლით.','Dark. The street light does not disturb your sleep.']}};
const lead=k=>{const v=SEE[k==='pair'?(time==='m'||time==='d'?'tulle':'blackout'):k];
  if(time==='e')return K.t('საღამოს, ანთებული შუქით','In the evening, with the light on');if(time==='n')return K.t('ღამით, ჩამქრალი შუქით','At night, with the light off');
  return v<2?K.t('სინათლე თითქმის არ შემოდის','Almost no daylight gets in'):K.t(`ოთახში დღის სინათლის ${v}% შემოდის`,`${v}% of the daylight gets in`)};
/* picture: the new one is loaded first, then laid over the old one */
const pic=$('.lv .pic'),src=(k,t)=>`img/l-${k}-${t}.webp`,seen={};let want='l';
const load=u=>seen[u]||(seen[u]=(async()=>{const i=new Image();i.src=u;try{await i.decode()}catch(e){}return i})());
const show=async()=>{const u=src(key(),time);want=u;const now=$('#li');if(now.getAttribute('src')===u&&!$('.over',pic))return;await load(u);if(want!==u)return;
  $$('.over',pic).forEach(o=>o.remove());if(now.getAttribute('src')===u)return;const o=new Image();o.src=u;o.className='over';o.alt='';pic.append(o);
  const done=()=>{if(want!==u)return;now.src=u;requestAnimationFrame(()=>requestAnimationFrame(()=>o.remove()))};
  if(K.reduced)return done();o.animate([{opacity:0},{opacity:1}],{duration:520,easing:'ease'}).onfinish=done};
new IntersectionObserver((e,io)=>{if(e[0].isIntersecting){io.disconnect();for(const t of 'mden')load(src(key(),t));setTimeout(()=>OPT.forEach(k=>load(src(k,time))),500)}},{rootMargin:'120% 0px'}).observe(pic);
const up=()=>{const p=price(q),k=key();
  $$('[data-total]').forEach(e=>L.num(e,p.total,gel));$$('#inc [data-k]').forEach(e=>L.num(e,p[e.dataset.k],gel));
  $$('[data-p]').forEach(e=>L.num(e,price({...q,...of(e.dataset.p)}).total,gel));
  $$('.qs input').forEach(i=>{if(document.activeElement!==i)i.value=q[i.dataset.q]});$('#qx').value=k;$(`input[name=lf][value=${k}]`).checked=true;
  for(const n of 'wh'){const r=$('#l'+n);r.value=q[n];r.style.setProperty('--f',(q[n]-LIM[n][0])/(LIM[n][1]-LIM[n][0]));$('#o'+n).textContent=`${q[n]} ${cm()}`}
  $('#l1').textContent=lead(k);$('#l2').textContent=K.t(...SAY[time][k]);
  const m=D(+(p.m+p.m2).toFixed(1));$('#lb').textContent=K.t(`${m} მ ქსოვილი, კერვა, კარნიზი და დაკიდება`,`${m} m of fabric, sewing, rail and hanging`);
  $('#incw').textContent=`${K.t('მაგალითად','For example')}: ${q.w} × ${q.h} ${cm()}, ${ES.name(q)}`;
  show()};
ES.on(up);
$$('.qs input').forEach(i=>{const k=i.dataset.q;i.addEventListener('input',()=>{const v=+i.value;if(v>=LIM[k][0]&&v<=LIM[k][1])set({[k]:Math.round(v)})});i.addEventListener('blur',()=>{const v=+i.value;if(v&&v!==q[k])set({[k]:Math.round(K.clamp(v,...LIM[k]))});i.value=q[k]})});
$('#qx').addEventListener('change',e=>set(of(e.target.value)));
$('.fl').addEventListener('change',e=>set(of(e.target.value)));
for(const n of 'wh')$('#l'+n).addEventListener('input',e=>set({[n]:+e.target.value}));
/* the button beside a price takes the size and fabric shown there */
$$('.qs .btn,.lc .btn').forEach(b=>b.addEventListener('click',()=>set({})));
$('.tm').addEventListener('change',e=>{time=e.target.value;up()});
K.onLang(up);
}

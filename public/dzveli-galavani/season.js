/* Behind the wall: the visitor picks the season; valley, vine, facts, first dates and price follow. */
{
const{$,$$,t,s,gel,ROOMS,at,sh}=S,box=$('#season');
if(box){
 const X=[
  {m:['November to February','ნოემბერი – თებერვალი'],d:['7 to 8°, nights around 0°','7–8°, ღამით 0°-ის ფარგლებში'],v:['The clearest view of the year: on frosty mornings the snowy Caucasus fills the north. Most winters bring some snow.','მთები წელიწადის ამ დროს ყველაზე მკაფიოდ ჩანს: ყინვიან დილით მთელ ჩრდილოეთს თოვლიანი კავკასიონი ავსებს. თითქმის ყოველ ზამთარს თოვს კიდეც.'],o:['Few visitors. The history museum in the castle is open, Tuesday to Sunday. A room with a fireplace is worth it now.','სტუმარი ცოტაა. ციხის ისტორიის მუზეუმი ღიაა, სამშაბათიდან კვირამდე. ამ დროს ბუხრიანი ოთახი განსაკუთრებით სასიამოვნოა.']},
  {m:['March to May','მარტი – მაისი'],d:['13° in March, 23° in May','მარტში 13°, მაისში 23°'],v:['Snow still lies on the Caucasus while the vines open their first leaves and the valley turns green.','კავკასიონზე ჯერ კიდევ თოვლი დევს, ვაზი კი პირველ ფოთლებს შლის და ველი მწვანდება.'],o:['Blossom and mild days from late April. May is the greenest month and the one with the most rain, so bring a jacket.','აპრილის ბოლოდან ყვავილობა და რბილი დღეებია. მაისი ყველაზე მწვანე თვეა და ყველაზე წვიმიანიც: ქურთუკი წამოიღეთ.']},
  {m:['June to mid-September','1 ივნისი – 14 სექტემბერი'],d:['28 to 31°, nights near 19°','28–31°, ღამით 19°-მდე'],v:['Deep green vineyards and a warm haze over the valley. In the evening storms can build above the mountains.','მუქი მწვანე ვენახები და ველზე თბილი ბურუსი. საღამოობით მთებს ზემოთ ხანდახან ჭექა-ქუხილი იწყება.'],o:['Breakfast in the shade, the old plane tree at noon. In September the Tsinandali Festival, classical music 14 minutes away by car (in 2026: 3 to 13 September).','საუზმე ჩრდილში, შუადღისას კი ძველი ჭადარი. სექტემბერში წინანდლის ფესტივალია: კლასიკური მუსიკა მანქანით 14 წუთში (2026 წელს 3–13 სექტემბერს).']},
  {m:['Mid-September to October','15 სექტემბერი – ოქტომბერი'],d:['26° in September, 20° in October','სექტემბერში 26°, ოქტომბერში 20°'],v:['Rtveli, the grape harvest. The vines turn yellow and red, and the first snow line shows on clear mornings.','რთველია. ვაზი ყვითლდება და წითლდება, მოწმენდილ დილით კი კავკასიონის თოვლიანი ხაზი ჩანს.'],o:['White grapes come first, Saperavi in October (in 2026: 18 to 30 September and 2 to 15 October). Late September brings the Telavi music festival and Alaverdoba, the old feast at Alaverdi.','ჯერ თეთრი ყურძენი იკრიფება, ოქტომბერში – საფერავი (2026 წელს: 18⁠–⁠30 სექტემბერი და 2⁠–⁠15 ოქტომბერი). სექტემბრის ბოლოს თელავის მუსიკალური ფესტივალი და ალავერდობაა.']}];
 const NM=[['Winter','ზამთარი'],['Spring','გაზაფხული'],['Summer','ზაფხული'],['Harvest','რთველი']];
 let k=+box.dataset.first||0;const T=$$('[data-sea]',box),V=$$('[data-layer]',box);
 const load=i=>V.filter(e=>+e.dataset.layer===i).forEach(e=>$$('img',e).forEach(m=>{if(m.dataset.src){const p=m.closest('picture');if(p)$$('source',p).forEach(q=>{q.srcset=q.dataset.srcset});m.src=m.dataset.src;m.removeAttribute('data-src')}}));
 const show=()=>{const x=X[k],d=S.season(at(s.d))===k?s.d:S.first(k),l=K.lang==='ka'?1:0;T.forEach(b=>b.setAttribute('aria-checked',+b.dataset.sea===k));T.forEach(b=>b.tabIndex=+b.dataset.sea===k?0:-1);
  load(k);V.forEach(e=>e.classList.toggle('on',+e.dataset.layer===k));
  const put=(q,v)=>{const e=$(q,box);if(e&&e.textContent!==v)e.textContent=v};put('[data-m]',x.m[l]);put('[data-d]',x.d[l]);put('[data-w]',x.v[l]);put('[data-o]',x.o[l]);
  const p=$('[data-sp]',box);if(p){const r=S.choices(s.g)[0],v=S.stay(r,d);L.num(p,v,gel);put('[data-sr]',S.rn(r)+', '+S.guests(s.g));put('[data-sd]',t(`${sh(at(d))} – ${sh(at(d,s.n))}, ${S.nights(s.n)}`,`${sh(at(d))} to ${sh(at(d,s.n))}, ${S.nights(s.n)}`))}
  box.dataset.k=k;box.dataset.date=d};
 const pick=i=>{k=(i+4)%4;show();T.find(b=>+b.dataset.sea===k).focus({preventScroll:true})};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-sea]');if(b){k=+b.dataset.sea;show()}if(e.target.closest('[data-take]')){s.d=box.dataset.date;s.r=S.choices(s.g)[0].slice();UI.draw()}});
 $('[role=radiogroup]',box).addEventListener('keydown',e=>{const o=[1,2,3,0],i=o.indexOf(k),q={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(q){e.preventDefault();pick(o[(i+q+4)%4])}});
 /* the other seasons are fetched when the section is near, so a tap answers at once */
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();[1,2,3,0].forEach(load)}},{rootMargin:'120% 0px'}).observe(box);
 UI.on(show);K.onLang(show)}
}

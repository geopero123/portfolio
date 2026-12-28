/* PLAN: the days we know, how a trip is put together from them, and what it costs (sample prices). Needs days.js. */
(function(){
const P=window.PLAN={};
/* id: [photo, place ka, place en, title ka, title en, text ka, text en, night ka, night en, name of the highest point ka, en, weights w m c f] */
const T=['თბილისი','Tbilisi'],ST=['სტეფანწმინდა','Stepantsminda'],AK=['ახალციხე','Akhaltsikhe'],KU=['ქუთაისი','Kutaisi'],ME=['მესტია','Mestia'],GO=['გომბორის უღელტეხილი','Gombori Pass'],JV=['ჯვრის უღელტეხილი','Jvari Pass'];
P.X={
arr:['arr',...T,'ჩამოფრენა თბილისში','You land in Tbilisi','აეროპორტში დაგხვდებით და სასტუმროში მიგიყვანთ. საღამოს პირველი ვახშამი ძველ ქალაქში.','We meet you at arrivals and take you to your hotel. In the evening, a first dinner in the old town.',...T,null,null,[0,0,.4,.4]],
tb:['tb',...T,'ძველი თბილისი ფეხით','Old Tbilisi on foot','აივნები, გოგირდის აბანოები და საბაგირო ნარიყალამდე, ქალაქის გიდთან ერთად.','Balconies, sulphur baths and the cable car up to Narikala, with a city guide.',...T,null,null,[0,0,3,.5]],
ck:['ck',...T,'დღე სუფრასთან','A day at the table','დილით ბაზარი, მერე მზარეულთან ერთად ხინკალსა და ხაჭაპურს მოამზადებთ და თქვენსავე ნახელავს მიირთმევთ.','The market in the morning, then you make khinkali and khachapuri with a cook, and eat what you made.',...T,null,null,[0,0,.6,3.4]],
mt:['mt','მცხეთა','Mtskheta','ჯვარი და მცხეთა','Jvari and Mtskheta','მონასტერი ორი მდინარის თავზე, შემდეგ ძველი დედაქალაქი და სადილი წყლის პირას.','The monastery above two rivers, then the old capital and lunch by the water.',...T,'ჯვარი','Jvari',[0,0,2.2,.8]],
kd:['k1','სიღნაღი','Sighnaghi','სიღნაღი და მარანი','Sighnaghi and a wine cellar','გალავნიანი ქალაქი ალაზნის ველის თავზე და დეგუსტაცია საოჯახო მარანში.','The walled town above the Alazani valley, and a tasting in a family cellar.',...T,null,null,[2.2,0,1,.6]],
k1:['k1','სიღნაღი','Sighnaghi','სიღნაღისკენ','To Sighnaghi','გზად ბოდბის მონასტერი, საღამოს კი სიღნაღის გალავანი და ხედი ალაზნის ველზე.','Bodbe convent on the way, then the town walls and the Alazani valley in the evening light.','სიღნაღი','Sighnaghi',null,null,[1.4,0,1,.6]],
kr:['kr','წინანდალი','Tsinandali','წინანდალი და გომბორი','Tsinandali and the Gombori Pass','ჭავჭავაძეების მამული, სადილი ვაზებში და თბილისში დაბრუნება უღელტეხილით.','The Chavchavadze estate, lunch between the vines, and back to Tbilisi over the pass.',...T,...GO,[2.6,.4,0,1]],
k2:['k2','თელავი','Telavi','კახეთის მარნები','The cellars of Kakheti','ორი საოჯახო მარანი, ქვევრის ღვინო, წინანდლის მამული და გრძელი ვახშამი.','Two family cellars, wine from clay qvevri, the Tsinandali estate and a long supper.','თელავი','Telavi',null,null,[3.2,0,0,1.4]],
k3:['k3','ალავერდი','Alaverdi','ალავერდი და გომბორი','Alaverdi, then over the pass','ტაძარი ვენახებს შორის, ბოლო დეგუსტაცია და მწვანე გზა თბილისამდე.','The cathedral among its vines, a last tasting, and the green road back to Tbilisi.',...T,...GO,[1.6,.5,.6,.3]],
z1:['z1','ყაზბეგი','Kazbegi','ჯვრის უღელტეხილით ყაზბეგში','Over the Jvari Pass','ანანური წყალსაცავის თავზე, უღელტეხილი და გზის ბოლოს მყინვარწვერი.','Ananuri above the water, the high pass, and Mount Kazbek at the end of the road.',...ST,...JV,[0,2.6,.3,0]],
zd:['zd','დარიალი','Dariali','მდელოები და დარიალის ხეობა','Meadows and the Dariali gorge','ცოტა მანქანით, მერე ფეხით, მთის გიდთან ერთად. მოკლე გზა გირჩევნიათ თუ გრძელი, დილით გადაწყვეტთ.','A short drive, then a walk with a mountain guide. Easy or long, you decide in the morning.',...ST,'სტეფანწმინდა','Stepantsminda',[0,3,0,.2]],
zw:['zw','გუდაური','Gudauri','დღე თოვლში','A day in the snow','მოთხილამურეებს გუდაურის საბაგიროები ელოდება, დანარჩენებს კი სეირნობა თოვლში.','The Gudauri lifts for those who ski, a walk in the snow for everyone else.',...ST,...JV,[0,3,0,.2]],
z2:['z2','გერგეტი','Gergeti','გერგეტი გამთენიისას','Gergeti at first light','სამება 2\u00a0170 მეტრზე, სანამ ხალხი მოვა, საუზმე მთების ხედით და მერე თბილისი.','The church at 2,170 m before the crowds, breakfast with the view, then back to Tbilisi.',...T,...JV,[0,2.6,.3,.2]],
s1:['s1','რაბათი','Rabati','ბორჯომით ახალციხეში','By Borjomi to Akhaltsikhe','ბორჯომის პარკში წყალი პირდაპირ წყაროდან, საღამოს რაბათის ციხე და მისი ოქროსფერი გუმბათი.','Mineral water straight from the spring in Borjomi, then Rabati Castle and its golden dome.',...AK,'ახალციხე','Akhaltsikhe',[0,.3,2,.2]],
s4:['s4','ვარძია','Vardzia','ვარძია, კლდეში ნაკვეთი ქალაქი','Vardzia, the city in the rock','ასობით ოთახი, მე-12 საუკუნეში ერთ კლდეში გამოკვეთილი, და სადილი მტკვრის პირას.','Hundreds of rooms cut into one cliff in the 12th century, and lunch by the river Mtkvari.',...AK,'ვარძიის გზა','the Vardzia road',[0,.9,2.6,.3]],
s5:['s5','ბორჯომი','Borjomi','აუჩქარებელი გზა უკან','A slow road back','დილით რაბათი ხალხის გარეშე, გზად ბორჯომი, ვახშმამდე კი თბილისი.','Rabati without the crowds in the morning, a stop in Borjomi, Tbilisi before dinner.',...T,'ახალციხე','Akhaltsikhe',[0,.2,1,.3]],
q0:['q0',...KU,'რიკოთით ქუთაისში','Across to Kutaisi','დასავლეთისკენ, მთების გავლით. საღამოს ბაგრატის ტაძარი ჩამავალ მზეზე.','West through the hills. Bagrati cathedral in the last light.',...KU,'რიკოთი','Rikoti',[0,.1,1.6,.6]],
q1:['q0',...KU,'კლდეებიდან ქუთაისში','From the rocks to Kutaisi','ბორჯომის ხეობით დასავლეთისკენ. საღამოს ბაგრატის ტაძარი ჩამავალ მზეზე.','Down the Borjomi gorge and west. Bagrati cathedral in the last light.',...KU,'ახალციხე','Akhaltsikhe',[0,.1,1.6,.6]],
b1:['b1','ბათუმი','Batumi','ზღვისკენ','Down to the sea','მწვანე სანაპირო ბათუმთან, ბოტანიკური ბაღი და ვახშმად თევზი.','The green coast by Batumi, the botanical garden, and fish for dinner.','ბათუმი','Batumi',null,null,[0,0,1.4,1.2]],
m1:['m1',...ME,'ასვლა მესტიაში','Up to Mestia','მოგზაურობის ყველაზე გრძელი გზაა, ამიტომ ხშირად ვჩერდებით. ბოლოს სვანური კოშკები გელოდებათ.','The longest drive of the trip, so we stop often. Svan towers wait at the end of the valley.',...ME,'მესტიის გზა','the Mestia road',[0,2,.6,0]],
m2:['m2','უშგული','Ushguli','უშგული, შხარის ძირას','Ushguli, under Shkhara','ქვის კოშკების სოფელი დაახლოებით 2\u00a0100 მეტრზე და გასეირნება მყინვარისკენ.','A village of stone towers at about 2,100 m, and a walk towards the glacier.',...ME,'უშგული','Ushguli',[0,4,1,0]],
m3:['m3','სვანეთი','Svaneti','უკან, ქუთაისში','Back to Kutaisi','დილის ყავა მთების ხედით, მერე ხეობის გზა ქვემოთ, დასავლეთისკენ.','Morning coffee with the mountains, then the valley road down to the west.',...KU,'მესტიის გზა','the Mestia road',[0,1.4,.2,0]],
dep:['dep',...T,'გამგზავრება','You fly home','საუზმე, ბოლო საჩუქრები და მანქანა აეროპორტამდე, თქვენი რეისის დროზე.','Breakfast, last presents, and a car to the airport when your flight needs it.',null,null,null,null,[0,0,0,0]],
db:['db','ბათუმი','Batumi','გაფრენა ბათუმიდან','You fly from Batumi','კიდევ ერთხელ გაისეირნებთ ზღვის პირას და აეროპორტში მიგიყვანთ.','One more walk by the water, then we take you to the airport.',null,null,null,null,[0,0,.3,0]],
dq:['dq',...KU,'გაფრენა ქუთაისიდან','You fly from Kutaisi','აეროპორტამდე დაახლოებით ნახევარი საათია. კარამდე მიგიყვანთ.','The airport is about half an hour away. We take you to the door.',null,null,null,null,[0,0,0,0]]};
P.day=id=>window.DAYS[id]||{km:0,min:0,top:0};
const W=id=>P.X[id][11],LV=P.LV=['w','m','c','f'];
/* parts that begin and end in Tbilisi, and ways to finish in the west */
const CITY=[[],['tb'],['ck'],['mt'],['tb','ck'],['tb','mt'],['ck','mt'],['tb','ck','mt']],WINE=[[],['kd'],['k1','kr'],['k1','k2','k3']],HIGH=[[],['z1','z2'],['z1','zd','z2']],SOUTH=[[],['s1','s4','s5']],
WEST=[[[],'dep'],[['q0','b1'],'db'],[['s1','s4','q1','b1'],'db'],[['q0','m1','m2','m3'],'dq']];
P.make=(days,loves,month)=>{const m=days-2,L=LV.map(l=>loves.includes(l)),snow=[11,0,1,2].includes(month);let best=null,bs=-1e9;
  for(const[w,end]of WEST)for(const s of SOUTH)for(const h of HIGH)for(const k of WINE)for(const c of CITY){if(w.length+s.length+h.length+k.length+c.length!==m||s.length&&w[0]==='s1')continue;
    const v=['arr',...c,...k,...h,...s,...w,end],q=[0,0,0,0];let drive=0;for(const id of v){W(id).forEach((x,i)=>q[i]+=x);drive+=Math.max(0,P.day(id).min-210)/60}
    const n=L.filter(Boolean).length;let z=0;q.forEach((x,i)=>z+=Math.sqrt(x)*(L[i]?1/n:.09));z-=drive*.10;if(end!=='dep')z-=days<8?.5:.02;
    if(z>bs+1e-9){bs=z;best=v}}
  return best.map(id=>id==='zd'&&snow?'zw':id)};
/* sample prices a person: [simple and good, the best houses]; two share a room */
P.price=(v,n,month)=>{const d=v.length,car=n<4?430:n<8?590:n<17?1050:1900*Math.ceil(n/44),hi=month>3&&month<10?1:.9,one=n===1?1.7:1,r=x=>Math.round(x/50)*50;
  const base=car*d/n+(n>9?22:110/Math.sqrt(n)*1.4);return[r(base+((d-1)*140*one+(d-1)*105)*hi),r(base*1.06+((d-1)*330*one+(d-1)*170)*hi)]};
P.RATE=2.77; /* lari for one euro, National Bank of Georgia, 26 December 2026 */
})();

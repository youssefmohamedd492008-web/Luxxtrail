/* Luxe Trail - apartments. Photos come from apt-photos-1..4.txt (same folder). To add an apartment: add an entry below, and its photos to a new apt-photos-N.txt, and list N in PHOTO_FILES. */
var PHOTO_FILES=["apt-photos-1.txt","apt-photos-2.txt","apt-photos-3.txt","apt-photos-4.txt"];
var APT_IMGS={};
var BLANK="data:image/gif;base64,R0lGODlhAQABAAAAACw=";
function P(n){return APT_IMGS[n]||BLANK}
var APARTMENTS=[{
slug:"zed-west-studio",
name:{en:"Furnished studio, ZED West",ar:"ستوديو مفروش في زيد ويست"},
area:{en:"ZED West Towers, Sheikh Zayed",ar:"أبراج زيد ويست، الشيخ زايد"},
img:["apt1.jpg","apt2.jpg","apt3.jpg","apt4.jpg","apt5.jpg","apt6.jpg","apt7.jpg"],
cap:{en:["Reception","Bedroom","Dining area","Kitchen","Bathroom","Balcony view","ZED Tower Mall"],ar:["الريسبشن","أوضة النوم","السفرة","المطبخ","الحمام","إطلالة البلكونة","ZED Tower Mall"]},
facts:[
{en:"Studio for rent in ZED West towers, Sheikh Zayed.",ar:"ستوديو للإيجار في أبراج زيد ويست، الشيخ زايد."},
{en:"Hotel-style furnishing, fully furnished.",ar:"مفروش بالكامل بفرش على طراز الفنادق."},
{en:"First occupancy.",ar:"أول سكن."},
{en:"9th floor.",ar:"الدور التاسع."},
{en:"One room, bathroom, kitchen and reception.",ar:"أوضة واحدة، حمام، مطبخ وريسبشن."},
{en:"Balcony, air conditioning and a TV (as seen in the photos).",ar:"بلكونة وتكييف وشاشة تلفزيون (زي ما باين في الصور)."}
],
take:{en:"A bright, new studio that feels like a hotel room, with its own kitchen. Good for a short or long stay. Message us for dates and today's price.",ar:"ستوديو جديد ونضيف ومريح زي أوضة الفندق، وفيه مطبخ لوحده. مناسب لإقامة قصيرة أو طويلة. كلمنا نعرفك المواعيد وسعر النهاردة."}
},{
slug:"agouza-nile-apartment",
name:{en:"Nile-front apartment, Agouza",ar:"شقة على النيل في العجوزة"},
area:{en:"Agouza, directly on the Nile corniche",ar:"العجوزة، على كورنيش النيل مباشرة"},
pos:"center 80%",
rent:{en:"Daily and monthly rent",ar:"إيجار يومي وشهري"},
img:["agouza1.jpg","agouza2.jpg","agouza3.jpg","agouza4.jpg","agouza5.jpg","agouza6.jpg","agouza7.jpg","agouza8.jpg","agouza9.jpg","agouza10.jpg"],
cap:{en:["Nile and city view","Nile view","Reception","Living room","Dining room","Building entrance","Kitchen","Master bedroom","Bathroom","Terrace"],ar:["إطلالة على النيل والمدينة","إطلالة على النيل","الريسبشن","أوضة المعيشة","السفرة","مدخل العمارة","المطبخ","أوضة نوم ماستر","الحمام","التراس"]},
facts:[
{en:"Agouza, directly on the Nile corniche.",ar:"العجوزة، على كورنيش النيل مباشرة."},
{en:"Huge apartment with a direct Nile view.",ar:"شقة ضخمة بإطلالة مباشرة على النيل."},
{en:"3 master bedrooms, each with a private bathroom.",ar:"٣ غرف نوم ماستر، كل واحدة بحمامها الخاص."},
{en:"Nanny room with its own bathroom.",ar:"أوضة مربية بحمام خاص."},
{en:"Wide living room.",ar:"ريسبشن واسع."},
{en:"Large roof with a direct Nile view.",ar:"روف كبير بإطلالة مباشرة على النيل."},
{en:"Fancy building entrance.",ar:"مدخل عمارة فخم."},
{en:"Near well-known restaurants and services.",ar:"قريبة من مطاعم وخدمات معروفة."},
{en:"Available for daily and monthly rent.",ar:"متاحة إيجار يومي وإيجار شهري."}
],
take:{en:"A big family-size apartment right on the Nile, with plenty of bedrooms and bathrooms. Message us for dates and today's price.",ar:"شقة كبيرة تنفع لعيلة أو مجموعة، على النيل على طول، وفيها غرف وحمامات كتير. كلمنا نعرفك المواعيد وسعر النهاردة."}
},{
slug:"corniche-hilton-ramses-studio",
name:{en:"Hotel-style studio, Corniche El Nil",ar:"ستوديو فندقي على كورنيش النيل"},
area:{en:"Corniche El Nil, next to Hilton Ramses",ar:"كورنيش النيل، جنب فندق هيلتون رمسيس"},
rent:{en:"Special Nile price",ar:"سعر خاص على النيل"},
img:["hilton1.jpg","hilton2.jpg","hilton3.jpg","hilton4.jpg","hilton5.jpg","hilton6.jpg","hilton7.jpg"],
cap:{en:["Nile and Cairo Tower view","Living area","Bedroom","Kitchenette","Bathroom","Window view","TV area"],ar:["إطلالة على النيل وبرج القاهرة","ركن الجلسة","أوضة النوم","ركن المطبخ","الحمام","الإطلالة من الشباك","ركن التلفزيون"]},
facts:[
{en:"Hotel-style studio, modern and new.",ar:"ستوديو على طراز الفنادق، مودرن وجديد."},
{en:"A bedroom and a bathroom.",ar:"أوضة نوم وحمام."},
{en:"On Corniche El Nil street, next to the Hilton Ramses hotel.",ar:"في شارع كورنيش النيل، جنب فندق هيلتون رمسيس."},
{en:"Special Nile price.",ar:"سعر خاص على النيل."},
{en:"Kitchenette, TV and a balcony (as seen in the photos).",ar:"ركن مطبخ وتلفزيون وبلكونة (زي ما باين في الصور)."}
],
take:{en:"A new, clean studio right on the Nile, with a Nile view. Message us for dates and today's price.",ar:"ستوديو جديد ونضيف على النيل على طول، وبإطلالة على النيل. كلمنا نعرفك المواعيد وسعر النهاردة."}
},{
slug:"zed-towers-monthly",
name:{en:"Luxury apartment, ZED Towers",ar:"شقة فاخرة للإيجار الشهري في زيد تاورز"},
area:{en:"ZED Towers, Sheikh Zayed",ar:"زيد تاورز، الشيخ زايد"},
rent:{en:"Monthly rent",ar:"إيجار شهري"},
img:["zed1.jpg", "zed2.jpg", "zed3.jpg", "zed4.jpg", "zed5.jpg", "zed6.jpg", "zed7.jpg", "zed8.jpg", "zed9.jpg", "zed10.jpg", "zed11.jpg"],
cap:{en:["Living room","TV wall","Dining area","Sofa corner","Hallway","Kitchen","Kitchen","Bathroom","Second bathroom","Master bedroom","Second bedroom"],ar:["أوضة المعيشة","حيطة التلفزيون","السفرة","ركنة الصالون","الطرقة","المطبخ","المطبخ","الحمام","الحمام التاني","أوضة النوم الرئيسية","أوضة النوم التانية"]},
facts:[
{en:"Luxury apartment for monthly rent in ZED Towers, Sheikh Zayed.",ar:"شقة فاخرة للإيجار الشهري في زيد تاورز، الشيخ زايد."},
{en:"9th floor.",ar:"الدور التاسع."},
{en:"2 bedrooms and 2 bathrooms.",ar:"أوضتين نوم و٢ حمام."},
{en:"Prime spot inside the compound, with a nice view.",ar:"موقع مميز جوه الكمبوند وإطلالة حلوة."},
{en:"Quiet and private.",ar:"هادية وخصوصية."},
{en:"Suitable for families.",ar:"مناسبة للعائلات."},
{en:"Close to services.",ar:"قريبة من الخدمات."}
],
take:{en:"A quiet, comfortable family apartment on the 9th floor. Message us for dates and today's price.",ar:"شقة هادية ومريحة للعيلة في الدور التاسع. كلمنا نعرفك المواعيد وسعر النهاردة."}
}];

(function(){
var st=document.createElement('style');
st.textContent='.tag{position:absolute;top:12px;inset-inline-start:12px;background:rgba(17,17,17,.75);color:#d4af37;padding:4px 12px;border-radius:999px;font-size:13px}.pr{font-weight:600;color:#111!important}.gal{display:grid;gap:12px;grid-template-columns:1fr}.gal figure{margin:0}.gal img{display:block;width:100%;height:auto;border-radius:16px;background:#eee}.gal figcaption{font-size:13px;color:#666;margin-top:4px}@media(min-width:768px){.gal{grid-template-columns:repeat(3,1fr)}}';
document.head.appendChild(st);
})();
var APT_META={
"zed-west-studio":{zone:"zayed",rooms:{en:"Studio · 1 bath",ar:"ستوديو · ١ حمام"}},
"agouza-nile-apartment":{zone:"nile",rooms:{en:"3 bed + nanny room · 4 bath",ar:"٣ نوم + أوضة مربية · ٤ حمام"}},
"corniche-hilton-ramses-studio":{zone:"nile",rooms:{en:"Studio · 1 bath",ar:"ستوديو · ١ حمام"}},
"zed-towers-monthly":{zone:"zayed",rooms:{en:"2 bed · 2 bath",ar:"٢ نوم · ٢ حمام"}}
};
var APT_ZONES=[["zayed",{en:"Zayed",ar:"زايد"}],["zamalek",{en:"Zamalek",ar:"الزمالك"}],["nile",{en:"On the Nile",ar:"على النيل"}]];
var azone="all";
function aptRooms(a){var m=APT_META[a.slug];return m?m.rooms[lang]:""}
function aptByslug(s){return APARTMENTS.filter(function(a){return a.slug===s})[0]}
function aptCard(a,i){
  var x=t(),u='#/apartment/'+a.slug,n=a.name[lang];
  return '<article class="card" style="animation-delay:'+i*110+'ms"><a class="img" href="'+u+'"><img src="'+P(a.img[0])+'" alt="'+esc(n)+'" loading="lazy"'+(a.pos?' style="object-position:'+a.pos+'"':'')+'><span class="tag">'+(lang=='ar'?'للإيجار':'For rent')+'</span></a>'+
  '<div class="body"><h3><a href="'+u+'">'+esc(n)+'</a></h3><p>'+esc(a.area[lang])+'</p>'+(aptRooms(a)?'<p class="rooms">'+esc(aptRooms(a))+'</p>':'')+(a.rent?'<p>'+esc(a.rent[lang])+'</p>':'')+'<p class="pr">'+x.askPrice+'</p>'+
  '<button type="button" class="book" data-book="'+esc(n)+'">'+x.bookWa+'</button><a class="dlink" href="'+u+'">'+x.details+'</a></div></article>';
}
function apartments(){
  var x=t(),used=APARTMENTS.map(function(a){return(APT_META[a.slug]||{}).zone}),
  zs=APT_ZONES.filter(function(z){return used.indexOf(z[0])>-1});
  if(azone!='all'&&used.indexOf(azone)<0)azone='all';
  var list=APARTMENTS.filter(function(a){return azone=='all'||(APT_META[a.slug]||{}).zone==azone});
  var chips='<div class="fg achips"><button type="button" class="chip" data-azone="all" aria-pressed="'+(azone=='all')+'">'+(lang=='ar'?'الكل':'All')+'</button>'+zs.map(function(z){return'<button type="button" class="chip" data-azone="'+z[0]+'" aria-pressed="'+(azone==z[0])+'">'+z[1][lang]+'</button>'}).join('')+'</div>';
  return title(x.tApts)+group(x.apartments,'<div class="filters">'+typeChips('a')+chips+'</div><p>'+x.aptP+'</p>'+
  (list.length?'<div class="grid">'+list.map(aptCard).join('')+'</div>':''));
}
function gallery(items,pos){
  var N=items.length;
  return '<div class="gwrap" data-n="'+N+'"><div class="gs" tabindex="0">'+items.map(function(it,i){return'<figure><img src="'+it.s+'" alt="'+esc(it.a||it.c||'')+'"'+(i?' loading="lazy"':'')+(pos?' style="object-position:'+pos+'"':'')+'>'+(it.c?'<figcaption>'+esc(it.c)+'</figcaption>':'')+'</figure>'}).join('')+'</div>'+
  (N>1?'<span class="gcount">1 / '+N+'</span><button type="button" class="gnav gprev" data-g="-1" aria-label="Previous">‹</button><button type="button" class="gnav gnext" data-g="1" aria-label="Next">›</button>'+
  '<div class="gdots">'+items.map(function(it,i){return'<i'+(i?'':' class="on"')+'></i>'}).join('')+'</div>':'')+'</div>';
}
function aptGallery(a){return gallery(a.img.map(function(s,i){return{s:P(s),c:a.cap[lang][i]}}),a.pos)}
/* Hotel galleries: HOTEL_EXTRA[slug]=[{img:"https://...jpg",alt:"short English description",credit:"CC BY-SA 4.0, Author, via Wikimedia Commons"}]. With none, the hotel shows its one photo. */
var HOTEL_EXTRA={
"nile-ritz-carlton": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Nile_Ritz_Carlton_%282%29.jpg?width=900",
"alt": "The Nile Ritz-Carlton facade",
"credit": "Mohamed Ouda, CC BY-SA 4.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Nile_%26_Ritz_Carlton_%28Ex_Nile_Hilton%29_%2810713994736%29.jpg?width=900",
"alt": "The Nile Ritz-Carlton seen from the Nile",
"credit": "Mark Muehlhaeusler, CC BY 2.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Former_Nile_Hilton_Hotel_Cairo_Egypt_June_2010.jpg?width=900",
"alt": "The hotel building from the gardens",
"credit": "Miłośnik Podróży, CC BY-SA 4.0, via Wikimedia Commons"
}
],
"fairmont-nile-city": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/NileCityTowers.JPG?width=900",
"alt": "Fairmont Nile City towers at night",
"credit": "CaiEg, public domain, via Wikimedia Commons"
}
],
"sofitel-nile-el-gezirah": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/El_Gezirah_Hotel%2C_Cairo_%282398217835%29.jpg?width=900",
"alt": "Sofitel Cairo tower with Cairo Tower behind",
"credit": "air babble, CC BY 2.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cairo%2C_Nile_River%2C_Gezira_Island%2C_Egypt.jpg?width=900",
"alt": "Sofitel tower on Gezira Island from the Nile",
"credit": "Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons"
}
],
"cairo-marriott": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cairo_Marriott_Hotel_-_Zamalek-4508868160.jpg?width=900",
"alt": "Cairo Marriott palace courtyard",
"credit": "flyvancity, CC BY-SA 2.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cairo_Marriott_Hotel.jpg?width=900",
"alt": "Cairo Marriott palace arcades",
"credit": "timsdad, CC BY-SA 3.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cairo_Marriott_Hotel_Zamelek_Tower.jpg?width=900",
"alt": "Cairo Marriott tower and palace",
"credit": "timsdad, CC BY-SA 3.0, via Wikimedia Commons"
}
],
"ramses-hilton": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/6th_October_Bridge_and_Ramses_Hilton.jpeg?width=900",
"alt": "Ramses Hilton and 6th October Bridge at sunset",
"credit": "E. E. Blum, CC BY-SA 3.0, via Wikimedia Commons"
},
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/6_October_Bridge_and_Ramses_Hilton_at_night-Cairo.JPG?width=900",
"alt": "Ramses Hilton and 6th October Bridge at night",
"credit": "Faris knight, CC BY-SA 3.0, via Wikimedia Commons"
}
],
"hilton-grand-nile": [
{
"img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cairo_-_Garden_City_-_Hyatt_from_the_Nile.JPG?width=900",
"alt": "Grand Nile tower from the Nile",
"credit": "Daniel Mayer, CC BY-SA 4.0, via Wikimedia Commons"
}
]
};
var _detail=detail;
detail=function(h){
  var out=_detail(h),ex=HOTEL_EXTRA[h.slug]||[];
  var items=[{s:h.img,a:h.alt}].concat(ex.map(function(e){return{s:e.img,a:e.alt}}));
  out=out.replace(/<div class="dhero">[\s\S]*?<\/div>/,function(){return gallery(items)});
  if(ex.length){var cr=ex.map(function(e){return e.credit}).filter(Boolean).join('; ');if(cr)out=out.replace('.</p><a class="more" href="#/hotels">','; '+esc(cr)+'.</p><a class="more" href="#/hotels">')}
  return out;
};
function aptDetail(a){
  var x=t(),n=a.name[lang];
  return '<div class="title"><h1>'+esc(n)+'</h1><p>'+esc(a.area[lang])+'</p></div>'+aptGallery(a)+
  '<div class="dcta"><button type="button" class="cta" data-book="'+esc(n)+'">'+x.bookWa+'</button><span>'+x.askPrice+'. '+(lang=='ar'?'السعر بيتغير، كلمنا على واتساب.':'Prices change, message us on WhatsApp.')+'</span></div>'+
  group(lang=='ar'?'عن الشقة':'About this apartment','<ul class="facts">'+a.facts.map(function(f){return'<li>'+f[lang]+'</li>'}).join('')+'</ul>')+
  group(lang=='ar'?'رأينا':'Our take','<p>'+a.take[lang]+'</p>')+
  '<a class="more" href="#/apartments">← '+(lang=='ar'?'كل الشقق':'All apartments')+'</a>';
}
function render(){
  var p=(location.hash||'#/').slice(2),x=t(),body,m=p.match(/^hotel\/(.+)$/),h=m&&byslug(m[1]),m2=p.match(/^apartment\/(.+)$/),a=m2&&aptByslug(m2[1]);
  body=a?aptDetail(a):h?detail(h):p=='hotels'?hotels():p=='apartments'?apartments():p=='contact'?contact():home();
  document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';
  document.getElementById('app').innerHTML='<div class="card-wrap">'+nav()+body+socials()+'<p class="closing">'+x.closing+'</p></div>';
  document.getElementById('fab').innerHTML='💬 '+x.wBar;
  window.scrollTo(0,0);
}
function dlgHtml(){
  var x=t(),today=new Date().toISOString().slice(0,10);
  var names=HOTELS.map(function(h){return h.name}).concat(APARTMENTS.map(function(a){return a.name[lang]}));
  return '<div class="panel"><h2>'+x.wTitle+'</h2><label>'+(lang=='ar'?'الفندق أو الشقة':'Hotel or apartment')+'<select id="bh"><option value="">'+x.wAny+'</option>'+names.map(function(n){return'<option'+(n==B.hotel?' selected':'')+'>'+esc(n)+'</option>'}).join('')+'</select></label>'+
  '<label>'+x.wName+'<input id="bn" type="text" autocomplete="name" value="'+esc(B.name)+'"></label><div class="row2"><label>'+x.wIn+'<input id="bd" type="date" min="'+today+'" value="'+B.inD+'"></label>'+
  '<label>'+x.wNights+'<input id="bk" type="number" min="1" max="90" step="1" inputmode="numeric" value="'+B.nights+'"></label></div><p class="note">'+x.wNote+'</p>'+
  '<div class="acts"><a id="bs" class="cta" target="_blank" rel="noopener">'+x.wSend+'</a><button type="button" class="close" data-close="1">'+x.wClose+'</button></div></div>';
}
var FEATURED_APTS=["zed-west-studio","zed-towers-monthly"];
var _home=home;
home=function(){
  var h=_home(),x=t(),f=FEATURED_APTS.map(aptByslug).filter(Boolean),ar=lang=='ar';
  var sec=f.length?group(ar?'شقق مميزة':'Featured apartments','<div class="grid">'+f.map(aptCard).join('')+'</div><a class="more" href="#/apartments">'+(ar?'شوف كل الشقق':'See all apartments')+'</a>'):'';
  sec+=group(ar?'عنّا':'About us','<div class="about"><p>'+(ar?'Luxe Trail بتساعدك تحجز فندق أو شقة في القاهرة بسهولة. اختار اللي يعجبك وابعتلنا على واتساب، وإحنا نظبطلك الباقي. بنقولك سعر النهارده بالظبط، وبنرد بسرعة.':'Luxe Trail helps you book a hotel or an apartment in Cairo easily. Pick what you like and message us on WhatsApp, and we sort out the rest. We tell you today\'s exact price, and we reply fast.')+'</p><button type="button" class="book" data-book="">'+x.bookWa+'</button></div>');
  var w=h.indexOf('<div class="why">'),i=w<0?-1:h.lastIndexOf('<section class="grp">',w);
  if(i<0)return h+sec;
  var j=h.indexOf('</section>',w);j=j<0?h.length:j+10;
  return h.slice(0,i)+sec+h.slice(j);
};

(function(){
var st=document.createElement('style');
st.textContent='.rooms{display:inline-block;justify-self:start;font-size:13.5px;font-weight:600;padding:3px 12px;border-radius:999px;border:1px solid rgba(110,168,255,.4);color:#8fb4ff}.achips{display:flex;flex-wrap:wrap;gap:8px}.about{padding:20px 18px;border-radius:24px;border:1px solid rgba(110,168,255,.35);background:linear-gradient(160deg,#0e1a3a,#080e1f);display:grid;gap:14px}.about p{margin:0;font-size:16.5px;line-height:1.9;color:#e8edf8}'+
'.gwrap{position:relative;margin-bottom:14px}.gs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;border-radius:20px;gap:0}.gs::-webkit-scrollbar{display:none}'+
'.gs figure{margin:0;flex:0 0 100%;scroll-snap-align:center;position:relative}.gs img{display:block;width:100%;height:300px;object-fit:cover;background:#0b1224}'+
'.gs figcaption{position:absolute;inset-inline:0;bottom:0;padding:26px 14px 30px;font-size:13.5px;color:#fff;background:linear-gradient(transparent,rgba(3,6,13,.85))}'+
'.gcount{position:absolute;top:12px;inset-inline-end:12px;background:rgba(3,6,13,.7);color:#fff;font-size:12.5px;padding:3px 10px;border-radius:999px;direction:ltr}'+
'.gnav{position:absolute;top:50%;margin-top:-20px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(3,6,13,.6);color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 0 3px}.gprev{left:10px}.gnext{right:10px}'+
'.gdots{position:absolute;bottom:10px;left:0;right:0;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;padding:0 14px}.gdots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.45);transition:all .25s}.gdots i.on{width:20px;border-radius:4px;background:#4f8cff}'+
'@media(min-width:768px){.gs img{height:460px}}';
document.head.appendChild(st);
function gi(w){var s=w.querySelector('.gs');return Math.round(Math.abs(s.scrollLeft)/s.clientWidth)}
document.addEventListener('scroll',function(e){var s=e.target;if(!s||!s.classList||!s.classList.contains('gs'))return;var w=s.parentNode,i=gi(w),d=w.querySelectorAll('.gdots i');
  for(var k=0;k<d.length;k++)d[k].className=k==i?'on':'';w.querySelector('.gcount').textContent=(i+1)+' / '+w.getAttribute('data-n')},true);
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-azone]');if(c){azone=c.getAttribute('data-azone');render();return}
  var g=e.target.closest('[data-g]');if(g){var w=g.parentNode,s=w.querySelector('.gs'),n=+w.getAttribute('data-n'),rtl=document.documentElement.dir=='rtl',i=Math.max(0,Math.min(n-1,gi(w)+(+g.getAttribute('data-g'))*(rtl?-1:1)));
    s.scrollTo({left:(rtl?-1:1)*i*s.clientWidth,behavior:'smooth'})}
});
})();

(function(){
var KEY='lt-theme';
function cur(){try{return localStorage.getItem(KEY)=='light'?'light':'dark'}catch(e){return 'dark'}}
document.documentElement.setAttribute('data-theme',cur());
var _r2=render;
render=function(){_r2();var n=document.querySelector('.topbar');if(!n||n.querySelector('.tbtn'))return;
  var b=document.createElement('button');b.type='button';b.className='tbtn';b.setAttribute('aria-label','Light / dark');
  b.innerHTML='<svg class="su" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3M4.8 4.8l2.1 2.1M17.1 17.1l2.1 2.1M4.8 19.2l2.1-2.1M17.1 6.9l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg><svg class="mo" viewBox="0 0 24 24"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5 8.9 8.9 0 1 0 20.5 14.6z"/></svg>';
  var l=n.querySelector('.lang');n.insertBefore(b,l)};
document.addEventListener('click',function(e){if(!e.target.closest('.tbtn'))return;var t=cur()=='light'?'dark':'light';try{localStorage.setItem(KEY,t)}catch(x){}document.documentElement.setAttribute('data-theme',t)});
})();
render();
Promise.all(PHOTO_FILES.map(function(f){return fetch(f).then(function(r){return r.json()}).catch(function(){return{}})})).then(function(l){l.forEach(function(d){Object.assign(APT_IMGS,d)});render()});


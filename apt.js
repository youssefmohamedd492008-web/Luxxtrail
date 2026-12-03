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
function aptByslug(s){return APARTMENTS.filter(function(a){return a.slug===s})[0]}
function aptCard(a,i){
  var x=t(),u='#/apartment/'+a.slug,n=a.name[lang];
  return '<article class="card" style="animation-delay:'+i*110+'ms"><a class="img" href="'+u+'"><img src="'+P(a.img[0])+'" alt="'+esc(n)+'" loading="lazy"'+(a.pos?' style="object-position:'+a.pos+'"':'')+'><span class="tag">'+(lang=='ar'?'للإيجار':'For rent')+'</span></a>'+
  '<div class="body"><h3><a href="'+u+'">'+esc(n)+'</a></h3><p>'+esc(a.area[lang])+'</p>'+(a.rent?'<p>'+esc(a.rent[lang])+'</p>':'')+'<p class="pr">'+x.askPrice+'</p>'+
  '<button type="button" class="book" data-book="'+esc(n)+'">'+x.bookWa+'</button><a class="dlink" href="'+u+'">'+x.details+'</a></div></article>';
}
function apartments(){
  var x=t();
  return title(x.tApts)+group(x.apartments,'<div class="filters">'+typeChips('a')+'</div><p>'+x.aptP+'</p>'+
  (APARTMENTS.length?'<div class="grid">'+APARTMENTS.map(aptCard).join('')+'</div>':''));
}
function aptDetail(a){
  var x=t(),n=a.name[lang];
  return '<div class="title"><h1>'+esc(n)+'</h1><p>'+esc(a.area[lang])+'</p></div><div class="dhero"><img src="'+P(a.img[0])+'" alt="'+esc(n)+'"></div>'+
  '<div class="dcta"><button type="button" class="cta" data-book="'+esc(n)+'">'+x.bookWa+'</button><span>'+x.askPrice+'. '+(lang=='ar'?'السعر بيتغير، كلمنا على واتساب.':'Prices change, message us on WhatsApp.')+'</span></div>'+
  group(lang=='ar'?'عن الشقة':'About this apartment','<ul class="facts">'+a.facts.map(function(f){return'<li>'+f[lang]+'</li>'}).join('')+'</ul>')+
  group(lang=='ar'?'الصور':'Photos','<div class="gal">'+a.img.map(function(s,i){if(!i)return"";return'<figure><img src="'+P(s)+'" alt="'+esc(a.cap[lang][i])+'" loading="lazy"><figcaption>'+esc(a.cap[lang][i])+'</figcaption></figure>'}).join('')+'</div>')+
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
render();
Promise.all(PHOTO_FILES.map(function(f){return fetch(f).then(function(r){return r.json()}).catch(function(){return{}})})).then(function(l){l.forEach(function(d){Object.assign(APT_IMGS,d)});render()});


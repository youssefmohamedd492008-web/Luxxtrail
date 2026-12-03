var lang='en';try{lang=localStorage.getItem('lt-lang')==='ar'?'ar':'en'}catch(e){}
var B={hotel:'',name:'',inD:'',nights:'1'};
var zone='all';
function t(){return T[lang]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function wa(x){return'https://wa.me/'+PHONE+'?text='+encodeURIComponent(x)}
function ready(){return B.name.trim()&&B.inD&&Number(B.nights)>=1}
function bookLink(){return wa(t().msg(B.hotel,B.name.trim(),B.inD,String(Math.floor(Number(B.nights)))))}
function byslug(s){return HOTELS.filter(function(h){return h.slug===s})[0]}
function card(h,i){
  var x=t(),u='#/hotel/'+h.slug;
  return '<article class="card" style="animation-delay:'+i*110+'ms"><a class="img" href="'+u+'"><img src="'+h.img+'" alt="'+esc(h.alt)+'" loading="lazy"><span class="star">★★★★★</span></a>'+
  '<div class="body"><h3 dir="ltr"><a href="'+u+'">'+esc(h.name)+'</a></h3><p>'+h.area[lang]+(lang=='en'?', Cairo':'، القاهرة')+'</p>'+
  '<button type="button" class="book" data-book="'+esc(h.name)+'">'+x.bookWa+'</button><a class="dlink" href="'+u+'">'+x.details+'</a></div></article>';
}
function title(a){return '<div class="title"><h1>'+a[0]+'</h1><p>'+a[1]+'</p></div>'}
function group(l,inner){return '<section class="grp"><h2>'+l+'</h2>'+inner+'</section>'}
function home(){
  var x=t();
  return '<div class="hero"><div class="hero-in"><h1>'+x.heroH[0]+'<br>'+x.heroH[1]+'</h1><p>'+x.heroP+'</p><button type="button" class="cta" data-book="">'+x.bookWa+'</button></div></div>'+
  group(x.featured,'<div class="grid">'+HOTELS.slice(0,3).map(card).join('')+'</div><a class="more" href="#/hotels">'+x.seeAll+'</a>')+
  group(x.whyTitle,'<div class="why">'+[x.why1,x.why2,x.why3].map(function(w){return'<div><b>'+w[0]+'</b><span>'+w[1]+'</span></div>'}).join('')+'</div>');
}
function typeChips(cur){
  var x=t();
  return '<div class="fg"><span class="fl">'+x.filterType+'</span><a class="chip" aria-pressed="'+(cur=='h')+'" href="#/hotels">'+x.hotels+'</a><a class="chip" aria-pressed="'+(cur=='a')+'" href="#/apartments">'+x.apartments+'</a></div>';
}
function hotels(){
  var x=t(),list=HOTELS.filter(function(h){return zone=='all'||h.zone==zone});
  var chips='<button type="button" class="chip" data-zone="all" aria-pressed="'+(zone=='all')+'">'+x.filterAll+'</button>'+ZONES.map(function(z){return'<button type="button" class="chip" data-zone="'+z+'" aria-pressed="'+(zone==z)+'">'+x.zone[z]+'</button>'}).join('');
  return title(x.tHotels)+group(x.allHotels,'<div class="filters">'+typeChips('h')+'<div class="fg"><span class="fl">'+x.filterArea+'</span>'+chips+'</div><div class="fc" role="status">'+x.showing(list.length,HOTELS.length)+(zone!='all'?' <button type="button" class="reset" data-zone="all">'+x.reset+'</button>':'')+'</div></div>'+
  (list.length?'<div class="grid">'+list.map(card).join('')+'</div>':'<p>'+x.noMatch+'</p>'))+
  '<p class="cap">'+x.photosVia+': '+HOTELS.map(function(h){return esc(h.name)+': '+h.credit}).join('. ')+'.</p>';
}
function apartments(){
  var x=t();
  var l=APARTMENTS.length?'<ul class="facts">'+APARTMENTS.map(function(a){return'<li><b>'+esc(a.name)+'</b>'+(a.area?' - '+esc(a.area):'')+(a.note?'. '+esc(a.note):'')+'</li>'}).join('')+'</ul>':'';
  return title(x.tApts)+group(x.apartments,'<div class="filters">'+typeChips('a')+'</div><p>'+x.aptP+'</p>'+l);
}

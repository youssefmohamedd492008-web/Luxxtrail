function detail(h){
  var x=t(),d=h,q=encodeURIComponent(h.name+', '+d.address.en);
  return '<div class="title"><h1 dir="ltr">'+esc(h.name)+'</h1><p>'+h.area[lang]+'</p></div><div class="dhero"><img src="'+h.img+'" alt="'+esc(h.alt)+'"></div>'+
  '<div class="dcta"><button type="button" class="cta" data-book="'+esc(h.name)+'">'+x.bookWa+'</button><span>'+x.hNote+'</span></div>'+
  group(x.hFacts,'<ul class="facts">'+d.facts.map(function(f){return'<li>'+f[lang]+'</li>'}).join('')+'</ul>')+
  group(x.address,'<p>'+d.address[lang]+'</p><a class="dlink" href="https://www.google.com/maps/search/?api=1&query='+q+'" target="_blank" rel="noopener">'+x.mapLink+' ↗</a>')+
  group(x.take,'<p>'+d.take[lang]+'</p>')+
  group(x.hNearby,'<ul class="facts">'+d.nearby.map(function(f){return'<li>'+f[lang]+'</li>'}).join('')+'</ul>')+
  '<p class="cap">'+x.hSources+': '+d.sources.map(function(s){return'<a href="'+s.url+'" target="_blank" rel="noopener" dir="ltr">'+esc(s.label)+'</a>'}).join(' · ')+'. '+h.credit+'.</p><a class="more" href="#/hotels">← '+x.back+'</a>';
}
function contact(){
  var x=t();
  return title(x.tContact)+group(x.contact,'<p>'+x.contactP+'</p><a class="cta dark" href="'+wa(x.contactMsg)+'" target="_blank" rel="noopener">'+x.chat+'</a>')+
  group(x.reqTitle,'<div class="req"><label>'+x.reqArea+'<select id="ra"><option value="">'+x.reqAny+'</option>'+ZONES.map(function(z){return'<option>'+x.zone[z]+'</option>'}).join('')+'</select></label>'+
  '<label>'+x.reqPeople+'<input id="rp" type="number" min="1" max="20" inputmode="numeric"></label><label>'+x.reqBudget+'<input id="rb" type="number" min="0" inputmode="numeric"></label>'+
  '<a id="rsend" class="cta dark" target="_blank" rel="noopener" href="#">'+x.reqSend+'</a></div>');
}
function socials(){
  var x=t();
  return '<div class="social"><span>'+x.follow+'</span>'+(SOCIAL.tiktok?'<a href="'+SOCIAL.tiktok+'" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M16.6 3c.3 2.3 1.7 3.8 4 4v3.2c-1.4 0-2.7-.4-4-1.2v6.1A5.8 5.8 0 1 1 10.8 9v3.3a2.6 2.6 0 1 0 2.6 2.6V3z"/></svg></a>':'')+'</div>';
}
function nav(){
  var x=t(),p=location.hash||'#/';
  function a(h,l){return'<a href="'+h+'"'+(p==h||(h!='#/'&&p.indexOf(h)==0)?' aria-current="page"':'')+'>'+l+'</a>'}
  return '<nav class="topbar"><a class="brand" href="#/"><img src="'+LOGO+'" alt="Luxe Trail"><span class="logo" dir="ltr">LUXE <span>TRAIL</span></span></a><div class="links">'+a('#/',x.home)+a('#/hotels',x.hotels)+a('#/apartments',x.apartments)+a('#/contact',x.contact)+'</div><button type="button" class="lang" data-lang="1">'+x.lang+'</button><button type="button" class="topbook" data-book="">'+x.bookNow+'</button></nav>';
}
function render(){
  var p=(location.hash||'#/').slice(2),x=t(),body,m=p.match(/^hotel\/(.+)$/),h=m&&byslug(m[1]);
  body=h?detail(h):p=='hotels'?hotels():p=='apartments'?apartments():p=='contact'?contact():home();
  document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';
  document.getElementById('app').innerHTML='<div class="card-wrap">'+nav()+body+socials()+'<p class="closing">'+x.closing+'</p></div>';
  document.getElementById('fab').innerHTML='💬 '+x.wBar;
  window.scrollTo(0,0);
}

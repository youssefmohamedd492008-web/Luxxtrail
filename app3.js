function dlgHtml(){
  var x=t(),today=new Date().toISOString().slice(0,10);
  return '<div class="panel"><h2>'+x.wTitle+'</h2><label>'+x.wHotel+'<select id="bh"><option value="">'+x.wAny+'</option>'+HOTELS.map(function(h){return'<option'+(h.name==B.hotel?' selected':'')+'>'+esc(h.name)+'</option>'}).join('')+'</select></label>'+
  '<label>'+x.wName+'<input id="bn" type="text" autocomplete="name" value="'+esc(B.name)+'"></label><div class="row2"><label>'+x.wIn+'<input id="bd" type="date" min="'+today+'" value="'+B.inD+'"></label>'+
  '<label>'+x.wNights+'<input id="bk" type="number" min="1" max="90" step="1" inputmode="numeric" value="'+B.nights+'"></label></div><p class="note">'+x.wNote+'</p>'+
  '<div class="acts"><a id="bs" class="cta" target="_blank" rel="noopener">'+x.wSend+'</a><button type="button" class="close" data-close="1">'+x.wClose+'</button></div></div>';
}
function upd(){var a=document.getElementById('bs');if(!a)return;if(ready()){a.href=bookLink();a.classList.remove('off')}else{a.removeAttribute('href');a.classList.add('off')}}
function openBook(n){
  if(n!==null&&n!==undefined&&n!=='')B.hotel=n;
  var d=document.getElementById('dlg');d.innerHTML=dlgHtml();upd();
  if(d.showModal)d.showModal();else d.setAttribute('open','');
}
function reqUpd(){
  var a=document.getElementById('rsend');if(!a)return;
  a.href=wa(t().reqMsg(document.getElementById('ra').value,document.getElementById('rp').value,document.getElementById('rb').value));
}
document.addEventListener('click',function(e){
  var el=e.target.closest('[data-book],[data-zone],[data-lang],[data-close],#fab');if(!el)return;
  if(el.id=='fab')return openBook('');
  if(el.hasAttribute('data-book'))return openBook(el.getAttribute('data-book'));
  if(el.hasAttribute('data-zone')){zone=el.getAttribute('data-zone');return render()}
  if(el.hasAttribute('data-lang')){lang=lang=='en'?'ar':'en';try{localStorage.setItem('lt-lang',lang)}catch(x){}return render()}
  if(el.hasAttribute('data-close')){var d=document.getElementById('dlg');d.close?d.close():d.removeAttribute('open')}
});
document.addEventListener('input',function(e){
  var i=e.target.id;
  if(i=='bh')B.hotel=e.target.value;else if(i=='bn')B.name=e.target.value;else if(i=='bd')B.inD=e.target.value;else if(i=='bk')B.nights=e.target.value;
  if(i&&i.charAt(0)=='b')upd();else if(i=='ra'||i=='rp'||i=='rb')reqUpd();
});
document.addEventListener('change',function(e){if(e.target.id=='ra'||e.target.id=='rp'||e.target.id=='rb')reqUpd()});
document.addEventListener('click',function(e){var a=e.target.closest('#bs');if(a&&!a.getAttribute('href'))e.preventDefault();else if(a){setTimeout(function(){var d=document.getElementById('dlg');d.close&&d.close()},50)}});
window.addEventListener('hashchange',function(){render();reqUpd()});
render();reqUpd();

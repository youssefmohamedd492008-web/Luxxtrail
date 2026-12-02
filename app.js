var WHATSAPP = "201024023511";
function waLink(t){return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t);}
var HOTELS = [
 {name:"The Nile Ritz-Carlton, Cairo",area:"Tahrir Square, Downtown",img:"img/ritz.jpg",credit:"CC0, via Wikimedia Commons"},
 {name:"Fairmont Nile City",area:"Nile City Towers, Corniche",img:"img/fairmont.jpg",credit:"OmarMFaroukk, CC0, via Wikimedia Commons"},
 {name:"Sofitel Cairo Nile El Gezirah",area:"Gezira Island, Zamalek",img:"img/sofitel.jpg",credit:"MusikAnimal, CC BY-SA 4.0, via Wikimedia Commons"},
 {name:"Cairo Marriott Hotel & Omar Khayyam Casino",area:"Zamalek",img:"img/marriott.jpg",credit:"flyvancity, CC BY-SA 2.0, via Wikimedia Commons"},
 {name:"Ramses Hilton",area:"Corniche El Nil, Downtown",img:"img/ramses.jpg",credit:"Marsupium, CC BY-SA 4.0, via Wikimedia Commons"},
 {name:"Hilton Cairo Grand Nile",area:"Corniche El Nil, Garden City",img:"img/grandnile.jpg",credit:"CC BY 2.0, via Wikimedia Commons"}
];
function card(h,i){
  return '<article class="card" style="animation-delay:'+(i*110)+'ms"><div class="imgw"><img loading="lazy" src="'+h.img+'" alt="'+h.name+'"><span class="stars">★★★★★</span></div><div class="cb"><h3>'+h.name+'</h3><p>'+h.area+', Cairo</p><a class="book" target="_blank" rel="noopener" href="'+waLink("Hello, I want to book "+h.name+" in Cairo.")+'">Book on WhatsApp</a></div></article>';
}
function render(id,n){var b=document.getElementById(id);if(b)b.innerHTML=HOTELS.slice(0,n||99).map(card).join("");}
function credits(id){var b=document.getElementById(id);if(b)b.textContent="Photos via Wikimedia Commons: "+HOTELS.map(function(h){return h.name+": "+h.credit}).join(". ")+".";}
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.getAttribute("data-wa"));a.target="_blank";a.rel="noopener";});
  var p=location.pathname.split("/").pop()||"index.html";
  document.querySelectorAll(".links a").forEach(function(a){if(a.getAttribute("href")===p)a.classList.add("on");});
});

/* أطلس جدة الشامل 1430هـ — خريطة متصلة مربوطة بالإحداثيات
   البلاطات مولّدة من 35 لوحة أصلية (6533×4094) بعد ربطها بشبكة UTM 37N المطبوعة عليها والتحقق من تطابق الحواف. */
(function(){
"use strict";
var $=function(s){return document.querySelector(s);};
var NATIVE=3.45; // م/بكسل في اللوحات الأصلية
var BOUNDS=L.latLngBounds([20.935,38.92],[22.355,39.545]);
var map=L.map("map",{zoomControl:true,minZoom:9,maxZoom:18,maxBounds:BOUNDS.pad(.3),zoomSnap:.5,attributionControl:true}).setView([21.54,39.17],11);
map.attributionControl.setPrefix(false);
var base=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
var atlas=L.tileLayer("img/atlas1430/tiles/{z}/{x}/{y}.webp?d=aea2",{minZoom:9,maxNativeZoom:16,maxZoom:18,bounds:BOUNDS,opacity:.85,attribution:"أطلس المخطط المحلي لجدة 1430هـ — أمانة محافظة جدة",errorTileUrl:"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="}).addTo(map);
var grid=L.layerGroup(), PANELS=[], marker=null;

fetch("assets/atlas1430-panels.json?v=1797269373").then(function(r){return r.json();}).then(function(P){
  PANELS=P;
  P.forEach(function(p){
    L.polygon(p.poly,{color:"#F07F2C",weight:1.5,fill:false,dashArray:"6 4",interactive:false}).addTo(grid);
    var c=L.polygon(p.poly).getBounds().getCenter();
    L.tooltip({permanent:true,direction:"center",className:"sheet-lbl"}).setLatLng(c).setContent(label(p)).addTo(grid);
  });
  route();
});
function label(p){ return p.n==="0000"?"لوحة 0":"لوحة \u2066"+p.n.replace(/_\d+$/,"").replace(/-/g,"–")+"\u2069"; }
/* اللوحات مطبوعة على مرجع عين العبد 1970 (EPSG:20437)؛ الفرق عن WGS84 في جدة ثابت تقريباً: +93.4 م شرقاً و−9.0 م شمالاً (تحويل EPSG «Ain el Abd to WGS 84 (2)»، دقته نحو 18 م)، ثم تصحيح تجريبي 100 م غرباً من نقاط مقارنة مع OpenStreetMap */
function panelAt(lat,lng){ var u=UTM.toUTM(lat,lng,37), E=u.E+93.4+100, N=u.N-9.0; for(var i=0;i<PANELS.length;i++){ var p=PANELS[i]; if(E>=p.E&&E<p.E+16000&&N<=p.N&&N>p.N-12000) return p; } return null; }

/* ===== مؤشر الدقة ===== */
function zlbl(){ var c=map.getCenter(), m=156543.034*Math.cos(c.lat*Math.PI/180)/Math.pow(2,map.getZoom()), r=NATIVE/m*100, el=$("#zlbl");
  el.textContent="مقياس العرض ≈ "+Math.round(r)+"% من دقة اللوحة الأصلية"+(r>110?" · تكبير رقمي":""); el.classList.toggle("over",r>110); }
map.on("zoomend moveend",function(){ zlbl(); hash(); }); zlbl();

/* ===== التحكم بالطبقات ===== */
$("#op").addEventListener("input",function(){ atlas.setOpacity(this.value/100); $("#opv").textContent=this.value+"%"; hash(); });
$("#lyA").onchange=function(){ this.checked?atlas.addTo(map):map.removeLayer(atlas); };
$("#lyB").onchange=function(){ this.checked?base.addTo(map):map.removeLayer(base); };
$("#lyG").onchange=function(){ this.checked?grid.addTo(map):map.removeLayer(grid); };
document.querySelectorAll(".tabs button").forEach(function(b){ b.onclick=function(){ tab(b.dataset.t); }; });
function tab(t){ document.querySelectorAll(".tabs button").forEach(function(x){ x.classList.toggle("on",x.dataset.t===t); }); document.querySelectorAll("[data-p]").forEach(function(s){ s.hidden=s.dataset.p!==t; }); }
$("#tgl").onclick=function(){ $("#panel").classList.toggle("open"); };
function openPanel(){ $("#panel").classList.add("open"); tab("res"); }

/* ===== معلومات النقطة ===== */
function fmt(n,d){ return Number(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}); }
function show(lat,lng,title){
  if(marker) marker.setLatLng([lat,lng]); else marker=L.marker([lat,lng]).addTo(map);
  var u=UTM.toUTM(lat,lng,37), p=panelAt(lat,lng), share=location.origin+location.pathname+"#17/"+lat.toFixed(6)+"/"+lng.toFixed(6);
  $("#info").innerHTML=(title?'<h3>'+esc(title)+'</h3>':'<h3>النقطة المحددة</h3>')+
    '<dl><dt>خط العرض والطول</dt><dd>'+lat.toFixed(6)+', '+lng.toFixed(6)+'</dd><dt>UTM 37N</dt><dd>E '+fmt(u.E,0)+' · N '+fmt(u.N,0)+'</dd><dt>لوحة الأطلس</dt><dd>'+(p?label(p):"خارج تغطية الأطلس")+'</dd></dl>'+
    (p?'<p style="font-size:.8rem;color:#ffcf99;margin:4px 0">اقرأ التصنيف من لون الموقع ورمزه، وقارنه بالمفتاح. هذا تصنيف <b>1430هـ</b>؛ تحقق من الوضع الحالي في أطلس 1447 والقرار المساحي.</p>':'')+
    '<div class="acts"><button class="b" data-a="copy">⧉ نسخ الإحداثيات</button><button class="b" data-a="share">↗ مشاركة</button><a class="b" target="_blank" rel="noopener" href="https://www.google.com/maps?q='+lat.toFixed(6)+','+lng.toFixed(6)+'">خرائط Google</a><button class="b o" data-a="land">🗺️ افتح في خريطة أرضك</button><button class="b" data-a="leg">📖 المفتاح</button></div>';
  $("#info").querySelector('[data-a="copy"]').onclick=function(){ copy(lat.toFixed(6)+", "+lng.toFixed(6)+" | UTM 37N E "+Math.round(u.E)+" N "+Math.round(u.N)); };
  $("#info").querySelector('[data-a="share"]').onclick=function(){ if(navigator.share) navigator.share({title:"موقع على أطلس جدة 1430",url:share}).catch(function(){}); else copy(share); };
  $("#info").querySelector('[data-a="leg"]').onclick=function(){ tab("leg"); };
  $("#info").querySelector('[data-a="land"]').onclick=function(){
    try{ var L0=JSON.parse(sessionStorage.getItem("ald_land_cur")||"{}"); L0.lat=+lat.toFixed(6); L0.lng=+lng.toFixed(6); sessionStorage.setItem("ald_land_cur",JSON.stringify(L0)); }catch(e){}
    location.href="./#land"; };
  openPanel();
}
map.on("click",function(e){ show(e.latlng.lat,e.latlng.lng); });
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function toast(t){ var el=$("#toast"); el.textContent=t; el.style.display="block"; clearTimeout(toast.t); toast.t=setTimeout(function(){ el.style.display="none"; },1800); }
function copy(t){ (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ toast("تم النسخ ✓"); },function(){ prompt("انسخ:",t); }); }

/* ===== البحث الذكي ===== */
function digits(t){ return String(t).replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632;}).replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776;}).replace(/٫/g,".").replace(/،/g,","); }
$("#srch").addEventListener("submit",function(e){ e.preventDefault(); search(digits($("#q").value.trim())); });
function search(q){
  var R=$("#results"); R.innerHTML=""; if(!q) return;
  var m=q.match(/^(-?\d{1,2}\.\d+)\s*[, ]\s*(-?\d{1,3}\.\d+)$/);
  if(m){ var la=+m[1], lo=+m[2]; if(la>30&&lo<30){ var t=la; la=lo; lo=t; } map.setView([la,lo],16); show(la,lo,"إحداثيات"); return; }
  var u=q.replace(/[EeNn:شمالشرق]/g," ").match(/(\d{6}(?:\.\d+)?)\D+(\d{7}(?:\.\d+)?)/);
  if(u){ var g=UTM.fromUTM(+u[1],+u[2],37); map.setView([g.lat,g.lon],16); show(g.lat,g.lon,"إحداثيات UTM"); return; }
  var s=q.replace(/^(لوحة|لوحه|sheet)\s*/i,"");
  if(/^\d{1,3}$/.test(s)){ var hit=PANELS.filter(function(p){ return p.s.indexOf(+s)>-1; });
    if(hit.length){ var b=L.polygon(hit[0].poly).getBounds(); map.fitBounds(b); grid.addTo(map); $("#lyG").checked=true; R.innerHTML='<p style="font-size:.84rem">اللوحة رقم '+s+' ضمن '+label(hit[0])+' ✓</p>'; openPanel(); return; }
    R.innerHTML='<p style="font-size:.84rem">ما لقيت لوحة بهذا الرقم ضمن الـ35 لوحة المتوفرة.</p>'; openPanel(); return; }
  R.innerHTML='<p style="font-size:.84rem">جاري البحث…</p>'; openPanel();
  var url="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&accept-language=ar&countrycodes=sa&bounded=1&viewbox=38.85,22.45,39.6,20.9&q="+encodeURIComponent(q);
  fetch(url,{headers:{"Accept":"application/json"}}).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(J){
    if(!J.length){ R.innerHTML='<p style="font-size:.84rem">ما لقيت نتائج داخل جدة. جرّب اسم الحي بصيغة ثانية، أو الصق الإحداثيات.</p>'; return; }
    R.innerHTML=""; J.forEach(function(x){ var b=document.createElement("button"); b.type="button"; var nm=x.display_name.split(",");
      b.innerHTML=esc(nm[0])+'<small>'+esc(nm.slice(1,4).join("،"))+'</small>'; b.onclick=function(){ var la=+x.lat, lo=+x.lon; if(x.boundingbox){ var bb=x.boundingbox.map(Number); map.fitBounds([[bb[0],bb[2]],[bb[1],bb[3]]],{maxZoom:16}); } else map.setView([la,lo],16); show(la,lo,nm[0]); }; R.appendChild(b); });
  }).catch(function(){ R.innerHTML='<p style="font-size:.84rem">تعذّر الاتصال بخدمة البحث. تقدر تبحث بالإحداثيات أو برقم اللوحة.</p>'; });
}
$("#me").onclick=function(){ if(!navigator.geolocation){ toast("المتصفح ما يدعم تحديد الموقع"); return; }
  navigator.geolocation.getCurrentPosition(function(p){ var la=p.coords.latitude, lo=p.coords.longitude; map.setView([la,lo],16); show(la,lo,"موقعك الحالي"); },function(){ toast("ما قدرت أحدد موقعك"); },{enableHighAccuracy:true,timeout:10000}); };

/* ===== رابط قابل للمشاركة: #z/lat/lng ===== */
var lock=false;
function hash(){ if(lock) return; var c=map.getCenter(); try{ history.replaceState(null,"","#"+map.getZoom()+"/"+c.lat.toFixed(5)+"/"+c.lng.toFixed(5)+"/"+$("#op").value); }catch(e){} }
function route(){ var m=location.hash.match(/^#(\d+(?:\.\d+)?)\/(-?\d+\.\d+)\/(-?\d+\.\d+)(?:\/(\d+))?/); if(!m) return;
  lock=true; map.setView([+m[2],+m[3]],+m[1]); if(m[4]){ $("#op").value=m[4]; atlas.setOpacity(m[4]/100); $("#opv").textContent=m[4]+"%"; }
  if(+m[1]>=15) show(+m[2],+m[3]); lock=false; }
})();

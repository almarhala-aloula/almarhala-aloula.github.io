/* أطلس المخطط المحلي لجدة — عارض خرائط عالي الدقة (OpenSeadragon + أهرامات بلاطات DZI)
   الصور الأصلية تُعرض كما هي بلا أي تعديل على الألوان أو الرموز. البلاطات مولّدة بـ libvips من الملفات الأصلية.
   التكبير فوق 100% يُوسم «تكبير رقمي» لأنه لا يضيف تفاصيل غير موجودة في الأصل. */
(function(){
"use strict";
var A=window.ATLAS||[], $=function(s){return document.querySelector(s);};
var grid=$("#atGrid"); if(!grid) return;
var V=$("#atView"), side=$("#atSide"), leg=$("#atLegend"), lbl=$("#atZoomLbl"), msg=$("#atMsg"), cur=null, osd=null, loading=null, lastFocus=null;
var OSD_SRC="assets/vendor/openseadragon/openseadragon.min.js?v=6.1.1";
function norm(t){ return String(t).replace(/[أإآا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim(); }
function byId(id){ for(var i=0;i<A.length;i++) if(A[i].id===id) return A[i]; return null; }
function name(a){ return "بلدية "+a.ar; }
function dims(a){ return a.w.toLocaleString("en-US")+" × "+a.h.toLocaleString("en-US")+" بكسل"; }

/* ===== بطاقات الاختيار ===== */
function draw(q){ var nq=norm(q||"");
  grid.innerHTML=A.filter(function(a){ return !nq||norm(a.ar).indexOf(nq)>-1; }).map(function(a){
    return '<button type="button" class="at-c" data-id="'+a.id+'"><img loading="lazy" src="img/atlas/t/'+a.id+'.jpg" alt="معاينة خريطة '+name(a)+'" width="640" height="'+Math.round(640*a.h/a.w)+'"><b>'+name(a)+'</b><small>'+dims(a)+' · الأصل '+a.kb+' ك.ب</small><span class="at-open">افتح العارض ←</span></button>'; }).join("")||'<p class="note">ما لقيت بلدية بهذا الاسم.</p>';
}
draw(""); $("#atSearch").addEventListener("input",function(e){ draw(e.target.value); });
grid.addEventListener("click",function(e){ var b=e.target.closest(".at-c"); if(b) open(b.dataset.id); });

/* ===== القائمة الجانبية داخل العارض ===== */
function drawList(q){ var nq=norm(q||"");
  $("#atList").innerHTML=A.filter(function(a){ return !nq||norm(a.ar).indexOf(nq)>-1; }).map(function(a){
    return '<button type="button" data-id="'+a.id+'"'+(cur&&cur.id===a.id?' class="on" aria-current="true"':'')+'><img loading="lazy" src="img/atlas/t/'+a.id+'.jpg" alt=""><span><b>'+name(a)+'</b><small>'+dims(a)+'</small></span></button>'; }).join("");
}
$("#atCount").textContent="("+A.length+")";
$("#atSideQ").addEventListener("input",function(e){ drawList(e.target.value); });
$("#atList").addEventListener("click",function(e){ var b=e.target.closest("[data-id]"); if(!b) return; show(b.dataset.id); if(innerWidth<=900) side.classList.remove("open"); });

/* ===== تحميل المكتبة عند أول فتح فقط ===== */
function loadOSD(cb){
  if(window.OpenSeadragon) return cb();
  if(loading){ loading.push(cb); return; } loading=[cb];
  var s=document.createElement("script"); s.src=OSD_SRC; s.async=true;
  s.onload=function(){ var L=loading; loading=null; L.forEach(function(f){f();}); };
  s.onerror=function(){ loading=null; showMsg("تعذّر تحميل العارض. تقدر تحمّل الخريطة الأصلية من زر «الأصل»."); };
  document.head.appendChild(s);
}
function showMsg(t){ msg.textContent=t; msg.hidden=!t; }
function initOSD(){
  osd=OpenSeadragon({
    element:document.getElementById("atOSD"),
    showNavigationControl:false, showNavigator:innerWidth>700, navigatorPosition:"BOTTOM_LEFT", navigatorSizeRatio:.16, navigatorAutoFade:false,
    maxZoomPixelRatio:2, minZoomImageRatio:.8, visibilityRatio:.5, constrainDuringPan:true,
    animationTime:.6, springStiffness:9, zoomPerScroll:1.25, zoomPerClick:1.8,
    immediateRender:false, blendTime:.15, imageLoaderLimit:6, preserveImageSizeOnResize:true,
    gestureSettingsMouse:{clickToZoom:false,dblClickToZoom:true,scrollToZoom:true},
    gestureSettingsTouch:{pinchToZoom:true,dblClickToZoom:true,flickEnabled:true},
    crossOriginPolicy:false, ajaxWithCredentials:false
  });
  osd.addHandler("animation",zoomLabel); osd.addHandler("animation-finish",zoomLabel); osd.addHandler("open",function(){ showMsg(""); osd.viewport.goHome(true); zoomLabel(); });
  osd.addHandler("open-failed",function(){ showMsg("تعذّر فتح هذه الخريطة. تقدر تحمّلها من زر «الأصل»."); });
}
/* نسبة التكبير الفعلية مقابل بكسلات الصورة الأصلية */
function zoomLabel(){
  if(!osd||!osd.world.getItemCount()) return;
  var r=osd.viewport.viewportToImageZoom(osd.viewport.getZoom(true))*100, t=Math.round(r)+"%";
  lbl.textContent=t+(r>101?" · تكبير رقمي فوق الدقة الأصلية":"");
  lbl.classList.toggle("over",r>101);
}

/* ===== الفتح والتبديل ===== */
function open(id){
  var a=byId(id)||A[0]; if(!a) return;
  lastFocus=document.activeElement;
  V.classList.add("open"); V.setAttribute("aria-hidden","false"); document.body.classList.add("lock");
  if(innerWidth>900) side.classList.add("open");
  show(a.id);
  setTimeout(function(){ $("#atX").focus(); },50);
}
function show(id){
  var a=byId(id); if(!a) return; cur=a;
  $("#atTitle").textContent=name(a);
  $("#atDesc").textContent="خريطة الاستعمالات ورموز المناطق للبلدية الفرعية";
  var dl=$("#atDl"); dl.href="img/atlas/orig/"+a.id+".jpg"; dl.setAttribute("download","أطلس-جدة-1447-"+a.ar+".jpg");
  $("#atFoot").innerHTML='<span><b>المصدر:</b> أطلس المخطط المحلي لمحافظة جدة 1447هـ / 2025م — أمانة محافظة جدة</span>'+
    '<span><b>الدقة الأصلية:</b> '+dims(a)+' · '+a.kb+' ك.ب (JPEG)</span>'+
    '<span><b>العرض:</b> بلاطات 256 بكسل متعددة الدقة مولّدة من الملف الأصلي</span>'+
    '<span><b>حدود البيانات:</b> صورة نقطية بلا إحداثيات ولا حدود قطع؛ التكبير فوق 100% لا يضيف تفاصيل</span>';
  drawList($("#atSideQ").value);
  showMsg("جاري تحميل الخريطة…"); lbl.textContent="";
  loadOSD(function(){ if(!osd) initOSD(); osd.open("img/atlas/dz/"+a.id+".dzi"); });
  try{ history.replaceState(null,"","#atlas="+a.id); }catch(e){}
}
function close(){
  if(document.fullscreenElement&&document.exitFullscreen) document.exitFullscreen().catch(function(){});
  V.classList.remove("open"); V.setAttribute("aria-hidden","true"); document.body.classList.remove("lock"); leg.hidden=true;
  try{ history.replaceState(null,"",location.pathname+location.search+"#atlas"); }catch(e){}
  if(lastFocus&&lastFocus.focus) lastFocus.focus();
}
$("#atX").onclick=close;
document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&V.classList.contains("open")&&!document.fullscreenElement){ if(!leg.hidden) leg.hidden=true; else close(); } });

/* ===== الأدوات ===== */
function vp(){ return osd&&osd.world.getItemCount()?osd.viewport:null; }
$("#atZin").onclick=function(){ var v=vp(); if(v){ v.zoomBy(1.5); v.applyConstraints(); } };
$("#atZout").onclick=function(){ var v=vp(); if(v){ v.zoomBy(1/1.5); v.applyConstraints(); } };
$("#atFit").onclick=function(){ var v=vp(); if(v) v.goHome(); };
$("#atOne").onclick=function(){ var v=vp(); if(v) v.zoomTo(v.imageToViewportZoom(1)); };
var fsOK=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
if(!fsOK) $("#atFs").hidden=true;
$("#atFs").onclick=function(){
  if(document.fullscreenElement||document.webkitFullscreenElement){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); }
  else (V.requestFullscreen||V.webkitRequestFullscreen).call(V);
};
document.addEventListener("fullscreenchange",function(){ $("#atFs").classList.toggle("on",!!document.fullscreenElement); });
$("#atLeg").onclick=function(){ leg.hidden=!leg.hidden; $("#atLeg").setAttribute("aria-expanded",String(!leg.hidden)); };
$("#atLegX").onclick=function(){ leg.hidden=true; };
$("#atLegendBtn").onclick=function(){ if(!V.classList.contains("open")) open((A[0]||{}).id); leg.hidden=false; };
$("#atPanelBtn").onclick=function(){ side.classList.toggle("open"); };
$("#atSideX").onclick=function(){ side.classList.remove("open"); };
function link(){ return location.origin+location.pathname+"#atlas="+cur.id; }
function copy(t,btn,okTxt){ var em=btn.querySelector("em"), old=em?em.textContent:"";
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ if(em){ em.textContent=okTxt; setTimeout(function(){ em.textContent=old; },1600);} },function(){ prompt("انسخ:",t); }); }
$("#atShare").onclick=function(){ var u=link(), t="أطلس المخطط المحلي لجدة — "+name(cur);
  if(navigator.share) navigator.share({title:t,url:u}).catch(function(){}); else copy(u,this,"تم نسخ الرابط"); };
$("#atRef").onclick=function(){ copy("أطلس المخطط المحلي لمحافظة جدة 1447هـ/2025م — "+name(cur)+" — أمانة محافظة جدة. الدقة الأصلية "+cur.w+"×"+cur.h+" بكسل. "+link(),this,"تم النسخ"); };
$("#atAsk").onclick=function(){ close(); if(window.openNouf){ window.openNouf(); setTimeout(function(){ var i=document.getElementById("nci"); if(i){ i.value="وش تصنيف أرضي وكيف أعرفه؟"; document.getElementById("ncf").requestSubmit(); } },900); } };
$("#atToLand").onclick=function(e){ e.preventDefault(); close(); var t=document.getElementById("land"); if(t) t.scrollIntoView({behavior:"smooth"}); };

/* رابط مباشر #atlas=id */
var m=location.hash.match(/^#atlas=([\w-]+)/); if(m&&byId(m[1])) setTimeout(function(){ open(m[1]); },400);
window.openAtlas=function(id){ var t=document.getElementById("atlas"); if(id) open(id); else if(t) t.scrollIntoView({behavior:"smooth"}); };
})();

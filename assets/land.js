/* خريطة أرضك — ALMARHALA LAND INTELLIGENCE
   لا يتصل بأي واجهة برمجية حكومية: يوجّه العميل للمنصة الرسمية (UMAPS) ويستقبل منه رابط المشاركة الرسمي والبيانات كما تظهر له.
   كل حقل يُعرض مع مصدره، والحقل الفارغ يظهر «غير متاح من المصدر الحالي». لا تخمين لأي بيان نظامي. */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s);};
var root=$("#land"); if(!root) return;
var NA="هذه البيانات غير متاحة من المصدر الحالي.";
var OFFICIAL_HOSTS=["umaps.momah.gov.sa","umaps.balady.gov.sa"];
var HKEY="ald_land_hist", CKEY="ald_land_cur";
var LAND={}, map=null, pin=null, poly=null, measuring=false, pts=[];

function digits(t){ return String(t==null?"":t).replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632;}).replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776;}).replace(/[٫]/g,".").replace(/[،]/g,",").trim(); }
function esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function num(t){ var v=parseFloat(digits(t).replace(/,/g,"")); return isFinite(v)?v:null; }
function fmt(n){ return Number(n).toLocaleString("en-US",{maximumFractionDigits:2}); }
function step(n){
  ["ldS1","ldS2","ldS3","ldS4"].forEach(function(id,i){ $("#"+id).hidden=(i+1!==n); });
  root.querySelectorAll(".ld-steps li").forEach(function(li){ var s=+li.dataset.s; li.classList.toggle("on",s===n); li.classList.toggle("done",s<n); });
  if(n===3) setTimeout(initMap,50);
  var c=$(".ld",root); if(c&&c.getBoundingClientRect().top<0) c.scrollIntoView({behavior:"smooth",block:"start"});
}
function save(){ try{ sessionStorage.setItem(CKEY,JSON.stringify(LAND)); }catch(e){} }

/* ===== الخطوة 1 ===== */
var f1=$("#ldS1"), err=$("#ldErr");
function validate1(){
  var plan=digits(f1.plan.value), plot=digits(f1.plot.value), reid=digits(f1.reid.value), da=f1.darea.value.trim();
  f1.plan.value=plan; f1.plot.value=plot; f1.reid.value=reid;
  if(!plan) return ["plan","اكتب رقم المخطط كما هو في الصك."];
  if(plan.length>30) return ["plan","رقم المخطط طويل، تأكد منه."];
  if(!plot) return ["plot","اكتب رقم القطعة كما هو في الصك."];
  if(!/\d/.test(plot)||plot.length>15) return ["plot","رقم القطعة لازم يحتوي أرقام، مثل 46 أو 1/34."];
  if(reid&&!/^\d{6,20}$/.test(reid)) return ["reid","رقم الهوية العقارية أرقام فقط (من 6 إلى 20 رقماً)."];
  if(da){ var a=num(da); if(a===null||a<=0||a>10000000) return ["darea","المساحة لازم تكون رقماً موجباً بالمتر المربع."]; }
  return null;
}
f1.addEventListener("submit",function(e){
  e.preventDefault(); root.querySelectorAll(".bad").forEach(function(x){x.classList.remove("bad");});
  var v=validate1(); if(v){ err.textContent=v[1]; f1[v[0]].classList.add("bad"); f1[v[0]].focus(); return; }
  err.textContent="";
  var prevKey=LAND.plan+"|"+LAND.plot+"|"+LAND.city, nk=digits(f1.plan.value)+"|"+digits(f1.plot.value)+"|"+f1.city.value;
  if(prevKey!==nk){ var keep=LAND.fromAtlas?{lat:LAND.lat,lng:LAND.lng,fromAtlas:1}:null; LAND={}; clearMap(); var f3=$("#ldS3"); if(f3) f3.reset(); if(keep){ LAND=keep; } }   // قطعة جديدة: لا نخلط بياناتها مع قطعة سابقة
  LAND.city=f1.city.value; LAND.plan=digits(f1.plan.value); LAND.plot=digits(f1.plot.value);
  LAND.dist=f1.dist.value.trim(); LAND.reid=digits(f1.reid.value); LAND.darea=num(f1.darea.value);
  if(!LAND.ref) LAND.ref="LD-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  if(f1.hist.checked) addHist(); save();
  $("#ldSumTxt").textContent=summary();
  step(2);
});
function summary(){ return "المدينة: "+LAND.city+" — مخطط رقم: "+LAND.plan+" — قطعة رقم: "+LAND.plot+(LAND.reid?" — الهوية العقارية: "+LAND.reid:"")+(LAND.dist?" — الحي: "+LAND.dist:""); }
$("#ldClear").onclick=function(){ f1.reset(); err.textContent=""; LAND={}; save(); clearMap(); var f3=$("#ldS3"); if(f3) f3.reset(); };
$("#ldCopy").onclick=function(){ var t=summary(), b=this; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ b.textContent="✓ تم النسخ"; setTimeout(function(){b.textContent="📋 نسخ";},1600); },function(){ prompt("انسخ البيانات:",t); }); };
$("#ldTo3").onclick=function(){ step(3); };
root.querySelectorAll("[data-back]").forEach(function(b){ b.onclick=function(){ step(+b.dataset.back); }; });

/* سجل البحث — فقط بموافقة العميل، وعلى جهازه */
function getHist(){ try{ return JSON.parse(localStorage.getItem(HKEY)||"[]"); }catch(e){ return []; } }
function addHist(){ try{ var H=getHist().filter(function(h){ return !(h.plan===LAND.plan&&h.plot===LAND.plot&&h.city===LAND.city); }); H.unshift({city:LAND.city,plan:LAND.plan,plot:LAND.plot,dist:LAND.dist,reid:LAND.reid,darea:LAND.darea,at:Date.now()}); localStorage.setItem(HKEY,JSON.stringify(H.slice(0,6))); }catch(e){} drawHist(); }
function drawHist(){
  var H=getHist(), w=$("#ldHist"); if(!H.length){ w.innerHTML=""; return; }
  w.innerHTML='<b>عمليات بحثك السابقة:</b> '+H.map(function(h,i){ return '<button type="button" data-i="'+i+'">'+esc(h.city+" · مخطط "+h.plan+" · قطعة "+h.plot)+'</button>'; }).join("")+'<button type="button" class="ld-hx">مسح السجل</button>';
  w.querySelectorAll("[data-i]").forEach(function(b){ b.onclick=function(){ var h=H[+b.dataset.i]; f1.city.value=h.city; f1.plan.value=h.plan; f1.plot.value=h.plot; f1.dist.value=h.dist||""; f1.reid.value=h.reid||""; f1.darea.value=h.darea||""; f1.hist.checked=true; }; });
  $(".ld-hx",w).onclick=function(){ try{ localStorage.removeItem(HKEY); }catch(e){} drawHist(); };
}
drawHist();

/* ===== الخطوة 3: رابط المشاركة والبيانات ===== */
var f3=$("#ldS3");
function officialLink(v){
  v=String(v||"").trim(); if(!v) return {ok:true,url:""};
  var m=v.match(/https?:\/\/\S+/); if(m) v=m[0];
  try{ var u=new URL(v); if(u.protocol==="https:"&&OFFICIAL_HOSTS.indexOf(u.hostname)>-1) return {ok:true,url:u.href}; }catch(e){}
  return {ok:false};
}
f3.addEventListener("submit",function(e){
  e.preventDefault(); f3.querySelectorAll(".bad").forEach(function(x){x.classList.remove("bad");});
  var L=officialLink(f3.link.value);
  if(!L.ok){ f3.link.classList.add("bad"); f3.link.focus(); alertMsg(f3,"الرابط لازم يكون رابط مشاركة من المنصة الرسمية (umaps.momah.gov.sa). انسخه من زر المشاركة في نافذة القطعة، أو اترك الحقل فاضي."); return; }
  var pa=f3.parea.value.trim(); if(pa&&(num(pa)===null||num(pa)<=0)){ f3.parea.classList.add("bad"); alertMsg(f3,"مساحة القطعة لازم تكون رقماً موجباً."); return; }
  alertMsg(f3,"");
  LAND.link=L.url; LAND.muni=f3.muni.value.trim(); LAND.dist2=f3.dist2.value.trim(); LAND.use1=f3.use1.value.trim(); LAND.use2=f3.use2.value.trim(); LAND.use3=f3.use3.value.trim();
  LAND.bsys=f3.bsys.value.trim(); LAND.parea=num(pa); LAND.stat=f3.stat.value.trim(); LAND.blk=digits(f3.blk.value);
  LAND.at=new Date().toISOString(); save(); render(); step(4); if(window.trackEvent) window.trackEvent("land_profile");
});
function alertMsg(f,t){ var p=$(".ld-err",f); if(!p){ p=document.createElement("p"); p.className="ld-err"; p.setAttribute("role","alert"); f.querySelector(".ld-act").before(p); } p.textContent=t; }

/* ===== الخريطة (Leaflet + OpenStreetMap، مرخّصة بشرط النسبة) ===== */
function loadLeaflet(cb){
  if(window.L) return cb();
  var c=document.createElement("link"); c.rel="stylesheet"; c.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(c);
  var s=document.createElement("script"); s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"; s.onload=cb; s.onerror=function(){ $("#ldMapFb").textContent="تعذّر تحميل الخريطة. تقدر تكمل بدونها."; }; document.head.appendChild(s);
}
var CITY={"جدة":[21.5433,39.1728,11],"مكة المكرمة":[21.4225,39.8262,12],"الطائف":[21.2703,40.4158,12],"المدينة المنورة":[24.4672,39.6111,12],"الرياض":[24.7136,46.6753,11],"الدمام":[26.4207,50.0888,12],"أخرى":[23.8859,45.0792,5]};
function initMap(){
  if(map){ map.invalidateSize(); return; }
  loadLeaflet(function(){
    var fb=$("#ldMapFb"); if(fb) fb.remove();
    var c=CITY[LAND.city]||CITY["جدة"];
    map=L.map("ldMap",{zoomControl:true,attributionControl:true}).setView([c[0],c[1]],c[2]);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
    map.on("click",function(e){ if(measuring){ pts.push(e.latlng); drawPoly(); } else setPin(e.latlng); });
    if(LAND.lat) setPin({lat:LAND.lat,lng:LAND.lng},true);
    if(LAND.poly&&LAND.poly.length){ pts=LAND.poly.map(function(p){return L.latLng(p[0],p[1]);}); drawPoly(); }
  });
}
function setPin(ll,keepView){
  if(pin) pin.setLatLng(ll); else pin=L.marker(ll).addTo(map);
  LAND.lat=+ll.lat.toFixed(6); LAND.lng=+ll.lng.toFixed(6); save(); coordTxt();
  if(!keepView&&map.getZoom()<16) map.setView(ll,17);
}
function coordTxt(){ var t=""; if(LAND.lat) t=LAND.lat+", "+LAND.lng; if(LAND.marea) t+=(t?" · ":"")+"≈ "+fmt(LAND.marea)+" م²"; $("#ldCoord").textContent=t; }
function drawPoly(){
  if(poly) poly.remove();
  if(pts.length>=2) poly=L.polygon(pts,{color:"#F07F2C",weight:2,fillOpacity:.2}).addTo(map);
  LAND.poly=pts.map(function(p){return [+p.lat.toFixed(6),+p.lng.toFixed(6)];});
  LAND.marea=pts.length>=3?Math.round(geoArea(pts)*10)/10:null; save(); coordTxt();
}
/* مساحة تقريبية بإسقاط محلي متساوي المسافات — تكفي لقطع صغيرة، وتظهر دائماً «محسوبة تقريبياً» */
function geoArea(P){ var R=6371008.8, lat0=P.reduce(function(s,p){return s+p.lat;},0)/P.length*Math.PI/180, a=0;
  var xy=P.map(function(p){ return [R*p.lng*Math.PI/180*Math.cos(lat0), R*p.lat*Math.PI/180]; });
  for(var i=0;i<xy.length;i++){ var j=(i+1)%xy.length; a+=xy[i][0]*xy[j][1]-xy[j][0]*xy[i][1]; } return Math.abs(a/2); }
$("#ldMeasure").onclick=function(){ if(!map) return; measuring=!measuring; this.classList.toggle("on",measuring); this.textContent=measuring?"✓ إنهاء القياس":"📐 قياس المساحة"; };
$("#ldMClear").onclick=clearMap;
function clearMap(){ pts=[]; if(poly){ poly.remove(); poly=null; } if(pin){ pin.remove(); pin=null; } delete LAND.poly; delete LAND.marea; delete LAND.lat; delete LAND.lng; save(); var c=$("#ldCoord"); if(c) c.textContent=""; }

/* ===== الملف التعريفي ===== */
var TAG={off:["منقول من المنصة الرسمية — أدخله العميل","t-off"],user:["من الصك — أدخله العميل","t-user"],pin:["حدّده العميل على الخريطة","t-user"],calc:["محسوب","t-calc"],eng:["يحتاج تحقق مهندس","t-eng"]};
function row(label,val,tag,extra){ var has=val!==undefined&&val!==null&&val!==""; return '<div class="ld-r'+(has?'':' na')+'"><span>'+label+'</span><b>'+(has?esc(val):NA)+(extra||"")+'</b>'+(has&&tag?'<em class="'+TAG[tag][1]+'">'+TAG[tag][0]+'</em>':'')+'</div>'; }
function areaCheck(){
  if(!LAND.darea||!LAND.parea) return null;
  var d=Math.abs(LAND.darea-LAND.parea), p=d/LAND.darea*100;
  return {d:d,p:p,bad:p>1};
}
function profileRows(){
  var ac=areaCheck(), h="";
  h+='<h4>أ. بيانات الأرض</h4><div class="ld-tb">'+
    row("مرجع الملف",LAND.ref)+row("المدينة",LAND.city,"user")+row("البلدية الفرعية",LAND.muni,"off")+row("الحي",LAND.dist2||LAND.dist,LAND.dist2?"off":"user")+
    row("رقم المخطط",LAND.plan,"user")+row("رقم القطعة",LAND.plot,"user")+row("رقم البلوك",LAND.blk,"off")+row("رقم الهوية العقارية",LAND.reid,"user")+
    row("مساحة الأرض في الصك",LAND.darea&&fmt(LAND.darea)+" م²","user")+row("مساحة القطعة في المنصة",LAND.parea&&fmt(LAND.parea)+" م²","off")+
    (ac?row("فرق المساحة",fmt(ac.d)+" م² ("+ac.p.toFixed(1)+"%)",ac.bad?"eng":"calc",ac.bad?' <i class="ld-warn">⚠️ فرق يستحق التحقق بتقرير مساحي</i>':''):"")+
    row("مساحة مقاسة من الرسم (تقريبية)",LAND.marea&&fmt(LAND.marea)+" م²","calc")+
    row("الإحداثيات",LAND.lat&&(LAND.lat+", "+LAND.lng),"pin")+'</div>';
  h+='<h4>ب. الاستعمال</h4><div class="ld-tb">'+row("الاستخدام الرئيسي",LAND.use1,"off")+row("الاستخدام الثانوي",LAND.use2,"off")+row("استخدام الأرض",LAND.use3,"off")+row("حالة القطعة",LAND.stat,"off")+'</div>';
  h+='<h4>ج. ضوابط البناء</h4><div class="ld-tb">'+row("نظام البناء / شروط البناء",LAND.bsys,"off")+
    row("الارتدادات · النسبة · الأدوار · المواقف","",null)+'</div>'+
    '<p class="ld-note">ما نحسب الارتدادات ولا نسبة البناء ولا الأدوار من تخمين. تتحدد من تصنيف القطعة في المخطط المحلي'+(LAND.city==="جدة"?' (شوف <a href="#atlas" data-atlas>أطلس المخطط المحلي لجدة</a>)':'')+' ومن عرض الشوارع المحيطة، ويؤكدها المهندس من الوثيقة النظامية والقرار المساحي.</p>';
  h+='<h4>د. المصدر والتحقق</h4><div class="ld-tb">'+row("المصدر الرسمي",LAND.link?"منصة الخرائط الحضرية — وزارة البلديات والإسكان":"","off",LAND.link?' <a href="'+esc(LAND.link)+'" target="_blank" rel="noopener">فتح الرابط ↗</a>':"")+
    row("وقت الإدخال",LAND.at&&new Date(LAND.at).toLocaleString("ar-SA-u-nu-latn",{dateStyle:"medium",timeStyle:"short"}))+row("حالة التحقق","بانتظار مراجعة مهندس — لم يتحقق منها المكتب بعد","eng")+'</div>';
  return h;
}
function render(){
  $("#ldProfile").innerHTML=profileRows();
  var o=$("#ldOfficial"); o.href=LAND.link||"https://umaps.momah.gov.sa/"; o.textContent=LAND.link?"عرض أرضي في المنصة الرسمية ↗":"فتح المنصة الرسمية ↗";
  var a=$("[data-atlas]",root); if(a) a.onclick=function(e){ e.preventDefault(); if(window.openAtlas) window.openAtlas(); else location.hash="atlas"; };
}

/* قائمة التحقق قبل التصميم — تُبنى من الناقص فعلاً */
function checklist(){
  var L=[];
  L.push([!!LAND.link,"تحديد القطعة في منصة الخرائط الحضرية ونسخ رابطها الرسمي"]);
  L.push([!!(LAND.use1||LAND.use3),"الاستخدام المسجل للقطعة (الرئيسي والثانوي)"]);
  L.push([!!LAND.bsys,"نظام البناء / شروط البناء للقطعة"]);
  L.push([!!(LAND.darea&&LAND.parea&&!(areaCheck()||{}).bad),"تطابق مساحة الصك مع المساحة في المنصة"]);
  L.push([false,"تقرير مساحي أو قرار مساحي حديث للأبعاد والحدود (خدمة الاستعلام عن تقرير مساحي في بلدي)"]);
  L.push([false,"تصنيف المنطقة في المخطط المحلي"+(LAND.city==="جدة"?" (س ف / س ف ع / س ع / ت ح / ت ر…)":"")+" وعرض الشوارع المحيطة"]);
  L.push([false,"الارتدادات ونسبة البناء وعدد الأدوار والمواقف حسب التصنيف"]);
  if(LAND.city==="جدة") L.push([false,"اشتراطات الهوية العمرانية (العمارة الحجازية الساحلية) للواجهات"]);
  L.push([!!LAND.stat&&!/مبن/.test(LAND.stat),"وجود مبنى قائم أو رخصة سابقة أو مخالفات على القطعة"]);
  L.push([false,"تقرير فحص التربة قبل التصميم الإنشائي"]);
  return L;
}

/* PDF عبر طباعة المتصفح (يحفظ كـ PDF بخط عربي صحيح واتجاه RTL) */
$("#ldPdf").onclick=function(){
  var S=window.SITE||{}, font=getComputedStyle(document.body).fontFamily, w=window.open("","_blank");
  if(!w){ alert("اسمح بالنوافذ المنبثقة عشان يطلع التقرير."); return; }
  var css=Array.prototype.map.call(document.querySelectorAll('link[rel=stylesheet][href*="fonts"]'),function(l){return '<link rel="stylesheet" href="'+l.href+'">';}).join("");
  var ck=checklist().map(function(c){ return '<li class="'+(c[0]?"ok":"")+'">'+(c[0]?"✓":"☐")+" "+esc(c[1])+'</li>'; }).join("");
  w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>الملف التعريفي للأرض '+esc(LAND.ref||"")+'</title>'+css+'<style>'+
   '@page{size:A4;margin:14mm}body{font-family:'+font+';color:#16181b;font-size:11.5pt;line-height:1.7;margin:0}header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #F07F2C;padding-bottom:10px;margin-bottom:14px}header b{font-size:15pt}header small{display:block;color:#777;letter-spacing:1px}'+
   'h1{font-size:17pt;margin:0}h4{margin:16px 0 6px;color:#F07F2C;font-size:12pt}.ld-tb{border:1px solid #ddd;border-radius:8px;overflow:hidden}.ld-r{display:grid;grid-template-columns:34% 1fr auto;gap:8px;padding:6px 10px;border-bottom:1px solid #eee;align-items:center}.ld-r:last-child{border:0}.ld-r span{color:#555}.ld-r.na b{color:#999;font-weight:400}.ld-r em{font-style:normal;font-size:8pt;padding:1px 7px;border-radius:9px;background:#eef2f6;white-space:nowrap}.t-off{background:#e6f4ea!important}.t-eng{background:#fdecea!important}.t-calc{background:#fff4e5!important}.ld-warn{color:#b3261e;font-style:normal}'+
   '.ld-note{font-size:9.5pt;color:#555}a{color:#16181b}ul{padding-inline-start:18px}li.ok{color:#2e7d32}.disc{margin-top:16px;padding:10px;border:1px solid #F07F2C;border-radius:8px;font-size:9pt}footer{margin-top:14px;font-size:8.5pt;color:#666;border-top:1px solid #ddd;padding-top:8px}</style></head><body>'+
   '<header><div><small>ALMARHALA ALOULA · LAND PROFILE</small><h1>الملف التعريفي للأرض</h1></div><div style="text-align:left"><b>المرحلة الأولى للاستشارات الهندسية</b><small>'+esc(LAND.ref||"")+'</small></div></header>'+
   profileRows().replace(/<a [^>]*data-atlas[^>]*>([^<]*)<\/a>/,"$1")+
   '<h4>هـ. قائمة التحقق قبل بدء التصميم</h4><ul>'+ck+'</ul>'+
   '<div class="disc"><b>تنبيه:</b> هذا التقرير معلوماتي، ولا يغني عن الإفادة التخطيطية أو القرار المساحي أو التقرير المساحي الرسمي أو الدراسة الهندسية المعتمدة. البيانات الموسومة «منقول من المنصة الرسمية — أدخله العميل» نقلها العميل بنفسه من منصة الخرائط الحضرية ولم يتحقق منها المكتب. ولا يُعد أي بند هنا معتمداً من مهندس ما لم يُذكر اسم المهندس وتاريخ اعتماده.</div>'+
   '<footer>المرحلة الأولى للاستشارات الهندسية — جدة · '+esc(S.phone||"012 612 4414")+' · '+esc(S.email||"office@firstphase.net")+' · almarhala-aloula.github.io — صدر في '+new Date().toLocaleString("ar-SA-u-nu-latn",{dateStyle:"medium",timeStyle:"short"})+'</footer>'+
   '<script>setTimeout(function(){print()},600)<\/script></body></html>');
  w.document.close();
};

/* إرسال للمكتب لمراجعة مهندس */
function landText(){
  var t="🗺️ ملف أرض — "+(LAND.ref||"")+"\n"+summary()+
    (LAND.muni?"\n• البلدية: "+LAND.muni:"")+(LAND.dist2?"\n• الحي (المنصة): "+LAND.dist2:"")+(LAND.blk?"\n• البلوك: "+LAND.blk:"")+
    (LAND.darea?"\n• مساحة الصك: "+fmt(LAND.darea)+" م²":"")+(LAND.parea?"\n• مساحة المنصة: "+fmt(LAND.parea)+" م²":"")+(LAND.marea?"\n• مساحة مرسومة تقريبية: "+fmt(LAND.marea)+" م²":"")+
    (LAND.use1?"\n• الاستخدام الرئيسي: "+LAND.use1:"")+(LAND.use2?"\n• الاستخدام الثانوي: "+LAND.use2:"")+(LAND.use3?"\n• استخدام الأرض: "+LAND.use3:"")+(LAND.bsys?"\n• نظام البناء: "+LAND.bsys:"")+(LAND.stat?"\n• حالة القطعة: "+LAND.stat:"")+
    (LAND.lat?"\n• الموقع: https://www.google.com/maps?q="+LAND.lat+","+LAND.lng:"")+(LAND.link?"\n• رابط المنصة الرسمية: "+LAND.link:"");
  var ac=areaCheck(); if(ac&&ac.bad) t+="\n⚠️ فرق مساحة "+ac.p.toFixed(1)+"% بين الصك والمنصة";
  return t+"\n\nالبيانات نقلها العميل من المنصة، والحالة: بانتظار مراجعة مهندس";
}
$("#ldReview").onclick=function(){
  var wa=(window.SITE&&window.SITE.wa)||"966507766852";
  try{ var Q=JSON.parse(localStorage.getItem("nouf_review_queue")||"[]"); Q.push({q:"مراجعة ملف أرض "+LAND.ref,at:new Date().toISOString(),land:LAND,status:"pending"}); localStorage.setItem("nouf_review_queue",JSON.stringify(Q.slice(-20))); }catch(e){}
  if(window.trackEvent) window.trackEvent("land_review"); window.open("https://wa.me/"+wa+"?text="+encodeURIComponent("السلام عليكم، أبغى مراجعة هندسية لأرضي 👇\n\n"+landText()),"_blank","noopener");
};
$("#ldNouf").onclick=function(){ if(window.trackEvent) window.trackEvent("land_nouf"); if(window.noufLand) window.noufLand(LAND,checklist()); };

window.ALD_LAND={get:function(){return LAND;},text:landText,checklist:checklist};

/* استعادة الجلسة الحالية */
try{ var cur0=JSON.parse(sessionStorage.getItem(CKEY)||"null"); if(cur0&&cur0.lat&&!cur0.plan){ LAND={lat:cur0.lat,lng:cur0.lng,fromAtlas:1}; var nt=document.createElement("p"); nt.className="ld-note"; nt.innerHTML="📍 استوردنا موقع أرضك من <b>أطلس جدة الشامل</b> ("+cur0.lat+", "+cur0.lng+"). كمّل بيانات الصك وبيظهر الموقع على الخريطة."; f1.querySelector("h3").after(nt); } }catch(e){}
try{ var cur=JSON.parse(sessionStorage.getItem(CKEY)||"null"); if(cur&&cur.plan){ LAND=cur; f1.city.value=cur.city; f1.plan.value=cur.plan; f1.plot.value=cur.plot; f1.dist.value=cur.dist||""; f1.reid.value=cur.reid||""; f1.darea.value=cur.darea||"";
  ["link","muni","dist2","use1","use2","use3","bsys","stat","blk"].forEach(function(k){ if(cur[k]) f3[k].value=cur[k]; }); if(cur.parea) f3.parea.value=cur.parea; } }catch(e){}
})();

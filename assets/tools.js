/* أدوات المهندس الإضافية + الاستوديو + روابط الشريط الخماسي */
(function(){
"use strict";
var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
function n(id){var v=parseFloat(($("#"+id)||{}).value);return isFinite(v)?v:0;}
function f(x,d){return (+x).toLocaleString("en-US",{maximumFractionDigits:d==null?1:d});}
function box(id,rows){var o=$("#"+id); if(o) o.innerHTML=rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join("");}
function bind(ids,fn){ids.forEach(function(i){var e=$("#"+i); if(e) e.addEventListener("input",fn);}); fn();}

/* FAR */
if($("#f_land")) bind(["f_land","f_bua","f_max"],function(){
  var l=n("f_land"), b=n("f_bua"), m=n("f_max"), far=l?b/l:0, r=[["المعامل الحالي",f(far,2)],["المسطحات / الأرض",f(b,0)+" / "+f(l,0)+" م²"]];
  if(m){ r.push(["أقصى مسطحات مسموحة",f(m*l,0)+" م²"]); r.push([b>m*l?"تجاوز":"متبقٍ",f(Math.abs(m*l-b),0)+" م²"]); }
  box("f_out",r);
});
/* Parking */
if($("#p_n")) bind(["p_n","p_r","p_a"],function(){
  var c=Math.ceil(n("p_n")/(n("p_r")||1)); box("p_out",[["عدد المواقف المطلوب",c],["المساحة التقريبية",f(c*n("p_a"),0)+" م²"]]);
});
/* Rooms */
var rr=$("#r_rows");
if(rr){
  var DEF=[["مجلس",6,5],["صالة",5,4.5],["غرفة نوم",4.5,4]];
  function row(nm,a,b){var d=document.createElement("div"); d.className="r-row"; d.innerHTML='<input value="'+nm+'" aria-label="الفراغ"><input type="number" step="0.05" value="'+a+'" aria-label="الطول"><span>×</span><input type="number" step="0.05" value="'+b+'" aria-label="العرض"><button type="button" aria-label="حذف">✕</button>'; rr.appendChild(d);
    $$("input",d).forEach(function(i){i.addEventListener("input",rc);}); d.querySelector("button").onclick=function(){d.remove();rc();}; }
  function rc(){ var t=0,c=0; $$(".r-row").forEach(function(d){var i=d.querySelectorAll("input"); t+=(+i[1].value||0)*(+i[2].value||0); c++;});
    box("r_out",[["عدد الفراغات",c],["المساحة الصافية",f(t,2)+" م²"],["تقريباً مع الجدران (+12%)",f(t*1.12,1)+" م²"]]); }
  DEF.forEach(function(x){row(x[0],x[1],x[2]);}); $("#r_add").onclick=function(){row("فراغ",4,4);rc();}; rc();
}
/* Slope */
if($("#s_h")) bind(["s_h","s_l"],function(){
  var h=n("s_h"), l=n("s_l")||1, p=h/l*100, deg=Math.atan(h/l)*180/Math.PI;
  box("s_out",[["الميل",f(p,1)+" %"],["الزاوية",f(deg,1)+"°"],["النسبة","1 : "+f(l/(h||1),1)],["طول الرامب المائل",f(Math.sqrt(h*h+l*l),0)+" سم"]]);
});
/* Cost */
if($("#k_a")) bind(["k_a","k_s","k_f","k_c"],function(){
  var a=n("k_a"), s=n("k_s"), fi=n("k_f"), c=n("k_c");
  if(!s&&!fi){ box("k_out",[["أدخل الأسعار","من عروض مقاولين معتمدين"]]); return; }
  var sk=a*s, fn=a*fi, sub=sk+fn, tot=sub*(1+c/100);
  box("k_out",[["العظم",f(sk,0)+" ر.س"],["التشطيب",f(fn,0)+" ر.س"],["الاحتياطي",f(sub*c/100,0)+" ر.س"],["الإجمالي التقديري",f(tot,0)+" ر.س"]]);
});
/* Land distribution */
if($("#d_a")) bind(["d_a","d_r","d_s","d_p"],function(){
  var a=n("d_a"), r=n("d_r"), s=n("d_s"), p=n("d_p")||1, net=a*Math.max(0,100-r-s)/100;
  box("d_out",[["الشوارع",f(a*r/100,0)+" م²"],["الخدمات والحدائق",f(a*s/100,0)+" م²"],["الصافي للقطع",f(net,0)+" م²"],["عدد القطع التقريبي",Math.floor(net/p)]]);
});
/* Copy / print result for every tool */
$$("#pane-tools .tool").forEach(function(t){
  var o=t.querySelector(".out"); if(!o||t.querySelector(".t-act")) return;
  var d=document.createElement("div"); d.className="t-act";
  d.innerHTML='<button type="button">نسخ النتيجة</button><button type="button">طباعة / PDF</button>';
  t.appendChild(d);
  var b=d.querySelectorAll("button");
  function txt(){ var s=t.querySelector("h3").textContent+"\n"; $$("label",t).forEach(function(l){var i=l.querySelector("input,select"); if(i) s+=l.querySelector("span").textContent+": "+(i.value||"—")+"\n";}); o.querySelectorAll("div").forEach(function(x){s+=x.innerText.replace(/\n/," : ")+"\n";}); if(!o.querySelector("div")) s+=o.innerText; return s+"\n— أداة استرشادية من موقع المرحلة الأولى للاستشارات الهندسية"; }
  b[0].onclick=function(){ try{navigator.clipboard.writeText(txt()); b[0].textContent="✓ تم النسخ"; setTimeout(function(){b[0].textContent="نسخ النتيجة";},1500);}catch(e){} };
  b[1].onclick=function(){ var w=window.open("","_blank"); if(!w) return; w.document.write('<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>'+t.querySelector("h3").textContent+'</title><style>body{font-family:system-ui,sans-serif;padding:40px;line-height:2}h1{color:#F07F2C;font-size:22px}pre{font:inherit;white-space:pre-wrap}small{color:#888}</style></head><body><h1>المرحلة الأولى للاستشارات الهندسية</h1><pre>'+txt().replace(/</g,"&lt;")+'</pre><small>'+new Date().toLocaleDateString("ar-SA")+' · almarhala-aloula.github.io</small><script>print()<\/script></body></html>'); w.document.close(); };
});

/* Pillar "tools" link opens the tools tab */
$$('.pl-i[data-tab]').forEach(function(a){ a.addEventListener("click",function(){ var b=document.querySelector('#hub .tabs [data-tab="'+a.dataset.tab+'"]'); if(b) setTimeout(function(){b.click();},50); }); });

/* ---------- 3D Studio (model-viewer, loaded on demand) ---------- */
var view=$("#stView"); if(!view) return;
var GLB="models/villa.glb", mv=null;
var L={day:{exp:1.05,env:"neutral",bg:"linear-gradient(#cfe3f3,#f3efe7)",sh:1},dusk:{exp:.85,env:"neutral",bg:"linear-gradient(#f5b46b,#5a3b4d)",sh:.7},night:{exp:.45,env:"neutral",bg:"linear-gradient(#0b1424,#1d2433)",sh:.3}};
function light(k){ if(!mv) return; var x=L[k]; mv.exposure=x.exp; mv.shadowIntensity=x.sh; view.style.background=x.bg; $$(".st-ctrl [data-l]").forEach(function(b){b.classList.toggle("on",b.dataset.l===k);}); }
function load(){
  if(mv) return; $("#stGo").textContent="جاري التحميل…";
  var s=document.createElement("script"); s.type="module"; s.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
  document.head.appendChild(s);
  mv=document.createElement("model-viewer");
  mv.setAttribute("src",GLB); mv.setAttribute("alt","نموذج ثلاثي الأبعاد لفيلا من تصميم المكتب");
  ["camera-controls","auto-rotate","touch-action","shadow-intensity"].forEach(function(a){mv.setAttribute(a,a==="touch-action"?"pan-y":a==="shadow-intensity"?"1":"");});
  mv.setAttribute("camera-orbit","35deg 70deg auto"); mv.setAttribute("environment-image","neutral"); mv.setAttribute("interaction-prompt","auto");
  mv.addEventListener("load",function(){ $("#stLoad").remove(); });
  mv.addEventListener("error",function(){ $("#stGo").textContent="تعذّر تحميل النموذج"; });
  view.appendChild(mv); light("day");
}
$("#stGo").onclick=load;
new IntersectionObserver(function(es){ if(es[0].isIntersecting && (navigator.connection?!navigator.connection.saveData:true) && innerWidth>900) load(); },{rootMargin:"200px"}).observe(view);
$$(".st-ctrl [data-l]").forEach(function(b){ b.onclick=function(){ load(); light(b.dataset.l); }; });
$("#stRot").onclick=function(){ if(!mv) return load(); var on=!mv.hasAttribute("auto-rotate"); if(on) mv.setAttribute("auto-rotate",""); else mv.removeAttribute("auto-rotate"); this.classList.toggle("on",on); };
$("#stShot").onclick=function(){ if(!mv||!mv.toDataURL) return; var a=document.createElement("a"); a.href=mv.toDataURL("image/png"); a.download="almarhala-3d.png"; a.click(); };
$("#stFull").onclick=function(){ var el=view; (el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el); };
$("#stShare").onclick=function(){ var u=location.origin+location.pathname+"#studio"; if(navigator.share) navigator.share({title:"استوديو 3D — المرحلة الأولى",url:u}).catch(function(){}); else { try{navigator.clipboard.writeText(u);}catch(e){} this.textContent="✓ نُسخ الرابط"; } };
})();

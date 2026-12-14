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


/* حاسبة خدمات المخطط — المعايير التخطيطية للخدمات 1437 */
if($("#v_a")){ var vt=$("#v_t"); function svc(){
  var a=n("v_a"), d=+vt.value, pop=Math.round(a/10000*d), fam=d===60?5.8:4.6;
  function rng(lo,hi){ var x=Math.max(pop?1:0,Math.floor(pop/hi)), y=Math.max(pop?1:0,Math.ceil(pop/lo)); return x===y?String(x):x+"–"+y; }
  var share=d===60?[3.2,2.2]:d===110?[6.1,3.7]:[11.1,6.5];
  box("v_out",[["عدد السكان التقريبي",f(pop,0)+" نسمة"],["عدد الأسر / الوحدات",f(Math.round(pop/fam),0)],
   ["مسجد محلي (750–2800 م²)",rng(1500,4000)],["مسجد جامع (2000–6000 م²)",pop>=5000?rng(5000,20000):"غير مطلوب (أقل من 5 آلاف)"],
   ["روضة أطفال (900–3600 م²)",rng(2000,3000)],["ابتدائية بنين + بنات (3600–6800 م²)",rng(3200,4000)+" لكل منهما"],
   ["متوسطة (4000–9000 م²)",pop>=6000?rng(6000,8000):"غالباً تُخدم من حي مجاور"],["ثانوية (7000–14000 م²)",pop>=11000?rng(11000,13000):"غالباً تُخدم من حي مجاور"],
   ["حديقة مجاورة (2700–6000 م²)",rng(3000,5000)],["ملعب أطفال (500–900 م²)",rng(1500,4000)],
   ["مركز صحي (ب) (2000–3000 م²)",pop>=10000?rng(10000,25000):"غالباً يُخدم من حي مجاور"],
   ["نسبة الخدمات الحكومية المقتطعة",share[0]+"% (مستوى مجاورة) · "+share[1]+"% (مستوى حي)"]]);
 } bind(["v_a"],svc); vt.addEventListener("change",svc); }
})();

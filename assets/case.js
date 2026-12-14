/* ملف المشروع (Case study) + بحث المشاريع + حجز موعد + تثبيت التطبيق */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var PR=window.PROJECTS||[], S=window.SITE||{}, WA=S.wa||"966507766852";
function en(){return document.documentElement.lang==="en";}
function L(p){return en()?p.en:p.ar;}
function waOpen(msg){var a=document.createElement("a");a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();}
function toast(m){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on");},2200);}

var CAT={res:["سكني","Residential"],com:["تجاري","Commercial"],fac:["واجهات","Facades"],int:["تصميم داخلي","Interior"],str:["إنشائي","Structural"]};
var GEN={
 res:["تصميم سكني يوازن بين الخصوصية وجودة الفراغات والإضاءة الطبيعية، بواجهات تحترم موجهات العمارة السعودية لمنطقة جدة، مع مخططات تنفيذية جاهزة للرفع على بلدي.","A residential design balancing privacy, spatial quality and daylight, with facades that follow Jeddah's Saudi-architecture guidelines and drawings ready for Balady."],
 com:["مشروع تجاري مصمم لرفع قيمة الواجهة وجذب الزوار، مع تنظيم المداخل والمواقف والحركة بما يتوافق مع اشتراطات الأمانة.","A commercial project designed to raise frontage value and footfall, with entrances, parking and circulation organised to municipal requirements."],
 fac:["تطوير للواجهة بخامات مدروسة وتفاصيل دقيقة تمنح المبنى حضوراً مميزاً دون تعارض مع الاشتراطات.","A facade upgrade with considered materials and precise detailing that gives the building presence while staying compliant."],
 int:["تصميم داخلي متكامل: توزيع الأثاث، الإضاءة، الخامات والألوان، مع لقطات واقعية تساعد المالك على اتخاذ القرار قبل التنفيذ.","Complete interior design — layout, lighting, materials and colour — with photoreal views so the owner decides before building."],
 str:["تصميم إنشائي بنمذجة وتحليل كامل للعناصر وفق كود البناء السعودي، مع تقرير إنشائي ولوحات تنفيذية.","Structural design with full modelling and analysis to the Saudi Building Code, with a structural report and construction drawings."]};
var SCOPE={res:["التصميم المعماري","الواجهات","المخططات التنفيذية"],com:["التصميم المعماري","الواجهات","الموقع العام"],fac:["تصميم الواجهات","الخامات والألوان"],int:["التصميم الداخلي","الخامات والإضاءة","الإظهار الواقعي"],str:["النمذجة والتحليل","التقرير الإنشائي","اللوحات التنفيذية"]};
var SCOPE_EN={res:["Architecture","Facades","Construction drawings"],com:["Architecture","Facades","Site plan"],fac:["Facade design","Materials & colour"],int:["Interior design","Materials & lighting","Photoreal visuals"],str:["Modelling & analysis","Structural report","Construction drawings"]};

/* ---------- case modal ---------- */
var box=document.createElement("div"); box.id="case"; box.setAttribute("aria-hidden","true"); box.setAttribute("role","dialog");
box.innerHTML='<div class="cs-in"><button class="cs-x" aria-label="close">✕</button>'+
 '<div class="cs-media"><div class="cs-main"><img alt=""><video muted loop playsinline preload="none"></video><button class="cs-zoom" aria-label="fullscreen">⤢</button><button class="cs-a cs-p" aria-label="prev">‹</button><button class="cs-a cs-n" aria-label="next">›</button><span class="cs-ct"></span></div><div class="cs-th"></div></div>'+
 '<div class="cs-body"><p class="cs-k"></p><h3></h3><p class="cs-l"></p><dl class="cs-f"></dl><h4 class="cs-sh"></h4><ul class="cs-sc"></ul><p class="cs-d"></p>'+
 '<div class="cs-cta"><button class="btn cs-like"></button><button class="btn ghost cs-share"></button></div>'+
 '<div class="cs-nav"><button class="cs-pp"></button><button class="cs-np"></button></div></div></div>';
document.body.appendChild(box);
var cur=0, imgs=[], ii=0;
function setImg(k){ ii=(k+imgs.length)%imgs.length; var im=$(".cs-main img",box), vd=$(".cs-main video",box);
  if(imgs[ii].indexOf("vid:")===0){ im.style.opacity=0; vd.src=imgs[ii].slice(4); vd.style.display="block"; vd.play().catch(function(){}); }
  else { vd.pause(); vd.style.display="none"; im.style.opacity=0; var n=new Image(); n.onload=function(){im.src=n.src; im.style.opacity=1;}; n.src="img/"+imgs[ii]+".jpg"; }
  $(".cs-ct",box).textContent=(ii+1)+" / "+imgs.length; $$(".cs-th button",box).forEach(function(b,j){b.classList.toggle("on",j===ii); if(j===ii) b.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});}); }
function openCase(i){
  cur=(i+PR.length)%PR.length; var p=PR[cur], o=L(p), E=en(); imgs=(p.vid?["vid:"+p.vid]:[]).concat([p.img],p.more||[]);
  $(".cs-k",box).textContent=(CAT[p.cat]||["",""])[E?1:0]+((p.tags||[]).indexOf("hej")>-1?(E?" · Hejazi":" · حجازي"):"")+(p.yr?" · "+p.yr:"");
  $("h3",box).textContent=o.t; $(".cs-l",box).textContent="📍 "+o.l;
  var f=[]; if(o.ty) f.push([E?"Type":"النوع",o.ty]); f.push([E?"Location":"الموقع",o.l]); if(p.yr) f.push([E?"Year":"السنة",p.yr]); if(o.ar) f.push([E?"Area":"المساحة",o.ar]); f.push([E?"Images":"اللقطات",imgs.length]);
  $(".cs-f",box).innerHTML=f.map(function(x){return "<div><dt>"+x[0]+"</dt><dd>"+x[1]+"</dd></div>";}).join("");
  $(".cs-sh",box).textContent=E?"Our scope":"نطاق عملنا";
  var sc=o.sc?o.sc.split(/\s*[+·]\s*/):(E?SCOPE_EN:SCOPE)[p.cat]||[];
  $(".cs-sc",box).innerHTML=sc.filter(Boolean).map(function(x){return "<li>"+x+"</li>";}).join("");
  $(".cs-d",box).textContent=o.d||(GEN[p.cat]||["",""])[E?1:0];
  $(".cs-like",box).textContent=E?"I want a similar project":"أبغى مشروع مشابه";
  $(".cs-share",box).textContent=E?"Share":"مشاركة المشروع";
  $(".cs-th",box).innerHTML=imgs.map(function(x,j){ if(x.indexOf("vid:")===0) return '<button class="th-v" aria-label="video"><img src="img/'+(p.th||p.img)+'.jpg" alt=""><i>▶</i></button>'; var t=x.indexOf("pr/")===0?x.replace(/\/([\w]+)$/,"/t/$1"):x;return '<button aria-label="'+(j+1)+'"><img src="img/'+t+'.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'img/'+x+'.jpg\'"></button>';}).join("");
  $$(".cs-th button",box).forEach(function(b,j){b.onclick=function(){setImg(j);};});
  var pp=PR[(cur-1+PR.length)%PR.length], np=PR[(cur+1)%PR.length];
  $(".cs-pp",box).innerHTML="<small>"+(E?"Previous":"المشروع السابق")+"</small>"+L(pp).t; $(".cs-np",box).innerHTML="<small>"+(E?"Next":"المشروع التالي")+"</small>"+L(np).t;
  $(".cs-p",box).style.display=$(".cs-n",box).style.display=$(".cs-th",box).style.display=imgs.length>1?"":"none";
  setImg(0); $(".cs-body",box).scrollTop=0;
  box.classList.add("open"); box.setAttribute("aria-hidden","false"); document.body.classList.add("lock");
  try{history.replaceState(null,"","#p="+(p.id||cur));}catch(e){}
}
function closeCase(){ var v=$(".cs-main video",box); if(v) v.pause(); box.classList.remove("open"); box.setAttribute("aria-hidden","true"); document.body.classList.remove("lock"); try{history.replaceState(null,"",location.pathname+location.search+"#projects");}catch(e){} }
window.openCase=openCase;
$(".cs-x",box).onclick=closeCase;
box.addEventListener("click",function(e){if(e.target===box)closeCase();});
$(".cs-n",box).onclick=function(){setImg(ii+1);}; $(".cs-p",box).onclick=function(){setImg(ii-1);};
$(".cs-np",box).onclick=function(){openCase(cur+1);}; $(".cs-pp",box).onclick=function(){openCase(cur-1);};
$(".cs-zoom",box).onclick=function(){ var o=L(PR[cur]); if(imgs[ii].indexOf("vid:")===0){ var v=$(".cs-main video",box); (v.requestFullscreen||v.webkitEnterFullscreen||function(){}).call(v); return; } var G=imgs.filter(function(x){return x.indexOf("vid:")!==0;}); window.openGallery&&window.openGallery(G.map(function(x){return {src:"img/"+x+".jpg",t:o.t,l:o.l};}),Math.max(0,G.indexOf(imgs[ii]))); };
$(".cs-like",box).onclick=function(){ var p=PR[cur]; waOpen((en()?"Hello, I'd like a project similar to: ":"السلام عليكم، أبغى مشروع مشابه لـ: ")+p.ar.t+" ("+p.ar.l+")\n"+location.origin+location.pathname+"#p="+(p.id||cur)); };
$(".cs-share",box).onclick=function(){ var p=PR[cur], u=location.origin+location.pathname+"#p="+(p.id||cur), t=L(p).t;
  if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});} else { try{navigator.clipboard.writeText(u);}catch(e){} toast(en()?"Link copied":"تم نسخ رابط المشروع"); } };
var tx=0; $(".cs-main",box).addEventListener("touchstart",function(e){tx=e.touches[0].clientX;},{passive:true});
$(".cs-main",box).addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>45) setImg(ii+(dx>0?1:-1));});
document.addEventListener("keydown",function(e){ if(!box.classList.contains("open")||($("#lb")&&$("#lb").classList.contains("open"))) return;
  if(e.key==="Escape") closeCase(); if(e.key==="ArrowLeft") setImg(ii+1); if(e.key==="ArrowRight") setImg(ii-1); });
function deep(){ var m=location.hash.match(/^#p=([\w-]+)/); if(!m) return; var k=PR.findIndex(function(p){return p.id===m[1];}); if(k<0&&/^\d+$/.test(m[1])) k=+m[1]; if(k>-1) setTimeout(function(){openCase(k);},600); }
window.addEventListener("load",deep);

/* ---------- project search + count ---------- */
var ps=$("#pSearch"), pc=$("#pCount");
function count(){ if(!pc) return; var n=$$(".pc").filter(function(x){return !x.classList.contains("hide");}).length; pc.textContent=en()?n+" projects":n+" مشروع"; }
if(ps){ ps.addEventListener("input",function(){ var b=$("#pTabs button.on"); if(b) b.click(); count(); }); }
$$("#pTabs button").forEach(function(b){ b.addEventListener("click",function(){ setTimeout(count,0); }); });
setTimeout(count,300);

/* ---------- booking ---------- */
var bk=$("#bkForm");
if(bk){
  var days=$("#bkDays"), slots=$("#bkSlots"), sel={d:null,s:null,k:"زيارة للمكتب"};
  var AR_D=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"], AR_M=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var SL=["10:00","11:00","12:00","13:00","17:00","18:00","19:00","20:00"];
  var list=[], d=new Date(); d.setHours(0,0,0,0);
  while(list.length<12){ d=new Date(d.getTime()+864e5); if(d.getDay()!==5) list.push(new Date(d)); }
  days.innerHTML=list.map(function(x,i){return '<button type="button" data-i="'+i+'"><small>'+AR_D[x.getDay()]+'</small><b>'+x.getDate()+'</b><small>'+AR_M[x.getMonth()]+'</small></button>';}).join("");
  function drawSlots(){ slots.innerHTML=SL.map(function(s){var h=+s.split(":")[0];return '<button type="button" data-s="'+s+'">'+(h>12?(h-12)+":00 م":h+":00 "+(h===12?"م":"ص"))+'</button>';}).join("");
    $$("button",slots).forEach(function(b){b.onclick=function(){$$("button",slots).forEach(function(x){x.classList.remove("on");});b.classList.add("on");sel.s=b.dataset.s;};}); }
  drawSlots();
  $$("button",days).forEach(function(b){b.onclick=function(){$$("button",days).forEach(function(x){x.classList.remove("on");});b.classList.add("on");sel.d=list[+b.dataset.i];};});
  $$("#bkKind button").forEach(function(b){b.onclick=function(){$$("#bkKind button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");sel.k=b.dataset.v;};});
  bk.addEventListener("submit",function(e){ e.preventDefault();
    var nm=bk.bkName.value.trim(), tp=bk.bkTopic.value;
    if(!sel.d){days.classList.add("shake");setTimeout(function(){days.classList.remove("shake");},600);return;}
    if(!sel.s){slots.classList.add("shake");setTimeout(function(){slots.classList.remove("shake");},600);return;}
    if(!nm){bk.bkName.focus();return;}
    var ds=AR_D[sel.d.getDay()]+" "+sel.d.getDate()+" "+AR_M[sel.d.getMonth()]+" "+sel.d.getFullYear();
    var b=$("#bkSlots button.on").textContent;
    waOpen("السلام عليكم، أرغب بحجز موعد استشارة مع مكتب المرحلة الأولى:\n\nنوع الموعد: "+sel.k+"\nالموضوع: "+tp+"\nالتاريخ: "+ds+"\nالوقت: "+b+"\nالاسم: "+nm+(bk.bkNote.value?"\nملاحظة: "+bk.bkNote.value:"")+"\n\n(أرجو تأكيد الموعد)");
    // ملف تقويم
    var st=new Date(sel.d); st.setHours(+sel.s.split(":")[0],0,0,0); var en_=new Date(st.getTime()+36e5);
    function f(x){return x.getFullYear()+String(x.getMonth()+1).padStart(2,"0")+String(x.getDate()).padStart(2,"0")+"T"+String(x.getHours()).padStart(2,"0")+"0000";}
    var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ALMARHALA ALOULA//AR","BEGIN:VEVENT","UID:"+Date.now()+"@almarhala-aloula","DTSTAMP:"+f(new Date()),"DTSTART;TZID=Asia/Riyadh:"+f(st),"DTEND;TZID=Asia/Riyadh:"+f(en_),"SUMMARY:موعد استشارة — المرحلة الأولى للاستشارات الهندسية","LOCATION:"+(sel.k==="زيارة للمكتب"?"الرحمانية، جدة":sel.k),"DESCRIPTION:"+tp+" — بانتظار تأكيد المكتب. هاتف 0126124414","BEGIN:VALARM","TRIGGER:-PT1H","ACTION:DISPLAY","DESCRIPTION:تذكير بالموعد","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    var a=$("#bkIcs"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.hidden=false;
    $("#bkDone").hidden=false; if(window.trackEvent) window.trackEvent("booking_submit");
  });
}

/* ---------- PWA install ---------- */
if("serviceWorker" in navigator && location.protocol==="https:"){ window.addEventListener("load",function(){ navigator.serviceWorker.register("sw.js").catch(function(){}); }); }
var dp=null, ib=$("#installBtn");
window.addEventListener("beforeinstallprompt",function(e){ e.preventDefault(); dp=e; if(ib) ib.hidden=false; });
if(ib) ib.onclick=function(){ if(dp){ dp.prompt(); dp=null; ib.hidden=true; } };
})();

/* ---------- رحلة التعديل ---------- */
(function(){
var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
var EVO=[
 {p:"shiraa_rest",t:"مبنى محلات تجارية",l:"حي الشراع، جدة · تجاري",res:"3 مراحل تطوير · معالجة ملاحظات الأمانة · اعتماد ملف الهوية العمرانية",
  s:[["ev/hayat_1","المقترح الأول","دراسة كتلة أولية لتوزيع المحلات والمواقف والساحة الأمامية."],
     ["ev/hayat_2","تطوير الواجهة","إضافة الشرائح الخشبية والإضاءة وتحويل الساحة لجلسات، حسب طلب المالك."],
     ["ev/hayat_3","الصيغة المعتمدة","تطبيق موجهات العمارة الحجازية الساحلية: إفريز علوي، كاسرات خشبية، وألوان معتمدة بنظام RAL."]]},
 {p:"fanar",t:"فيلا سكنية حجازية",l:"جدة · سكني",res:"من فكرة أولية إلى ملف رخصة كامل: معماري، إنشائي، كهرباء، ميكانيكا وطاقة",
  s:[["ev/fatni_1","المقترح الأول","كتلة حجازية بمداخل مقوسة وإفريز علوي، لعرض الفكرة على المالك."],
     ["ev/fatni_2","الصيغة المعتمدة","رفع عدد الأدوار، رواشين بارزة على الواجهات، وتنظيم المواقف والمداخل وفق ملاحظات المالك والأمانة."]]},
 {p:"addmod",t:"إضافة وتعديل فيلا قائمة",l:"جدة · سكني",res:"4 مراحل مع المالك حتى واجهة معتمدة متوافقة مع رخصة المبنى القائم",
  s:[["ev/addmod_1","الفكرة الأولى","دراسة أولية لكتلة الإضافة فوق المبنى القائم وعلاقتها بالشارع."],
     ["ev/addmod_2","مقترح الواجهة","كاسرات خشبية وواجهة مخرّمة بإضاءة خلفية، بناءً على الطابع اللي يحبه المالك."],
     ["ev/addmod_3","دراسة المدخل والمواقف","ضبط المدخل وباب المواقف والدرج مع المالك خطوة بخطوة على النموذج ثلاثي الأبعاد."],
     ["ev/addmod_4","الواجهة المعتمدة","واجهة حجرية دافئة بشرائح خشبية وإضاءة مدروسة، ضمن اشتراطات الرخصة."]]},
 {p:"salhiya_hj",t:"فيلا سكنية بالصالحية",l:"حي الصالحية، جدة · سكني",res:"تحويل كامل للطراز ليتوافق مع اشتراطات الهوية العمرانية لمنطقة جدة",
  s:[["ev/salmi_1","المقترح الأول","تصميم معاصر بواجهات بيضاء وتكسيات خشبية."],
     ["ev/salmi_2","الصيغة المعتمدة","إعادة صياغة الواجهة بالطابع الحجازي المعاصر: كتلة ترابية، كاسرات خشبية رأسية، وإفريز بفتحات مربعة."]]}
];
var view=$("#evView"); if(!view) return; var cur=0, st=0;
$("#evTabs").innerHTML=EVO.map(function(e,i){return '<button data-i="'+i+'"><img src="img/'+e.s[e.s.length-1][0]+'.jpg" alt="" loading="lazy"><span><b>'+e.t+'</b><small>'+e.s.length+' مراحل</small></span></button>';}).join("");
function layers(){ var e=EVO[cur]; $$("#evView img").forEach(function(x){x.remove();});
  e.s.forEach(function(x,k){var im=document.createElement("img"); im.src="img/"+x[0]+".jpg"; im.alt=x[1]; im.loading="lazy"; view.insertBefore(im,view.firstChild); im.dataset.k=k;}); }
function show(k){ st=k; var e=EVO[cur]; $$("#evView img").forEach(function(im){im.classList.toggle("on",+im.dataset.k===k);});
  $("#evBadge").textContent=(k+1)+" / "+e.s.length+" — "+e.s[k][1];
  $$("#evSteps li").forEach(function(li,j){li.classList.toggle("on",j===k);li.classList.toggle("done",j<k);}); }
function pick(i){ cur=i; var e=EVO[i]; $$("#evTabs button").forEach(function(b,j){b.classList.toggle("on",j===i);});
  $("#evTitle").textContent=e.t; $("#evLoc").textContent=e.l; $("#evRes").innerHTML="<b>النتيجة</b>"+e.res;
  $("#evSteps").innerHTML=e.s.map(function(x,k){return '<li data-k="'+k+'"><i>'+(k+1)+'</i><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div></li>';}).join("");
  $$("#evSteps li").forEach(function(li){li.onclick=function(){show(+li.dataset.k);};});
  layers(); show(e.s.length-1); }
$$("#evTabs button").forEach(function(b){b.onclick=function(){pick(+b.dataset.i);};});
var hb=$("#evHold"), keep=0;
function down(e){e.preventDefault(); keep=st; show(0); hb.classList.add("on");} function up(){ if(hb.classList.contains("on")){show(keep); hb.classList.remove("on");} }
hb.addEventListener("pointerdown",down); hb.addEventListener("pointerup",up); hb.addEventListener("pointerleave",up);
$("#evOpen").onclick=function(){ var k=(window.PROJECTS||[]).findIndex(function(p){return p.id===EVO[cur].p;}); if(k>-1&&window.openCase) window.openCase(k); };
$("#evAsk").onclick=function(){ var a=document.createElement("a"); a.href="https://wa.me/"+((window.SITE||{}).wa||"966507766852")+"?text="+encodeURIComponent("السلام عليكم، شفت رحلة تطوير التصميم في موقعكم وأبغى نفس التجربة لمشروعي."); a.target="_blank"; a.rel="noopener"; document.body.appendChild(a); a.click(); a.remove(); };
pick(0);
// تشغيل تلقائي للمراحل أول ما يظهر القسم
var played=false; new IntersectionObserver(function(es){ if(es[0].isIntersecting&&!played){ played=true; var n=EVO[cur].s.length; show(0); var k=0; var iv=setInterval(function(){ k++; if(k>=n){clearInterval(iv);return;} show(k); },1600); } },{threshold:.45}).observe(view);
})();

/* ---------- من 2D إلى 3D ---------- */
(function(){
var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
var P=[
 {t:"فيلا الرواشين الحجازية",p:"fanar",f:[["الدور الأرضي","p3d/dup_2d","p3d/dup_3d_g"],["الدور الأول",null,"p3d/dup_3d_f"],["السطح",null,"p3d/dup_3d_r"]]},
 {t:"فيلا بسطح مفتوح",p:"fadeela_v",f:[["الدور الأول","p3d/qr_2d_f","p3d/qr_3d_f"],["السطح والملحق","p3d/qr_2d_r","p3d/qr_3d_r"]]}
];
var st=$("#p3Stage"); if(!st) return; var a=$("#p32"), b=$("#p33"), r=$("#p3R"), cur=0, fl=0;
function setV(v){ b.style.opacity=v/100; st.classList.toggle("is2",v<50); }
r.oninput=function(){setV(+r.value);};
function floor(k){ fl=k; var x=P[cur].f[k]; $$("#p3Floors button").forEach(function(btn,j){btn.classList.toggle("on",j===k);});
  b.src="img/"+x[2]+".jpg"; if(x[1]){a.src="img/"+x[1]+".jpg"; a.style.display=""; r.disabled=false; st.classList.remove("only");} else {a.style.display="none"; r.value=100; setV(100); r.disabled=true; st.classList.add("only");} }
function proj(i){ cur=i; $$("#p3Proj button").forEach(function(btn,j){btn.classList.toggle("on",j===i);});
  $("#p3Floors").innerHTML=P[i].f.map(function(x,k){return '<button type="button">'+x[0]+(x[1]?'':' <small>3D</small>')+'</button>';}).join("");
  $$("#p3Floors button").forEach(function(btn,k){btn.onclick=function(){floor(k);};}); floor(0); }
$("#p3Proj").innerHTML=P.map(function(x){return '<button type="button">'+x.t+'</button>';}).join("");
$$("#p3Proj button").forEach(function(btn,i){btn.onclick=function(){proj(i);};});
$("#p3Cta").href="https://wa.me/"+((window.SITE||{}).wa||"966507766852")+"?text="+encodeURIComponent("السلام عليكم، عندي مخطط وأبغى أحوله لمسقط ثلاثي الأبعاد مفروش.");
st.onclick=function(){ if(window.openGallery){ var x=P[cur].f[fl]; window.openGallery([x[1],x[2]].filter(Boolean).map(function(s){return {src:"img/"+s+".jpg",t:P[cur].t,l:x[0]};}), x[1]&&+r.value<50?0:(x[1]?1:0)); } };
proj(0);
var done=false; new IntersectionObserver(function(es){ if(es[0].isIntersecting&&!done){ done=true; var t0=null; r.value=0; setV(0);
  setTimeout(function(){ requestAnimationFrame(function an(ts){ if(!t0)t0=ts; var p=Math.min(1,(ts-t0)/1800); var v=Math.round(p*100); r.value=v; setV(v); if(p<1) requestAnimationFrame(an); }); },700); } },{threshold:.5}).observe(st);
})();

/* ---------- ليل / نهار ---------- */
(function(){
var H=document.documentElement, b=document.getElementById("themeBtn");
function autoNight(){ var hr=+new Date().toLocaleString("en-US",{timeZone:"Asia/Riyadh",hour:"numeric",hour12:false}); return hr>=18||hr<6; }
function pref(){ try{return localStorage.getItem("fp_theme");}catch(e){return null;} }
function apply(n){ H.classList.toggle("night",n); var m=document.querySelector('meta[name=theme-color]'); if(m) m.content=n?"#0f1113":"#0e0f11";
  if(b){ b.title=n?"الوضع النهاري":"الوضع الليلي"; b.setAttribute("aria-label",b.title);} }
apply(pref()?pref()==="night":autoNight());
if(b) b.onclick=function(){ var n=!H.classList.contains("night"); try{ if(n===autoNight()) localStorage.removeItem("fp_theme"); else localStorage.setItem("fp_theme",n?"night":"day"); }catch(e){} apply(n); };
setInterval(function(){ if(!pref()) apply(autoNight()); },600000);
})();

/* ---------- project card video preview ---------- */
(function(){
  function wire(){ document.querySelectorAll(".pc").forEach(function(card){ var p=(window.PROJECTS||[])[+card.dataset.i]; if(!p||!p.vid||card.querySelector(".pc-vid")) return;
    var b=document.createElement("span"); b.className="pc-vbadge"; b.textContent="🎬 فيلم"; card.appendChild(b);
    if(matchMedia("(hover:hover)").matches){ var v=document.createElement("video"); v.className="pc-vid"; v.muted=true; v.loop=true; v.playsInline=true; v.preload="none"; card.insertBefore(v,card.querySelector("figcaption"));
      card.addEventListener("mouseenter",function(){ if(!v.src) v.src=p.vid; v.play().then(function(){card.classList.add("vplay");}).catch(function(){}); });
      card.addEventListener("mouseleave",function(){ v.pause(); card.classList.remove("vplay"); }); } }); }
  wire(); new MutationObserver(wire).observe(document.getElementById("pGrid")||document.body,{childList:true});
})();

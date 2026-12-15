/* تتبع التحويلات — اسم الحدث فقط، بلا أسماء ولا أرقام ولا بيانات أرض */
window.trackEvent=function(name){ try{ var g=(window.SITE||{}).goatcounter; if(!g||!/^[a-z0-9-]+$/.test(g)) return; var u="https://"+g+".goatcounter.com/count?e=true&p="+encodeURIComponent(String(name).replace(/[^a-z0-9_-]/gi,""))+"&rnd="+Math.random().toString(36).slice(2); if(navigator.sendBeacon) navigator.sendBeacon(u); else new Image().src=u; }catch(e){} };
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var S=window.SITE, SV=window.SERVICES, PR=window.PROJECTS, TM=window.TEAM;
var LANG="ar";
try{ var sl=localStorage.getItem("fp_lang"); if(sl) LANG=sl; }catch(e){}

/* ---------------- i18n ---------------- */
var T={en:{st_eye:"A palace, frame by frame",st_h:"Classical palace — Jeddah",st1:"The grand gate",st1p:"Hand-wrought iron and gold, opening onto a stone forecourt and fountain.",st2:"The reception hall",st2p:"Double-height columns, crystal chandeliers and an imperial marble staircase.",st3:"The majlis",st3p:"Saudi hospitality in ivory and gold, carved panels and soft daylight.",st4:"At night",st4p:"Lighting designed to reveal every carved detail of the facade.",st_cta:"Start designing your project",n_3d:"3D Villa",v_eye:"Try it yourself · 3D",v_md:"Project",v_m1:"Palace",v_m2:"Hejazi villa",v_h:"Step inside the palace… and style it your way",v_p:"Pick the style, facade colour, rawashin colour and time of day. Orbit the villa or walk its courtyard — on your phone, just move it. Then share your pick with the family to vote.",v_load:"Preparing the villa…",v_st:"Style",v_s1:"Traditional",v_s2:"Transitional",v_s3:"Contemporary",v_wl:"Facade",v_wd:"Woodwork",v_tm:"Time",v_in:"🛋️ Go inside",v_sh:"👨‍👩‍👧 Share with family",v_or:"Request this design",v_hint:"Drag to orbit · scroll or pinch to zoom",v_note:"Illustrative model inspired by the Hejazi architecture guidelines — the real design is prepared for your plot and approved by the Amanah.",
brand:"Almarhala Aloula",brand_s:"ENGINEERING CONSULTANTS",n_about:"About",n_services:"Services",n_journey:"Your Journey",n_projects:"Projects",n_team:"Team",n_contact:"Contact",cta_quote:"Get a Quote",
h_kick:"Licensed engineering office · Jeddah · Since 2021",h_t1:"Credibility is our title.",h_t2:"Creativity, our goal.",h_p:"From the first idea to the keys of your building: design, permits, supervision and surveying — under one roof, delivered by a specialised Saudi team.",h_cta1:"Start your project",h_cta2:"View our work",h_now:"Now showing",
a_eye:"About us",a_h:"A fresh start, built on major-project experience",a_p1:"Almarhala Aloula Engineering Consultants is a Saudi office licensed by the Saudi Council of Engineers, offering integrated engineering solutions for individuals and companies — from architectural and interior design to building permits, supervision, certificates and surveying.",a_p2:"We believe the first phase of any project is what makes it succeed. So we start with the right study and precise design — and stay with you until the building becomes reality.",
v1:"Client satisfaction first",v1d:"We measure success by our clients' trust and return.",v2:"Smart use of resources",v2d:"Intelligent design that saves cost without cutting quality.",v3:"Fixed, fair prices",v3d:"Clear offers from day one, no surprises.",v4:"National talent",v4d:"A specialised Saudi technical and admin team.",a_since:"AH · Founded",
s1:"Executed projects",s1d:"Residential, commercial and Hejazi identity",s2:"Clients served",s2d:"Individuals and companies in Jeddah",s3:"Years in Jeddah",s3d:"Since founding in 1442 AH",s4:"Site supervision projects",s4d:"On-site construction follow-up",s_src:"Office figures as of December 2026",
sv_eye:"Our services",sv_h:"Everything your property needs — in one office",t_all:"All",t_design:"Design",t_permits:"Permits & certificates",t_site:"Supervision & build",t_survey:"Survey & real estate",
j_eye:"Your project journey",j_h:"From empty land to the front-door key",j_p:"Scroll to see how we stay with you at every stage — no other party needed.",
f_eye:"From plan to reality",f_h:"An integrated mixed-use residential complex",f_p:"Drag the divider to see how a carefully studied master plan becomes a living project: stepped residential blocks, green courtyards and safe pedestrian paths.",f_c1:"Urban planning",f_c2:"Architecture",f_c3:"Landscape",f_c4:"3D visualisation",f_l1:"Plan",f_l2:"Reality",
p_eye:"Our work",p_h:"Projects we are proud to sign",pt_res:"Residential",pt_com:"Commercial",pt_fac:"Facades",pt_int:"Interiors",pt_str:"Structural",pt_hej:"Hejazi",
se_eye:"Design sectors",se_h:"We design for every sector in its own language",se1:"Villas & residential",se1d:"Villas, apartment buildings and complexes.",se2:"Markets & commercial",se2d:"Showrooms, shops and offices.",se3:"Workshops & factories",se3d:"Industrial facilities and warehouses.",se4:"Schools & services",se4d:"Educational, service and leisure buildings.",se5:"Mosques & gardens",se5d:"Mosques, plazas and landscaping.",se6:"Interior design",se6d:"Majlis, living rooms, bathrooms and entrances with photoreal visuals.",
tm_eye:"Our team",tm_h:"Engineering minds, one spirit",tm_p:"Specialised engineers with experience in the Kingdom's largest projects.",
tr_eye:"Accreditations",tr_h:"Trust you can verify",cr1:"Saudi Council of Engineers licence",cr2:"Commercial Registration",cr3:"Jeddah Chamber membership",cr4:"Registered with ZATCA & National Address",cr4v:"Fully compliant entity",pl_t:"We handle your transactions on the official platforms",pl1:"Balady",pl2:"Jeddah Municipality",pl3:"Ehkaam",pl4:"Real-Estate Subdivision",pl5:"Saudi Council of Engineers",pl6:"Saudi Electricity Co.",pl7:"State Properties Authority",pl8:"Sakani",cl_t:"Some of our clients & partners",
q_eye:"A quote in one minute",q_h:"Tell us about your project — we'll handle the rest",q_p:"Three quick steps and your message reaches us on WhatsApp, ready for a specialist engineer to call you.",q_ph:"Office phone",q_mb:"Mobile / WhatsApp",
w1:"What type of property?",o1:"Villa",o2:"Apartment building",o3:"Commercial building",o4:"Land",o5:"Industrial facility",o6:"Other",w2:"Which services do you need?",w3:"Your contact details",f_name:"Name",f_dist:"District / City",f_note:"Extra details (optional)",w_back:"Back",w_next:"Next",w_send:"Send on WhatsApp",
kb_e:"Knowledge hub",kb_h:"Saudi Engineering Guides Library",kb_p:"Plain-language guides from official sources: building permits, regulations, the building code and urban identity →",
c_eye:"Contact us",c_h:"Visit us — or let us visit your site",c_addr:"Address",c_addrv:"Amr Ibn Abi Waqqas St, Al-Rahmaniyah, Jeddah 23763",c_mail:"Email",c_wa:"Message us on WhatsApp",c_dir:"Directions",
f_full:"Almarhala Aloula Engineering Consultants",f_dev:"Website design & development:",f_devn:"Eng. Mojtaba Idris",f_links:"Links",f_lic:"Licences",cr1s:"SCE",cr2s:"CR",cr3s:"Chamber",f_rights:"All rights reserved",fab_wa:"Chat with us",cred:"Website designed & developed by:",cred_n:"Eng. Mojtaba Mohammed Abdullah Idris",
d_need:"What we need from you",d_cta:"Request this service",copied:"copied",view:"View",photos:"photos",
mq:["Architectural design","Building permits","Engineering supervision","Interior design","Occupancy certificates","Surveying","Unit subdivision","Facade design","Electrical loads","Project management"],
J:[["Survey & study","Survey decision, deed check and site study.","Survey"],["Design","Architecture, structure and MEP to the code.","Design"],["Permit","Balady submission and municipal follow-up.","Permits"],["Build","Execution through our contracting arm.","Contracting"],["Supervision","Stage-by-stage inspection with reports.","Supervision"],["Handover","Occupancy & compliance certificates.","Certificates"]]
}};
var AR={mq:["التصميم المعماري","رخص البناء","الإشراف الهندسي","التصميم الداخلي","شهادات الإشغال","الأعمال المساحية","فرز الوحدات العقارية","تصميم الواجهات","بيان الأحمال الكهربائية","إدارة المشاريع"],
J:[["المساحة والدراسة","القرار المساحي، التحقق من الصك، ودراسة الموقع.","مساحة"],["التصميم","معماري وإنشائي وكهروميكانيكي وفق الكود.","تصميم"],["الرخصة","الرفع على بلدي ومتابعة الأمانة حتى الإصدار.","رخص"],["التنفيذ","البناء عبر ذراعنا التنفيذي للمقاولات.","مقاولات"],["الإشراف","تفتيش كل مرحلة بتقارير موثقة.","إشراف"],["التسليم","شهادة الإشغال وشهادة الامتثال.","شهادات"]],
d_need:"ما نحتاجه منك",d_cta:"اطلب هذه الخدمة",copied:"تم النسخ",view:"عرض",photos:"صور",pt_hej:"حجازي",w_send:"إرسال عبر واتساب",w_next:"التالي"};
// capture Arabic defaults from DOM
$$("[data-i18n]").forEach(function(el){ if(!AR[el.dataset.i18n]) AR[el.dataset.i18n]=el.innerHTML; });
T.ar=AR;
function t(k){return (T[LANG]&&T[LANG][k]!=null)?T[LANG][k]:AR[k];}
function L(o){return o[LANG]||o.ar;}

/* ---------------- icons ---------------- */
var IC={
pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
facade:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-5h6v5M8 11h2M14 11h2"/>',
sofa:'<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
doc:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13l2 2 4-4"/>',
helmet:'<path d="M3 17h18M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6h4v4M3 17v2h18v-2"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>',
merge:'<path d="M3 4h7v7H3zM14 13h7v7h-7z"/><path d="M10 7h4a3 3 0 0 1 3 3v3"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M4 4v4h4M20 20v-4h-4"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
store:'<path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8"/><path d="M10 21v-5h4v5"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
crane:'<path d="M6 21V3l12 4H6M14 7v4M4 21h6M6 9l-3 3"/><rect x="12" y="11" width="4" height="3"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24">'+(IC[n]||IC.doc)+'</svg>';}

/* ---------------- render ---------------- */
var HERO=["palace","furusiyah","villa_classic","cx1","salhiya22","salhiya21"];
function render(){
  document.documentElement.lang=LANG; document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
  $("#langBtn").textContent=LANG==="ar"?"EN":"ع";
  $$("[data-i18n]").forEach(function(el){var v=t(el.dataset.i18n); if(v!=null) el.innerHTML=v;});
  // marquee
  var mq=t("mq"), h=""; for(var r=0;r<4;r++) mq.forEach(function(x){h+="<span>"+x+"</span>";}); $("#mq").innerHTML=h;
  // services
  $("#svGrid").innerHTML=SV.map(function(s,i){var o=L(s);return '<article class="sv rv" data-cat="'+s.cat+'" data-id="'+s.id+'" tabindex="0"><span class="n">'+String(i+1).padStart(2,"0")+'</span><div class="ic">'+icon(s.ic)+'</div><b>'+o.t+'</b><p>'+o.s+'</p><span class="more">'+(LANG==="ar"?"التفاصيل":"Details")+'</span></article>';}).join("");
  $("#fSvc").innerHTML=SV.slice(0,6).map(function(s){return '<li><a href="#services">'+L(s).t+'</a></li>';}).join("");
  // wizard services
  $("#wSvc").innerHTML=SV.map(function(s){return '<button type="button" data-v="'+AR_T(s)+'">'+L(s).t+'</button>';}).join("");
  // journey
  $("#jSteps").innerHTML=t("J").map(function(j,i){return '<li><div class="k">'+String(i+1).padStart(2,"0")+'</div><b>'+j[0]+'</b><span>'+j[1]+'</span><em>'+j[2]+'</em></li>';}).join("");
  // projects
  var big=[0,2,6], tall=[4,8];
  $("#pGrid").innerHTML=PR.map(function(p,i){var o=L(p),n=1+(p.more?p.more.length:0);
    return '<figure class="pc reveal'+(big.indexOf(i)>-1?' w':'')+(tall.indexOf(i)>-1?' t':'')+'" data-cat="'+[p.cat].concat(p.tags||[]).join(" ")+'" data-q="'+(p.ar.t+" "+p.ar.l+" "+p.en.t+" "+p.en.l+" "+(p.ar.ty||"")).toLowerCase()+'" data-i="'+i+'"><img src="img/'+(p.th||p.img)+'.jpg" alt="'+o.t+' — '+o.l+'" loading="lazy">'+(n>1?'<span class="cnt">'+n+' '+t("photos")+'</span>':'')+(p.feat?'<span class="pc-new">'+(LANG==="ar"?"مشروع "+p.yr:p.yr+" project")+'</span>':'')+'<figcaption class="cap"><small>'+catName(p.cat)+((p.tags||[]).indexOf("hej")>-1?' · '+(LANG==="ar"?"حجازي":"Hejazi"):'')+'</small><b>'+o.t+'</b><span>'+o.l+'</span><em class="pc-go">'+(LANG==="ar"?"ملف المشروع ←":"Case study →")+'</em></figcaption></figure>';}).join("");
  // team
  $("#teamGrid").innerHTML=TM.map(function(m,i){var o=L(m);return '<div class="tm rv'+(i<2?' lead-c':'')+'"><div class="ph"><img src="img/'+m.img+'.png" alt="'+o.n+'" loading="lazy"></div><b>'+o.n+'</b><span>'+o.r+'</span>'+(o.d?'<small class="tm-d">'+o.d+'</small>':'')+'</div>';}).join("");
  buildLogos();
  buildHero(); applySplit(); bindDynamic(); observe(); setWiz(wizStep);
  $("#yr").textContent=new Date().getFullYear();
  filterTabs("#svTabs",".sv"); filterTabs("#pTabs",".pc");
}
function AR_T(s){return s.ar.t;}
function catName(c){var m={res:"pt_res",com:"pt_com",fac:"pt_fac",int:"pt_int",str:"pt_str"};return t(m[c]);}

/* ---------------- hero slideshow ---------------- */
var hIdx=0,hTimer,DUR=6500;
function buildHero(){
  var box=$("#heroSlides");
  if(!box.children.length){ box.innerHTML=HERO.map(function(n,i){return '<div class="sl'+(i===0?' on':'')+'"><img src="img/'+n+'.jpg" alt="" '+(i?'loading="lazy"':'fetchpriority="high"')+'></div>';}).join(""); }
  $("#heroDots").innerHTML=HERO.map(function(_,i){return '<button aria-label="'+(i+1)+'" style="--dur:'+DUR+'ms"><i></i></button>';}).join("");
  $$("#heroDots button").forEach(function(b,i){b.onclick=function(){goHero(i);};});
  goHero(hIdx,true);
}
function goHero(i,first){
  var sl=$$("#heroSlides .sl"); hIdx=(i+sl.length)%sl.length;
  sl.forEach(function(s,k){s.classList.toggle("on",k===hIdx);});
  $$("#heroDots button").forEach(function(b,k){b.classList.remove("on"); if(k===hIdx){void b.offsetWidth;b.classList.add("on");}});
  var p=PR.filter(function(x){return x.img===HERO[hIdx];})[0]||PR[0], cap=$(".hero-cap");
  cap.classList.add("sw");
  setTimeout(function(){$("#heroCap").textContent=L(p).t;$("#heroLoc").textContent=L(p).l;cap.classList.remove("sw");},first?0:350);
  clearTimeout(hTimer); hTimer=setTimeout(function(){goHero(hIdx+1);},DUR);
}

/* ---------------- split headings ---------------- */
function applySplit(){
  $$(".split").forEach(function(el){ el.classList.remove("in"); el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w,i){return '<span class="w"><span style="transition-delay:'+(i*60)+'ms">'+w+'</span></span>';}).join(" "); });
  $$(".hero-t .ln").forEach(function(el){ el.innerHTML='<span>'+el.textContent+'</span>'; });
}

/* ---------------- observers ---------------- */
var io;
function observe(){
  if(io) io.disconnect();
  io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); if(e.target.dataset.count!=null) countUp(e.target); io.unobserve(e.target);} });},{threshold:.15,rootMargin:"0px 0px -8% 0px"});
  $$(".rv,.split,.pc.reveal,[data-count]").forEach(function(el,i){ if(el.classList.contains("rv")||el.classList.contains("reveal")) el.style.transitionDelay=((i%4)*80)+"ms"; io.observe(el); });
}
/* شريط العملاء: حركة هادئة بسرعة ثابتة، تتوقف عند المرور أو خارج الشاشة، وتختفي لمن يفضّل تقليل الحركة */
function buildLogos(){
  var box=document.querySelector(".logos"), tr=$("#logos"); if(!box||!tr||!window.CLIENTS) return;
  var one=window.CLIENTS.map(function(c){return '<figure class="lg" title="'+c.n+'"><img src="img/clients/'+c.id+'-w.png" alt="'+c.n+'" width="'+c.w+'" height="'+c.h+'" loading="lazy" decoding="async"></figure>';}).join("");
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(still){ tr.innerHTML=one; box.classList.add("still"); return; }
  var setW=window.CLIENTS.length*(window.innerWidth<600?150:200), reps=Math.max(1,Math.ceil((box.clientWidth||1400)/setW));
  var half=""; for(var i=0;i<reps;i++) half+=one;
  tr.innerHTML=half+half.replace(/<figure /g,'<figure aria-hidden="true" ');
  tr.style.animationDuration=Math.round(setW*reps/28)+"s";   /* ≈28 بكسل في الثانية */
  if("IntersectionObserver" in window) new IntersectionObserver(function(es){ box.classList.toggle("off",!es[0].isIntersecting); }).observe(box);
}
function countUp(el){
  var end=+el.dataset.count, st=null, d=1800; if(matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent=end; return; }
  function f(ts){ if(!st) st=ts; var p=Math.min((ts-st)/d,1), e=1-Math.pow(1-p,4); el.textContent=Math.round(end*e); if(p<1) requestAnimationFrame(f); }
  setTimeout(function(){requestAnimationFrame(f);}, el.closest('#hero')?1400:0);
}

/* ---------------- filters ---------------- */
function filterTabs(tabs,items){
  $$(tabs+" button").forEach(function(b){ b.onclick=function(){
    $$(tabs+" button").forEach(function(x){x.classList.remove("on");}); b.classList.add("on");
    var f=b.dataset.f; var q=(document.getElementById("pSearch")&&items===".pc")?document.getElementById("pSearch").value.trim().toLowerCase():""; $$(items).forEach(function(it){ var show=(f==="all"||it.dataset.cat.split(" ").indexOf(f)>-1)&&(!q||(it.dataset.q||"").indexOf(q)>-1); it.classList.toggle("hide",!show); if(show){it.classList.add("in");} });
  };});
}

/* ---------------- dynamic bindings ---------------- */
function bindDynamic(){
  $$(".sv").forEach(function(c){
    c.onmousemove=function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");};
    c.onclick=function(){openDrawer(c.dataset.id);};
    c.onkeydown=function(e){if(e.key==="Enter")openDrawer(c.dataset.id);};
  });
  $$(".pc").forEach(function(c){ c.onclick=function(){ if(window.openCase) window.openCase(+c.dataset.i); else openLB(+c.dataset.i);}; });
  $$("#wSvc button,.opts[data-name=type] button").forEach(function(b){ b.onclick=function(){
    var multi=b.parentNode.classList.contains("multi");
    if(!multi) $$("button",b.parentNode).forEach(function(x){x.classList.remove("on");});
    b.classList.toggle("on", multi? !b.classList.contains("on") : true);
    if(!multi) setTimeout(function(){setWiz(2);},250);
  };});
  hoverCursor();
}

/* ---------------- drawer ---------------- */
function openDrawer(id){
  var s=SV.filter(function(x){return x.id===id;})[0]; if(!s) return; var o=L(s);
  var msg=encodeURIComponent((LANG==="ar"?"السلام عليكم، أرغب في خدمة: ":"Hello, I'm interested in: ")+o.t);
  $("#drBody").innerHTML='<div class="ic">'+icon(s.ic)+'</div><h3>'+o.t+'</h3><p class="s">'+o.s+'</p><p>'+o.d+'</p><h4>'+t("d_need")+'</h4><ul>'+o.need.map(function(n){return "<li>"+n+"</li>";}).join("")+'</ul><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+S.wa+'?text='+msg+'">'+t("d_cta")+'</a>';
  $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden","false"); document.body.classList.add("lock");
}
function closeDrawer(){ $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden","true"); document.body.classList.remove("lock"); }
$$("#drawer [data-close]").forEach(function(b){b.onclick=closeDrawer;});

/* ---------------- lightbox ---------------- */
var lbList=[],lbI=0;
function openLB(pi){
  lbList=[]; PR.forEach(function(p,k){ var o=L(p); [p.img].concat(p.more||[]).forEach(function(im,j){ lbList.push({src:"img/"+im+".jpg",t:o.t,l:o.l,start:k===pi&&j===0}); }); });
  lbI=lbList.findIndex(function(x){return x.start;}); showLB();
  $("#lb").classList.add("open"); document.body.classList.add("lock");
}
function showLB(){ var x=lbList[lbI]; var im=$("#lbImg"); im.style.opacity=0; var hq=new Image(); hq.onload=function(){im.src=x.src;im.style.opacity=1;}; hq.src=x.src; $("#lbCap").innerHTML="<b>"+x.t+"</b>"+x.l; $("#lbCount").textContent=(lbI+1)+" / "+lbList.length; }
function stepLB(d){ lbI=(lbI+d+lbList.length)%lbList.length; showLB(); }
function closeLB(){ $("#lb").classList.remove("open"); document.body.classList.remove("lock"); }
window.openGallery=function(list,i){ lbList=list; lbI=i||0; showLB(); $("#lb").classList.add("open"); document.body.classList.add("lock"); };
$(".lb-x").onclick=closeLB; $(".lb-next").onclick=function(){stepLB(LANG==="ar"?1:1);}; $(".lb-prev").onclick=function(){stepLB(-1);};
$("#lb").addEventListener("click",function(e){ if(e.target.id==="lb") closeLB(); });
var tx=0; $("#lb").addEventListener("touchstart",function(e){tx=e.touches[0].clientX;},{passive:true});
$("#lb").addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50) stepLB(dx>0?1:-1);});
document.addEventListener("keydown",function(e){
  if($("#lb").classList.contains("open")){ if(e.key==="Escape") closeLB(); if(e.key==="ArrowLeft") stepLB(1); if(e.key==="ArrowRight") stepLB(-1); }
  if(e.key==="Escape") closeDrawer();
});

/* ---------------- compare slider ---------------- */
(function(){
  var c=$("#compare"), drag=false;
  function set(x){ var r=c.getBoundingClientRect(); var p=Math.max(0,Math.min(1,(x-r.left)/r.width)); c.style.setProperty("--p",(p*100)+"%"); }
  c.addEventListener("pointerdown",function(e){drag=true;c.setPointerCapture(e.pointerId);set(e.clientX);});
  c.addEventListener("pointermove",function(e){ if(drag) set(e.clientX); });
  c.addEventListener("pointerup",function(){drag=false;});
  // intro sweep
  var done=false; new IntersectionObserver(function(es){ if(es[0].isIntersecting&&!done){done=true; var st=null; requestAnimationFrame(function a(ts){ if(!st) st=ts; var p=(ts-st)/1800; if(p<1){ var v=50+Math.sin(p*Math.PI*2)*30; c.style.setProperty("--p",v+"%"); requestAnimationFrame(a);} else c.style.setProperty("--p","50%"); }); } },{threshold:.5}).observe(c);
})();

/* ---------------- sectors accordion ---------------- */
var secIO=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.style.backgroundImage="url("+e.target.dataset.bg+")"; secIO.unobserve(e.target);} });},{rootMargin:"300px"}):null;
$$(".sector").forEach(function(s){ if(secIO) secIO.observe(s); else s.style.backgroundImage="url("+s.dataset.bg+")"; var on=function(){ $$(".sector").forEach(function(x){x.classList.remove("on");}); s.classList.add("on"); }; s.addEventListener("mouseenter",on); s.addEventListener("click",on); });

/* ---------------- wizard ---------------- */
var wizStep=1;
function setWiz(n){
  wizStep=n; $$(".w-pane").forEach(function(p){p.classList.toggle("on",+p.dataset.step===n);});
  $$(".w-steps i").forEach(function(i,k){i.className=k+1<n?"done":k+1===n?"on":"";});
  $("#wBack").style.visibility=n>1?"visible":"hidden";
  $("#wNext").textContent=n===3?t("w_send"):t("w_next");
}
$("#wBack").onclick=function(){ setWiz(Math.max(1,wizStep-1)); };
$("#wNext").onclick=function(){
  var pane=$('.w-pane[data-step="'+wizStep+'"]');
  if(wizStep<3){ if(!$("button.on",pane)){ pane.classList.remove("shake"); void pane.offsetWidth; pane.classList.add("shake"); return; } setWiz(wizStep+1); return; }
  var f=$("#wiz"), name=f.name.value.trim(); if(!name){ f.name.focus(); f.name.classList.add("shake"); return; }
  var type=$('.opts[data-name=type] button.on').dataset.v, svcs=$$("#wSvc button.on").map(function(b){return "• "+b.dataset.v;}).join("\n");
  var msg="السلام عليكم، أرغب في عرض سعر من مكتب المرحلة الأولى:\n\nنوع العقار: "+type+"\nالخدمات المطلوبة:\n"+svcs+"\n\nالاسم: "+name+(f.dist.value?"\nالموقع: "+f.dist.value:"")+(f.note.value?"\nتفاصيل: "+f.note.value:"");
  (function(u){var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();})("https://wa.me/"+S.wa+"?text="+encodeURIComponent(msg)); window.trackEvent("quote_submit");
};

/* ---------------- copy licence numbers ---------------- */
$$(".copy").forEach(function(b){ b.onclick=function(){ try{navigator.clipboard.writeText(b.dataset.v);}catch(e){} b.dataset.tip=t("copied"); setTimeout(function(){b.dataset.tip="";},1500); }; });

/* ---------------- header, progress, journey, parallax ---------------- */
var lastY=0, hdr=$("#hdr"), prog=$("#progress");
function onScroll(){
  var y=window.scrollY, H=document.documentElement.scrollHeight-innerHeight;
  hdr.classList.toggle("solid",y>40);
  hdr.classList.toggle("hide",y>lastY&&y>innerHeight*.9&&!document.body.classList.contains("menu"));
  lastY=y; prog.style.width=(y/H*100)+"%";
  // journey
  var j=$(".journey"), r=j.getBoundingClientRect(), p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/(r.height+innerHeight*.2)));
  var mob=innerWidth<=900; $("#jFill").style[mob?"height":"width"]=(p*100)+"%"; $("#jFill").style[mob?"width":"height"]="100%";
  var steps=$$("#jSteps li"); steps.forEach(function(li,i){ li.classList.toggle("on", p>=(i/(steps.length))*0.98 && p>0.02); });
  // active nav
  $$("#nav a").forEach(function(a){ var s=$(a.getAttribute("href")); if(s){ var b=s.getBoundingClientRect(); a.classList.toggle("on",b.top<innerHeight*.4&&b.bottom>innerHeight*.4);} });
  // hero parallax
  if(y<innerHeight){ $(".hero-in").style.transform="translateY("+(y*.25)+"px)"; $(".hero-in").style.opacity=1-y/(innerHeight*.9); }
}
addEventListener("scroll",function(){requestAnimationFrame(onScroll);},{passive:true});

/* mouse parallax on hero + tilt */
$("#hero").addEventListener("mousemove",function(e){ var x=(e.clientX/innerWidth-.5), y=(e.clientY/innerHeight-.5); var img=$("#heroSlides .sl.on img"); if(img) img.style.translate=(x*-18)+"px "+(y*-12)+"px"; });
$$(".tilt").forEach(function(el){ el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5; el.style.transform="perspective(900px) rotateY("+(x*8)+"deg) rotateX("+(-y*8)+"deg)";}); el.addEventListener("mouseleave",function(){el.style.transform="";}); el.style.transition="transform .5s cubic-bezier(.16,1,.3,1)"; });

/* magnetic buttons */
$$(".mag").forEach(function(b){ b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)";}); b.addEventListener("mouseleave",function(){b.style.transform="";}); });

/* custom cursor */
var cur=$("#cursor"), cx=0,cy=0,tx2=0,ty2=0;
addEventListener("mousemove",function(e){tx2=e.clientX;ty2=e.clientY;cur.style.opacity=1;});
(function loop(){ cx+=(tx2-cx)*.18; cy+=(ty2-cy)*.18; cur.style.transform="translate("+cx+"px,"+cy+"px)"; requestAnimationFrame(loop); })();
function hoverCursor(){
  $$(".pc,.compare").forEach(function(el){ el.onmouseenter=function(){cur.classList.add("big");cur.firstChild.textContent=el.classList.contains("compare")?"⟷":t("view");}; el.onmouseleave=function(){cur.classList.remove("big");}; });
}

/* mobile menu + lang */
$("#menuBtn").onclick=function(){ document.body.classList.toggle("menu"); };
$$("#nav a").forEach(function(a){ a.addEventListener("click",function(){document.body.classList.remove("menu");}); });
$("#langBtn").onclick=function(){ LANG=LANG==="ar"?"en":"ar"; try{localStorage.setItem("fp_lang",LANG);}catch(e){} render(); onScroll(); };

/* ---------------- boot ---------------- */
render();
var bar=$(".ld-bar i"), imgs=$$("#heroSlides img").slice(0,1), loaded=0, t0=Date.now();
var fin=false;function finish(){ if(fin) return; fin=true; var wait=Math.max(0,1700-(Date.now()-t0)); setTimeout(function(){ $("#loader").classList.add("done"); document.body.classList.add("ready"); onScroll(); setTimeout(function(){$("#loader").remove();},1200); },wait); }
bar.style.width="30%";
imgs.forEach(function(im){ if(im.complete) {loaded++;} else im.addEventListener("load",function(){loaded++;bar.style.width="100%";finish();}); });
if(loaded===imgs.length){ bar.style.width="100%"; finish(); }
setTimeout(finish,4500);
})();
/* ---- المشروع المميز: بطاقة تفتح معرضاً ---- */
(function(){var c=document.querySelector(".feat-card"); if(!c) return;
  var G=[["palace","الواجهة الرئيسية"],["palace_gate","البوابة الكبرى والنافورة"],["palace_hall","صالة الاستقبال"],["palace_majlis","المجلس"],["palace_night","الواجهة ليلاً"]];
  function open(i){ window.openGallery(G.map(function(g){return {src:"img/"+g[0]+".jpg",t:"قصر بطابع كلاسيكي",l:g[1]};}),i); }
  var main=c.querySelector(".fc-main"), cur=0;
  c.querySelectorAll(".fc-thumbs button").forEach(function(b){ b.addEventListener("mouseenter",function(){ cur=+b.dataset.g; main.src="img/"+G[cur][0]+".jpg"; });
    b.addEventListener("click",function(e){ e.stopPropagation(); open(+b.dataset.g); }); });
  c.querySelector(".fc-media").addEventListener("click",function(){ open(cur); });
  c.addEventListener("keydown",function(e){ if(e.key==="Enter") open(cur); });
})();

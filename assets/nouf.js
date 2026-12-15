/* =========================================================
   نوف — المستشارة الذكية (شخصية متحركة + محادثة + حاسبة + حدّد سعرك + عرض سعر رسمي)
   ========================================================= */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var C=window.NOUF||{}, S=window.SITE, KB=window.KB||[], PRICING=window.PRICING||[], COST=window.COST;
var AR=function(){return document.documentElement.lang!=="en"};
var fmt=function(n){return Math.round(n).toLocaleString("en-US")};
/* مبلغ مقرّب لأقرب 10 آلاف بصيغة مقروءة: «مليون و820 ألف» */
var sar=function(n){n=Math.round(n/10000)*10000;var m=Math.floor(n/1e6),k=Math.round((n-m*1e6)/1000);
  var ms=m===0?"":m===1?"مليون":m===2?"مليونين":(m<=10?m+" ملايين":m+" مليون");
  if(!ms) return fmt(k)+" ألف"; return k?ms+" و"+k+" ألف":ms;};

/* ---------- الشخصية: نوف — محرّك حركة حيّ ---------- */
var IMG="img/nouf/";
var POSES=["present","wave","think","point","walk1","walk2"];
var el=document.createElement("div"); el.id="nouf"; el.setAttribute("role","button"); el.setAttribute("aria-label","نوف — المستشارة الذكية"); el.className="p-present";
el.innerHTML='<div class="n-pos"><div class="n-flip"><div class="n-rig"><div class="n-body">'+
  POSES.map(function(p){return '<img class="n-pose n-'+p+'" src="'+IMG+p+'.webp" alt="" draggable="false">';}).join("")+
  '<video class="n-pose n-vid" muted playsinline preload="auto" src="'+IMG+'wave.webm"></video>'+
  '<img class="n-blink" src="'+IMG+'blink.webp" alt="" draggable="false"></div></div></div><div class="shadow"></div></div><div class="n-badge">1</div><div class="n-bubble" id="nBub"></div>';
document.body.appendChild(el);
var rig=el.querySelector(".n-rig"), flip=el.querySelector(".n-flip");
var hl=document.createElement("div"); hl.id="nHL"; document.body.appendChild(hl);
var MOB=function(){return innerWidth<760;};
var W=function(){return el.offsetWidth;}, H=function(){return el.offsetHeight;};

var bubT,poseT,cur="present";
var VID=null, VOK=!/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
function vidWave(){ if(!VOK) return false; VID=VID||el.querySelector(".n-vid"); if(!VID) return false; try{ VID.currentTime=0; var pr=VID.play(); if(pr&&pr.catch) pr.catch(function(){el.classList.remove("p-vid");}); el.classList.add("p-vid"); VID.onended=function(){el.classList.remove("p-vid");}; return true; }catch(e){ return false; } }
function pose(p,ms){ if(walking&&p!=="walk1"&&p!=="walk2") return; if(p==="wave"&&vidWave()){ p="present"; } el.classList.remove("p-"+cur); cur=p; el.classList.add("p-"+p); clearTimeout(poseT); if(ms) poseT=setTimeout(function(){ pose("present"); },ms); }
function say(html,ms){ $("#nBub").innerHTML=html; el.classList.add("talk"); placeBubble(); clearTimeout(bubT); bubT=setTimeout(function(){el.classList.remove("talk");},ms||5200); }
function face(dir){ flip.style.transform=dir>0?"scaleX(-1)":"none"; } // الصور تنظر لليسار؛ dir>0 = يمين
function placeBubble(){ var b=$("#nBub"), x=pos.x; b.classList.toggle("lft", x+W()/2 < innerWidth/2); b.classList.toggle("below", pos.y<210); }

/* موضع نوف على الشاشة (fixed) */
var pos={x:0,y:0};
function home(){ var m=MOB(), ltr=document.documentElement.dir==="ltr"; return { x: ltr? innerWidth-W()-(m?8:20) : (m?innerWidth-W()-8:innerWidth-W()-20), y: innerHeight-H()-(m?86:24) }; }
function setPos(x,y){ pos.x=x; pos.y=y; el.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)"; }

/* المشي: تبديل خطوتين + اهتزاز طبيعي */
var walking=false, walkRaf=0;
function walkTo(x,y,cb){
  cancelAnimationFrame(walkRaf); x=Math.max(6,Math.min(innerWidth-W()-6,x)); y=Math.max(70,Math.min(innerHeight-H()-6,y));
  var x0=pos.x,y0=pos.y,dx=x-x0,dy=y-y0,dist=Math.hypot(dx,dy); if(dist<6){ if(cb)cb(); return; }
  var dur=Math.max(500,dist/ (MOB()?260:300)*1000), t0=performance.now(); walking=true; el.classList.add("walking"); face(dx>0?1:-1);
  (function step(t){ var k=Math.min(1,(t-t0)/dur), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    setPos(x0+dx*e,y0+dy*e); if(el.classList.contains("talk")) placeBubble(); var ph=Math.floor((t-t0)/170)%2; var w=ph?"walk2":"walk1"; if(cur!==w){ el.classList.remove("p-"+cur); cur=w; el.classList.add("p-"+w); }
    rig.style.setProperty("--bob",(Math.abs(Math.sin((t-t0)/170*Math.PI))*-5).toFixed(1)+"px");
    if(k<1) walkRaf=requestAnimationFrame(step); else { walking=false; el.classList.remove("walking"); rig.style.setProperty("--bob","0px"); el.classList.remove("p-"+cur); cur="present"; el.classList.add("p-present"); face(x+W()/2<innerWidth/2?1:-1); if(cb) cb(); } })(t0);
}

/* الرمش: عشوائي وطبيعي (مزدوج أحياناً) */
(function blinkLoop(){ setTimeout(function(){ el.classList.add("blink"); setTimeout(function(){ el.classList.remove("blink");
  if(Math.random()<.25) setTimeout(function(){ el.classList.add("blink"); setTimeout(function(){el.classList.remove("blink");},120); },180); },130); blinkLoop(); }, 2200+Math.random()*3500); })();

/* تلتفت نحو المؤشر/اللمس (ميلان خفيف) */
var tx=0,ty=0,cx=0,cy=0;
function look(x,y){ var mx=pos.x+W()/2, my=pos.y+H()*.25; tx=Math.max(-1,Math.min(1,(x-mx)/500)); ty=Math.max(-1,Math.min(1,(y-my)/400)); }
addEventListener("pointermove",function(e){ look(e.clientX,e.clientY); },{passive:true});
addEventListener("touchstart",function(e){ var t=e.touches[0]; if(t) look(t.clientX,t.clientY); },{passive:true});
(function anim(){ cx+=(tx-cx)*.08; cy+=(ty-cy)*.08; rig.style.transform="rotateY("+(cx*16).toFixed(2)+"deg) rotateX("+(-cy*6).toFixed(2)+"deg)"; requestAnimationFrame(anim); })();

/* تمشي للعنوان وتؤشر عليه وتمرّر قلم التظليل كلمة كلمة */
function wordRects(node){ var out=[], tw=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,null), t;
  while((t=tw.nextNode())){ var re=/\S+/g, m; while((m=re.exec(t.data))){ var r=document.createRange(); r.setStart(t,m.index); r.setEnd(t,m.index+m[0].length); var b=r.getBoundingClientRect(); if(b.width>2) out.push(b); } }
  if(document.documentElement.dir!=="ltr") out.sort(function(a,b){return (Math.round(a.top/10)-Math.round(b.top/10))||(b.left-a.left);}); return out; }
var hlT=[], atTarget=null, arriveY=0;
function clearHL(){ hlT.forEach(clearTimeout); hlT=[]; hl.classList.remove("on"); }
function tour(target,tip){
  if(chatOpen) return; var words=wordRects(target); clearHL(); atTarget=target; arriveY=scrollY;
  var tr=target.getBoundingClientRect(); face(tr.left+tr.width/2>pos.x+W()/2?1:-1); pose("point"); say(tip,5200);
  if(MOB()||!words.length) { hlT.push(setTimeout(function(){ pose("present"); },3000)); return; }
  words.slice(0,9).forEach(function(w,i){ hlT.push(setTimeout(function(){ var r=wordRects(target)[i]; if(!r) return; hl.style.cssText="left:"+(r.left-4)+"px;top:"+(r.top+r.height*.62)+"px;width:"+(r.width+8)+"px;height:"+(r.height*.34)+"px"; hl.classList.add("on"); },200+i*300)); });
  hlT.push(setTimeout(function(){ clearHL(); pose("present"); },200+Math.min(9,words.length)*300+1600));
}
function goHome(){ clearHL(); atTarget=null; pose("present"); }
addEventListener("scroll",function(){ if(atTarget && Math.abs(scrollY-arriveY)>140) goHome(); },{passive:true});
addEventListener("resize",function(){ var h=home(); setPos(h.x,h.y); });

/* تعليقات حسب القسم */
var TIPS={
  about:["<b>منذ 1442هـ</b> وإحنا نشتغل بثقة عملائنا 🤝","Building trust since 1442 AH 🤝"],
  services:["اضغط على أي <b>خدمة</b> وأشرح لك تفاصيلها 👇","Tap any <b>service</b> for details 👇"],
  journey:["هذي رحلتك معنا.. <b>من الأرض للمفتاح</b> 🗝️","Your journey: <b>land to keys</b> 🗝️"],
  feature:["اسحب الفاصل وشوف <b>المخطط يتحول لواقع</b> ✨","Drag the divider ✨"],
  projects:["مشاريعنا هنا! اضغط أي صورة 😍 <br>تبغى أعرف <b>وش تقدر تبني في أرضك</b>؟","Our projects! Want to know <b>what you can build</b>?"],
  hub:["هنا <b>كل الروابط الرسمية</b> وأدوات المهندس 🧰<br>جرّب مساعد المطابقة لمشروعك","All <b>official references</b> and engineer tools 🧰"],
  portal:["عندك مشروع معنا؟ <b>تابعه من هنا</b> خطوة بخطوة 📍","Already a client? <b>Track your project</b> here 📍"],
  team:["هذا فريقنا.. ناس تعرف شغلها 💪","Meet the team 💪"],
  quote:["عندنا ميزة مختلفة: <b>أنت تحدد السعر</b> 😉 كلمني","Here, <b>you name the price</b> 😉"],
  contact:["وإذا تبغى مهندس على طول، أوصلك له 📞","Need an engineer now? I'll connect you 📞"]
};
var seen={};
var obs=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting||chatOpen) return; var id=e.target.id; if(seen[id]) return; var t=TIPS[id]; if(!t) return;
  var h=e.target.querySelector(".h2,h2"); seen[id]=1;
  setTimeout(function(){ if(!h){ pose("point",2600); say(t[AR()?0:1]); } else tour(h,t[AR()?0:1]); },450);
});},{threshold:.35});
Object.keys(TIPS).forEach(function(id){var s=document.getElementById(id); if(s) obs.observe(s);});

/* كلام مختلف حسب العنصر الذي يمرّ عليه الماوس أو يلمسه الإصبع */
var HOVER=[
  [".sv","think",["هذي خدمة مهمة 👌 اضغطها وأشرح لك <b>المدة والمتطلبات</b>","Tap it for <b>timeline & requirements</b>"]],
  [".pc","point",["مشروع جميل صح؟ 😍 <b>نسوي لك مثله</b> على أرضك","Beautiful, right? We can do <b>yours</b>"]],
  [".sector","point",["نصمم كل الأنواع: <b>فلل، مجمعات، تجاري، حكومي</b>","Villas, complexes, commercial, government"]],
  [".stat,.cnt-n,[data-count]","wave",["أرقام حقيقية من شغلنا 📈","Real numbers from our work 📈"]],
  [".cred,.trust-c,#trust .chip","present",["أرقامنا رسمية وموثقة ✅ تقدر تتحقق منها","Official, verifiable licences ✅"]],
  ["#quote .btn,.btn.mag","wave",["خطوة وحدة وتوصلك <b>عرض سعر</b> 🚀","One step to your <b>quote</b> 🚀"]],
  ["#portal input,#portal .btn","point",["اكتب رقم مشروعك والرمز اللي وصلك من المكتب 🔐","Enter your project number and code 🔐"]],
  [".fab a,[href*='wa.me']","present",["واتساب المكتب، يردون بسرعة 💬","Office WhatsApp, quick replies 💬"]],
  [".tm","present",["فريق هندسي متكامل 💪","A full engineering team 💪"]]
];
var lastHover=null,hovT=0;
function onHover(t){
  if(chatOpen||walking||!t||!t.closest) return;
  for(var i=0;i<HOVER.length;i++){ var m=t.closest(HOVER[i][0]); if(m){ if(m===lastHover||Date.now()-hovT<900) return; lastHover=m; hovT=Date.now();
    var r=m.getBoundingClientRect(); face(r.left+r.width/2>pos.x+W()/2?1:-1);
    pose(HOVER[i][1],3200); say(HOVER[i][2][AR()?0:1],3800); return; } }
}
document.addEventListener("mouseover",function(e){ onHover(e.target); });
document.addEventListener("touchstart",function(e){ onHover(e.target); },{passive:true});

el.addEventListener("mouseenter",function(){ if(!chatOpen&&!walking){ pose("wave",2200); if(!el.classList.contains("talk")) say(AR()?"هلا! 👋 اضغط علي وأساعدك":"Hi! 👋 Click me",2400);} });

// دخول: تظهر في مكانها وتلوّح
(function(){ var h=home(); setPos(h.x,h.y); })();
setTimeout(function(){ el.classList.add("enter"); face(-1); pose("wave",4200);
  say(AR()?"أهلاً وسهلاً 👋 أنا <b>نوف</b>، مهندستك الذكية في المرحلة الأولى.<br>اسألني عن رخصتك، أرضك، أو التكلفة!":"Hi 👋 I'm <b>Nouf</b>, your smart consultant. Ask me anything!",7000);
},2600);
setInterval(function(){ if(!chatOpen && !walking && !atTarget && !el.classList.contains("talk") && Math.random()<.5) pose(Math.random()<.5?"think":"wave",2200); },9000);
el.addEventListener("click",openChat);

/* ---------- الصوت: نطق نوف + مؤثرات النقر ---------- */
var SOUND=true; try{ if(localStorage.getItem("nouf_snd")==="0") SOUND=false; }catch(e){}
var AC=null;
function tone(f,d,v,type){ if(!SOUND) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); var o=AC.createOscillator(),g=AC.createGain(); o.type=type||"sine"; o.frequency.value=f; g.gain.setValueAtTime(0,AC.currentTime); g.gain.linearRampToValueAtTime(v||.06,AC.currentTime+.01); g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(d||.18)); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+(d||.18)+.02);}catch(e){} }
function sfxClick(){ tone(880,.12,.045); setTimeout(function(){tone(1320,.1,.025);},35); }
function sfxMsg(){ tone(660,.16,.04); setTimeout(function(){tone(990,.2,.035);},90); }
document.addEventListener("click",function(e){ if(e.target.closest("button,a,.sv,.pc,.sector,#nouf")) sfxClick(); },true);
function speak(){} // الصوت الناطق أُلغي مبدئياً — الشات نصي مع مؤثرات نقر فقط

/* ---------- لوحة المحادثة ---------- */
var chat=document.createElement("div"); chat.id="nchat"; chat.setAttribute("role","dialog");
var AVA='<img src="'+IMG+'face.webp" alt="نوف">';
chat.innerHTML='<div class="nc-h"><div class="nc-av">'+AVA+'</div><div><b>نوف · مهندستك الذكية</b><small>متصلة الآن · ترد فوراً</small></div><button class="nc-snd" aria-label="الصوت" title="مؤثرات الصوت">🔊</button><button class="nc-x" aria-label="إغلاق">✕</button></div>'+
 '<div class="nc-body" id="ncb"></div><div class="nc-note">نوف مساعدة ذكاء اصطناعي — إجاباتها استشارة أولية غير ملزمة، ويؤكدها مهندس المكتب.</div>'+
 '<form class="nc-in" id="ncf"><input id="nci" placeholder="اكتب سؤالك هنا…" autocomplete="off"><button aria-label="إرسال">➤</button></form>';
document.body.appendChild(chat);
var body=$("#ncb"), chatOpen=false, started=false, LOG=[];
var sb=chat.querySelector(".nc-snd"); sb.textContent=SOUND?"🔊":"🔇";
sb.onclick=function(){ SOUND=!SOUND; sb.textContent=SOUND?"🔊":"🔇"; try{localStorage.setItem("nouf_snd",SOUND?"1":"0");}catch(e){} };
chat.querySelector(".nc-x").onclick=function(){chat.classList.remove("open");chatOpen=false;el.style.visibility="visible";};
function openChat(){
  chat.classList.add("open"); chatOpen=true; el.classList.add("opened"); el.classList.remove("talk"); el.style.visibility="hidden";
  if(!started){ started=true; notify("👀 زائر فتح محادثة نوف"); greet(); }
}
window.openNouf=openChat;

function scroll(){ body.scrollTop=body.scrollHeight; }
function add(html,who){ var m=document.createElement("div"); m.className="msg "+(who||"bot"); m.innerHTML=html; body.appendChild(m); scroll(); LOG.push((who==="me"?"العميل: ":"نوف: ")+m.textContent); return m; }
function bot(html,cb,delay){ var t=document.createElement("div"); t.className="msg bot typing"; t.innerHTML="<i></i><i></i><i></i>"; body.appendChild(t); scroll();
  setTimeout(function(){ t.remove(); add(html); sfxMsg(); speak(html); if(cb) cb(); }, delay||Math.min(1400,500+html.length*6)); }
function chips(list){ var w=document.createElement("div"); w.className="chips-n";
  list.forEach(function(c){ var b=document.createElement("button"); b.type="button"; b.textContent=c[0]; b.onclick=function(){ w.remove(); add(c[0],"me"); c[1](); }; w.appendChild(b); });
  body.appendChild(w); scroll(); }
function card(html){ var d=document.createElement("div"); d.className="ncard"; d.innerHTML=html; body.appendChild(d); scroll(); return d; }
function form(html,onsubmit){ var f=document.createElement("form"); f.className="nform"; f.innerHTML=html; body.appendChild(f); scroll();
  f.onsubmit=function(e){e.preventDefault(); onsubmit(f);}; var i=f.querySelector("input"); if(i) setTimeout(function(){i.focus();},300); return f; }

function menu(){
  chips([["🏗️ وش أقدر أبني في أرضي؟",calc],["📐 اشتراطات البناء (موثّقة بالمصدر)",regCats],["🗺️ خريطة أرضك (من رقم الصك)",function(){ chat.querySelector(".nc-x").click(); var t=document.getElementById("land"); if(t) t.scrollIntoView({behavior:"smooth"}); }],["💰 أحدد سعر خدمتي بنفسي",price],["📚 أسئلة عن المكتب والخدمات",cats],["🎨 واجهات جدة الحجازية",function(){answer("حجازي")}],["👷 أكلم مهندس",human]]);
}
var CATS=window.KB_CATS||[];
var RG=window.NOUF_REGS||{sources:[],reqs:[],questions:[]}, REQM={}, SRCM={};
RG.reqs.forEach(function(r){REQM[r.id]=r;}); RG.sources.forEach(function(x){SRCM[x.id]=x;});
var RQ=RG.questions.map(function(x){ x.reg=true; return x; });
var REGCATS=[["setback","↔️ الارتدادات"],["coverage","📊 نسب البناء"],["height","🏢 الأدوار والارتفاعات"],["annex","🏠 الملاحق"],["basement","⬇️ القبو"],["parking","🚗 المواقف"],["villa","🏡 الفلل والوحدات"],["facade","🪟 الواجهات والفتحات"],["fence","🧱 الأسوار"],["safety","🛡️ الدرج والسلامة والإنشائي"],["mixed","🏬 العمائر السكنية التجارية"],["existing","📜 المباني القائمة وأولوية الأنظمة"],["planning","🏙️ تخطيط الخدمات وتقسيم الأراضي"]];
function cats(){ bot("اختر الموضوع اللي يهمك 👇",function(){ chips(CATS.map(function(c){ return [c[1],function(){ qs(c[0]); }]; }).concat([["📐 اشتراطات البناء",regCats],["↩️ القائمة",menu]])); },500); }
function qs(c){ var L=KB.filter(function(it){return it.c===c&&it.q;}); bot("هذي أكثر الأسئلة اللي تجينا 👇 اختر سؤالك أو اكتبه بأسلوبك",function(){ chips(L.map(function(it){ return [it.q,function(){ show(it); }]; }).concat([["📚 موضوع ثاني",cats]])); },500); }
function regCats(){ bot("إجاباتي من <b>أنظمة البناء للمخطط المحلي لجدة 1447</b>، و<b>اشتراطات الوزارة 1446</b>، و<b>المعايير التخطيطية للخدمات 1437</b>، و<b>موجهات العمارة الحجازية الساحلية</b>، مع رقم المادة والصفحة 📐\nاختر الموضوع:",function(){ chips(REGCATS.map(function(c){ return [c[1],function(){ regQs(c[0]); }]; }).concat([["↩️ القائمة",menu]])); },500); }
function regQs(c){ var L=RQ.filter(function(x){return x.c===c;}); bot("اختر سؤالك، أو اكتبه بأسلوبك 👇",function(){ chips(L.map(function(x){ return [x.q,function(){ show(x); }]; }).concat([["📐 موضوع ثاني",regCats]])); },400); }
function greet(){
  var h=new Date().getHours(), g=h<12?"صباح الخير":"مساء الخير";
  bot(g+" وأهلاً فيك 🌿 أنا <b>نوف</b>، مهندستك الذكية في مكتب المرحلة الأولى للاستشارات الهندسية.\nأقدر أحسب لك وش تبني في أرضك، وأشرح لك الاشتراطات، وأجهز لك عرض سعر رسمي خلال دقيقتين. كيف أخدمك؟",menu);
}

/* ---------- الإجابات الحرة ---------- */
$("#ncf").onsubmit=function(e){ e.preventDefault(); var v=$("#nci").value.trim(); if(!v) return; $("#nci").value=""; add(v.replace(/</g,"&lt;"),"me"); route(v); };
function route(q){
  if(C.aiEndpoint){ return ai(q); }
  answer(q);
}
function norm(t){ return String(t).toLowerCase().replace(/[أإآا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[ؤئ]/g,"ء").replace(/[ً-ْـ]/g,"").replace(/[^؀-ۿa-z0-9 ]/g," ").replace(/\s+/g," ").trim(); }
var STOP={"في":1,"من":1,"على":1,"عن":1,"هل":1,"وش":1,"ايش":1,"كيف":1,"كم":1,"ابغى":1,"ابي":1,"عندي":1,"انا":1,"او":1,"و":1,"ما":1,"لو":1,"مع":1,"الى":1,"اللي":1,"هذا":1,"هذي":1};
function words(t){ return norm(t).split(" ").filter(function(w){ return w.length>1&&!STOP[w]; }); }
function scoreOf(it,q){ var nq=norm(q),s=0; if(it.q){ var lq=norm(it.q); if(lq&&(nq===lq||nq.indexOf(lq)>-1)) s+=40; } it.k.forEach(function(k){ if(nq.indexOf(norm(k))>-1) s+=norm(k).length+3; });
  if(it.q){ var qw=words(it.q); words(q).forEach(function(w){ qw.forEach(function(x){ if(x===w||(w.length>3&&(x.indexOf(w)>-1||w.indexOf(x)>-1))) s+=2; }); }); }
  return s; }
function related(it){ var P=it.reg?RQ:KB; return P.filter(function(x){ return x!==it&&x.q&&x.c===it.c; }).slice(0,2); }
var LV={1:["l1","معلومة نظامية موثّقة","إجابة عامة من نص الوثيقة الرسمية، ولا تعتمد على بيانات أرضك."],2:["l2","إرشاد مبدئي","تطبيقها على أرضك يحتاج بياناتها، وهي إجابة استرشادية وليست قراراً هندسياً معتمداً."],3:["l3","يحتاج اعتماد مهندس","هذي الحالة فيها موافقات أو تفسير أو سلامة، فلازم يراجعها مهندس المكتب قبل أي قرار."]};
function esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function srcShort(x){ return x.short||x.title||""; }
function srcHref(x,r){ return (/\.pdf$/i.test(x.url)&&r.pdf_page)?x.url+"#page="+r.pdf_page:x.url; }
function regCard(rq){
  var R=rq.reqs.map(function(id){return REQM[id];}).filter(Boolean), lv=LV[rq.level]||LV[2], N=0;
  function I(){ return '<i>'+(++N)+'</i>'; }
  var SS=[]; R.forEach(function(r){ var x=SRCM[r.source]; if(x&&SS.indexOf(x)<0) SS.push(x); });
  var conds=(rq.cond||[]).slice(); R.forEach(function(r){ (r.conditions||[]).forEach(function(c){ conds.push(c); }); });
  var refs=R.map(function(r){ var x=SRCM[r.source]||{}; return '<li><b>'+esc(r.clause)+'</b> — ص'+r.page+' <small>('+srcShort(x)+')</small> <a target="_blank" rel="noopener" href="'+srcHref(x,r)+'">↗</a></li>'; }).join("");
  var texts=R.map(function(r){ var x=SRCM[r.source]||{}, sm=r.text_kind==="summary";
    return '<blockquote><small>'+srcShort(x)+' — '+esc(r.clause)+' — ص'+r.page+(sm?' · ملخّص البند':' · النص كما ورد')+'</small>'+esc(r.text)+'</blockquote>'; }).join("");
  var anySum=R.some(function(r){return r.text_kind==="summary";});
  return '<div class="nrg" data-q="'+esc(rq.q)+'"><span class="nrg-lv '+lv[0]+'">'+lv[1]+'</span>'+
   '<div class="nrg-s">'+I()+'<div><b>الجواب</b><p>'+md(rq.a).replace(/\n/g,"<br>")+'</p></div></div>'+
   '<div class="nrg-s">'+I()+'<div><b>الأنظمة المطبّقة</b><p>'+SS.map(function(x){ return esc(x.title)+' — '+esc(x.edition)+'<br><small>'+esc(x.authority)+'</small>'; }).join("<br>")+'</p></div></div>'+
   '<div class="nrg-s">'+I()+'<div><b>المرجع الدقيق</b><ul>'+refs+'</ul></div></div>'+
   (conds.length?'<div class="nrg-s">'+I()+'<div><b>شروط وتنبيهات</b><ul>'+conds.map(function(c){return '<li>'+esc(c)+'</li>';}).join("")+'</ul></div></div>':'')+
   (rq.needs&&rq.needs.length?'<div class="nrg-s">'+I()+'<div><b>لتطبيقها على أرضك أحتاج</b><p>'+rq.needs.map(esc).join(" · ")+'</p></div></div>':'')+
   '<div class="nrg-s">'+I()+'<div><b>المراجعة المهنية</b><p>'+lv[2]+'</p></div></div>'+
   '<details class="nrg-t"><summary>📜 نص البنود</summary>'+texts+(anySum?'<p class="nrg-note">البنود المعلّمة «ملخّص» معروضة بصياغة مختصرة مع رقم المادة والصفحة، والنص الكامل في الوثيقة الأصلية لدى الجهة المصدرة.</p>':'')+'</details>'+
   '<div class="nrg-f">'+SS.map(function(x){ return '<a target="_blank" rel="noopener" href="'+srcHref(x,R.filter(function(r){return r.source===x.id;})[0]||{})+'">📄 '+srcShort(x)+'</a>'; }).join("")+'<small>آخر تحقق من النص: '+esc((SS[0]||{}).last_verified||"")+' · بانتظار مراجعة مهندس المكتب</small></div></div>';
}
function srcLinks(it){ return (it.src||[]).map(function(x){ return '<a target="_blank" rel="noopener" href="'+x[1]+'">'+esc(x[0])+' ↗</a>'; }).join("<br>"); }
function show(it){
  if(it.reg){
    var t=document.createElement("div"); t.className="msg bot typing"; t.innerHTML="<i></i><i></i><i></i>"; body.appendChild(t); scroll();
    return setTimeout(function(){ t.remove(); var m=add(regCard(it)); m.classList.add("msg-rg"); LOG.push("نوف (اشتراطات): "+it.q); sfxMsg();
      var L=[]; if(it.reqs&&it.reqs.indexOf("JED-ZONES")>-1&&window.openAtlas) L.push(["🗺️ افتح أطلس المخطط المحلي",function(){ chat.querySelector(".nc-x").click(); window.openAtlas(); }]); if(/setback|coverage/.test(it.c)) L.push(["📐 احسب أرضي",calc]); if(it.c==="planning") L.push(["🧮 حاسبة خدمات المخطط",function(){ chat.querySelector(".nc-x").click(); var h=document.getElementById("svcCalc")||document.getElementById("hub"); if(h) h.scrollIntoView({behavior:"smooth"}); }]);
      if(it.level>=2) L.push(["📨 أرسل سؤالي لمهندس للمراجعة",function(){ review(it); }]);
      related(it).forEach(function(r){ L.push([r.q,function(){ show(r); }]); });
      L.push(["📐 اشتراطات ثانية",regCats]); chips(L); }, 700);
  }
  var html=md(it.a)+(it.src?'<div class="kb-src"><b>المصدر:</b><br>'+srcLinks(it)+'</div>':'')+(it.lvl===3?'<div class="kb-src">⚠️ هذي المعلومة يأكدها لك مهندس المكتب.</div>':'');
  bot(html,function(){
    var L=[];
    if(it.action==="calc") L.push(["📐 احسب أرضي الآن",calc]);
    else if(it.action==="land") L.push(["🗺️ افتح خريطة أرضك",function(){ chat.querySelector(".nc-x").click(); var t=document.getElementById("land"); if(t) t.scrollIntoView({behavior:"smooth"}); }]);
    else if(it.action==="atlas1430") L.push(["🗺️ افتح أطلس جدة الشامل",function(){ location.href="jeddah-atlas.html"; }]);
    else if(it.action==="book") L.push(["📅 احجز موعدك",function(){ chat.querySelector(".nc-x").click(); var t=document.getElementById("book"); if(t) t.scrollIntoView({behavior:"smooth"}); }]);
    else if(it.action==="human") L.push(["👷 أكلم مهندس الحين",human]);
    else if(it.action==="price") L.push(["💰 يلا نجرب",price]);
    else if(it.action==="projects") L.push(["🏛️ شوف أعمالنا",function(){ var t=document.getElementById("projects"); if(t){ t.scrollIntoView({behavior:"smooth"}); if(MOB()) chat.querySelector(".nc-x").click(); } }]);
    related(it).forEach(function(r){ L.push([r.q,function(){ show(r); }]); });
    L.push(["📚 أسئلة ثانية",cats],["👷 أكلم مهندس",human]);
    chips(L);
  });
}
/* طلب مراجعة مهندس — يُرسل عبر واتساب مع المراجع، ويُحفظ في قائمة محلية */
function review(rq){
  bot("تمام 👌 عشان المهندس يرد عليك بدقة من أول مرة، عطني بيانات أرضك (اللي تعرفه منها يكفي):",function(){
    form('<div class="row2"><label>الحي / المخطط<input name="d" placeholder="مثال: الصالحية"></label><label>نوع المبنى<select name="t"><option>فيلا سكنية</option><option>عمارة سكنية</option><option>عمارة سكنية تجارية</option><option>مبنى قائم (تعديل/إضافة)</option></select></label></div>'+
     '<div class="row2"><label>مساحة الأرض (م²)<input name="a" type="number" min="50"></label><label>عرض الشارع (م)<input name="w" type="number" min="4"></label></div>'+
     '<label>تفاصيل إضافية<input name="n" placeholder="مثال: أرض زاوية على شارعين"></label><button class="btn">جهّز طلب المراجعة</button>',function(f){
      var d=f.d.value.trim(),t=f.t.value,a=f.a.value,w=f.w.value,n=f.n.value.trim(); f.remove();
      var R=rq.reqs.map(function(id){return REQM[id];}).filter(Boolean);
      var msg="📐 طلب مراجعة هندسية — من نوف\n\nسؤال العميل: "+rq.q+"\n\nبيانات الأرض:\n• الحي/المخطط: "+(d||"—")+"\n• نوع المبنى: "+t+"\n• المساحة: "+(a?a+" م²":"—")+"\n• عرض الشارع: "+(w?w+" م":"—")+(n?"\n• ملاحظات: "+n:"")+
        "\n\nرد نوف المبدئي (غير معتمد):\n"+rq.a.replace(/\*\*/g,"")+"\n\nالمراجع:\n"+R.map(function(r){return "• "+srcShort(SRCM[r.source]||{})+" — "+r.clause+" — ص"+r.page;}).join("\n")+"\n\nالحالة: بانتظار مراجعة مهندس";
      try{ var Q=JSON.parse(localStorage.getItem("nouf_review_queue")||"[]"); Q.push({q:rq.q,at:new Date().toISOString(),d:d,t:t,a:a,w:w,n:n,reqs:rq.reqs,status:"pending"}); localStorage.setItem("nouf_review_queue",JSON.stringify(Q.slice(-20))); }catch(e){}
      notify("📐 طلب مراجعة اشتراطات: "+rq.q); if(window.trackEvent) window.trackEvent("nouf_review");
      bot("جهّزت طلبك مع المراجع النظامية ✅ اضغط وأرسله، ويرد عليك مهندس المكتب. لاحظ إن ردّي كان <b>مبدئي</b> لين يعتمده المهندس.",function(){
        card('<a class="btn" style="width:100%" target="_blank" rel="noopener" href="https://wa.me/'+S.wa+'?text='+encodeURIComponent(msg)+'">📨 إرسال طلب المراجعة على واتساب</a>');
      });
    });
  });
}

/* ===== سياق الأرض من «خريطة أرضك» — نوف لا تستنتج أي سماح أو منع من الاستخدام وحده ===== */
var LANDX=null, LANDCK=[];
function lv(x){ return x?"<b>"+esc(x)+"</b>":"<i>غير متاح من المصدر الحالي</i>"; }
function landUse(){
  var L=LANDX; if(!(L.use1||L.use2||L.use3)) return "ما وصلتني بيانات الاستخدام من المنصة 🙏 افتح قطعتك في منصة الخرائط الحضرية وانقل «الاستخدام الرئيسي» و«الثانوي» كما تظهر لك، وأقرأها معك.";
  return "بحسب البيانات اللي نقلتها من المنصة الرسمية:\n• الاستخدام الرئيسي: "+lv(L.use1)+"\n• الاستخدام الثانوي: "+lv(L.use2)+"\n• استخدام الأرض: "+lv(L.use3)+
   "\n\n<b>الفرق بينهم:</b> الرئيسي هو التصنيف العام للقطعة في المخطط المعتمد (سكني، تجاري، خدمات…)، والثانوي واستخدام الأرض يحددون النوع التفصيلي داخله (مثل «مباني سكنية»). وهذا يحدد نوع المبنى المسموح، لكن الضوابط التفصيلية (النسبة والأدوار والارتدادات) تجي من تصنيف المنطقة في المخطط المحلي.\n\n⚠️ البيانات منقولة يدوياً ولم يتحقق منها المكتب بعد.";
}
function landMixed(){
  var L=LANDX;
  return "الاستخدام المسجل لقطعتك: "+lv(L.use1||L.use3)+".\n\nما أقدر أأكد لك إمكانية <b>التطوير السكني التجاري</b> من الاستخدام وحده، حتى لو كانت المنطقة تجارية بشكل عام. لازم نتحقق من:\n• تصنيف القطعة في المخطط المحلي (في جدة: محاور تجارية «ت ح» أو شوارع تجارية «ت ر»…)\n• عرض الشارع اللي تطل عليه القطعة\n• ضوابط المخطط نفسه ونظام البناء المسجل: "+lv(L.bsys)+"\n\nأجهّز لك طلب مراجعة هندسية لهذا السؤال؟";
}
function landRegs(){
  var L=LANDX;
  return "اللي عندي من المنصة: نظام البناء "+lv(L.bsys)+".\n\nالضوابط التفصيلية ما أعطيك أرقامها لقطعتك من تخمين، لأنها تختلف حسب التصنيف. اللي أقدر أسويه:\n• أشرح لك الاشتراطات العامة الموثّقة بالمادة والصفحة (الارتدادات، النسب، الأدوار، المواقف…)\n"+(L.city==="جدة"?"• أفتح لك أطلس المخطط المحلي لجدة عشان تقرأ رمز منطقتك\n":"")+"• وبعدها يأكد المهندس اللي ينطبق على قطعتك بالضبط.";
}
function landCheck(){ return "<b>📋 قائمة التحقق قبل بدء التصميم</b> — لقطعة "+esc(LANDX.plot)+" بمخطط "+esc(LANDX.plan)+":\n"+LANDCK.map(function(c){ return (c[0]?"✅ ":"⬜ ")+esc(c[1]); }).join("\n")+"\n\nالمكتب يقدر يتولى البنود الناقصة كلها معك."; }
function landServices(){ return "حسب وضع أرضك، هذي خدمات المكتب اللي تناسبك:\n• <b>دراسة أولية للأرض</b>: التحقق من التصنيف والضوابط ومساحات البناء الممكنة\n• <b>التصميم المعماري</b> وفق الاشتراطات والهوية العمرانية\n• <b>استخراج رخصة البناء</b> عبر بلدي\n"+(/مبن/.test(LANDX.stat||"")?"• <b>تعديل وضع أو إضافة على مبنى قائم</b>\n":"")+"• <b>الإشراف على التنفيذ</b>"; }
function landMenu(){ chips([["وش الاستخدام المسجل لأرضي؟",function(){ add("وش الاستخدام المسجل لأرضي؟","me"); bot(md(landUse()).replace(/&lt;(\/?)(b|i)&gt;/g,"<$1$2>"),landMenu); }],
  ["هل أقدر أبني عمارة سكنية تجارية؟",function(){ add("هل أقدر أبني عمارة سكنية تجارية في أرضي؟","me"); bot(landMixed(),function(){ chips([["📨 نعم، جهّز طلب المراجعة",landReview],["🏬 اشتراطات العمائر السكنية التجارية",function(){ regQs("mixed"); }],["↩️ أسئلة أرضي",landMenu]]); }); }],
  ["وش الاشتراطات اللي تنطبق على أرضي؟",function(){ add("وش الاشتراطات اللي تنطبق على أرضي؟","me"); bot(landRegs(),function(){ var L=[["📐 الاشتراطات الموثّقة",regCats]]; if(LANDX.city==="جدة"&&window.openAtlas) L.push(["🗺️ أطلس المخطط المحلي",function(){ chat.querySelector(".nc-x").click(); window.openAtlas(); }]); L.push(["📐 احسب أرضي",calc],["↩️ أسئلة أرضي",landMenu]); chips(L); }); }],
  ["📋 وش أتحقق منه قبل التصميم؟",function(){ add("وش أحتاج أتحقق منه قبل ما أبدأ التصميم؟","me"); bot(landCheck(),landMenu); }],
  ["🏗️ خدمات المكتب المناسبة لأرضي",function(){ add("وش الخدمات المناسبة لأرضي؟","me"); bot(landServices(),function(){ chips([["💰 أحدد سعر خدمتي",price],["📨 أرسل أرضي لمهندس",landReview],["↩️ أسئلة أرضي",landMenu]]); }); }],
  ["📨 أرسل أرضي لمهندس",landReview]]); }
function landReview(){
  var wa=S.wa, t=(window.ALD_LAND?window.ALD_LAND.text():"")+"\n\nمحادثة نوف:\n"+LOG.slice(-6).join("\n");
  notify("🗺️ طلب مراجعة أرض: مخطط "+LANDX.plan+" قطعة "+LANDX.plot);
  bot("جهّزت ملف أرضك كامل مع رابط المنصة الرسمية ✅ اضغط وأرسله، ويرد عليك مهندس المكتب. وتذكّر إن كل اللي قلته <b>مبدئي</b> لين يعتمده المهندس.",function(){
    card('<a class="btn" style="width:100%" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent("السلام عليكم، أبغى مراجعة هندسية لأرضي 👇\n\n"+t)+'">📨 إرسال ملف الأرض على واتساب</a>'); chips([["↩️ أسئلة أرضي",landMenu]]); });
}
window.noufLand=function(land,ck){
  LANDX=JSON.parse(JSON.stringify(land||{})); LANDCK=ck||[]; openChat();
  add("حلّلي أرضي يا نوف 🗺️","me"); LOG.push("سياق الأرض: "+(window.ALD_LAND?window.ALD_LAND.text():""));
  var L=LANDX, miss=LANDCK.filter(function(c){return !c[0];}).length;
  bot("استلمت ملف أرضك 👌\n<b>"+esc(L.city)+" · مخطط "+esc(L.plan)+" · قطعة "+esc(L.plot)+"</b>"+(L.muni?" · "+esc(L.muni):"")+
    "\n• الاستخدام: "+lv(L.use1||L.use3)+"\n• نظام البناء: "+lv(L.bsys)+"\n• المساحة (المنصة): "+lv(L.parea&&L.parea+" م²")+" · (الصك): "+lv(L.darea&&L.darea+" م²")+
    "\n\nعندك <b>"+miss+"</b> بنود لازم تتحقق قبل التصميم. البيانات منقولة من المنصة بيدك، فأتعامل معها كمعلومة مبدئية. وش تبغى تعرف؟",landMenu);
};
function landRoute(q){
  if(!LANDX) return false;
  if(!/ارضي|أرضي|ارضنا|أرضنا|قطعتي|القطعه|القطعة|قطعة الارض|قطعة الأرض/.test(q)) return false;
  if(/تجاري|سكني تجاري|مختلط|محلات|معارض/.test(q)){ bot(landMixed(),function(){ chips([["📨 نعم، جهّز طلب المراجعة",landReview],["↩️ أسئلة أرضي",landMenu]]); }); return true; }
  if(/استخدام|استعمال|تصنيف/.test(q)){ bot(md(landUse()).replace(/&lt;(\/?)(b|i)&gt;/g,"<$1$2>"),landMenu); return true; }
  if(/اتحقق|أتحقق|قبل التصميم|ناقص|متطلبات|مستندات/.test(q)){ bot(landCheck(),landMenu); return true; }
  if(/خدم|تسوون|تقدمون/.test(q)){ bot(landServices(),landMenu); return true; }
  if(/اشتراط|ارتداد|نسب|ادوار|أدوار|ابني|أبني|اقدر|أقدر/.test(q)){ bot(landRegs(),landMenu); return true; }
  return false;
}
function answer(q){
  if(landRoute(q)) return;
  if(/(^|\s)(سعر|اسعار|أسعار|بكم)(\s|$|؟|\?)|كم تاخذ|كم تأخذ|عرض سعر/.test(q)&&!/متر|تكلف/.test(q)){ return bot("عندنا طريقة ما تلقاها في مكان ثاني 😊 <b>أنت تحدد السعر</b> اللي تشوفه مناسب لخدمتك، وأنا أراجعه معك بكل شفافية. نجرب؟",function(){chips([["يلا نجرب",price],["لاحقاً",menu]]);}); }
  if(/^(هلا|مرحبا|السلام|اهلا|أهلا|هاي|سلام)/.test(q.trim())) return bot("هلا والله وأهلين 🌿 تفضل اسأل عن أي شيء يخص أرضك أو مشروعك، أو اختر من هنا 👇",menu);
  if(/شكر|يعطيك العافيه|يعطيك العافية|تسلم|مشكور/.test(q)) return bot("العفو، بالخدمة دايماً 🌿 فيه شيء ثاني أقدر أساعدك فيه؟",function(){ chips([["📚 أسئلة شائعة",cats],["👷 أكلم مهندس",human]]); });
  var ranked=KB.concat(RQ).map(function(it){ return [scoreOf(it,q)+(it.reg?1:0),it]; }).filter(function(x){return x[0]>0;}).sort(function(a,b){return b[0]-a[0];});
  if(ranked.length&&ranked[0][0]>=5) return show(ranked[0][1]);
  var sug=ranked.slice(0,3).map(function(x){return x[1];}).filter(function(it){return it.q;});
  if(sug.length){ return bot("خلني أتأكد إني فهمتك صح 🤔 تقصد واحد من هذي؟",function(){ chips(sug.map(function(it){return [it.q,function(){show(it);}];}).concat([["لا، سؤال ثاني — حوّلني لمهندس",human]])); }); }
  bot("سؤال حلو 👌 وما أبغى أعطيك جواب تخمين. تقدر تختار من الأسئلة الشائعة، أو أوصل سؤالك لمهندس مختص يرد عليك بنفسه.",function(){chips([["📚 الأسئلة الشائعة",cats],["👷 حوّلني لمهندس",human],["↩️ القائمة",menu]]);});
}
var HIST=[];
function md(t){ t=String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); return t.replace(/\*\*([^*\n]+)\*\*/g,"<b>$1</b>"); }
function secNow(){ var best="",y=innerHeight*.4; document.querySelectorAll("section[id]").forEach(function(s){ var r=s.getBoundingClientRect(); if(r.top<y&&r.bottom>y) best=s.id; }); return best; }
function ai(q){ // نوف الذكية — خادم Supabase يحفظ مفتاح Claude
  HIST.push({role:"user",content:q});
  var t=document.createElement("div"); t.className="msg bot typing"; t.innerHTML="<i></i><i></i><i></i>"; body.appendChild(t); scroll();
  var hd={"Content-Type":"application/json"}; if(C.aiKey){ hd.apikey=C.aiKey; hd.Authorization="Bearer "+C.aiKey; }
  var ctl=window.AbortController?new AbortController():null; var to=setTimeout(function(){ if(ctl) ctl.abort(); },25000);
  fetch(C.aiEndpoint,{method:"POST",headers:hd,signal:ctl&&ctl.signal,body:JSON.stringify({messages:HIST.slice(-16),lang:AR()?"ar":"en",page:secNow()})})
   .then(function(r){ if(!r.ok) throw 0; return r.json(); })
   .then(function(d){ clearTimeout(to); t.remove(); if(!d.answer) throw 0;
     HIST.push({role:"assistant",content:d.answer}); add(md(d.answer)); sfxMsg();
     if(d.action==="CALC") chips([["📐 احسب أرضي الآن",calc]]);
     else if(d.action==="PRICE") chips([["💰 أحدد سعر خدمتي",price]]);
     else if(d.action==="HUMAN") chips([["👷 حوّلني لمهندس",human]]); })
   .catch(function(){ clearTimeout(to); t.remove(); HIST.pop(); answer(q); });
}

/* ---------- حاسبة الأرض ---------- */
function calc(){
  bot("ممتاز! أعطني بيانات أرضك وأحسب لك كل شيء خلال ثواني 📐",function(){
    form('<div class="row2"><label>مساحة الأرض (م²)<input name="a" type="number" min="100" required placeholder="مثال 600"></label><label>عرض الشارع (م)<input name="w" type="number" min="6" required placeholder="مثال 15"></label></div>'+
      '<div class="row2"><label>نوع المبنى<select name="t"><option value="villa">فيلا سكنية</option><option value="bld">عمارة سكنية</option></select></label><label>الحي<input name="d" placeholder="مثال: الصالحية"></label></div>'+
      '<button class="btn">احسب ✨</button>', function(f){
        var a=+f.a.value, w=+f.w.value, t=f.t.value, d=f.d.value.trim(); f.remove(); LAND={a:a,d:d};
        add("أرض "+a+" م² على شارع "+w+" م — "+(t==="villa"?"فيلا":"عمارة")+(d?" — "+d:""),"me");
        notify("🧮 عميل يستخدم الحاسبة: "+a+"م² · شارع "+w+"م · "+(t==="villa"?"فيلا":"عمارة")+(d?" · "+d:""));
        result(a,w,t,d);
      });
  });
}
function result(a,w,t,d){
  // أمانة جدة — المخطط المحلي 1447: م21/6 الارتدادات، م9 النسب، م22 جدول 12 المواقف
  var front = 4, side = t==="villa"?1.5:2;
  var g = t==="villa"?.75:.65, f1=.75, ann=.70;
  var G=a*g, F1=a*f1, AN=F1*ann, floors=t==="villa"?2:4, total=t==="villa"?G+F1+AN:G+F1*(floors-1)+AN;
  var units=t==="villa"?1:Math.max(3,Math.floor((F1*(floors-1))/140));
  function rnd(x){ return (x-Math.floor(x))>0.5?Math.ceil(x):Math.floor(x); }
  var park=t==="villa"?(total<=500?2:2+rnd((total-500)/150)):Math.max(units,rnd(total/150));
  // رسم الأرض
  var s=Math.sqrt(a), W=200, H=140, px=W/s, fr=front*px, sd=side*px;
  var svg='<svg class="plot" viewBox="0 0 240 190"><rect x="20" y="10" width="200" height="140" fill="#fff" stroke="#1d1f22" stroke-dasharray="4 3"/>'+
   '<rect x="'+(20+sd)+'" y="'+(10+sd)+'" width="'+Math.max(20,200-2*sd)+'" height="'+Math.max(20,140-sd-fr)+'" fill="rgba(240,127,44,.25)" stroke="#F07F2C" stroke-width="2"/>'+
   '<rect x="0" y="150" width="240" height="40" fill="#cfc6b8"/><text x="120" y="174" text-anchor="middle" font-size="11" fill="#333">شارع '+w+' م</text>'+
   '<text x="120" y="'+(148-fr/2+4)+'" text-anchor="middle" font-size="9" fill="#F07F2C">ارتداد '+front.toFixed(1)+' م</text>'+
   '<text x="120" y="'+(80)+'" text-anchor="middle" font-size="11" fill="#1d1f22" font-weight="700">مسطح البناء</text></svg>';
  card('<h4>🏠 النتيجة المبدئية لأرضك</h4>'+svg+'<table>'+
   '<tr><td>الدور الأرضي</td><td>'+fmt(G)+' م²</td></tr>'+
   (t==="villa"?'<tr><td>الدور الأول</td><td>'+fmt(F1)+' م²</td></tr>':'<tr><td>الأدوار المتكررة (افتراض '+(floors-1)+' — يحددها المخطط)</td><td>'+fmt(F1*(floors-1))+' م²</td></tr>')+
   '<tr><td>الملحق العلوي</td><td>'+fmt(AN)+' م²</td></tr>'+
   '<tr><td>الارتداد الأمامي / جهة الجيران</td><td>'+front.toFixed(1)+' / '+side.toFixed(1)+' م</td></tr>'+'<tr><td>المواقف المطلوبة (تقديري)</td><td>'+park+'</td></tr>'+
   (t==="bld"?'<tr><td>شقق تقريبية</td><td>'+units+'</td></tr>':'<tr><td>القبو</td><td>مسموح للسكن بشروط</td></tr>')+
   '<tr><td><b>إجمالي المسطحات التقريبي</b></td><td class="big">'+fmt(total)+' م²</td></tr></table>'+'<p class="nrg-note">المرجع: وثيقة أنظمة وضوابط البناء للمخطط المحلي لجدة 1447 — '+(t==="villa"?'م9/2/4 (ص56)':'م9/3/4 (ص57)')+'، الارتدادات م21/6 (ص104)، المواقف م22 جدول 12 (ص110). الأمامي محسوب على شارع رئيسي، والشارع الجانبي 3 م. '+(t==="bld"?'افترضنا 4 أدوار (منطقة س ع)، وفي س ف ع العمارة دوران فقط. ':'')+'<b>تصنيف أرضك في أطلس المخطط المحلي والمخطط المعتمد هو اللي يحسم.</b></p>');
  bot("هذي حسبة <b>مبدئية</b> حسب نظام البناء لأمانة جدة 1447 ✅ ونتأكد من تصنيف أرضك والمخطط المعتمد من الصك والقرار المساحي.\nتبغى تعرف <b>تكلفة البناء التقريبية</b>؟ اختر مستوى التشطيب:",function(){
    chips(COST.levels.map(function(l){ return [l.ar,function(){ cost(total,l,a,w,t,d); }]; }));
  });
}
function cost(total,l,a,w,t,d){
  var lo=total*l.min, hi=total*l.max;
  card('<h4>💵 التكلفة التقديرية — '+l.ar+'</h4><div class="big">'+sar(lo)+' – '+sar(hi)+' ريال</div><table><tr><td>سعر المتر المستخدم</td><td>'+l.min+'–'+l.max+' ريال/م²</td></tr><tr><td>تحديث الأسعار</td><td>'+COST.updated+'</td></tr></table>');
  bot("التقدير إرشادي ويتأثر بالتربة والتصميم والمواد. 👌\nتبغى أجهز لك <b>تقرير أرضك الكامل PDF</b> بترويسة المكتب؟ أحتاج بس اسمك ورقم جوالك عشان يتابع معك مهندس 🌿",function(){
    form('<label>الاسم<input name="n" required autocomplete="name"></label><label>رقم الجوال<input name="p" type="tel" required placeholder="05xxxxxxxx" pattern="0?5[0-9]{8}"></label><button class="btn">جهّز تقريري 📄</button>',function(f){
      var n=f.n.value.trim(), p=f.p.value.trim(); f.remove(); add(n+" — "+p,"me");
      notify("🔥 عميل محتمل: "+n+" · "+p+" · أرض "+a+"م² · "+l.ar);
      bot("تم يا "+n+" 🎉 تقريرك جاهز، يفتح الآن في نافذة جديدة وتقدر تحفظه PDF.",function(){
        report({n:n,p:p,a:a,w:w,t:t,d:d,total:total,l:l,lo:lo,hi:hi});
        chips([["أبغى عرض سعر للتصميم والرخصة",price],["أكلم مهندس",human]]);
      });
    });
  });
}

/* ---------- حدّد سعرك ---------- */
var tries=0;
function price(){
  tries=0;
  bot("عندنا طريقة ما تلقاها في مكان ثاني 😊 <b>أنت تحدد السعر</b> اللي تشوفه عادل لخدمتك.\nأي خدمة تحتاج؟",function(){
    chips(PRICING.map(function(p){ return [p.ar.split(" (")[0],function(){ askPrice(p); }]; }));
  });
}
var LAND=null;
function floorFor(p){ var b=+atob(p.f), sc=p.scale; if(!sc||!LAND) return b;
  var f=b+Math.max(0,LAND.a-sc.baseArea)*sc.perM2; if(LAND.d&&sc.premium.some(function(x){return LAND.d.indexOf(x)>-1;})) f*=sc.premiumFactor; return Math.round(f/500)*500; }
function askPrice(p){
  if(p.scale&&!LAND){ bot("عشان أكون دقيقة معك 📐 كم مساحة أرضك، وفي أي حي؟",function(){
      form('<div class="row2"><label>مساحة الأرض (م²)<input name="a" type="number" min="100" required placeholder="مثال 450"></label><label>الحي<input name="d" required placeholder="مثال: أبحر"></label></div><button class="btn">التالي</button>',function(f){ LAND={a:+f.a.value,d:f.d.value.trim()}; f.remove(); add(LAND.a+" م² — "+LAND.d,"me"); askPrice(p); });
    }); return; }
  if(!p.f){ bot("هذي الخدمة تختلف كثير حسب المشروع، فخلني أطلب من المهندس يعطيك عرض مدروس خلال ساعة ⏱️",function(){ chips([["تمام، حوّلني",human],["القائمة",menu]]); }); return; }
  bot("الخدمة تشمل:\n• "+p.incl.join("\n• ")+"\n\nكم تشوف السعر المناسب لك؟ (بالريال)",function(){
    form('<label>المبلغ اللي تقترحه<input name="v" type="number" min="1000" step="500" required placeholder="مثال: 18000"></label><button class="btn">أرسل عرضي</button>',function(f){
      var v=+f.v.value; f.remove(); add(fmt(v)+" ريال","me"); judge(p,v);
    });
  });
}
function judge(p,v){
  var floor=floorFor(p); tries++;
  notify("💰 عميل اقترح "+fmt(v)+" ريال لـ "+p.ar.split(" (")[0]);
  if(p.gold&&v>=floor*1.25){
    bot("واو، عرض كريم 🌟 وعشان كذا أبشّرك: عرضك يؤهلك لـ<b>الباقة الذهبية</b>، يعني فوق الخدمة كاملة تاخذ:\n• "+p.gold.join("\n• ")+"\n\nتبيني أجهز لك عرض السعر الرسمي بالباقة الذهبية؟",function(){ chips([["أكيد، جهّزه ✨",function(){ quoteForm(Object.assign({},p,{ar:p.ar+" — الباقة الذهبية",incl:p.incl.concat(p.gold)}),v); }],["عندي سؤال أول",function(){bot("تفضل اسأل 👇");}]]); });
    return;
  }
  if(v>=floor){
    bot("ممتاز جداً 🎉 عرضك مقبول مبدئياً!\nواضح إنك تقدّر الشغل المضبوط، ونحن نوعدك بنفس المستوى.\nأجهز لك <b>عرض السعر الرسمي</b> الآن تراجعه وتوقعه إلكترونياً؟",function(){ chips([["جهّز العرض ✍️",function(){ quoteForm(p,v); }],["عندي سؤال أول",function(){bot("تفضل اسأل 👇");}]]); });
    return;
  }
  if(tries===1){
    bot("أقدّر صراحتك 🌿 بس خلني أوضح لك ليش هذا الرقم صعب يغطي الشغل بالجودة اللي تستاهلها:\n\n• الرخصة اليوم ما عادت مخطط وختم: صار فيه <b>منصة معتمد</b> والفحص الآلي للمخططات.\n• في جدة صارت <b>الهوية الحجازية</b> إلزامية، ومخالفتها فيها غرامات.\n• مخططات كل التخصصات لازم تطابق <b>كود 2024</b> عشان تمر من الفاحص الفني والتأمين.\n• ومهندس يتابع ملفك خطوة بخطوة لين تطلع الرخصة.\n\nلو المكتب أرخص من اللازم، الفرق يطلع عليك ملاحظات ورفض وتأخير. تحب تعيد النظر في الرقم؟",function(){
      chips([["أعدّل عرضي",function(){ askAgain(p); }],["وش أقل سعر عندكم؟",function(){ reveal(p,floor); }]]);
    });
  } else reveal(p,floor);
}
function askAgain(p){ form('<label>عرضك الجديد (ريال)<input name="v" type="number" min="1000" step="500" required></label><button class="btn">أرسل</button>',function(f){ var v=+f.v.value; f.remove(); add(fmt(v)+" ريال","me"); judge(p,v); }); }
function reveal(p,floor){
  bot("بكل شفافية 🤝 أقل سعر نقدر نلتزم فيه بهذا المستوى لأرضك"+(LAND?" ("+LAND.a+" م²)":"")+" هو <b>"+fmt(floor)+" ريال</b> غير شامل الضريبة، ويشمل كل اللي ذكرته لك بدون رسوم مخفية.\nوعلى فكرة، الفرق بيننا وبين المكاتب الأرخص يبان في يوم الرفض والملاحظات، مو في يوم التوقيع 😉\nتحب أثبّت لك هذا السعر في عرض رسمي؟ (صالح "+(C.quoteValidDays||7)+" أيام)",function(){
    chips([["نعم، ثبّت السعر",function(){ quoteForm(p,floor); }],["أكلم مهندس أول",human]]);
  });
}
function quoteForm(p,v){
  form('<label>الاسم الكامل<input name="n" required></label><label>رقم الجوال<input name="p" type="tel" required pattern="0?5[0-9]{8}" placeholder="05xxxxxxxx"></label><label>موقع المشروع / الحي<input name="d"></label><button class="btn">أصدر العرض الرسمي 📄</button>',function(f){
    var q={n:f.n.value.trim(),p:f.p.value.trim(),d:f.d.value.trim(),svc:p,v:v}; f.remove(); add(q.n+" — "+q.p,"me");
    notify("📄 عرض سعر صادر: "+q.n+" · "+q.p+" · "+fmt(v)+" ريال");
    bot("صدر عرضك 🎉 يفتح الآن بترويسة المكتب. راجعه ووقّع في الخانة المخصصة، وبعدها اضغط «اعتماد العرض» ويوصلنا مباشرة.",function(){ quote(q); chips([["تم، شكراً نوف 💛",function(){bot("العفو! أي وقت تحتاجني أنا هنا 🌿");}]]); });
  });
}

/* ---------- تحويل لمهندس ---------- */
function human(){
  var sum=LOG.slice(-8).join("\n");
  var msg="السلام عليكم، تواصلت مع نوف في موقع المكتب وأحتاج مهندس.\n\nملخص المحادثة:\n"+sum;
  bot("أكيد 🌿 بحوّلك الآن لمهندس مختص على واتساب ومعه ملخص محادثتنا، عشان ما تعيد الكلام.",function(){
    card('<a class="btn" style="width:100%" target="_blank" rel="noopener" href="https://wa.me/'+S.wa+'?text='+encodeURIComponent(msg)+'">تواصل مع المهندس على واتساب</a>');
    notify("👷 عميل طلب التحويل لمهندس");
  });
}

/* ---------- إشعارات للمكتب ---------- */
function notify(t){ if(!C.ntfyTopic) return; try{ fetch("https://ntfy.sh/"+C.ntfyTopic,{method:"POST",body:t+" — "+new Date().toLocaleTimeString("ar-SA"),headers:{Title:"موقع المرحلة الأولى",Tags:"house"}}); }catch(e){} }

/* ---------- المستندات الرسمية (تقرير الأرض / عرض السعر) ---------- */
var LOGO='<svg viewBox="0 0 584 480" width="64"><path fill="#F07F2C" d="M12 152 220 18v444H72V240H12z"/><g fill="#111"><path d="M224 18 556 160v66L224 86z"/><path d="M258 170l130 56v236h-66V266l-64-28z"/><path d="M420 242l130 55v165h-66V338l-64-28z"/></g></svg>';
function docShell(title,inner,extraJs){
  var no="Q-"+new Date().toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.floor(1000+Math.random()*9000);
  var date=new Date().toLocaleDateString("ar-SA-u-ca-gregory",{year:"numeric",month:"long",day:"numeric"});
  return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+title+' — '+no+'</title><style>'+
  '@font-face{font-family:Plex;src:url('+location.href.replace(/[^/]*$/,"")+'assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2)}@font-face{font-family:Plex;font-weight:700;src:url('+location.href.replace(/[^/]*$/,"")+'assets/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2)}'+
  '*{box-sizing:border-box}body{font-family:Plex,Tahoma,sans-serif;margin:0;background:#e9e5de;color:#1d1f22}.pg{width:210mm;min-height:297mm;margin:20px auto;background:#fff;padding:16mm 16mm 22mm;position:relative;box-shadow:0 10px 40px rgba(0,0,0,.15)}'+
  '.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #F07F2C;padding-bottom:12px}.hd b{font-size:20px;display:block}.hd small{letter-spacing:3px;font-size:9px;color:#777}.hd .m{text-align:left;font-size:11px;color:#555;line-height:1.7}'+
  'h1{font-size:22px;margin:22px 0 4px}.meta{display:flex;gap:20px;font-size:12px;color:#666;margin-bottom:18px}table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px}td,th{border:1px solid #ddd;padding:9px 10px;text-align:right}th{background:#faf3ec;color:#c2611b}'+
  '.tot td{font-weight:700;font-size:15px;background:#fff7ef}.note{font-size:11px;color:#666;line-height:1.8}ul{font-size:13px;line-height:1.9}'+
  '.sig{display:flex;gap:30px;margin-top:26px}.sig div{flex:1}.sig canvas{width:100%;height:120px;border:1.5px dashed #F07F2C;border-radius:8px;touch-action:none;background:#fffdfa}.ft{position:absolute;bottom:10mm;left:16mm;right:16mm;border-top:1px solid #eee;padding-top:8px;font-size:10px;color:#888;display:flex;justify-content:space-between}'+
  '.bar{position:sticky;top:0;background:#111;color:#fff;padding:10px;text-align:center;z-index:9}.bar button{font:inherit;margin:0 6px;padding:9px 18px;border-radius:20px;border:0;background:#F07F2C;color:#fff;cursor:pointer}.bar button.g{background:#25D366}'+
  '.stamp{position:absolute;left:24mm;bottom:40mm;width:120px;height:120px;border:3px solid rgba(240,127,44,.55);border-radius:50%;color:rgba(240,127,44,.7);display:grid;place-items:center;text-align:center;font-size:11px;font-weight:700;transform:rotate(-14deg)}'+
  '@media print{.bar{display:none}body{background:#fff}.pg{margin:0;box-shadow:none}}</style></head><body>'+
  '<div class="bar"><button onclick="print()">حفظ PDF / طباعة</button>'+(extraJs?'<button class="g" id="acc">اعتماد العرض وإرساله ✔</button>':'')+'</div>'+
  '<div class="pg"><div class="hd"><div style="display:flex;gap:12px;align-items:center">'+LOGO+'<div><b>المرحلة الأولى للاستشارات الهندسية</b><small>ALMARHALA ALOULA ENGINEERING CONSULTANTS</small></div></div>'+
  '<div class="m">ترخيص الهيئة: '+S.sce+'<br>السجل التجاري: '+S.cr+'<br>'+S.phoneTxt+' · '+S.email+'</div></div>'+
  '<h1>'+title+'</h1><div class="meta"><span>الرقم: '+no+'</span><span>التاريخ: '+date+'</span></div>'+inner+
  '<div class="ft"><span>عمرو بن أبي وقاص، حي الرحمانية، جدة 23763</span><span>firstphase.net</span></div></div>'+
  (extraJs?'<script>'+extraJs.split("%NO%").join(no)+'<\/script>':'')+'</body></html>';
}
function openDoc(html){ var w=window.open("","_blank"); if(!w){ alert("اسمح بالنوافذ المنبثقة لعرض المستند"); return; } w.document.open(); w.document.write(html); w.document.close(); }
function report(r){
  var inner='<table><tr><th colspan="2">بيانات العميل والأرض</th></tr><tr><td>الاسم</td><td>'+r.n+'</td></tr><tr><td>الجوال</td><td>'+r.p+'</td></tr><tr><td>الحي</td><td>'+(r.d||"—")+'</td></tr><tr><td>مساحة الأرض</td><td>'+fmt(r.a)+' م²</td></tr><tr><td>عرض الشارع</td><td>'+r.w+' م</td></tr><tr><td>نوع المبنى</td><td>'+(r.t==="villa"?"فيلا سكنية":"عمارة سكنية")+'</td></tr></table>'+
  '<table><tr><th colspan="2">المسطحات التقديرية</th></tr><tr><td>إجمالي مسطحات البناء التقريبي</td><td>'+fmt(r.total)+' م²</td></tr><tr><td>مستوى التنفيذ</td><td>'+r.l.ar+'</td></tr><tr class="tot"><td>التكلفة التقديرية</td><td>'+fmt(r.lo)+' – '+fmt(r.hi)+' ريال</td></tr></table>'+
  '<p class="note">هذا التقرير مبدئي وفق اشتراطات إنشاء المباني السكنية العامة (وزارة البلديات والإسكان 2024) وأسعار سوق تقديرية محدثة في '+COST.updated+'. الاشتراطات الخاصة بالمخطط تُؤكد من الصك والقرار المساحي. يتواصل معك مهندس المكتب لاستكمال الدراسة.</p>'+
  '<p><b>الخطوة التالية:</b> دراسة الصك والقرار المساحي ← تصميم مبدئي ← رخصة البناء. للتواصل: '+S.mobileTxt+'</p>';
  openDoc(docShell("تقرير دراسة أرض مبدئي",inner));
}
function quote(q){
  var vat=q.v*0.15;
  var inner='<table><tr><th>العميل</th><td>'+q.n+'</td><th>الجوال</th><td>'+q.p+'</td></tr><tr><th>الموقع</th><td colspan="3">'+(q.d||"جدة")+'</td></tr></table>'+
  '<table><tr><th>#</th><th>البيان</th><th>المبلغ (ريال)</th></tr><tr><td>1</td><td>'+q.svc.ar+'</td><td>'+fmt(q.v)+'</td></tr><tr><td></td><td>ضريبة القيمة المضافة 15%</td><td>'+fmt(vat)+'</td></tr><tr class="tot"><td></td><td>الإجمالي</td><td>'+fmt(q.v+vat)+'</td></tr></table>'+
  '<p><b>نطاق العمل:</b></p><ul><li>'+q.svc.incl.join("</li><li>")+'</li></ul>'+
  '<p class="note"><b>الشروط:</b> '+C.terms+'</p>'+
  '<div class="sig"><div><p><b>توقيع العميل</b> (وقّع بإصبعك أو الماوس)</p><canvas id="cv"></canvas><button onclick="clr()" style="margin-top:6px;font:inherit;border:0;background:none;color:#c2611b;cursor:pointer">مسح التوقيع</button></div><div><p><b>عن المكتب</b></p><p style="font-size:13px">م. يونس أسعد الفيفي<br>المدير العام</p></div></div>'+
  '<div class="stamp">المرحلة الأولى<br>للاستشارات الهندسية<br>جدة</div>';
  var js='var c=document.getElementById("cv"),x=c.getContext("2d"),d=false,signed=false;function rs(){var r=c.getBoundingClientRect();c.width=r.width*2;c.height=r.height*2;x.scale(2,2);x.lineWidth=2.2;x.lineCap="round";x.strokeStyle="#1d1f22"}rs();'+
  'function p(e){var r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}'+
  'c.onpointerdown=function(e){d=true;signed=true;var q=p(e);x.beginPath();x.moveTo(q[0],q[1])};c.onpointermove=function(e){if(!d)return;var q=p(e);x.lineTo(q[0],q[1]);x.stroke()};onpointerup=function(){d=false};function clr(){x.clearRect(0,0,c.width,c.height);signed=false}'+
  'var Q='+JSON.stringify({n:q.n,p:q.p,svc:q.svc.ar.split(" (")[0],v:fmt(q.v),wa:S.wa,topic:C.ntfyTopic||""})+';'+
  'document.getElementById("acc").onclick=function(){if(!signed){alert("فضلاً وقّع على العرض أولاً");return}'+
  'if(Q.topic)fetch("https://ntfy.sh/"+Q.topic,{method:"POST",body:"✅ اعتماد عرض سعر %NO% من "+Q.n+" "+Q.p}).catch(function(){});'+
  'var m="السلام عليكم، اعتمدت عرض السعر رقم %NO% ("+Q.svc+" — "+Q.v+" ريال) ووقّعته إلكترونياً، وأرفق لكم نسخة PDF.\\nالاسم: "+Q.n;'+
  'window.print();setTimeout(function(){location.href="https://wa.me/"+Q.wa+"?text="+encodeURIComponent(m)},800)}';
  openDoc(docShell("عرض سعر",inner,js));
}
})();

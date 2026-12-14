/* =========================================================
   بوابة العملاء — متابعة المشروع (بيانات مشفّرة AES-GCM)
   كل مشروع مشفّر بمفتاح مشتق من (رقم المشروع + رمز الدخول)،
   فلا يمكن قراءة بيانات أي عميل بدون رمزه.
   ========================================================= */
(function(){
"use strict";
var box=document.getElementById("portal"); if(!box) return;
var enc=new TextEncoder(), dec=new TextDecoder();
var norm=function(s){return String(s||"").trim().toUpperCase().replace(/\s+/g,"").replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);});};
var b64=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);});};
var hex=function(buf){return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0");}).join("");};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
var DB=null;
function load(){ if(DB) return Promise.resolve(DB); return fetch("data/portal.json?v="+Date.now()).then(function(r){return r.json();}).then(function(j){DB=j;return j;}); }
function open(no,code){
  no=norm(no); code=norm(code);
  return load().then(function(db){
    return crypto.subtle.digest("SHA-256",enc.encode("fp|"+no)).then(function(h){
      var rec=db.projects[hex(h)]; if(!rec) throw new Error("nf");
      return crypto.subtle.importKey("raw",enc.encode(no+":"+code),"PBKDF2",false,["deriveKey"]).then(function(k){
        return crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(rec.s),iterations:db.iter||150000,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["decrypt"]);
      }).then(function(key){ return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(rec.iv)},key,b64(rec.ct)); })
        .then(function(pt){ return JSON.parse(dec.decode(pt)); }, function(){ throw new Error("code"); });
    });
  });
}
var form=box.querySelector("#ptForm"), out=box.querySelector("#ptOut"), msg=box.querySelector("#ptMsg");
var ST={done:"مكتملة",now:"جارية الآن",wait:"قادمة",hold:"بانتظار العميل"};
function render(p){
  var stages=p.stages||[], done=stages.filter(function(s){return s.st==="done";}).length, pct=stages.length?Math.round((done+(stages.some(function(s){return s.st==="now";})?.5:0))/stages.length*100):0;
  var now=stages.find(function(s){return s.st==="now"||s.st==="hold";})||stages[stages.length-1]||{n:"—"};
  var C=2*Math.PI*52;
  out.innerHTML=
  '<div class="pt-card">'+
   '<div class="pt-head"><div><small>مشروع رقم '+esc(p.no)+(p.demo?' · <em class="pt-demo">مشروع تجريبي للعرض</em>':'')+'</small><h3>'+esc(p.title)+'</h3><p>'+esc(p.client)+' · '+esc(p.loc)+'</p></div>'+
   '<div class="pt-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" style="stroke-dasharray:'+C+';stroke-dashoffset:'+C+'" data-off="'+(C*(1-pct/100))+'"/></svg><b data-pct="'+pct+'">0%</b><span>الإنجاز</span></div></div>'+
   '<div class="pt-now"><span>المرحلة الحالية</span><b>'+esc(now.n)+'</b>'+(p.next?'<p>الخطوة القادمة: '+esc(p.next)+'</p>':'')+'</div>'+
   '<div class="pt-grid">'+
    '<div class="pt-tl"><h4>مراحل المشروع</h4><ol>'+stages.map(function(s){return '<li class="'+s.st+'"><i></i><div><b>'+esc(s.n)+'</b><span><em>'+(ST[s.st]||"")+'</em>'+(s.d?esc(s.d):'')+'</span>'+(s.note?'<p>'+esc(s.note)+'</p>':'')+'</div></li>';}).join("")+'</ol></div>'+
    '<div class="pt-side">'+
     '<div class="pt-box"><h4>آخر التحديثات</h4><ul class="pt-up">'+(p.updates||[]).map(function(u){return '<li><time>'+esc(u.d)+'</time><p>'+esc(u.t)+'</p></li>';}).join("")+'</ul></div>'+
     ((p.files||[]).length?'<div class="pt-box"><h4>ملفات المشروع</h4><ul class="pt-files">'+p.files.map(function(f){return '<li><a href="'+esc(f.u)+'" target="_blank" rel="noopener">📄 '+esc(f.n)+'</a></li>';}).join("")+'</ul></div>':'')+
     ((p.pay||[]).length?'<div class="pt-box"><h4>الدفعات</h4><ul class="pt-pay">'+p.pay.map(function(x){return '<li class="'+(x.ok?'ok':'')+'"><span>'+esc(x.n)+'</span><b>'+(x.ok?'✓ مسددة':'مستحقة')+'</b></li>';}).join("")+'</ul></div>':'')+
     '<div class="pt-box pt-eng"><h4>مهندس المشروع</h4><b>'+esc(p.eng||"")+'</b><a class="btn" href="https://wa.me/'+esc((p.engWa||"966507766852").replace(/\D/g,""))+'?text='+encodeURIComponent("السلام عليكم، بخصوص مشروعي رقم "+p.no)+'" target="_blank" rel="noopener">تواصل عبر واتساب</a></div>'+
    '</div></div>'+
   '<button class="pt-out" type="button">تسجيل الخروج</button></div>';
  box.classList.add("in");
  requestAnimationFrame(function(){ setTimeout(function(){ var fg=out.querySelector(".fg"); fg.style.strokeDashoffset=fg.dataset.off;
    var b=out.querySelector("[data-pct]"), t0=performance.now(), T=1400, P=+b.dataset.pct; (function f(t){var k=Math.min(1,(t-t0)/T); b.textContent=Math.round(P*(1-Math.pow(1-k,3)))+"%"; if(k<1) requestAnimationFrame(f);})(t0); },80); });
  out.querySelector(".pt-out").onclick=function(){ out.innerHTML=""; box.classList.remove("in"); try{localStorage.removeItem("fp_pt");}catch(e){} };
  out.scrollIntoView({behavior:"smooth",block:"start"});
}
form.addEventListener("submit",function(e){ e.preventDefault(); var no=form.no.value, code=form.code.value; msg.textContent="جاري فتح مشروعك…"; msg.className="pt-msg";
  open(no,code).then(function(p){ msg.textContent=""; render(p); if(form.rem.checked){ try{localStorage.setItem("fp_pt",JSON.stringify([no,code]));}catch(e){} } })
  .catch(function(err){ msg.className="pt-msg err"; msg.textContent= err.message==="nf" ? "رقم المشروع غير موجود. تأكد من الرقم أو تواصل مع المكتب." : err.message==="code" ? "رمز الدخول غير صحيح." : "تعذر الاتصال، حاول مرة أخرى."; });
});
box.querySelector("#ptDemo").onclick=function(){ form.no.value="FP-2026-014"; form.code.value="4821"; form.requestSubmit(); };
try{ var sv=JSON.parse(localStorage.getItem("fp_pt")||"null"); if(sv){ form.no.value=sv[0]; form.code.value=sv[1]; form.rem.checked=true; } }catch(e){}
})();

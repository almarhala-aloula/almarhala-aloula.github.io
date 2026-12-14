/* أطلس المخطط المحلي لجدة — عارض خرائط البلديات الفرعية */
(function(){
var A=window.ATLAS||[], $=function(s){return document.querySelector(s);};
var grid=$("#atGrid"); if(!grid) return;
var V=$("#atView"), st=$("#atStage"), im=$("#atImg"), leg=$("#atLegend"), cur=null;
function norm(t){ return String(t).replace(/[أإآا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim(); }
function draw(q){ var nq=norm(q||"");
  grid.innerHTML=A.filter(function(a){ return !nq||norm(a.ar).indexOf(nq)>-1; }).map(function(a){
    return '<button type="button" class="at-c" data-id="'+a.id+'"><img loading="lazy" src="img/atlas/t/'+a.id+'.jpg" alt="بلدية '+a.ar+'"><b>بلدية '+a.ar+'</b></button>'; }).join("")||'<p class="note">ما لقيت بلدية بهذا الاسم.</p>';
}
draw(""); $("#atSearch").addEventListener("input",function(e){ draw(e.target.value); });
grid.addEventListener("click",function(e){ var b=e.target.closest(".at-c"); if(b) open(b.dataset.id); });
/* تكبير وتحريك */
var z=1,x=0,y=0,drag=null,pts={};
function apply(){ im.style.transform="translate("+x+"px,"+y+"px) scale("+z+")"; }
function fit(){ var r=st.getBoundingClientRect(), a=cur; var k=Math.min(r.width/a.w, r.height/a.h); z=k; x=(r.width-a.w*k)/2; y=(r.height-a.h*k)/2; apply(); }
function zoomAt(f,cx,cy){ var nz=Math.max(.15,Math.min(6,z*f)); x=cx-(cx-x)*(nz/z); y=cy-(cy-y)*(nz/z); z=nz; apply(); }
function open(id){ cur=A.filter(function(a){return a.id===id;})[0]; if(!cur) return;
  $("#atTitle").textContent="بلدية "+cur.ar; im.style.width=cur.w+"px"; im.style.height=cur.h+"px"; im.src="img/atlas/"+cur.id+".jpg";
  V.classList.add("open"); V.setAttribute("aria-hidden","false"); document.body.classList.add("lock"); requestAnimationFrame(fit);
  try{ history.replaceState(null,"","#atlas="+id); }catch(e){}
}
function close(){ V.classList.remove("open"); V.setAttribute("aria-hidden","true"); document.body.classList.remove("lock"); try{ history.replaceState(null,"",location.pathname+location.search+"#atlas"); }catch(e){} }
$("#atX").onclick=close; document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&V.classList.contains("open")) close(); });
function center(){ var r=st.getBoundingClientRect(); return [r.width/2,r.height/2]; }
$("#atZin").onclick=function(){ var c=center(); zoomAt(1.4,c[0],c[1]); };
$("#atZout").onclick=function(){ var c=center(); zoomAt(1/1.4,c[0],c[1]); };
function toggleLeg(){ leg.hidden=!leg.hidden; }
$("#atLeg").onclick=toggleLeg; $("#atLegendBtn").onclick=function(){ if(!V.classList.contains("open")) open((A[0]||{}).id); leg.hidden=false; };
$("#atAsk").onclick=function(){ close(); if(window.openNouf){ window.openNouf(); setTimeout(function(){ var i=document.getElementById("nci"); if(i){ i.value="وش تصنيف أرضي وكيف أعرفه؟"; document.getElementById("ncf").requestSubmit(); } },900); } };
st.addEventListener("wheel",function(e){ e.preventDefault(); var r=st.getBoundingClientRect(); zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top); },{passive:false});
st.addEventListener("pointerdown",function(e){ st.setPointerCapture(e.pointerId); pts[e.pointerId]=[e.clientX,e.clientY]; drag={x:e.clientX-x,y:e.clientY-y}; });
st.addEventListener("pointermove",function(e){ if(!pts[e.pointerId]) return; var ids=Object.keys(pts);
  if(ids.length===2){ var o=pts[ids[0]],p=pts[ids[1]], d0=Math.hypot(o[0]-p[0],o[1]-p[1]); pts[e.pointerId]=[e.clientX,e.clientY]; o=pts[ids[0]]; p=pts[ids[1]];
    var d1=Math.hypot(o[0]-p[0],o[1]-p[1]), r=st.getBoundingClientRect(); if(d0>0) zoomAt(d1/d0,(o[0]+p[0])/2-r.left,(o[1]+p[1])/2-r.top); return; }
  pts[e.pointerId]=[e.clientX,e.clientY]; if(drag){ x=e.clientX-drag.x; y=e.clientY-drag.y; apply(); } });
function up(e){ delete pts[e.pointerId]; var ids=Object.keys(pts); drag=ids.length===1?{x:pts[ids[0]][0]-x,y:pts[ids[0]][1]-y}:null; }
st.addEventListener("pointerup",up); st.addEventListener("pointercancel",up);
st.addEventListener("dblclick",function(e){ var r=st.getBoundingClientRect(); zoomAt(1.8,e.clientX-r.left,e.clientY-r.top); });
addEventListener("resize",function(){ if(V.classList.contains("open")) fit(); });
var m=location.hash.match(/^#atlas=([\w-]+)/); if(m) setTimeout(function(){ open(m[1]); },400);
window.openAtlas=function(id){ var t=document.getElementById("atlas"); if(id) open(id); else if(t) t.scrollIntoView({behavior:"smooth"}); };
})();

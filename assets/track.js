/* تتبّع تحويلات Google Ads لكل صفحات الموقع: نقرة واتساب، نقرة اتصال، وإرسال أي نموذج يفتح واتساب */
(function(){
var ID="AW-10905995868",L={wa:"LSeyCJ2rgNcdENyUsdAo",call:"SZ-CCKCrgNcdENyUsdAo",form:"BwGuCKOrgNcdENyUsdAo"};
if(window.LP_TRACK&&window.LP_TRACK.gtag)return; /* صفحات الهبوط عندها تتبّع خاص */
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
var s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
gtag("js",new Date());gtag("config",ID);
var last=0;function conv(k){var n=Date.now();if(n-last<1500)return;last=n;try{gtag("event","conversion",{send_to:ID+"/"+L[k]})}catch(e){}}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";
 if(/wa\.me|whatsapp\.com/.test(h))conv("wa");else if(/^tel:/.test(h))conv("call");},true);
/* النماذج (الحاسبة، نوف، طلب عرض السعر…) تفتح واتساب برسالة جاهزة = طلب */
var o=window.open;window.open=function(u){try{if(u&&/wa\.me|whatsapp\.com/.test(u))conv("form")}catch(e){}return o.apply(window,arguments)};
})();

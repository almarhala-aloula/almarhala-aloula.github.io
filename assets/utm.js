/* تحويل WGS84 ⇄ UTM (الشمال) — معادلات كروغر المعيارية، دقة أقل من سنتيمتر داخل النطاق */
(function(g){
var a=6378137, f=1/298.257223563, k0=0.9996, e2=f*(2-f), ep2=e2/(1-e2), D=Math.PI/180;
function toUTM(lat,lon,zone){
  zone=zone||Math.floor((lon+180)/6)+1;
  var l0=((zone-1)*6-180+3)*D, p=lat*D, l=lon*D, N=a/Math.sqrt(1-e2*Math.sin(p)*Math.sin(p)), T=Math.tan(p)*Math.tan(p), C=ep2*Math.cos(p)*Math.cos(p), A=Math.cos(p)*(l-l0);
  var M=a*((1-e2/4-3*e2*e2/64-5*e2*e2*e2/256)*p-(3*e2/8+3*e2*e2/32+45*e2*e2*e2/1024)*Math.sin(2*p)+(15*e2*e2/256+45*e2*e2*e2/1024)*Math.sin(4*p)-(35*e2*e2*e2/3072)*Math.sin(6*p));
  var E=k0*N*(A+(1-T+C)*A*A*A/6+(5-18*T+T*T+72*C-58*ep2)*Math.pow(A,5)/120)+500000;
  var No=k0*(M+N*Math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*Math.pow(A,4)/24+(61-58*T+T*T+600*C-330*ep2)*Math.pow(A,6)/720));
  return {E:E,N:No,zone:zone};
}
function fromUTM(E,No,zone){
  var l0=((zone-1)*6-180+3)*D, x=E-500000, M=No/k0, mu=M/(a*(1-e2/4-3*e2*e2/64-5*e2*e2*e2/256)), e1=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2));
  var p1=mu+(3*e1/2-27*e1*e1*e1/32)*Math.sin(2*mu)+(21*e1*e1/16-55*Math.pow(e1,4)/32)*Math.sin(4*mu)+(151*e1*e1*e1/96)*Math.sin(6*mu)+(1097*Math.pow(e1,4)/512)*Math.sin(8*mu);
  var N1=a/Math.sqrt(1-e2*Math.sin(p1)*Math.sin(p1)), T1=Math.tan(p1)*Math.tan(p1), C1=ep2*Math.cos(p1)*Math.cos(p1), R1=a*(1-e2)/Math.pow(1-e2*Math.sin(p1)*Math.sin(p1),1.5), Dd=x/(N1*k0);
  var lat=p1-(N1*Math.tan(p1)/R1)*(Dd*Dd/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*Math.pow(Dd,4)/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*Math.pow(Dd,6)/720);
  var lon=l0+(Dd-(1+2*T1+C1)*Dd*Dd*Dd/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*Math.pow(Dd,5)/120)/Math.cos(p1);
  return {lat:lat/D,lon:lon/D};
}
g.UTM={toUTM:toUTM,fromUTM:fromUTM};
})(typeof window!=="undefined"?window:globalThis);

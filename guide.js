// Kisan Parchi guide pages. Same sums as the app (core/Calc.kt). No tracking, nothing is sent anywhere.
(function(){
function grp(n){return Number(n).toLocaleString('en-IN')}
function fmt(v,p){var t=Number(v).toFixed(p);if(t.indexOf('.')>=0)t=t.replace(/0+$/,'').replace(/\.$/,'');var w=t.split('.');return grp(w[0])+(w[1]?'.'+w[1]:'')}
function money(v){return '₹'+grp(Math.floor(v+0.5))}
// Land converter
document.querySelectorAll('[data-land]').forEach(function(box){
  var units=JSON.parse(box.querySelector('script').textContent);
  var sel=box.querySelector('select'),inp=box.querySelector('input'),out=box.querySelector('tbody');
  units.forEach(function(u,i){var o=document.createElement('option');o.value=i;o.textContent=u.n;sel.appendChild(o)});
  function run(){var f=units[+sel.value],v=parseFloat(inp.value)||0,h='';
    units.forEach(function(u){if(u===f)return;var r=v*f.m/u.m;h+='<tr><td>'+u.n+(u.a?' *':'')+'</td><td class="n">'+fmt(r,r>=100?1:3)+'</td></tr>'});
    out.innerHTML=h}
  sel.onchange=inp.oninput=run;run();
});
// Interest, the village way
function dim(y,m){return new Date(Date.UTC(y,m,0)).getUTCDate()}
function ord(y,m,d){return Date.UTC(y,m-1,d)/864e5}
function period(a,b){
  if(ord(b[0],b[1],b[2])<=ord(a[0],a[1],a[2]))return[0,0];
  if(a[2]==dim(a[0],a[1])&&b[2]==dim(b[0],b[1]))return[(b[0]-a[0])*12+(b[1]-a[1]),0];
  var p1=(a[0]*12+a[1]-1)*32+a[2],p2=(b[0]*12+b[1]-1)*32+b[2],mo=Math.floor((p2-p1)/32);
  var t=a[0]*12+(a[1]-1)+mo,y=Math.floor(t/12),m=t%12+1,d=Math.min(a[2],dim(y,m));
  return[mo,ord(b[0],b[1],b[2])-ord(y,m,d)]}
function interest(p,r100,per,comp){var r=r100/100,mo=per[0],d=per[1];
  if(!comp){var i=p*r*(mo+d/30);return[i,p+i]}
  var amt=p;for(var k=0;k<Math.floor(mo/12);k++)amt+=amt*r*12;amt+=amt*r*(mo%12+d/30);return[amt-p,amt]}
function ptext(per){var y=Math.floor(per[0]/12),m=per[0]%12,d=per[1],s=[];
  if(y)s.push(y+(y>1?' years':' year'));if(m)s.push(m+(m>1?' months':' month'));if(d||!s.length)s.push(d+(d==1?' day':' days'));return s.join(' ')}
document.querySelectorAll('[data-interest]').forEach(function(box){
  var q=function(n){return box.querySelector('[name='+n+']')},out=box.querySelector('output');
  function run(){var p=parseFloat(q('p').value)||0,r=parseFloat(q('r').value)||0,kind=q('kind').value,comp=q('comp').value=='1';
    var r100=kind=='year'?r/12:r,a=(q('from').value||'').split('-').map(Number),b=(q('to').value||'').split('-').map(Number);
    if(a.length<3||b.length<3||!p||!r){out.textContent='Fill the amount, rate and both dates.';return}
    var per=period(a,b),res=interest(p,r100,per,comp);
    out.textContent=ptext(per)+': interest '+money(res[0])+', total '+money(res[1]);}
  box.querySelectorAll('input,select').forEach(function(e){e.oninput=e.onchange=run});run();
});
})();

(function(){
 'use strict';
 var form=document.getElementById('towel-calc');
 if(!form)return;
 function el(id){return document.getElementById(id);}
 function calculate(){
  var values={}, bad=[];
  Array.prototype.forEach.call(form.querySelectorAll('input[type=number]'),function(input){
   var v=input.value.trim()===''?NaN:Number(input.value);
   var invalid=!isFinite(v)||!input.checkValidity();
   input.setAttribute('aria-invalid',invalid?'true':'false');
   if(invalid)bad.push(input);
   values[input.id.replace('tc-','')]=v;
  });
  var error=el('tc-error'), output=el('tc-output');
  var msg='';
  if(bad.length){msg='Please enter a valid number within the allowed range for: '+bad.map(function(i){return form.querySelector('label[for="'+i.id+'"]').textContent.toLowerCase();}).join(', ')+'.';}
  else if(values['towels-low']>values['towels-high']||values['cost-low']>values['cost-high']||values['sec-low']>values['sec-high']){
   msg='Each lower value must be less than or equal to its corresponding higher value.';
  }
  if(msg){error.textContent=msg;error.hidden=false;output.hidden=true;return;}
  error.hidden=true;output.hidden=false;
  var currency=el('tc-currency').value;
  function money(n,digits){
   var d=digits===undefined?(Math.abs(n)>0&&Math.abs(n)<100?2:0):digits;
   return new Intl.NumberFormat('en-AU',{style:'currency',currency:currency,currencyDisplay:'symbol',minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  }
  function num(n,d){return new Intl.NumberFormat('en-AU',{maximumFractionDigits:d||0}).format(n);}
  function range(a,b,f){var x=f(a),y=f(b);return x===y?x:x+' to '+y;}
  var users=values.visitors*values.share/100*values.days;
  var sw=values['switch']/100;
  var tLow=users*values['towels-low'],tHigh=users*values['towels-high'];
  var cLow=tLow*values['cost-low'],cHigh=tHigh*values['cost-high'];
  var rLow=cLow*(1-sw),rHigh=cHigh*(1-sw);
  var eLow=users*sw*values.power*values['sec-low']/3600;
  var eHigh=users*sw*values.power*values['sec-high']/3600;
  var pLow=eLow*values.elec,pHigh=eHigh*values.elec;
  var sLow=(cLow-rLow)-pHigh,sHigh=(cHigh-rHigh)-pLow;
  el('tc-savings').textContent=range(sLow,sHigh,function(n){return money(n);});
  el('tc-current').textContent=range(cLow,cHigh,function(n){return money(n);});
  el('tc-towels').textContent=range(tLow,tHigh,function(n){return num(n);});
  el('tc-remaining').textContent=range(rLow,rHigh,function(n){return money(n);});
  el('tc-energy').textContent=range(eLow,eHigh,function(n){return num(n,1);})+' kWh';
  el('tc-electricity').textContent=range(pLow,pHigh,function(n){return money(n,2);});
 }
 form.addEventListener('input',calculate);
 form.addEventListener('change',calculate);
 form.addEventListener('submit',function(e){e.preventDefault();calculate();});
 form.addEventListener('reset',function(){setTimeout(calculate,0);});
 calculate();
})();

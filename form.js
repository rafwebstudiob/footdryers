(function(){
  'use strict';
  var forms=document.querySelectorAll('form.quote-form');
  forms.forEach(function(f){
    var venue=f.querySelector('[name="venue_type"]');
    var requested=new URLSearchParams(location.search).get('venue');
    if(requested&&venue){
      Array.prototype.forEach.call(venue.options,function(o){if(o.value===requested||o.text===requested){venue.value=o.value;}});
    }
    var next=f.querySelector('[name="_next"]');
    if(next&&(location.hostname==='footdryers.com'||location.hostname==='www.footdryers.com')){
      next.value='https://footdryers.com/thanks.html?lead=1';
    }
    f.addEventListener('submit',function(e){
      for(var i=0;i<f.elements.length;i++){
        var el=f.elements[i];
        if(!el.willValidate)continue;
        if(el.setCustomValidity){
          el.setCustomValidity('');
          if(el.required&&el.type!=='select-one'&&el.value&&!el.value.trim())el.setCustomValidity('Please fill in this field.');
        }
      }
      if(!f.checkValidity()){
        e.preventDefault();f.reportValidity();return;
      }
      try{
        sessionStorage.removeItem('fd_lead_done');
        sessionStorage.setItem('fd_lead_token',String(Date.now()));
        sessionStorage.setItem('fd_form_name',f.getAttribute('data-form')||'commercial_foot_dryer_quote');
      }catch(_){}
      if(window.FD_GA_ENABLED&&window.gtag)gtag('event','quote_submit',{form_name:f.getAttribute('data-form'),page_path:location.pathname,transport_type:'beacon'});
    });
    f.addEventListener('input',function(e){if(e.target.setCustomValidity)e.target.setCustomValidity('');});
  });
})();

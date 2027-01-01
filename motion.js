(function(){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=document.querySelectorAll('.section-head,.feature-intro,.product,.venue-gallery .venue,.tech-grid article,.benefit-grid article,.split>div,.guide-item,.form-card,.comparison,.related-inner,.closing-inner,.links');
  document.documentElement.classList.add('js');
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{rootMargin:'0px 0px -30px 0px',threshold:.05});
  els.forEach(function(el){
    if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal');observer.observe(el);}
  });
})();

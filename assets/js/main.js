(function(){
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* service cards: one flipped at a time, click or keyboard (native button) */
  var flips=$$('.flip');
  flips.forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      flips.forEach(function(o){ o.setAttribute('aria-expanded','false'); });
      if(!open) b.setAttribute('aria-expanded','true');
    });
  });
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    var on=flips.filter(function(b){return b.getAttribute('aria-expanded')==='true'})[0];
    if(on){ on.setAttribute('aria-expanded','false'); on.focus(); }
  });

  /* soft reveals */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.flips li,.stages li,.cl__c,.cred,.head,.strip__in').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();

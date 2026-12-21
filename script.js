(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
  var y=document.getElementById('yr'); if(y){y.textContent=new Date().getFullYear();}
  var f=document.getElementById('quote');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
    var subject='Free Estimate Request - '+v('q-service')+(v('q-city')?' - '+v('q-city'):'');
    var body=['Name: '+v('q-name'),'Phone: '+v('q-phone'),'Email: '+v('q-email'),'City: '+v('q-city'),'Service Needed: '+v('q-service'),'','Job Details:',v('q-details')].join('\n');
    window.location.href='mailto:johnathan@littlearrowenterprisesllc.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });}
})();

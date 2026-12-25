(function(){
/* Feature slider on the homepage */
var fs=document.getElementById('fs');
function fsGo(i){
  if(!fs)return;
  var slides=fs.querySelectorAll('.fs-slide'),tabs=fs.querySelectorAll('[role=tab]'),n=slides.length;
  i=Math.max(0,Math.min(n-1,i));fs.dataset.i=i;
  fs.querySelector('.fs-track').style.transform='translateX(-'+(i*100)+'%)';
  slides.forEach(function(s,j){if(j===i){s.removeAttribute('aria-hidden');s.inert=false}else{s.setAttribute('aria-hidden','true');s.inert=true}});
  tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===i)});
  if(tabs[i]&&tabs[i].parentNode){var p=tabs[i].parentNode,b=tabs[i];if(b.offsetLeft<p.scrollLeft||b.offsetLeft+b.offsetWidth>p.scrollLeft+p.clientWidth)p.scrollLeft=b.offsetLeft-12}
  document.getElementById('fs-n').textContent=(i+1)+' of '+n;
  fs.querySelector('.fs-view').style.height=slides[i].offsetHeight+'px';
  fs.querySelector('[data-fs=prev]').disabled=i===0;
  document.getElementById('fs-next').textContent=i<n-1?'Next: '+tabs[i+1].textContent+' →':'Back to '+tabs[0].textContent+' ↺';
}
if(fs){
  var count=function(){return fs.querySelectorAll('.fs-slide').length};
  document.addEventListener('click',function(e){var b=e.target.closest('[data-fs]');if(!b)return;var i=+fs.dataset.i,v=b.dataset.fs;fsGo(v==='prev'?i-1:v==='next'?(i+1)%count():+v)});
  document.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[role=tab][data-fs]');if(!t)return;var i=+fs.dataset.i;if(e.key==='ArrowRight'){fsGo(i+1);e.preventDefault()}if(e.key==='ArrowLeft'){fsGo(i-1);e.preventDefault()}});
  var x=null;
  document.addEventListener('pointerdown',function(e){if(e.target.closest('.fs-view'))x=e.clientX});
  document.addEventListener('pointerup',function(e){if(x===null)return;var d=e.clientX-x;x=null;if(Math.abs(d)>50){var i=+fs.dataset.i;fsGo(d<0?i+1:i-1)}});
  addEventListener('resize',function(){fsGo(+fs.dataset.i)});
  addEventListener('load',function(){fsGo(+fs.dataset.i||0)});
  fsGo(0);
}
/* Payback calculator on the pricing page */
var calcBox=document.getElementById('calc');
function calc(){
  var p=+document.getElementById('c-p').value,k=+document.getElementById('c-k').value,m=p*k;
  var f=function(n){return '$'+n.toLocaleString('en-US')};
  var t=function(c){return m>=c?'Pays for itself '+(m/c).toFixed(1)+' times':'Covers '+Math.round(m/c*100)+'% of it'};
  document.getElementById('c-pv').textContent=f(p);document.getElementById('c-kv').textContent=k;
  document.getElementById('c-m').textContent=f(m);
  [['c-s',149],['c-g',349],['c-d',500]].forEach(function(r){var el=document.getElementById(r[0]);if(el)el.textContent=t(+el.dataset.price||r[1])});
}
if(calcBox){document.addEventListener('input',function(e){if(e.target.closest('#calc'))calc()});calc();}
})();

/* Chat: loads after the page is ready, so it never slows the page down */
(function(){
function go(){var s=document.createElement('script');s.src='omr-chat.js';s.async=true;document.body.appendChild(s)}
if(document.readyState==='complete')go();else addEventListener('load',go);
})();

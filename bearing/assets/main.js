// Hero carousel: 12 s crossfade, pause on hover
(function(){
  var c=document.querySelector('.carousel'); if(!c) return;
  var slides=c.querySelectorAll('.slide'), dots=document.querySelectorAll('.dot'), i=0, t, paused=false;
  function show(n){i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)});}
  function start(){clearInterval(t);t=setInterval(function(){if(!paused)show(i+1)},12000);}
  dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);start();})});
  var p=document.querySelector('[data-hero-prev]'), n=document.querySelector('[data-hero-next]');
  if(p) p.addEventListener('click',function(){show(i-1);start();});
  if(n) n.addEventListener('click',function(){show(i+1);start();});
  c.addEventListener('mouseenter',function(){paused=true});
  c.addEventListener('mouseleave',function(){paused=false});
  show(0);start();
})();

// Swipe rows with arrow buttons
document.querySelectorAll('[data-scroll]').forEach(function(b){
  b.addEventListener('click',function(){
    var row=document.getElementById(b.getAttribute('data-scroll'));
    var dir=b.getAttribute('data-dir')==='prev'?-1:1;
    row.scrollBy({left:dir*row.clientWidth*0.9,behavior:'smooth'});
  });
});

// Testimonials slider
(function(){
  var qs=document.querySelectorAll('.quote'); if(!qs.length) return; var i=0;
  function show(n){i=(n+qs.length)%qs.length; qs.forEach(function(q,k){q.classList.toggle('on',k===i)});
    var c=document.querySelector('[data-q-count]'); if(c) c.textContent=(i+1)+' / '+qs.length;}
  document.querySelector('[data-q-prev]').addEventListener('click',function(){show(i-1)});
  document.querySelector('[data-q-next]').addEventListener('click',function(){show(i+1)});
  show(0); setInterval(function(){show(i+1)},10000);
})();

// Case study box swipe (when a product has more than one)
document.querySelectorAll('[data-cs-group]').forEach(function(g){
  var boxes=g.querySelectorAll('.cs-box'), i=0, nav=g.querySelector('.cs-nav');
  function show(n){i=(n+boxes.length)%boxes.length; boxes.forEach(function(b,k){b.classList.toggle('on',k===i)});
    if(nav) nav.querySelector('span').textContent=(i+1)+' / '+boxes.length;}
  if(nav){nav.querySelector('[data-cs-prev]').addEventListener('click',function(){show(i-1)});
          nav.querySelector('[data-cs-next]').addEventListener('click',function(){show(i+1)});}
  show(0);
});

// Case study filters (case-studies.html)
(function(){
  var chips=document.querySelectorAll('[data-filter]'); if(!chips.length) return;
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-filter');
    chips.forEach(function(x){x.classList.toggle('on',x===c)});
    var shown=0;
    document.querySelectorAll('[data-app]').forEach(function(card){
      var ok=f==='all'||card.getAttribute('data-app')===f; card.style.display=ok?'':'none'; if(ok) shown++;});
    var e=document.getElementById('cs-empty'); if(e) e.style.display=shown?'none':'block';
  })});
})();

// Enquiry form: no backend on GitHub Pages
document.querySelectorAll('form.enq').forEach(function(f){
  f.addEventListener('submit',function(e){
    if(f.getAttribute('action')&&f.getAttribute('action')!=='#') return;
    e.preventDefault(); var m=f.querySelector('.form-msg'); if(m) m.style.display='block';
  });
});

// cumiabrasive.in menu: mobile toggle and tap-to-open dropdowns
(function(){
  var h=document.querySelector('.cumi-head'); if(!h) return;
  var b=h.querySelector('.ch-burger');
  b.addEventListener('click',function(){var o=h.classList.toggle('open'); b.setAttribute('aria-expanded',o)});
  h.querySelectorAll('.dd-btn').forEach(function(btn){
    btn.addEventListener('click',function(){var li=btn.parentNode, o=!li.classList.contains('open');
      h.querySelectorAll('.has-dd').forEach(function(x){x.classList.remove('open'); x.querySelector('.dd-btn').setAttribute('aria-expanded','false')});
      if(o){li.classList.add('open'); btn.setAttribute('aria-expanded','true');}});
  });
  document.addEventListener('click',function(e){if(!h.contains(e.target)) h.querySelectorAll('.has-dd').forEach(function(x){x.classList.remove('open')})});
})();

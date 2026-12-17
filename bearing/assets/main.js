// Hero carousel: 12 s crossfade, pause on hover
(function(){
  var c=document.querySelector('.carousel'); if(!c) return;
  var slides=c.querySelectorAll('.slide'), dots=document.querySelectorAll('.dot'), i=0, t, paused=false;
  function show(n){i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)});}
  function start(){clearInterval(t);t=setInterval(function(){if(!paused)show(i+1)},5000);}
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

// Grinding process: choose a step to see its products (each links to the product page)
(function(){
  var steps=document.querySelectorAll('.chip.step'); if(!steps.length) return;
  var title=document.getElementById('step-title'), picks=document.querySelectorAll('.pick');
  steps.forEach(function(s){s.addEventListener('click',function(){
    steps.forEach(function(x){x.classList.toggle('on',x===s)});
    var ps=s.getAttribute('data-prods').split(',');
    title.textContent=s.getAttribute('data-step')+': Relevant Bearing Products';
    picks.forEach(function(p){p.hidden=ps.indexOf(p.getAttribute('data-pid'))<0});
    document.querySelector('.selected').scrollIntoView({behavior:'smooth',block:'nearest'});
  })});
})();

// Bearing products: filter by grinding process step or by component (left panel)
(function(){
  var f=document.querySelector('.filter'); if(!f) return;
  var boxes=f.querySelectorAll('input[type=checkbox]'), cards=document.querySelectorAll('#prod-row .card');
  function apply(){
    var prods=[], comps=[], any=false, all=false;
    boxes.forEach(function(b){ if(!b.checked) return; any=true; var v=b.value;
      if(v.indexOf('step:')===0){ (b.getAttribute('data-prods')||'').split(',').forEach(function(p){prods.push(p)}); }
      else if(v.indexOf('part:')===0){ }
      else if(v==='Bearing'){ all=true; }
      else { comps.push(v); } });
    var n=0;
    cards.forEach(function(c){
      var ok=!any||all||prods.indexOf(c.getAttribute('data-pid'))>=0||c.getAttribute('data-comp').split('|').some(function(x){return comps.indexOf(x)>=0});
      c.style.display=ok?'':'none'; if(ok) n++; });
    document.getElementById('prod-count').textContent='Showing '+n+' of '+cards.length+' products';
    document.getElementById('prod-empty').style.display=n?'none':'block';
  }
  boxes.forEach(function(b){b.addEventListener('change',function(){
    var kids=b.getAttribute('data-kids');
    if(kids){kids.split('|').forEach(function(k){ if(!k) return;
      boxes.forEach(function(x){ if(x.value===k) x.checked=b.checked; }); });}
    apply();
  })});
  f.querySelector('[data-clear]').addEventListener('click',function(){boxes.forEach(function(b){b.checked=false}); apply();});
})();

// Available variants: show the selected item code
document.querySelectorAll('input[name=var]').forEach(function(r){r.addEventListener('change',function(){
  var n=document.getElementById('var-name'); if(n) n.textContent='Item code '+r.getAttribute('data-var');
})});

// Filter groups: collapsible (closed by default; opens when the parent is ticked)
document.querySelectorAll('.f-group').forEach(function(g){
  var t=g.querySelector('.f-tog'), k=g.querySelector('.f-kids'); if(!t||!k) return;
  function set(open){k.hidden=!open; t.setAttribute('aria-expanded',open); t.setAttribute('aria-label',open?'Hide options':'Show options');}
  t.addEventListener('click',function(){set(k.hidden)});
  var p=g.querySelector('.f-parent input'); if(p) p.addEventListener('change',function(){if(p.checked) set(true)});
});

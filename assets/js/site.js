// Mass shared script: mega menu toggle and brief forms. Everything on the page works without it.
(function(){
  var btn=document.getElementById('mtoggle'), mm=document.getElementById('mm');
  if(btn&&mm){
    var lbl=btn.querySelector('.lb');
    function set(open){
      document.documentElement.classList.toggle('menu-open',open);
      btn.setAttribute('aria-expanded',open);
      mm.setAttribute('aria-hidden',!open);
      if('inert' in mm) mm.inert=!open;
      if(lbl) lbl.textContent=open?'Close':'Menu';
      document.body.style.overflow=open?'hidden':'';
      if(open){var f=mm.querySelector('a');if(f)setTimeout(function(){f.focus({preventScroll:true})},300);} else btn.focus({preventScroll:true});
    }
    if('inert' in mm) mm.inert=true;
    btn.addEventListener('click',function(){set(btn.getAttribute('aria-expanded')!=='true')});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true')set(false)});
  }
  // Brief forms: submit normally on the live site; in previews, explain instead.
  document.querySelectorAll('form[data-brief]').forEach(function(f){
    f.addEventListener('submit',function(e){
      var out=f.querySelector('.sent');
      if(!f.getAttribute('action')||/claude|localhost|file:/.test(location.href)){
        e.preventDefault();
        if(out) out.textContent='Thanks. This preview isn’t connected to an inbox yet, so nothing was sent.';
      }
    });
  });
})();

/* Animated favicon: the Mass square splits into four and back (static SVG stays as the fallback, e.g. Safari) */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var link = document.querySelector('link[rel="icon"]'); if (!link) return;
  var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'); if (!x) return;
  var T = [1400, 450, 1400, 450], L = T[0] + T[1] + T[2] + T[3], t0 = performance.now(), last = '';
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function draw() {
    var t = (performance.now() - t0) % L, e;
    if (t < T[0]) e = 0; else if (t < T[0] + T[1]) e = ease((t - T[0]) / T[1]);
    else if (t < T[0] + T[1] + T[2]) e = 1; else e = 1 - ease((t - T[0] - T[1] - T[2]) / T[3]);
    var q = 12 - 2 * e, g = 6 * e, w = 2 * q + g, o = 32 - w / 2;
    x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff';
    x.fillRect(o, o, q, q); x.fillRect(o + q + g, o, q, q); x.fillRect(o, o + q + g, q, q); x.fillRect(o + q + g, o + q + g, q, q);
    var k = e.toFixed(2); if (k !== last) { last = k; link.type = 'image/png'; link.href = c.toDataURL('image/png'); }
  }
  setInterval(draw, 66);
})();

/* Mass motion layer: smooth scrolling (Lenis), headline reveals, "View" cursor.
   Desktop pointer only for smoothing and cursor; reduced-motion users get the plain site. */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fine = matchMedia('(pointer:fine)').matches;
  var me = document.currentScript, base = me && me.src.replace(/smooth\.js(\?.*)?$/, '');
  var css = document.createElement('style');
  css.textContent =
    'html.lenis,html.lenis body{height:auto}.lenis.lenis-stopped{overflow:clip}.lenis [data-lenis-prevent]{overscroll-behavior:contain}' +
    '.rv-l{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}' +
    '.rv-l>span{display:block;transform:translateY(105%);transition:transform 1s cubic-bezier(.19,1,.22,1)}' +
    '.rv-in .rv-l>span{transform:none}' +
    '.rv-b{clip-path:inset(0 0 100% 0);transform:translateY(24px);transition:clip-path 1s cubic-bezier(.19,1,.22,1),transform 1s cubic-bezier(.19,1,.22,1)}' +
    '.rv-b.rv-in{clip-path:inset(0 0 -20% 0);transform:none}' +
    '.vcur{position:fixed;left:0;top:0;z-index:9999;pointer-events:none;width:92px;height:92px;margin:-46px 0 0 -46px;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;gap:8px;font:500 11px/1 "Geist Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;transform:scale(0);transition:transform .35s cubic-bezier(.19,1,.22,1)}' +
    '.vcur i{width:7px;height:7px;background:#000}.vcur.on{transform:scale(1)}' +
    '.vc-zone,.vc-zone *{cursor:none!important}.vc-zone iframe{pointer-events:none!important}';
  document.head.appendChild(css);

  /* 1. Smooth scrolling */
  if (fine) {
    var s = document.createElement('script'); s.src = base + 'lenis.min.js'; s.async = true;
    s.onload = function(){
      if (!window.Lenis) return;
      var l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, anchors: true,
        prevent: function(n){ return n.closest && n.closest('.mm,#menu,[data-lenis-prevent],.cs-row,.mscroll'); } });
      window.lenis = l;
      (function raf(t){ l.raf(t); requestAnimationFrame(raf); })(performance.now());
      var h = document.documentElement;
      new MutationObserver(function(){ (h.classList.contains('menu-open')||h.classList.contains('open')) ? l.stop() : l.start(); })
        .observe(h, { attributes: true, attributeFilter: ['class'] });
    };
    document.head.appendChild(s);
  }

  /* 2. Headline reveals: headings below the first screen slide up line by line */
  function ready(fn){ document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function(){
    var sel = 'main h2:not(.lbl-h), .mcta h2, .nx h2, .cs-nl, .cs-lead, .p2-h, .cs-n2 b';
    var skip = '#story,.svx,.burst,.brief,.bq,[data-sweep],.clients,.reel,.cap';
    var els = [].slice.call(document.querySelectorAll(sel)).filter(function(el){
      return !el.closest(skip) && el.getBoundingClientRect().top > innerHeight * 0.9 && el.offsetParent;
    });
    if (!('IntersectionObserver' in window) || !els.length) return;
    els.forEach(function(el){
      var plain = [].every.call(el.childNodes, function(n){ return n.nodeType === 3; });
      if (!plain) { el.classList.add('rv-b'); return; }
      var orig = el.innerHTML, words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function(w){ return '<span class="rv-w" style="display:inline-block">' + w + '</span>'; }).join(' ');
      var lines = [], top = null;
      [].forEach.call(el.querySelectorAll('.rv-w'), function(w){
        if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; }
        lines[lines.length-1].push(w.textContent);
      });
      el.innerHTML = lines.map(function(l, i){
        return '<span class="rv-l"><span style="transition-delay:' + (i * 0.09) + 's">' + l.join(' ') + '</span></span>';
      }).join('');
      el._orig = orig; el.classList.add('rv-s');
    });
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el); el.classList.add('rv-in');
        if (el._orig) setTimeout(function(){ el.innerHTML = el._orig; el.classList.remove('rv-s','rv-in'); }, 1600);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach(function(el){ io.observe(el); });
  });

  /* 3. "View" cursor on project tiles (desktop) */
  if (fine) ready(function(){
    var zones = document.querySelectorAll('a.tile, .cs-n2 a, .tiles a[href*="work/"]');
    if (!zones.length) return;
    var c = document.createElement('div'); c.className = 'vcur'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<i></i>View'; document.body.appendChild(c);
    var x = -200, y = -200, tx = x, ty = y, run = false;
    function loop(){ x += (tx - x) * 0.22; y += (ty - y) * 0.22; c.style.left = x + 'px'; c.style.top = y + 'px';
      if (Math.abs(tx - x) > .1 || Math.abs(ty - y) > .1) requestAnimationFrame(loop); else run = false; }
    addEventListener('mousemove', function(e){ tx = e.clientX; ty = e.clientY; if (!run) { run = true; requestAnimationFrame(loop); } }, { passive: true });
    [].forEach.call(zones, function(z){
      z.classList.add('vc-zone');
      z.addEventListener('mouseenter', function(e){ x = tx = e.clientX; y = ty = e.clientY; c.classList.add('on'); });
      z.addEventListener('mouseleave', function(){ c.classList.remove('on'); });
    });
    addEventListener('pagehide', function(){ c.classList.remove('on'); });
  });
})();

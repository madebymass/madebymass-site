/* Mass: only banners on (or near) the screen run.
   Any live banner iframe that is well out of view is parked (emptied) and restored
   when it comes back, so off-screen animations never compete with scrolling. */
(function () {
  var FAR = 600, NEAR = 300, raf = 0;
  function tick() {
    raf = 0;
    var vh = window.innerHeight || 800;
    var fr = document.getElementsByTagName('iframe');
    for (var i = 0; i < fr.length; i++) {
      var f = fr[i], r = f.getBoundingClientRect();
      var away = r.bottom < -FAR || r.top > vh + FAR;
      var close = r.bottom > -NEAR && r.top < vh + NEAR;
      var cur = f.getAttribute('src');
      if (away && cur && cur !== 'about:blank') { f.dataset.park = cur; f.src = 'about:blank'; }
      else if (close && f.dataset.park) {
        var s = f.dataset.park; delete f.dataset.park;
        if (!cur || cur === 'about:blank') f.src = s;
      }
    }
  }
  function soon() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', soon, { passive: true });
  addEventListener('resize', soon);
  setInterval(tick, 800);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', soon); else soon();
})();

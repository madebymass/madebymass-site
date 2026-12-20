/* Mass: analytics only with consent.
   Google Analytics (G-NPE03ERPXJ) loads only after a visitor clicks Accept.
   The choice is remembered in this browser and can be changed from "Cookie settings" in the footer. */
(function () {
  var GA_ID = 'G-NPE03ERPXJ';
  var KEY = 'mass-consent';
  var LIVE = /(^|\.)madebymass\.co\.uk$/.test(location.hostname);
  var loaded = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function loadGA() {
    if (loaded || !LIVE) return;
    loaded = true;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Events from the site (e.g. a sent brief) only go anywhere once analytics is accepted.
  window.massTrack = function (name, params) {
    if (loaded) window.gtag('event', name, params || {});
  };

  function clearGA() {
    // remove any analytics cookies if consent is withdrawn
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) {
        var host = location.hostname.replace(/^www\./, '');
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var bar;
  function hide() { if (bar) { bar.classList.remove('on'); setTimeout(function () { if (bar) bar.hidden = true; }, 400); } }
  function choose(v) {
    set(v); hide();
    if (v === 'granted') loadGA(); else { clearGA(); if (loaded) location.reload(); }
  }

  function css() {
    var st = document.createElement('style');
    st.textContent =
      '.cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin-left:auto;background:#000;color:#fff;border:1px solid rgba(255,255,255,.18);padding:20px 22px;display:grid;gap:14px;font:400 14px/1.45 var(--sans,"Chakra Petch",Arial,sans-serif);transform:translateY(14px);opacity:0;transition:transform .5s cubic-bezier(.16,1,.3,1),opacity .5s}' +
      '.cc.on{transform:none;opacity:1}' +
      '.cc p{margin:0;color:#cfcfcf}.cc a{color:#fff;text-decoration:underline;text-underline-offset:3px}' +
      '.cc .t{font:500 10.5px/1 var(--mono,"Geist Mono",monospace);letter-spacing:.14em;text-transform:uppercase;color:#8b8b8b;display:flex;align-items:center;gap:8px}' +
      '.cc .t i{display:block;width:7px;height:7px;background:#fff}' +
      '.cc .b{display:flex;gap:8px;flex-wrap:wrap}' +
      '.cc button{appearance:none;cursor:pointer;font:600 14px/1 var(--sans,"Chakra Petch",Arial,sans-serif);padding:12px 18px;border:1px solid #fff;background:#fff;color:#000}' +
      '.cc button.n{background:transparent;color:#fff;border-color:rgba(255,255,255,.35)}' +
      '.cc button:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
      '.cc-link{white-space:nowrap;background:none;border:0;padding:0;color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit;cursor:pointer}' +
      '@media (prefers-reduced-motion:reduce){.cc{transition:none}}';
    document.head.appendChild(st);
  }

  function policyHref() {
    var a = document.querySelector('a[href*="cookies/index.html"]');
    return a ? a.getAttribute('href') : '/cookies/';
  }

  function show() {
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'cc';
      bar.setAttribute('role', 'dialog');
      bar.setAttribute('aria-label', 'Cookie choice');
      bar.innerHTML =
        '<div class="t"><i></i>Cookies</div>' +
        '<p>Can we use analytics cookies to see how people use this site? Nothing else is tracked, and you can change your mind any time. <a href="' + policyHref() + '">Cookie policy</a></p>' +
        '<div class="b"><button type="button" class="y">Accept</button><button type="button" class="n">Decline</button></div>';
      document.body.appendChild(bar);
      bar.querySelector('.y').addEventListener('click', function () { choose('granted'); });
      bar.querySelector('.n').addEventListener('click', function () { choose('denied'); });
    }
    bar.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add('on'); }); });
  }

  function footerLink() {
    var nav = document.querySelector('.lg-n');
    if (!nav || nav.querySelector('.cc-link')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cc-link'; b.textContent = 'Cookie settings';
    b.addEventListener('click', show);
    nav.appendChild(b);
  }

  function init() {
    css(); footerLink();
    var c = get();
    if (c === 'granted') loadGA();
    else if (c !== 'denied') setTimeout(show, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* NEXT10KM site: theme toggle, scroll "distance" rail, reveal. No network, no cookies. */
(function () {
  var d = document, r = d.documentElement;
  r.classList.add('js');
  var KEY = 'n10-theme';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var t = stored();
  if (t === 'light' || t === 'dark') r.setAttribute('data-theme', t);

  function current() {
    var a = r.getAttribute('data-theme');
    if (a) return a;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var btn = d.getElementById('theme');
  if (btn) {
    var sync = function () { btn.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false'); btn.textContent = current() === 'dark' ? '☾' : '☀'; };
    sync();
    btn.addEventListener('click', function () {
      var n = current() === 'dark' ? 'light' : 'dark';
      r.setAttribute('data-theme', n);
      try { localStorage.setItem(KEY, n); } catch (e) {}
      sync();
    });
  }

  var out = d.getElementById('km'), tick = false;
  function upd() {
    tick = false;
    var h = r.scrollHeight - innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
    r.style.setProperty('--p', p.toFixed(4));
    if (out) out.textContent = (p * 10).toFixed(1) + ' km';
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd);
  upd();

  var els = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add('in'); }); }
})();

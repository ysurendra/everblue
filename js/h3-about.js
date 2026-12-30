/* H3 · About us: content reveals each time it comes into view; the navy blur wave rises once the section has scrolled past. */
(function () {
  function setup(root) {
    var el = root.querySelector('.w2-abov');
    if (!el || root.dataset.ready) return;
    root.dataset.ready = '1';
    // On scroll: the navy blur wave pours in from the top after the section has settled.
    var sc = el.parentElement;
    while (sc && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 1)) sc = sc.parentElement;
    var raf = 0;
    // The section scrolls fully into view first; only the scroll after that pours the blur in.
    function upd() {
      raf = 0;
      var vh = sc ? sc.clientHeight : window.innerHeight;
      var bottom = el.getBoundingClientRect().bottom - (sc ? sc.getBoundingClientRect().top : 0);
      var t = !sc ? 1 : Math.max(0, Math.min(1, (vh - bottom) / 300));
      el.style.setProperty('--bw', (t * t * (3 - 2 * t)).toFixed(3));
      el.style.setProperty('--bh', (1 - (1 - t) * (1 - t)).toFixed(3)); // soft seam: opens early, so the edge is never a hard line
      var nd = t > 0.45 ? '1' : '0';
      if (el.dataset.navDark !== nd) { el.dataset.navDark = nd; if (sc) sc.dispatchEvent(new Event('scroll')); }
    }
    function on() { if (!raf) raf = requestAnimationFrame(upd); }
    document.addEventListener('scroll', on, { passive: true, capture: true });
    window.addEventListener('resize', on);
    upd(); setTimeout(upd, 300);

    window.Everblu.watch(el, function () { el.classList.add('w2-go'); }, function () { el.classList.remove('w2-go'); });
  }
  function init() { document.querySelectorAll('[data-sec="h3-about"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

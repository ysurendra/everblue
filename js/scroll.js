/* Shared scroll behaviour for every page (load before the other scripts).
   1. Header: slides away while scrolling down, comes back the moment you scroll up.
   2. Everblu.watch(): tells a section when it comes into view and when it has fully left, from either
      direction, so entrance animations play again on the way back up. */
(function () {
  var E = window.Everblu = window.Everblu || {};
  var el = document.querySelector('.ev-scroll');

  E.watch = function (node, enter, leave) {
    if (typeof IntersectionObserver === 'undefined') { enter(); return; }
    var on = false, steps = [];
    for (var i = 0; i <= 20; i++) steps.push(i / 20);
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1], vh = e.rootBounds ? e.rootBounds.height : window.innerHeight;
      // "in view" = 30% of the screen (or of the section, if it is shorter than the screen)
      if (!on && e.isIntersecting && e.intersectionRect.height >= 0.3 * Math.min(vh, e.boundingClientRect.height)) { on = true; enter(); }
      else if (on && !e.isIntersecting) { on = false; if (leave) leave(); }
    }, { root: node.closest('.ev-scroll'), threshold: steps }).observe(node);
  };

  if (!el) return;
  var last = el.scrollTop, run = 0;
  E.nav = function (show) {
    var v = show ? 'show' : 'hide';
    if (el.dataset.nav !== v) el.dataset.nav = v;
  };
  el.addEventListener('scroll', function () {
    // clamp, so the rubber-band bounce at either end does not count as a change of direction
    var y = Math.max(0, Math.min(el.scrollTop, el.scrollHeight - el.clientHeight)), d = y - last;
    last = y;
    if (!d) return;
    run = d > 0 === run > 0 ? run + d : d;
    if (y < 60 && d < 0) E.nav(true);
    else if (run > 8) E.nav(false);
    else if (run < -2) E.nav(true);
  }, { passive: true });
  // keyboard users: tabbing into a hidden header brings it back
  var nv = el.querySelector('.nv');
  if (nv) nv.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) E.nav(true); });
})();

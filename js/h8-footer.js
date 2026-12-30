/* Everblu H8 · enquiry band → footer: scroll-driven --p for the pinned scene, and an eased back-to-top. */
(function () {
  function setup(el) {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    var run = el.querySelector('.run');
    var stage = el.querySelector('.stage');
    var raf = 0;
    function upd() {
      raf = 0;
      var r = run.getBoundingClientRect();
      var vh = stage.offsetHeight || 900;
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      el.style.setProperty('--p', p.toFixed(4));
    }
    function on() { if (!raf) raf = requestAnimationFrame(upd); }
    document.addEventListener('scroll', on, { passive: true, capture: true });
    // phones: where the contact list ends, so the bottle can start below it whatever the screen or text size
    var list = el.querySelector('.rcol'), enq = el.querySelector('.enq');
    function fit() {
      if (list && enq) el.style.setProperty('--lend', Math.ceil(list.getBoundingClientRect().bottom - enq.getBoundingClientRect().top) + 'px');
      on();
    }
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (typeof ResizeObserver !== 'undefined' && list) new ResizeObserver(fit).observe(list);
    upd(); fit();

    var btScroll = 0;
    // two copies: beside the hand (wide screens) and in the footer links (phones)
    el.querySelectorAll('.btt').forEach(function (btt) { btt.addEventListener('click', function (ev) {
      ev.preventDefault();
      var sc = el.parentElement;
      while (sc && !(sc.scrollHeight > sc.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      var tgt = sc || document.scrollingElement;
      if (btScroll) cancelAnimationFrame(btScroll);
      var from = tgt.scrollTop; if (from < 1) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { tgt.scrollTop = 0; return; }
      // eased scroll all the way back to the top; any wheel or touch stops it
      var dur = Math.min(2600, Math.max(900, from * 0.12)), t0 = performance.now();
      function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
      function stop() { cancelAnimationFrame(btScroll); btScroll = 0; tgt.removeEventListener('wheel', stop); tgt.removeEventListener('touchstart', stop); }
      tgt.addEventListener('wheel', stop, { passive: true }); tgt.addEventListener('touchstart', stop, { passive: true });
      function step(now) { var t = Math.min(1, (now - t0) / dur); tgt.scrollTop = from * (1 - ease(t)); if (t < 1) btScroll = requestAnimationFrame(step); else stop(); }
      btScroll = requestAnimationFrame(step);
    }); });

    if (typeof IntersectionObserver === 'undefined') { el.classList.add('in'); }
    else {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { el.classList.add('in'); io.disconnect(); }
      }, { threshold: 0.2 });
      io.observe(el);
    }
  }
  function init() { document.querySelectorAll('[data-sec="h8-footer"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

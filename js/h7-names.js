/* H7 · Coverage & reach: hover/tap a district to throw a bottle to it from Shirpur. */
(function () {
  var ROWS = [
    { n: 'Dhule', km: 43, fp: 'M 424.7 164.6 Q 403.5 60.6 382.2 214.6', lx: 382.2, ly: 214.6 },
    { n: 'Jalgaon', km: 70, fp: 'M 424.7 164.6 Q 469.0 56.0 513.3 226.0', lx: 513.3, ly: 226.0 },
    { n: 'Nandurbar', km: 90, fp: 'M 424.7 164.6 Q 364.3 -15.8 304.0 96.1', lx: 304.0, ly: 96.1 },
    { n: 'Nashik', km: 124, fp: 'M 424.7 164.6 Q 372.5 54.4 320.2 323.3', lx: 320.2, ly: 323.3 },
    { n: 'Mumbai', km: 342, fp: 'M 424.7 164.6 Q 203.5 14.6 102.3 539.2', lx: 102.3, ly: 539.2 }
  ];

  function init(root) {
    var sec = root.querySelector('section');
    var splash = root.querySelector('.splash');
    var fly = root.querySelector('.fly');
    var card = root.querySelector('.ncard');
    var fName = card.querySelector('[data-f="name"]');
    var fKm = card.querySelector('[data-f="km"]');
    var fCta = card.querySelector('[data-f="cta"]');
    var marked = root.querySelectorAll('[data-r]');
    var st = { cur: 3, flip: false, anim: undefined, go: false, zd: false };
    var at = 0;

    function render() {
      var cur = st.cur, r = ROWS[cur];
      for (var i = 0; i < marked.length; i++) {
        marked[i].classList.toggle('on', +marked[i].getAttribute('data-r') === cur);
      }
      sec.classList.toggle('go', st.go);
      sec.classList.toggle('zd', st.zd);
      var fx = st.zd ? (st.flip ? 'b' : 'a') : '';
      ['a', 'b'].forEach(function (c) {
        splash.classList.toggle(c, fx === c);
        fly.classList.toggle(c, fx === c);
      });
      splash.style.left = r.lx + 'px';
      splash.style.top = r.ly + 'px';
      fly.style.offsetPath = "path('" + r.fp + "')";
      card.classList.toggle('on', !(!st.zd || st.anim === false));
      fName.textContent = r.n;
      fKm.textContent = r.km;
      fCta.textContent = 'Enquire for ' + r.n;
    }

    function pick(i) {
      if (st.cur === i) return;
      clearTimeout(at);
      st.cur = i; st.flip = !st.flip; st.anim = false;
      render();
      at = setTimeout(function () { st.anim = true; render(); }, 30);
    }

    root.querySelectorAll('.nrow[data-r], .nd[data-r]').forEach(function (el) {
      var i = +el.getAttribute('data-r');
      var h = function () { pick(i); };
      el.addEventListener('mouseenter', h);
      el.addEventListener('click', h);
      if (el.classList.contains('nrow')) el.addEventListener('focus', h);
    });

    render();

    var rm = matchMedia('(prefers-reduced-motion: reduce)').matches, t1 = 0, t2 = 0;
    window.Everblu.watch(sec, function () {
      t1 = setTimeout(function () { st.go = true; render(); }, 120);
      t2 = setTimeout(function () { st.zd = true; render(); }, rm ? 120 : 2300);
    }, function () {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(at);
      st.go = false; st.zd = false; st.anim = undefined; render();
    });

    // The map is drawn at 850 x 640 (the bottle's flight path uses those pixels); scale it to its column.
    // Phones (container <= 700px) keep the fixed scale from the stylesheet.
    var side = root.querySelector('.nside'), box = root.querySelector('.mapbox');
    function fit() {
      if (root.clientWidth <= 700 || getComputedStyle(box).position !== 'absolute') { box.style.transform = ''; return; }
      var w = side.clientWidth, h = side.clientHeight, k = Math.min(1.25, h / 640, w / 760);
      box.style.transform = 'translate(' + Math.round(Math.max(-60 * k, Math.min(w * 0.04, (w - 850 * k) / 2))) + 'px,' + Math.round((h - 640 * k) / 2 * (w < 560 ? 0.3 : 1)) + 'px) scale(' + k.toFixed(4) + ')';
    }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fit).observe(side); else window.addEventListener('resize', fit);
    fit();
  }

  function boot() { document.querySelectorAll('[data-sec="h7-names"]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

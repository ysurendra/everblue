/* H4 · Our range: arrow / keyboard controls step through the three sizes. */
(function () {
  // One blue per size: lighter for the small bottle, deeper as the bottle grows.
  var SZ = [
    { bg: '#2F61E2', h: 280 },
    { bg: '#1C47B8', h: 400 },
    { bg: '#102C80', h: 540 }
  ];
  var N = SZ.length;

  function setup(el) {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    var cur = 0, busy = false;
    function later(fn, ms) { setTimeout(fn, ms); }
    // --bh: height in px; --bn: the same number unitless, for screens where the frame scales with the height
    function size(i) { el.style.setProperty('--bh', SZ[i].h + 'px'); el.style.setProperty('--bn', SZ[i].h); }
    function names(i) {
      el.querySelectorAll('[data-n]').forEach(function (n, k) {
        var d = k - i;
        n.style.opacity = d === 0 ? '1' : '0';
        n.style.transform = 'translateY(' + (d === 0 ? 0 : (d > 0 ? 100 : -100)) + '%)';
      });
      var c = el.querySelector('[data-cnt]'); if (c) c.textContent = String(i + 1);
    }
    // Puts the section in its resting state for the current size (no motion).
    function settle() {
      var i = cur;
      el.style.background = SZ[i].bg; size(i);
      // Tell the section above (About us) which blue we are, so its bottom shade matches.
      document.documentElement.style.setProperty('--everblu-range-bg', SZ[i].bg);
      el.querySelectorAll('[data-sl] .s').forEach(function (s) { s.className = 's' + (+s.dataset.i === i ? ' on' : ''); });
      names(i);
    }
    // The frame's place depends on the screen, so the wipe starts from its centre.
    function placeWipe() {
      var w = el.querySelector('.rg-wipe'), f = el.querySelector('.rg-frame');
      if (!w || !f) return;
      var r = f.getBoundingClientRect(), s = el.getBoundingClientRect();
      w.style.top = Math.round(r.top - s.top + r.height / 2) + 'px';
    }
    function go(dir) {
      if (busy) return; busy = true;
      var nx = (cur + dir + N) % N, d = dir > 0 ? 'n' : 'p';
      // 1. colour wipe from the bottle
      placeWipe();
      el.style.setProperty('--next', SZ[nx].bg);
      document.documentElement.style.setProperty('--everblu-range-bg', SZ[nx].bg);
      el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
      later(function () { el.style.background = SZ[nx].bg; el.classList.remove('go'); }, 860);
      // 2. bottle turns twice; the size changes at the quarter turn (the size lives on the section)
      var spin = el.querySelector('.rg-spin');
      spin.classList.remove('spin-n', 'spin-p'); void spin.offsetWidth; spin.classList.add('spin-' + d);
      later(function () { size(nx); }, 250);
      later(function () { spin.classList.remove('spin-' + d); }, 1020);
      // 3. text slides out, then the next size slides in, block by block
      el.querySelectorAll('[data-sl]').forEach(function (sl) {
        var o = sl.querySelector('.s.on'), n = sl.querySelector('.s[data-i="' + nx + '"]');
        if (o) o.classList.add('out-' + d);
        n.classList.add('on', 'in-' + d);
        later(function () { if (o) o.classList.remove('on', 'out-' + d); n.classList.remove('in-' + d); }, 700);
      });
      names(nx);
      cur = nx;
      later(function () { busy = false; }, 900);
    }
    settle();
    var pv = el.querySelector('.rg-arw.pv'), nxb = el.querySelector('.rg-arw.nx');
    if (pv) pv.addEventListener('click', function () { go(-1); });
    if (nxb) nxb.addEventListener('click', function () { go(1); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    });
  }
  function init() { document.querySelectorAll('[data-sec="h4-range"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

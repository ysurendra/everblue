/* Everblu page shell: nav tone under the bar, menu panel, skip-story button, floating WhatsApp visibility. */
(function () {
  function init() {
    var el = document.querySelector('.ev-scroll');
    if (!el || el.dataset.shell) return;
    el.dataset.shell = '1';
    var hasHero = !!el.querySelector('.h1hero');
    el.dataset.tone = 'lt'; el.dataset.top = '1'; el.dataset.hero = hasHero ? '1' : '0';
    var raf = 0;

    // Read the colour under the nav bar and pick light or dark styling for contrast.
    function lum(c) {
      var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
      var v = m[1].split(',').map(parseFloat); if (v.length > 3 && v[3] < 0.35) return null;
      return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255;
    }
    var sceneLum = null; // brightness under the header reported by the hero scene iframe
    var imgCache = new Map();
    function imgLum(img, x, y) {
      try {
        var c = imgCache.get(img);
        if (!c) { var cv = document.createElement('canvas'); cv.width = 48; cv.height = 48; var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, 48, 48); c = cx.getImageData(0, 0, 48, 48).data; imgCache.set(img, c); }
        var r = img.getBoundingClientRect();
        var px = Math.max(0, Math.min(47, Math.floor((x - r.left) / r.width * 48))), py = Math.max(0, Math.min(47, Math.floor((y - r.top) / r.height * 48)));
        var i = (py * 48 + px) * 4; if (c[i + 3] < 128) return null;
        return (0.2126 * c[i] + 0.7152 * c[i + 1] + 0.0722 * c[i + 2]) / 255;
      } catch (e) { return null; }
    }
    function lumAt(x, y) {
      var stack = document.elementsFromPoint(x, y);
      for (var k = 0; k < stack.length; k++) {
        var n = stack[k];
        if (!el.contains(n) || n === el || n.closest('.nv') || n.closest('.mp')) continue;
        var nd = n.closest('[data-nav-dark]');
        if (nd && nd.dataset.navDark === '1') { var rr = nd.getBoundingClientRect(); if (nd.dataset.navDarkEdge === 'bottom' ? rr.bottom - y < 260 : y - rr.top < 200) return 0.15; }
        if (n.classList && n.classList.contains('h1scene')) {
          if (!sceneLum) continue;
          var sr = n.getBoundingClientRect(), fx = (x - sr.left) / sr.width;
          return sceneLum[fx < 0.33 ? 0 : fx < 0.67 ? 1 : 2];
        }
        if (n.tagName === 'IMG') { if (n.complete) { var il = imgLum(n, x, y); if (il != null) return il; } continue; }
        var cs = getComputedStyle(n);
        if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.3) continue;
        if (cs.backgroundImage && cs.backgroundImage !== 'none') {
          var cm = cs.backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-fA-F]{6}/);
          if (cm) { var bl = cm[0][0] === '#' ? lum('rgb(' + [1, 3, 5].map(function (i) { return parseInt(cm[0].substr(i, 2), 16); }).join(',') + ')') : lum(cm[0]); if (bl != null) return bl; }
        }
        var l = lum(cs.backgroundColor); if (l != null) return l;
      }
      return null;
    }
    function upd() {
      raf = 0;
      var hdr = el.querySelector('.nv'); if (!hdr) return;
      var open = el.dataset.open === '1';
      var tone = 'dk';
      if (!open) {
        var r = el.getBoundingClientRect(), sum = 0, n = 0, yy = r.top + (hdr.offsetHeight > 100 ? 44 : 40);
        [0.1, 0.5, 0.9].forEach(function (fx) { var l = lumAt(r.left + r.width * fx, yy); if (l != null) { sum += l; n++; } });
        tone = (n ? sum / n : 1) > 0.55 ? 'lt' : 'dk';
      }
      var top = el.scrollTop < 60 ? '1' : '0';
      if (el.dataset.tone !== tone) el.dataset.tone = tone;
      if (el.dataset.top !== top) el.dataset.top = top;
      var hero = hasHero && el.scrollTop < el.clientHeight * 0.78 ? '1' : '0'; if (el.dataset.hero !== hero) el.dataset.hero = hero;
      var end = el.scrollTop > el.scrollHeight - el.clientHeight - 1500 ? '1' : '0'; if (el.dataset.end !== end) el.dataset.end = end;
    }
    function on() { if (!raf) raf = requestAnimationFrame(upd); }
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);

    function toggle() {
      var open = el.dataset.open !== '1';
      el.dataset.open = open ? '1' : '0';
      var b = el.querySelector('.nv-menu'); if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
      var m = el.querySelector('.mp'); if (m) m.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) { var first = el.querySelector('.mp-l a'); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 350); }
      upd();
    }
    // While the menu is open, the page underneath must not scroll.
    function block(e) { if (el.dataset.open === '1' && !(e.target.closest && e.target.closest('.mp-pan'))) e.preventDefault(); }
    el.addEventListener('wheel', block, { passive: false });
    el.addEventListener('touchmove', block, { passive: false });
    document.addEventListener('keydown', function (e) {
      if (el.dataset.open !== '1') return;
      if (e.key === 'Escape') { toggle(); var b = el.querySelector('.nv-menu'); if (b) b.focus(); return; }
      if ([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].indexOf(e.key) > -1 && !(e.target.closest && e.target.closest('input,textarea,select'))) e.preventDefault();
    });
    el.querySelectorAll('.nv-menu,.mp-scrim').forEach(function (b) { b.addEventListener('click', toggle); });

    var skip = el.querySelector('.skip');
    if (skip) skip.addEventListener('click', function () {
      var h = el.querySelector('.h1hero'); if (!h) return;
      el.scrollTo({ top: h.offsetTop + h.offsetHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });

    // Hero scene (iframe): it scrolls itself to grow the sapling; once it reaches its end
    // (or is back at its start), pass further wheel/touch scrolling on to the page.
    // The scene posts {sapling:'scroll', dy} messages (assets/sapling/index.html); works on file:// too.
    var scene = el.querySelector('.h1scene');
    if (scene) window.addEventListener('message', function (e) {
      if (e.source !== scene.contentWindow || !e.data) return;
      if (e.data.sapling === 'lum' && Array.isArray(e.data.l) && e.data.l.length === 3) { sceneLum = e.data.l.map(Number); on(); return; }
      if (e.data.sapling === 'dir') { if (el.scrollTop < 2) window.Everblu.nav(e.data.d < 0); return; }
      if (e.data.sapling === 'dead') { scene.style.display = 'none'; sceneLum = null; on(); return; } // no WebGL: the poster stays
      if (e.data.sapling !== 'scroll') return;
      var dy = +e.data.dy; if (dy) el.scrollBy({ top: dy, behavior: 'auto' });
    });
    // The scene may only take the wheel while the hero fills the screen. Without this, scrolling back up put the
    // half-visible hero under the pointer, the scene swallowed the scroll and the page stuck part-way.
    var away = null;
    function sceneGate() {
      // 0: hero fills the screen, 1: partly on screen, 2: gone (the scene stops drawing)
      var a = el.scrollTop <= 1 ? 0 : el.scrollTop < el.clientHeight - 1 ? 1 : 2; if (a === away) return;
      away = a; scene.style.pointerEvents = a ? 'none' : '';
      if (scene.contentWindow) scene.contentWindow.postMessage({ everblu: 'away', on: a > 0, off: a === 2 }, '*');
    }
    if (scene) {
      el.addEventListener('scroll', sceneGate, { passive: true });
      scene.addEventListener('load', function () { away = null; sceneGate(); });
      sceneGate();
    }

    // In-page anchors (#bulk, #distributor, #top) scroll the page scroller.
    function goHash(hash, smooth) {
      if (!hash || hash.length < 2) return;
      var t = document.getElementById(decodeURIComponent(hash.slice(1))); if (!t || !el.contains(t)) return;
      var y = t.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 90;
      el.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
    }
    if (location.hash) setTimeout(function () { goHash(location.hash, false); }, 60);

    upd(); setTimeout(upd, 300);
    window.Everblu = window.Everblu || {};
    window.Everblu.scroller = el;
    window.Everblu.goHash = goHash;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* H5 · Quality & trust: hover, focus or tap a row to look closer at that part of the label. */
(function () {
  var DATA = [
    { where: 'Printed on the label', gy: 92 },
    { where: 'Printed on the label', gy: 104 },
    { where: 'Coded near the cap', gy: 22 }
  ];
  function setup(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    var cur = -1;
    var rows = root.querySelectorAll('.h5-row');
    var zoom = root.querySelector('.h5z'), where = root.querySelector('[data-where]');
    var img = zoom && zoom.querySelector('img');
    window.Everblu.watch(root, function () { root.classList.add('h5on'); }, function () { root.classList.remove('h5on'); });
    function render() {
      rows.forEach(function (r, i) {
        var on = cur === i, t = r.querySelector('.h5-tile');
        r.setAttribute('aria-pressed', on ? 'true' : 'false');
        r.style.background = on ? '#F4F7FD' : '#FFFFFF';
        if (t) { t.style.background = on ? '#1C47B8' : '#EEF3FC'; t.style.color = on ? '#FFFFFF' : '#1C47B8'; }
      });
      var zs = cur < 0 ? 1 : cur === 2 ? 2.1 : 1.75;
      var zo = cur < 0 ? (img ? img.offsetHeight / 2 : 218) : Math.round(DATA[cur].gy * (img ? img.offsetHeight : 437) / 175);
      if (zoom) { zoom.style.transform = 'scale(' + zs + ')'; zoom.style.transformOrigin = '50% ' + zo + 'px'; }
      if (where) where.textContent = cur < 0 ? 'Hover a point to look closer' : DATA[cur].where;
    }
    rows.forEach(function (r, i) {
      function pick() { if (cur !== i) { cur = i; render(); } }
      function clear() { if (cur === i) { cur = -1; render(); } }
      r.addEventListener('mouseenter', pick);
      r.addEventListener('focus', pick);
      r.addEventListener('click', pick);
      r.addEventListener('mouseleave', clear);
      r.addEventListener('blur', clear);
    });
  }
  function init() { document.querySelectorAll('[data-sec="h5-label"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* H6 · For distributors: the section writes itself in each time it scrolls into view. */
(function () {
  function setup(root) {
    var el = root.querySelector('.h6-sec');
    if (!el || root.dataset.ready) return;
    root.dataset.ready = '1';
    window.Everblu.watch(el, function () { el.classList.add('h6on'); }, function () { el.classList.remove('h6on'); });
  }
  function init() { document.querySelectorAll('[data-sec="h6-letter"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

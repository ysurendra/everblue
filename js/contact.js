/* Everblu Contact Us: enquiry type switch (#bulk / #distributor), ?product= preselect, validation, submit. */
(function () {
  var EMAIL_TO = 'sales@everblu.in';
  // FORM SERVICE: form handling for this static site is still an open question. When a form service is chosen
  // (Formspree, Netlify Forms, a serverless function, ...), put its POST URL here. With an endpoint set, the
  // enquiry is sent there as FormData; if it is empty (or the request fails) the visitor's email app is opened
  // with a mailto: to sales@everblu.in carrying every filled field.
  var FORM_ENDPOINT = '';

  var LABELS = {
    bulk: { title: 'Bulk purchase enquiry', fields: [['business', 'Business name'], ['name', 'Contact name'], ['phone', 'Phone'], ['email', 'Email'], ['city', 'City / location'], ['product', 'Product interest'], ['volume', 'Approximate volume'], ['message', 'Message']] },
    distributor: { title: 'Distributor enquiry', fields: [['company', 'Company'], ['name', 'Contact name'], ['phone', 'Phone'], ['email', 'Email'], ['region', 'Region of interest'], ['setup', 'Current distribution set-up'], ['message', 'Message']] }
  };

  // ?product=200ml | 200-ml | 500 ml | 1l | 1-litre | 1000ml  ->  chip value
  function productFromQuery() {
    var m = location.search.match(/[?&]product=([^&#]*)/); if (!m) return null;
    var v = decodeURIComponent(m[1].replace(/\+/g, ' ')).toLowerCase().replace(/[\s_\-.]/g, '');
    if (/^200(ml)?$/.test(v)) return '200 ml';
    if (/^500(ml)?$/.test(v)) return '500 ml';
    if (/^(1|1l|1ltr|1litre|1liter|1000|1000ml)$/.test(v)) return '1 L';
    return null;
  }

  function setup(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    var tabs = [].slice.call(root.querySelectorAll('.ct-tab'));
    var done = root.querySelector('.ct-done');
    var current = 'bulk';

    function panel(type) { return root.querySelector('#ct-panel-' + type); }
    function select(type, focusTab) {
      if (!panel(type)) return;
      current = type;
      done.hidden = true;
      tabs.forEach(function (t) {
        var on = t.dataset.type === type;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panel(t.dataset.type).hidden = !on;
        if (on && focusTab) t.focus();
      });
    }
    function hashType() {
      var h = (location.hash || '').slice(1).toLowerCase();
      return h === 'bulk' || h === 'distributor' ? h : null;
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        select(t.dataset.type);
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#' + t.dataset.type);
      });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        else if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (k === 'Home') n = tabs[0];
        else if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); n.click(); n.focus(); }
      });
    });

    // Deep links: the shell scrolls to #bulk / #distributor on load; we pick the matching form first.
    var prod = productFromQuery();
    select(hashType() || 'bulk');
    if (prod) {
      var box = root.querySelector('[data-form="bulk"] input[name="product"][value="' + prod + '"]');
      if (box) box.checked = true;
    }
    window.addEventListener('hashchange', function () {
      var t = hashType(); if (!t) return;
      select(t);
      var go = window.Everblu && window.Everblu.goHash;
      if (go) go(location.hash, !matchMedia('(prefers-reduced-motion: reduce)').matches);
    });

    // Validation
    function errFor(inp) { return root.querySelector('#' + inp.id + '-err'); }
    function setErr(inp, msg) {
      var e = errFor(inp); if (!e) return;
      e.textContent = msg || '';
      if (msg) {
        inp.setAttribute('aria-invalid', 'true');
        var d = (inp.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
        if (d.indexOf(e.id) < 0) { d.push(e.id); inp.setAttribute('aria-describedby', d.join(' ')); }
      } else inp.removeAttribute('aria-invalid');
    }
    function check(inp) {
      var v = inp.value.trim(), lab = (root.querySelector('label[for="' + inp.id + '"]') || {}).textContent || 'This field';
      lab = lab.replace('*', '').trim();
      if (inp.required && !v) return 'Please enter your ' + lab.toLowerCase() + '.';
      if (v && inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address, like name@company.com.';
      if (v && inp.type === 'tel' && (v.replace(/\D/g, '').length < 10 || /[^\d\s+()\-]/.test(v))) return 'Please enter a valid phone number with at least 10 digits.';
      return '';
    }

    function collect(form) {
      var type = form.dataset.form, rows = [], name = '';
      LABELS[type].fields.forEach(function (f) {
        var v;
        if (f[0] === 'product') v = [].slice.call(form.querySelectorAll('input[name="product"]:checked')).map(function (c) { return c.value; }).join(', ');
        else { var el = form.elements[f[0]]; v = el ? el.value.trim() : ''; }
        if (f[0] === 'name') name = v;
        if (v) rows.push([f[1], v]);
      });
      return { type: type, rows: rows, name: name };
    }
    function mailto(d) {
      var org = (d.rows[0] || [])[1] || '';
      var subject = LABELS[d.type].title + (org ? ' from ' + org : '');
      var body = d.rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n\nSent from the Everblu website contact page.';
      return 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
    function showDone(d, viaMail, href) {
      panel(d.type).hidden = true;
      root.querySelector('.ct-done-name').textContent = d.name ? ', ' + d.name.split(/\s+/)[0] : '';
      done.querySelectorAll('[data-done="mail"]').forEach(function (n) { n.hidden = !viaMail; });
      done.querySelector('[data-done="sent"]').hidden = viaMail;
      if (href) done.querySelector('.ct-remail').setAttribute('href', href);
      done.hidden = false;
      done.focus({ preventScroll: true });
      var sc = window.Everblu && window.Everblu.scroller;
      var card = root.querySelector('.ct-card');
      if (sc && card) {
        var y = card.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 120;
        if (y < sc.scrollTop) sc.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }

    root.querySelectorAll('.ct-form').forEach(function (form) {
      var inputs = [].slice.call(form.querySelectorAll('input[id], textarea[id]'));
      var formErr = form.querySelector('.ct-formerr');
      inputs.forEach(function (inp) {
        inp.addEventListener('blur', function () { if (inp.value.trim() || inp.getAttribute('aria-invalid')) setErr(inp, check(inp)); });
        inp.addEventListener('input', function () { if (inp.getAttribute('aria-invalid')) setErr(inp, check(inp)); });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var first = null, bad = 0;
        inputs.forEach(function (inp) { var m = check(inp); setErr(inp, m); if (m) { bad++; if (!first) first = inp; } });
        if (first) {
          formErr.textContent = bad === 1 ? 'Please fix the highlighted field.' : 'Please fix the ' + bad + ' highlighted fields.';
          first.focus();
          return;
        }
        formErr.textContent = '';
        var d = collect(form), href = mailto(d);
        if (FORM_ENDPOINT) {
          var fd = new FormData(form); fd.append('enquiry_type', d.type);
          fetch(FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
            .then(function (r) { if (!r.ok) throw new Error(r.status); showDone(d, false); form.reset(); })
            .catch(function () { showDone(d, true, href); window.location.href = href; });
        } else {
          showDone(d, true, href);
          window.location.href = href;
        }
      });
    });

    root.querySelector('.ct-again').addEventListener('click', function () {
      root.querySelectorAll('.ct-form').forEach(function (f) { f.reset(); });
      select(current);
      var t = root.querySelector('.ct-tab[aria-selected="true"]'); if (t) t.focus();
    });
  }

  function init() { document.querySelectorAll('[data-sec="contact"]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

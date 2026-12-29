/* About Us page: scroll scenes, milestones, plant walk, menu, videos, back to top.
   The page root .of is the scroller (from project/About-Var-Offsite.dc.html). */
(function () {
  'use strict';
  function init(el) {
      el.dataset.tone = 'dk'; el.dataset.top = '1';
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const secs = [...el.querySelectorAll('[data-sec]')];
      const a2trk = el.querySelector('[data-trk]'), a2fr = [...el.querySelectorAll('[data-fr]')], a2tx = [...el.querySelectorAll('[data-tx]')], a2go = [...el.querySelectorAll('[data-go]')], a2bar = [...el.querySelectorAll('[data-bar]')];
      let a2i = 0;
      const a3trk = el.querySelector('[data-a3trk]'), a3strip = el.querySelector('[data-a3strip]'), a3rm = [...el.querySelectorAll('[data-rm]')], a3im = [...el.querySelectorAll('[data-im]')];
      let a3max = 0;
      const a5 = el.querySelector('[data-a5]'), a5rg = [...el.querySelectorAll('[data-rg]')], a5dt = [...el.querySelectorAll('[data-dt]')], a5row = [...el.querySelectorAll('[data-row]')], a5ch = el.querySelector('[data-a5ch]');
      // hovering a district in the list or on the rings highlights it in both
      const a5hl = (i) => { a5dt.forEach((d, n) => d.classList.toggle('hl', n === i)); a5row.forEach((r, n) => r.classList.toggle('hl', n === i)); };
      [a5dt, a5row].forEach(list => list.forEach((x, i) => { x.addEventListener('mouseenter', () => a5hl(i)); x.addEventListener('mouseleave', () => a5hl(-1)); }));
      const g3 = el.querySelector('[data-g3]');
      const btt = el.querySelector('.g3-btt');
      if (btt) btt.addEventListener('click', (ev) => {
        ev.preventDefault();
        if (this.btScroll) cancelAnimationFrame(this.btScroll);
        const from = el.scrollTop; if (from < 1) return;
        if (reduce) { el.scrollTop = 0; return; }
        // eased scroll all the way back to the hero; any wheel or touch stops it
        const dur = Math.min(2600, Math.max(900, from * 0.12)), t0 = performance.now();
        const io = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
        const stop = () => { cancelAnimationFrame(this.btScroll); this.btScroll = 0; el.removeEventListener('wheel', stop); el.removeEventListener('touchstart', stop); };
        el.addEventListener('wheel', stop, { passive: true }); el.addEventListener('touchstart', stop, { passive: true });
        const step = (now) => { const x = Math.min(1, (now - t0) / dur); el.scrollTop = from * (1 - io(x)); if (x < 1) this.btScroll = requestAnimationFrame(step); else stop(); };
        this.btScroll = requestAnimationFrame(step);
      });
      const rv = [...el.querySelectorAll('.rv')]; if (reduce) rv.forEach(n => n.classList.add('in'));
      const a6lt = el.querySelector('[data-a6lt]');
      // hover a name to light its district
      { const rcl = [...el.querySelectorAll('[data-rcl]')], rcd = [...el.querySelectorAll('[data-rcd]')];
        rcl.forEach((li, i) => { if (!rcd[i]) return;
          li.addEventListener('mouseenter', () => { li.classList.add('hv'); rcd[i].classList.add('hv'); });
          li.addEventListener('mouseleave', () => { li.classList.remove('hv'); rcd[i].classList.remove('hv'); }); }); }
      // ---------- A5: rings open, districts appear by distance; the roles line follows the scroll ----------
      {
      const cl = (v) => Math.max(0, Math.min(1, v)); const T = [];
      const rcv = el.querySelector('[data-rcv]'), rcr = [...el.querySelectorAll('[data-rcr]')], rct = [...el.querySelectorAll('.rc-rt')];
      const rcp = [...el.querySelectorAll('[data-rcp]')], rcd = [...el.querySelectorAll('[data-rcd]')], rcl = [...el.querySelectorAll('[data-rcl]')]; let rcDone = false;
      const tch = el.querySelector('[data-tch]');
      let tvRaf = 0;
      const tvUpd = () => {
        tvRaf = 0;
        const b = el.getBoundingClientRect(), vh = el.clientHeight;
        // V1's rule: the line grows as the row rises through the screen
        if (tch) { const bc = tch.getBoundingClientRect(), mob = el.clientWidth <= 760; const c = reduce ? 1 : mob ? cl((b.top + vh * 0.68 - (bc.top + 44)) / Math.max(1, bc.height - 100)) : cl((b.bottom - tch.parentNode.getBoundingClientRect().top) / Math.max(1, tch.parentNode.offsetHeight)); el.style.setProperty('--a5c', c.toFixed(3)); }
        if (rcv && !rcDone && reduce) {
          rcDone = true;
          rcr.forEach((r, i) => T.push(setTimeout(() => { r.classList.add('on'); rct[i].classList.add('on'); }, reduce ? 0 : i * 280)));
          rcp.forEach((p, i) => T.push(setTimeout(() => { p.classList.add('on'); rcd[i].classList.add('on'); rcl[i].classList.add('on'); }, reduce ? 0 : 900 + i * 320)));
        }
      };
      el.addEventListener('scroll', () => { if (!tvRaf) tvRaf = requestAnimationFrame(tvUpd); }, { passive: true }); tvUpd();
      if (rcv && !reduce) window.Everblu.watch(rcv, () => {
        rcr.forEach((r, i) => T.push(setTimeout(() => { r.classList.add('on'); rct[i].classList.add('on'); }, i * 280)));
        rcp.forEach((p, i) => T.push(setTimeout(() => { p.classList.add('on'); rcd[i].classList.add('on'); rcl[i].classList.add('on'); }, 900 + i * 320)));
      }, () => { T.splice(0).forEach(clearTimeout); [rcr, rct, rcp, rcd, rcl].forEach(l => l.forEach(n => n.classList.remove('on'))); });
      }
      // ---------- A4: when the grid reaches the screen, its cells tick off left to right (again each time it comes back into view) ----------
      {
        const qgc = [...el.querySelectorAll('.qg [data-c]')], qgr = el.querySelector('.qg-gr'), qgt = [];
        if (qgr && reduce) qgc.forEach(c => c.classList.add('qg-on', 'qg-ok'));
        else if (qgr) window.Everblu.watch(qgr, () => qgc.forEach((c, i) => {
          qgt.push(setTimeout(() => c.classList.add('qg-on'), 300 + i * 650));
          qgt.push(setTimeout(() => c.classList.add('qg-ok'), 650 + i * 650));
        }), () => { qgt.splice(0).forEach(clearTimeout); qgc.forEach(c => c.classList.remove('qg-on', 'qg-ok')); });
      }
      const a4ck = [...el.querySelectorAll('[data-ck]')], a4r = [...el.querySelectorAll('[data-ckr]')];
      // the track is exactly as tall as the strip is wide, so one pixel of scroll moves the strip one pixel sideways
      const a3size = () => { if (!a3trk || reduce) return; a3max = Math.max(0, a3strip.scrollWidth - el.clientWidth); a3trk.style.height = (el.clientHeight + a3max) + 'px'; };
      a3size();
      // photos, fonts and the video change the strip's width after load
      if (a3strip && typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { a3size(); if (raf0) raf0(); }).observe(a3strip);
      let raf0 = null;
      // A2 moves one chapter per scroll gesture, however hard the wheel or swipe
      const a2geo = () => { const top = a2trk.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop, rng = a2trk.offsetHeight - el.clientHeight; return { top, rng, end: top + rng }; };
      const a2pos = (i) => { const g = a2geo(); return i <= 0 ? g.top : i >= 5 ? g.end : g.top + g.rng * (i + 0.5) / 6; };
      let a2prev = 0, a2tw = 0, a2busy = false, a2last = 0, a2lockT = 0, a2d = 0;
      const a2glide = (to) => {
        cancelAnimationFrame(a2tw); a2busy = true; a2lockT = performance.now();
        if (reduce) { el.scrollTop = to; a2busy = false; return; }
        const from = el.scrollTop, d = to - from, t0 = performance.now(), dur = 760;
        const io = (x) => 1 - Math.pow(1 - x, 4); // quick to respond, long soft landing
        const f = (now) => { const x = Math.min(1, (now - t0) / dur); el.scrollTop = from + d * io(x); if (x < 1) a2tw = requestAnimationFrame(f); else a2busy = false; };
        a2tw = requestAnimationFrame(f);
      };
      // a new step is allowed once the glide is done and the wheel has paused (trackpad momentum counts as the same gesture)
      const a2ready = (now, d = 0) => !a2busy && (now - a2last > 220 || now - a2lockT > 2400 || (now - a2lockT > 600 && d > 24 && d > a2d * 2.2));
      const a2step = (dir, e, d = 0, dist = 0) => {
        if (!a2trk || el.dataset.open === '1') return false;
        const g = a2geo(), st = el.scrollTop, pad = 2;
        const inside = st >= g.top - pad && st <= g.end + pad;
        // native scrolling runs freely up to the pinned stage; the scroll that would cross into it stops exactly on its edge
        const entering = dir > 0 ? st < g.top - pad && st + dist >= g.top - pad : st > g.end + pad && st - dist <= g.end + pad;
        if (!inside && !entering) return false;
        const now = performance.now();
        if (inside && a2ready(now, d) && ((dir > 0 && a2i === 5 && st >= g.end - pad) || (dir < 0 && a2i === 0 && st <= g.top + pad))) return false; // let it leave the section
        if (entering) { if (e) e.preventDefault(); el.scrollTop = dir > 0 ? g.top : g.end; a2last = a2lockT = now; a2d = d; return true; }
        if (e) e.preventDefault();
        const ok = a2ready(now, d); a2last = now; a2d = d;
        if (!ok) return true;
        { const n = Math.max(0, Math.min(5, a2i + dir)); a2glide(n === a2i ? (dir > 0 ? g.end : g.top) : a2pos(n)); }
        return true;
      };
      el.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) < 2 || e.ctrlKey) return; const px = Math.abs(e.deltaY) * (e.deltaMode ? 40 : 1); a2step(e.deltaY > 0 ? 1 : -1, e, px, px); }, { passive: false });
      let ty = null, tl = 0, tdone = false;
      el.addEventListener('touchstart', (e) => { ty = tl = e.touches[0].clientY; tdone = false; }, { passive: true });
      el.addEventListener('touchmove', (e) => {
        if (ty === null) return; const y = e.touches[0].clientY, dy = ty - y, inc = Math.abs(tl - y); tl = y;
        if (tdone) { e.preventDefault(); return; }
        if (Math.abs(dy) < 12) return;
        a2last = 0; if (a2step(dy > 0 ? 1 : -1, e, 0, inc)) tdone = true;
      }, { passive: false });
      el.addEventListener('touchend', () => { ty = null; tdone = false; }, { passive: true });
      el.addEventListener('keydown', (e) => {
        const k = e.key, dir = ['ArrowDown', 'PageDown', ' '].includes(k) ? 1 : ['ArrowUp', 'PageUp'].includes(k) ? -1 : 0;
        if (dir && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) { a2last = 0; a2step(dir, e); }
      });
      // click a chapter to jump to it
      if (a2trk) a2go.forEach(b => b.addEventListener('click', () => a2glide(a2pos(+b.dataset.go))));
      // A1: split the paragraph into words so they darken as it is read
      const para = el.querySelector('[data-words]');
      if (para && !para.dataset.split) { para.dataset.split = '1'; para.innerHTML = para.textContent.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : '<span class="wd">' + w + '</span>').join(''); }
      const wds = [...el.querySelectorAll('.wd')];
      const cl = (v) => Math.max(0, Math.min(1, v));
      const seg = (v, a, b) => cl((v - a) / (b - a));
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      let raf = 0;
      const upd = () => {
        raf = 0;
        const st = el.scrollTop, vh = el.clientHeight, box = el.getBoundingClientRect();
        // words light up as they pass 70% down the screen
        wds.forEach(w => w.classList.toggle('on', reduce || w.getBoundingClientRect().top < box.top + vh * 0.7));
        // A2: one chapter per step of the pinned track
        if (a2trk) {
          const top = a2trk.getBoundingClientRect().top - box.top + st;
          const end = top + a2trk.offsetHeight - vh;
          if (!a2busy && !this.btScroll && Math.abs(st - a2prev) < vh * 1.2 && ((a2prev < top - 2 && st > top + 2) || (a2prev > end + 2 && st < end - 2))) { const to = a2prev < top ? top : end; a2prev = to; a2last = a2lockT = performance.now(); el.scrollTop = to; return; }
          a2prev = st;
          const raw = cl((st - top) / (a2trk.offsetHeight - vh));
          el.style.setProperty('--a2p', raw.toFixed(4));
          const i = Math.min(5, Math.floor(raw * 6 + 0.0001));
          if (i !== a2i) {
            a2i = i; el.style.setProperty('--a2i', i);
            a2fr.forEach((f, n) => { f.classList.toggle('on', n === i); f.classList.toggle('past', n < i); });
            a2tx.forEach((x, n) => x.classList.toggle('on', n === i));
            a2go.forEach(b => b.classList.toggle('on', +b.dataset.go === i));
            a2bar.forEach((b, n) => b.classList.toggle('on', n <= i));
          }
        }
        // A3: vertical scroll becomes a walk along the plant floor
        if (a3trk && !reduce) {
          const top3 = a3trk.getBoundingClientRect().top - box.top + st;
          const x = Math.max(0, Math.min(a3max, st - top3));
          el.style.setProperty('--a3x', x.toFixed(1));
          el.style.setProperty('--a3p', (a3max ? x / a3max : 0).toFixed(4));
          const vw = el.clientWidth;
          a3rm.forEach(r => { const b = r.getBoundingClientRect(); r.classList.toggle('on', b.left < box.left + vw * 0.72 && b.right > box.left + vw * 0.2); });
          // photographs drift a little slower than their frames, for depth
          a3im.forEach(m => { const b = m.parentNode.getBoundingClientRect(), c = (b.left + b.width / 2 - box.left - vw / 2) / vw; m.style.transform = 'translate3d(' + (c * -6).toFixed(2) + '%,0,0)'; });
        }
        // A5: rings draw outward and districts appear nearest-first as the diagram scrolls in; reversible
        if (a5) {
          const svgEl = a5.querySelector('.rd'), b5 = svgEl.getBoundingClientRect();
          const p5 = reduce ? 1 : cl((box.top + vh * 0.92 - b5.top) / (b5.height * 0.9));
          a5rg.forEach((g, n) => g.classList.toggle('on', p5 > 0.05 + n * 0.12));
          a5dt.forEach((d, n) => d.classList.toggle('on', p5 > 0.3 + n * 0.1));
          const pd = p5 > 0.85 ? '9' : '0'; if (a5.dataset.p !== pd) a5.dataset.p = pd;
          const bc = a5ch.getBoundingClientRect();
          el.style.setProperty('--a5c', (reduce ? 1 : cl((box.top + vh * 0.85 - bc.top) / (vh * 0.45))).toFixed(3));
        }
        // footer: hand and bottle rise, then the footer text settles in
        if (g3 && !reduce) {
          // on phones the hand sits at the end, after the links: time its rise from the stage, not the top of the footer
          const g3t = el.clientWidth <= 760 ? (g3.querySelector('.g3-stage') || g3) : g3;
          const q = cl((box.top + vh - g3t.getBoundingClientRect().top) / vh);
          g3.style.setProperty('--g3h', ease(seg(q, 0.15, 0.75)).toFixed(3));
          g3.style.setProperty('--g3k', seg(q, 0.55, 0.95).toFixed(3));
        }
        // reveal from either direction; reset once fully off screen so it plays again on the way back
        if (!reduce) rv.forEach(n => { const r = n.getBoundingClientRect(); if (r.top < box.bottom - 60 && r.bottom > box.top + 60) n.classList.add('in'); else if (r.top > box.bottom + 40 || r.bottom < box.top - 40) n.classList.remove('in'); });
        // A6: the closing letter darkens as it is reached, echoing the A1 opening
        if (a6lt) a6lt.classList.toggle('on', reduce || a6lt.getBoundingClientRect().top < box.top + vh * 0.75);
        // A4: a row of the batch record is ticked once its checkpoint reaches the middle of the screen (and unticked on the way back)
        a4ck.forEach((c, n) => { const on = reduce || c.getBoundingClientRect().top < box.top + vh * 0.3; c.classList.toggle('on', on); if (a4r[n]) a4r[n].classList.toggle('on', on); });
        // nav: white over dark sections, navy over light ones
        let tone = 'dk';
        if (el.dataset.open !== '1') { const y = st + 44; const top0 = el.getBoundingClientRect().top; let med = '0'; for (const s of secs) { const r = s.getBoundingClientRect(), t = r.top - top0 + st; if (y >= t && y < t + r.height) { tone = s.dataset.sec === 'h8-footer' ? (parseFloat(s.style.getPropertyValue('--p')) > 0.46 ? 'dk' : 'lt') : s.dataset.sec; med = s.hasAttribute('data-media') ? '1' : '0'; } } if (el.dataset.media !== med) el.dataset.media = med; }
        if (el.dataset.tone !== tone) el.dataset.tone = tone;
        const top = st < 60 ? '1' : '0'; if (el.dataset.top !== top) el.dataset.top = top;
      };
      const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
      raf0 = on;
      el.addEventListener('scroll', on, { passive: true }); upd(); setTimeout(upd, 300);
      const rs = () => { a3size(); on(); }; addEventListener('resize', rs);
      this.off = () => { el.removeEventListener('scroll', on); removeEventListener('resize', rs); };
      // the hero rests on a single still; its video plays only when someone presses Play
      el.querySelectorAll('[data-v]').forEach(v => { v.muted = true; if (!reduce && !v.hasAttribute('data-hv')) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
      // each video gets its own play / pause and sound buttons
      el.querySelectorAll('[data-player]').forEach(box => {
        const v = box.querySelector('video'), bPlay = box.querySelector('[data-play]'), bMute = box.querySelector('[data-mute]');
        const state = () => {
          box.dataset.paused = v.paused ? '1' : '0'; box.dataset.sound = v.muted ? '0' : '1';
          bPlay.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
          bMute.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
        };
        ['play', 'pause', 'volumechange'].forEach(ev => v.addEventListener(ev, state));
        bPlay.addEventListener('click', () => { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); });
        bMute.addEventListener('click', () => { v.muted = !v.muted; if (!v.muted && v.paused) v.play().catch(() => {}); });
        if (reduce) v.removeAttribute('autoplay');
        state();
      });
      // menu
      const btn = el.querySelector('.nv-menu'), mp = el.querySelector('.mp');
      const toggle = () => { const open = el.dataset.open !== '1'; el.dataset.open = open ? '1' : '0'; btn.setAttribute('aria-expanded', open); mp.setAttribute('aria-hidden', !open); upd(); };
      el.querySelectorAll('[data-menu]').forEach(b => b.addEventListener('click', toggle));
      const block = (e) => { if (el.dataset.open === '1') e.preventDefault(); };
      el.addEventListener('wheel', block, { passive: false });
      el.addEventListener('touchmove', block, { passive: false });
      el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.dataset.open === '1') toggle(); });
      // A6 · the paragraph reads itself in, word by word, as it rises up the screen
      (() => {
        const A8 = el.querySelector('[data-a8]'); if (!A8) return;
        const parts = [...A8.querySelectorAll('.a8-p .w, .a8-p .a8-i')];
        const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        let r8 = 0;
        const paint = () => {
          r8 = 0;
          if (rm) return;
          const b = el.getBoundingClientRect(), s = A8.closest('.a6').getBoundingClientRect(), vh = el.clientHeight;
          // 0 as the section's top passes 75% down the screen, 1 just before it fills the screen
          const k = Math.max(0, Math.min(1, (b.top + vh * 0.75 - s.top) / (vh * 0.7)));
          const n = parts.length, head = k * (n + 6);
          parts.forEach((w, i) => w.style.setProperty('--o', (0.16 + 0.84 * Math.max(0, Math.min(1, (head - i) / 6))).toFixed(3)));
          A8.classList.toggle('on', k > 0.98);
        };
        el.addEventListener('scroll', () => { if (!r8) r8 = requestAnimationFrame(paint); }, { passive: true });
        paint();
      })();
      // ---------- A2: milestones, one number at a time in a pill ----------
      if (el.querySelector('[data-tr]')) {
      const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
      const ss = (t) => t * t * (3 - 2 * t);
      const tr = el.querySelector('[data-tr]'), st = el.querySelector('[data-st]'), wh = el.querySelector('[data-wh]');
      const ns = [...el.querySelectorAll('[data-n]')], cs = [...el.querySelectorAll('[data-c]')], dots = [...el.querySelectorAll('[data-go]')], ctw = el.querySelector('[data-ctw]');
      const N = ns.length;
      // one blue per milestone, deepening as Everblu goes further
      const BG = ['#1C47B8', '#1A40AA', '#16389A', '#12308A', '#0D2777'];
      const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      const mix = (a, b, t) => { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; };
      let cur = -1, raf = 0, shown = 0;
      // scroll position → a position on the wheel that rests on each number, then rolls to the next
      const target = () => {
        const b = el.getBoundingClientRect(), r = tr.getBoundingClientRect(), vh = el.clientHeight;
        const raw = cl((b.top - r.top) / (tr.offsetHeight - vh)) * (N - 1 + 0.6) - 0.3;
        const i = Math.floor(raw), f = raw - i;
        return cl(i + (reduce ? Math.round(f) : ss(cl((f - 0.25) / 0.75))), 0, N - 1);
      };
      const paint = () => {
        raf = 0;
        const t = target();
        shown += (t - shown) * (reduce ? 1 : 0.22);
        if (Math.abs(t - shown) < 0.0005) shown = t;
        const ih = ns[0].offsetHeight || 1, gap = ih;
        wh.style.setProperty('--ih', '');
        // a soft crossfade: the photo drifts and settles, the number slides through on top
        ns.forEach((n, k) => {
          const d = k - shown, a = Math.min(Math.abs(d), 1.2);
          const o = cl(1 - a);
          n.style.transform = `translate3d(0,${(-ih / 2).toFixed(1)}px,0)`;
          n.style.opacity = o.toFixed(3);
          n.style.zIndex = String(10 - Math.round(a * 5));
          n.style.visibility = a >= 1 ? 'hidden' : 'visible';
          const ph = n.querySelector('.rlph'), tx = n.querySelector('.rltx');
          ph.style.transform = `translate3d(0,${(d * 14).toFixed(2)}%,0) scale(${(1 + a * 0.1).toFixed(3)})`;
          tx.style.transform = `translate3d(0,${(d * ih * 0.55).toFixed(1)}px,0)`;
          tx.style.opacity = cl(1 - a * 1.6).toFixed(3);
        });
        const i = Math.round(shown);
        const k = Math.floor(shown), f = shown - k;
        st.style.backgroundColor = mix(BG[k], BG[Math.min(N - 1, k + 1)], f);
        if (i !== cur) {
          cur = i;
          cs.forEach((c, n) => c.classList.toggle('on', n === i));
          dots.forEach((d, n) => { d.classList.toggle('on', n === i); d.setAttribute('aria-current', n === i ? 'step' : 'false'); });
          ctw.style.transform = `translateY(${-i * 1.35}em)`;
        }
        if (shown !== t) raf = requestAnimationFrame(paint);
      };
      const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
      // a step's button scrolls to where that number rests
      dots.forEach(d => d.addEventListener('click', () => { const i = +d.dataset.go; rlGlide(rlPos(i), i); }));
      el.addEventListener('scroll', on, { passive: true });
      addEventListener('resize', on);
      ns.forEach(n => n.style.height = 'var(--ih)');
      const setH = () => { const h = el.querySelector('.rl-pl').offsetHeight; el.style.setProperty('--ih', h.toFixed(0) + 'px'); on(); };

      // one scroll gesture = one milestone: the stage holds while pinned, a flick moves exactly one step
      const rlGeo = () => { const top = tr.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop, rng = tr.offsetHeight - el.clientHeight; return { top, rng, end: top + rng }; };
      const rlPos = (i) => { const g = rlGeo(); return g.top + g.rng * cl((cl(i, 0, N - 1) + 0.55) / (N - 0.4)); }; // rests where the next roll begins, so a scroll moves the pill at once
      let rlBusy = false, rlLast = 0, rlLockT = 0, rlD = 0, rlTw = 0, rlI = 0, rlPeak = 0, rlMin = 0, rlDec = false;
      const rlGlide = (to, i, dur = 560) => {
        cancelAnimationFrame(rlTw); rlBusy = true; rlLockT = performance.now(); if (i !== undefined) rlI = i;
        if (reduce) { el.scrollTop = to; rlBusy = false; return; }
        const from = el.scrollTop, d = to - from, t0 = performance.now();
        const io = (x) => 1 - Math.pow(1 - x, 3);
        const f = (now) => { const x = Math.min(1, (now - t0) / dur); el.scrollTop = from + d * io(x); if (x < 1) rlTw = requestAnimationFrame(f); else { rlBusy = false; rlLockT = performance.now(); } };
        rlTw = requestAnimationFrame(f);
      };
      // a new gesture is either a fresh scroll after a short pause, or a swipe that speeds up again on top of the last one's momentum
      // after a pause, or once the last swipe's momentum has faded and the scroll picks up again
      const rlReady = (now, d = 0) => (now - rlLast > 200) ? now - rlLockT > 200 : (rlDec && d > rlMin * 2 && d > rlPeak * 0.4 && now - rlLockT > 280);
      const rlTrack = (ok, d) => { if (ok) { rlPeak = rlMin = d; rlDec = false; return; } if (d > rlPeak) rlPeak = d; if (!rlDec && d < rlPeak * 0.6) { rlDec = true; rlMin = d; } if (rlDec) rlMin = Math.min(rlMin, d); };
      const rlNear = () => { const st = el.scrollTop; let k = 0, b = Infinity; for (let i = 0; i < N; i++) { const dd = Math.abs(rlPos(i) - st); if (dd < b) { b = dd; k = i; } } return k; };
      const rlStep = (dir, e, d = 0, dist = 0) => {
        if (el.dataset.open === '1') return false;
        const g = rlGeo(), st = el.scrollTop, pad = 2;
        const inside = st >= g.top - pad && st <= g.end + pad;
        const entering = dir > 0 ? st < g.top - pad && st + dist >= g.top - pad : st > g.end + pad && st - dist <= g.end + pad;
        if (!inside && !entering) { if (rlBusy && e) { e.preventDefault(); return true; } return false; }
        const now = performance.now();
        if (!rlBusy) rlI = rlNear();
        if (inside && rlReady(now, d) && ((dir > 0 && rlI === N - 1 && st >= rlPos(N - 1) - pad) || (dir < 0 && rlI === 0 && st <= rlPos(0) + pad))) return false; // let it leave the section
        if (entering) { if (e) e.preventDefault(); rlGlide(rlPos(dir > 0 ? 0 : N - 1), dir > 0 ? 0 : N - 1, 460); rlTrack(true, d); rlLast = now; rlD = d; return true; }
        if (e) e.preventDefault();
        const ok = rlReady(now, d); rlTrack(ok, d); rlLast = now; rlD = d;
        if (!ok) return true;
        const n = Math.max(0, Math.min(N - 1, rlI + dir));
        if (n === rlI) return true; rlGlide(rlPos(n), n);
        return true;
      };
      el.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) < 2 || e.ctrlKey) return; const px = Math.abs(e.deltaY) * (e.deltaMode ? 40 : 1); rlStep(e.deltaY > 0 ? 1 : -1, e, px, px); }, { passive: false });
      let rty = null, rtl = 0, rtdone = false;
      el.addEventListener('touchstart', (e) => { rty = rtl = e.touches[0].clientY; rtdone = false; }, { passive: true });
      el.addEventListener('touchmove', (e) => {
        if (rty === null) return; const y = e.touches[0].clientY, dy = rty - y, inc = Math.abs(rtl - y); rtl = y;
        if (rtdone) { e.preventDefault(); return; }
        if (Math.abs(dy) < 12) return;
        rlLast = 0; if (rlStep(dy > 0 ? 1 : -1, e, 0, inc)) rtdone = true;
      }, { passive: false });
      el.addEventListener('touchend', () => { rty = null; rtdone = false; }, { passive: true });
      el.addEventListener('keydown', (e) => {
        const k = e.key, dir = ['ArrowDown', 'PageDown', ' '].includes(k) ? 1 : ['ArrowUp', 'PageUp'].includes(k) ? -1 : 0;
        if (dir && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) { rlLast = 0; rlStep(dir, e); }
      });
      setH(); addEventListener('resize', setH);
      }

      // A2 · journey: one milestone at a time on a 10-second timer; a line fills beside it, the picture wipes in
      (() => {
        const J = el.querySelector('[data-jy] .jy'); if (!J) return;
        const fs = [...J.querySelectorAll('[data-jf]')], fills = [...J.querySelectorAll('[data-jfill]')], ts = [...J.querySelectorAll('[data-jt]')], rs = [...J.querySelectorAll('[data-jr]')];
        const DUR = 10000, WIPE = 1000, EASE = 'cubic-bezier(0.77,0,0.175,1)';
        let cur = 0, p = 0, last = 0, run = false, seen = false, z = 2, raf = 0;
        const media = (i) => rs[i].querySelector('.jy-rm');
        // the opened milestone's words fade up into place
        const enter = (f) => { if (reduce) { f.classList.add('in'); return; } f.classList.remove('in'); void f.offsetWidth; requestAnimationFrame(() => f.classList.add('in')); };
        rs[0].classList.add('zoom');
        const go = (n, dir) => {
          if (n === cur) return;
          const prev = cur; cur = n;
          if (dir === undefined) dir = n > prev ? 1 : -1;
          fs.forEach((f, i) => { f.classList.toggle('on', i === n); f.querySelector('.jy-n').setAttribute('aria-expanded', i === n); });
          ts.forEach((t, i) => t.classList.toggle('on', i === n));
          fills.forEach(f => f.style.transform = 'scaleY(0)');
          enter(fs[n]);
          setTimeout(() => { if (cur !== prev) fs[prev].classList.remove('in'); }, 750);
          p = 0; last = performance.now();
          const inc = rs[n], out = rs[prev], mi = media(n), mo = media(prev);
          inc.classList.remove('zoom'); inc.style.transition = mi.style.transition = 'none';
          inc.style.zIndex = ++z;
          if (reduce) { inc.style.clipPath = 'inset(0)'; inc.classList.add('zoom'); return; }
          // forward: the new picture rises from the bottom; back: it drops from the top
          inc.style.clipPath = dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)';
          mi.style.transform = `translate3d(0,${dir > 0 ? 10 : -10}%,0)`;
          void inc.offsetWidth;
          inc.style.transition = `clip-path ${WIPE}ms ${EASE}`; mi.style.transition = mo.style.transition = `transform ${WIPE}ms ${EASE}`;
          inc.style.clipPath = 'inset(0% 0% 0% 0%)'; mi.style.transform = 'translate3d(0,0,0)';
          mo.style.transform = `translate3d(0,${dir > 0 ? -5 : 5}%,0)`;
          requestAnimationFrame(() => inc.classList.add('zoom'));
          setTimeout(() => { if (cur !== prev) { out.classList.remove('zoom'); mo.style.transition = 'none'; mo.style.transform = ''; } }, WIPE + 50);
        };
        const tick = (now) => {
          raf = 0; if (!run) return;
          p = Math.min(1, p + (now - last) / DUR); last = now;
          fills[cur].style.transform = `scaleY(${p.toFixed(4)})`;
          if (p >= 1) go((cur + 1) % fs.length, 1);
          raf = requestAnimationFrame(tick);
        };
        const play = () => { if (run || reduce) return; run = true; last = performance.now(); raf = requestAnimationFrame(tick); };
        // off screen the timer stops and the current milestone starts again from zero
        const stop = () => { run = false; cancelAnimationFrame(raf); raf = 0; p = 0; fills.forEach(f => f.style.transform = 'scaleY(0)'); };
        fs.forEach((f, i) => f.querySelector('.jy-n').addEventListener('click', () => go(i)));
        ts.forEach((t, i) => t.addEventListener('click', () => go(i)));
        new IntersectionObserver(([e]) => {
          const was = seen; seen = e.isIntersecting;
          if (seen && !was) enter(fs[cur]); else if (!seen && !reduce) fs[cur].classList.remove('in');
          if (seen && !document.hidden) play(); else stop();
        }, { root: el, threshold: 0.35 }).observe(J);
        document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (seen) play(); });
      })();
      // the page scroller takes keyboard scrolling from the start
      if (document.activeElement === document.body) el.focus({ preventScroll: true });
  }
  function boot() {
    document.querySelectorAll('.of').forEach(function (el) {
      if (el.dataset.ready) return; el.dataset.ready = '1';
      init.call({}, el);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

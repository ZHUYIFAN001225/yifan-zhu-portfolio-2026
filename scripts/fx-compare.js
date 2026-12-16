// Before/after compare for the fan 3D pages.
// Drag (or tap) anywhere on a picture to move the line; arrow keys work on the focused slider.
// Tabs and steps switch which pair is on stage; the line keeps its position between pairs.
// The first time a compare comes into view its line sweeps once to show that it moves.
(() => {
  const reduce = () => document.documentElement.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setP = (ba, p) => {
    p = Math.max(0, Math.min(100, p));
    ba.style.setProperty('--p', p);
    const r = ba.querySelector('.fx-ba-range');
    if (r && +r.value !== Math.round(p)) r.value = Math.round(p);
    ba._p = p;
  };

  document.querySelectorAll('[data-ba]').forEach(ba => {
    setP(ba, 50);
    const range = ba.querySelector('.fx-ba-range');
    let drag = false;
    const at = e => { const r = ba.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
    ba.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      drag = true; ba._touched = true; ba.classList.add('is-drag');
      ba.setPointerCapture?.(e.pointerId);
      setP(ba, at(e));
    });
    ba.addEventListener('pointermove', e => { if (drag) setP(ba, at(e)); });
    const end = () => { drag = false; ba.classList.remove('is-drag'); };
    ba.addEventListener('pointerup', end); ba.addEventListener('pointercancel', end); ba.addEventListener('lostpointercapture', end);
    range?.addEventListener('input', () => { ba._touched = true; setP(ba, +range.value); });
    // Images inside should never be dragged as files.
    ba.querySelectorAll('img').forEach(img => img.addEventListener('dragstart', e => e.preventDefault()));
  });

  const sweep = ba => {
    if (!ba || ba._touched || reduce()) return;
    const keys = [[0, 50], [450, 24], [1050, 76], [1500, 50]];
    const t0 = performance.now();
    const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const step = now => {
      if (ba._touched) return;
      const t = Math.max(0, now - t0);
      const i = keys.findIndex(k => k[0] > t);
      if (i === -1) { setP(ba, 50); return; }
      if (i === 0) { requestAnimationFrame(step); return; }
      const [ta, pa] = keys[i - 1], [tb, pb] = keys[i];
      setP(ba, pa + (pb - pa) * ease((t - ta) / (tb - ta)));
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  document.querySelectorAll('[data-cmp]').forEach(cmp => {
    const tabs = [...cmp.querySelectorAll('[role="tab"]')];
    const frames = [...cmp.querySelectorAll('.fx-cmp-frame')];
    const caps = [...cmp.querySelectorAll('.fx-cmp-cap')];
    const cur = cmp.querySelector('[data-cur]');
    let index = 0;

    const show = (i, focus) => {
      i = (i + frames.length) % frames.length;
      const from = frames[index].querySelector('[data-ba]');
      const keep = from ? from._p : 50;
      frames.forEach((f, k) => {
        f.hidden = k !== i;
        const v = f.querySelector('video');
        if (v) { if (k === i) { v.play?.().catch(() => {}); } else v.pause?.(); }
      });
      caps.forEach((c, k) => { c.hidden = k !== i || !c.textContent.trim(); });
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      const to = frames[i].querySelector('[data-ba]');
      if (to) setP(to, keep);
      if (cur) cur.textContent = String(i + 1).padStart(2, '0');
      if (focus) tabs[i]?.focus();
      tabs[i]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: reduce() ? 'auto' : 'smooth' });
      index = i;
    };

    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', e => {
        const vertical = cmp.classList.contains('fx-cmp--steps') && matchMedia('(min-width: 900px)').matches;
        const next = vertical ? 'ArrowDown' : 'ArrowRight', prev = vertical ? 'ArrowUp' : 'ArrowLeft';
        if (e.key === next) { e.preventDefault(); show(i + 1, true); }
        else if (e.key === prev) { e.preventDefault(); show(i - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        else if (e.key === 'End') { e.preventDefault(); show(frames.length - 1, true); }
      });
    });
    cmp.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(index + +b.dataset.step)));
    caps.forEach((c, k) => { c.hidden = k !== 0 || !c.textContent.trim(); });

    // Play a video item only while it is on screen.
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        const v = frames[index].querySelector('video');
        if (v) en.isIntersecting ? v.play?.().catch(() => {}) : v.pause?.();
        if (en.isIntersecting && en.intersectionRatio > .45 && cmp.hasAttribute('data-hint') && !cmp._hinted) {
          cmp._hinted = true;
          setTimeout(() => sweep(frames[index].querySelector('[data-ba]')), 250);
        }
      }), { threshold: [0, .5] });
      io.observe(cmp);
    }
  });

  // Side-by-side videos: start together, stay together, pause when off screen.
  document.querySelectorAll('[data-duo]').forEach(duo => {
    const vs = [...duo.querySelectorAll('video')];
    if (vs.length < 2) return;
    const [lead, ...rest] = vs;
    const sync = () => rest.forEach(v => { if (Math.abs(v.currentTime - lead.currentTime) > .08) v.currentTime = lead.currentTime; });
    lead.addEventListener('seeked', sync);
    lead.addEventListener('timeupdate', sync);
    const play = () => { vs.forEach(v => { v.currentTime = lead.currentTime; v.play?.().catch(() => {}); }); };
    const stop = () => vs.forEach(v => v.pause?.());
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? play() : stop()), { threshold: .35 }).observe(duo);
    } else play();
  });
})();

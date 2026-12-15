// Implant Surgery case: an orbit around the hand plays as the page's background, tied to scroll.
// 138 frames, already ordered finished render → clay → mesh; scrolling picks the frame and the canvas eases
// towards it, so a flick of the wheel still reads as a camera move. Reduced motion holds the first frame.
(() => {
  const c = document.querySelector('[data-orbit]');
  if (!c) return;
  const N = +c.dataset.frames || 1, ctx = c.getContext('2d');
  const small = innerWidth < 900 || navigator.connection?.saveData;
  const base = c.dataset.orbit + (small ? 's/' : 'l/');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const imgs = new Array(N);
  let target = 0, pos = 0, shown = -1, need = true, w = 0, h = 0;
  const load = i => { if (imgs[i]) return imgs[i]; const im = new Image(); im.decoding = 'async'; im.src = `${base}${String(i + 1).padStart(3, '0')}.webp`; im.onload = () => { if (Math.abs(i - shown) < 1.5 || shown < 0) need = true; }; return (imgs[i] = im); };
  // first frame now, then every 8th so any scroll position has something close, then the rest
  load(0);
  const rest = () => { for (let s = 8; s >= 1; s = s >> 1) for (let i = 0; i < N; i += s) load(i); };
  if ('requestIdleCallback' in window) requestIdleCallback(rest, { timeout: 600 }); else setTimeout(rest, 200);

  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = c.width = Math.round(innerWidth * d); h = c.height = Math.round(innerHeight * d); need = true; };
  const progress = () => {
    const cover = document.querySelector('.cs-cover'), start = cover ? cover.offsetHeight * 0.35 : 0;
    const end = document.documentElement.scrollHeight - innerHeight;
    return end > start ? Math.min(1, Math.max(0, (scrollY - start) / (end - start))) : 0;
  };
  const nearest = k => { for (let d = 0; d < N; d++) for (const j of [k - d, k + d]) if (j >= 0 && j < N && imgs[j]?.complete && imgs[j].naturalWidth) return j; return -1; };
  const draw = k => {
    const j = nearest(k); if (j < 0) return;
    const im = imgs[j], r = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * r, dh = im.naturalHeight * r;
    ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); shown = j; need = false;
    if (!c.classList.contains('is-on')) c.classList.add('is-on');
  };
  const tick = () => {
    target = still.matches ? 0 : progress() * (N - 1);
    pos += (target - pos) * 0.14; if (Math.abs(target - pos) < 0.02) pos = target;
    const k = Math.round(pos);
    if (k !== shown || need) draw(k);
    requestAnimationFrame(tick);
  };
  size(); addEventListener('resize', size);
  requestAnimationFrame(tick);
})();

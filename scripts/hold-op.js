// Implant Surgery case: "hold to operate". The 5-second clay/mesh breakdown is drawn frame by frame
// on a canvas; holding the button (pointer, Space or Enter) runs the arms, letting go stops them.
// Phases follow what is on screen: scan to clay, weld, back to the finished render.
(() => {
  const box = document.querySelector('[data-op]');
  if (!box) return;
  const c = box.querySelector('canvas'), ctx = c.getContext('2d');
  const btn = box.querySelector('[data-op-btn]'), phaseEl = box.querySelector('[data-op-phase]');
  const pctEl = box.querySelector('[data-op-pct]'), bar = box.querySelector('[data-op-bar]'), live = box.querySelector('[data-op-live]');
  const N = +box.dataset.frames || 1, [scanEnd, weldEnd] = (box.dataset.phases || '0,0').split(',').map(Number);
  const base = box.dataset.op + (innerWidth < 900 || navigator.connection?.saveData ? 's/' : 'l/');
  const zh = () => document.documentElement.lang.startsWith('zh');
  const T = {
    standby: ['Standby', '待命'], scan: ['Scanning the hand', '扫描手部'], weld: ['Welding', '焊接中'],
    restore: ['Finishing', '收尾'], done: ['Done', '完成'], paused: ['Paused', '已暂停'],
    hold: ['Hold to operate', '按住施术'], keep: ['Keep holding', '继续按住'], again: ['Run it again', '再来一次'],
    doneLive: ['Surgery complete.', '手术完成。']
  };
  const say = k => T[k][zh() ? 1 : 0];
  const imgs = [];
  let loaded = false, frame = 0, holding = false, last = 0, raf = 0, w = 0, h = 0;

  const load = () => {
    if (loaded) return; loaded = true;
    for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = 'async'; im.src = `${base}${String(i + 1).padStart(3, '0')}.webp`; if (i === 0) im.onload = () => draw(); imgs.push(im); }
  };
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2), r = c.getBoundingClientRect(); w = c.width = Math.round(r.width * d); h = c.height = Math.round(r.height * d); draw(); };
  const draw = () => {
    let j = Math.floor(frame);
    while (j > 0 && !(imgs[j]?.complete && imgs[j].naturalWidth)) j--;
    const im = imgs[j]; if (!im?.complete || !im.naturalWidth || !w) return;
    const r = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * r, dh = im.naturalHeight * r;
    ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
  };
  const phase = () => frame <= 0 ? 'standby' : frame >= N - 1 ? 'done' : frame < scanEnd ? 'scan' : frame < weldEnd ? 'weld' : 'restore';
  const hud = () => {
    const p = Math.round(frame / (N - 1) * 100), ph = phase();
    pctEl.textContent = p + '%'; bar.style.transform = `scaleX(${p / 100})`;
    phaseEl.textContent = !holding && ph !== 'standby' && ph !== 'done' ? `${say('paused')} · ${say(ph)}` : say(ph);
    btn.textContent = ph === 'done' ? say('again') : holding ? say(ph) : ph === 'standby' ? say('hold') : say('keep');
    box.dataset.phase = ph;
  };
  const tick = t => {
    if (!holding) { raf = 0; return; }
    if (last) frame = Math.min(N - 1, frame + (t - last) / 1000 * 15);
    last = t; draw(); hud();
    if (frame >= N - 1) { stop(); live.textContent = say('doneLive'); return; }
    raf = requestAnimationFrame(tick);
  };
  const start = e => {
    if (e) e.preventDefault();
    load();
    if (phase() === 'done') { frame = 0; draw(); hud(); live.textContent = ''; return; }
    if (holding) return;
    holding = true; last = 0; box.classList.add('is-holding'); hud();
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const stop = () => { if (!holding) return; holding = false; box.classList.remove('is-holding'); hud(); };

  btn.addEventListener('pointerdown', e => { btn.setPointerCapture?.(e.pointerId); start(e); });
  btn.addEventListener('pointerup', stop); btn.addEventListener('pointercancel', stop); btn.addEventListener('lostpointercapture', stop);
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); else if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); });
  btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  btn.addEventListener('blur', stop);
  btn.addEventListener('click', e => e.preventDefault());
  addEventListener('resize', size);
  document.addEventListener('portfolio:language', hud);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { load(); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(box);
  } else load();
  size(); hud();
})();

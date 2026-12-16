// Shared building blocks for the two Cyberpunk 2077 fan pages:
// a before/after compare (drag slider, tabs or steps), the "how I worked with AI" loop,
// a synced video duo, a before/after board and a strip of the screenshots sent during the work.
// Every visible string goes through t(en, zh) as a whole text node so the language switch can swap it.
import fs from 'node:fs';

// Width and height of a WebP file (VP8, VP8L or VP8X), read from its header.
export function webpSize(file) {
  const b = fs.readFileSync(file);
  const type = b.toString('ascii', 12, 16);
  if (type === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (type === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  throw new Error(`Not a WebP file: ${file}`);
}

export function fanUI(t, A) {
  const size = f => webpSize(`${A}${f}`);
  const lazy = 'loading="lazy" decoding="async"';
  let uid = 0;

  // One stage. items: { tab:[en,zh], title?, desc?, b?, a?, bl?, al?, alt:[en,zh], video?:{src,poster,w,h}, img? }
  function compare({ id, label, items, stage = '16/9', steps = false, hint = true, maxw = 0 }) {
    const key = id || `cmp${++uid}`;
    const many = items.length > 1;
    const tabs = many ? `<div class="fx-cmp-tabs" role="tablist" aria-label="${t(...label)}">${items.map((it, i) =>
      `<button type="button" role="tab" id="${key}-t${i}" aria-controls="${key}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${steps ? `<span class="fx-cmp-n">${String(i + 1).padStart(2, '0')}</span>` : ''}<span class="fx-cmp-tl">${t(...it.tab)}</span></button>`).join('')}</div>` : '';
    const frames = items.map((it, i) => {
      const hidden = i ? ' hidden' : '';
      const attrs = `class="fx-cmp-frame" id="${key}-p${i}"${many ? ` role="tabpanel" aria-labelledby="${key}-t${i}"` : ''}${hidden}`;
      if (it.video) {
        const v = it.video;
        return `<div ${attrs}><video class="fx-cmp-media" style="--ar:${v.w}/${v.h}" src="${A}${v.src}" poster="${A}${v.poster}" muted loop playsinline preload="none" aria-label="${t(...it.alt)}"></video></div>`;
      }
      if (it.img) {
        const [w, h] = size(it.img);
        return `<div ${attrs}><img class="fx-cmp-media" style="--ar:${w}/${h}" src="${A}${it.img}" alt="${t(...it.alt)}" width="${w}" height="${h}" ${lazy} /></div>`;
      }
      const [w, h] = size(it.a);
      const [bw, bh] = size(it.b);
      if (bw !== w || bh !== h) throw new Error(`Compare pair sizes differ: ${it.b} ${it.a}`);
      return `<div ${attrs}><div class="fx-ba" data-ba style="--ar:${w}/${h}">
        <div class="fx-ba-layer fx-ba-b"><img src="${A}${it.b}" alt="${t(...it.alt)}" width="${w}" height="${h}" ${lazy} /><span class="fx-ba-chip">${t(...(it.bl || ['Before the change', '修改前']))}</span></div>
        <div class="fx-ba-layer fx-ba-a" aria-hidden="true"><img src="${A}${it.a}" alt="" width="${w}" height="${h}" ${lazy} /><span class="fx-ba-chip">${t(...(it.al || ['After the change', '修改后']))}</span></div>
        <span class="fx-ba-line" aria-hidden="true"><span class="fx-ba-knob"></span></span>
        <input class="fx-ba-range" type="range" min="0" max="100" value="50" aria-label="${t('Drag to compare before and after', '拖动对比修改前后')}" />
      </div></div>`;
    }).join('');
    const caps = items.map((it, i) => (it.title || it.desc) ? `<p class="fx-cmp-cap" data-i="${i}"${i ? ' hidden' : ''}>${it.title ? `<b>${t(...it.title)}</b>` : ''}${it.desc ? `<span>${t(...it.desc)}</span>` : ''}</p>` : `<p class="fx-cmp-cap" data-i="${i}" hidden></p>`).join('');
    const nav = steps ? `<div class="fx-cmp-nav"><button type="button" class="fx-cmp-prev" data-step="-1" aria-label="${t('Previous step', '上一步')}">←</button><span class="fx-cmp-count" aria-hidden="true"><b data-cur>01</b> / ${String(items.length).padStart(2, '0')}</span><button type="button" class="fx-cmp-next" data-step="1" aria-label="${t('Next step', '下一步')}">→</button></div>` : '';
    const [sw, sh] = stage.split('/').map(Number);
    return `<div class="fx-cmp${steps ? ' fx-cmp--steps' : ''}" data-cmp${hint ? ' data-hint' : ''} style="--stage:${stage};--stage-r:${(sw / sh).toFixed(4)}${maxw ? `;--fx-maxw:${maxw}px` : ''}">
      ${tabs}<div class="fx-cmp-main gl"><div class="fx-cmp-stage">${frames}</div><div class="fx-cmp-foot">${caps}${nav}</div></div>
    </div>`;
  }

  // The working loop: who does what, and how often it went round.
  function loop({ steps, back, count }) {
    return `<div class="fx-loop">
      <ol class="fx-loop-steps">${steps.map(s => `<li class="${s.me ? 'is-me' : 'is-ai'}"><span class="fx-loop-who">${t(...s.who)}</span><b>${t(...s.title)}</b><p>${t(...s.text)}</p></li>`).join('')}</ol>
      <p class="fx-loop-back"><span>${t(...back)}</span></p>
      <p class="fx-loop-count">${t(...count)}</p>
    </div>`;
  }

  // Two videos of the same length that play in step, side by side.
  function duo({ label, items }) {
    return `<div class="fx-duo" data-duo role="group" aria-label="${t(...label)}">${items.map(v =>
      `<figure><video src="${A}${v.src}.mp4" poster="${A}${v.src}.jpg" muted loop playsinline preload="metadata" aria-label="${t(...v.label)}"></video><figcaption>${t(...v.label)}</figcaption></figure>`).join('')}</div>`;
  }

  const shot = (f, cap) => `<figure class="fx-shot" data-zoom><img src="${A}${f}" alt="${t(...cap)}" ${lazy} /><figcaption>${t(...cap)}</figcaption></figure>`;

  // Before (screenshots at the time) next to after (the finished film).
  function board({ before, after }) {
    return `<div class="fx-board">
      <div class="fx-board-col"><p class="fx-board-h">${t('Before: screenshots I sent at the time', '修复前：我当时截的图')}</p><div class="fx-board-grid">${before.map(([f, cap]) => shot(f, cap)).join('')}</div></div>
      <div class="fx-board-col is-after"><p class="fx-board-h">${t('After: the finished film', '修复后：成片')}</p><div class="fx-board-stack">${after.map(([f, cap]) => shot(f, cap)).join('')}</div></div>
    </div>`;
  }

  // Small strip of the screenshots that started a round of fixes.
  function shots(list) {
    return `<div class="fx-shots-strip"><p class="fx-board-h">${t('Screenshots I sent at the time', '我当时截的图')}</p><div class="fx-strip">${list.map(([f, cap]) => shot(f, cap)).join('')}</div></div>`;
  }

  return { compare, loop, duo, board, shots, size };
}

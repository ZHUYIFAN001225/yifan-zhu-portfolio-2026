// Two Cyberpunk 2077 fan pieces made by directing Claude to drive Blender through scripts.
// Only rendered results are shown: the character and scene base models come from the game files,
// so no .blend or model file is ever published or offered for download. No official logos.
// Web videos are silent: their source edits use music the author has no licence for.

const disclaimer = t => t('Unofficial fan work, not affiliated with CD PROJEKT RED. Non-commercial. The base character and scene models come from the game files, so only rendered results are shown; no project or model files are shared.', '非官方粉丝作品，与 CD PROJEKT RED 无关。非商用。角色与场景底模取自游戏文件，这里只展示渲染结果，不提供任何工程文件或模型文件。');

function kit(t, A) {
  const img = (f, alt) => `<img src="${A}${f}.webp" alt="${t(...alt)}" loading="lazy" decoding="async" />`;
  const fig = (f, cap, cls = '') => `<figure class="dr-fig ${cls}" data-zoom>${img(f, cap)}<figcaption>${t(...cap)}</figcaption></figure>`;
  const film = (f, cap, { controls = true, scope = false } = {}) => `<figure class="i2e-video fx-film${scope ? ' fx-scope' : ''}"><video src="${A}${f}.mp4" poster="${A}${f}.jpg" muted loop playsinline autoplay preload="metadata"${controls ? ' controls' : ''} aria-label="${t(...cap)}"></video><figcaption>${t(...cap)}</figcaption></figure>`;
  const sec = (id, label, title, body) => `<section class="case-section" id="${id}"><div class="case-label">${t(...label)}</div><div class="case-content">${title ? `<h2>${t(...title)}</h2>` : ''}${body}</div></section>`;
  const p = (en, zh) => `<p>${t(en, zh)}</p>`;
  const list = items => `<ul class="fx-list">${items.map(([k, en, zh]) => `<li><b>${t(...k)}</b>${t(en, zh)}</li>`).join('')}</ul>`;
  const tldr = rows => `<section class="am-tldr" aria-label="${t('In 30 seconds', '30 秒速读')}"><p class="am-tldr-title">${t('In 30 seconds', '30 秒速读')}</p><dl>${rows.map(([k, en, zh]) => `<div><dt>${t(...k)}</dt><dd>${t(en, zh)}</dd></div>`).join('')}</dl></section>`;
  const index = idx => `<nav class="ux-case-index" aria-label="${t('Case contents', '案例目录')}" data-case-index>${idx.map(([id, l]) => `<a href="#${id}">${t(...l)}</a>`).join('')}<a class="ux-index-top" href="#main">${t('↑ Top', '↑ 顶部')}</a></nav>`;
  return { img, fig, film, sec, p, list, tldr, index };
}

const role = ['My role', '我的角色'];
const roleText = ['I set the brief, judged every render and named what was wrong, round after round. Claude wrote and ran the Blender scripts.', '我负责提要求、看每一版渲染、指出问题，一轮轮反复调整；Claude 写脚本并在 Blender 里执行。'];

export function renderPanam(t, document) {
  const A = 'assets/projects/panam/';
  const { fig, film, sec, p, list, tldr, index } = kit(t, A);
  const body = `<article class="full-case single-project am-case dr fx"><a class="back-link" href="work.html">${t('Back to All Work', '返回全部作品')}</a>
    <section class="case-head am-head fx-head">${film('film', ['Final cut · 17.7 s. The clay render cuts on every drum hit and the finished render returns at the climax. Released on Douyin, 1 Dec 2026; shown here without its soundtrack.', '成片 · 17.7 秒。白模跟着鼓点快切，高潮时切回成片。2026 年 12 月 1 日发布于抖音；网页版不带配乐。'], { scope: true })}<div class="fx-intro"><p class="eyebrow">${t('3D character · AI-driven Blender · Cycles · Dec 2026', '三维角色 · AI 驱动 Blender · Cycles · 2026 年 12 月')}</p>
      <h1>${t('Panam — Character Close-up', '帕南 · 角色特写')}</h1>
      <p>${t('A close-up of Panam from Cyberpunk 2077. I directed Claude to drive Blender through scripts for her expression, hair, skin and cinematic light, then rendered the film in Cycles at 4K. The clay, mesh and facial-joint layers sit beside the film to make one point plainly: this is a rendered 3D model, not an AI-generated video.', '《赛博朋克2077》帕南的一段特写。我让 Claude 写脚本驱动 Blender，完成面部表情、头发、皮肤和电影光照，最后用 Cycles 渲染成 4K 短片。白模、网格和面部关节点和成片放在一起，说明一件事：这是渲染出来的 3D 模型，不是 AI 生成的视频。')}</p>
      <p class="i2e-note">${disclaimer(t)}</p></div></section>
    ${tldr([[role, ...roleText],
      [['Made with', '工具'], 'Blender · Cycles, 256 samples + OIDN denoising · Claude Fable 5.2', 'Blender · Cycles，256 采样 + OIDN 降噪 · Claude Fable 5.2'],
      [['Output', '产出'], 'A 4K film, an 8K still and a layer-by-layer breakdown', '4K 成片、8K 单帧、逐层拆解短片'],
      [['Proof it is 3D', '证明是 3D'], 'Clay, mesh and 248 facial joint points, rendered from the same scene as the film', '白模、网格和 248 个面部关节点，与成片出自同一个场景']])}
    ${index([['films', ['Films', '成片']], ['proof', ['Not AI video', '不是 AI 视频']], ['ai', ['What the AI drove', 'AI 做了什么']], ['rounds', ['Rounds', '反复调整']], ['still', ['8K still', '8K 单帧']]])}

    ${sec('films', ['Films', '成片'], ['The finished render, and how it is built up', '成片，以及它是怎么一层层叠出来的'], `
      <div class="dr-pair fx-pair">${film('final-grade', ['Finished render: colour grade, volumetric light, sun glow and drifting dust, in a widescreen frame · 8.8 s', '成片：电影调色、丁达尔光、阳光光晕和飘动的尘埃，宽银幕画幅 · 8.8 秒'])}${film('layers', ['Layer by layer: raw render, colour grade, volumetric light, dust, sun glow, each with its settings on screen · 8.8 s', '逐层叠加：原始渲染 → 调色 → 丁达尔光 → 尘埃 → 阳光光晕，每一层都标出参数 · 8.8 秒'])}</div>`)}

    ${sec('proof', ['Not AI video', '不是 AI 视频'], ['A rendered model, taken apart', '把渲染出来的模型拆开看'], `
      ${p('AI-generated video invents every frame. Here every frame comes from one Blender scene, so the same moment can be rendered again as plain clay, as its mesh, or with the facial rig showing.', 'AI 生成的视频每一帧都是“编”出来的；这里每一帧都来自同一个 Blender 场景，所以同一个瞬间可以再渲染成白模、网格，或者把面部骨骼点显示出来。')}
      ${fig('layers-sample', ['The same frames as finished render, clay and mesh', '同一帧的成片、白模、网格'])}
      ${fig('joints', ['The facial rig: 248 facial bone points, coloured by how far each one moves', '面部关节点：248 个面部骨骼点，按运动幅度着色'])}`)}

    ${sec('ai', ['What the AI drove', 'AI 做了什么'], ['Five jobs, all through scripts', '五件事，全部通过脚本完成'], list([
      [['Expression', '面部表情'], 'Copied frame by frame from a live-action reference: expression, mouth shapes and eye direction.', '参照真人视频逐帧复刻表情、口型和眼神。'],
      [['Hair', '头发'], 'Strand simulation, then a check of every frame that no strand passes through the skin.', '发丝模拟，并逐帧检查没有一根发丝穿进皮肤。'],
      [['Skin', '皮肤'], 'Oily shine taken out for a real skin texture; the lips coloured separately.', '去掉油光，做出真实肤质；嘴唇单独调色。'],
      [['Light', '灯光'], 'A studio window as the key light, with an f/2 depth of field.', '画室窗光作主光，镜头景深 f/2。'],
      [['Finishing', '后期'], 'Motion blur, a film grade and grain.', '动态模糊、胶片调色和颗粒。']]))}

    ${sec('rounds', ['Rounds', '反复调整'], ['Many rounds of looking closely', '一轮轮盯着细节改'], `
      ${p('Lighting, expression and skin went through many rounds. I looked at each render, named what was wrong, and the AI changed the scene and rendered again. Two of those rounds:', '灯光、表情和肤质都反复调了很多轮。我看每一版渲染，指出哪里不对，AI 改场景再重新渲染。其中两轮：')}
      <div class="dr-pair">${fig('eye-fix', ['Eye whites in shadow, before and after, at frames 24, 120, 170 and 216', '眼白暗处修正前后，第 24、120、170、216 帧'])}${fig('sun-glow', ['Frame 150, before and after adding the sun glow', '第 150 帧，加阳光光晕前后'])}</div>`)}

    ${sec('still', ['8K still', '8K 单帧'], '', `
      ${fig('still-8k', ['Frame 208, rendered in Cycles at 8K (7680 × 4320) and reduced here', '第 208 帧，Cycles 8K 渲染（7680 × 4320），网页上为缩小版'])}`)}
  </article><script src="scripts/case-lightbox.js" defer></script>`;
  return document('Yifan Zhu | Panam — Character Close-up', body);
}

export function renderCyberSurgery(t, document) {
  const A = 'assets/projects/cyber-surgery/';
  const { fig, film, sec, p, list, tldr, index } = kit(t, A);
  const body = `<article class="full-case single-project am-case dr fx"><a class="back-link" href="work.html">${t('Back to All Work', '返回全部作品')}</a>
    <section class="case-head am-head fx-head">${film('film', ['Final cut · 16.6 s. Finished render, clay and mesh, cut to the beat; the mesh is on the hand only. Submitted to Bilibili, Dec 2026.', '成片 · 16.6 秒。成片、白模、网格卡点切换，网格只加在手上。2026 年 12 月投稿 B 站。'], { scope: true })}<div class="fx-intro"><p class="eyebrow">${t('3D animation · AI-driven Blender · Cycles · Dec 2026', '三维动画 · AI 驱动 Blender · Cycles · 2026 年 12 月')}</p>
      <h1>${t('Cyberpunk 2077 — Implant Surgery', '2077 义体手术')}</h1>
      <p>${t('An implant surgery in the style of Cyberpunk 2077: an implant set into a palm, four robotic arms taking turns, welding sparks. I directed Claude to build and animate it in Blender through scripts. The film cuts between the finished render, clay and mesh to show how precise it is.', '还原一段《赛博朋克2077》风格的义体植入手术：手掌植入体、四个机械臂轮流作业、焊接火花。我让 Claude 写脚本驱动 Blender 完成建模和动画。成片、白模、网格交替切换，展示它的精度。')}</p>
      <p class="fx-quote">${t('Making 3D with AI is not the hard part. Precision is.', 'AI 做 3D 不难，难的是精度。')}</p>
      <p class="i2e-note"><span>${disclaimer(t)}</span> <span>${t('The original edit uses music taken from a TikTok reference, so the film plays silent here.', '原片配乐取自一段 TikTok 参考视频，不是授权音乐，所以网页版静音播放。')}</span></p></div></section>
    ${tldr([[role, ...roleText],
      [['Made with', '工具'], 'Blender · Cycles · Claude Fable 5.2, with Claude Opus 5.5 for part of it', 'Blender · Cycles · 主要用 Claude Fable 5.2，部分用 Claude Opus 5.5'],
      [['Output', '产出'], 'A 1080p film, a clay and mesh breakdown, several camera set-ups', '1080p 成片、白模网格拆解、多个机位'],
      [['The hard part', '难点'], 'Tools held about 1 cm from the hand, welding point by point along the circuit lines in the palm', '工具始终离手约 1 cm，沿掌心电路纹路逐点焊接']])}
    ${index([['layers', ['Three layers', '三层拆解']], ['precision', ['Precision', '精度']], ['cameras', ['Cameras', '机位']]])}

    ${sec('layers', ['Three layers', '三层拆解'], ['Finished render, clay, mesh', '成片、白模、网格'], `
      ${p('Each layer is rendered separately from the same scene, so the edit can cut between them on the beat without anything shifting.', '三层从同一个场景分别渲染，剪辑时卡点切换，画面不会有任何错位。')}
      ${film('breakdown', ['Clay and mesh breakdown · 5 s', '白模 + 网格拆解 · 5 秒'])}
      <div class="dr-pair">${fig('mesh-hand', ['Mesh on the hand only, so the arms stay readable', '只在手上加网格，机械臂保持清楚'])}${fig('clay-mesh', ['The same shot as clay, then clay with mesh', '同一镜头：白模，以及白模加网格'])}</div>`)}

    ${sec('precision', ['Precision', '精度'], ['Where the precision is', '精度在哪里'], list([
      [['The hand', '手部'], 'Natural finger poses, breathing and small twitches, and a real nail material.', '手指的自然姿态、呼吸和细微抽动，真实的指甲材质。'],
      [['Four arms', '四个机械臂'], 'They work in a fixed rhythm, one after another: slide in, turn, extend, weld, retract. The tool stays about 1 cm from the hand and welds point by point along the circuit lines in the palm.', '按固定节奏轮流作业：滑动、转向、伸出、焊接、收回。工具始终离手约 1 cm，沿掌心电路纹路逐点焊接。'],
      [['Sparks', '火花'], 'Modelled on real welding sparks: fine orange-red particles, high saturation, low brightness.', '参考真实焊接火花：高饱和、低亮度的橙红细粒。'],
      [['Render layers', '渲染分层'], 'Finished render, clay and mesh rendered as three separate layers.', '成片、白模、网格三层分别渲染。'],
      [['Edit', '剪辑'], 'Cut to the rhythm of a reference video.', '按参考视频的节奏卡点剪辑。']]))}

    ${sec('cameras', ['Cameras', '机位'], ['Several camera set-ups', '多个机位'], `
      ${p('An orbit, a rotating top-down shot and a low side angle, plus the original angle lit two ways, in yellow and in blue.', '环绕、俯拍旋转、侧面低角，另有原机位的黄光和蓝光两套灯光。')}
      <div class="fx-trio">${fig('cam-a', ['Camera A', '镜头 A'])}${fig('cam-c', ['Camera C', '镜头 C'])}${fig('cam-d', ['Camera D', '镜头 D'])}</div>`)}
  </article><canvas class="fx-orbit" data-orbit="${A}orbit/" data-frames="138" aria-hidden="true"></canvas><div class="fx-orbit-shade" aria-hidden="true"></div><script src="scripts/case-lightbox.js" defer></script><script src="scripts/orbit-bg.js" defer></script>`;
  return document('Yifan Zhu | Cyberpunk 2077 — Implant Surgery', body);
}

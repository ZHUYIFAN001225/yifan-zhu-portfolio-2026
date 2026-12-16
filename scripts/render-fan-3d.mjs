// Two Cyberpunk 2077 fan pieces made by directing Claude to drive Blender through scripts.
// Only rendered results are shown; no .blend or model file is ever published or offered for download. No official logos.
// Films start muted and play with sound once the visitor presses play.
// Page order: film → 30 seconds → how I worked with the AI → the work, taken apart (with before/after sliders) → challenges.

import { surgeryIssues, panamIssues } from './fan-issues.mjs';
import { fanUI } from './fan-ui.mjs';

const disclaimer = t => t('Unofficial fan work, not affiliated with CD PROJEKT RED. Non-commercial.', '非官方粉丝作品，与 CD PROJEKT RED 无关。非商用。');

function kit(t, A) {
  const img = (f, alt) => `<img src="${A}${f}.webp" alt="${t(...alt)}" loading="lazy" decoding="async" />`;
  const fig = (f, cap, cls = '') => `<figure class="dr-fig ${cls}" data-zoom>${img(f, cap)}<figcaption>${t(...cap)}</figcaption></figure>`;
  const film = (f, cap, { controls = true, scope = false, autoplay = true } = {}) => `<figure class="i2e-video fx-film${scope ? ' fx-scope' : ''}"><video src="${A}${f}.mp4" poster="${A}${f}.jpg" muted loop playsinline${autoplay ? ' autoplay' : ''} preload="metadata"${controls ? ' controls' : ''} aria-label="${t(...cap)}"></video><figcaption>${t(...cap)}</figcaption></figure>`;
  const sec = (id, label, title, body) => `<section class="case-section" id="${id}"><div class="case-label">${t(...label)}</div><div class="case-content">${title ? `<h2>${t(...title)}</h2>` : ''}${body}</div></section>`;
  const p = (en, zh) => `<p>${t(en, zh)}</p>`;
  const list = items => `<ul class="fx-list">${items.map(([k, en, zh]) => `<li><b>${t(...k)}</b>${t(en, zh)}</li>`).join('')}</ul>`;
  const tldr = rows => `<section class="am-tldr" aria-label="${t('In 30 seconds', '30 秒速读')}"><p class="am-tldr-title">${t('In 30 seconds', '30 秒速读')}</p><dl>${rows.map(([k, en, zh]) => `<div><dt>${t(...k)}</dt><dd>${t(en, zh)}</dd></div>`).join('')}</dl></section>`;
  const index = idx => `<nav class="ux-case-index" aria-label="${t('Case contents', '案例目录')}" data-case-index>${idx.map(([id, l]) => `<a href="#${id}">${t(...l)}</a>`).join('')}<a class="ux-index-top" href="#main">${t('↑ Top', '↑ 顶部')}</a></nav>`;
  return { img, fig, film, sec, p, list, tldr, index, ui: fanUI(t, A) };
}

const role = ['My role', '我的角色'];
const roleText = ['I set the brief, judged every render and named what was wrong, round after round. Claude wrote and ran the Blender scripts.', '我负责提要求、看每一版渲染、指出问题，一轮轮反复调整；Claude 写脚本并在 Blender 里执行。'];
const how = ['How I worked with AI', '和 AI 怎么合作'];
const howTitle = ['I direct and judge; Claude writes the scripts', '我来提要求和判断，Claude 来写脚本'];
const howIntro = ['I did not model or animate by hand. Every change went round the same loop:', '我没有手动建模或做动画。每一处改动都走同一个循环：'];
const me = ['Me', '我'];
const back = ['Not right yet? Back to the script for another round', '不对就回到脚本，再来一轮'];
const render = { who: ['Blender', 'Blender'], title: ['Render', '渲染'], text: ['A quick EEVEE preview first; the final in Cycles.', '先用 EEVEE 出快速预览，定稿用 Cycles。'] };
const scripts = '<script src="scripts/case-lightbox.js" defer></script><script src="scripts/fx-compare.js" defer></script>';

export function renderPanam(t, document) {
  const A = 'assets/projects/panam/';
  const { film, sec, p, list, tldr, index, fig, ui } = kit(t, A);
  const step = (k, tab, desc, bl, al) => ({ tab, title: tab, desc, bl, al, b: `steps/${k}-b.webp`, a: `steps/${k}-a.webp`, alt: [`${tab[0]}: before and after`, `${tab[1]}：修改前后`] });
  const body = `<article class="full-case single-project am-case dr fx"><a class="back-link" href="work.html">${t('Back to All Work', '返回全部作品')}</a>
    <section class="case-head am-head fx-head">${film('film', ['Final cut · 17.7 s. The clay render cuts on every drum hit and the finished render returns at the climax. Released on Douyin, 1 Dec 2026.', '成片 · 17.7 秒。白模跟着鼓点快切，高潮时切回成片。2026 年 12 月 1 日发布于抖音。'], { scope: true })}<div class="fx-intro"><p class="eyebrow">${t('3D character · AI-driven Blender · Cycles · Dec 2026', '三维角色 · AI 驱动 Blender · Cycles · 2026 年 12 月')}</p>
      <h1>${t('Panam — Character Close-up', '帕南 · 角色特写')}</h1>
      <p>${t('A close-up of Panam from Cyberpunk 2077. I directed Claude to drive Blender through scripts for her expression, hair, skin and cinematic light, then rendered the film in Cycles at 4K. The clay, mesh and facial-joint layers sit beside the film to make one point plainly: this is a rendered 3D model, not an AI-generated video.', '《赛博朋克2077》帕南的一段特写。我让 Claude 写脚本驱动 Blender，完成面部表情、头发、皮肤和电影光照，最后用 Cycles 渲染成 4K 短片。白模、网格和面部关节点和成片放在一起，说明一件事：这是渲染出来的 3D 模型，不是 AI 生成的视频。')}</p>
      <p class="i2e-note">${disclaimer(t)}</p></div></section>
    ${tldr([[role, ...roleText],
      [['Made with', '工具'], 'Blender · Cycles, 256 samples + OIDN denoising · Claude Fable 5.2', 'Blender · Cycles，256 采样 + OIDN 降噪 · Claude Fable 5.2'],
      [['Output', '产出'], 'A 4K film, an 8K still and a layer-by-layer breakdown', '4K 成片、8K 单帧、逐层拆解短片'],
      [['Proof it is 3D', '证明是 3D'], 'Clay, mesh and 248 facial joint points, rendered from the same scene as the film', '白模、网格和 248 个面部关节点，与成片出自同一个场景']])}
    ${index([['how', how], ['process', ['Process', '制作流程']], ['films', ['Films', '成片']], ['proof', ['Not AI video', '不是 AI 视频']], ['challenges', ['Challenges', '遇到的问题']], ['still', ['Still frame · 8K', '单帧 · 8K']]])}

    ${sec('how', how, howTitle, `
      ${p(...howIntro)}
      ${ui.loop({
        steps: [
          { me: true, who: me, title: ['Brief', '提要求'], text: ['Say what it should look like: which reference, what light, what feeling.', '说清楚要什么：参照哪段视频、什么光、什么感觉。'] },
          { who: ['Claude', 'Claude'], title: ['Writing scripts', '写脚本'], text: ['Claude writes Python scripts that set the expression, hair, skin and light in Blender.', 'Claude 写 Python 脚本，在 Blender 里调表情、头发、皮肤和灯光。'] },
          render,
          { me: true, who: me, title: ['Check', '检查'], text: ['Not only through the camera: from the side too. I point out what’s wrong, often with a screenshot.', '不只看镜头，也从侧面看；指出哪里不对，常常直接截图发过去。'] }],
        back,
        count: ['The shot alone went to about version 24. The expression was matched to 6 reference videos in turn, the mouth took 11 rounds of calibration, and the final 4K Cycles render was redone 3 times.', '光是还原镜头就改到约第 24 版；表情先后换了 6 条参考视频，嘴型做了 11 轮闭环校准，最后的 Cycles 4K 重渲了 3 版。']
      })}
      <h3 class="fx-sub">${t('Five jobs Claude did through scripts', 'Claude 通过脚本完成的五件事')}</h3>
      ${list([
        [['Expression', '面部表情'], 'Copied frame by frame from a live-action reference: expression, mouth shapes and eye direction.', '参照真人视频逐帧复刻表情、口型和眼神。'],
        [['Hair', '头发'], 'Strand simulation, then a check of every frame that no strand passes through the skin.', '发丝模拟，并逐帧检查没有一根发丝穿进皮肤。'],
        [['Skin', '皮肤'], 'Oily shine taken out for a real skin texture; the lips coloured separately.', '去掉油光，做出真实肤质；嘴唇单独调色。'],
        [['Light', '灯光'], 'A studio window as the key light, with an f/2 depth of field.', '画室窗光作主光，镜头景深 f/2。'],
        [['Finishing', '后期'], 'Motion blur, a film grade and grain.', '动态模糊、胶片调色和颗粒。']])}`)}

    ${sec('process', ['Process', '制作流程'], ['From the first render to the finished frame', '从第一版渲染到最终画面'], `
      ${p('The order the work went in. In each step, drag the line to compare before and after.', '按实际的制作顺序排列。每一步都可以拖动中间的线，对比修改前后。')}
      ${ui.compare({ id: 'cmp-steps', steps: true, label: ['Process steps', '制作步骤'], stage: '16/9', items: [
        step('hair', ['Hair', '头发'], ['Fixed hair cards replaced with strands that hang under gravity.', '不会动的发片，换成受重力下垂的发丝。'], ['As it was', '原来'], ['Strands + gravity', '发丝 + 重力']),
        step('skin', ['Skin', '皮肤'], ['The oily shine taken off, for a light matte skin.', '去掉油光，做成轻度哑光的皮肤。'], ['As it was', '原来'], ['Light matte', '轻度哑光']),
        step('lips', ['Lips', '唇色'], ['Lip colour moved from grey towards a natural tone.', '唇色从发灰调到自然的颜色。'], ['As it was', '原来'], ['Chosen colour', '选用']),
        step('light', ['Key light', '主光'], ['The key light tried soft and hard, compared across the shot.', '主光试了软、硬几档，整条镜头对比着选。'], ['Option B', '方案 B'], ['K2, hard', 'K2 硬光']),
        step('cycles', ['EEVEE to Cycles', '换成 Cycles'], ['Switched from EEVEE to Cycles path tracing: the skin and eyes gain real detail.', '从 EEVEE 换成 Cycles 路径追踪，皮肤和眼睛的细节出来了。'], ['EEVEE', 'EEVEE'], ['Cycles', 'Cycles']),
        step('grade', ['Colour grade', '调色'], ['A film grade over the raw Cycles render.', '在 Cycles 原始渲染上做电影调色。'], ['Raw render', '原始渲染'], ['Graded', '调色后']),
        step('rays', ['Light rays', '丁达尔光'], ['Volumetric light rays through the window.', '加上窗外照进来的丁达尔光。'], ['Graded', '调色后'], ['+ light rays', '+ 丁达尔光']),
        step('dust', ['Dust', '尘埃'], ['Dust drifting in the light beams.', '光束里加上飘动的尘埃。'], ['No dust', '无尘埃'], ['+ dust', '+ 尘埃']),
        step('glow', ['Sun glow', '阳光光晕'], ['The last layer: a soft sun glow over the whole frame.', '最后一层：整幅画面加上柔和的阳光光晕。'], ['No glow', '无光晕'], ['+ sun glow', '+ 阳光光晕'])] })}`)}

    ${sec('films', ['Films', '成片'], ['The finished render, and how it is built up', '成片，以及它是怎么一层层叠出来的'], `
      <div class="dr-pair fx-pair">${film('final-grade', ['Finished render: colour grade, volumetric light, sun glow and drifting dust, in a widescreen frame · 8.8 s', '成片：电影调色、丁达尔光、阳光光晕和飘动的尘埃，宽银幕画幅 · 8.8 秒'])}${film('layers', ['Layer by layer: raw render, colour grade, volumetric light, dust, sun glow, each with its settings on screen · 8.8 s', '逐层叠加：原始渲染 → 调色 → 丁达尔光 → 尘埃 → 阳光光晕，每一层都标出参数 · 8.8 秒'])}</div>`)}

    ${sec('proof', ['Not AI video', '不是 AI 视频'], ['A rendered model, taken apart', '把渲染出来的模型拆开看'], `
      ${p('AI-generated video invents every frame. Here every frame comes from one Blender scene, so the same moment can be rendered again as clay and mesh, or with the facial rig showing. Drag the line across her face.', 'AI 生成的视频每一帧都是“编”出来的；这里每一帧都来自同一个 Blender 场景，同一个瞬间可以再渲染成白模和网格，或者把面部骨骼点显示出来。拖动中间的线看看。')}
      ${ui.compare({ id: 'cmp-proof', label: ['Render layer', '图层'], stage: '12/5', items: [
        { tab: ['Clay + mesh', '白模 + 网格'], b: 'layers/c100.webp', a: 'layers/f100.webp', bl: ['Clay + mesh', '白模 + 网格'], al: ['Finished render', '成片'], alt: ['Frame 100: clay and mesh against the finished render', '第 100 帧：白模网格与成片对比'], desc: ['Frame 100, rendered twice from the same scene and light: once finished, once as clay with its mesh.', '第 100 帧：同一个场景、同一套灯光渲染两遍，一遍是成片，一遍是白模加网格。'] },
        { tab: ['Facial joints', '面部关节点'], b: 'layers/j225.webp', a: 'layers/f225.webp', bl: ['248 facial joints', '248 个面部关节点'], al: ['Finished render', '成片'], alt: ['Frame 225: the facial rig against the finished render', '第 225 帧：面部骨骼点与成片对比'], desc: ['Frame 225: the facial rig, 248 bone points, coloured by how far each one moves.', '第 225 帧：面部骨骼，248 个点，按运动幅度着色。'] }] })}`)}

    ${panamIssues(t, A)}

    ${sec('still', ['8K still', '8K 单帧'], '', `
      ${fig('still-8k', ['Frame 208, rendered in Cycles at 8K (7680 × 4320) and reduced here', '第 208 帧，Cycles 8K 渲染（7680 × 4320），网页上为缩小版'])}`)}
  </article>${scripts}`;
  return document('Yifan Zhu | Panam — Character Close-up', body);
}

export function renderCyberSurgery(t, document) {
  const A = 'assets/projects/cyber-surgery/';
  const { film, sec, p, list, tldr, index, ui } = kit(t, A);
  const cam = (img, tab, desc) => ({ img, tab, desc, alt: desc });
  const body = `<article class="full-case single-project am-case dr fx"><a class="back-link" href="work.html">${t('Back to All Work', '返回全部作品')}</a>
    <section class="case-head am-head fx-head">${film('film', ['Final cut · 16.6 s. Finished render, clay and mesh, cut to the beat; the mesh is on the hand only. Submitted to Bilibili, Dec 2026.', '成片 · 16.6 秒。成片、白模、网格卡点切换，网格只加在手上。2026 年 12 月投稿 B 站。'], { scope: true, autoplay: false })}<div class="fx-intro"><p class="eyebrow">${t('3D animation · AI-driven Blender · Cycles · Dec 2026', '三维动画 · AI 驱动 Blender · Cycles · 2026 年 12 月')}</p>
      <h1>${t('Cyberpunk 2077 — Implant Surgery', '2077 义体手术')}</h1>
      <p>${t('An implant surgery in the style of Cyberpunk 2077: an implant set into a palm, four robotic arms taking turns, welding sparks. I directed Claude to build and animate it in Blender through scripts. The film cuts between the finished render, clay and mesh to show how precise it is.', '还原一段《赛博朋克2077》风格的义体植入手术：手掌植入体、四个机械臂轮流作业、焊接火花。我让 Claude 写脚本驱动 Blender 完成建模和动画。成片、白模、网格交替切换，展示它的精度。')}</p>
      <p class="fx-quote">${t('Making 3D with AI is not the hard part. Precision is.', 'AI 做 3D 不难，难的是精度。')}</p>
      <p class="i2e-note"><span>${disclaimer(t)}</span> <span>${t('The music comes from a TikTok reference video.', '配乐取自一段 TikTok 参考视频。')}</span></p></div></section>
    ${tldr([[role, ...roleText],
      [['Made with', '工具'], 'Blender · Cycles · Claude Fable 5.2, with Claude Opus 5.5 for part of it', 'Blender · Cycles · 主要用 Claude Fable 5.2，部分用 Claude Opus 5.5'],
      [['Output', '产出'], 'A 1080p film, a clay and mesh breakdown, several camera set-ups', '1080p 成片、白模网格拆解、多个机位'],
      [['The hard part', '难点'], 'Tools held about 1 cm from the hand, welding point by point along the circuit lines in the palm', '工具始终离手约 1 cm，沿掌心电路纹路逐点焊接']])}
    ${index([['how', how], ['operate', ['Try it', '亲手试试']], ['layers', ['Three layers', '三层拆解']], ['precision', ['Precision', '精度']], ['challenges', ['Challenges', '遇到的问题']], ['cameras', ['Cameras', '机位']]])}

    ${sec('how', how, howTitle, `
      ${p(...howIntro)}
      ${ui.loop({
        steps: [
          { me: true, who: me, title: ['Brief', '提要求'], text: ['Say what it should do: how the hand lies, how the arms move, how close the tools come.', '说清楚要什么：手怎么摆，机械臂怎么动，工具离手多近。'] },
          { who: ['Claude', 'Claude'], title: ['Writing scripts', '写脚本'], text: ['Claude writes Python scripts that build the hand, the four arms and their motion in Blender.', 'Claude 写 Python 脚本，在 Blender 里搭手、四个机械臂和它们的动作。'] },
          render,
          { me: true, who: me, title: ['Check', '检查'], text: ['Through the camera, then from the side and from below, finger by finger. I point out what’s wrong, often with a screenshot.', '先看镜头，再从侧面、低角度逐根手指看；指出哪里不对，常常直接截图发过去。'] }],
        back,
        count: ['The machine rhythm took 6 versions and the edit 9. The hand was checked finger by finger from 12 angles, and after the implant fix all 893 frames were rendered again.', '机器节奏改了 6 版，剪辑改了 9 版；手是一根根手指单独切出来、环绕 12 个角度检查的；植入体修好后，整片 893 帧全部重渲。']
      })}`)}

    ${sec('operate', ['Try it', '亲手试试'], ['Hold to run the surgery', '按住，让机械臂开始手术'], `
      ${p('This is the first full render: the original camera angle in warm light, rendered in Cycles, with the camera held still for 5 seconds. Hold the button and the arms weld along the palm; let go and they stop.', '这是最早正式渲染的那一版：原机位、黄光，Cycles 渲染，镜头固定不动，一共 5 秒。按住按钮，机械臂沿着掌心焊接；松开就停。')}
      <div class="fx-op" data-op="${A}op/" data-frames="75" data-phases="0,75">
        <canvas class="fx-op-canvas" aria-hidden="true"></canvas>
        <div class="fx-op-hud" aria-hidden="true"><span class="fx-op-tag">${t('Surgical unit · 4 arms', '手术单元 · 4 个机械臂')}</span><span class="fx-op-phase" data-op-phase>${t('Standby', '待命')}</span><span class="fx-op-read">${t('Tool to palm ≈ 1 cm', '工具离掌心 ≈ 1 cm')}</span><span class="fx-op-pct" data-op-pct>0%</span><span class="fx-op-bar"><i data-op-bar></i></span></div>
        <button type="button" class="fx-op-btn" data-op-btn>${t('Hold to operate', '按住施术')}</button>
        <p class="fx-op-live" role="status" aria-live="polite" data-op-live></p>
      </div>`)}

    ${sec('layers', ['Three layers', '三层拆解'], ['Finished render, clay, mesh', '成片、白模、网格'], `
      ${p('The three layers are rendered separately from one scene and one camera, so the edit can cut between them on the beat without anything shifting. Drag the line: underneath is the same frame.', '三层从同一个场景、同一个机位分别渲染，剪辑时卡点切换，画面不会有任何错位。拖动中间的线：底下是同一帧。')}
      ${ui.compare({ id: 'cmp-layers', label: ['Render layer', '图层'], stage: '16/9', items: [
        { tab: ['Clay', '白模'], b: 'layers/clay.webp', a: 'layers/final.webp', bl: ['Clay', '白模'], al: ['Finished render', '成片'], alt: ['Frame 115: clay against the finished render', '第 115 帧：白模与成片对比'], desc: ['Frame 115, original camera.', '第 115 帧，原机位。'] },
        { tab: ['Mesh', '网格'], b: 'layers/mesh.webp', a: 'layers/final.webp', bl: ['Mesh', '网格'], al: ['Finished render', '成片'], alt: ['Frame 115: mesh against the finished render', '第 115 帧：网格与成片对比'], desc: ['Frame 115, original camera.', '第 115 帧，原机位。'] }] })}
      ${film('breakdown', ['Clay and mesh breakdown · 5 s', '白模 + 网格拆解 · 5 秒'])}`)}

    ${sec('precision', ['Precision', '精度'], ['Where the precision is', '精度在哪里'], list([
      [['The hand', '手部'], 'Natural finger poses, breathing and small twitches, and a real nail material.', '手指的自然姿态、呼吸和细微抽动，真实的指甲材质。'],
      [['Four arms', '四个机械臂'], 'They work in a fixed rhythm, one after another: slide in, turn, extend, weld, retract. The tool stays about 1 cm from the hand and welds point by point along the circuit lines in the palm.', '按固定节奏轮流作业：滑动、转向、伸出、焊接、收回。工具始终离手约 1 cm，沿掌心电路纹路逐点焊接。'],
      [['Sparks', '火花'], 'Modelled on real welding sparks: fine orange-red particles, high saturation, low brightness.', '参考真实焊接火花：高饱和、低亮度的橙红细粒。'],
      [['Render layers', '渲染分层'], 'Finished render, clay and mesh rendered as three separate layers.', '成片、白模、网格三层分别渲染。'],
      [['Edit', '剪辑'], 'Cut to the rhythm of a reference video.', '按参考视频的节奏卡点剪辑。']]))}

    ${surgeryIssues(t, A)}

    ${sec('cameras', ['Cameras', '机位'], ['One scene, eight camera set-ups', '一个场景，八个机位'], `
      ${p('The original angle, the same angle turned 50° in blue light, and six more set-ups with their own lens and light. Pick one to look through it.', '原机位、右转 50° 的蓝光版本，再加六个各有镜头焦段和灯光的机位。点一个看看。')}
      ${ui.compare({ id: 'cmp-cams', label: ['Camera set-up', '机位'], hint: false, stage: '16/9', items: [
        cam('layers/final.webp', ['Original camera', '原机位'], ['Original camera · warm light · frame 115', '原机位 · 黄光 · 第 115 帧']),
        cam('cams/blue.webp', ['Turned 50°', '右转 50°'], ['The original camera turned 50° right · blue light', '原机位右转 50° · 蓝光']),
        cam('cams/a-six.webp', ['A · Palm macro', 'A · 掌心微距'], ['A · pushing in on the palm, macro · blue light · 85 mm', 'A · 掌心微距推近 · 蓝光 · 85mm']),
        cam('cams/b-six.webp', ['B · Top-down turn', 'B · 俯拍旋转'], ['B · top-down, turning slowly · warm light · 32 mm', 'B · 俯拍缓慢旋转 · 黄光 · 32mm']),
        cam('cams/c-six.webp', ['C · Low side', 'C · 侧面低角'], ['C · low angle from the side · warm light · 50 mm', 'C · 侧面低角度 · 黄光 · 50mm']),
        cam('cams/d-six.webp', ['D · Up at the ring', 'D · 仰拍机械环'], ['D · from the fingertips, looking up at the machine ring · blue light · 28 mm', 'D · 指尖方向仰拍机械环 · 蓝光 · 28mm']),
        cam('cams/e-six.webp', ['E · Orbit', 'E · 绕手环绕'], ['E · orbiting the hand, 60° · blue light · 40 mm', 'E · 绕手环绕 60° · 蓝光 · 40mm']),
        cam('cams/f-six.webp', ['F · Over the wrist', 'F · 手腕上方'], ['F · pushing in from above the wrist · warm light · 50 mm', 'F · 手腕上方推近 · 黄光 · 50mm'])] })}`)}
  </article><canvas class="fx-orbit" data-orbit="${A}orbit/" data-frames="138" aria-hidden="true"></canvas><div class="fx-orbit-shade" aria-hidden="true"></div>${scripts}<script src="scripts/orbit-bg.js" defer></script><script src="scripts/hold-op.js" defer></script>`;
  return document('Yifan Zhu | Cyberpunk 2077 — Implant Surgery', body);
}

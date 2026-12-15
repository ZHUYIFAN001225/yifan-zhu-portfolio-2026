// "Challenges" sections for the two Cyberpunk 2077 fan pieces.
// Content comes from the author's own project record: problem → cause → steps → result → what the author said.
// Quotes are the author's words at the time; the English page shows a translation, marked as such.

function parts(t, A) {
  const fig = (src, en, zh, cls = '') => `<figure class="dr-fig fx-shot ${cls}" data-zoom><img src="${A}${src}" alt="${t(en, zh)}" loading="lazy" decoding="async" /><figcaption>${t(en, zh)}</figcaption></figure>`;
  const vid = (src, en, zh) => `<figure class="i2e-video fx-shot fx-shot-video"><video src="${A}${src}.mp4" poster="${A}${src}.jpg" muted loop playsinline autoplay preload="metadata" aria-label="${t(en, zh)}"></video><figcaption>${t(en, zh)}</figcaption></figure>`;
  const row = (label, items, cls = '') => `<div class="fx-issue-row"><p class="fx-issue-tag">${t(...label)}</p><div class="fx-shots ${cls}">${items.join('')}</div></div>`;
  const issue = ({ n, title, problem, cause, steps, result, quotes, media }) => `
      <article class="fx-issue">
        <h3><span class="fx-issue-n">${n}</span>${t(...title)}</h3>
        <dl class="fx-issue-dl">
          <div><dt>${t('Problem', '问题')}</dt><dd>${problem.map(x => `<p>${t(...x)}</p>`).join('')}</dd></div>
          ${cause ? `<div><dt>${t('Cause', '原因')}</dt><dd>${cause.map(x => `<p>${t(...x)}</p>`).join('')}</dd></div>` : ''}
          <div><dt>${t('How it was fixed', '怎么一步步改的')}</dt><dd><ol>${steps.map(x => `<li>${t(...x)}</li>`).join('')}</ol></dd></div>
          <div><dt>${t('Result', '最终效果')}</dt><dd><p>${t(...result)}</p></dd></div>
        </dl>
        <blockquote class="fx-issue-quote"><p class="fx-issue-tag">${t('What I said at the time (translated from Chinese)', '我当时的原话')}</p>${quotes.map(([en, zh]) => `<p>${t(`“${en}”`, `“${zh}”`)}</p>`).join('')}</blockquote>
        ${media}
      </article>`;
  return { fig, vid, row, issue };
}

const before = ['Before: the problems I circled at the time', '修复前：我当时圈出的问题'];
const compare = ['Before and after', '修复前后'];

export function surgeryIssues(t, A) {
  const { fig, vid, row, issue } = parts(t, A);
  return `<section class="case-section fx-issues" id="challenges"><div class="case-label">${t('Challenges', '遇到的问题')}</div><div class="case-content">
      <h2>${t('What was hard, and how it got fixed', '难在哪里，怎么解决的')}</h2>
      <p>${t('23–26 Nov 2026: the model, the hand and the machine. 9–15 Dec: multi-camera Cycles renders and the edit. The machine rhythm went through 6 versions and the edit through 9; after the implant fix the whole film, 893 frames, was rendered again.', '2026 年 11 月 23 日到 26 日做模型、手和机器；12 月 9 日到 15 日做多机位 Cycles 渲染和剪辑。机器节奏改了 6 版，剪辑改了 9 版，植入体修好后整片 893 帧全部重渲。')}</p>
      ${issue({
        n: '01',
        title: ['Fingers bending out of shape (the one changed most)', '手指变形、畸形（改得最多的一个）'],
        problem: [['When a finger bent, the back of it caved in at the knuckle, the pad bulged, and the thumb twisted like a snake. It did not always show through the camera, but from a low angle it was obvious.', '手指一弯，指背在指节处凹进去，指肚鼓起来，大拇指扭得像蛇。从镜头里不一定看得出来，换到低角度就很明显。']],
        cause: [
          ['The first guesses were wrong: first that the bend direction was miscalculated (the game skeleton’s axis runs across the finger), then that the helper bones at the knuckles were not following.', '前几次都判断错了：先以为是弯曲方向算错了（游戏骨骼的轴是横着穿过手指的），又以为是指节上的辅助骨没跟着动。'],
          ['The real cause: the model’s bind pose is already slightly curled. My pose straightened the fingers past it, which is the same as bending them backwards. The script also shifted bones by 2–11 mm.', '根本原因：模型的绑定原形本来就是自然微弯的，我的姿势把手指掰得比原形还直，等于反向折了；脚本还把骨头平移了 2–11 mm。']],
        steps: [
          ['Adjusted how much each joint bends.', '调整每个关节的弯曲比例。'],
          ['Tried rebinding the weights and Corrective Smooth. Neither helped.', '试了重绑权重和 Corrective Smooth，都没用。'],
          ['Made the helper bones follow, which doubled the bend.', '让辅助骨跟着动，结果叠加了两倍。'],
          ['Fixed the thumb press-down angle, which stacked up every time the script ran.', '修正拇指下压角度每跑一次就叠加的问题。'],
          ['Returned the four fingers and thumb to the model’s own shape, pressing the thumb down only 12° at its base.', '最终让四指和拇指回到模型原形，拇指只在根部下压 12 度。'],
          ['Changed how it was checked: from looking only through the camera to cutting out each finger in side view and orbiting 12 angles.', '检查方法从“只看镜头”改成单独切出每根手指的侧面，再环绕 12 个角度看。']],
        result: ['On 25 Nov 2026 the hand was confirmed fixed. From then on, no change touched it again.', '2026 年 11 月 25 日确认手修好了，之后所有改动都不再动这只手。'],
        quotes: [
          ['The thumb is definitely wrong. Look, it’s twisted. That’s not a normal person’s hand.', '手大拇指这一块绝对不对，你自己看都扭曲了，这绝对不是个正常人的手。'],
          ['The flesh has come away from the bone, it’s all deformed.', '这肉都跟骨头脱离，都变形了'],
          ['The thumb reacts now, but you need to fix the fingers, they’re all deformed.', '大拇指是有反应了但是你需要修正指头，全畸形了']],
        media: row(before, [
          fig('issues/p1-thumb.webp', 'Thumb twisted, 24 Nov', '大拇指扭曲，11 月 24 日'),
          fig('issues/p1-fingers.webp', 'Fingers deformed, 24 Nov', '手指畸形，11 月 24 日'),
          fig('issues/p1-all.webp', 'All fingers deformed, 25 Nov', '手指全畸形，11 月 25 日')]) +
          row(compare, [fig('issues/p1-compare.webp', 'Frame 108, same camera, three angles: top row before, bottom row after', '第 108 帧，同一机位、三个角度：上排修复前，下排修复后', 'fx-wide')])
      })}
      ${issue({
        n: '02',
        title: ['A hand as stiff as stone, then twitches that were wrong', '手太僵像石头，加了抽动又不对'],
        problem: [
          ['At first the hand did not move at all, like plaster.', '一开始手完全不动，像石膏。'],
          ['With twitches added, welding on the right moved the little finger, every finger moved the same amount, and the thumb did not react.', '加了抽动以后：焊右边，动的却是小拇指；每根手指动得一样大；拇指完全没反应。']],
        cause: [['The twitches were random. They ignored which nerve controls which finger and how the tendons pull on each other.', '抽动是随机加的，没考虑哪根神经管哪根手指，也没考虑肌腱怎么连带。']],
        steps: [
          ['Added only a breathing drift. It still looked like stone.', '先只加呼吸漂移，还是像石头。'],
          ['Made the finger nearest the weld point twitch.', '改成离焊点最近的手指抽动。'],
          ['Gave each finger its own sensitivity, and made the thumb react too.', '每根手指敏感度不同，拇指也要有反应。'],
          ['Followed nerve and tendon anatomy: index finger and thumb move almost on their own; middle, ring and little fingers pull on each other; fingers return slowly when released; the forearm muscle bulges with them.', '参考神经和肌腱解剖：食指、拇指基本独立，中指、无名指、小指互相牵连；松开时慢慢回位；前臂肌肉跟着鼓起。']],
        result: ['The third version of the twitches was kept. Later, when the machine rhythm changed, the machine was made to fit the hand.', '保留第 3 版抽动；后面改机器节奏时，也让机器去配合手。'],
        quotes: [
          ['The hand needs to feel alive, otherwise it looks like a model, like stone.', '这个手还是得有点活人的感觉要不然像是一个模型石头一样'],
          ['If the welder is working on the right, my little finger can’t be the one moving.', '它不可能就是说我焊枪在右侧打，然后我的小拇指在动'],
          ['You could look at nerve control and tendon anatomy for reference.', '你可以往这个神经控制跟肌腱解剖学去参考一些相关的东西。']],
        media: row(['Motion previews from 25 Nov, 5 s each', '11 月 25 日的动作预览，各 5 秒'], [
          vid('issues/p2-relaxed', 'Relaxed version', '放松版'),
          vid('issues/p2-twitch', 'Twitch version', '抽动版')], 'fx-two')
      })}
      ${issue({
        n: '03',
        title: ['The machine: passing through the hand, too close or too far, wrong rhythm', '机器穿模、离手太近或太远、节奏不对'],
        problem: [
          ['A tool tip went into a finger, with a black “laser line” and two small balls.', '工具头插进手指里，还有一根黑色“激光线”和两个小球。'],
          ['Hovering instead, the tools were too far away. Some arms did not aim at the hand, some did not work, and the rhythm swung between chaotic and rigid.', '改成悬停后又离得太远；机械臂有的不对准手，有的不工作；节奏一会儿太乱，一会儿太死板。']],
        steps: [
          ['Distance: set the tools about 1 cm from the hand and checked every part so none passes through.', '距离：最终定在工具离手约 1 cm，并检查每个零件，确保都不穿模。'],
          ['Laser: removed the solid laser line, keeping only a point of light on the skin.', '激光：删掉实体激光线，只留皮肤上的一点光。'],
          ['Rhythm: six versions, v3 to v8. Finally measured the reference video frame by frame: a tool moves to a new spot in about 4 frames and welds about every 6 frames, “fast and orderly”.', '节奏：改了 v3–v8 共 6 版。最后对照参考视频逐帧测量，工具约 4 帧移到新位置，约每 6 帧焊一次，“快而有序”。'],
          ['Aim: welds go point by point along the circuit lines in the palm, and the tip that was not working was added back, so all 4 tips work.', '对准：沿掌心电路纹路逐点焊接，并补上了原本不工作的焊头，最后 4 个焊头都在工作。']],
        result: ['In the final film the tools work close to the palm without touching it.', '成片里工具贴近掌心作业，但不碰到手。'],
        quotes: [
          ['No passing through. This is passing through, and the machine runs too fast.', '不要穿模，你这个都穿模了，然后机器运转的太快了'],
          ['Never let the metal, the machine, touch the hand… this has gone right in.', '千万不要让这个铁这个机器碰到人的手……你这已经完全都插进去了'],
          ['Now the machine is too far from the hand… but don’t let it pass through.', '你这个现在机器离手的这个距离太远了……但是你不要穿模。']],
        media: row(before, [
          fig('issues/p3-into.webp', 'Tool inside a finger', '工具插进手指，穿模'),
          fig('issues/p3-laser.webp', 'Black laser line and two balls', '黑色激光线和两个小球'),
          fig('issues/p3-aim.webp', 'Tool not aimed at the hand', '工具没对准手'),
          fig('issues/p3-idle.webp', 'An arm not working', '机械臂没工作')]) +
          row(['After: the final film', '修复后：成片'], [
            fig('issues/p3-after-a.webp', 'Tools welding just above the palm', '工具在掌心上方焊接'),
            fig('issues/p3-after-b.webp', 'A tool working along the implant', '工具沿植入体作业')], 'fx-two')
      })}
      ${issue({
        n: '04',
        title: ['The palm implant kept flickering', '掌心植入体一直闪烁'],
        problem: [['The circuit pattern on the palm and thumb changed every frame and kept flickering; the thumb part looked as if it had come loose.', '掌心和拇指上的电路纹路每帧都在变、一直闪，拇指那块看起来还像“脱开了”。']],
        cause: [
          ['The first guess was wrong: a shallow depth of field and too few samples. Changing the aperture did not fix it.', '第一次判断错了，以为是景深太浅、采样不够，改了光圈也没好。'],
          ['The real cause: the circuit decal has two layers that almost exactly overlap, and which one is on top changed from frame to frame. The thumb looked loose because the shallow depth of field blurred its tip until it was half transparent.', '真正的原因：电路贴片有两层，几乎完全重合，每帧谁盖在上面都不一样。拇指“脱开”是因为景深太浅，拇指尖被虚化成了半透明。']],
        steps: [
          ['Measured the decal position frame by frame, ruling out a moving decal.', '逐帧测量贴片位置，排除了“贴片在移动”。'],
          ['Raised the circuit layer 0.3 mm so it always sits on top.', '把电路那层抬高 0.3 mm，固定盖在上面。'],
          ['Set the aperture to f/10 everywhere.', '光圈统一改成 f/10。'],
          ['Rendered all 893 frames again, about 3 hours.', '全部重渲 893 帧，约 3 小时。']],
        result: ['The flicker is essentially gone and the thumb is sharp.', '闪烁基本消失，拇指清楚了。'],
        quotes: [
          ['It keeps flickering, and look, it seems to have come away from the thumb.', '它又不停的在闪烁，然后同时就是你看它好像跟大拇指有点脱离了大拇指'],
          ['Other shots seem to have it too. Check them all; don’t let that flicker appear.', '好像别的片段也有。你最好都去检查一下，不要出现那种闪烁。']],
        media: row(before, [fig('issues/p4-flicker.webp', 'Thumb implant flickering and looking loose, 13 Dec', '拇指植入体闪烁、像脱开，12 月 13 日')], 'fx-one') +
          row(compare, [
            vid('issues/p4-implant', 'Palm implant, zoomed in', '掌心植入体，放大'),
            vid('issues/p4-thumb', 'Thumb implant, zoomed in', '拇指植入体，放大')], 'fx-two')
      })}
      <p class="fx-issues-sum">${t('AI can put up the model, animation and lighting quickly. The hard part is precision that holds up outside the camera view: a hand that survives being checked finger by finger from the side and from below.', 'AI 能很快把模型、动画、灯光搭出来，难的是“在镜头之外也成立”的精度：一只手要经得起从侧面、低角度逐根手指去看。')}</p>
    </div></section>`;
}

export function panamIssues(t, A) {
  const { fig, row, issue } = parts(t, A);
  const card = (title, body, quote, shot, comp) => `<article class="fx-issue fx-issue-card"><h3>${t(...title)}</h3>${body.map(x => `<p>${t(...x)}</p>`).join('')}<blockquote class="fx-issue-quote"><p class="fx-issue-tag">${t('What I said at the time (translated from Chinese)', '我当时的原话')}</p><p>${t(`“${quote[0]}”`, `“${quote[1]}”`)}</p></blockquote><div class="fx-shots fx-card-shots">${shot}${comp}</div></article>`;
  return `<section class="case-section fx-issues" id="challenges"><div class="case-label">${t('Challenges', '遇到的问题')}</div><div class="case-content">
      <h2>${t('What was hard, and how it got fixed', '难在哪里，怎么解决的')}</h2>
      <p>${t('20 Nov to 1 Dec 2026. Recreating the shot alone went to about version 24. After that the expression was matched to six different reference videos in turn, and the film was rendered in Cycles at 4K three times.', '2026 年 11 月 20 日到 12 月 1 日。光是还原镜头就改到约第 24 版；之后表情先后换了 6 条参考视频，最后用 Cycles 4K 重渲了 3 版。')}</p>
      ${issue({
        n: '01',
        title: ['Mouth and face out of shape: an ape-like profile, a smile that wasn’t her, a cracked neck', '嘴型和模型变形：侧面像猩猩、笑不像本人、脖子裂开'],
        problem: [
          ['The lips twitched wildly, a smile appeared all at once, and the tongue suddenly poked out.', '嘴唇疯狂抽动，突然一下笑出来，舌头一下吐出来。'],
          ['From the front it looked normal; from the side the mouth jutted out like an ape’s.', '正面看正常，侧面看嘴往前突得像猩猩。'],
          ['Her smile did not look like Panam, with two yellow scratch-like lines from nose to mouth corners. The neck had a black line like a crack, and the tendons at the front were twisted.', '笑起来不像帕南本人，鼻翼到嘴角出现两道像划痕的黄线；脖子上有黑线像裂开，脖子前面的筋扭曲。']],
        cause: [
          ['Twitching: the expression was forced to match frame by frame, with no smoothing.', '抽动：表情是逐帧硬对齐的，没做平滑。'],
          ['Ape profile: the pout pushed the lips 10 mm forward.', '侧面像猩猩：噘嘴时把嘴唇往前推了 10 mm。'],
          ['Not her: mouth width and teeth showing were copied straight from the person in the reference video.', '不像本人：嘴宽、露齿都照搬了参考视频里那个人的数值。'],
          ['Scratches: once the cheeks lifted, their side facing away from the light went dark.', '划痕：脸颊隆起后，背光的那一面变黑。'],
          ['Black neck line: neck smoothing pulled the skin inwards and the surface layer floated off it.', '脖子黑线：脖子平滑把皮肤往里拉，表层浮了起来。']],
        steps: [
          ['Smoothed the whole expression as curves, with 11 rounds of closed-loop calibration.', '把整段表情当成曲线去平滑，做了 11 轮闭环校准。'],
          ['Cut the pout from 10 mm to 6 mm, and checked from the side every time after that.', '噘嘴前推从 10 mm 改到 6 mm，以后每次都从侧面检查。'],
          ['Kept the lifted mouth corners in the smile, but cut the sideways stretch to 0.3×.', '笑的时候保留嘴角上扬，往两边拉宽降到 0.3 倍。'],
          ['Removed the “scratches” with wider lip smoothing.', '用更大范围的唇部平滑去掉“划痕”。'],
          ['Turned neck smoothing off, and the black line went away.', '关掉脖子平滑，黑线就消失了。']],
        result: ['What I took from it: copy the reference’s feeling, but keep the character’s own range of movement; and always step away from the camera view and check from the side.', '收获：模仿参考视频的“神态”，但动作幅度要保持角色自己的；每次都离开镜头视角，从侧面检查。'],
        quotes: [
          ['Her lips are twitching like crazy… then suddenly she smiles, and the tongue pops out in an instant.', '他这个嘴唇在疯狂的抽动……突然一下就笑了，然后那个舌头也是突然一瞬间就吐出来了'],
          ['From the front, the camera view, the mouth looks normal, so why does it look like this from the side? That’s not a human mouth any more, it’s like an ape’s.', '他嘴巴正面就是摄像机视角看很正常，但是为什么侧面看直接成这个样子了？都不是人的嘴巴了，跟猩猩一样的。'],
          ['I don’t know why, but her smile is strange. It doesn’t really look like her any more.', '我不知道为什么你这个笑起来就很奇怪，都感觉不太像他原先的本人了。']],
        media: row(before, [
          fig('issues/p5-side.webp', 'Mouth jutting out in side view', '侧面嘴突出像猩猩'),
          fig('issues/p5-lines.webp', 'Smile lines like scratches', '笑纹像划痕'),
          fig('issues/p5-neck.webp', 'Black line and twisted tendons at the neck', '脖子黑线和筋扭曲')]) +
          row(compare, [
            fig('issues/p5-pout.webp', 'Frame 0, pout in side view: 10 mm before, 6 mm after', '第 0 帧噘嘴侧面：修复前 10 mm，修复后 6 mm', 'fx-wide'),
            fig('issues/p5-chin.webp', 'Frame 250: the black band under the chin', '第 250 帧：下巴下面的黑带', 'fx-wide'),
            fig('issues/p5-fold.webp', 'The neck fold', '脖子折痕', 'fx-wide'),
            fig('issues/p5-smile.webp', 'Smile lines', '笑纹', 'fx-tall')], 'fx-stack')
      })}
      <div class="fx-issue-cards">
      ${card(['Eye whites glowing in shadow', '眼白发亮'],
        [['In the dark, the eye whites were too bright, as if painted on. The light added for the eyes was also lighting the eyeballs.', '暗处眼白太亮，像 P 上去的。原因是补眼睛的灯也照亮了眼球。'],
         ['Two rounds of fixes in post still looked wrong. In the end it was solved in the render: the eyeballs receive only half of the fill light.', '后期修了两轮都不自然，最后在渲染里解决：眼球只受一半的补光。']],
        ['Like the whites of her eyes were photoshopped on separately.', '像是他的眼白眼就是单独就是 P 出来的那种'],
        fig('issues/x-eyes-shot.webp', 'Before, 29 Nov', '修复前，11 月 29 日'),
        fig('issues/x-eyes.webp', 'Before and after', '修复前后', 'fx-wide'))}
      ${card(['A black shadow above the brow', '眉上黑影'],
        [['In Cycles the hair cards blocked the key light completely, leaving a hard black bar above the eyebrow. Shadow rays were set to pass 80% through the hair, and the shot was rendered again.', '头发面片在 Cycles 里完全挡住了主光，眉毛上方出现一条硬黑条。改成让阴影光线透过 80% 后重渲。']],
        ['Are you sure this shadow is this black? It’s a bit fake.', '你确定他这块影子黑成这个样子了吗？这有点假了吧'],
        fig('issues/x-brow-shot.webp', 'Before, 30 Nov', '修复前，11 月 30 日'),
        fig('issues/x-brow.webp', 'Frame 189, before and after', '第 189 帧，修复前后', 'fx-wide'))}
      </div>
      <p class="fx-issues-sum">${t('AI can put up the model, animation and lighting quickly. The hard part is precision that holds up outside the camera view: a face that has the reference’s feeling and still looks like her.', 'AI 能很快把模型、动画、灯光搭出来，难的是“在镜头之外也成立”的精度：一张脸要既有参考的神态，又仍然像她本人。')}</p>
    </div></section>`;
}

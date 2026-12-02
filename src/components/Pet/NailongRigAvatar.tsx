import React, { useId, memo } from 'react'

/**
 * Q 版奶龙小头像 SVG 组件（严格贴合 3D 原画：圆润蛋形明黄头部 + 宽眼距抹茶绿眼眶 + 憨萌微笑 + 微露奶油肚皮）
 * 适用于边缘隐藏胶囊、气泡标题、AI 对话头像等小尺寸精致展示场景
 */
export function NailongChibiHead({
  className = 'w-5 h-5',
  withWhiteRim = false,
  title = '奶龙',
  decorative = false,
}: {
  className?: string
  withWhiteRim?: boolean
  title?: string
  decorative?: boolean
}) {
  const uid = useId().replace(/:/g, '')
  const bodyGradId = `nl-head-body-${uid}`
  const eyeGradId = `nl-head-eye-${uid}`
  const bellyGradId = `nl-head-belly-${uid}`
  const headPath =
    'M 32 7.5 C 43 7.5, 50 15.5, 53.5 28 C 57.2 41, 52.5 54.5, 32 55.5 C 11.5 54.5, 6.8 41, 10.5 28 C 14 15.5, 21 7.5, 32 7.5 Z'

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <defs>
        <radialGradient id={bodyGradId} cx="42%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF694" />
          <stop offset="48%" stopColor="#FFE033" />
          <stop offset="100%" stopColor="#F2AD00" />
        </radialGradient>
        <radialGradient id={eyeGradId} cx="42%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#C8F5A0" />
          <stop offset="60%" stopColor="#8FD468" />
          <stop offset="100%" stopColor="#5FA840" />
        </radialGradient>
        <linearGradient id={bellyGradId} x1="32" y1="44" x2="32" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="100%" stopColor="#FCE9B3" />
        </linearGradient>
      </defs>

      {/* 贴纸感奶油白外圈描边，防止在黄色按钮底色中边缘融合 */}
      {withWhiteRim && (
        <path
          d={headPath}
          stroke="#FFFDF7"
          strokeWidth="7"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}

      {/* 奶龙圆润亮黄色蛋形头部轮廓 */}
      <path
        d={headPath}
        fill={`url(#${bodyGradId})`}
        stroke="#9A5B13"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* 下部微露招牌浅奶油色圆肚皮弧影 */}
      <path
        d="M 18 49.5 C 22 44.8, 42 44.8, 46 49.5 C 42 53.5, 37.5 54.6, 32 54.6 C 26.5 54.6, 22 53.5, 18 49.5 Z"
        fill={`url(#${bellyGradId})`}
        fillOpacity="0.9"
      />

      {/* 头顶 Q 弹柔和反光 */}
      <ellipse
        cx="27"
        cy="13.5"
        rx="7.5"
        ry="2.6"
        transform="rotate(-10 27 13.5)"
        fill="#FFFDE7"
        fillOpacity="0.7"
      />

      {/* 左眼：宽眼距、柔和鹅蛋圆抹茶绿眼眶 + 乌黑圆瞳 + 双高光 */}
      <ellipse
        cx="20.8"
        cy="23.5"
        rx="6.1"
        ry="6.5"
        fill={`url(#${eyeGradId})`}
        stroke="#4D8A34"
        strokeWidth="0.9"
      />
      <circle cx="21" cy="23.8" r="3.9" fill="#141416" />
      <circle cx="22.4" cy="22.1" r="1.45" fill="#FFFFFF" />
      <circle cx="19.6" cy="25.2" r="0.65" fill="#FFFFFF" fillOpacity="0.7" />

      {/* 右眼：宽眼距、柔和鹅蛋圆抹茶绿眼眶 + 乌黑圆瞳 + 双高光 */}
      <ellipse
        cx="43.2"
        cy="23.5"
        rx="6.1"
        ry="6.5"
        fill={`url(#${eyeGradId})`}
        stroke="#4D8A34"
        strokeWidth="0.9"
      />
      <circle cx="43" cy="23.8" r="3.9" fill="#141416" />
      <circle cx="44.4" cy="22.1" r="1.45" fill="#FFFFFF" />
      <circle cx="41.6" cy="25.2" r="0.65" fill="#FFFFFF" fillOpacity="0.7" />

      {/* 两颊淡淡软萌腮红 */}
      <ellipse cx="14.5" cy="33.5" rx="3.8" ry="2.1" fill="#FB7185" fillOpacity="0.32" />
      <ellipse cx="49.5" cy="33.5" rx="3.8" ry="2.1" fill="#FB7185" fillOpacity="0.32" />

      {/* 原画同款极简憨萌微弧小嘴 + 柔和下唇影 */}
      <path
        d="M 25.5 33.2 Q 32 36.2 38.5 33.2"
        stroke="#7C4A12"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 29.5 36.6 Q 32 37.8 34.5 36.6"
        stroke="#B46914"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

// ============================================================================
// 1. 类型与常量定义
// ============================================================================

export type PetMood =
  | 'idle'
  | 'happy'
  | 'derp'
  | 'eating'
  | 'focus'
  | 'sleepy'
  | 'thinking'
  | 'walking'
  | 'busy'
  | 'begging'
  | 'dancing'
  | 'dizzy'
export type HitZone = 'head' | 'belly' | 'leftArm' | 'rightArm' | null

export interface FloatingParticle {
  id: number
  text: string
  x: number
  y: number
  tx: number
  ty: number
  scale: number
}

export interface DialogueLine {
  mood: PetMood
  text: string
  subtext?: string
  audio?: string
}

export const NAILONG_DIALOGUES: Record<string, DialogueLine[]> = {
  headPat: [
    { mood: 'happy', text: '嘿嘿~ 摸头长不高啦，但能帮你把 408 大题全蒙对！', subtext: '呼噜呼噜~ 考神附体 ✨' },
    { mood: 'happy', text: '好舒服呀~ 俺的脑瓜里现在装满了泰勒展开式！', subtext: '亲密度 +10 · 心态稳如老狗' },
    { mood: 'happy', text: '再摸摸！奶龙今天把中值定理给你嚼碎了喂嘴里~', subtext: '小短手开心拍肚皮中' },
  ],
  bellyPoke: [
    { mood: 'derp', text: '噗——！别戳俺的软乎乎大肚皮，刚炫完两碗红烧肉！', subtext: 'Duang~ 肚皮弹力值 MAX' },
    { mood: 'happy', text: '哈哈哈好痒呀！再戳肚皮俺就要变成小黄球滚走咯~', subtext: '果冻物理震颤触发！' },
    { mood: 'derp', text: '嗝~ 俺这肚子里装的可不是肥肉，全是数据结构和操作系统！', subtext: '大肚皮 Q 弹回弹中' },
  ],
  feedChicken: [
    { mood: 'eating', text: '啊呜——！香迷糊了！大鸡腿配高数题，越啃越有劲！🍗', subtext: '饱食度 +25 · 腮帮子鼓鼓囊囊' },
    { mood: 'eating', text: '吧唧吧唧…太香啦！吃完这口鸡腿，陪你再刷十道真题！', subtext: '小粉舌头舔嘴角~' },
  ],
  dragLift: [
    { mood: 'derp', text: '哇啊啊——！飞起来啦！快放俺下来，肚皮要坠地啦！', subtext: '小短腿空中慌张乱蹬中...' },
  ],
  landDrop: [
    { mood: 'happy', text: '咚！平安着陆~ 幸好俺肚皮肉厚不怕摔，嘿嘿！', subtext: '触发重力墩地回弹' },
  ],
  quizStreak: [
    { mood: 'happy', text: '小天才养成记！芜湖~ 连对三题，你脑子怎么长的呀，高数408稳稳拿下！🎉', subtext: '考神附体 · 奖励大鸡腿一根' },
    { mood: 'happy', text: '芜湖！连对三题！关键时刻还得看你呀，快让奶龙蹭蹭喜气，冲鸭！💪', subtext: '答题开挂 · 状态拉满 ✨' },
  ],
  eyeCare: [
    {
      mood: 'sleepy',
      text: '👀 学了这么久，眼睛酸酸了吧！快揉揉眼睛，跟奶龙一起闭眼 20 秒、看看窗外绿植放松一下~',
      subtext: '长时间用眼警报 · 闭目远眺 20 秒 🌿',
    },
    {
      mood: 'sleepy',
      text: '呼噜噜……看屏幕太久啦，奶龙的大眼睛都快眯成一条缝啦！快眨眨眼转一转，休息两分钟再战！',
      subtext: '科学护眼 20-20-20 · 缓解视疲劳 🫧',
    },
    {
      mood: 'happy',
      text: '停一停看远方！视线移开屏幕 20 秒，保你考研眼神清澈、考场不眼花，嘿嘿~',
      subtext: '极目远眺 · 视疲劳消除中 ✨',
    },
  ],
  eyeCareDone: [
    {
      mood: 'happy',
      text: '芜湖！20 秒眼部放松完成！眼睛亮晶晶，奶龙元气满满陪你继续冲刺高分！💪',
      subtext: '视力充能完毕 · 状态拉满 ✨',
    },
  ],
  walk: [
    {
      mood: 'walking',
      text: '哒哒哒~ 俺迈开小短腿在桌面上巡逻一圈，看看你有没有偷偷走神哟！🐾',
      subtext: '奶龙巡山散步中 · 肚皮一颠一颠',
    },
  ],
  dance: [
    {
      mood: 'dancing',
      text: '芜湖~ 左扭扭右扭扭！奶龙给你跳支上岸庆功扭屁股舞，考神附体冲鸭！💃🎶',
      subtext: '魔性扭臀应援舞开启！',
    },
  ],
  busy: [
    {
      mood: 'busy',
      text: '哎呀别狂戳啦！奶龙的小脑瓜CPU要冒烟咯，快拿一根大烤鸡腿来降温！⏳🍗',
      subtext: '连戳过载 · 肚皮抗议罢工中',
    },
  ],
  beg: [
    {
      mood: 'begging',
      text: '咕噜噜……听到俺肚皮响了吗？好久没啃大烤鸡腿啦，赏一口嘛~ 🥺🍗',
      subtext: '可怜巴巴捂着扁肚皮讨食中',
    },
  ],
  dizzy: [
    {
      mood: 'dizzy',
      text: '哇啊啊别晃啦 @_@！俺眼珠子都转成蚊香啦，满屏幕都是飞舞的大鸡腿！💫',
      subtext: '天旋地转 · 晕乎乎站不稳咯',
    },
  ],
}

// ============================================================================
// 2. Web Audio 零依赖软萌合成音效引擎 (与真实原声音频双轨并发)
// ============================================================================

export function playPetSynthSound(
  type: 'boing' | 'pat' | 'nom' | 'lift' | 'land' | 'cheer' | 'dance' | 'dizzy' | 'overload',
  muted: boolean
) {
  if (muted || typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const now = ctx.currentTime
    if (type === 'boing') {
      // 戳大肚皮果冻 Q 弹音
      osc.type = 'sine'
      osc.frequency.setValueAtTime(190, now)
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.09)
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.22)
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.32)
      gain.gain.setValueAtTime(0.18, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.35)
      osc.start(now)
      osc.stop(now + 0.35)
    } else if (type === 'pat') {
      // 摸头治愈软萌音
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(380, now)
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.16)
      gain.gain.setValueAtTime(0.14, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.2)
      osc.start(now)
      osc.stop(now + 0.2)
    } else if (type === 'nom') {
      // 啃鸡腿吧唧音
      osc.type = 'sine'
      osc.frequency.setValueAtTime(300, now)
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.07)
      osc.frequency.setValueAtTime(280, now + 0.1)
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.18)
      gain.gain.setValueAtTime(0.16, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22)
      osc.start(now)
      osc.stop(now + 0.22)
    } else if (type === 'lift') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(260, now)
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.18)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.2)
      osc.start(now)
      osc.stop(now + 0.2)
    } else if (type === 'land') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(240, now)
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.15)
      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.18)
      osc.start(now)
      osc.stop(now + 0.18)
    } else if (type === 'cheer') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.setValueAtTime(554.37, now + 0.08)
      osc.frequency.setValueAtTime(659.25, now + 0.16)
      osc.frequency.setValueAtTime(880, now + 0.24)
      gain.gain.setValueAtTime(0.15, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.42)
      osc.start(now)
      osc.stop(now + 0.42)
    } else if (type === 'dance') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(523.25, now)
      osc.frequency.setValueAtTime(659.25, now + 0.09)
      osc.frequency.setValueAtTime(783.99, now + 0.18)
      osc.frequency.setValueAtTime(1046.5, now + 0.27)
      osc.frequency.setValueAtTime(783.99, now + 0.36)
      gain.gain.setValueAtTime(0.14, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.48)
      osc.start(now)
      osc.stop(now + 0.48)
    } else if (type === 'dizzy') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(620, now)
      osc.frequency.linearRampToValueAtTime(280, now + 0.12)
      osc.frequency.linearRampToValueAtTime(540, now + 0.24)
      osc.frequency.linearRampToValueAtTime(220, now + 0.38)
      gain.gain.setValueAtTime(0.15, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.42)
      osc.start(now)
      osc.stop(now + 0.42)
    } else if (type === 'overload') {
      osc.type = 'square'
      osc.frequency.setValueAtTime(330, now)
      osc.frequency.setValueAtTime(260, now + 0.1)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.24)
      osc.start(now)
      osc.stop(now + 0.24)
    }
    setTimeout(() => {
      ctx.close().catch(() => {})
    }, 500)
  } catch {
    // 忽略音频上下文限制
  }
}

// ============================================================================
// 3. 真·正版高精 3D 奶龙物理骨骼组件 (NailongRigAvatar)
//    - 采用互联网精选正版 3D 奶龙透明免抠原画素材（高饱和度、圆润3D软萌下颌、治愈憨笑）
//    - 搭载 360° 视差微倾斜、部位级触碰反馈（摸头眯眼享受 vs 戳肚皮果冻回弹）、
//      拖拽惯性摆角、落地墩地弹簧、头戴降噪律动耳机与大烤鸡腿道具
// ============================================================================

export interface NailongRigProps {
  mood: PetMood
  isSpeaking?: boolean
  isDragging?: boolean
  dragTilt?: number
  wearingHeadphones?: boolean
  holdingDrumstick?: boolean
  eyeOffset?: { x: number; y: number }
  bellyJiggle?: boolean
  headPatting?: boolean
  landingBounce?: boolean
  walkDirection?: 'left' | 'right'
  size?: number | string
  className?: string
  onZoneTrigger?: (zone: HitZone, e: React.MouseEvent) => void
}

export const NailongRigAvatar = memo(function NailongRigAvatar({
  mood,
  isSpeaking = false,
  isDragging = false,
  dragTilt = 0,
  wearingHeadphones = false,
  holdingDrumstick = false,
  eyeOffset,
  bellyJiggle = false,
  headPatting = false,
  landingBounce = false,
  walkDirection = 'left',
  size = '100%',
  className = '',
  onZoneTrigger,
}: NailongRigProps) {
  // 根据情绪状态选择对应的正版 3D 高清免抠贴图 (WebP 极速加载版)
  const imageSrc = isDragging
    ? '/pets/nailong_drag.webp'
    : mood === 'walking'
    ? '/pets/nailong_wave.webp'
    : mood === 'dancing' || headPatting || mood === 'happy'
    ? '/pets/nailong_happy.webp'
    : bellyJiggle || mood === 'derp' || mood === 'busy' || mood === 'dizzy'
    ? '/pets/nailong_derp.webp'
    : mood === 'focus' || mood === 'thinking'
    ? '/pets/nailong_focus.webp'
    : mood === 'sleepy' || mood === 'begging'
    ? '/pets/nailong_sleepy.webp'
    : mood === 'eating' || holdingDrumstick
    ? '/pets/nailong_happy.webp'
    : '/pets/nailong.webp'

  // 视差微倾斜与旋转（优先使用外部传入，未传则直接读取宿主注入的 CSS 变量，实现零重渲染跟随）
  const lookTransform = eyeOffset
    ? `translate3d(${eyeOffset.x * 4}px, ${eyeOffset.y * 2.5}px, 0) rotate(${headPatting ? -4 : eyeOffset.x * 5}deg)`
    : `translate3d(var(--pet-look-x, 0px), var(--pet-look-y, 0px), 0) rotate(${headPatting ? '-4deg' : 'var(--pet-look-rot, 0deg)'})`
  // nailong_wave.webp 原画默认朝左迈步，向右走时水平镜像翻转
  const flipX = mood === 'walking' && walkDirection === 'right' ? -1 : 1

  // 物理动画类名
  const bodyAnimClass = isDragging
    ? 'nl-anim-dragging'
    : landingBounce
    ? 'nl-anim-land'
    : mood === 'dizzy'
    ? 'nl-anim-dizzy'
    : mood === 'dancing'
    ? 'nl-anim-dance'
    : mood === 'walking'
    ? 'nl-anim-walk'
    : bellyJiggle || mood === 'busy'
    ? 'nl-anim-belly-boing'
    : headPatting
    ? 'nl-anim-head-pat'
    : mood === 'happy' || mood === 'eating'
    ? 'nl-anim-happy-bounce'
    : mood === 'sleepy' || mood === 'begging'
    ? 'nl-anim-sleep-breathe'
    : isSpeaking
    ? 'nl-anim-speaking-bop'
    : 'nl-anim-idle-breathe'

  const containerStyle: React.CSSProperties = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
    transform: isDragging ? `rotate(${dragTilt}deg) scale(1.05)` : undefined,
    transition: isDragging ? 'transform 0.08s linear' : 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
  }

  return (
    <div
      style={containerStyle}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* 1. 底部柔和立体呼吸投影（纯 GPU 缩放，无布局重排） */}
      <div
        className="absolute bottom-1 left-1/2 w-[65%] h-[9px] rounded-full bg-amber-950/25 blur-[3px] pointer-events-none transition-transform duration-300 will-change-transform"
        style={{
          transform: `translate3d(-50%, 0, 0) scale(${isDragging ? 0.7 : bellyJiggle ? 1.15 : 1}, ${isDragging ? 0.68 : 1})`,
        }}
      />

      {/* 2. 奶龙正版 3D 免抠主体容器 (结合视差微摆与物理动画) */}
      <div
        style={{
          transform: lookTransform,
          transformOrigin: '50% 85%',
          transition: isDragging ? 'none' : 'transform 0.16s ease-out',
        }}
        className={`relative w-full h-full flex items-center justify-center will-change-transform ${bodyAnimClass}`}
      >
        <img
          src={imageSrc}
          alt="奶龙"
          draggable={false}
          decoding="async"
          style={{ transform: flipX === -1 ? 'scaleX(-1)' : undefined }}
          className="w-full h-full object-contain pointer-events-none select-none will-change-transform drop-shadow-[0_8px_16px_rgba(245,158,11,0.28)]"
        />

        {/* 3. 伴学专注耳机图层 */}
        {(wearingHeadphones || mood === 'focus') && (
          <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[82%] pointer-events-none z-10 animate-in fade-in zoom-in-95">
            <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
              <path
                d="M 12 36 C 10 6, 90 6, 88 36"
                stroke="#1E293B"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* 左耳罩 */}
              <rect x="5" y="24" width="13" height="22" rx="6.5" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
              <circle cx="11.5" cy="35" r="3" fill="#38BDF8" />
              {/* 右耳罩 */}
              <rect x="82" y="24" width="13" height="22" rx="6.5" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
              <circle cx="88.5" cy="35" r="3" fill="#38BDF8" />
            </svg>
          </div>
        )}

        {/* 4. 黄金烤鸡腿道具图层 */}
        {(holdingDrumstick || mood === 'eating') && (
          <div className="absolute bottom-[22%] right-[-4%] w-[38%] pointer-events-none z-10 animate-bounce">
            <svg viewBox="0 0 50 40" className="w-full h-full drop-shadow-md">
              <g transform="rotate(-18 25 20)">
                <rect x="28" y="18" width="16" height="5.5" rx="2.5" fill="#FEF3C7" />
                <circle cx="44" cy="18" r="4.2" fill="#FEF3C7" />
                <circle cx="44" cy="24" r="4.2" fill="#FEF3C7" />
                <ellipse cx="18" cy="21" rx="16" ry="12" fill="#D97706" />
                <ellipse cx="16" cy="18" rx="10" ry="5.5" fill="#F59E0B" />
              </g>
            </svg>
          </div>
        )}

        {/* 5. 打瞌睡鼻涕泡图层 */}
        {mood === 'sleepy' && (
          <div
            className="absolute top-[32%] right-[22%] w-6 h-6 pointer-events-none z-10"
            style={{
              animation: 'nl-snot-bubble 2.2s ease-in-out infinite',
              transformOrigin: '20% 80%',
            }}
          >
            <div className="w-full h-full rounded-full bg-sky-200/80 border-2 border-sky-400 shadow-sm relative">
              <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/90" />
            </div>
          </div>
        )}

        {/* 6. 透明分区交互热区 (覆盖在大脑袋与大白肚皮上) */}
        {onZoneTrigger && (
          <div className="absolute inset-0 pointer-events-auto">
            {/* 上半部大脑袋热区 */}
            <div
              onClick={e => {
                e.stopPropagation()
                onZoneTrigger('head', e)
              }}
              className="absolute top-0 left-0 right-0 h-[48%] cursor-pointer"
              title="摸摸奶龙大脑袋 (触发眯眼享受)"
            />
            {/* 下半部大肚皮热区 */}
            <div
              onClick={e => {
                e.stopPropagation()
                onZoneTrigger('belly', e)
              }}
              className="absolute bottom-0 left-[8%] right-[8%] h-[52%] cursor-pointer"
              title="戳戳奶龙 Q 弹大肚皮 (触发果冻回弹与大笑)"
            />
          </div>
        )}
      </div>
    </div>
  )
})

export default NailongRigAvatar

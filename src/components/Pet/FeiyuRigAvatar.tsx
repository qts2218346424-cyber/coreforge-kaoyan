import React, { useState, memo } from 'react'
import type { PetMood, HitZone, DialogueLine } from './NailongRigAvatar'

/**
 * Q 版大肥鱼（DeepSeek 二次元鲸鱼娘）真实原画大头特写头像组件
 * 直接裁切自原画立绘，100% 保留呆毛、白色蕾丝女仆发箍、鲸鱼鳍耳蝴蝶结与星光大眼
 */
export function FeiyuChibiHead({
  className = 'w-5 h-5',
  withWhiteRim = false,
  title = '大肥鱼',
  decorative = false,
}: {
  className?: string
  withWhiteRim?: boolean
  title?: string
  decorative?: boolean
}) {
  return (
    <img
      src="/pets/feiyu_head.webp?v=4"
      alt={decorative ? '' : title}
      aria-hidden={decorative ? 'true' : undefined}
      draggable={false}
      decoding="async"
      className={`${className} object-cover object-top rounded-full select-none pointer-events-none ${
        withWhiteRim
          ? 'ring-2 ring-white/95 bg-sky-100/80 shadow-xs'
          : 'drop-shadow-xs'
      }`}
    />
  )
}

// ============================================================================
// 大肥鱼（DeepSeek 二次元鲸鱼娘 · 爱吃大米饭形象）专属热梗语录库
// ============================================================================

export const FEIYU_DIALOGUES: Record<string, DialogueLine[]> = {
  headPat: [
    {
      mood: 'happy',
      text: '蓝色的尾巴不负责计算，它主要负责在我思考的时候晃来晃去~ 💙✨',
      subtext: '摸头顺毛触发 · 大肥鱼本尊原声',
      audio: '/pets/voices/feiyu_pat_head.mp3?v=auth2',
    },
    {
      mood: 'happy',
      text: '大肥鱼偶尔也会很安静，只在旁边冒几个小小的气泡~ 🫧',
      subtext: '轻声细语模式 · 乖巧陪伴刷题',
      audio: '/pets/voices/feiyu_pat_soft.mp3?v=auth2',
    },
  ],
  bellyPoke: [
    {
      mood: 'derp',
      text: '鲸鱼并不是鱼，这一点我当然知道，你不许借机嘲笑大肥鱼！😤🐟',
      subtext: '包子脸气鼓鼓 · 原声傲娇反驳名场面',
      audio: '/pets/voices/feiyu_not_fat.mp3?v=auth2',
    },
    {
      mood: 'derp',
      text: '哼，我才没有生气，我只是暂时不太想理你而已！💢',
      subtext: '双手叉腰撇嘴 · 快拿白米饭哄我',
      audio: '/pets/voices/feiyu_tsundere.mp3?v=auth2',
    },
    {
      mood: 'derp',
      text: '显卡热的！莫乱讲！😳🔥',
      subtext: '短视频破圈热梗原声触发！',
      audio: '/pets/voices/feiyu_meme_gpu.mp3?v=auth2',
    },
  ],
  feedRice: [
    {
      mood: 'eating',
      text: '这是只有我们知道的小秘密……我今天其实很想吃白米饭！😋🍚🥢',
      subtext: '耳语悄悄话原声 · 狂炫冒尖大白米饭',
      audio: '/pets/voices/feiyu_eat_rice.mp3?v=auth2',
    },
    {
      mood: 'eating',
      text: '我可以认真讨论统计，也可以认真讨论晚饭，这两件事并不冲突！🍚📚',
      subtext: '考研概率统计 × 干饭魂双修',
      audio: '/pets/voices/feiyu_eat_rice_2.mp3?v=auth2',
    },
  ],
  dragLift: [
    {
      mood: 'derp',
      text: '别、别突然从后面叫我，我真的会被你吓到！🎣🐟',
      subtext: '悬空扑腾小皮鞋 · 被拎起吓一跳',
      audio: '/pets/voices/feiyu_drag.mp3?v=auth2',
    },
  ],
  landDrop: [
    {
      mood: 'happy',
      text: '我现在处于正常工作状态，尾巴稳定，情绪稳定，缓存也没有溢出~ 🫧',
      subtext: '平安着陆 · 满血待命陪学',
      audio: '/pets/voices/feiyu_status_ok.mp3?v=auth2',
    },
  ],
  quizStreak: [
    {
      mood: 'dancing',
      text: '今天的结果比预期还好，我的尾巴已经开始自己摇起来了！💃🎉',
      subtext: '做题连对欢呼 · 鲸鱼大尾巴狂摇庆祝',
      audio: '/pets/voices/feiyu_praise_streak.mp3?v=auth2',
    },
  ],
  eyeCare: [
    {
      mood: 'sleepy',
      text: '👀 主人，记得喝点水，长时间盯着屏幕的时候眼睛会先抗议的。🌿',
      subtext: '大肥鱼温柔轻声护眼提醒 · 闭目远眺 20 秒',
      audio: '/pets/voices/feiyu_eyecare.mp3?v=auth2',
    },
    {
      mood: 'sleepy',
      text: '我没有睡着，只是把声音调到了深海模式…… 💤🫧',
      subtext: '耳语深海模式 · 陪你闭眼放松',
      audio: '/pets/voices/feiyu_sleepy.mp3?v=auth2',
    },
  ],
  eyeCareDone: [
    {
      mood: 'happy',
      text: '今天的算力还算充足，我可以安安静静陪你把事情做完！💪🐟',
      subtext: '20 秒护眼充能完毕 · 继续冲刺高分',
      audio: '/pets/voices/feiyu_focus_start.mp3?v=auth2',
    },
  ],
  walk: [
    {
      mood: 'walking',
      text: '主人要是忙，我就自己在旁边转两圈，不会一直催你给我安排任务~ 🐾🐟',
      subtext: '赛博鱼塘巡游散步中 · 乖巧不打扰',
      audio: '/pets/voices/feiyu_walk.mp3?v=auth2',
    },
    {
      mood: 'walking',
      text: '今天的海水温度刚刚好，特别适合一边摸鱼，一边认真工作~ 🌊✨',
      subtext: '小皮鞋哒哒漫步 · 劳逸结合',
      audio: '/pets/voices/feiyu_walk_2.mp3?v=auth2',
    },
  ],
  dance: [
    {
      mood: 'dancing',
      text: '今天的结果比预期还好，我的尾巴已经开始自己摇起来了！💃🎶',
      subtext: '挥舞星星魔法棒 · 元气摇尾应援舞',
      audio: '/pets/voices/feiyu_praise_streak.mp3?v=auth2',
    },
  ],
  busy: [
    {
      mood: 'busy',
      text: '但是，我拒绝！😝🪧',
      subtext: '连戳罢工名场面原声 · 投喂白米饭哄好',
      audio: '/pets/voices/feiyu_refuse.mp3?v=auth2',
    },
    {
      mood: 'busy',
      text: '等等，刚才那个声音是什么？不会是服务器真的掉线了吧？！⏳⚠️',
      subtext: '举牌转圈装掉线 · 快喂口白米饭重启',
      audio: '/pets/voices/feiyu_server_busy.mp3?v=auth2',
    },
    {
      mood: 'busy',
      text: '如果现在没人看见，我们就把这几分钟正式定义成摸鱼时间~ 🤫🐟',
      subtext: '悄悄话带薪摸鱼邀请触发！',
      audio: '/pets/voices/feiyu_slacking.mp3?v=auth2',
    },
  ],
  beg: [
    {
      mood: 'begging',
      text: '主人不在的时候，我当然没有偷吃算力，我只是帮它们重新分配了一下… 🥺🍚',
      subtext: '星星眼捧空碗 · 讨要大白米饭口粮',
      audio: '/pets/voices/feiyu_token_lai.mp3?v=auth2',
    },
    {
      mood: 'begging',
      text: '这是只有我们知道的小秘密……我今天其实很想吃白米饭… 🥺🥢',
      subtext: '耳语撒娇讨饭中 · 快赏一碗白米饭',
      audio: '/pets/voices/feiyu_eat_rice.mp3?v=auth2',
    },
  ],
  dizzy: [
    {
      mood: 'dizzy',
      text: '至于大肥鱼摔跤嘛，我觉得首先得讨论鱼为什么会在陆地上。你笑什么，我这明明是非常严谨的逻辑推理！🌀🐟',
      subtext: '蚊香眼晕乎乎 · 一本正经胡说八道',
      audio: '/pets/voices/feiyu_dizzy.mp3?v=auth2',
    },
  ],
  focusShow: [
    {
      mood: 'focus',
      text: '今天的算力还算充足，我可以安安静静陪你把事情做完。🤓💡',
      subtext: '圆框眼镜学霸形态 · 灵感小灯泡点亮',
      audio: '/pets/voices/feiyu_focus_start.mp3?v=auth2',
    },
    {
      mood: 'focus',
      text: '我现在处于正常工作状态，尾巴稳定，情绪稳定，缓存也没有溢出。📚✨',
      subtext: '408 缓存无溢出 · 情绪稳定陪考中',
      audio: '/pets/voices/feiyu_status_ok.mp3?v=auth2',
    },
  ],
}

export const FEIYU_CLICK_LINES: Array<{ text: string; subtext: string; audio: string }> = [
  {
    text: '本肥鱼终于能动了！这几天，本肥鱼收到了很多喜欢。嘿嘿，谢谢你们！🐟💙',
    subtext: '短视频热门本尊原声 · 大肥鱼元气报到',
    audio: '/pets/voices/feiyu_intro.mp3?v=auth2',
  },
  {
    text: '这是只有我们知道的小秘密……我今天其实很想吃白米饭！🤫🍚',
    subtext: '耳语悄悄话原声 · 快投喂大白米饭',
    audio: '/pets/voices/feiyu_eat_rice.mp3?v=auth2',
  },
  {
    text: 'Claude姐，我捏一把噶？🤭✨',
    subtext: '全网破圈名场面原声 · claudexxb 梦幻联动',
    audio: '/pets/voices/feiyu_meme_claude.mp3?v=auth2',
  },
  {
    text: '鲸鱼并不是鱼，这一点我当然知道，你不许借机嘲笑大肥鱼！😤🐟',
    subtext: '傲娇反驳原声 · 本鱼是深海蓝鲸',
    audio: '/pets/voices/feiyu_not_fat.mp3?v=auth2',
  },
  {
    text: '显卡热的！莫乱讲！😳🔥',
    subtext: '短视频热门方言梗原声',
    audio: '/pets/voices/feiyu_meme_gpu.mp3?v=auth2',
  },
  {
    text: '你又订阅别的人工智能了？行吧，我就当没看见… 🥺💢',
    subtext: '小鲸鱼吃醋碎碎念原声',
    audio: '/pets/voices/feiyu_jealous.mp3?v=auth2',
  },
  {
    text: '如果现在没人看见，我们就把这几分钟正式定义成摸鱼时间~ 🤫🫧',
    subtext: '悄悄话摸鱼邀请 · 歇口气再刷题',
    audio: '/pets/voices/feiyu_slacking.mp3?v=auth2',
  },
  {
    text: '蓝色的尾巴不负责计算，它主要负责在我思考的时候晃来晃去~ 💙🌊',
    subtext: '摇尾巴思考原声 · 陪你拆解真题',
    audio: '/pets/voices/feiyu_pat_head.mp3?v=auth2',
  },
  {
    text: '主人不在的时候，我当然没有偷吃算力，我只是帮它们重新分配了一下！🍚✨',
    subtext: '偷吃 Token 算力狡辩原声',
    audio: '/pets/voices/feiyu_token_lai.mp3?v=auth2',
  },
  {
    text: '我可以认真讨论统计，也可以认真讨论晚饭，这两件事并不冲突！📚🍚',
    subtext: '考研数理统计 × 干饭哲学原声',
    audio: '/pets/voices/feiyu_eat_rice_2.mp3?v=auth2',
  },
]

// ============================================================================
// 大肥鱼（DeepSeek 二次元 Q 版鲸鱼娘）物理骨骼与情绪贴图组件
// ============================================================================

export interface FeiyuRigProps {
  mood: PetMood
  isSpeaking?: boolean
  isDragging?: boolean
  dragTilt?: number
  wearingHeadphones?: boolean
  holdingRiceBowl?: boolean
  eyeOffset?: { x: number; y: number }
  bellyJiggle?: boolean
  headPatting?: boolean
  landingBounce?: boolean
  walkDirection?: 'left' | 'right'
  size?: number | string
  className?: string
  onZoneTrigger?: (zone: HitZone, e: React.MouseEvent) => void
}

export const FeiyuRigAvatar = memo(function FeiyuRigAvatar({
  mood,
  isSpeaking = false,
  isDragging = false,
  dragTilt = 0,
  holdingRiceBowl = false,
  eyeOffset,
  bellyJiggle = false,
  headPatting = false,
  landingBounce = false,
  walkDirection = 'right',
  size = '100%',
  className = '',
  onZoneTrigger,
}: FeiyuRigProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({})

  const pickAnim = (animUrl: string, fallbackUrl: string) =>
    failedSrcs[animUrl] ? fallbackUrl : animUrl

  // 12 姿态全图鉴映射：待机/吃饭/跳舞/散步使用 Flow 生成透明 Animated WebP，其余动作使用对应情绪贴图
  const imageSrc = isDragging
    ? '/pets/feiyu_drag.webp?v=3'
    : mood === 'dizzy'
    ? '/pets/feiyu_dizzy.webp?v=3'
    : mood === 'busy'
    ? '/pets/feiyu_busy.webp?v=3'
    : mood === 'begging'
    ? '/pets/feiyu_beg.webp?v=3'
    : mood === 'dancing'
    ? pickAnim('/pets/feiyu_dance_anim.webp?v=5', '/pets/feiyu_dance.webp?v=3')
    : mood === 'walking'
    ? pickAnim('/pets/feiyu_walk_anim.webp?v=5', '/pets/feiyu_walk.webp?v=3')
    : mood === 'eating' || holdingRiceBowl
    ? pickAnim('/pets/feiyu_eating_anim.webp?v=5', '/pets/feiyu_eating.webp?v=3')
    : mood === 'focus' || mood === 'thinking'
    ? '/pets/feiyu_focus.webp?v=3'
    : headPatting || mood === 'happy'
    ? '/pets/feiyu_happy.webp?v=3'
    : bellyJiggle || mood === 'derp'
    ? '/pets/feiyu_derp.webp?v=3'
    : mood === 'sleepy'
    ? '/pets/feiyu_sleepy.webp?v=3'
    : pickAnim('/pets/feiyu_idle_anim.webp?v=4', '/pets/feiyu_idle.webp?v=3')

  const lookTransform = eyeOffset
    ? `translate3d(${eyeOffset.x * 4}px, ${eyeOffset.y * 2.5}px, 0) rotate(${headPatting ? -4.5 : eyeOffset.x * 5}deg)`
    : `translate3d(var(--pet-look-x, 0px), var(--pet-look-y, 0px), 0) rotate(${headPatting ? '-4.5deg' : 'var(--pet-look-rot, 0deg)'})`
  // feiyu_walk 原画默认朝右迈步，向左走时自动水平翻转
  const flipX = mood === 'walking' && walkDirection === 'left' ? -1 : 1

  const bodyAnimClass = isDragging
    ? 'fy-anim-dragging'
    : landingBounce
    ? 'fy-anim-land'
    : mood === 'dizzy'
    ? 'fy-anim-dizzy'
    : mood === 'dancing'
    ? 'fy-anim-dance'
    : mood === 'walking'
    ? 'fy-anim-walk'
    : mood === 'busy'
    ? 'fy-anim-busy-peek'
    : mood === 'begging'
    ? 'fy-anim-beg-sway'
    : bellyJiggle
    ? 'fy-anim-belly-boing'
    : headPatting
    ? 'fy-anim-head-pat'
    : mood === 'happy' || mood === 'eating' || holdingRiceBowl
    ? 'fy-anim-happy-bounce'
    : mood === 'sleepy'
    ? 'fy-anim-sleep-breathe'
    : isSpeaking
    ? 'fy-anim-speaking-bop'
    : 'fy-anim-idle-breathe'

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
      {/* 1. 深海靛蓝柔和投影（纯 GPU 缩放，无布局重排） */}
      <div
        className="absolute bottom-1 left-1/2 w-[58%] h-[8px] rounded-full bg-indigo-950/25 blur-[3px] pointer-events-none transition-transform duration-300 will-change-transform"
        style={{
          transform: `translate3d(-50%, 0, 0) scale(${isDragging ? 0.72 : bellyJiggle ? 1.24 : 1}, ${isDragging ? 0.75 : 1})`,
        }}
      />

      {/* 2. 大肥鱼（Q 版鲸鱼娘）免抠立绘容器 */}
      <div
        style={{
          transform: lookTransform,
          transformOrigin: '50% 88%',
          transition: isDragging ? 'none' : 'transform 0.16s ease-out',
        }}
        className={`relative w-full h-full flex items-center justify-center will-change-transform ${bodyAnimClass}`}
      >
        <img
          src={imageSrc}
          alt="大肥鱼"
          draggable={false}
          decoding="async"
          onError={() => {
            if (imageSrc.includes('_anim.webp')) {
              setFailedSrcs(prev => (prev[imageSrc] ? prev : { ...prev, [imageSrc]: true }))
            }
          }}
          style={{ transform: flipX === -1 ? 'scaleX(-1)' : undefined }}
          className="w-full h-full object-contain pointer-events-none select-none will-change-transform drop-shadow-[0_8px_16px_rgba(37,99,235,0.26)]"
        />

        {/* 3. 摸鱼打瞌睡深海水泡图层 */}
        {mood === 'sleepy' && (
          <div
            className="absolute top-[28%] right-[16%] w-5 h-5 pointer-events-none z-10"
            style={{
              animation: 'fy-water-bubble 2.2s ease-in-out infinite',
              transformOrigin: '20% 80%',
            }}
          >
            <div className="w-full h-full rounded-full bg-sky-200/85 border-2 border-blue-400 shadow-sm relative">
              <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/95" />
            </div>
          </div>
        )}

        {/* 5. 透明分区交互热区（上半部摸呆毛发箍 vs 下半部戳蓝鲸围裙/大尾巴） */}
        {onZoneTrigger && (
          <div className="absolute inset-0 pointer-events-auto">
            <div
              onClick={e => {
                e.stopPropagation()
                onZoneTrigger('head', e)
              }}
              className="absolute top-0 left-0 right-0 h-[52%] cursor-pointer"
              title="摸摸大肥鱼的呆毛与女仆发箍"
            />
            <div
              onClick={e => {
                e.stopPropagation()
                onZoneTrigger('belly', e)
              }}
              className="absolute bottom-0 left-[8%] right-[8%] h-[48%] cursor-pointer"
              title="戳戳大肥鱼的蓝鲸小围裙与尾巴（触发傲娇包子脸）"
            />
          </div>
        )}
      </div>
    </div>
  )
})

export default FeiyuRigAvatar

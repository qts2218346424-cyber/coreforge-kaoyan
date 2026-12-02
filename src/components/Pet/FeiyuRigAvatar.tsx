import React, { useId, memo } from 'react'
import type { PetMood, HitZone, DialogueLine } from './NailongRigAvatar'

/**
 * Q 版大肥鱼（DeepSeek 二次元鲸鱼娘）精致矢量小头像组件
 * 严格还原原画核心特征：弯弯海蓝呆毛 + 白色波浪荷叶蕾丝女仆发箍 +
 * 海蓝→浅水蓝渐变齐刘海与蓬松长发 + 两侧系浅蓝蝴蝶结的鲸鱼胸鳍小耳朵 +
 * 水润星光海蓝二次元大眼 + 软萌圆润包子脸与精致小微笑嘴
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
  const uid = useId().replace(/:/g, '')
  const hairGradId = `fy-hair-${uid}`
  const frontHairGradId = `fy-fhair-${uid}`
  const eyeGradId = `fy-eye-${uid}`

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
        <linearGradient id={hairGradId} x1="32" y1="12" x2="32" y2="59" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3D70B8" />
          <stop offset="55%" stopColor="#2A4F8D" />
          <stop offset="100%" stopColor="#6BB8F2" />
        </linearGradient>
        <linearGradient id={frontHairGradId} x1="32" y1="15" x2="32" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#467CC7" />
          <stop offset="70%" stopColor="#3565AD" />
          <stop offset="100%" stopColor="#5AA1E3" />
        </linearGradient>
        <linearGradient id={eyeGradId} x1="0" y1="30" x2="0" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#162F6A" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>

      {/* 贴纸感纯白外描边，防止在深蓝胶囊底色中边缘融合 */}
      {withWhiteRim && (
        <circle cx="32" cy="35" r="27" fill="#FFFFFF" />
      )}

      {/* 后层蓬松海蓝→水蓝渐变波浪长发 */}
      <path
        d="M 11 27 C 7 38, 8 53, 14.5 58 C 19 56, 22 52, 23 48 L 41 48 C 42 52, 45 56, 49.5 58 C 56 53, 57 38, 53 27 Z"
        fill={`url(#${hairGradId})`}
        stroke="#1E3A5F"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* 头顶白色荷叶波浪蕾丝女仆发箍 */}
      <path
        d="M 12 27 C 11 22, 13.5 18, 17.5 16.5 C 19.5 12.5, 24.5 10.5, 28 11.8 C 30.5 9.8, 33.5 9.8, 36 11.8 C 39.5 10.5, 44.5 12.5, 46.5 16.5 C 50.5 18, 53 22, 52 27 C 46 21, 39 18, 32 18 C 25 18, 18 21, 12 27 Z"
        fill="#FFFFFF"
        stroke="#475569"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* 发箍内侧细深蓝蕾丝边 */}
      <path
        d="M 15 26 C 19 19, 25 16, 32 16 C 39 16, 45 19, 49 26"
        stroke="#1E3A5F"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* 头顶标志性弯弯翘起海蓝呆毛 */}
      <path
        d="M 32.5 11.5 C 30.5 4, 22.5 4.2, 21.5 9.2 C 25 6.8, 29.5 7.8, 31.2 12"
        stroke="#2F5D9E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* 左右鲸鱼胸鳍小耳朵（深海蓝鳍面 + 白色波浪下缘） */}
      <path
        d="M 12 28.5 C 5.5 30.5, 3 35.5, 7 38 C 10 38.5, 13 36.5, 15 33.5 Z"
        fill="#2B528C"
        stroke="#1E3A5F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 7.2 37 C 9.5 37.5, 12 36, 14 34"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 52 28.5 C 58.5 30.5, 61 35.5, 57 38 C 54 38.5, 51 36.5, 49 33.5 Z"
        fill="#2B528C"
        stroke="#1E3A5F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 56.8 37 C 54.5 37.5, 52 36, 50 34"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* 鳍耳根部精致浅蓝双瓣蝴蝶结 + 金色圆扣 */}
      <path d="M 10.5 27.2 L 13.5 29.2 L 10.5 31.2 Z M 16.5 27.2 L 13.5 29.2 L 16.5 31.2 Z" fill="#7DD3FC" stroke="#1E3A8A" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="13.5" cy="29.2" r="1.2" fill="#FDE047" />
      <path d="M 47.5 27.2 L 50.5 29.2 L 47.5 31.2 Z M 53.5 27.2 L 50.5 29.2 L 53.5 31.2 Z" fill="#7DD3FC" stroke="#1E3A8A" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="50.5" cy="29.2" r="1.2" fill="#FDE047" />

      {/* 二次元圆嘟嘟软萌嫩白包子脸 */}
      <path
        d="M 15.5 30 C 15.5 21, 48.5 21, 48.5 30 C 49.5 43, 43.5 51.5, 32 51.5 C 20.5 51.5, 14.5 43, 15.5 30 Z"
        fill="#FFF3EC"
        stroke="#64748B"
        strokeWidth="1.6"
      />

      {/* 前额蓬松海蓝齐刘海与微中分碎发绺 */}
      <path
        d="M 13.5 32.5 C 13.5 19.5, 22 15.5, 32 15.5 C 42 15.5, 50.5 19.5, 50.5 32.5 C 47.5 27.5, 45 25, 42 30.5 C 39 24.5, 35.5 24, 32 31 C 28.5 24, 25 24.5, 22 30.5 C 19 25, 16.5 27.5, 13.5 32.5 Z"
        fill={`url(#${frontHairGradId})`}
        stroke="#1E3A5F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* 刘海弧形高光 */}
      <path d="M 22 21.5 Q 25 20 27.5 21.5" stroke="#BAE6FD" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 36.5 21.5 Q 39 20 42 21.5" stroke="#BAE6FD" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />

      {/* 左眼：水润星光海蓝二次元大眼 + 浓密上睫毛 */}
      <ellipse cx="23.5" cy="37.2" rx="4.6" ry="5.4" fill={`url(#${eyeGradId})`} />
      <ellipse cx="23.5" cy="36.2" rx="2.3" ry="2.6" fill="#0F172A" fillOpacity="0.65" />
      <path d="M 18.2 33.8 Q 23.5 30.8 28.5 33.8" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25.2" cy="34.6" r="1.7" fill="#FFFFFF" />
      <circle cx="21.8" cy="39.2" r="0.8" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="23.5" cy="40.3" rx="2.3" ry="1.1" fill="#BAE6FD" fillOpacity="0.85" />

      {/* 右眼：水润星光海蓝二次元大眼 + 浓密上睫毛 */}
      <ellipse cx="40.5" cy="37.2" rx="4.6" ry="5.4" fill={`url(#${eyeGradId})`} />
      <ellipse cx="40.5" cy="36.2" rx="2.3" ry="2.6" fill="#0F172A" fillOpacity="0.65" />
      <path d="M 35.5 33.8 Q 40.5 30.8 45.8 33.8" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="42.2" cy="34.6" r="1.7" fill="#FFFFFF" />
      <circle cx="38.8" cy="39.2" r="0.8" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="40.5" cy="40.3" rx="2.3" ry="1.1" fill="#BAE6FD" fillOpacity="0.85" />

      {/* 脸颊淡淡软萌粉腮红 */}
      <ellipse cx="18.2" cy="43" rx="3.2" ry="1.6" fill="#FB7185" fillOpacity="0.42" />
      <ellipse cx="45.8" cy="43" rx="3.2" ry="1.6" fill="#FB7185" fillOpacity="0.42" />

      {/* 软萌微笑小嘴 */}
      <path
        d="M 29.8 44.8 Q 32 46.5 34.2 44.8"
        stroke="#9F1239"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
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
  // 12 姿态全图鉴映射：每一类动作均有专属手绘 Q 版鲸鱼娘透明立绘
  const imageSrc = isDragging
    ? '/pets/feiyu_drag.webp?v=3'
    : mood === 'dizzy'
    ? '/pets/feiyu_dizzy.webp?v=3'
    : mood === 'busy'
    ? '/pets/feiyu_busy.webp?v=3'
    : mood === 'begging'
    ? '/pets/feiyu_beg.webp?v=3'
    : mood === 'dancing'
    ? '/pets/feiyu_dance.webp?v=3'
    : mood === 'walking'
    ? '/pets/feiyu_walk.webp?v=3'
    : mood === 'eating' || holdingRiceBowl
    ? '/pets/feiyu_eating.webp?v=3'
    : mood === 'focus' || mood === 'thinking'
    ? '/pets/feiyu_focus.webp?v=3'
    : headPatting || mood === 'happy'
    ? '/pets/feiyu_happy.webp?v=3'
    : bellyJiggle || mood === 'derp'
    ? '/pets/feiyu_derp.webp?v=3'
    : mood === 'sleepy'
    ? '/pets/feiyu_sleepy.webp?v=3'
    : '/pets/feiyu_idle.webp?v=3'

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

import { useId } from 'react'

interface EmberCountdownCardProps {
  /** 距离考试剩余天数 */
  days: number
  /** 顶部主目标标签，例如 "距 2027 考研初试" */
  targetLabel?: string
  /** 强调文案前半段，例如 "408 与数学" */
  focusPrimary?: string
  /** 强调文案后半段，例如 "双核知识库" */
  focusSecondary?: string
  className?: string
}

/**
 * 方案 F · Figma 蒸馏 Squircle 余烬玻璃倒计时卡
 * 保留 26.4% 超圆角、四重玻璃边缘内高光、双层弧形刻度盘与 9 段暖橙余烬光晕。
 * 严格使用 pure black 底色以避免被全局 .bg-white 暗色覆写规则影响。
 */
export default function EmberCountdownCard({
  days,
  targetLabel = '距考研初试',
  focusPrimary = '408 与数学',
  focusSecondary = '双核知识库',
  className = '',
}: EmberCountdownCardProps) {
  const dialId = useId().replace(/:/g, '')
  const digitSizeClass =
    days >= 1000 ? 'text-[64px] sm:text-[74px]' : 'text-[84px] sm:text-[96px]'

  return (
    <div
      role="region"
      aria-label={`${targetLabel}，还剩 ${days} 天`}
      className={`relative mx-auto flex h-[340px] w-full max-w-[280px] sm:h-[360px] sm:max-w-[300px] flex-col items-center overflow-hidden rounded-[60px] sm:rounded-[68px] bg-black shadow-[0_38px_42px_-32px_rgba(255,107,33,0.68),0_-18px_40px_-16px_rgba(255,255,255,0.18)] select-none ${className}`}
    >
      {/* 1. 顶部双色梯度字重混排文案 */}
      <div className="relative z-20 pt-8 sm:pt-9 text-center text-[15px] sm:text-[16px] leading-snug tracking-tight">
        <p className="ember-grad-muted font-normal">{targetLabel}</p>
        <p>
          <span className="ember-grad-muted font-normal">稳步冲刺 </span>
          <span className="ember-grad-strong font-semibold">{focusPrimary}</span>
        </p>
        <p>
          <span className="ember-grad-strong font-semibold">{focusSecondary}</span>
          <span className="ember-grad-muted font-normal"> 已就绪</span>
        </p>
      </div>

      {/* 2. 中部双层渐隐弧形虚线刻度盘与中央细指针 */}
      <div className="pointer-events-none absolute inset-x-0 top-[104px] z-10 flex justify-center">
        <svg viewBox="0 0 320 140" className="h-32 w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={`ember-dial-${dialId}`} cx="50%" cy="100%" r="75%">
              <stop offset="0%" stopColor="white" stopOpacity="0.45" />
              <stop offset="65%" stopColor="white" stopOpacity="0.18" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle
            cx="160"
            cy="190"
            r="142"
            stroke={`url(#ember-dial-${dialId})`}
            strokeWidth="10"
            strokeDasharray="1.5 5"
          />
          <circle
            cx="160"
            cy="190"
            r="102"
            stroke={`url(#ember-dial-${dialId})`}
            strokeWidth="1.2"
          />
          <line
            x1="160"
            y1="10"
            x2="160"
            y2="88"
            stroke={`url(#ember-dial-${dialId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 3. 核心等宽大数字 */}
      <div className="relative z-20 mt-10 sm:mt-11 flex items-baseline justify-center">
        <span className={`${digitSizeClass} font-semibold leading-none tracking-[-0.04em] tabular-nums text-white`}>
          {days}
        </span>
      </div>

      {/* 4. 底部 9 段暖橙余烬径向渐层光晕 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 h-[220px] w-[390px] -translate-x-1/2 rounded-[72px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 85% at 50% 0%, rgba(255,47,0,0) 61.5%, rgba(255,47,0,0.44) 76.9%, rgba(255,47,0,0.70) 83.8%, rgba(249,87,18,0.85) 87.9%, #f27f24 92%, #f59644 94%, #f9ae65 96%, #fcc585 98%, #ffdca6 100%)',
        }}
      />

      {/* 5. 顶层四重玻璃边缘内高光 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] shadow-[inset_0_0_8px_rgba(0,0,0,0.25),inset_0_80px_90px_-76px_rgba(255,255,255,0.17),inset_0_14px_24px_rgba(255,255,255,0.16),inset_0_1.5px_3.5px_rgba(255,255,255,0.35)]"
      />
    </div>
  )
}

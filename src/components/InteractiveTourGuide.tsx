import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  Layers,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useThemeStyle } from '../hooks/useThemeStyle'
import type { ExamProfile, ExamProfilePresetId } from '../types/auth'
import { EXAM_PROFILE_PRESETS } from '../utils/examProfile'

export interface InteractiveTourGuideProps {
  isOpen: boolean
  onClose: () => void
  userKey?: string
}

export interface OnboardingMissionItem {
  id: string
  title: string
  meta: string
  to: string
  done: boolean
}

export interface OnboardingMissionSnapshot {
  targetScore: number
  presetLabel: string
  createdAt: string
  items: OnboardingMissionItem[]
}

const QUICK_PRESET_IDS: ExamProfilePresetId[] = ['cs_pro', 'cs_academic', 'engineering', 'economics']

interface DemoFlashcard {
  tag: string
  sourceBadge: string
  subjectLabel: string
  question: string
  hint: string
  answerTitle: string
  answerBody: string
  mnemonic: string
}

const DEMO_FLASHCARDS: Record<'cs_408' | 'math' | 'politics' | 'english', DemoFlashcard> = {
  cs_408: {
    tag: '408 统考 · 数据结构',
    sourceBadge: '[2024 统考 408 真题核心]',
    subjectLabel: 'AVL 平衡二叉树',
    question: '向 AVL 树插入新节点后，最小不平衡子树根节点 A 的平衡因子 BF(A) = +2，且其左孩子 B 的平衡因子 BF(B) = -1，应执行哪种旋转？',
    hint: '观察“祖父 → 父 → 新节点”的折线拐向，按 Space 翻面自检',
    answerTitle: 'LR 双旋转（先左旋 B，再右旋 A）',
    answerBody: 'BF(A)=+2 说明左子树更高，BF(B)=-1 说明新节点插在左孩子的右子树上（左-右拐点）。须先对 B 执行一次左单旋将其拉直为 LL 型，再对 A 执行一次右单旋恢复全局平衡，时间复杂度 O(log n)。',
    mnemonic: '口诀：同号单旋（LL右/RR左），异号双旋（LR先左后右，RL先右后左）。',
  },
  math: {
    tag: '考研数学 · 高等数学',
    sourceBadge: '[2026 考研数学考纲核心]',
    subjectLabel: '中值定理辅助函数构造',
    question: '证明存在 ξ ∈ (a, b) 使得 f\'(ξ) + 2f(ξ) = 0 或 f\'(ξ)·g(ξ) + f(ξ)·g\'(ξ) = 0 时，应如何快速构造原函数 F(x)？',
    hint: '联想乘积求导与积分因子 e^{∫p(x)dx}，按 Space 查看模板',
    answerTitle: '构造 F(x) = e^{2x}f(x) 与乘法逆向法 F(x) = f(x)g(x)',
    answerBody: '对 f\'(x) + p(x)f(x) = 0 型，直接乘以积分因子 e^{∫p(x)dx} 得 [f(x)e^{2x}]\' = 0；对正负号分离项，先移项合并为导数乘积或商导形式再套用罗尔定理。',
    mnemonic: '口诀：加号变乘法（e^{∫p}），减号变除法（f/g）。',
  },
  politics: {
    tag: '考研政治 · 史纲核心',
    sourceBadge: '[2026 考纲高频考点]',
    subjectLabel: '大革命失败后的历史转折',
    question: '1927 年“八七会议”在汉口紧急召开，确立了哪两项直接决定中国革命走向的总方针？',
    hint: '结合武装反抗与土地问题回忆，按 Space 核对采分点',
    answerTitle: '“土地革命”和“武装反抗国民党反动派”总方针',
    answerBody: '毛泽东在会上提出“须知政权是由枪杆子中取得的”著名论断；会议彻底清算陈独秀右倾机会主义错误，把发动秋收起义作为最主要任务，开启了土地革命战争与武装斗争新阶段。',
    mnemonic: '考点辨析：八七会议定总方针，三湾改编定支部建在连上，古田会议定党对军队绝对领导。',
  },
  english: {
    tag: '考研英语 · 阅读核心词',
    sourceBadge: '[近 10 年真题高频熟词僻义]',
    subjectLabel: 'compromise / address 考场语义',
    question: '考研阅读中出现 “compromise the integrity of the system” 与 “address the underlying issue”，这两个高频动词分别应译为什么？',
    hint: '注意“熟词僻义”而非日常“妥协/地址”，按 Space 翻看译法',
    answerTitle: 'compromise = 损害/危及；address = 设法解决/处理',
    answerBody: 'compromise 作及物动词直接接安全、声誉、系统完整性等抽象名词时表示“损害、削弱、使陷入危险”；address 在议论文中 90% 考查“着手处理、解决（问题）”。',
    mnemonic: '技巧：先看宾语搭配，再反推动词情感极性（负向损害 vs 中性处置）。',
  },
}

function allocateSubjectTargets(totalTarget: number, hasMath: boolean) {
  const baselineTotal = hasMath ? 290 : 310
  const maxTotal = 500
  const ratio = Math.max(0, Math.min(1, (totalTarget - 300) / (maxTotal - 300)))

  const politics = Math.round(62 + ratio * 22)
  const english = Math.round(64 + ratio * 24)
  if (!hasMath) {
    const major = Math.max(150, Math.min(285, totalTarget - politics - english))
    return {
      politics,
      english,
      math: 0,
      major,
      baselineTotal,
    }
  }
  const math = Math.min(146, Math.round(88 + ratio * 54))
  const major = Math.max(85, Math.min(146, totalTarget - politics - english - math))
  return {
    politics,
    english,
    math,
    major,
    baselineTotal,
  }
}

export default function InteractiveTourGuide({
  isOpen,
  onClose,
  userKey = 'default',
}: InteractiveTourGuideProps) {
  const navigate = useNavigate()
  const { user, examProfile, updateExamProfile } = useAuth()
  const activeProfile = examProfile || user?.examProfile
  const { isDark, isEyecare } = useThemeStyle()

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [selectedPresetId, setSelectedPresetId] = useState<ExamProfilePresetId>(
    () => activeProfile?.presetId || 'cs_pro'
  )
  const [targetScore, setTargetScore] = useState<number>(380)
  const [enableMath, setEnableMath] = useState<boolean>(
    () => (activeProfile ? activeProfile.math !== 'none' : true)
  )
  const [enable408, setEnable408] = useState<boolean>(
    () => (activeProfile ? activeProfile.major === 'cs_408' : true)
  )

  // Step 2 闪卡体验状态
  const [flipped, setFlipped] = useState(false)
  const [sm2Rated, setSm2Rated] = useState<null | { label: string; nextInterval: string }>(null)
  const [rewardMsg, setRewardMsg] = useState('')
  const [submittingMission, setSubmittingMission] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    setStep(1)
    setFlipped(false)
    setSm2Rated(null)
    setRewardMsg('')
  }, [isOpen])

  const selectedPreset = useMemo(
    () => EXAM_PROFILE_PRESETS.find(p => p.id === selectedPresetId) || EXAM_PROFILE_PRESETS[1],
    [selectedPresetId]
  )

  const handleSelectPreset = (presetId: ExamProfilePresetId) => {
    setSelectedPresetId(presetId)
    const found = EXAM_PROFILE_PRESETS.find(p => p.id === presetId)
    if (found) {
      setEnableMath(found.profile.math !== 'none')
      setEnable408(found.profile.major === 'cs_408')
    }
  }

  const scoreBreakdown = useMemo(
    () => allocateSubjectTargets(targetScore, enableMath),
    [targetScore, enableMath]
  )

  const demoCard: DemoFlashcard = useMemo(() => {
    if (enable408) return DEMO_FLASHCARDS.cs_408
    if (enableMath) return DEMO_FLASHCARDS.math
    return DEMO_FLASHCARDS.politics
  }, [enable408, enableMath])

  const markOnboardingDone = useCallback(() => {
    try {
      localStorage.setItem(`coreforge_interactive_tour_done:${userKey}`, '1')
      localStorage.setItem('coreforge_onboarding_dismissed', '1')
    } catch {
      // ignore storage failure
    }
  }, [userKey])

  const handleSkip = useCallback(() => {
    markOnboardingDone()
    onClose()
  }, [markOnboardingDone, onClose])

  const handleRateSm2 = useCallback(async (rating: 1 | 2 | 3) => {
    const ratingMap = {
      1: { label: '忘记 · 重新巩固', nextInterval: '< 10 分钟后重现' },
      2: { label: '模糊 · 温和巩固', nextInterval: '1 天后复习' },
      3: { label: '秒杀熟练 · 已掌握', nextInterval: '4 天后复习' },
    } as const
    setSm2Rated(ratingMap[rating])
    setRewardMsg('单机版 SM-2 调度演练完成！已为你排入 4 天后间隔复习')
  }, [])

  // Step 2 键盘快捷键支持：Space 翻面，1 / 2 / 3 自评
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip()
        return
      }
      if (step !== 2) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped(v => !v)
      } else if (flipped && (e.key === '1' || e.key === '2' || e.key === '3')) {
        e.preventDefault()
        void handleRateSm2(Number(e.key) as 1 | 2 | 3)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, step, flipped, handleRateSm2, handleSkip])

  const missionItems: OnboardingMissionItem[] = useMemo(() => {
    const primaryDomainQuery = enable408
      ? '/quiz?domain=cs_408'
      : enableMath
      ? '/quiz?domain=math'
      : '/politics'
    return [
      {
        id: 'mission-flashcards',
        title: `完成 10 张「${enable408 ? '408 统考' : enableMath ? '数学核心' : '政英核心'}」SM-2 高频闪卡`,
        meta: '预计 4 分钟 · 记忆留存曲线激活',
        to: '/study?tab=flashcards',
        done: Boolean(sm2Rated),
      },
      {
        id: 'mission-quiz',
        title: '实弹演练 1 道历年真题（含错因归档）',
        meta: '预计 3 分钟 · 诊断薄弱考点',
        to: primaryDomainQuery,
        done: false,
      },
      {
        id: 'mission-pomodoro',
        title: '开启今日第 1 个 25 分钟番茄心流钟',
        meta: '可在顶部/底部伴学灵动岛随时控速',
        to: '/pomodoro',
        done: false,
      },
    ]
  }, [enable408, enableMath, sm2Rated])

  const handleFinishAndEnter = async () => {
    setSubmittingMission(true)
    try {
      const nextProfile: ExamProfile = {
        ...selectedPreset.profile,
        math: enableMath ? (selectedPreset.profile.math === 'none' ? 'math_2' : selectedPreset.profile.math) : 'none',
        major: enable408 ? 'cs_408' : 'custom',
        examYear: activeProfile?.examYear || 2027,
        stage: 'foundation',
        configured: true,
      }

      const snapshot: OnboardingMissionSnapshot = {
        targetScore,
        presetLabel: selectedPreset.label,
        createdAt: new Date().toISOString(),
        items: missionItems,
      }
      try {
        localStorage.setItem(`coreforge_onboarding_mission_v1:${userKey}`, JSON.stringify(snapshot))
        window.dispatchEvent(new CustomEvent('coreforge-onboarding-mission-updated'))
      } catch {
        // ignore storage errors
      }

      await updateExamProfile(nextProfile).catch(() => {})

      markOnboardingDone()
      onClose()
      navigate('/dashboard')
    } finally {
      setSubmittingMission(false)
    }
  }

  if (!isOpen) return null

  // 计算 4 轴雷达图几何坐标（中心 130, 120，最大半径 82）
  const cx = 130
  const cy = 120
  const radius = 82
  const axes = [
    { label: '政治', ratio: scoreBreakdown.politics / 100, baseRatio: 60 / 100, value: `${scoreBreakdown.politics}`, angle: -Math.PI / 2 },
    { label: '英语', ratio: scoreBreakdown.english / 100, baseRatio: 62 / 100, value: `${scoreBreakdown.english}`, angle: 0 },
    { label: enableMath ? '数学' : '专业二', ratio: enableMath ? scoreBreakdown.math / 150 : 0.72, baseRatio: enableMath ? 78 / 150 : 0.55, value: enableMath ? `${scoreBreakdown.math}` : '不考数', angle: Math.PI / 2 },
    { label: enable408 ? '408 统考' : '专业课', ratio: Math.min(1, scoreBreakdown.major / (enableMath ? 150 : 300)), baseRatio: enableMath ? 90 / 150 : 170 / 300, value: `${scoreBreakdown.major}`, angle: Math.PI },
  ]

  const toPoints = (getter: (a: typeof axes[number]) => number) =>
    axes
      .map(a => {
        const r = Math.max(0.2, Math.min(1, getter(a))) * radius
        return `${(cx + r * Math.cos(a.angle)).toFixed(1)},${(cy + r * Math.sin(a.angle)).toFixed(1)}`
      })
      .join(' ')

  const cardSurface = isDark
    ? 'bg-[#101114]/95 border-white/[0.1] text-zinc-100 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.85)]'
    : isEyecare
    ? 'bg-[#f8faf5]/98 border-emerald-200/90 text-[#1d2e22] shadow-[0_28px_80px_-16px_rgba(16,60,35,0.2)]'
    : 'bg-white/95 border-slate-200/90 text-slate-900 shadow-[0_28px_80px_-16px_rgba(15,23,42,0.22)]'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xl animate-fade-in motion-reduce:transition-none"
      role="dialog"
      aria-modal="true"
      aria-label="30 秒交互式靶向定标舱"
    >
      <div
        className={`relative w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-3xl border overflow-hidden ${cardSurface}`}
      >
        {/* 顶栏：3 步进度条 + 跳过定标 */}
        <div className={`flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b shrink-0 ${
          isDark ? 'border-white/[0.08] bg-white/[0.02]' : 'border-slate-200/70 bg-slate-50/70'
        }`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-[#f27f24]/20 text-[#f9ae65]' : 'bg-indigo-600 text-white'
            }`}>
              <Compass className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold tracking-tight truncate">
                研核 CoreForge · 30 秒交互式靶向定标舱
              </div>
              <div className={`text-[11px] truncate ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                一次定标，自动生成专属四科目录、SM-2 复习节奏与今日作战单
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5">
              {[
                { num: 1 as const, label: '靶向定标' },
                { num: 2 as const, label: '实弹初体验' },
                { num: 3 as const, label: '作战单' },
              ].map((s, idx) => (
                <div key={s.num} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      step === s.num
                        ? isDark
                          ? 'bg-[#f27f24] text-[#07080a]'
                          : 'bg-slate-900 text-white'
                        : step > s.num
                        ? 'bg-emerald-500/15 text-emerald-600'
                        : isDark
                        ? 'bg-white/[0.06] text-zinc-400'
                        : 'bg-slate-200/70 text-slate-500'
                    }`}
                  >
                    <span className="font-mono">{step > s.num ? '✓' : s.num}</span>
                    <span>{s.label}</span>
                  </button>
                  {idx < 2 && <span className={`w-3 h-px ${isDark ? 'bg-white/10' : 'bg-slate-300'}`} />}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                isDark ? 'text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-100' : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800'
              }`}
            >
              <span>跳过定标</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 主体滚动画布 */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 modal-scroll-contain">
          {step === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
              <div className="space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 mb-2">
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>STEP 1 · 科目画像与目标分差锚定</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight">选择你的考研科目组合与目标总分</h2>
                  <p className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                    未选科目将自动收纳，系统按四科分差为你动态配置真题与闪卡权重。
                  </p>
                </div>

                {/* 专业画像预设 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {QUICK_PRESET_IDS.map(pid => {
                    const preset = EXAM_PROFILE_PRESETS.find(p => p.id === pid)!
                    const active = selectedPresetId === pid
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => handleSelectPreset(pid)}
                        className={`text-left rounded-2xl border p-3.5 transition-all cursor-pointer active:scale-[0.99] ${
                          active
                            ? isDark
                              ? 'border-[#f27f24] bg-[#f27f24]/15 shadow-xs'
                              : 'border-indigo-500 bg-indigo-50/75 shadow-xs'
                            : isDark
                            ? 'border-white/[0.08] bg-white/[0.03] hover:border-white/20'
                            : 'border-slate-200/90 bg-slate-50/60 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold">{preset.label}</span>
                          {active && (
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center ${
                              isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-indigo-600 text-white'
                            }`}>
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                          {preset.subtitle}
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* 快捷科目开关微调 */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEnable408(v => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                      enable408
                        ? 'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-300'
                        : isDark
                        ? 'border-white/10 text-zinc-400'
                        : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    <span>{enable408 ? '✓ 已启用 408 统考' : '+ 启用 408 统考'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnableMath(v => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                      enableMath
                        ? 'border-purple-500/40 bg-purple-500/10 text-purple-600 dark:text-purple-300'
                        : isDark
                        ? 'border-white/10 text-zinc-400'
                        : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    <span>{enableMath ? '✓ 已启用考研数学' : '当前为不考数学'}</span>
                  </button>
                </div>

                {/* 目标总分滑块 */}
                <div className={`rounded-2xl border p-4 space-y-3 ${
                  isDark ? 'border-white/[0.08] bg-white/[0.03]' : 'border-slate-200/80 bg-slate-50/70'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">目标初试总分锚定</span>
                    <span className={`text-xl font-bold font-mono tabular-nums ${
                      isDark ? 'text-[#f9ae65]' : 'text-indigo-600'
                    }`}>
                      {targetScore} <span className="text-xs font-normal opacity-70">/ 500 分</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={450}
                    step={5}
                    value={targetScore}
                    onChange={e => setTargetScore(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                    aria-label="目标初试总分"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums opacity-70">
                    <span>300 国家线基准</span>
                    <span>380 强校稳妥线</span>
                    <span>420+ 冲刺顶尖</span>
                  </div>
                </div>
              </div>

              {/* 右侧：四科目标分差雷达图 */}
              <div className={`rounded-2xl border p-5 flex flex-col items-center gap-3 ${
                isDark ? 'border-white/[0.08] bg-[#14161b]' : 'border-slate-200/80 bg-slate-50/80'
              }`}>
                <div className="w-full flex items-center justify-between">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-indigo-500" />
                    四科目标分差雷达图
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-emerald-600 dark:text-emerald-400 font-semibold">
                    需净提分 +{Math.max(15, targetScore - scoreBreakdown.baselineTotal)} 分
                  </span>
                </div>

                <svg viewBox="0 0 260 240" className="w-full max-w-[260px] h-auto select-none">
                  {[0.35, 0.6, 0.85, 1].map((scale, idx) => (
                    <polygon
                      key={idx}
                      points={axes
                        .map(a => {
                          const r = scale * radius
                          return `${(cx + r * Math.cos(a.angle)).toFixed(1)},${(cy + r * Math.sin(a.angle)).toFixed(1)}`
                        })
                        .join(' ')}
                      fill="none"
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'}
                      strokeWidth="1"
                    />
                  ))}
                  {axes.map((a, idx) => (
                    <line
                      key={idx}
                      x1={cx}
                      y1={cy}
                      x2={cx + radius * Math.cos(a.angle)}
                      y2={cy + radius * Math.sin(a.angle)}
                      stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)'}
                      strokeWidth="1"
                    />
                  ))}
                  {/* 摸底基准线 */}
                  <polygon
                    points={toPoints(a => a.baseRatio)}
                    fill={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.12)'}
                    stroke={isDark ? 'rgba(148,163,184,0.55)' : 'rgba(100,116,139,0.5)'}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* 目标线 */}
                  <polygon
                    points={toPoints(a => a.ratio)}
                    fill={isDark ? 'rgba(242,127,36,0.24)' : 'rgba(79,70,229,0.22)'}
                    stroke={isDark ? '#f27f24' : '#4f46e5'}
                    strokeWidth="2.2"
                  />
                  {axes.map((a, idx) => {
                    const lx = cx + (radius + 24) * Math.cos(a.angle)
                    const ly = cy + (radius + 20) * Math.sin(a.angle)
                    return (
                      <g key={idx}>
                        <text
                          x={lx}
                          y={ly - 3}
                          textAnchor="middle"
                          className={`text-[11px] font-bold ${isDark ? 'fill-zinc-200' : 'fill-slate-700'}`}
                        >
                          {a.label}
                        </text>
                        <text
                          x={lx}
                          y={ly + 10}
                          textAnchor="middle"
                          className={`text-[10px] font-mono ${isDark ? 'fill-[#f9ae65]' : 'fill-indigo-600'}`}
                        >
                          {a.value}
                        </text>
                      </g>
                    )
                  })}
                </svg>

                <div className="w-full grid grid-cols-2 gap-2 text-[11px] font-mono tabular-nums">
                  <div className={`rounded-xl px-2.5 py-2 border ${isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-slate-200/70 bg-white'}`}>
                    政治 {scoreBreakdown.politics} · 英语 {scoreBreakdown.english}
                  </div>
                  <div className={`rounded-xl px-2.5 py-2 border ${isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-slate-200/70 bg-white'}`}>
                    {enableMath ? `数学 ${scoreBreakdown.math} · ` : ''}{enable408 ? '408' : '专业'} {scoreBreakdown.major}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="text-center space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/25">
                  <Sparkles className="w-3 h-3" />
                  <span>STEP 2 · 15 秒实弹初体验（支持 Space 翻面 · 按 3 秒杀）</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">体验一次 SM-2 记忆引擎，立即解锁首体验激励</h2>
              </div>

              {/* 交互闪卡卡片 */}
              <div
                onClick={() => setFlipped(v => !v)}
                className={`rounded-3xl border p-6 sm:p-7 transition-all cursor-pointer select-none ${
                  flipped
                    ? isDark
                      ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                      : 'border-emerald-300 bg-emerald-50/45'
                    : isDark
                    ? 'border-white/[0.1] bg-[#14161b] hover:border-[#f27f24]/45'
                    : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-600 text-white">
                      {demoCard.tag}
                    </span>
                    <span className="text-[11px] font-mono text-amber-600 dark:text-amber-300 font-semibold">
                      {demoCard.sourceBadge}
                    </span>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                    <RotateCw className="w-3 h-3" />
                    <span>{flipped ? '点击或按 Space 翻回题干' : '点击或按 Space 翻面看解析'}</span>
                  </span>
                </div>

                {!flipped ? (
                  <div className="space-y-4 py-3">
                    <div className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                      {demoCard.subjectLabel}
                    </div>
                    <p className="text-base sm:text-lg font-semibold leading-relaxed">
                      {demoCard.question}
                    </p>
                    <div className="pt-2 flex items-center justify-between">
                      <span className={`text-xs ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>{demoCard.hint}</span>
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-slate-900 text-white'
                      }`}>
                        按 Space / 点击翻面
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 py-1">
                    <div className="text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-300">
                      ✅ {demoCard.answerTitle}
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-slate-700'}`}>
                      {demoCard.answerBody}
                    </p>
                    <div className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
                      isDark ? 'border-amber-500/30 bg-amber-500/10 text-amber-200' : 'border-amber-200 bg-amber-50 text-amber-900'
                    }`}>
                      💡 {demoCard.mnemonic}
                    </div>
                  </div>
                )}
              </div>

              {/* 翻面后三档间隔预测自评 */}
              {flipped && (
                <div className="space-y-3 animate-fade-in-up">
                  <div className="grid grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => void handleRateSm2(1)}
                      className={`rounded-2xl border p-3 text-center transition-all active:scale-95 cursor-pointer ${
                        isDark ? 'border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200' : 'border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800'
                      }`}
                    >
                      <div className="text-[11px] font-mono opacity-75">[1] &lt; 10 分钟</div>
                      <div className="text-xs sm:text-sm font-bold mt-0.5">忘记</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRateSm2(2)}
                      className={`rounded-2xl border p-3 text-center transition-all active:scale-95 cursor-pointer ${
                        isDark ? 'border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200' : 'border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800'
                      }`}
                    >
                      <div className="text-[11px] font-mono opacity-75">[2] 1 天后</div>
                      <div className="text-xs sm:text-sm font-bold mt-0.5">模糊</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRateSm2(3)}
                      className={`rounded-2xl border p-3 text-center transition-all active:scale-95 cursor-pointer ring-2 ring-emerald-500/35 ${
                        isDark ? 'border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200' : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      <div className="text-[11px] font-mono opacity-75">[3] 4 天后</div>
                      <div className="text-xs sm:text-sm font-bold mt-0.5">秒杀熟练 ⚡</div>
                    </button>
                  </div>
                </div>
              )}

              {/* 正反馈与积分提示 */}
              {sm2Rated && (
                <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 animate-fade-in-up ${
                  isDark ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200' : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <div>
                      <div className="text-xs sm:text-sm font-bold">
                        SM-2 已智能排期：{sm2Rated.nextInterval}
                      </div>
                      {rewardMsg && (
                        <div className="text-xs opacity-90 mt-0.5 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{rewardMsg}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                      isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    <span>生成今日作战单</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="text-center space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
                  <ClipboardList className="w-3 h-3" />
                  <span>STEP 3 · 今日第一张「最小可行研学作战单」</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                  已为你生成「{selectedPreset.label} · {targetScore}分」起手作战单
                </h2>
                <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                  进入主控舱后将固定在驾驶舱顶部「今日五步闭环轨道」下方，随时一键直达。
                </p>
              </div>

              <div className="space-y-2.5">
                {missionItems.map((item, idx) => {
                  const Icon = idx === 0 ? Layers : idx === 1 ? Target : Timer
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                        isDark ? 'border-white/[0.08] bg-white/[0.03]' : 'border-slate-200/80 bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isDark ? 'bg-[#f27f24]/15 text-[#f9ae65]' : 'bg-indigo-50 text-indigo-600'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold truncate">{item.title}</div>
                          <div className={`text-[11px] truncate mt-0.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                            {item.meta}
                          </div>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono shrink-0 ${
                        item.done
                          ? 'bg-emerald-500/15 text-emerald-600 font-bold'
                          : isDark
                          ? 'bg-white/[0.06] text-zinc-400'
                          : 'bg-white border border-slate-200 text-slate-500'
                      }`}>
                        {item.done ? '已预热 ✓' : `任务 0${idx + 1}`}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* 底部导航操作栏 */}
        <div className={`flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t shrink-0 ${
          isDark ? 'border-white/[0.08] bg-white/[0.02]' : 'border-slate-200/70 bg-slate-50/70'
        }`}>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(s => (s === 3 ? 2 : 1))}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  isDark ? 'border-white/10 text-zinc-300 hover:bg-white/[0.06]' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                上一步
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {step === 1 && (
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <span>下一步：15 秒实弹体验</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(3)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <span>{sm2Rated ? '查看今日作战单' : '跳过体验，直接生成作战单'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {step === 3 && (
              <button
                type="button"
                disabled={submittingMission}
                onClick={() => void handleFinishAndEnter()}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-60 shadow-sm ${
                  isDark ? 'bg-[#f27f24] text-[#07080a]' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{submittingMission ? '正在配置专属驾驶舱…' : '进入主控舱'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

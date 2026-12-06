import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ClipboardList,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react'
import type { StudyPlanResponse, StudyProgressOverview } from '../../services/api'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import type { OnboardingMissionSnapshot } from '../InteractiveTourGuide'

interface QuestPipelineBarProps {
  userKey: string
  progressOverview: StudyProgressOverview | null
  studyPlan: StudyPlanResponse | null
  noteCount?: number
  focusMinutesToday?: number
}

interface PipelineNode {
  id: string
  stepLabel: string
  title: string
  metric: string
  to: string
  done: boolean
  icon: any
}

export default function QuestPipelineBar({
  userKey,
  progressOverview,
  studyPlan,
  noteCount = 0,
  focusMinutesToday = 0,
}: QuestPipelineBarProps) {
  const { isDark, isEyecare } = useThemeStyle()
  const [mission, setMission] = useState<OnboardingMissionSnapshot | null>(() => {
    try {
      const raw = localStorage.getItem(`coreforge_onboarding_mission_v1:${userKey}`)
      return raw ? (JSON.parse(raw) as OnboardingMissionSnapshot) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    const reload = () => {
      try {
        const raw = localStorage.getItem(`coreforge_onboarding_mission_v1:${userKey}`)
        setMission(raw ? (JSON.parse(raw) as OnboardingMissionSnapshot) : null)
      } catch {
        setMission(null)
      }
    }
    window.addEventListener('coreforge-onboarding-mission-updated', reload)
    return () => window.removeEventListener('coreforge-onboarding-mission-updated', reload)
  }, [userKey])

  const toggleMissionItem = (id: string) => {
    if (!mission) return
    const next: OnboardingMissionSnapshot = {
      ...mission,
      items: mission.items.map(item => (item.id === id ? { ...item, done: !item.done } : item)),
    }
    setMission(next)
    try {
      localStorage.setItem(`coreforge_onboarding_mission_v1:${userKey}`, JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  const nodes: PipelineNode[] = useMemo(() => {
    const planTasks = studyPlan?.plan?.dailyTasks || []
    const planDone = planTasks.some(t => t.done) || Boolean(mission)
    const attempted = progressOverview?.summary?.totalQuestionsAttempted ?? 0
    const errorPending = progressOverview?.summary?.errorPending ?? 0
    const errorMastered = progressOverview?.summary?.errorMastered ?? 0
    const flashDue = progressOverview?.summary?.flashcardsDue ?? 0
    const flashTotal = progressOverview?.summary?.flashcardsTotal ?? 0

    return [
      {
        id: 'plan',
        stepLabel: '01 定标规划',
        title: '锚定今日配比',
        metric: mission ? `目标 ${mission.targetScore}分` : planTasks.length > 0 ? `${planTasks.length} 项任务` : '点击制定',
        to: '/plan',
        done: planDone,
        icon: CalendarCheck2,
      },
      {
        id: 'build',
        stepLabel: '02 精读建构',
        title: 'Obsidian 沉淀',
        metric: noteCount > 0 ? `${noteCount} 篇笔记` : focusMinutesToday > 0 ? `专注 ${focusMinutesToday}m` : '打开工作台',
        to: '/editor',
        done: focusMinutesToday >= 15,
        icon: BookOpen,
      },
      {
        id: 'quiz',
        stepLabel: '03 真题演练',
        title: '实弹做题诊断',
        metric: attempted > 0 ? `已练 ${attempted} 题` : '立即开练',
        to: '/quiz',
        done: attempted > 0,
        icon: Target,
      },
      {
        id: 'errors',
        stepLabel: '04 错题归因',
        title: '清零薄弱考点',
        metric: errorPending > 0 ? `待攻克 ${errorPending} 题` : errorMastered > 0 ? `已攻克 ${errorMastered} 题` : '错题本',
        to: '/quiz?tab=errors',
        done: errorMastered > 0 && errorPending === 0,
        icon: RotateCcw,
      },
      {
        id: 'flashcards',
        stepLabel: '05 闪卡固牢',
        title: 'SM-2 抗遗忘',
        metric: flashDue > 0 ? `待复习 ${flashDue} 张` : flashTotal > 0 ? `${flashTotal} 张稳固` : '复习队列',
        to: '/study?tab=flashcards',
        done: flashTotal > 0 && flashDue === 0,
        icon: Layers,
      },
    ]
  }, [progressOverview, studyPlan, noteCount, focusMinutesToday, mission])

  const activeIdx = Math.max(0, nodes.findIndex(n => !n.done))
  const completedCount = nodes.filter(n => n.done).length
  const nextNode = nodes[activeIdx] || nodes[0]

  return (
    <section
      aria-label="今日五步提分闭环轨道"
      className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
        isDark
          ? 'border-white/[0.08] bg-[#101114]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
          : isEyecare
          ? 'border-[#dbe4d6] bg-[#fafbf8]/95'
          : 'border-slate-200/80 bg-white/95 shadow-xs'
      }`}
    >
      {/* 标题行 */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
            isDark ? 'bg-[#f27f24]/20 text-[#f9ae65]' : isEyecare ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-50 text-indigo-700'
          }`}>
            <Sparkles className="w-3 h-3" />
            <span>今日五步提分闭环</span>
          </span>
          <span className={`text-xs font-mono tabular-nums ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
            {completedCount} / {nodes.length} 已推进
          </span>
        </div>

        <Link
          to={nextNode.to}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
            isDark
              ? 'bg-[#f27f24] hover:bg-[#ea580c] text-[#07080a]'
              : isEyecare
              ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <span>推进下一步：{nextNode.title}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 横向发光 5 步轨道 */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {nodes.map((node, idx) => {
          const Icon = node.icon
          const isCurrent = !node.done && idx === activeIdx
          return (
            <Link
              key={node.id}
              to={node.to}
              className={`group relative rounded-xl border p-3 transition-all hover:-translate-y-0.5 ${
                node.done
                  ? isDark
                    ? 'border-emerald-500/35 bg-emerald-500/10'
                    : 'border-emerald-200 bg-emerald-50/75'
                  : isCurrent
                  ? isDark
                    ? 'border-[#f27f24]/60 bg-[#f27f24]/12 ring-1 ring-[#f27f24]/30'
                    : 'border-indigo-400 bg-indigo-50/75 ring-1 ring-indigo-300/60'
                  : isDark
                  ? 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                  : 'border-slate-200/80 bg-slate-50/60 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className={`text-[10px] font-mono font-bold tracking-wider ${
                  node.done
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : isCurrent
                    ? isDark ? 'text-[#f9ae65]' : 'text-indigo-600'
                    : isDark ? 'text-zinc-500' : 'text-slate-400'
                }`}>
                  {node.stepLabel}
                </span>
                {node.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${
                    isCurrent
                      ? isDark ? 'text-[#f27f24]' : 'text-indigo-600'
                      : isDark ? 'text-zinc-500' : 'text-slate-400'
                  }`} />
                )}
              </div>
              <div className={`text-xs font-bold truncate ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>
                {node.title}
              </div>
              <div className={`text-[11px] font-mono tabular-nums truncate mt-0.5 ${
                isDark ? 'text-zinc-400' : 'text-slate-500'
              }`}>
                {node.metric}
              </div>
            </Link>
          )
        })}
      </div>

      {/* 最小可行研学作战单（来自 30 秒定标舱） */}
      {mission && mission.items.length > 0 && (
        <div className={`mt-3 pt-3 border-t flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 ${
          isDark ? 'border-white/[0.07]' : 'border-slate-200/70'
        }`}>
          <div className="flex items-center gap-1.5 text-[11px] font-bold shrink-0">
            <ClipboardList className="w-3.5 h-3.5 text-indigo-500" />
            <span>今日起手作战单 · {mission.presetLabel}：</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 flex-1">
            {mission.items.map(item => (
              <div
                key={item.id}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] ${
                  item.done
                    ? isDark
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 line-through opacity-75'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-800 line-through opacity-75'
                    : isDark
                    ? 'border-white/10 bg-white/[0.03] text-zinc-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMissionItem(item.id)}
                  aria-label={`标记完成：${item.title}`}
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center border cursor-pointer shrink-0 ${
                    item.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-400/60'
                  }`}
                >
                  {item.done && <Check className="w-2.5 h-2.5" />}
                </button>
                <Link to={item.to} className="hover:underline truncate max-w-[230px]">
                  {item.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

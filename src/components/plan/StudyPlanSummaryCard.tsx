import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck2, Sparkles } from 'lucide-react'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import type { StudyPlanResponse } from '../../services/api'

interface StudyPlanSummaryCardProps {
  data: StudyPlanResponse | null
  loading?: boolean
}

const SUBJECT_BAR_META = [
  { key: 'cs_408' as const, label: '408', color: '#10b981' },
  { key: 'math' as const, label: '数学', color: '#0ea5e9' },
  { key: 'english' as const, label: '英语', color: '#8b5cf6' },
  { key: 'politics' as const, label: '政治', color: '#f59e0b' },
]

export default function StudyPlanSummaryCard({ data, loading = false }: StudyPlanSummaryCardProps) {
  const { isDark, isEyecare, isMinimal } = useThemeStyle()

  const palette = useMemo(() => {
    if (isDark) {
      return {
        card: 'bg-[#101114] border-white/[0.08] text-[#F4F4F5]',
        sub: 'bg-[#16181D] border-white/[0.07]',
        title: 'text-[#F4F4F5]',
        muted: 'text-[#A1A1AA]',
        accent: 'text-[#f9ae65]',
        btnPrimary: 'bg-gradient-to-r from-[#f27f24] to-[#ea580c] text-white',
      }
    }
    if (isEyecare) {
      return {
        card: 'bg-[#FAFBF8] border-[#E1E9DF] text-[#243329]',
        sub: 'bg-[#EBF0E7]/65 border-[#E1E9DF]',
        title: 'text-[#243329]',
        muted: 'text-[#4A5D50]',
        accent: 'text-emerald-800',
        btnPrimary: 'bg-[#2D6A4F] text-white hover:bg-[#23543e]',
      }
    }
    if (isMinimal) {
      return {
        card: 'bg-white border-zinc-200 text-zinc-900',
        sub: 'bg-zinc-50 border-zinc-200/80',
        title: 'text-zinc-900',
        muted: 'text-zinc-500',
        accent: 'text-zinc-900',
        btnPrimary: 'bg-zinc-900 text-white hover:bg-black',
      }
    }
    return {
      card: 'bg-white border-slate-200/80 text-slate-900 shadow-xs',
      sub: 'bg-slate-50/80 border-slate-200/70',
      title: 'text-slate-900',
      muted: 'text-slate-500',
      accent: 'text-indigo-700',
      btnPrimary: 'bg-[#0071E3] text-white hover:bg-[#0077ED]',
    }
  }, [isDark, isEyecare, isMinimal])

  const plan = data?.plan
  const metrics = data?.liveMetrics
  const subjectMinutes = plan?.subjectMinutes || { cs_408: 85, math: 80, english: 45, politics: 30 }
  const totalMin = Math.max(
    1,
    subjectMinutes.cs_408 + subjectMinutes.math + subjectMinutes.english + subjectMinutes.politics
  )

  return (
    <div className={`rounded-xl sm:rounded-2xl border p-5 space-y-3.5 ${palette.card}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarCheck2 className={`w-4 h-4 ${palette.accent}`} />
          <h2 className={`text-sm font-semibold ${palette.title}`}>今日学习计划配比</h2>
        </div>
        <span className={`text-xs font-mono font-bold tabular-nums ${palette.accent}`}>
          {plan ? `${plan.dailyHours}h / 天` : '—'}
        </span>
      </div>

      {loading && !plan ? (
        <div className="space-y-2.5">
          <div className="h-3 rounded-full bg-slate-200/60 dark:bg-white/5 animate-pulse" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-11 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
            <div className="h-11 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
          </div>
        </div>
      ) : (
        <>
          <div className="w-full h-2.5 rounded-full overflow-hidden flex gap-0.5 bg-black/5 dark:bg-white/10">
            {SUBJECT_BAR_META.map(item => {
              const pct = Math.round((subjectMinutes[item.key] / totalMin) * 100)
              return (
                <div
                  key={item.key}
                  style={{ width: `${pct}%`, backgroundColor: item.color }}
                  title={`${item.label} ${subjectMinutes[item.key]} 分钟 (${pct}%)`}
                />
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {SUBJECT_BAR_META.map(item => {
              const mins = subjectMinutes[item.key]
              const pct = Math.round((mins / totalMin) * 100)
              return (
                <div key={item.key} className={`rounded-xl border px-2.5 py-2 flex items-center justify-between ${palette.sub}`}>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className={`text-xs font-semibold ${palette.title}`}>{item.label}</span>
                  </div>
                  <span className={`text-2xs font-mono font-bold tabular-nums ${palette.muted}`}>
                    {mins}m · {pct}%
                  </span>
                </div>
              )
            })}
          </div>

          <div className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${palette.sub}`}>
            <div className="text-2xs space-y-0.5">
              <div className={`font-semibold ${palette.title}`}>今日量化目标进度</div>
              <div className={`font-mono tabular-nums ${palette.muted}`}>
                刷题 {metrics?.todayQuestionsDone ?? 0}/{plan?.dailyQuestionGoal ?? 20} 题 · 背词 {metrics?.todayVocabDone ?? 0}/{plan?.dailyVocabGoal ?? 30} 词
              </div>
            </div>
            <Link
              to="/plan?optimize=1"
              className={`px-2.5 py-1.5 rounded-lg text-2xs font-bold inline-flex items-center gap-1 shrink-0 active:scale-95 transition-all ${palette.btnPrimary}`}
            >
              <Sparkles className="w-3 h-3" />
              <span>AI 调优</span>
            </Link>
          </div>

          <Link
            to="/plan"
            className={`w-full py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/5 ${palette.sub} ${palette.title}`}
          >
            <span>管理每日计划与配比</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </>
      )}
    </div>
  )
}

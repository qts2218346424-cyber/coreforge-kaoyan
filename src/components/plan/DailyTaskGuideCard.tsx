import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import type { StudyDailyTask, StudyGoalsConfig } from '../../services/api'

interface DailyTaskGuideCardProps {
  plan: StudyGoalsConfig | null
  loading?: boolean
  onToggleTask: (taskId: string) => void
  togglingIds?: Record<string, boolean>
  variant?: 'mobile' | 'desktop'
}

const DOMAIN_LABEL: Record<StudyDailyTask['domain'], string> = {
  cs_408: '408',
  math: '数学',
  english: '英语',
  politics: '政治',
  general: '综合',
}

export default function DailyTaskGuideCard({
  plan,
  loading = false,
  onToggleTask,
  togglingIds = {},
  variant = 'desktop',
}: DailyTaskGuideCardProps) {
  const { isEyecare, isDark, isMinimal } = useThemeStyle()
  const [expanded, setExpanded] = useState(false)

  const tasks = plan?.dailyTasks || []
  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter(t => t.done).length
    const pct = total > 0 ? Math.round((done / total) * 100) : 0
    const nextTask = tasks.find(t => !t.done) || null
    const doneMin = tasks
      .filter(t => t.done)
      .reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0)
    const totalMin = tasks.reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0)
    return { total, done, pct, nextTask, doneMin, totalMin }
  }, [tasks])

  const palette = useMemo(() => {
    if (isDark) {
      return {
        card: 'bg-[#101114] border-white/[0.08] text-[#F4F4F5]',
        subCard: 'bg-[#16181D] border-white/[0.07]',
        guideBox: 'bg-[#16181D] border-[#f27f24]/35',
        iconBox: 'bg-[#f27f24]/15 text-[#f9ae65]',
        badge: 'bg-white/10 text-zinc-200',
        primaryBtn: 'bg-gradient-to-r from-[#f27f24] to-[#ea580c] text-white hover:brightness-110',
        secondaryBtn: 'bg-white/[0.05] border-white/[0.12] text-[#E4E4E7] hover:bg-white/[0.09]',
        title: 'text-[#F4F4F5]',
        muted: 'text-[#A1A1AA]',
        subtle: 'text-[#71717A]',
        dot: 'bg-[#f27f24]',
        accentText: 'text-[#f9ae65]',
        checkDone: 'bg-[#f27f24] border-[#f27f24] text-white',
        checkTodo: 'border-white/25 hover:border-[#f27f24]',
        barFill: 'bg-[#f27f24]',
      }
    }
    if (isEyecare) {
      return {
        card: 'bg-[#FAFBF8] border-[#E1E9DF] text-[#243329]',
        subCard: 'bg-[#EBF0E7]/60 border-[#E1E9DF]',
        guideBox: 'bg-gradient-to-r from-emerald-50/90 via-teal-50/60 to-green-50/80 border-emerald-200/80',
        iconBox: 'bg-emerald-100 text-emerald-800',
        badge: 'bg-emerald-100/90 text-emerald-800',
        primaryBtn: 'bg-[#2D6A4F] text-white hover:bg-[#23543e]',
        secondaryBtn: 'bg-[#FAFBF8] border-[#CCD8C8] text-[#243329] hover:bg-[#EBF0E7]',
        title: 'text-[#243329]',
        muted: 'text-[#4A5D50]',
        subtle: 'text-[#738779]',
        dot: 'bg-emerald-600',
        accentText: 'text-emerald-800',
        checkDone: 'bg-[#2D6A4F] border-[#2D6A4F] text-white',
        checkTodo: 'border-[#B7C9B4] hover:border-[#2D6A4F]',
        barFill: 'bg-[#2D6A4F]',
      }
    }
    if (isMinimal) {
      return {
        card: 'bg-white border-zinc-200 text-zinc-900',
        subCard: 'bg-zinc-50 border-zinc-200/80',
        guideBox: 'bg-zinc-50 border-zinc-200',
        iconBox: 'bg-zinc-100 text-zinc-800',
        badge: 'bg-zinc-100 text-zinc-800',
        primaryBtn: 'bg-zinc-900 text-white hover:bg-black',
        secondaryBtn: 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-50',
        title: 'text-zinc-900',
        muted: 'text-zinc-600',
        subtle: 'text-zinc-400',
        dot: 'bg-zinc-800',
        accentText: 'text-zinc-800',
        checkDone: 'bg-zinc-900 border-zinc-900 text-white',
        checkTodo: 'border-zinc-300 hover:border-zinc-700',
        barFill: 'bg-zinc-900',
      }
    }
    return {
      card: 'bg-white border-slate-200/80 text-slate-900 shadow-xs',
      subCard: 'bg-slate-50/80 border-slate-200/70',
      guideBox: 'bg-gradient-to-r from-indigo-50/90 via-blue-50/70 to-sky-50/80 border-indigo-200/80',
      iconBox: 'bg-indigo-100 text-indigo-700',
      badge: 'bg-indigo-50 text-indigo-700',
      primaryBtn: 'bg-[#0071E3] text-white hover:bg-[#0077ED]',
      secondaryBtn: 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50',
      title: 'text-slate-900',
      muted: 'text-slate-600',
      subtle: 'text-slate-400',
      dot: 'bg-indigo-600',
      accentText: 'text-indigo-700',
      checkDone: 'bg-[#0071E3] border-[#0071E3] text-white',
      checkTodo: 'border-slate-300 hover:border-[#0071E3]',
      barFill: 'bg-[#0071E3]',
    }
  }, [isDark, isEyecare, isMinimal])

  const collapseLimit = variant === 'mobile' ? 3 : 4
  const visibleTasks = expanded ? tasks : tasks.slice(0, collapseLimit)

  const renderSourceBadge = (source?: StudyDailyTask['source']) => {
    if (source === 'ai') {
      return (
        <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-rose-500/12 text-rose-600 dark:text-rose-300 border border-rose-500/20 shrink-0">
          AI推荐
        </span>
      )
    }
    if (source === 'auto') {
      return (
        <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/20 shrink-0">
          自动核销
        </span>
      )
    }
    return (
      <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shrink-0">
        自定
      </span>
    )
  }

  return (
    <section className={`rounded-xl sm:rounded-2xl border p-3.5 sm:p-5 space-y-3 transition-all ${palette.card}`}>
      {/* 头部：标题 + 完成进度 + 调整计划 & AI优化 */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${palette.iconBox}`}>
            <Target className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className={`text-xs sm:text-sm font-extrabold tracking-tight ${palette.title}`}>
                今日任务引导
              </h3>
              <span className={`px-2 py-0.5 rounded-full text-2xs font-bold tabular-nums ${palette.badge}`}>
                {stats.done}/{stats.total} · {stats.pct}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            to="/plan"
            className={`px-2.5 py-1.5 rounded-lg border text-2xs sm:text-xs font-semibold inline-flex items-center gap-1 transition-all active:scale-[0.98] ${palette.secondaryBtn}`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>调整计划</span>
          </Link>
          <Link
            to="/plan?optimize=1"
            className={`px-2.5 py-1.5 rounded-lg text-2xs sm:text-xs font-bold inline-flex items-center gap-1 shadow-xs transition-all active:scale-[0.98] ${palette.primaryBtn}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI 优化</span>
          </Link>
        </div>
      </div>

      {/* 加载骨架屏 */}
      {loading && !plan ? (
        <div className="space-y-2 py-1" aria-label="加载今日任务中">
          <div className="h-12 rounded-xl bg-slate-200/60 dark:bg-white/5 animate-pulse" />
          <div className="h-14 rounded-xl bg-slate-200/45 dark:bg-white/5 animate-pulse" />
          <div className="h-14 rounded-xl bg-slate-200/35 dark:bg-white/5 animate-pulse" />
        </div>
      ) : tasks.length === 0 ? (
        <div className={`rounded-xl border p-4 text-center space-y-2 ${palette.subCard}`}>
          <p className={`text-xs ${palette.muted}`}>还没有设置今日学习任务</p>
          <Link
            to="/plan"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${palette.primaryBtn}`}
          >
            <span>制定今日计划</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <>
          {/* 下一步心流引导条 (Next Best Action) */}
          {stats.nextTask ? (
            <div className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-3 ${palette.guideBox}`}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse shrink-0 ${palette.dot}`} />
                  <span className={`text-2xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                    下一步优先执行 · 约 {stats.nextTask.estimatedMinutes || 25} 分钟
                  </span>
                </div>
                <div className={`text-xs sm:text-[13px] font-bold truncate mt-0.5 ${palette.title}`}>
                  {stats.nextTask.title}
                </div>
              </div>
              <Link
                to={stats.nextTask.route || '/quiz'}
                className={`px-3 py-1.5 rounded-lg text-2xs sm:text-xs font-bold inline-flex items-center gap-1 shrink-0 active:scale-[0.98] transition-all ${palette.primaryBtn}`}
              >
                <span>{stats.nextTask.actionLabel || '立即开始'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${palette.guideBox}`}>
              <div className={`text-xs font-bold ${palette.accentText}`}>
                今日学习任务已全部达成！累计计划时长 {stats.doneMin || stats.totalMin} 分钟
              </div>
              <Link to="/plan" className={`text-2xs font-bold underline shrink-0 ${palette.accentText}`}>
                加练一项 →
              </Link>
            </div>
          )}

          {/* 任务列表 */}
          <div className="space-y-1.5">
            {visibleTasks.map(task => {
              const hasSub = typeof task.progressTarget === 'number' && task.progressTarget > 1
              const cur = Math.min(task.progressTarget || 0, task.progressCurrent || 0)
              const subPct = hasSub ? Math.min(100, Math.round((cur / (task.progressTarget || 1)) * 100)) : 0
              const isBusy = Boolean(togglingIds[task.id])

              return (
                <div
                  key={task.id}
                  className={`rounded-xl border px-3 py-2.5 flex items-start gap-2.5 transition-all duration-200 ${palette.subCard} ${
                    task.done ? 'opacity-65' : ''
                  }`}
                >
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => onToggleTask(task.id)}
                    aria-label={task.done ? '标记为未完成' : '标记为已完成'}
                    className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-90 ${
                      task.done ? palette.checkDone : palette.checkTodo
                    }`}
                  >
                    {task.done && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`px-1.5 py-0.5 rounded text-2xs font-semibold border ${palette.secondaryBtn}`}>
                        {DOMAIN_LABEL[task.domain] || '综合'}
                      </span>
                      {renderSourceBadge(task.source)}
                      {task.estimatedMinutes && (
                        <span className={`text-2xs font-mono tabular-nums ${palette.subtle}`}>
                          {task.estimatedMinutes}m
                        </span>
                      )}
                    </div>

                    <div className={`text-xs sm:text-[13px] font-semibold mt-1 leading-snug ${palette.title} ${task.done ? 'line-through' : ''}`}>
                      {task.title}
                    </div>

                    {(task.reason || hasSub) && (
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <span className={`text-2xs truncate ${palette.subtle}`}>
                          {task.reason || ''}
                        </span>
                        {hasSub && (
                          <span className={`text-2xs font-mono font-bold tabular-nums shrink-0 ${palette.accentText}`}>
                            {cur}/{task.progressTarget}{task.progressUnit || ''}
                          </span>
                        )}
                      </div>
                    )}

                    {hasSub && (
                      <div className="mt-1.5 w-full h-1 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${palette.barFill}`}
                          style={{ width: `${subPct}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {!task.done && task.route && (
                    <Link
                      to={task.route}
                      className={`mt-0.5 px-2.5 py-1 rounded-lg border text-2xs font-semibold shrink-0 transition-all active:scale-95 ${palette.secondaryBtn}`}
                    >
                      {task.actionLabel || '去执行'} →
                    </Link>
                  )}
                </div>
              )
            })}
          </div>

          {/* 展开/收起 */}
          {tasks.length > collapseLimit && (
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              className={`w-full py-1.5 rounded-lg text-2xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5 ${palette.muted}`}
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>收起部分任务</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>展开全部今日任务（共 {tasks.length} 项）</span>
                </>
              )}
            </button>
          )}
        </>
      )}
    </section>
  )
}

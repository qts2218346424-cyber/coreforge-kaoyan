import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react'
import {
  api,
  type BookMistakeItem,
  type StudyDailyTask,
  type TodayChecklistResponse,
} from '../../services/api'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import ScoreGapCard from '../score/ScoreGapCard'
import QuickBookMistakeModal from '../mistakes/QuickBookMistakeModal'
import {
  enqueueOfflineMutation,
  flushOfflineMutations,
  loadChecklistCache,
  saveChecklistCache,
} from '../../utils/offlineStore'
import {
  getPomodoroSyncState,
  onPomodoroSync,
  setPomodoroSyncState,
} from '../../utils/pomodoroSync'

interface TodayChecklistDashboardProps {
  compact?: boolean
  hideScoreGap?: boolean
  customTasks?: StudyDailyTask[]
  onToggleCustomTask?: (taskId: string) => void
  togglingTaskIds?: Record<string, boolean>
}

const STAGE_PILLS = [
  { id: 'foundation', label: '基础' },
  { id: 'reinforcement', label: '强化' },
  { id: 'sprint', label: '冲刺' },
] as const

export default function TodayChecklistDashboard({
  compact = false,
  hideScoreGap = false,
  customTasks = [],
  onToggleCustomTask,
  togglingTaskIds = {},
}: TodayChecklistDashboardProps) {
  const { isDark, isEyecare, isMinimal } = useThemeStyle()
  const [data, setData] = useState<TodayChecklistResponse | null>(() => loadChecklistCache())
  const [loading, setLoading] = useState(!loadChecklistCache())
  const [quickMistakeOpen, setQuickMistakeOpen] = useState(false)
  const [expandDueMistakes, setExpandDueMistakes] = useState(true)
  const [expandCustomTasks, setExpandCustomTasks] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [pomo, setPomo] = useState(() => getPomodoroSyncState())

  const theme = useMemo(() => {
    if (isDark) {
      return {
        card: 'bg-[#12141a] border-white/10 text-zinc-100',
        subCard: 'bg-white/[0.03] border-white/10',
        doneCard: 'bg-emerald-500/10 border-emerald-500/25',
        pillTrack: 'bg-white/[0.06] border-white/10',
        pillActive: 'bg-[#f27f24] text-[#07080a] font-bold shadow-xs',
        pillIdle: 'text-zinc-400 hover:text-zinc-200',
        primaryBtn: 'bg-[#f27f24] hover:bg-[#ea580c] text-[#07080a]',
        actionBtn: 'bg-[#f27f24] hover:bg-[#ea580c] text-[#07080a]',
        secondaryBtn: 'bg-white/[0.05] border-white/15 text-zinc-200 hover:bg-white/[0.09]',
        muted: 'text-zinc-400',
        dueBox: 'bg-[#f27f24]/10 border-[#f27f24]/30 text-amber-200',
        dueItem: 'bg-[#161922] border-white/10',
        accentIcon: 'text-[#f27f24]',
        rescueBox: 'bg-rose-500/10 border-rose-500/25',
        rescueTitle: 'text-rose-300',
        retestBox: 'bg-white/[0.04] border-white/12',
        retestTitle: 'text-zinc-200',
      }
    }
    if (isEyecare) {
      return {
        card: 'bg-[#FAFBF8] border-[#dce6d8] text-[#243329]',
        subCard: 'bg-[#F2F6EF] border-[#dce6d8]',
        doneCard: 'bg-[#E5EFE3] border-[#b7d1b3]',
        pillTrack: 'bg-[#EBF0E7] border-[#d3e0cf]',
        pillActive: 'bg-[#2D6A4F] text-white font-bold shadow-xs',
        pillIdle: 'text-[#4a5d50] hover:text-[#1b4332]',
        primaryBtn: 'bg-[#2D6A4F] hover:bg-[#23543e] text-white',
        actionBtn: 'bg-[#2D6A4F] hover:bg-[#23543e] text-white',
        secondaryBtn: 'bg-[#FAFBF8] border-[#c8d8c4] text-[#243329] hover:bg-[#EBF0E7]',
        muted: 'text-[#5a6e60]',
        dueBox: 'bg-[#EBF0E7] border-[#c5d9c0] text-[#1b4332]',
        dueItem: 'bg-[#FAFBF8] border-[#d3e0cf]',
        accentIcon: 'text-[#2D6A4F]',
        rescueBox: 'bg-[#F3F6EE] border-[#d3e0cf]',
        rescueTitle: 'text-[#2D6A4F]',
        retestBox: 'bg-[#F3F6EE] border-[#d3e0cf]',
        retestTitle: 'text-[#2D6A4F]',
      }
    }
    if (isMinimal) {
      return {
        card: 'bg-white border-zinc-200 text-zinc-900',
        subCard: 'bg-zinc-50 border-zinc-200/80',
        doneCard: 'bg-emerald-50/70 border-emerald-200',
        pillTrack: 'bg-zinc-100 border-zinc-200',
        pillActive: 'bg-zinc-900 text-white font-bold shadow-xs',
        pillIdle: 'text-zinc-600 hover:text-zinc-900',
        primaryBtn: 'bg-zinc-900 hover:bg-black text-white',
        actionBtn: 'bg-zinc-900 hover:bg-black text-white',
        secondaryBtn: 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50',
        muted: 'text-zinc-500',
        dueBox: 'bg-zinc-50 border-zinc-200 text-zinc-800',
        dueItem: 'bg-white border-zinc-200',
        accentIcon: 'text-zinc-800',
        rescueBox: 'bg-zinc-50 border-zinc-200',
        rescueTitle: 'text-zinc-800',
        retestBox: 'bg-zinc-50 border-zinc-200',
        retestTitle: 'text-zinc-800',
      }
    }
    return {
      card: 'bg-white border-slate-200/80 text-slate-900',
      subCard: 'bg-slate-50/80 border-slate-200/80',
      doneCard: 'bg-emerald-50/60 border-emerald-200/80',
      pillTrack: 'bg-slate-100 border-slate-200/80',
      pillActive: 'bg-slate-900 text-white font-bold shadow-xs',
      pillIdle: 'text-slate-600 hover:text-slate-900',
      primaryBtn: 'bg-slate-900 hover:bg-slate-800 text-white',
      actionBtn: 'bg-slate-900 hover:bg-slate-800 text-white',
      secondaryBtn: 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100',
      muted: 'text-slate-500',
      dueBox: 'bg-amber-50/70 border-amber-200/90 text-amber-900',
      dueItem: 'bg-white border-amber-200/70',
      accentIcon: 'text-amber-600',
      rescueBox: 'bg-rose-50/60 border-rose-200/70',
      rescueTitle: 'text-rose-700',
      retestBox: 'bg-slate-50/80 border-slate-200/80',
      retestTitle: 'text-slate-700',
    }
  }, [isDark, isEyecare, isMinimal])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3000)
  }

  const loadChecklist = useCallback(async () => {
    try {
      const res = await api.getTodayChecklist()
      setData(res)
      saveChecklistCache(res)
    } catch {
      const cached = loadChecklistCache()
      if (cached) setData(cached)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadChecklist()
    const onOnline = () => {
      flushOfflineMutations({
        createBookMistake: (p) => api.createBookMistake(p),
        reviewBookMistake: (id, r, m) => api.reviewBookMistake(id, r, m),
      }).then((n) => {
        if (n > 0) {
          showToast(`已同步 ${n} 条离线错题记录`)
          loadChecklist()
        }
      })
    }
    window.addEventListener('online', onOnline)
    return () => window.removeEventListener('online', onOnline)
  }, [loadChecklist])

  useEffect(() => {
    const unsub = onPomodoroSync(setPomo)
    const timer = setInterval(() => {
      setPomo(getPomodoroSyncState())
    }, 1000)
    return () => {
      unsub()
      clearInterval(timer)
    }
  }, [])

  const handleStageChange = async (nextOverride: 'auto' | 'foundation' | 'reinforcement' | 'sprint') => {
    try {
      await api.updateGoalSettings({ stageOverride: nextOverride })
      await loadChecklist()
      showToast('已切换备考阶段并刷新今日清单')
    } catch {}
  }

  const handleReviewDueItem = async (item: BookMistakeItem, result: 'correct' | 'wrong') => {
    try {
      const res = await api.reviewBookMistake(item.id, result, false)
      showToast(res.message)
      await loadChecklist()
    } catch {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        enqueueOfflineMutation({
          type: 'review_book_mistake',
          payload: { id: item.id, result, masterNow: false },
        })
        setData((prev) =>
          prev
            ? {
                ...prev,
                bookMistakesDue: prev.bookMistakesDue.filter((x) => x.id !== item.id),
              }
            : prev
        )
        showToast('离线已记录重做状态，联网后自动同步')
      }
    }
  }

  const togglePomodoro = () => {
    const current = getPomodoroSyncState()
    if (current.isRunning) {
      setPomodoroSyncState({ isRunning: false })
    } else {
      const nextTimeLeft = current.timeLeft <= 0 ? 25 * 60 : current.timeLeft
      setPomodoroSyncState({ isRunning: true, timeLeft: nextTimeLeft, mode: 'focus' })
    }
  }

  const resetPomodoro = () => {
    setPomodoroSyncState({ isRunning: false, timeLeft: 25 * 60, totalDuration: 25 * 60, mode: 'focus' })
  }

  const pomoMin = String(Math.floor((pomo.timeLeft || 0) / 60)).padStart(2, '0')
  const pomoSec = String((pomo.timeLeft || 0) % 60).padStart(2, '0')
  const customDoneCount = customTasks.filter((t) => t.done).length
  const currentStage = data?.stage || 'sprint'

  return (
    <div className={`space-y-4 min-w-0 ${hideScoreGap ? 'h-full flex flex-col' : ''}`}>
      {toast && (
        <div className={`rounded-xl px-3.5 py-2.5 text-xs font-bold shadow-sm ${theme.primaryBtn}`}>
          {toast}
        </div>
      )}

      {/* 1. 离目标院校还差几分 */}
      {!hideScoreGap && (
        <ScoreGapCard initialData={data?.scoreGap || null} variant="compact" onUpdated={loadChecklist} />
      )}

      {/* 2. 核心「今日清单」（合并阶段切换、3 步秒录错题、核心任务与个人计划勾选） */}
      <section className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 shadow-xs transition-colors ${hideScoreGap ? 'flex-1 flex flex-col justify-between' : ''} ${theme.card}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                今日清单
              </h2>

              {/* 对称三段式阶段切换胶囊（消除原生 select 在 Windows 下的基线偏移） */}
              <div
                role="group"
                aria-label="切换备考阶段"
                className={`inline-flex items-center p-0.5 rounded-lg border ${theme.pillTrack}`}
              >
                {STAGE_PILLS.map((pill) => {
                  const active = currentStage === pill.id
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => handleStageChange(pill.id)}
                      className={`inline-flex items-center justify-center h-6 px-2.5 rounded-md text-[11px] leading-none transition-all cursor-pointer ${
                        active ? theme.pillActive : theme.pillIdle
                      }`}
                    >
                      {pill.label}
                    </button>
                  )
                })}
              </div>
              {data?.stageOverride !== 'auto' && (
                <button
                  type="button"
                  onClick={() => handleStageChange('auto')}
                  className={`text-[11px] underline ${theme.muted}`}
                >
                  恢复自动
                </button>
              )}
            </div>
            <p className={`text-xs truncate ${theme.muted}`}>
              {data?.stageTip || '打开即练，每项一键直达'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/plan"
              className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1 transition-all ${theme.secondaryBtn}`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>调计划</span>
            </Link>
            <Link
              to="/plan?optimize=1"
              className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1 transition-all ${theme.secondaryBtn}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI 优化</span>
            </Link>
            <button
              type="button"
              onClick={() => setQuickMistakeOpen(true)}
              className={`h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1 shadow-xs transition-all active:scale-[0.98] ${theme.primaryBtn}`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>3 步秒录错题</span>
            </button>
          </div>
        </div>

        {loading && !data ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {(data?.checklistItems || []).map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-3 sm:p-3.5 flex items-center justify-between gap-3 transition-all ${
                  item.done ? theme.doneCard : theme.subCard
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      item.done ? 'text-emerald-600 dark:text-emerald-400' : 'opacity-30'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold truncate">{item.title}</div>
                    <div className={`text-xs truncate mt-0.5 ${theme.muted}`}>{item.subtitle}</div>
                  </div>
                </div>

                <Link
                  to={item.route}
                  className={`h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1 shrink-0 transition-all active:scale-[0.98] ${
                    item.done ? `border ${theme.secondaryBtn}` : theme.actionBtn
                  }`}
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* 到期习题册重做提醒直达列表（1/3/7/15天自动弹出） */}
        {data && data.bookMistakesDue.length > 0 && (
          <div className={`rounded-xl border p-3 space-y-2 ${theme.dueBox}`}>
            <button
              type="button"
              onClick={() => setExpandDueMistakes((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-extrabold"
            >
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className={`w-4 h-4 ${theme.accentIcon}`} />
                <span>今日到期重做提醒（{data.bookMistakesDue.length} 题，做对即移出）</span>
              </span>
              {expandDueMistakes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {expandDueMistakes && (
              <div className="space-y-1.5 pt-1">
                {data.bookMistakesDue.slice(0, compact ? 3 : 5).map((bm) => (
                  <div
                    key={bm.id}
                    className={`rounded-lg border px-3 py-2 flex items-center justify-between gap-2 ${theme.dueItem}`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">
                        重做 {bm.bookName} {bm.chapterName} 第 {bm.questionNo} 题
                      </div>
                      <div className={`text-[11px] ${theme.muted}`}>
                        错因：{bm.reason} {bm.questionType ? `· ${bm.questionType}` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleReviewDueItem(bm, 'correct')}
                        className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center justify-center"
                      >
                        重做对了
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReviewDueItem(bm, 'wrong')}
                        className="h-8 px-2 rounded-lg border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 text-[11px] font-bold inline-flex items-center justify-center"
                      >
                        又错了
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 个人学习计划自定打卡（与 /plan 双向同步，折叠收口不占屏） */}
        {customTasks.length > 0 && (
          <div className={`rounded-xl border p-3 space-y-2 ${theme.subCard}`}>
            <button
              type="button"
              onClick={() => setExpandCustomTasks((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-bold"
            >
              <span>
                个人计划打卡（已完成 {customDoneCount}/{customTasks.length}）
              </span>
              {expandCustomTasks ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {expandCustomTasks && (
              <div className="space-y-1.5 pt-1">
                {customTasks.map((task) => {
                  const busy = Boolean(togglingTaskIds[task.id])
                  return (
                    <div
                      key={task.id}
                      className={`rounded-lg border px-2.5 py-2 flex items-center justify-between gap-2 ${theme.dueItem}`}
                    >
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onToggleCustomTask?.(task.id)}
                        className="flex items-center gap-2 min-w-0 flex-1 text-left"
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                            task.done
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 dark:border-white/25'
                          }`}
                        >
                          {task.done && <Check className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-xs truncate ${
                            task.done ? 'line-through opacity-50' : 'font-semibold'
                          }`}
                        >
                          {task.title}
                        </span>
                      </button>
                      {task.route && (
                        <Link
                          to={task.route}
                          className="text-[11px] font-bold opacity-80 hover:opacity-100 shrink-0"
                        >
                          {task.actionLabel || '前往'}
                        </Link>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* 3. 整合随手工具条：番茄钟 + 薄弱点急救 + 复试准备包 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${theme.subCard}`}>
            <div className="flex items-center gap-2 min-w-0">
              <Timer className={`w-4 h-4 shrink-0 ${theme.accentIcon}`} />
              <div className="min-w-0">
                <div className={`text-[11px] font-bold ${theme.muted}`}>番茄专注</div>
                <div className="text-sm font-black font-mono tabular-nums">
                  {pomoMin}:{pomoSec}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={togglePomodoro}
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${theme.primaryBtn}`}
                aria-label={pomo.isRunning ? '暂停番茄钟' : '开始番茄钟'}
              >
                {pomo.isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={resetPomodoro}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center ${theme.secondaryBtn}`}
                aria-label="重置番茄钟"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <Link
            to="/study?tab=graph"
            className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 hover:opacity-95 transition-all ${theme.rescueBox}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Flame className={`w-4 h-4 shrink-0 ${theme.rescueTitle}`} />
              <div className="min-w-0">
                <div className={`text-[11px] font-bold ${theme.rescueTitle}`}>薄弱考点急救</div>
                <div className="text-xs font-bold truncate">
                  {data?.weakestNode ? data.weakestNode.topic : '查看红黄绿掌握度星图'}
                </div>
              </div>
            </div>
            <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${theme.rescueTitle}`} />
          </Link>

          <Link
            to="/retest"
            className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 hover:opacity-95 transition-all ${theme.retestBox}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <GraduationCap className={`w-4 h-4 shrink-0 ${theme.retestTitle}`} />
              <div className="min-w-0">
                <div className={`text-[11px] font-bold ${theme.retestTitle}`}>复试冲刺包</div>
                <div className="text-xs font-bold truncate">
                  英语自介 + AI 导师追问
                </div>
              </div>
            </div>
            <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${theme.retestTitle}`} />
          </Link>
        </div>
      </section>

      <QuickBookMistakeModal
        open={quickMistakeOpen}
        onClose={() => setQuickMistakeOpen(false)}
        onSaved={(_item, msg) => {
          showToast(msg)
          loadChecklist()
        }}
      />
    </div>
  )
}

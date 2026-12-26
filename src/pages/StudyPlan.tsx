import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CalendarCheck2,
  Check,
  Loader2,
  Plus,
  Repeat,
  Save,
  Sparkles,
  Trash2,
  Undo2,
} from 'lucide-react'
import { useThemeStyle } from '../hooks/useThemeStyle'
import { useExamCountdown } from '../utils/examDate'
import {
  api,
  cognitiveApi,
  type EvolutionProposal,
  type StudyDailyTask,
  type StudyGoalsConfig,
  type StudyPlanAiRecommendation,
  type StudyPlanPresetId,
  type StudyPlanResponse,
  type StudySubjectMinutes,
} from '../services/api'

const PRESETS: Record<
  Exclude<StudyPlanPresetId, 'custom'>,
  { label: string; hours: number; qGoal: number; vGoal: number; minutes: StudySubjectMinutes }
> = {
  sprint: {
    label: '考前冲刺 (6h/天)',
    hours: 6.0,
    qGoal: 25,
    vGoal: 30,
    minutes: { cs_408: 135, math: 120, english: 55, politics: 50 },
  },
  balanced: {
    label: '均衡稳步 (4h/天)',
    hours: 4.0,
    qGoal: 20,
    vGoal: 30,
    minutes: { cs_408: 85, math: 80, english: 45, politics: 30 },
  },
  work: {
    label: '在职高效 (2.5h/天)',
    hours: 2.5,
    qGoal: 12,
    vGoal: 20,
    minutes: { cs_408: 55, math: 50, english: 25, politics: 20 },
  },
}

const DOMAIN_META: Record<
  'cs_408' | 'math' | 'english' | 'politics',
  { name: string; color: string }
> = {
  cs_408: { name: '408 统考', color: '#10b981' },
  math: { name: '考研数学', color: '#0ea5e9' },
  english: { name: '考研英语', color: '#8b5cf6' },
  politics: { name: '考研政治', color: '#f59e0b' },
}

const ROUTE_PRESETS = [
  { label: '真题刷题舱', route: '/quiz', actionLabel: '去刷题' },
  { label: '错题本重练', route: '/quiz?tab=errors', actionLabel: '清错题' },
  { label: 'SM-2 闪卡', route: '/study?tab=flashcards', actionLabel: '去复盘' },
  { label: '考研背词', route: '/english?tab=vocab', actionLabel: '去背词' },
  { label: '政治史纲千题', route: '/politics', actionLabel: '刷政治' },
  { label: '笔记整理', route: '/editor', actionLabel: '记笔记' },
  { label: 'AI 导师伴学', route: '/chat', actionLabel: 'AI伴学' },
]

export default function StudyPlan() {
  const { isDark, isEyecare, isMinimal } = useThemeStyle()
  const countdown = useExamCountdown()
  const [searchParams, setSearchParams] = useSearchParams()

  const [data, setData] = useState<StudyPlanResponse | null>(null)
  const [draft, setDraft] = useState<StudyGoalsConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // 新增自定义任务表单
  const [newTitle, setNewTitle] = useState('')
  const [newDomain, setNewDomain] = useState<StudyDailyTask['domain']>('cs_408')
  const [newMinutes, setNewMinutes] = useState(30)
  const [newRecurring, setNewRecurring] = useState(true)
  const [newRouteIdx, setNewRouteIdx] = useState(0)

  // AI 优化流程状态
  const [aiStatus, setAiStatus] = useState<'idle' | 'analyzing' | 'ready'>('idle')
  const [aiRec, setAiRec] = useState<StudyPlanAiRecommendation | null>(null)
  const [selectedDiffIds, setSelectedDiffIds] = useState<Record<string, boolean>>({})
  const [applyMinutesChecked, setApplyMinutesChecked] = useState(true)
  const [aiApplying, setAiApplying] = useState(false)
  const [evoProposal, setEvoProposal] = useState<EvolutionProposal | null>(null)
  const [evoBusy, setEvoBusy] = useState(false)
  const autoOptimizeTriggeredRef = useRef(false)

  const showNotice = useCallback((msg: string) => {
    setToast(msg)
    setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev))
    }, 2600)
  }, [])

  const loadPlan = useCallback(async () => {
    try {
      const [res, evoRes] = await Promise.all([
        api.getStudyPlan(),
        cognitiveApi.getEvolution().catch(() => null),
      ])
      setData(res)
      setDraft(res.plan)
      setDirty(false)
      if (evoRes?.overview?.proposals) {
        const featured =
          evoRes.overview.proposals.find(p => p.status === 'pending') ||
          evoRes.overview.proposals.find(p => p.status === 'applied') ||
          null
        setEvoProposal(featured)
      }
    } catch (err: any) {
      showNotice(err?.message || '加载学习计划失败')
    } finally {
      setLoading(false)
    }
  }, [showNotice])

  const handleEvoProposalAction = async (id: string, action: 'apply' | 'revert' | 'dismiss') => {
    if (evoBusy) return
    setEvoBusy(true)
    try {
      if (action === 'apply') {
        await cognitiveApi.applyProposal(id)
        showNotice('已采纳进化提案并更新每日学习计划')
      } else if (action === 'revert') {
        await cognitiveApi.revertProposal(id)
        showNotice('已撤销提案并恢复原有计划')
      } else {
        await cognitiveApi.dismissProposal(id)
        showNotice('已忽略该进化提案')
      }
      window.dispatchEvent(new CustomEvent('study-plan-updated'))
      await loadPlan()
    } catch (err: any) {
      showNotice(err?.message || '提案操作失败')
    } finally {
      setEvoBusy(false)
    }
  }

  useEffect(() => {
    loadPlan()
  }, [loadPlan])

  const handleTriggerAiOptimize = useCallback(async () => {
    if (aiStatus === 'analyzing') return
    setAiStatus('analyzing')
    try {
      const res = await api.optimizeStudyPlanWithAi()
      setAiRec(res.recommendation)
      const initialChecked: Record<string, boolean> = {}
      for (const item of res.recommendation.diffItems) {
        initialChecked[item.id] = true
      }
      setSelectedDiffIds(initialChecked)
      setApplyMinutesChecked(true)
      setAiStatus('ready')
    } catch (err: any) {
      setAiStatus('idle')
      showNotice(err?.message || 'AI 诊断优化失败')
    }
  }, [aiStatus, showNotice])

  useEffect(() => {
    if (!loading && draft && searchParams.get('optimize') === '1' && !autoOptimizeTriggeredRef.current) {
      autoOptimizeTriggeredRef.current = true
      setSearchParams({}, { replace: true })
      handleTriggerAiOptimize()
    }
  }, [loading, draft, searchParams, setSearchParams, handleTriggerAiOptimize])

  const palette = useMemo(() => {
    if (isDark) {
      return {
        surface: 'bg-[#101114] border-white/[0.08] text-[#F4F4F5]',
        sub: 'bg-[#16181D] border-white/[0.07]',
        aiCard: 'bg-[#131926] border-[#f27f24]/50',
        title: 'text-[#F4F4F5]',
        muted: 'text-[#A1A1AA]',
        subtle: 'text-[#71717A]',
        accent: 'text-[#f9ae65]',
        btnPrimary: 'bg-gradient-to-r from-[#f27f24] to-[#ea580c] text-white hover:brightness-110',
        btnSecondary: 'bg-white/[0.06] border-white/[0.12] text-[#E4E4E7] hover:bg-white/[0.1]',
        checkDone: 'bg-[#f27f24] border-[#f27f24] text-white',
        checkTodo: 'border-white/25 hover:border-[#f27f24]',
        input: 'bg-[#0b0d11] border-white/15 text-[#F4F4F5] placeholder:text-zinc-500',
      }
    }
    if (isEyecare) {
      return {
        surface: 'bg-[#FAFBF8] border-[#E1E9DF] text-[#243329]',
        sub: 'bg-[#EBF0E7]/65 border-[#E1E9DF]',
        aiCard: 'bg-[#FAFBF8] border-[#2D6A4F]/60',
        title: 'text-[#243329]',
        muted: 'text-[#4A5D50]',
        subtle: 'text-[#738779]',
        accent: 'text-emerald-800',
        btnPrimary: 'bg-[#2D6A4F] text-white hover:bg-[#23543e]',
        btnSecondary: 'bg-[#FAFBF8] border-[#CCD8C8] text-[#243329] hover:bg-[#EBF0E7]',
        checkDone: 'bg-[#2D6A4F] border-[#2D6A4F] text-white',
        checkTodo: 'border-[#B7C9B4] hover:border-[#2D6A4F]',
        input: 'bg-white border-[#CCD8C8] text-[#243329] placeholder:text-[#738779]',
      }
    }
    if (isMinimal) {
      return {
        surface: 'bg-white border-zinc-200 text-zinc-900',
        sub: 'bg-zinc-50 border-zinc-200/80',
        aiCard: 'bg-white border-zinc-400',
        title: 'text-zinc-900',
        muted: 'text-zinc-600',
        subtle: 'text-zinc-400',
        accent: 'text-zinc-900',
        btnPrimary: 'bg-zinc-900 text-white hover:bg-black',
        btnSecondary: 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-50',
        checkDone: 'bg-zinc-900 border-zinc-900 text-white',
        checkTodo: 'border-zinc-300 hover:border-zinc-700',
        input: 'bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400',
      }
    }
    return {
      surface: 'bg-white border-slate-200/80 text-slate-900 shadow-xs',
      sub: 'bg-slate-50/80 border-slate-200/70',
      aiCard: 'bg-white border-indigo-400',
      title: 'text-slate-900',
      muted: 'text-slate-600',
      subtle: 'text-slate-400',
      accent: 'text-indigo-700',
      btnPrimary: 'bg-[#0071E3] text-white hover:bg-[#0077ED]',
      btnSecondary: 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50',
      checkDone: 'bg-[#0071E3] border-[#0071E3] text-white',
      checkTodo: 'border-slate-300 hover:border-[#0071E3]',
      input: 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400',
    }
  }, [isDark, isEyecare, isMinimal])

  const persistPlan = async (nextDraft: StudyGoalsConfig, message?: string) => {
    setSaving(true)
    try {
      const res = await api.updateStudyPlan({
        targetSchool: nextDraft.targetSchool,
        targetTotalScore: nextDraft.targetTotalScore,
        dailyHours: nextDraft.dailyHours,
        presetId: nextDraft.presetId,
        dailyQuestionGoal: nextDraft.dailyQuestionGoal,
        dailyVocabGoal: nextDraft.dailyVocabGoal,
        weeklyQuestionGoal: nextDraft.weeklyQuestionGoal,
        subjectMinutes: nextDraft.subjectMinutes,
        dailyTasks: nextDraft.dailyTasks,
      })
      setData(res)
      setDraft(res.plan)
      setDirty(false)
      window.dispatchEvent(new CustomEvent('study-plan-updated'))
      if (message) showNotice(message)
    } catch (err: any) {
      showNotice(err?.message || '保存学习计划失败')
    } finally {
      setSaving(false)
    }
  }

  const applyPreset = (pid: Exclude<StudyPlanPresetId, 'custom'>) => {
    if (!draft) return
    const p = PRESETS[pid]
    setDraft({
      ...draft,
      presetId: pid,
      dailyHours: p.hours,
      dailyQuestionGoal: p.qGoal,
      dailyVocabGoal: p.vGoal,
      subjectMinutes: { ...p.minutes },
    })
    setDirty(true)
  }

  const updateTotalHours = (hours: number) => {
    if (!draft) return
    const oldTotal =
      draft.subjectMinutes.cs_408 +
        draft.subjectMinutes.math +
        draft.subjectMinutes.english +
        draft.subjectMinutes.politics || 1
    const targetMin = Math.round(hours * 60)
    const ratio = targetMin / oldTotal
    setDraft({
      ...draft,
      presetId: 'custom',
      dailyHours: hours,
      subjectMinutes: {
        cs_408: Math.max(15, Math.round((draft.subjectMinutes.cs_408 * ratio) / 5) * 5),
        math: Math.max(15, Math.round((draft.subjectMinutes.math * ratio) / 5) * 5),
        english: Math.max(15, Math.round((draft.subjectMinutes.english * ratio) / 5) * 5),
        politics: Math.max(15, Math.round((draft.subjectMinutes.politics * ratio) / 5) * 5),
      },
    })
    setDirty(true)
  }

  const adjustSubjectMinutes = (key: keyof StudySubjectMinutes, delta: number) => {
    if (!draft) return
    const nextSubjectMinutes: StudySubjectMinutes = {
      ...draft.subjectMinutes,
      [key]: Math.max(15, Math.min(360, draft.subjectMinutes[key] + delta)),
    }
    const sumMin =
      nextSubjectMinutes.cs_408 +
      nextSubjectMinutes.math +
      nextSubjectMinutes.english +
      nextSubjectMinutes.politics
    setDraft({
      ...draft,
      presetId: 'custom',
      subjectMinutes: nextSubjectMinutes,
      dailyHours: Number((sumMin / 60).toFixed(1)),
    })
    setDirty(true)
  }

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const title = newTitle.trim()
    if (!title) {
      showNotice('请输入任务标题')
      return
    }
    const routePreset = ROUTE_PRESETS[newRouteIdx] || ROUTE_PRESETS[0]
    const task: StudyDailyTask = {
      id: `custom-${Date.now()}`,
      title,
      domain: newDomain,
      done: false,
      date: data?.today || new Date().toISOString().split('T')[0],
      source: 'custom',
      estimatedMinutes: Math.max(5, Math.min(240, Number(newMinutes) || 30)),
      recurring: newRecurring,
      route: routePreset.route,
      actionLabel: routePreset.actionLabel,
      reason: newRecurring ? '用户自定每日循环计划' : '今日临时加练任务',
    }
    const nextDraft = { ...draft, dailyTasks: [task, ...draft.dailyTasks] }
    setDraft(nextDraft)
    setNewTitle('')
    await persistPlan(nextDraft, '已添加任务并同步至首页')
  }

  const handleToggleTask = async (taskId: string) => {
    if (!draft) return
    try {
      const res = await api.toggleStudyPlanTask(taskId)
      setDraft(res.plan)
      setData(prev => (prev ? { ...prev, plan: res.plan, liveMetrics: res.liveMetrics } : prev))
      window.dispatchEvent(new CustomEvent('study-plan-updated'))
    } catch (err: any) {
      showNotice(err?.message || '切换任务状态失败')
    }
  }

  const handleToggleRecurring = async (taskId: string) => {
    if (!draft) return
    const nextTasks = draft.dailyTasks.map(t =>
      t.id === taskId ? { ...t, recurring: t.recurring === false } : t
    )
    const nextDraft = { ...draft, dailyTasks: nextTasks }
    setDraft(nextDraft)
    await persistPlan(nextDraft, '已更新任务循环设置')
  }

  const handleMoveTask = async (idx: number, delta: -1 | 1) => {
    if (!draft) return
    const targetIdx = idx + delta
    if (targetIdx < 0 || targetIdx >= draft.dailyTasks.length) return
    const nextTasks = [...draft.dailyTasks]
    const [moved] = nextTasks.splice(idx, 1)
    nextTasks.splice(targetIdx, 0, moved)
    const nextDraft = { ...draft, dailyTasks: nextTasks }
    setDraft(nextDraft)
    await persistPlan(nextDraft)
  }

  const handleDeleteTask = async (taskId: string) => {
    if (!draft) return
    const nextDraft = {
      ...draft,
      dailyTasks: draft.dailyTasks.filter(t => t.id !== taskId),
    }
    setDraft(nextDraft)
    await persistPlan(nextDraft, '已移除任务')
  }

  const handleApplyAi = async () => {
    if (!aiRec || aiApplying) return
    const selectedItems = aiRec.diffItems.filter(item => selectedDiffIds[item.id])
    if (!applyMinutesChecked && selectedItems.length === 0) {
      showNotice('请至少勾选 1 项优化建议')
      return
    }
    setAiApplying(true)
    try {
      const res = await api.applyStudyPlanAiOptimization({
        applySubjectMinutes: applyMinutesChecked,
        recommendedDailyHours: aiRec.recommendedDailyHours,
        recommendedSubjectMinutes: aiRec.recommendedSubjectMinutes,
        recommendedQuestionGoal: aiRec.recommendedQuestionGoal,
        recommendedVocabGoal: aiRec.recommendedVocabGoal,
        selectedDiffItems: selectedItems,
      })
      setData(res)
      setDraft(res.plan)
      setDirty(false)
      setAiStatus('idle')
      setAiRec(null)
      window.dispatchEvent(new CustomEvent('study-plan-updated'))
      showNotice(`已采纳 AI 优化方案并同步至首页`)
    } catch (err: any) {
      showNotice(err?.message || '应用 AI 优化失败')
    } finally {
      setAiApplying(false)
    }
  }

  const handleUndoAi = async () => {
    try {
      const res = await api.undoStudyPlanAiOptimization()
      setData(res)
      setDraft(res.plan)
      setDirty(false)
      window.dispatchEvent(new CustomEvent('study-plan-updated'))
      showNotice('已撤销上次 AI 优化并恢复原计划')
    } catch (err: any) {
      showNotice(err?.message || '撤销失败')
    }
  }

  if (loading || !draft) {
    return (
      <div className="mx-auto max-w-[1360px] space-y-4">
        <div className="h-24 rounded-2xl bg-slate-200/60 dark:bg-white/5 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 h-96 rounded-2xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
          <div className="lg:col-span-7 h-96 rounded-2xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
        </div>
      </div>
    )
  }

  const totalSubjectMin =
    draft.subjectMinutes.cs_408 +
      draft.subjectMinutes.math +
      draft.subjectMinutes.english +
      draft.subjectMinutes.politics || 1

  const doneCount = draft.dailyTasks.filter(t => t.done).length
  const selectedAiCount = aiRec ? aiRec.diffItems.filter(d => selectedDiffIds[d.id]).length : 0

  return (
    <div className="mx-auto max-w-[1360px] space-y-5 pb-20 animate-fade-in-up">
      {/* 轻量 Toast */}
      {toast && (
        <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900/95 text-white text-xs font-semibold shadow-xl border border-white/10">
          {toast}
        </div>
      )}

      {/* 1. 顶部工作台头栏 */}
      <section className={`rounded-2xl border p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${palette.surface}`}>
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to="/dashboard"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-2xs font-semibold transition-colors ${palette.btnSecondary}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回首页</span>
            </Link>
            <span className="px-2.5 py-1 rounded-full text-2xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">
              距初试 {countdown.days} 天
            </span>
            <span className={`text-xs truncate ${palette.muted}`}>{draft.targetSchool}</span>
          </div>
          <h1 className={`text-lg sm:text-2xl font-extrabold tracking-tight flex items-center gap-2 ${palette.title}`}>
            <CalendarCheck2 className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${palette.accent}`} />
            <span>每日学习计划设置与 AI 智能优化</span>
          </h1>
          <p className={`text-xs sm:text-sm ${palette.muted}`}>
            自定义每日学习预算与四科时间配比，AI 会结合你的刷题正确率、错题本与 SM-2 记忆曲线推荐精准调优方案。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {data?.hasUndoSnapshot && (
            <button
              type="button"
              onClick={handleUndoAi}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all ${palette.btnSecondary}`}
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>撤销 AI 优化</span>
            </button>
          )}
          <button
            type="button"
            disabled={aiStatus === 'analyzing'}
            onClick={handleTriggerAiOptimize}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95 transition-all disabled:opacity-60 ${palette.btnPrimary}`}
          >
            {aiStatus === 'analyzing' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{aiStatus === 'analyzing' ? 'AI 正在诊断学情…' : '一键 AI 智能诊断与优化'}</span>
          </button>
        </div>
      </section>

      {/* 2. AI 诊断与优化 Diff 面板 */}
      {evoProposal && aiStatus === 'idle' && (
        <section className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${palette.surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  evoProposal.status === 'pending'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}>
                  {evoProposal.status === 'pending' ? '自我进化提案 · 待确认' : '自我进化提案 · 已采纳'}
                </span>
                <span className={`text-xs font-bold ${palette.title}`}>{evoProposal.triggerReason}</span>
              </div>
              <p className={`text-2xs tabular-nums ${palette.muted}`}>
                建议时长配比：408 {evoProposal.recommendedSubjectMinutes.cs_408}m · 数学 {evoProposal.recommendedSubjectMinutes.math}m · 英语 {evoProposal.recommendedSubjectMinutes.english}m · 政治 {evoProposal.recommendedSubjectMinutes.politics}m（总计 {evoProposal.recommendedDailyHours}h/天，保持总预算守恒）
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {evoProposal.status === 'pending' ? (
                <>
                  <button
                    type="button"
                    disabled={evoBusy}
                    onClick={() => void handleEvoProposalAction(evoProposal.id, 'apply')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer active:scale-95 disabled:opacity-60 ${palette.btnPrimary}`}
                  >
                    一键采纳
                  </button>
                  <button
                    type="button"
                    disabled={evoBusy}
                    onClick={() => void handleEvoProposalAction(evoProposal.id, 'dismiss')}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer active:scale-95 disabled:opacity-60 ${palette.btnSecondary}`}
                  >
                    忽略
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={evoBusy}
                  onClick={() => void handleEvoProposalAction(evoProposal.id, 'revert')}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer active:scale-95 disabled:opacity-60 ${palette.btnSecondary}`}
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  <span>撤销回滚</span>
                </button>
              )}
            </div>
          </div>
          {evoProposal.taskDiffs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {evoProposal.taskDiffs.map(td => (
                <div key={td.id} className={`rounded-xl border p-3 space-y-1 ${palette.sub}`}>
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className={`font-bold ${palette.accent}`}>{td.badge}</span>
                    <span className={`tabular-nums ${palette.subtle}`}>{td.estimatedMinutes} 分钟</span>
                  </div>
                  <div className={`text-xs font-semibold ${palette.title}`}>{td.title}</div>
                  <div className={`text-2xs ${palette.muted}`}>{td.reason}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
      {aiStatus === 'analyzing' && (
        <section className={`rounded-2xl border p-5 space-y-3 ${palette.surface}`}>
          <div className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${palette.title}`}>
            <Sparkles className={`w-4 h-4 animate-pulse ${palette.accent}`} />
            <span>正在聚合近 7 天做题记录、错题本、SM-2 到期闪卡与考纲红点…</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-emerald-500/20 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="h-16 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
            <div className="h-16 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
            <div className="h-16 rounded-xl bg-slate-200/50 dark:bg-white/5 animate-pulse" />
          </div>
        </section>
      )}

      {aiStatus === 'ready' && aiRec && (
        <section className={`rounded-2xl border-2 p-4 sm:p-6 space-y-4 shadow-md ${palette.aiCard}`}>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="w-3 h-3" />
                  <span>{aiRec.mode === 'ai' ? 'AI 深度诊断推荐' : '智能学情规则引擎'}</span>
                </span>
                <span className={`text-xs ${palette.muted}`}>{aiRec.summary}</span>
              </div>
              <h2 className={`text-sm sm:text-base font-extrabold mt-1.5 ${palette.title}`}>
                个性化调优对比方案（可逐条勾选采纳）
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setAiStatus('idle')}
              className={`text-xs font-semibold cursor-pointer hover:underline ${palette.subtle}`}
            >
              暂不调整
            </button>
          </div>

          {/* 3 条学情洞察 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiRec.insights.map((ins, i) => (
              <div key={i} className={`rounded-xl border p-3.5 space-y-1 ${palette.sub}`}>
                <div
                  className={`text-xs font-bold ${
                    ins.tone === 'urgent'
                      ? 'text-rose-600 dark:text-rose-400'
                      : ins.tone === 'info'
                      ? 'text-sky-700 dark:text-sky-300'
                      : palette.accent
                  }`}
                >
                  {i + 1}. {ins.title}
                </div>
                <p className={`text-xs leading-relaxed ${palette.muted}`}>{ins.detail}</p>
              </div>
            ))}
          </div>

          {/* 四科时长对比 */}
          <div className={`rounded-xl border p-3.5 space-y-2.5 ${palette.sub}`}>
            <label className="flex items-center justify-between gap-2 cursor-pointer flex-wrap">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={applyMinutesChecked}
                  onChange={e => setApplyMinutesChecked(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 cursor-pointer"
                />
                <span className={`text-xs font-bold ${palette.title}`}>
                  同步采纳四科每日时长配比优化（原计划 {draft.dailyHours}h → 推荐 {aiRec.recommendedDailyHours}h）
                </span>
              </div>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(Object.keys(DOMAIN_META) as Array<keyof typeof DOMAIN_META>).map(k => {
                const cur = draft.subjectMinutes[k]
                const rec = aiRec.recommendedSubjectMinutes[k]
                const diff = rec - cur
                const diffStr = diff > 0 ? `+${diff}m` : `${diff}m`
                return (
                  <div key={k} className={`rounded-lg border p-2.5 ${palette.surface}`}>
                    <div className={`text-2xs font-bold ${palette.muted}`}>{DOMAIN_META[k].name}</div>
                    <div className="mt-1 flex items-baseline gap-1.5 font-mono tabular-nums">
                      <span className={`text-xs line-through ${palette.subtle}`}>{cur}m</span>
                      <span className={`text-sm font-extrabold ${palette.title}`}>{rec}m</span>
                      <span
                        className={`text-2xs font-bold ${
                          diff > 0
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : diff < 0
                            ? 'text-amber-700 dark:text-amber-300'
                            : palette.subtle
                        }`}
                      >
                        ({diffStr})
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 任务级 Diff 勾选列表 */}
          <div className="space-y-2">
            {aiRec.diffItems.map(item => {
              const checked = Boolean(selectedDiffIds[item.id])
              return (
                <label
                  key={item.id}
                  className={`rounded-xl border p-3 flex items-start gap-3 cursor-pointer transition-all ${palette.sub} ${
                    checked ? '' : 'opacity-60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedDiffIds(prev => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="mt-1 w-4 h-4 accent-emerald-700 cursor-pointer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                        {item.badge}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-2xs font-semibold border ${palette.btnSecondary}`}>
                        {item.domain === 'general' ? '综合' : DOMAIN_META[item.domain].name}
                      </span>
                      <span className={`text-2xs font-mono tabular-nums ${palette.subtle}`}>
                        约 {item.estimatedMinutes} 分钟
                      </span>
                    </div>
                    <div className={`text-xs sm:text-sm font-bold mt-1 ${palette.title}`}>{item.title}</div>
                    <div className={`text-2xs mt-0.5 ${palette.muted}`}>依据：{item.reason}</div>
                  </div>
                </label>
              )
            })}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setAiStatus('idle')}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${palette.btnSecondary}`}
            >
              忽略本次
            </button>
            <button
              type="button"
              disabled={aiApplying}
              onClick={handleApplyAi}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer active:scale-95 shadow-xs inline-flex items-center gap-1.5 disabled:opacity-60 ${palette.btnPrimary}`}
            >
              {aiApplying && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>采纳所选 {selectedAiCount} 项建议并同步首页</span>
            </button>
          </div>
        </section>
      )}

      {/* 3. 主体双栏区域（网页端 12 列双栏，手机端单列堆叠） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 左栏：预算模板与四科时间配比 */}
        <div className="lg:col-span-5 space-y-4">
          <section className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${palette.surface}`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className={`text-sm sm:text-base font-extrabold ${palette.title}`}>每日学习预算与配比</h2>
              <span className={`text-xs font-mono font-bold tabular-nums ${palette.accent}`}>
                {draft.dailyHours} 小时/天
              </span>
            </div>

            {/* 预设模板胶囊 */}
            <div className="flex flex-wrap gap-1.5">
              {(Object.entries(PRESETS) as Array<[Exclude<StudyPlanPresetId, 'custom'>, typeof PRESETS['sprint']]>).map(
                ([pid, info]) => {
                  const active = draft.presetId === pid
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => applyPreset(pid)}
                      className={`px-2.5 py-1.5 rounded-xl text-2xs sm:text-xs font-bold border cursor-pointer transition-all active:scale-95 ${
                        active ? `${palette.btnPrimary} border-transparent` : palette.btnSecondary
                      }`}
                    >
                      {info.label}
                    </button>
                  )
                }
              )}
            </div>

            {/* 总时长滑块 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className={palette.muted}>每日总投入时长</span>
                <span className={`font-mono font-bold tabular-nums ${palette.title}`}>
                  {draft.dailyHours} h（{totalSubjectMin} 分钟）
                </span>
              </div>
              <input
                type="range"
                min={1.5}
                max={12}
                step={0.5}
                value={draft.dailyHours}
                onChange={e => updateTotalHours(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            {/* 四科配比分段条与微调 */}
            <div className="space-y-2.5">
              <div className={`text-xs font-bold ${palette.title}`}>四科每日时间配比</div>
              <div className="w-full h-3 rounded-full overflow-hidden flex gap-0.5 bg-black/5 dark:bg-white/10">
                {(Object.keys(DOMAIN_META) as Array<keyof typeof DOMAIN_META>).map(k => {
                  const pct = Math.round((draft.subjectMinutes[k] / totalSubjectMin) * 100)
                  return (
                    <div
                      key={k}
                      style={{ width: `${pct}%`, backgroundColor: DOMAIN_META[k].color }}
                      title={`${DOMAIN_META[k].name} ${pct}%`}
                    />
                  )
                })}
              </div>

              <div className="space-y-2 pt-1">
                {(Object.keys(DOMAIN_META) as Array<keyof typeof DOMAIN_META>).map(k => {
                  const mins = draft.subjectMinutes[k]
                  const pct = Math.round((mins / totalSubjectMin) * 100)
                  return (
                    <div
                      key={k}
                      className={`flex items-center justify-between text-xs rounded-xl border px-3 py-2 ${palette.sub}`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: DOMAIN_META[k].color }}
                        />
                        <span className={`font-bold ${palette.title}`}>{DOMAIN_META[k].name}</span>
                        <span className={`text-2xs font-mono tabular-nums ${palette.subtle}`}>{pct}%</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => adjustSubjectMinutes(k, -15)}
                          className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                        >
                          -
                        </button>
                        <span className={`w-12 text-center font-mono font-bold tabular-nums ${palette.title}`}>
                          {mins}m
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustSubjectMinutes(k, 15)}
                          className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 量化目标步进器 */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className={`rounded-xl border p-3 ${palette.sub}`}>
                <div className={`text-2xs ${palette.muted}`}>每日真题目标</div>
                <div className="mt-1.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, dailyQuestionGoal: Math.max(5, draft.dailyQuestionGoal - 5) })
                      setDirty(true)
                    }}
                    className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                  >
                    -
                  </button>
                  <span className={`text-sm font-extrabold font-mono tabular-nums ${palette.title}`}>
                    {draft.dailyQuestionGoal} 题
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, dailyQuestionGoal: Math.min(200, draft.dailyQuestionGoal + 5) })
                      setDirty(true)
                    }}
                    className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className={`rounded-xl border p-3 ${palette.sub}`}>
                <div className={`text-2xs ${palette.muted}`}>每日背词目标</div>
                <div className="mt-1.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, dailyVocabGoal: Math.max(5, draft.dailyVocabGoal - 5) })
                      setDirty(true)
                    }}
                    className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                  >
                    -
                  </button>
                  <span className={`text-sm font-extrabold font-mono tabular-nums ${palette.title}`}>
                    {draft.dailyVocabGoal} 词
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, dailyVocabGoal: Math.min(300, draft.dailyVocabGoal + 5) })
                      setDirty(true)
                    }}
                    className={`w-7 h-7 rounded-lg border text-xs font-bold cursor-pointer ${palette.btnSecondary}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* 目标院校与保存按钮 */}
            <div className="space-y-2.5 pt-1">
              <label className="block space-y-1">
                <span className={`text-2xs font-semibold ${palette.muted}`}>目标院校 / 冲刺方向</span>
                <input
                  type="text"
                  value={draft.targetSchool}
                  onChange={e => {
                    setDraft({ ...draft, targetSchool: e.target.value })
                    setDirty(true)
                  }}
                  placeholder="例如：985 计算机学硕 · 目标 390+"
                  className={`w-full px-3 py-2 rounded-xl border text-xs outline-none ${palette.input}`}
                />
              </label>

              <button
                type="button"
                disabled={saving}
                onClick={() => persistPlan(draft, '已保存学习计划设置并同步首页')}
                className={`w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] transition-all disabled:opacity-60 ${
                  dirty ? palette.btnPrimary : `${palette.btnSecondary} border`
                }`}
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{dirty ? '保存计划设置（有未保存更改）' : '保存计划设置'}</span>
              </button>
            </div>
          </section>
        </div>

        {/* 右栏：每日任务清单自定义管理 */}
        <div className="lg:col-span-7 space-y-4">
          <section className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${palette.surface}`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className={`text-sm sm:text-base font-extrabold ${palette.title}`}>
                  我的每日任务清单（{doneCount}/{draft.dailyTasks.length} 已完成）
                </h2>
                <p className={`text-xs mt-0.5 ${palette.muted}`}>
                  支持新增自定任务并设为每日循环；首页「今日任务引导」会实时同步这里的调整。
                </p>
              </div>
              <Link
                to="/dashboard"
                className={`px-3 py-1.5 rounded-lg border text-2xs font-bold ${palette.btnSecondary}`}
              >
                去首页查看引导 →
              </Link>
            </div>

            {/* 新增任务表单 */}
            <form onSubmit={handleAddTask} className={`rounded-xl border p-3.5 space-y-3 ${palette.sub}`}>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="输入自定义每日任务，如：手写推导高数中值定理 3 题"
                  className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${palette.input}`}
                />
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer active:scale-95 ${palette.btnPrimary}`}
                >
                  <Plus className="w-4 h-4" />
                  <span>添加任务</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className={`inline-flex items-center gap-1.5 ${palette.muted}`}>
                  <span>学科：</span>
                  <select
                    value={newDomain}
                    onChange={e => setNewDomain(e.target.value as StudyDailyTask['domain'])}
                    className={`px-2 py-1 rounded-lg border text-xs ${palette.input}`}
                  >
                    <option value="cs_408">408 统考</option>
                    <option value="math">考研数学</option>
                    <option value="english">考研英语</option>
                    <option value="politics">考研政治</option>
                    <option value="general">综合</option>
                  </select>
                </label>

                <label className={`inline-flex items-center gap-1.5 ${palette.muted}`}>
                  <span>联动模块：</span>
                  <select
                    value={newRouteIdx}
                    onChange={e => setNewRouteIdx(Number(e.target.value))}
                    className={`px-2 py-1 rounded-lg border text-xs ${palette.input}`}
                  >
                    {ROUTE_PRESETS.map((rp, i) => (
                      <option key={rp.route} value={i}>
                        {rp.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={`inline-flex items-center gap-1.5 ${palette.muted}`}>
                  <span>预计：</span>
                  <input
                    type="number"
                    min={5}
                    max={240}
                    step={5}
                    value={newMinutes}
                    onChange={e => setNewMinutes(Number(e.target.value))}
                    className={`w-16 px-2 py-1 rounded-lg border text-xs font-mono tabular-nums ${palette.input}`}
                  />
                  <span>分钟</span>
                </label>

                <label className={`inline-flex items-center gap-1.5 cursor-pointer ${palette.muted}`}>
                  <input
                    type="checkbox"
                    checked={newRecurring}
                    onChange={e => setNewRecurring(e.target.checked)}
                    className="accent-emerald-700 cursor-pointer"
                  />
                  <span>每日自动循环</span>
                </label>
              </div>
            </form>

            {/* 任务编辑列表 */}
            <div className="space-y-2">
              {draft.dailyTasks.length === 0 ? (
                <div className={`rounded-xl border p-6 text-center text-xs ${palette.sub} ${palette.muted}`}>
                  当前暂无每日任务，可在上方添加一条自定任务，或点击右上角「一键 AI 智能诊断与优化」自动生成。
                </div>
              ) : (
                draft.dailyTasks.map((task, idx) => (
                  <div
                    key={task.id}
                    className={`rounded-xl border px-3 py-2.5 flex items-center gap-2.5 ${palette.sub}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleTask(task.id)}
                      aria-label={task.done ? '取消完成' : '标记完成'}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        task.done ? palette.checkDone : palette.checkTodo
                      }`}
                    >
                      {task.done && <Check className="w-3 h-3 stroke-[3]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`px-1.5 py-0.5 rounded text-2xs font-semibold border ${palette.btnSecondary}`}>
                          {task.domain === 'general' ? '综合' : DOMAIN_META[task.domain].name}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                          {task.source === 'ai' ? 'AI推荐' : task.source === 'auto' ? '自动核销' : '自定'}
                        </span>
                        <span className={`text-2xs font-mono tabular-nums ${palette.subtle}`}>
                          {task.estimatedMinutes || 30} 分钟
                        </span>
                      </div>
                      <div className={`text-xs sm:text-sm font-bold mt-1 ${palette.title} ${task.done ? 'line-through opacity-60' : ''}`}>
                        {task.title}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveTask(idx, -1)}
                        disabled={idx === 0}
                        title="上移优先级"
                        className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 ${palette.btnSecondary}`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveTask(idx, 1)}
                        disabled={idx === draft.dailyTasks.length - 1}
                        title="下移优先级"
                        className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 ${palette.btnSecondary}`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleRecurring(task.id)}
                        title="切换每日循环"
                        className={`px-2 py-1.5 rounded-lg border text-2xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          task.recurring !== false ? `${palette.btnPrimary} border-transparent` : palette.btnSecondary
                        }`}
                      >
                        <Repeat className="w-3 h-3" />
                        <span className="hidden sm:inline">{task.recurring !== false ? '每日循环' : '仅今日'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        title="删除任务"
                        className={`p-1.5 rounded-lg border text-rose-600 hover:bg-rose-500/10 cursor-pointer ${palette.btnSecondary}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

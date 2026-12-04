import React, { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flame,
  History,
  Play,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import {
  POLITICS_SUBJECT_META,
  type PoliticsQuestion,
  type PoliticsSubject,
} from '../../data/politicsQuestions'
import {
  POLITICS_ERROR_REASONS,
  cleanPoliticsStem,
  computePoliticsSubjectStats,
  evaluatePoliticsAnswer,
  formatDurationCompact,
  formatPoliticsAnswer,
  formatRelativeTimeLabel,
  getPoliticsSourceBadge,
  type PoliticsQuestionMeta,
  type PoliticsSessionRecord,
} from './politicsQuizTypes'

interface PoliticsMistakesAndHistoryProps {
  allQuestions: PoliticsQuestion[]
  quizAnswers: Record<string, string | string[]>
  questionMeta: Record<string, PoliticsQuestionMeta>
  sessions: PoliticsSessionRecord[]
  onUpdateQuestionMeta: React.Dispatch<
    React.SetStateAction<Record<string, PoliticsQuestionMeta>>
  >
  onStartRetest: (
    questions: PoliticsQuestion[],
    title: string,
    mode?: 'practice' | 'exam' | 'recite',
    kind?: PoliticsSessionRecord['kind']
  ) => void
  onViewSessionReport: (session: PoliticsSessionRecord) => void
  onDeleteSession: (sessionId: string) => void
  onSaveErrorToVault: (
    q: PoliticsQuestion,
    userAnswer: string,
    errorType: string,
    notes: string
  ) => Promise<void>
  onJumpToTimeline: (year: number) => void
  onGoToPracticeWithSubject: (subject: PoliticsSubject) => void
  onResetAllHistory: () => void
}

export default function PoliticsMistakesAndHistory({
  allQuestions,
  quizAnswers,
  questionMeta,
  sessions,
  onUpdateQuestionMeta,
  onStartRetest,
  onViewSessionReport,
  onDeleteSession,
  onSaveErrorToVault,
  onJumpToTimeline,
  onGoToPracticeWithSubject,
  onResetAllHistory,
}: PoliticsMistakesAndHistoryProps) {
  const [subView, setSubView] = useState<'mistakes' | 'history'>('mistakes')
  const [statusFilter, setStatusFilter] = useState<'active' | 'mastered' | 'all'>('active')
  const [subjectFilter, setSubjectFilter] = useState<PoliticsSubject | 'all'>('all')
  const [reasonFilter, setReasonFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [blindMode, setBlindMode] = useState(false)
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({})
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({})
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [noteDraft, setNoteDraft] = useState('')
  const [inPlacePicks, setInPlacePicks] = useState<Record<string, string[]>>({})
  const [inPlaceSubmitted, setInPlaceSubmitted] = useState<Record<string, boolean>>({})
  const [savingVaultId, setSavingVaultId] = useState<string | null>(null)
  const [vaultToast, setVaultToast] = useState<string | null>(null)

  const subjectStats = useMemo(
    () => computePoliticsSubjectStats(allQuestions, quizAnswers),
    [allQuestions, quizAnswers]
  )

  const overallStats = useMemo(() => {
    const answered = subjectStats.reduce((s, x) => s + x.answered, 0)
    const correct = subjectStats.reduce((s, x) => s + x.correct, 0)
    return {
      total: allQuestions.length,
      answered,
      correct,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
    }
  }, [subjectStats, allQuestions.length])

  // 汇总所有曾经答错或人工加入错题本的题目
  const mistakeRecords = useMemo(() => {
    const list: Array<{
      question: PoliticsQuestion
      meta: PoliticsQuestionMeta
      isWrongInHistory: boolean
    }> = []

    for (const q of allQuestions) {
      const meta = questionMeta[q.id]
      const evalRes = evaluatePoliticsAnswer(q, quizAnswers[q.id])
      const wrongInHistory = evalRes.isAnswered && !evalRes.isCorrect
      const hasWrongMeta = Boolean(meta && meta.wrongCount > 0)

      if (!wrongInHistory && !hasWrongMeta) continue

      const normalizedMeta: PoliticsQuestionMeta = meta || {
        wrongCount: wrongInHistory ? 1 : 0,
        mistakeStatus: 'active',
        lastWrongAnswer: evalRes.userLetters.join(''),
      }

      list.push({
        question: q,
        meta: normalizedMeta,
        isWrongInHistory: wrongInHistory,
      })
    }

    return list.sort((a, b) => {
      const sa = (a.meta.mistakeStatus || 'active') === 'active' ? 0 : 1
      const sb = (b.meta.mistakeStatus || 'active') === 'active' ? 0 : 1
      if (sa !== sb) return sa - sb
      return (b.meta.lastPracticedAt || 0) - (a.meta.lastPracticedAt || 0)
    })
  }, [allQuestions, questionMeta, quizAnswers])

  const activeMistakeCount = useMemo(
    () => mistakeRecords.filter((r) => (r.meta.mistakeStatus || 'active') === 'active').length,
    [mistakeRecords]
  )
  const masteredMistakeCount = useMemo(
    () => mistakeRecords.filter((r) => r.meta.mistakeStatus === 'mastered').length,
    [mistakeRecords]
  )

  const filteredMistakes = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mistakeRecords.filter(({ question, meta }) => {
      const status = meta.mistakeStatus || 'active'
      if (statusFilter !== 'all' && status !== statusFilter) return false
      if (subjectFilter !== 'all' && question.subject !== subjectFilter) return false
      if (reasonFilter !== 'all' && (meta.errorReason || '未分类') !== reasonFilter) return false
      if (kw) {
        return (
          question.question.toLowerCase().includes(kw) ||
          question.chapter.toLowerCase().includes(kw) ||
          question.analysis.corePoint.toLowerCase().includes(kw) ||
          (meta.note || '').toLowerCase().includes(kw)
        )
      }
      return true
    })
  }, [mistakeRecords, statusFilter, subjectFilter, reasonFilter, searchQuery])

  const toggleMistakeStatus = (qid: string) => {
    onUpdateQuestionMeta((prev) => {
      const curr = prev[qid] || { wrongCount: 1, mistakeStatus: 'active' }
      const nextStatus = (curr.mistakeStatus || 'active') === 'mastered' ? 'active' : 'mastered'
      return {
        ...prev,
        [qid]: {
          ...curr,
          mistakeStatus: nextStatus,
        },
      }
    })
  }

  const updateErrorReason = (qid: string, reason: string) => {
    onUpdateQuestionMeta((prev) => {
      const curr = prev[qid] || { wrongCount: 1, mistakeStatus: 'active' }
      return {
        ...prev,
        [qid]: {
          ...curr,
          errorReason: curr.errorReason === reason ? undefined : reason,
        },
      }
    })
  }

  const saveQuestionNote = (qid: string) => {
    onUpdateQuestionMeta((prev) => {
      const curr = prev[qid] || { wrongCount: 1, mistakeStatus: 'active' }
      return {
        ...prev,
        [qid]: {
          ...curr,
          note: noteDraft.trim(),
        },
      }
    })
    setEditingNoteId(null)
  }

  const handleSaveSingleToVault = async (
    q: PoliticsQuestion,
    meta: PoliticsQuestionMeta
  ) => {
    setSavingVaultId(q.id)
    setVaultToast(null)
    try {
      await onSaveErrorToVault(
        q,
        meta.lastWrongAnswer || formatPoliticsAnswer(quizAnswers[q.id]) || '作答错误',
        meta.errorReason || '概念不清',
        meta.note || ''
      )
      setVaultToast(`已将「${q.subject}」错题归档至 Obsidian 政治错题本`)
      setTimeout(() => setVaultToast(null), 3500)
    } catch {
      setVaultToast('归档至服务端错题本失败，已保留本地错题记录')
      setTimeout(() => setVaultToast(null), 3500)
    } finally {
      setSavingVaultId(null)
    }
  }

  const handleToggleInPlacePick = (q: PoliticsQuestion, optKey: string) => {
    if (inPlaceSubmitted[q.id]) return
    if (q.type === 'single') {
      setInPlacePicks((prev) => ({ ...prev, [q.id]: [optKey] }))
      setInPlaceSubmitted((prev) => ({ ...prev, [q.id]: true }))
    } else {
      setInPlacePicks((prev) => {
        const curr = prev[q.id] || []
        const next = curr.includes(optKey)
          ? curr.filter((x) => x !== optKey)
          : [...curr, optKey].sort()
        return { ...prev, [q.id]: next }
      })
    }
  }

  return (
    <div className="space-y-4">
      {/* 1. 学情总览与六科正确率分布 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-5 bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Award className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>考研政治刷题学情面板</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                全题库 {overallStats.total} 题进度与错题闭环统计
              </p>
            </div>
            {overallStats.answered > 0 && (
              <button
                type="button"
                onClick={onResetAllHistory}
                className="text-xs font-semibold text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
                title="清空政治作答记录"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置作答</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-2.5">
            <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                累计已刷题量
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {overallStats.answered}
                <span className="text-xs font-normal text-slate-400 ml-1">
                  / {overallStats.total}
                </span>
              </div>
            </div>

            <div className="rounded-2xl p-3.5 bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/70 dark:border-emerald-500/30">
              <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                综合正确率
              </div>
              <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                {overallStats.accuracy}%
              </div>
            </div>

            <div className="rounded-2xl p-3.5 bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200/70 dark:border-rose-500/30">
              <div className="text-[11px] font-medium text-rose-700 dark:text-rose-300">
                待攻克错题
              </div>
              <div className="text-2xl font-black text-rose-700 dark:text-rose-300 tabular-nums mt-0.5">
                {activeMistakeCount}
                <span className="text-xs font-normal ml-1 opacity-75">
                  ({masteredMistakeCount}已斩杀)
                </span>
              </div>
            </div>

            <div className="rounded-2xl p-3.5 bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-500/30">
              <div className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                交卷测评次数
              </div>
              <div className="text-2xl font-black text-indigo-700 dark:text-indigo-300 tabular-nums mt-0.5">
                {sessions.length}
                <span className="text-xs font-normal ml-1 opacity-75">次</span>
              </div>
            </div>
          </div>
        </div>

        {/* 六大学科正确率进度条 */}
        <div className="xl:col-span-7 bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                六大学科刷题进度与正确率分布
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                点击任一薄弱学科卡片可直接前往分科专项特训
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {subjectStats.map((st) => {
              const coverPct = st.total > 0 ? Math.round((st.answered / st.total) * 100) : 0
              return (
                <button
                  key={st.subject}
                  type="button"
                  onClick={() => onGoToPracticeWithSubject(st.subject)}
                  className="text-left rounded-2xl p-3.5 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 hover:border-rose-300 dark:hover:border-rose-500/40 transition-all cursor-pointer space-y-2 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 truncate">
                      {st.shortLabel}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold tabular-nums ${
                        st.accuracy === null
                          ? 'text-slate-400'
                          : st.accuracy >= 80
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : st.accuracy >= 60
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {st.accuracy === null ? '未刷' : `${st.accuracy}%`}
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-indigo-500 transition-all"
                      style={{ width: `${Math.max(coverPct, st.answered > 0 ? 6 : 0)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      已做 {st.answered}/{st.total}
                    </span>
                    {st.wrong > 0 ? (
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">
                        错 {st.wrong} 题
                      </span>
                    ) : (
                      <span>专项特训 →</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2. 子模式切换条：政治错题攻克本 vs 刷题战绩与交卷历史 */}
      <div className="bento-card rounded-2xl p-2 sm:p-3 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubView('mistakes')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              subView === 'mistakes'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>政治错题攻克本</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[11px] tabular-nums ${
                subView === 'mistakes'
                  ? 'bg-white/20 text-white'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              {activeMistakeCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('history')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              subView === 'history'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>交卷战绩与刷题记录</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[11px] tabular-nums ${
                subView === 'history'
                  ? 'bg-white/20 text-white'
                  : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
              }`}
            >
              {sessions.length}
            </span>
          </button>
        </div>

        {subView === 'mistakes' && filteredMistakes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBlindMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                blindMode
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{blindMode ? '盲测遮挡中' : '盲测重练视角'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onStartRetest(
                  filteredMistakes.map((m) => m.question),
                  `📕 政治错题靶向重练 (${filteredMistakes.length} 题)`,
                  'practice',
                  'mistakes_retest'
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>一键重练当前错题 ({filteredMistakes.length} 题)</span>
            </button>
          </div>
        )}
      </div>

      {vaultToast && (
        <div className="rounded-2xl px-4 py-2.5 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/40 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{vaultToast}</span>
        </div>
      )}

      {/* 3. 子视图 A：政治错题攻克本 */}
      {subView === 'mistakes' && (
        <div className="space-y-4">
          {/* 错题本筛选条 */}
          <div className="bento-card rounded-3xl p-4 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  掌握状态：
                </span>
                {(
                  [
                    { k: 'active', label: `待攻克 (${activeMistakeCount})` },
                    { k: 'mastered', label: `已斩杀 (${masteredMistakeCount})` },
                    { k: 'all', label: `全部记录 (${mistakeRecords.length})` },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.k}
                    type="button"
                    onClick={() => setStatusFilter(st.k)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      statusFilter === st.k
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索错题题干、考点、个人笔记..."
                  className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 w-56 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">学科：</span>
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  subjectFilter === 'all'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                全部
              </button>
              {POLITICS_SUBJECT_META.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setSubjectFilter(m.value)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    subjectFilter === m.value
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {m.shortLabel}
                </button>
              ))}

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 ml-2">
                错因：
              </span>
              <select
                value={reasonFilter}
                onChange={(e) => setReasonFilter(e.target.value)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <option value="all">全部错因</option>
                {POLITICS_ERROR_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
                <option value="未分类">未分类</option>
              </select>
            </div>
          </div>

          {filteredMistakes.length > 0 ? (
            <div className="space-y-3.5">
              {filteredMistakes.map(({ question: q, meta }) => {
                const isMastered = meta.mistakeStatus === 'mastered'
                const srcBadge = getPoliticsSourceBadge(q)
                const isRevealed = !blindMode || Boolean(revealedMap[q.id])
                const isExpanded = Boolean(expandedMap[q.id])
                const picks = inPlacePicks[q.id] || []
                const submitted = Boolean(inPlaceSubmitted[q.id])
                const stdStr = formatPoliticsAnswer(q.answer)
                const evalInPlace = evaluatePoliticsAnswer(
                  q,
                  q.type === 'single' ? picks[0] : picks
                )

                return (
                  <div
                    key={q.id}
                    className={`bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border transition-all space-y-3.5 ${
                      isMastered
                        ? 'border-emerald-200/80 dark:border-emerald-500/30 opacity-85'
                        : 'border-slate-200/80 dark:border-slate-700/70'
                    }`}
                  >
                    {/* 卡片头 */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300">
                          {q.subject}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                          {srcBadge.label}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                          {q.type === 'single' ? '单选' : '多选'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 text-[11px] font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                          错 {Math.max(1, meta.wrongCount)} 次
                        </span>
                        {meta.errorReason && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[11px] font-bold">
                            {meta.errorReason}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {q.relatedYear && (
                          <button
                            type="button"
                            onClick={() => onJumpToTimeline(q.relatedYear!)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            <Compass className="w-3.5 h-3.5 text-indigo-500" />
                            <span>{q.relatedYear}史纲</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleMistakeStatus(q.id)}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                            isMastered
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isMastered ? '已斩杀掌握' : '标记已掌握'}</span>
                        </button>
                      </div>
                    </div>

                    {/* 题干 */}
                    <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                      {cleanPoliticsStem(q.question)}
                    </div>

                    {/* 现场重测选项 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                        const isPicked = picks.includes(optKey)
                        const isRight = q.type === 'single' ? q.answer === optKey : Array.isArray(q.answer) && q.answer.includes(optKey)
                        let cls =
                          'border-slate-200/80 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                        if (submitted) {
                          if (isRight) {
                            cls =
                              'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-semibold'
                          } else if (isPicked && !isRight) {
                            cls =
                              'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100'
                          }
                        } else if (isPicked) {
                          cls =
                            'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-100 font-semibold'
                        }

                        return (
                          <button
                            key={optKey}
                            type="button"
                            onClick={() => handleToggleInPlacePick(q, optKey)}
                            className={`text-left p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-all cursor-pointer ${cls}`}
                          >
                            <span className="w-5 h-5 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center font-mono font-bold shrink-0">
                              {optKey}
                            </span>
                            <span className="leading-relaxed">{q.options[optKey]}</span>
                          </button>
                        )
                      })}
                    </div>

                    {q.type === 'multiple' && !submitted && picks.length > 0 && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setInPlaceSubmitted((prev) => ({ ...prev, [q.id]: true }))
                          }
                          className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                        >
                          确认重测 ({picks.join('')})
                        </button>
                      </div>
                    )}

                    {/* 错因、作答对比与解析 */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        {isRevealed ? (
                          <>
                            <span className="font-mono text-slate-600 dark:text-slate-300">
                              上次错选：
                              <strong className="text-rose-600 dark:text-rose-400">
                                {meta.lastWrongAnswer ||
                                  formatPoliticsAnswer(quizAnswers[q.id]) ||
                                  '—'}
                              </strong>
                            </span>
                            <span className="font-mono text-slate-600 dark:text-slate-300">
                              标准答案：
                              <strong className="text-emerald-600 dark:text-emerald-400">
                                {stdStr}
                              </strong>
                            </span>
                            {submitted && (
                              <span
                                className={`font-bold ${
                                  evalInPlace.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                                }`}
                              >
                                {evalInPlace.isCorrect ? '✓ 本次重测正确' : '✕ 仍未答对'}
                              </span>
                            )}
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedMap((prev) => ({ ...prev, [q.id]: true }))
                            }
                            className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-bold cursor-pointer"
                          >
                            点击显影标准答案
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(editingNoteId === q.id ? null : q.id)
                            setNoteDraft(meta.note || '')
                          }}
                          className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                        >
                          {meta.note ? '✏️ 编辑笔记' : '+ 写反思笔记'}
                        </button>
                        <button
                          type="button"
                          disabled={savingVaultId === q.id}
                          onClick={() => handleSaveSingleToVault(q, meta)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 cursor-pointer disabled:opacity-50"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{savingVaultId === q.id ? '同步中...' : '同步 Obsidian'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMap((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          {isExpanded ? '收起精析' : '展开考点解析'}
                        </button>
                      </div>
                    </div>

                    {/* 错因快速标签 */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-slate-400">错因标记：</span>
                      {POLITICS_ERROR_REASONS.map((r) => {
                        const active = meta.errorReason === r
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() => updateErrorReason(q.id, r)}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all ${
                              active
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-300'
                            }`}
                          >
                            {r}
                          </button>
                        )
                      })}
                    </div>

                    {meta.note && editingNoteId !== q.id && (
                      <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-500/30 text-xs text-amber-950 dark:text-amber-200">
                        <strong className="mr-1.5">📝 我的笔记：</strong>
                        {meta.note}
                      </div>
                    )}

                    {editingNoteId === q.id && (
                      <div className="space-y-2 pt-1">
                        <textarea
                          rows={2}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="记下这道题的坑点、干扰词替换或记忆口诀..."
                          className="w-full rounded-xl p-2.5 text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-rose-500"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-3 py-1 rounded-lg text-xs text-slate-500 hover:bg-slate-100 cursor-pointer"
                          >
                            取消
                          </button>
                          <button
                            type="button"
                            onClick={() => saveQuestionNote(q.id)}
                            className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white cursor-pointer"
                          >
                            保存笔记
                          </button>
                        </div>
                      </div>
                    )}

                    {isExpanded && isRevealed && (
                      <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2 text-xs leading-relaxed">
                        <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>{q.keyKnowledgeCard.title}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300">{q.analysis.corePoint}</p>
                        <p className="text-slate-600 dark:text-slate-400">
                          <strong className="text-slate-800 dark:text-slate-200">选项剖析：</strong>
                          {q.analysis.optionBreakdown}
                        </p>
                        {q.analysis.pitfallWarning && (
                          <p className="text-rose-700 dark:text-rose-300">
                            <strong>陷阱排雷：</strong>
                            {q.analysis.pitfallWarning}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="bento-card rounded-3xl p-10 text-center bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
              <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-500" />
              <div className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {mistakeRecords.length === 0
                  ? '暂无政治错题记录'
                  : '当前筛选条件下没有匹配错题'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                在「历年真题模考」或「分科专项刷题」中做错的选择题，都会自动收录到这里，支持错因分类、心得笔记与一键靶向重练。
              </p>
            </div>
          )}
        </div>
      )}

      {/* 4. 子视图 B：交卷战绩与刷题历史记录 */}
      {subView === 'history' && (
        <div className="space-y-3">
          {sessions.length > 0 ? (
            sessions.map((s) => {
              const acc =
                s.totalQuestions > 0
                  ? Math.round((s.correctCount / s.totalQuestions) * 100)
                  : 0
              const modeLabel =
                s.mode === 'exam' ? '全真模考' : s.mode === 'recite' ? '背题速览' : '专项精练'
              return (
                <div
                  key={s.id}
                  className="bento-card rounded-2xl p-4 sm:p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          s.mode === 'exam'
                            ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
                            : 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30'
                        }`}
                      >
                        {modeLabel}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                        {s.title}
                      </h3>
                      <span className="text-xs text-slate-400 tabular-nums">
                        {formatRelativeTimeLabel(s.createdAt)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      <span>
                        客观题得分：
                        <strong className="text-rose-600 dark:text-rose-400 font-mono">
                          {s.earnedPoints} / {s.totalPoints} 分
                        </strong>
                      </span>
                      <span>
                        正确：{s.correctCount} / {s.totalQuestions} 题（{acc}%）
                      </span>
                      {s.singleTotal > 0 && (
                        <span>
                          单选 {s.singleCorrect}/{s.singleTotal}
                        </span>
                      )}
                      {s.multipleTotal > 0 && (
                        <span>
                          多选 {s.multipleCorrect}/{s.multipleTotal}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDurationCompact(s.timeTakenSec)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onViewSessionReport(s)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer hover:opacity-90"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>复盘成绩单</span>
                    </button>

                    {s.wrongQuestionIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const wrongQs = allQuestions.filter((q) =>
                            s.wrongQuestionIds.includes(q.id)
                          )
                          if (wrongQs.length > 0) {
                            onStartRetest(
                              wrongQs,
                              `错题重练 · ${s.title}`,
                              'practice',
                              'mistakes_retest'
                            )
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 text-xs font-bold cursor-pointer hover:bg-rose-100"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>重练错题 ({s.wrongQuestionIds.length})</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteSession(s.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      title="删除此条交卷记录"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="bento-card rounded-3xl p-10 text-center bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
              <History className="w-9 h-9 mx-auto text-slate-400" />
              <div className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                暂无交卷测评战报
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                在真题套卷或专项练习中完成作答并点击「交卷并评分」，即可生成 50 分制得分报告与六科能力分布并保存在此。
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

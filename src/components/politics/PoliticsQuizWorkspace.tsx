import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  FileCheck2,
  Flag,
  Flame,
  HelpCircle,
  LayoutGrid,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Save,
  Search,
  Shuffle,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import {
  POLITICS_SUBJECT_META,
  type PoliticsQuestion,
  type PoliticsQuestionType,
  type PoliticsSubject,
} from '../../data/politicsQuestions'
import PoliticsMistakesAndHistory from './PoliticsMistakesAndHistory'
import {
  POLITICS_ERROR_REASONS,
  buildRealExamPapers,
  cleanPoliticsStem,
  computePoliticsSubjectStats,
  evaluatePoliticsAnswer,
  formatDurationCompact,
  formatPoliticsAnswer,
  formatRelativeTimeLabel,
  getPoliticsQuestionSource,
  getPoliticsSourceBadge,
  type PoliticsActiveDraft,
  type PoliticsQuestionMeta,
  type PoliticsQuestionSource,
  type PoliticsQuizMode,
  type PoliticsSessionRecord,
  type PoliticsStatusFilter,
} from './politicsQuizTypes'

export type PoliticsQuizHubTab = 'real_papers' | 'practice' | 'mistakes'

export interface PoliticsLaunchRequest {
  key: number
  questions?: PoliticsQuestion[]
  title?: string
  mode?: PoliticsQuizMode
  subject?: PoliticsSubject | 'all'
  source?: PoliticsQuestionSource
}

interface PoliticsQuizWorkspaceProps {
  activeHubTab: PoliticsQuizHubTab
  onChangeHubTab: (tab: PoliticsQuizHubTab) => void
  allQuestions: PoliticsQuestion[]
  customCount: number
  quizAnswers: Record<string, string | string[]>
  onUpdateQuizAnswers: React.Dispatch<
    React.SetStateAction<Record<string, string | string[]>>
  >
  questionMeta: Record<string, PoliticsQuestionMeta>
  onUpdateQuestionMeta: React.Dispatch<
    React.SetStateAction<Record<string, PoliticsQuestionMeta>>
  >
  sessions: PoliticsSessionRecord[]
  onSaveSession: (session: PoliticsSessionRecord) => void
  onDeleteSession: (sessionId: string) => void
  activeDraft: PoliticsActiveDraft | null
  onSaveDraft: (draft: PoliticsActiveDraft | null) => void
  favQuestionIds: Record<string, boolean>
  onToggleFavQuestion: (qid: string) => void
  onSaveErrorToVault: (
    q: PoliticsQuestion,
    userAnswer: string,
    errorType: string,
    notes: string
  ) => Promise<void>
  onSubmitSessionToServer: (params: {
    mode: 'practice' | 'exam'
    questions: PoliticsQuestion[]
    answers: Record<string, string | string[]>
    timeTakenSec: number
  }) => Promise<void>
  onJumpToTimeline: (year: number) => void
  onJumpToSubjectiveByYear: (year: number) => void
  onOpenImportModal: (tab?: 'books' | 'import_quiz') => void
  onResetAllQuizHistory: () => void
  pendingLaunchRequest: PoliticsLaunchRequest | null
  onClearPendingLaunch: () => void
}

type FontScale = 'sm' | 'md' | 'lg'

export default function PoliticsQuizWorkspace({
  activeHubTab,
  onChangeHubTab,
  allQuestions,
  customCount,
  quizAnswers,
  onUpdateQuizAnswers,
  questionMeta,
  onUpdateQuestionMeta,
  sessions,
  onSaveSession,
  onDeleteSession,
  activeDraft,
  onSaveDraft,
  favQuestionIds,
  onToggleFavQuestion,
  onSaveErrorToVault,
  onSubmitSessionToServer,
  onJumpToTimeline,
  onJumpToSubjectiveByYear,
  onOpenImportModal,
  onResetAllQuizHistory,
  pendingLaunchRequest,
  onClearPendingLaunch,
}: PoliticsQuizWorkspaceProps) {
  // ── 视图状态：hub（选卷/筛选入口） | session（沉浸刷题） | result（交卷战报） ──
  const [viewMode, setViewMode] = useState<'hub' | 'session' | 'result'>('hub')
  const [confirmClearDraft, setConfirmClearDraft] = useState(false)

  // ── 专项筛选器状态 ──
  const [sourceFilter, setSourceFilter] = useState<PoliticsQuestionSource>('all')
  const [subjectFilter, setSubjectFilter] = useState<PoliticsSubject | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<PoliticsQuestionType | 'all'>('all')
  const [difficultyFilter, setDifficultyFilter] = useState<
    'all' | '基础必拿' | '重点高频' | '易错陷阱'
  >('all')
  const [statusFilter, setStatusFilter] = useState<PoliticsStatusFilter>('all')
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [launchMode, setLaunchMode] = useState<PoliticsQuizMode>('practice')
  const [shuffleOrder, setShuffleOrder] = useState(false)
  const [questionLimit, setQuestionLimit] = useState<number>(20)
  const [showPreviewList, setShowPreviewList] = useState(false)

  // ── 沉浸做题会话状态 ──
  const [sessionTitle, setSessionTitle] = useState('')
  const [sessionKind, setSessionKind] = useState<PoliticsSessionRecord['kind']>('special')
  const [sessionYear, setSessionYear] = useState<number | undefined>(undefined)
  const [sessionMode, setSessionMode] = useState<PoliticsQuizMode>('practice')
  const [sessionQuestions, setSessionQuestions] = useState<PoliticsQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sessionAnswers, setSessionAnswers] = useState<
    Record<string, string | string[]>
  >({})
  const [multiBuffer, setMultiBuffer] = useState<Record<string, string[]>>({})
  const [flaggedIds, setFlaggedIds] = useState<string[]>([])
  const [timeSeconds, setTimeSeconds] = useState(0)
  const [timerMode, setTimerMode] = useState<'countdown' | 'elapsed'>('elapsed')
  const [timeLimitSec, setTimeLimitSec] = useState<number | undefined>(undefined)
  const [isPaused, setIsPaused] = useState(false)
  const [fontScale, setFontScale] = useState<FontScale>('md')
  const [rightTab, setRightTab] = useState<'palette' | 'note' | 'tips'>('palette')
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'unanswered' | 'flagged' | 'wrong'>('all')
  const [palettePage, setPalettePage] = useState(0)
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false)
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false)
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState('')
  const [savingVault, setSavingVault] = useState(false)
  const [vaultMsg, setVaultMsg] = useState<string | null>(null)

  // ── 战报页状态 ──
  const [activeResult, setActiveResult] = useState<PoliticsSessionRecord | null>(null)
  const [resultFilter, setResultFilter] = useState<'wrong' | 'all'>('wrong')
  const [expandedResultIds, setExpandedResultIds] = useState<Record<string, boolean>>({})

  const sessionStateRef = useRef({
    sessionTitle,
    sessionKind,
    sessionYear,
    sessionMode,
    sessionQuestions,
    currentIndex,
    sessionAnswers,
    multiBuffer,
    flaggedIds,
    timeSeconds,
    timerMode,
    timeLimitSec,
  })

  useEffect(() => {
    sessionStateRef.current = {
      sessionTitle,
      sessionKind,
      sessionYear,
      sessionMode,
      sessionQuestions,
      currentIndex,
      sessionAnswers,
      multiBuffer,
      flaggedIds,
      timeSeconds,
      timerMode,
      timeLimitSec,
    }
  }, [
    sessionTitle,
    sessionKind,
    sessionYear,
    sessionMode,
    sessionQuestions,
    currentIndex,
    sessionAnswers,
    multiBuffer,
    flaggedIds,
    timeSeconds,
    timerMode,
    timeLimitSec,
  ])

  // 当从 Hub 切换主功能 Tab 时（例如用户在做题页之外切换顶栏），确保展示对应 Hub 页面
  useEffect(() => {
    if (viewMode !== 'hub') {
      // 如果用户在顶部直接点击了其他 Hub Tab，则如果已切到其他模块会自动卸载或同步回到 hub
    }
  }, [activeHubTab, viewMode])

  // ── 构建历年真题卷与来源统计 ──
  const realPapers = useMemo(() => buildRealExamPapers(allQuestions), [allQuestions])
  const realYears = useMemo(() => realPapers.map((p) => p.year), [realPapers])

  const sourceCounts = useMemo(() => {
    const counts = { all: allQuestions.length, real: 0, mock: 0, xiao: 0, custom: 0 }
    for (const q of allQuestions) {
      counts[getPoliticsQuestionSource(q)]++
    }
    return counts
  }, [allQuestions])

  const subjectStats = useMemo(
    () => computePoliticsSubjectStats(allQuestions, quizAnswers),
    [allQuestions, quizAnswers]
  )

  // 每个真题年份的历次最好战绩
  const bestScoreByYear = useMemo(() => {
    const map = new Map<number, PoliticsSessionRecord>()
    for (const s of sessions) {
      if (s.kind !== 'real_paper' || !s.year) continue
      const existing = map.get(s.year)
      if (!existing || s.earnedPoints > existing.earnedPoints) {
        map.set(s.year, s)
      }
    }
    return map
  }, [sessions])

  // 专项刷题实时筛选题池
  const filteredPool = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return allQuestions.filter((q) => {
      if (sourceFilter !== 'all' && getPoliticsQuestionSource(q) !== sourceFilter) return false
      if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false
      if (typeFilter !== 'all' && q.type !== typeFilter) return false
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false
      if (yearFilter !== 'all') {
        const qYear = q.relatedYear || Number(q.id.match(/^real-(\d{4})-/)?.[1] || 0)
        if (qYear !== yearFilter) return false
      }
      if (statusFilter !== 'all') {
        const evalRes = evaluatePoliticsAnswer(q, quizAnswers[q.id])
        const meta = questionMeta[q.id]
        if (statusFilter === 'unanswered' && evalRes.isAnswered) return false
        if (statusFilter === 'wrong') {
          const isWrong = (evalRes.isAnswered && !evalRes.isCorrect) || meta?.mistakeStatus === 'active'
          if (!isWrong) return false
        }
        if (statusFilter === 'bookmarked' && !favQuestionIds[q.id]) return false
      }
      if (kw) {
        return (
          q.question.toLowerCase().includes(kw) ||
          q.chapter.toLowerCase().includes(kw) ||
          q.analysis.corePoint.toLowerCase().includes(kw)
        )
      }
      return true
    })
  }, [
    allQuestions,
    sourceFilter,
    subjectFilter,
    typeFilter,
    difficultyFilter,
    yearFilter,
    statusFilter,
    searchQuery,
    quizAnswers,
    questionMeta,
    favQuestionIds,
  ])

  const effectiveLaunchCount = useMemo(() => {
    if (questionLimit === 0 || questionLimit >= filteredPool.length) return filteredPool.length
    return questionLimit
  }, [questionLimit, filteredPool.length])

  // ── 启动刷题会话 ──
  const startSession = useCallback(
    (params: {
      questions: PoliticsQuestion[]
      title: string
      mode: PoliticsQuizMode
      kind: PoliticsSessionRecord['kind']
      year?: number
      startIndex?: number
      durationMinutes?: number
    }) => {
      if (params.questions.length === 0) return
      const isExam = params.mode === 'exam'
      const limitSec = isExam
        ? (params.durationMinutes || Math.max(15, Math.round(params.questions.length * 1.5))) * 60
        : undefined
      setSessionTitle(params.title)
      setSessionKind(params.kind)
      setSessionYear(params.year)
      setSessionMode(params.mode)
      setSessionQuestions(params.questions)
      setCurrentIndex(Math.min(params.startIndex || 0, params.questions.length - 1))
      setSessionAnswers({})
      setMultiBuffer({})
      setFlaggedIds([])
      setTimerMode(isExam ? 'countdown' : 'elapsed')
      setTimeLimitSec(limitSec)
      setTimeSeconds(isExam && limitSec ? limitSec : 0)
      setIsPaused(false)
      setRightTab('palette')
      setPaletteFilter('all')
      setPalettePage(0)
      setMobilePaletteOpen(false)
      setSubmitConfirmOpen(false)
      setExitConfirmOpen(false)
      setVaultMsg(null)
      setViewMode('session')
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } catch {}
    },
    []
  )

  // 响应外部跳转启动（如从讲义或史纲时空轴一键跳入刷题）
  useEffect(() => {
    if (!pendingLaunchRequest) return
    const { questions, title, mode, subject, source } = pendingLaunchRequest
    if (subject !== undefined) setSubjectFilter(subject)
    if (source !== undefined) setSourceFilter(source)
    if (questions && questions.length > 0) {
      startSession({
        questions,
        title: title || '专项联动自测',
        mode: mode || 'practice',
        kind: 'special',
      })
    } else {
      onChangeHubTab('practice')
      setViewMode('hub')
    }
    onClearPendingLaunch()
  }, [pendingLaunchRequest, startSession, onChangeHubTab, onClearPendingLaunch])

  // 恢复断点会话
  const handleResumeDraft = () => {
    if (!activeDraft) return
    const qMap = new Map(allQuestions.map((q) => [q.id, q]))
    const restoredQs = activeDraft.questionIds
      .map((id) => qMap.get(id))
      .filter((x): x is PoliticsQuestion => Boolean(x))
    if (restoredQs.length === 0) {
      onSaveDraft(null)
      return
    }
    setSessionTitle(activeDraft.title)
    setSessionKind(activeDraft.kind)
    setSessionYear(activeDraft.year)
    setSessionMode(activeDraft.mode)
    setSessionQuestions(restoredQs)
    setCurrentIndex(Math.min(activeDraft.currentIndex, restoredQs.length - 1))
    setSessionAnswers(activeDraft.answers || {})
    setMultiBuffer(activeDraft.multiBuffer || {})
    setFlaggedIds(activeDraft.flaggedIds || [])
    setTimerMode(activeDraft.timerMode || 'elapsed')
    setTimeLimitSec(activeDraft.timeLimitSec)
    setTimeSeconds(activeDraft.timeSeconds || 0)
    setIsPaused(false)
    setViewMode('session')
  }

  // 定时自动保存当前会话草稿
  const saveCurrentDraft = useCallback(() => {
    const s = sessionStateRef.current
    if (s.sessionQuestions.length === 0) return
    onSaveDraft({
      id: `draft-${Date.now()}`,
      title: s.sessionTitle,
      mode: s.sessionMode,
      kind: s.sessionKind,
      year: s.sessionYear,
      questionIds: s.sessionQuestions.map((q) => q.id),
      currentIndex: s.currentIndex,
      answers: s.sessionAnswers,
      multiBuffer: s.multiBuffer,
      flaggedIds: s.flaggedIds,
      timeSeconds: s.timeSeconds,
      timerMode: s.timerMode,
      timeLimitSec: s.timeLimitSec,
      updatedAt: Date.now(),
    })
  }, [onSaveDraft])

  useEffect(() => {
    if (viewMode !== 'session') return
    const id = window.setInterval(() => {
      saveCurrentDraft()
    }, 5000)
    return () => window.clearInterval(id)
  }, [viewMode, saveCurrentDraft])

  // 计时器逻辑
  useEffect(() => {
    if (viewMode !== 'session' || isPaused) return
    const id = window.setInterval(() => {
      setTimeSeconds((prev) => {
        if (timerMode === 'countdown') {
          return prev > 0 ? prev - 1 : 0
        }
        return prev + 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [viewMode, isPaused, timerMode])

  // 切题时加载该题笔记本内容与答题卡页码联动
  const currentQ = sessionQuestions[currentIndex] || null
  const isFocusWorkspace =
    (viewMode === 'session' && Boolean(currentQ)) ||
    (viewMode === 'result' && Boolean(activeResult))

  useEffect(() => {
    if (!isFocusWorkspace) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isFocusWorkspace])
  useEffect(() => {
    if (!currentQ) return
    setNoteDraft(questionMeta[currentQ.id]?.note || '')
    setVaultMsg(null)
    const targetPage = Math.floor(currentIndex / 50)
    setPalettePage(targetPage)
  }, [currentIndex, currentQ?.id])

  // 同步当前作答记录至全局作答库和错题元数据
  const syncAnswerToGlobal = useCallback(
    (q: PoliticsQuestion, ans: string | string[]) => {
      onUpdateQuizAnswers((prev) => ({ ...prev, [q.id]: ans }))
      const evalRes = evaluatePoliticsAnswer(q, ans)
      if (!evalRes.isAnswered) return
      onUpdateQuestionMeta((prev) => {
        const curr = prev[q.id] || { wrongCount: 0 }
        if (evalRes.isCorrect) {
          return {
            ...prev,
            [q.id]: {
              ...curr,
              mistakeStatus:
                sessionKind === 'mistakes_retest' && curr.mistakeStatus === 'active'
                  ? 'mastered'
                  : curr.mistakeStatus,
              lastPracticedAt: Date.now(),
            },
          }
        }
        return {
          ...prev,
          [q.id]: {
            ...curr,
            wrongCount: (curr.wrongCount || 0) + 1,
            mistakeStatus: 'active',
            lastWrongAnswer: evalRes.userLetters.join(''),
            lastPracticedAt: Date.now(),
          },
        }
      })
    },
    [onUpdateQuizAnswers, onUpdateQuestionMeta, sessionKind]
  )

  const handleSelectSingle = useCallback(
    (q: PoliticsQuestion, opt: string) => {
      setSessionAnswers((prev) => ({ ...prev, [q.id]: opt }))
      if (sessionMode === 'practice') {
        syncAnswerToGlobal(q, opt)
      }
    },
    [sessionMode, syncAnswerToGlobal]
  )

  const handleToggleMultiOpt = useCallback((q: PoliticsQuestion, opt: string) => {
    setMultiBuffer((prev) => {
      const curr = prev[q.id] || []
      const next = curr.includes(opt) ? curr.filter((x) => x !== opt) : [...curr, opt].sort()
      if (sessionMode === 'exam') {
        setSessionAnswers((ansPrev) => {
          const updated = { ...ansPrev }
          if (next.length > 0) updated[q.id] = next
          else delete updated[q.id]
          return updated
        })
      }
      return { ...prev, [q.id]: next }
    })
  }, [sessionMode])

  const handleSubmitMulti = useCallback(
    (q: PoliticsQuestion) => {
      const chosen = multiBuffer[q.id] || []
      if (chosen.length === 0) return
      setSessionAnswers((prev) => ({ ...prev, [q.id]: chosen }))
      if (sessionMode === 'practice') {
        syncAnswerToGlobal(q, chosen)
      }
    },
    [multiBuffer, sessionMode, syncAnswerToGlobal]
  )

  const toggleFlag = useCallback((qid: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qid) ? prev.filter((x) => x !== qid) : [...prev, qid]
    )
  }, [])

  // ── 交卷结算 ──
  const finishSession = useCallback(() => {
    const mergedAnswers: Record<string, string | string[]> = { ...sessionAnswers }
    // 模考中若多选题仅勾在 multiBuffer 尚未同步，兜底收入
    for (const q of sessionQuestions) {
      if (q.type === 'multiple' && !mergedAnswers[q.id]) {
        const buf = multiBuffer[q.id]
        if (buf && buf.length > 0) mergedAnswers[q.id] = buf
      }
    }

    let answeredCount = 0
    let correctCount = 0
    let wrongCount = 0
    let singleTotal = 0
    let singleCorrect = 0
    let multipleTotal = 0
    let multipleCorrect = 0
    let earnedPoints = 0
    let totalPoints = 0
    const wrongQuestionIds: string[] = []
    const subjectBreakdown: PoliticsSessionRecord['subjectBreakdown'] = {}

    const globalAnswerUpdates: Record<string, string | string[]> = {}
    const metaUpdates: Array<{ q: PoliticsQuestion; ans: string | string[] }> = []

    for (const q of sessionQuestions) {
      if (!subjectBreakdown[q.subject]) {
        subjectBreakdown[q.subject] = { total: 0, answered: 0, correct: 0, wrong: 0 }
      }
      subjectBreakdown[q.subject].total++
      if (q.type === 'single') singleTotal++
      else multipleTotal++

      const userAns = mergedAnswers[q.id]
      const evalRes = evaluatePoliticsAnswer(q, userAns)
      totalPoints += evalRes.maxScore

      if (!evalRes.isAnswered) continue

      answeredCount++
      subjectBreakdown[q.subject].answered++
      globalAnswerUpdates[q.id] = userAns
      metaUpdates.push({ q, ans: userAns })

      if (evalRes.isCorrect) {
        correctCount++
        earnedPoints += evalRes.scoreEarned
        subjectBreakdown[q.subject].correct++
        if (q.type === 'single') singleCorrect++
        else multipleCorrect++
      } else {
        wrongCount++
        wrongQuestionIds.push(q.id)
        subjectBreakdown[q.subject].wrong++
      }
    }

    // 批量更新全局作答与错题记录
    if (Object.keys(globalAnswerUpdates).length > 0) {
      onUpdateQuizAnswers((prev) => ({ ...prev, ...globalAnswerUpdates }))
      onUpdateQuestionMeta((prev) => {
        const next = { ...prev }
        for (const { q, ans } of metaUpdates) {
          const evalRes = evaluatePoliticsAnswer(q, ans)
          const curr = next[q.id] || { wrongCount: 0 }
          if (evalRes.isCorrect) {
            next[q.id] = {
              ...curr,
              mistakeStatus:
                sessionKind === 'mistakes_retest' && curr.mistakeStatus === 'active'
                  ? 'mastered'
                  : curr.mistakeStatus,
              lastPracticedAt: Date.now(),
            }
          } else {
            next[q.id] = {
              ...curr,
              wrongCount: (curr.wrongCount || 0) + 1,
              mistakeStatus: 'active',
              lastWrongAnswer: evalRes.userLetters.join(''),
              lastPracticedAt: Date.now(),
            }
          }
        }
        return next
      })
    }

    const elapsedSec =
      timerMode === 'countdown' && timeLimitSec
        ? Math.max(1, timeLimitSec - timeSeconds)
        : Math.max(1, timeSeconds)

    const record: PoliticsSessionRecord = {
      id: `pol-sess-${Date.now()}`,
      title: sessionTitle,
      mode: sessionMode,
      kind: sessionKind,
      year: sessionYear,
      questionIds: sessionQuestions.map((q) => q.id),
      answers: mergedAnswers,
      totalQuestions: sessionQuestions.length,
      answeredCount,
      correctCount,
      wrongCount,
      singleTotal,
      singleCorrect,
      multipleTotal,
      multipleCorrect,
      earnedPoints,
      totalPoints,
      timeTakenSec: elapsedSec,
      timeLimitSec,
      isOvertime: timerMode === 'countdown' && timeSeconds <= 0,
      subjectBreakdown,
      wrongQuestionIds,
      createdAt: new Date().toISOString(),
    }

    onSaveSession(record)
    onSaveDraft(null)
    setSubmitConfirmOpen(false)
    setActiveResult(record)
    setResultFilter(wrongQuestionIds.length > 0 ? 'wrong' : 'all')
    setExpandedResultIds({})
    setViewMode('result')

    // 异步静默上报至全站服务端统计（仅上传已答题目）
    if (answeredCount > 0) {
      const answeredQs = sessionQuestions.filter((q) => {
        const res = evaluatePoliticsAnswer(q, mergedAnswers[q.id])
        return res.isAnswered
      })
      onSubmitSessionToServer({
        mode: sessionMode === 'exam' ? 'exam' : 'practice',
        questions: answeredQs,
        answers: mergedAnswers,
        timeTakenSec: elapsedSec,
      }).catch(() => {})
    }

    try {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {}
  }, [
    sessionAnswers,
    sessionQuestions,
    multiBuffer,
    timerMode,
    timeLimitSec,
    timeSeconds,
    sessionTitle,
    sessionMode,
    sessionKind,
    sessionYear,
    onUpdateQuizAnswers,
    onUpdateQuestionMeta,
    onSaveSession,
    onSaveDraft,
    onSubmitSessionToServer,
  ])

  // 做题页键盘快捷键（严格避开输入框与中文 IME 组合态）
  useEffect(() => {
    if (viewMode !== 'session' || !currentQ) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || (e as any).keyCode === 229) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (submitConfirmOpen || exitConfirmOpen) return

      const key = e.key
      if (key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentIndex((i) => Math.max(0, i - 1))
      } else if (key === 'ArrowRight') {
        e.preventDefault()
        setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
      } else if (key.toLowerCase() === 's') {
        e.preventDefault()
        onToggleFavQuestion(currentQ.id)
      } else if (key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFlag(currentQ.id)
      } else if (sessionMode !== 'recite') {
        const optMap: Record<string, string> = {
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
          a: 'A',
          b: 'B',
          c: 'C',
          d: 'D',
        }
        const optKey = optMap[key.toLowerCase()]
        if (optKey) {
          const alreadySubmitted =
            sessionMode === 'practice' &&
            evaluatePoliticsAnswer(currentQ, sessionAnswers[currentQ.id]).isAnswered
          if (alreadySubmitted) return
          e.preventDefault()
          if (currentQ.type === 'single') {
            handleSelectSingle(currentQ, optKey)
          } else {
            handleToggleMultiOpt(currentQ, optKey)
          }
        } else if (key === 'Enter' && currentQ.type === 'multiple') {
          const alreadySubmitted =
            sessionMode === 'practice' &&
            evaluatePoliticsAnswer(currentQ, sessionAnswers[currentQ.id]).isAnswered
          if (!alreadySubmitted && (multiBuffer[currentQ.id]?.length || 0) > 0) {
            e.preventDefault()
            handleSubmitMulti(currentQ)
          }
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    viewMode,
    currentQ,
    sessionQuestions.length,
    sessionMode,
    sessionAnswers,
    multiBuffer,
    submitConfirmOpen,
    exitConfirmOpen,
    onToggleFavQuestion,
    toggleFlag,
    handleSelectSingle,
    handleToggleMultiOpt,
    handleSubmitMulti,
  ])

  const handleLaunchFilteredPractice = (startFromQuestionId?: string) => {
    if (filteredPool.length === 0) return
    let targetQs = [...filteredPool]
    if (shuffleOrder && !startFromQuestionId) {
      targetQs.sort(() => Math.random() - 0.5)
    }
    if (!startFromQuestionId && questionLimit > 0 && targetQs.length > questionLimit) {
      targetQs = targetQs.slice(0, questionLimit)
    } else if (startFromQuestionId && targetQs.length > 100) {
      // 从单题切入预览时保留合理上下文区间
      const pos = targetQs.findIndex((q) => q.id === startFromQuestionId)
      const start = Math.max(0, pos - 15)
      targetQs = targetQs.slice(start, start + 60)
    }

    const startIdx = startFromQuestionId
      ? Math.max(
          0,
          targetQs.findIndex((q) => q.id === startFromQuestionId)
        )
      : 0

    const subLabel =
      subjectFilter === 'all'
        ? '全科综合'
        : POLITICS_SUBJECT_META.find((m) => m.value === subjectFilter)?.shortLabel || subjectFilter
    const srcLabel =
      sourceFilter === 'real'
        ? '历年真题'
        : sourceFilter === 'mock'
        ? '冲刺模拟'
        : sourceFilter === 'xiao'
        ? '核心母题'
        : sourceFilter === 'custom'
        ? '个人导入'
        : '全源融合'

    startSession({
      questions: targetQs,
      title: `${srcLabel} · ${subLabel} (${targetQs.length}题)`,
      mode: launchMode,
      kind: 'special',
      startIndex: startIdx,
    })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 视图 A：交卷测评战报 (Result View)
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewMode === 'result' && activeResult) {
    const qMap = new Map(allQuestions.map((q) => [q.id, q]))
    const resultQuestions = activeResult.questionIds
      .map((id) => qMap.get(id))
      .filter((x): x is PoliticsQuestion => Boolean(x))
    const displayedResultQs =
      resultFilter === 'wrong'
        ? resultQuestions.filter((q) => activeResult.wrongQuestionIds.includes(q.id))
        : resultQuestions

    const pctScore =
      activeResult.totalPoints > 0
        ? Math.round((activeResult.earnedPoints / activeResult.totalPoints) * 100)
        : 0
    const answeredPct =
      activeResult.answeredCount > 0
        ? Math.round((activeResult.correctCount / activeResult.answeredCount) * 100)
        : 0

    const resultContent = (
      <div className="fixed inset-0 z-[75] bg-[#f8fafc] dark:bg-slate-950 overflow-y-auto overscroll-contain animate-fade-in">
        {/* 专属战报顶栏控制条（Sticky 吸顶） */}
        <div className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md text-white shadow-md border-b border-slate-800">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setViewMode('hub')}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                ← 返回刷题中心
              </button>
              <div className="text-xs font-bold flex items-center gap-2 flex-wrap min-w-0">
                <span className="truncate">{activeResult.title}</span>
                <span className="text-[10px] bg-rose-500 px-1.5 py-0.5 rounded font-mono shrink-0">
                  {activeResult.mode === 'exam'
                    ? '全真模考战报'
                    : activeResult.mode === 'recite'
                    ? '背题复盘报告'
                    : '专项精练战报'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onChangeHubTab('mistakes')
                setViewMode('hub')
              }}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              前往政治错题攻克本 →
            </button>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">
        {/* 战报主卡 */}
        <div className="bento-card rounded-3xl p-5 sm:p-7 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300">
                {activeResult.mode === 'exam'
                  ? '全真模考成绩单'
                  : activeResult.mode === 'recite'
                  ? '背题复盘报告'
                  : '专项精练报告'}
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {formatRelativeTimeLabel(activeResult.createdAt)}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {activeResult.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              <span>
                答题用时：
                <strong className="text-slate-900 dark:text-slate-100 ml-1">
                  {formatDurationCompact(activeResult.timeTakenSec)}
                </strong>
              </span>
              <span>·</span>
              <span>
                已答 {activeResult.answeredCount} / {activeResult.totalQuestions} 题
                {activeResult.totalQuestions - activeResult.answeredCount > 0
                  ? `（未答 ${activeResult.totalQuestions - activeResult.answeredCount} 题）`
                  : ''}
              </span>
              {activeResult.singleTotal > 0 && (
                <>
                  <span>·</span>
                  <span>
                    单选 {activeResult.singleCorrect}/{activeResult.singleTotal} (
                    {activeResult.singleCorrect}分)
                  </span>
                </>
              )}
              {activeResult.multipleTotal > 0 && (
                <>
                  <span>·</span>
                  <span>
                    多选 {activeResult.multipleCorrect}/{activeResult.multipleTotal} (
                    {activeResult.multipleCorrect * 2}分)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* 50分制大数字评分牌 */}
          <div className="flex items-center justify-around sm:justify-center gap-6 px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shrink-0">
            <div className="text-center">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                客观题得分
              </div>
              <div className="text-3xl sm:text-4xl font-black text-rose-600 dark:text-rose-400 tabular-nums mt-0.5">
                {activeResult.earnedPoints}
                <span className="text-base font-bold text-slate-400 ml-0.5">
                  /{activeResult.totalPoints}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                得分率 {pctScore}% · 实答正确率 {answeredPct}%
              </div>
            </div>

            <div className="h-12 w-px bg-slate-200 dark:bg-slate-700" />

            <div className="space-y-1.5 text-xs font-bold tabular-nums">
              <div className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> 正确 {activeResult.correctCount} 题
              </div>
              <div className="text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <X className="w-3.5 h-3.5" /> 错误 {activeResult.wrongCount} 题
              </div>
            </div>
          </div>
        </div>

        {/* 操作栏 */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('hub')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回刷题中心</span>
            </button>

            {activeResult.wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const wrongQs = resultQuestions.filter((q) =>
                    activeResult.wrongQuestionIds.includes(q.id)
                  )
                  startSession({
                    questions: wrongQs,
                    title: `错题靶向重练 · ${activeResult.title}`,
                    mode: 'practice',
                    kind: 'mistakes_retest',
                  })
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>一键重练本次错题 ({activeResult.wrongQuestionIds.length} 题)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                startSession({
                  questions: resultQuestions,
                  title: activeResult.title,
                  mode: activeResult.mode,
                  kind: activeResult.kind,
                  year: activeResult.year,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>再刷一遍本卷</span>
            </button>

            {activeResult.year && (
              <button
                type="button"
                onClick={() => onJumpToSubjectiveByYear(activeResult.year!)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-bold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>继续练习 {activeResult.year} 年第 34–38 题大题 →</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onChangeHubTab('mistakes')
              setViewMode('hub')
            }}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            前往政治错题攻克本 →
          </button>
        </div>

        {/* 六科拆解 */}
        <div className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
            分科命中率拆解
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {Object.entries(activeResult.subjectBreakdown).map(([subj, info]) => {
              const acc = info.total > 0 ? Math.round((info.correct / info.total) * 100) : 0
              const meta = POLITICS_SUBJECT_META.find((m) => m.value === subj)
              return (
                <div
                  key={subj}
                  className="rounded-2xl p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5"
                >
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                    {meta?.shortLabel || subj}
                  </div>
                  <div className="text-lg font-black font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">
                    {info.correct}/{info.total}
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${acc}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 错题与全部题目复盘 */}
        <div className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              逐题精析复盘
            </h3>
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setResultFilter('wrong')}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  resultFilter === 'wrong'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                仅看错题 ({activeResult.wrongQuestionIds.length})
              </button>
              <button
                type="button"
                onClick={() => setResultFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  resultFilter === 'all'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                全部题目 ({resultQuestions.length})
              </button>
            </div>
          </div>

          {displayedResultQs.length > 0 ? (
            <div className="space-y-3">
              {displayedResultQs.map((q) => {
                const evalRes = evaluatePoliticsAnswer(q, activeResult.answers[q.id])
                const expanded =
                  expandedResultIds[q.id] ?? !evalRes.isCorrect
                const stdStr = evalRes.correctLetters.join('')
                const userStr = evalRes.userLetters.join('') || '未答'
                const badge = getPoliticsSourceBadge(q)

                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl p-4 border space-y-2.5 ${
                      !evalRes.isAnswered
                        ? 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                        : evalRes.isCorrect
                        ? 'border-emerald-200/80 dark:border-emerald-500/30 bg-emerald-50/30 dark:bg-emerald-950/20'
                        : 'border-rose-200/80 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                          {badge.label}
                        </span>
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {q.subject}
                        </span>
                        <span className="font-mono text-xs">
                          你的作答：
                          <strong
                            className={
                              evalRes.isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }
                          >
                            {userStr}
                          </strong>
                          {' ｜ '}
                          标准答案：
                          <strong className="text-emerald-600 dark:text-emerald-400">
                            {stdStr}
                          </strong>
                        </span>
                        {evalRes.isPartialOnly && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            漏选得0分
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleFavQuestion(q.id)}
                          className="text-xs font-bold text-slate-500 hover:text-amber-600 cursor-pointer"
                        >
                          {favQuestionIds[q.id] ? '★ 已收藏' : '☆ 收藏'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedResultIds((prev) => ({
                              ...prev,
                              [q.id]: !expanded,
                            }))
                          }
                          className="text-xs font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer"
                        >
                          {expanded ? '收起解析' : '展开解析'}
                        </button>
                      </div>
                    </div>

                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                      {cleanPoliticsStem(q.question)}
                    </div>

                    {expanded && (
                      <div className="space-y-2.5 pt-1 text-xs">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                          {(['A', 'B', 'C', 'D'] as const).map((k) => {
                            const isStd = evalRes.correctLetters.includes(k)
                            const isPicked = evalRes.userLetters.includes(k)
                            return (
                              <div
                                key={k}
                                className={`p-2.5 rounded-xl border ${
                                  isStd
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 font-semibold text-emerald-950 dark:text-emerald-100'
                                    : isPicked
                                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-500/40 text-rose-950 dark:text-rose-100'
                                    : 'bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <strong className="font-mono mr-1.5">{k}.</strong>
                                {q.options[k]}
                              </div>
                            )
                          })}
                        </div>
                        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5 leading-relaxed">
                          <div className="font-bold text-slate-900 dark:text-slate-100">
                            【核心考点】{q.keyKnowledgeCard.title}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300">
                            {q.analysis.corePoint}
                          </p>
                          <p className="text-slate-600 dark:text-slate-400">
                            <strong>【选项剖析】</strong>
                            {q.analysis.optionBreakdown}
                          </p>
                          {q.analysis.pitfallWarning && (
                            <p className="text-rose-700 dark:text-rose-300">
                              <strong>【命题陷阱】</strong>
                              {q.analysis.pitfallWarning}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              🎉 本次没有错题！切换「全部题目」可回顾每一道题的考点解析。
            </div>
          )}
        </div>
        </div>
      </div>
    )

    return typeof document !== 'undefined' ? createPortal(resultContent, document.body) : resultContent
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 视图 B：沉浸式双栏做题工作台 (Session View)
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewMode === 'session' && currentQ) {
    const isExamMode = sessionMode === 'exam'
    const isReciteMode = sessionMode === 'recite'
    const userAns = sessionAnswers[currentQ.id]
    const evalRes = evaluatePoliticsAnswer(currentQ, userAns)
    const showAnswerFeedback = isReciteMode || (!isExamMode && evalRes.isAnswered)
    const currentMulti =
      multiBuffer[currentQ.id] || (Array.isArray(userAns) ? userAns : [])
    const isFav = Boolean(favQuestionIds[currentQ.id])
    const isFlagged = flaggedIds.includes(currentQ.id)
    const sourceBadge = getPoliticsSourceBadge(currentQ)
    const currentMeta = questionMeta[currentQ.id] || { wrongCount: 0 }

    const answeredInSession = sessionQuestions.filter((q) => {
      if (evaluatePoliticsAnswer(q, sessionAnswers[q.id]).isAnswered) return true
      return q.type === 'multiple' && (multiBuffer[q.id]?.length || 0) > 0
    }).length
    const progressPct =
      sessionQuestions.length > 0
        ? Math.round((answeredInSession / sessionQuestions.length) * 100)
        : 0

    // 答题卡过滤与分页
    const paletteFiltered = sessionQuestions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        if (paletteFilter === 'all') return true
        const res = evaluatePoliticsAnswer(q, sessionAnswers[q.id])
        const flagged = flaggedIds.includes(q.id)
        if (paletteFilter === 'unanswered') return !res.isAnswered
        if (paletteFilter === 'flagged') return flagged
        if (paletteFilter === 'wrong') return !isExamMode && res.isAnswered && !res.isCorrect
        return true
      })

    const PAGE_SIZE = 50
    const totalPages = Math.max(1, Math.ceil(paletteFiltered.length / PAGE_SIZE))
    const safePage = Math.min(palettePage, totalPages - 1)
    const pagedPaletteItems = paletteFiltered.slice(
      safePage * PAGE_SIZE,
      (safePage + 1) * PAGE_SIZE
    )

    const stemSizeCls =
      fontScale === 'sm'
        ? 'text-sm sm:text-base'
        : fontScale === 'lg'
        ? 'text-lg sm:text-xl'
        : 'text-base sm:text-lg'

    const optTextSizeCls =
      fontScale === 'sm' ? 'text-xs' : fontScale === 'lg' ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'

    const handleAskAITutor = () => {
      const stdStr = formatPoliticsAnswer(currentQ.answer)
      const promptText = `我在考研政治刷题时遇到这道【${currentQ.subject}】题目，请帮我用直白精准的考研政治应试逻辑剖析：\n\n题目：${cleanPoliticsStem(
        currentQ.question
      )}\nA. ${currentQ.options.A}\nB. ${currentQ.options.B}\nC. ${currentQ.options.C}\nD. ${currentQ.options.D}\n\n标准答案：${stdStr}\n请重点拆解干扰项为什么错、出题人偷换了哪个概念以及考场秒杀口诀！`
      try {
        sessionStorage.setItem('pending_chat_prompt', promptText)
        sessionStorage.setItem('prefilled_chat_prompt', promptText)
      } catch {}
      window.location.href = `/chat?prompt=${encodeURIComponent(promptText)}&auto=1&mode=followup`
    }

    const renderPaletteContent = () => (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            已完成 <strong className="text-slate-900 dark:text-slate-100">{answeredInSession}</strong> /{' '}
            {sessionQuestions.length} 题
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-indigo-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* 状态筛选胶囊 */}
        <div className="flex flex-wrap gap-1">
          {(
            [
              { k: 'all', label: '全部' },
              { k: 'unanswered', label: '未答' },
              { k: 'flagged', label: `标疑(${flaggedIds.length})` },
              ...(!isExamMode ? [{ k: 'wrong', label: '错题' } as const] : []),
            ] as const
          ).map((f) => (
            <button
              key={f.k}
              type="button"
              onClick={() => {
                setPaletteFilter(f.k)
                setPalettePage(0)
              }}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                paletteFilter === f.k
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 分页选择器 */}
        {totalPages > 1 && (
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {Array.from({ length: totalPages }).map((_, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => setPalettePage(pIdx)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer shrink-0 ${
                  safePage === pIdx
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {pIdx * PAGE_SIZE + 1}-{Math.min((pIdx + 1) * PAGE_SIZE, paletteFiltered.length)}
              </button>
            ))}
          </div>
        )}

        {/* 答题卡格子 */}
        <div className="grid grid-cols-6 sm:grid-cols-7 gap-1.5 max-h-[340px] overflow-y-auto pr-0.5">
          {pagedPaletteItems.map(({ q, idx }) => {
            const isCurr = idx === currentIndex
            const res = evaluatePoliticsAnswer(q, sessionAnswers[q.id])
            const hasDraft = q.type === 'multiple' && (multiBuffer[q.id]?.length || 0) > 0
            const flagged = flaggedIds.includes(q.id)

            let cls =
              'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-200 dark:hover:bg-slate-700'
            if (isCurr) {
              cls = 'bg-rose-600 text-white border-rose-600 ring-2 ring-rose-400/40 shadow-xs'
            } else if (!isExamMode && res.isAnswered) {
              cls = res.isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
            } else if (res.isAnswered || hasDraft) {
              cls = 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-slate-800'
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx)
                  setMobilePaletteOpen(false)
                }}
                className={`relative h-9 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer tabular-nums ${cls}`}
              >
                {idx + 1}
                {flagged && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-white" />
                )}
              </button>
            )
          })}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          {isExamMode ? (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-800 dark:bg-slate-200" /> 已填
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> 标疑
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300" /> 未答
              </span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> 正确
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> 错误
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300" /> 未答
              </span>
            </>
          )}
        </div>
      </div>
    )

    const sessionContent = (
      <div className="fixed inset-0 z-[75] bg-[#f8fafc] dark:bg-slate-950 overflow-y-auto overscroll-contain animate-fade-in">
        {/* 顶部沉浸操作栏（与全真模考舱统一的吸顶暗色控制条） */}
        <div className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md text-white shadow-md border-b border-slate-800">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  if (answeredInSession > 0) setExitConfirmOpen(true)
                  else {
                    onSaveDraft(null)
                    setViewMode('hub')
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>退出做题</span>
              </button>

              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold text-white truncate flex items-center gap-2">
                  <span className="truncate">{sessionTitle}</span>
                  <span className="text-[10px] bg-rose-500 px-1.5 py-0.5 rounded font-mono shrink-0">
                    {isExamMode ? '全真模考实战中' : isReciteMode ? '背题速览' : '专项刷题中'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 tabular-nums">
                  {isExamMode ? '🔒 全真模考（交卷前不显示正误）' : isReciteMode ? '📖 背题速览模式' : '⚡ 即时精练模式'}
                  {' · '}第 {currentIndex + 1}/{sessionQuestions.length} 题
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* 练习/背题一键切换（模考锁定不泄题） */}
              {!isExamMode && (
                <div className="inline-flex rounded-xl bg-white/10 p-0.5 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setSessionMode('practice')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      sessionMode === 'practice'
                        ? 'bg-indigo-500 text-white shadow-2xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    做题
                  </button>
                  <button
                    type="button"
                    onClick={() => setSessionMode('recite')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      sessionMode === 'recite'
                        ? 'bg-amber-500 text-slate-950 shadow-2xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    背题
                  </button>
                </div>
              )}

              {/* 字号微调 */}
              <div className="hidden sm:inline-flex items-center rounded-xl bg-white/10 p-0.5 border border-white/10 text-[11px] font-bold">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontScale(sz)}
                    className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                      fontScale === sz
                        ? 'bg-indigo-500 text-white shadow-2xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              {/* 计时器 */}
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold tabular-nums cursor-pointer transition-colors ${
                  timerMode === 'countdown' && timeSeconds <= 300
                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200 animate-pulse'
                    : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                }`}
                title={isPaused ? '点击继续计时' : '点击暂停计时'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-amber-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
                <span>{formatDurationCompact(timeSeconds)}</span>
              </button>

              {/* 显眼交卷结算按钮 */}
              <button
                type="button"
                onClick={() => setSubmitConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white text-xs font-extrabold shadow-md shadow-emerald-500/30 ring-1 ring-emerald-300/40 cursor-pointer active:scale-95 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>交卷并评分</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4">
        {/* 双栏刷题主区 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* 左 8 列：核心做题卡 */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bento-card rounded-3xl p-5 sm:p-7 bg-white dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-700/70 shadow-xs space-y-5">
              {/* 题头标签行 */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-mono text-xs font-extrabold tabular-nums">
                    第 {currentIndex + 1} 题
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300">
                    {currentQ.subject}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      currentQ.type === 'multiple'
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {currentQ.type === 'single' ? '单选 · 1分' : '多选 · 2分(漏/多选0分)'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {sourceBadge.label}
                  </span>
                  <span className="text-xs text-slate-400 truncate max-w-[200px]">
                    {currentQ.chapter}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {currentQ.relatedYear && (
                    <button
                      type="button"
                      onClick={() => onJumpToTimeline(currentQ.relatedYear!)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>{currentQ.relatedYear}时空轴</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQ.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      isFlagged
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                    title="标记疑难题目（快捷键 F）"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>{isFlagged ? '已标疑' : '标疑'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavQuestion(currentQ.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      isFav
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                    title="收藏此题（快捷键 S）"
                  >
                    {isFav ? (
                      <BookmarkCheck className="w-3.5 h-3.5 text-amber-600" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                    <span>{isFav ? '已收藏' : '收藏'}</span>
                  </button>
                </div>
              </div>

              {/* 题干 */}
              <div
                className={`${stemSizeCls} font-bold text-slate-900 dark:text-slate-100 leading-[1.75] tracking-tight`}
              >
                {cleanPoliticsStem(currentQ.question)}
              </div>

              {/* 选项区 */}
              <div className="space-y-2.5">
                {(['A', 'B', 'C', 'D'] as const).map((optKey, oIdx) => {
                  const optText = currentQ.options[optKey]
                  const isPicked =
                    currentQ.type === 'single'
                      ? userAns === optKey
                      : isExamMode
                      ? currentMulti.includes(optKey) ||
                        (Array.isArray(userAns) && userAns.includes(optKey))
                      : showAnswerFeedback
                      ? evalRes.userLetters.includes(optKey)
                      : currentMulti.includes(optKey)
                  const isRight = evalRes.correctLetters.includes(optKey)

                  let cardCls =
                    'border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100'
                  let badgeCls =
                    'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  let tagLabel: string | null = null

                  if (showAnswerFeedback) {
                    if (isRight && isPicked) {
                      cardCls =
                        'border-emerald-400 dark:border-emerald-500/60 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold'
                      badgeCls = 'bg-emerald-600 text-white'
                      tagLabel = isReciteMode ? '✓ 正确项' : '✓ 命中正确项'
                    } else if (isRight && !isPicked) {
                      cardCls =
                        'border-dashed border-emerald-400 dark:border-emerald-500/60 bg-emerald-50/40 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200 font-semibold'
                      badgeCls =
                        'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400'
                      tagLabel = isReciteMode
                        ? '✓ 标准答案'
                        : currentQ.type === 'multiple'
                        ? '⚠️ 漏选正确项'
                        : '✓ 正确答案'
                    } else if (!isRight && isPicked) {
                      cardCls =
                        'border-rose-400 dark:border-rose-500/60 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                      badgeCls = 'bg-rose-600 text-white'
                      tagLabel = '✕ 误选干扰项'
                    }
                  } else if (isPicked) {
                    cardCls =
                      'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-100 font-semibold ring-2 ring-indigo-500/15'
                    badgeCls = 'bg-indigo-600 text-white'
                  }

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={showAnswerFeedback && sessionMode === 'practice'}
                      onClick={() => {
                        if (isReciteMode || (sessionMode === 'practice' && evalRes.isAnswered)) return
                        if (currentQ.type === 'single') {
                          handleSelectSingle(currentQ, optKey)
                        } else {
                          handleToggleMultiOpt(currentQ, optKey)
                        }
                      }}
                      className={`w-full text-left flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition-all ${
                        showAnswerFeedback ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                      } ${cardCls}`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 ${badgeCls}`}
                        >
                          {optKey}
                        </span>
                        <span className={`${optTextSizeCls} pt-0.5 leading-relaxed`}>{optText}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                        {!showAnswerFeedback && (
                          <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[10px] font-mono text-slate-400">
                            {oIdx + 1}
                          </kbd>
                        )}
                        {tagLabel && (
                          <span
                            className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                              isRight
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {tagLabel}
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* 多选题提交栏（仅练习模式且尚未确认提交时显示） */}
              {currentQ.type === 'multiple' && !isExamMode && !isReciteMode && !evalRes.isAnswered && (
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {currentMulti.length === 0
                      ? '可点击多项或按 1-4 选择后提交'
                      : `已选 ${currentMulti.join('')}，按 Enter 快速确认`}
                  </span>
                  <button
                    type="button"
                    disabled={currentMulti.length === 0}
                    onClick={() => handleSubmitMulti(currentQ)}
                    className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-extrabold shadow-xs cursor-pointer"
                  >
                    确认提交（{currentMulti.join('') || '未选'}）
                  </button>
                </div>
              )}

              {/* 解析与错题闭环区（练习提交后 / 背题模式展示） */}
              {showAnswerFeedback && (
                <div className="rounded-2xl p-4 sm:p-5 bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3.5 animate-fade-in">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {isReciteMode ? (
                        <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-300 font-extrabold text-sm">
                          <BookOpen className="w-4 h-4" /> 标准答案与背诵解析
                        </span>
                      ) : evalRes.isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-extrabold text-sm">
                          <Check className="w-4 h-4" /> 回答正确！(+{evalRes.maxScore}分)
                        </span>
                      ) : evalRes.isPartialOnly ? (
                        <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-extrabold text-sm">
                          <AlertTriangle className="w-4 h-4" /> 少选漏选（多选少选得 0 分）
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-extrabold text-sm">
                          <X className="w-4 h-4" /> 回答错误（已自动记入政治错题本）
                        </span>
                      )}

                      <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                        {!isReciteMode && (
                          <>
                            你的作答：
                            <strong className="mx-1">{evalRes.userLetters.join('') || '未选'}</strong>
                            ｜{' '}
                          </>
                        )}
                        标准答案：
                        <strong className="text-emerald-700 dark:text-emerald-400 text-sm ml-1">
                          {evalRes.correctLetters.join('')}
                        </strong>
                      </span>
                    </div>

                    {!isReciteMode && (
                      <button
                        type="button"
                        onClick={() => {
                          setSessionAnswers((prev) => {
                            const next = { ...prev }
                            delete next[currentQ.id]
                            return next
                          })
                          setMultiBuffer((prev) => {
                            const next = { ...prev }
                            delete next[currentQ.id]
                            return next
                          })
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>重做此题</span>
                      </button>
                    )}
                  </div>

                  {/* 核心考点 + 速记公式 */}
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>【核心考点精析】{currentQ.keyKnowledgeCard.title}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {currentQ.analysis.corePoint}
                    </p>
                    {currentQ.keyKnowledgeCard.formula && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 text-[11px] font-mono font-bold">
                        💡 速记要点：{currentQ.keyKnowledgeCard.formula}
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white/80 dark:bg-slate-900/70 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                    <div className="font-bold text-slate-800 dark:text-slate-100 mb-1">
                      【选项逐项剖析】
                    </div>
                    {currentQ.analysis.optionBreakdown}
                  </div>

                  {currentQ.analysis.pitfallWarning && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-900 dark:text-rose-200">
                      <strong className="text-rose-700 dark:text-rose-300">
                        【命题陷阱排雷】
                      </strong>
                      {currentQ.analysis.pitfallWarning}
                    </div>
                  )}

                  {/* 错因标注 + 笔记 + AI追问 + 写入Obsidian */}
                  <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        错因归类：
                      </span>
                      {POLITICS_ERROR_REASONS.map((r) => {
                        const active = currentMeta.errorReason === r
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() =>
                              onUpdateQuestionMeta((prev) => ({
                                ...prev,
                                [currentQ.id]: {
                                  ...(prev[currentQ.id] || { wrongCount: 1, mistakeStatus: 'active' }),
                                  errorReason: active ? undefined : r,
                                },
                              }))
                            }
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                              active
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {r}
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={savingVault}
                        onClick={async () => {
                          setSavingVault(true)
                          setVaultMsg(null)
                          try {
                            await onSaveErrorToVault(
                              currentQ,
                              evalRes.userLetters.join('') || '未答/背题收藏',
                              currentMeta.errorReason || '概念偷换',
                              noteDraft
                            )
                            onUpdateQuestionMeta((prev) => ({
                              ...prev,
                              [currentQ.id]: {
                                ...(prev[currentQ.id] || { wrongCount: 1 }),
                                wrongCount: Math.max(1, prev[currentQ.id]?.wrongCount || 1),
                                mistakeStatus: 'active',
                                note: noteDraft.trim(),
                              },
                            }))
                            setVaultMsg('已录入政治错题本并同步 Obsidian！')
                          } catch {
                            setVaultMsg('已保存至本地政治错题本（服务端暂未连接）')
                          } finally {
                            setSavingVault(false)
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{savingVault ? '同步中...' : '收录至错题本 & Obsidian'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleAskAITutor}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>向 AI 政治导师追问</span>
                      </button>
                    </div>

                    {vaultMsg && (
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        ✓ {vaultMsg}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 底部上下题导航 */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>上一题</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>
                    答题卡 {currentIndex + 1}/{sessionQuestions.length}
                  </span>
                </button>

                <span className="hidden lg:inline font-mono text-xs font-bold text-slate-400 tabular-nums">
                  {currentIndex + 1} / {sessionQuestions.length}
                </span>

                {currentIndex < sessionQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer shadow-xs"
                  >
                    <span>下一题</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSubmitConfirmOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>交卷结算</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 右 4 列：桌面端常驻工作台（答题卡 / 个人笔记 / 考场贴士） */}
          <div className="hidden lg:block lg:col-span-4 bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-700/70 sticky top-20 space-y-4">
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              {(
                [
                  { k: 'palette', label: '答题卡' },
                  { k: 'note', label: '个人笔记' },
                  { k: 'tips', label: '快捷键/规则' },
                ] as const
              ).map((t) => (
                <button
                  key={t.k}
                  type="button"
                  onClick={() => setRightTab(t.k)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    rightTab === t.k
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {rightTab === 'palette' && renderPaletteContent()}

            {rightTab === 'note' && (
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  第 {currentIndex + 1} 题反思笔记本
                </div>
                <textarea
                  rows={6}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="记录这道题的易错关键词、干扰项偷换方式或速记联想..."
                  className="w-full rounded-2xl p-3 text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-rose-500 leading-relaxed"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdateQuestionMeta((prev) => ({
                      ...prev,
                      [currentQ.id]: {
                        ...(prev[currentQ.id] || { wrongCount: 0 }),
                        note: noteDraft.trim(),
                      },
                    }))
                    setVaultMsg('笔记已保存')
                    setTimeout(() => setVaultMsg(null), 2000)
                  }}
                  className="w-full py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
                >
                  保存本题笔记
                </button>
                {vaultMsg && (
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold text-center">
                    ✓ {vaultMsg}
                  </div>
                )}
              </div>
            )}

            {rightTab === 'tips' && (
              <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1.5">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    ⌨️ 键盘效率快捷键
                  </div>
                  <div className="flex justify-between">
                    <span>选择 A / B / C / D</span>
                    <kbd className="font-mono bg-white dark:bg-slate-700 px-1.5 rounded border">
                      1-4 / A-D
                    </kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>提交多选题</span>
                    <kbd className="font-mono bg-white dark:bg-slate-700 px-1.5 rounded border">
                      Enter
                    </kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>上 / 下一题</span>
                    <kbd className="font-mono bg-white dark:bg-slate-700 px-1.5 rounded border">
                      ← / →
                    </kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>标疑 / 收藏</span>
                    <kbd className="font-mono bg-white dark:bg-slate-700 px-1.5 rounded border">
                      F / S
                    </kbd>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-500/30 text-amber-950 dark:text-amber-200 space-y-1">
                  <div className="font-bold">📐 考研政治客观题计分铁律</div>
                  <p>1–16 题为单选，每题 1 分；17–33 题为多选，每题 2 分，多选、少选或错选均得 0 分。</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 移动端答题卡抽屉 */}
        {mobilePaletteOpen && (
          <div
            className="fixed inset-0 z-[85] bg-black/50 backdrop-blur-xs flex items-end justify-center lg:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobilePaletteOpen(false)
            }}
          >
            <div className="w-full max-w-lg rounded-t-3xl bg-white dark:bg-slate-900 p-5 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  答题卡导航
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderPaletteContent()}
            </div>
          </div>
        )}

        {/* 交卷确认弹窗 */}
        {submitConfirmOpen && (
          <div className="fixed inset-0 z-[85] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 max-w-md w-full p-6 space-y-4 shadow-xl">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                确认交卷并生成成绩单？
              </h3>
              <div className="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                  <div className="font-bold text-lg">{answeredInSession}</div>
                  <div>已作答</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <div className="font-bold text-lg">
                    {sessionQuestions.length - answeredInSession}
                  </div>
                  <div>未作答</div>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
                  <div className="font-bold text-lg">{flaggedIds.length}</div>
                  <div>已标疑</div>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                交卷后将按考研政治真题分值（单选 1 分 / 多选 2 分）统计得分，错题自动收入政治错题本，未作答题目不计为错题。
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSubmitConfirmOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  继续检查
                </button>
                <button
                  type="button"
                  onClick={finishSession}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer"
                >
                  确认交卷
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 退出确认弹窗 */}
        {exitConfirmOpen && (
          <div className="fixed inset-0 z-[85] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 max-w-md w-full p-6 space-y-4 shadow-xl">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                暂停本次刷题？
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                当前已完成 {answeredInSession} / {sessionQuestions.length} 题。你可以保存进度下次一键续刷、不保存直接退出，或立即交卷结算。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    saveCurrentDraft()
                    setExitConfirmOpen(false)
                    setViewMode('hub')
                  }}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  保存进度并退出
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExitConfirmOpen(false)
                    finishSession()
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  直接交卷评分
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSaveDraft(null)
                    setSessionAnswers({})
                    setMultiBuffer({})
                    setFlaggedIds([])
                    setTimeSeconds(0)
                    setIsPaused(false)
                    setExitConfirmOpen(false)
                    setViewMode('hub')
                  }}
                  className="px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/80 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 text-xs font-bold transition-colors cursor-pointer"
                >
                  不保存直接退出
                </button>
                <button
                  type="button"
                  onClick={() => setExitConfirmOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  留在当前页
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    )

    return typeof document !== 'undefined' ? createPortal(sessionContent, document.body) : sessionContent
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 视图 C：工作台入口 Hub（历年真题模考 | 分科专项刷题 | 错题与记录）
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="space-y-4">
      {/* 断点续刷条 */}
      {activeDraft && (
        <div className="bento-card rounded-2xl p-4 bg-gradient-to-r from-indigo-50 via-white to-rose-50/70 dark:from-indigo-950/50 dark:via-slate-900 dark:to-rose-950/30 border border-indigo-200/80 dark:border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-bold">
                断点记忆
              </span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                {activeDraft.title}
              </span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              已做 {Object.keys(activeDraft.answers || {}).length} / {activeDraft.questionIds.length} 题 ·
              停留在第 {activeDraft.currentIndex + 1} 题 · {formatRelativeTimeLabel(activeDraft.updatedAt)}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResumeDraft}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>继续刷题</span>
            </button>

            {!confirmClearDraft ? (
              <button
                type="button"
                onClick={() => setConfirmClearDraft(true)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                清除
              </button>
            ) : (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onSaveDraft(null)
                    setConfirmClearDraft(false)
                  }}
                  className="px-2.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                >
                  确认清除
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearDraft(false)}
                  className="px-2.5 py-2 rounded-xl text-xs text-slate-500 cursor-pointer"
                >
                  取消
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── 子模式 1：历年真题模考 (2017–2026 十年 50 分制客观整卷) ── */}
      {activeHubTab === 'real_papers' && (
        <div className="space-y-4">
          <div className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-[11px] font-extrabold text-rose-700 dark:text-rose-300">
                <Award className="w-3.5 h-3.5" />
                <span>2017–2026 十年考研政治真题整卷（50分客观题标准）</span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                历年全国统考真题套卷库（{realPapers.length} 套 · {sourceCounts.real} 题）
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                每卷按真实考纲 1–16 单选 (1分) + 17–33 多选 (2分) 计 50 分；支持 50 分钟限时模考、逐题精练与背题复盘，配套直达同年 34–38 题大题。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {sessions.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveResult(sessions[0])
                    setResultFilter(sessions[0].wrongQuestionIds.length > 0 ? 'wrong' : 'all')
                    setViewMode('result')
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold cursor-pointer"
                >
                  <span>📊 最近成绩 ({sessions[0].earnedPoints}/{sessions[0].totalPoints}分)</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onChangeHubTab('practice')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
              >
                <span>去分科专项刷题 ({allQuestions.length}题) →</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {realPapers.map((paper) => {
              const best = bestScoreByYear.get(paper.year)
              const answeredCnt = paper.questions.filter(
                (q) => evaluatePoliticsAnswer(q, quizAnswers[q.id]).isAnswered
              ).length
              const correctCnt = paper.questions.filter(
                (q) => evaluatePoliticsAnswer(q, quizAnswers[q.id]).isCorrect
              ).length
              const coverPct = Math.round((answeredCnt / paper.questions.length) * 100)

              return (
                <div
                  key={paper.year}
                  className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 hover:border-rose-300 dark:hover:border-rose-500/40 transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono text-xs font-extrabold tabular-nums">
                        {paper.year} 真题
                      </span>

                      {best ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/30 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                          最高 {best.earnedPoints}/{best.totalPoints} 分
                        </span>
                      ) : answeredCnt > 0 ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                          已刷 {answeredCnt}/{paper.questions.length} 题
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-500">
                          待挑战
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                        {paper.year} 年考研政治客观真题卷
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                        {paper.singleCount} 单选 + {paper.multipleCount} 多选 · 满分 {paper.totalScore} 分 · 限时 {paper.durationMinutes} 分钟
                      </p>
                    </div>

                    {/* 历次覆盖率进度条 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>历史覆盖 {coverPct}%</span>
                        <span>答对 {correctCnt}/{answeredCnt || 0}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all"
                          style={{ width: `${coverPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          startSession({
                            questions: paper.questions,
                            title: `${paper.year} 年考研政治真题整卷模考`,
                            mode: 'exam',
                            kind: 'real_paper',
                            year: paper.year,
                            durationMinutes: paper.durationMinutes,
                          })
                        }
                        className="py-2 px-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer transition-all shadow-2xs"
                      >
                        全真模考
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          startSession({
                            questions: paper.questions,
                            title: `${paper.year} 年考研政治真题精练`,
                            mode: 'practice',
                            kind: 'real_paper',
                            year: paper.year,
                          })
                        }
                        className="py-2 px-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-xs font-bold cursor-pointer"
                      >
                        逐题精练
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          startSession({
                            questions: paper.questions,
                            title: `${paper.year} 年真题背题复盘`,
                            mode: 'recite',
                            kind: 'real_paper',
                            year: paper.year,
                          })
                        }
                        className="py-2 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
                      >
                        背题速览
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToSubjectiveByYear(paper.year)}
                      className="w-full text-center text-[11px] font-bold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                    >
                      配套练习 {paper.year} 年第 34–38 题主观大题 →
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── 子模式 2：分科专项与自由组卷 ── */}
      {activeHubTab === 'practice' && (
        <div className="space-y-4">
          {/* 六大学科能力与题量快捷卡 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${
                subjectFilter === 'all'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : 'bg-white dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-200 hover:border-rose-300'
              }`}
            >
              <div className="text-xs font-extrabold">全部学科</div>
              <div className="text-xl font-black font-mono tabular-nums mt-1">
                {allQuestions.length}
                <span className="text-[11px] font-normal ml-0.5">题</span>
              </div>
              <div
                className={`text-[11px] mt-1 ${
                  subjectFilter === 'all' ? 'text-rose-100' : 'text-slate-400'
                }`}
              >
                全库综合组卷
              </div>
            </button>

            {subjectStats.map((st) => {
              const active = subjectFilter === st.subject
              return (
                <button
                  key={st.subject}
                  type="button"
                  onClick={() => setSubjectFilter(active ? 'all' : st.subject)}
                  className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-white dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-200 hover:border-rose-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold truncate">{st.shortLabel}</span>
                    {st.accuracy !== null && (
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          active ? 'text-rose-100' : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {st.accuracy}%
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-black font-mono tabular-nums mt-1">
                    {st.total}
                    <span className="text-[11px] font-normal ml-0.5">题</span>
                  </div>
                  <div
                    className={`text-[11px] mt-1 tabular-nums ${
                      active ? 'text-rose-100' : 'text-slate-400'
                    }`}
                  >
                    已刷 {st.answered} 题
                  </div>
                </button>
              )
            })}
          </div>

          {/* 精细多维筛选与组卷控制台 */}
          <div className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
            {/* 第 1 层：来源 */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  题库来源：
                </span>
                {(
                  [
                    { k: 'all', label: `全部 (${sourceCounts.all})` },
                    { k: 'real', label: `历年真题 (${sourceCounts.real})` },
                    { k: 'mock', label: `冲刺模拟 (${sourceCounts.mock})` },
                    { k: 'xiao', label: `核心母题 (${sourceCounts.xiao})` },
                    { k: 'custom', label: `我的导入 (${customCount})` },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.k}
                    type="button"
                    onClick={() => {
                      setSourceFilter(s.k)
                      if (s.k !== 'real' && s.k !== 'all') setYearFilter('all')
                    }}
                    className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      sourceFilter === s.k
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenImportModal('import_quiz')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>导入政治题库</span>
              </button>
            </div>

            {/* 第 2 层：题型、难度、做题状态、年份与搜索 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
              <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5">
                  {(['all', 'single', 'multiple'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTypeFilter(t)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        typeFilter === t
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {t === 'all' ? '全部题型' : t === 'single' ? '单选' : '多选'}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5">
                  {(
                    [
                      { k: 'all', label: '全部状态' },
                      { k: 'unanswered', label: '仅未做' },
                      { k: 'wrong', label: '仅错题' },
                      { k: 'bookmarked', label: '仅收藏' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.k}
                      type="button"
                      onClick={() => setStatusFilter(st.k)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        statusFilter === st.k
                          ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-2xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <option value="all">全部难度</option>
                  <option value="基础必拿">基础必拿</option>
                  <option value="重点高频">重点高频</option>
                  <option value="易错陷阱">易错陷阱</option>
                </select>

                {(sourceFilter === 'all' || sourceFilter === 'real') && realYears.length > 0 && (
                  <select
                    value={yearFilter}
                    onChange={(e) =>
                      setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                    }
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <option value="all">全部年份</option>
                    {realYears.map((y) => (
                      <option key={y} value={y}>
                        {y} 年真题
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="lg:col-span-5 flex items-center gap-2 justify-end">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索题干、考点、解析..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>
            </div>

            {/* 第 3 层：模式 + 题量 + 启动按钮 */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5">
                  {(
                    [
                      { k: 'practice', label: '⚡ 练习模式' },
                      { k: 'exam', label: '🔒 模考模式' },
                      { k: 'recite', label: '📖 背题模式' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.k}
                      type="button"
                      onClick={() => setLaunchMode(m.k)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        launchMode === m.k
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xs'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
                  {[10, 20, 33, 50, 0].map((lim) => (
                    <button
                      key={lim}
                      type="button"
                      onClick={() => setQuestionLimit(lim)}
                      className={`px-2.5 py-1.5 rounded-lg cursor-pointer tabular-nums ${
                        questionLimit === lim
                          ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-2xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {lim === 0 ? '全部' : `${lim}题`}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShuffleOrder((v) => !v)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    shuffleOrder
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>{shuffleOrder ? '随机抽题' : '顺序出题'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreviewList((v) => !v)}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {showPreviewList ? '收起题单预览' : `预览匹配题单 (${filteredPool.length})`}
                </button>

                <button
                  type="button"
                  disabled={filteredPool.length === 0}
                  onClick={() => handleLaunchFilteredPractice()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 disabled:opacity-40 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer active:scale-95 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {filteredPool.length > 0
                      ? `开始刷题 (${effectiveLaunchCount} 题)`
                      : '暂无匹配试题'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 匹配结果为空提示 */}
          {filteredPool.length === 0 ? (
            <div className="bento-card rounded-3xl p-8 text-center bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
              <HelpCircle className="w-8 h-8 mx-auto text-slate-400" />
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {sourceFilter === 'custom' && customCount === 0
                  ? '暂未导入个人政治题库'
                  : '当前组合筛选条件下没有匹配题目'}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all')
                  setSubjectFilter('all')
                  setTypeFilter('all')
                  setDifficultyFilter('all')
                  setStatusFilter('all')
                  setYearFilter('all')
                  setSearchQuery('')
                }}
                className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                重置全部筛选条件
              </button>
            </div>
          ) : (
            showPreviewList && (
              <div className="bento-card rounded-3xl p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    共命中 {filteredPool.length} 题（展示前 {Math.min(40, filteredPool.length)} 题，点击任意一题即可从此题开始精练）
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {filteredPool.slice(0, 40).map((q, idx) => {
                    const res = evaluatePoliticsAnswer(q, quizAnswers[q.id])
                    const badge = getPoliticsSourceBadge(q)
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleLaunchFilteredPractice(q.id)}
                        className="text-left p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 hover:border-rose-400 bg-slate-50/60 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-rose-600">#{idx + 1}</span>
                            <span className="px-1.5 py-0.2 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-semibold">
                              {badge.label}
                            </span>
                            <span className="text-slate-500">
                              {q.type === 'single' ? '单选' : '多选'}
                            </span>
                          </div>
                          {res.isAnswered && (
                            <span
                              className={`font-bold ${
                                res.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                              }`}
                            >
                              {res.isCorrect ? '✓ 已掌握' : '✕ 曾错'}
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-relaxed">
                          {cleanPoliticsStem(q.question)}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          )}
        </div>
      )}

      {/* ── 子模式 3：政治错题与刷题记录中心 ── */}
      {activeHubTab === 'mistakes' && (
        <PoliticsMistakesAndHistory
          allQuestions={allQuestions}
          quizAnswers={quizAnswers}
          questionMeta={questionMeta}
          sessions={sessions}
          onUpdateQuestionMeta={onUpdateQuestionMeta}
          onStartRetest={(qs, title, mode, kind) =>
            startSession({
              questions: qs,
              title,
              mode: mode || 'practice',
              kind: kind || 'mistakes_retest',
            })
          }
          onViewSessionReport={(session) => {
            setActiveResult(session)
            setResultFilter(session.wrongQuestionIds.length > 0 ? 'wrong' : 'all')
            setExpandedResultIds({})
            setViewMode('result')
            try {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            } catch {}
          }}
          onDeleteSession={onDeleteSession}
          onSaveErrorToVault={onSaveErrorToVault}
          onJumpToTimeline={onJumpToTimeline}
          onGoToPracticeWithSubject={(subj) => {
            setSubjectFilter(subj)
            setSourceFilter('all')
            onChangeHubTab('practice')
            setViewMode('hub')
          }}
          onResetAllHistory={onResetAllQuizHistory}
        />
      )}
    </div>
  )
}

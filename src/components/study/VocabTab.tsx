import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  Loader2,
  Volume2,
  Check,
  Award,
  Sparkles,
  Quote,
  X,
  Star,
  Settings,
  Eye,
  EyeOff,
  RotateCcw,
  Lightbulb,
  Zap,
  CheckCircle2,
  SlidersHorizontal,
  Repeat,
  PenTool,
  ArrowLeft,
  BookOpen,
  Calendar,
  Upload,
  Library,
  SkipForward,
  BarChart3,
  BookMarked,
  Flame,
  ArrowLeftRight,
} from 'lucide-react'
import {
  api,
  type VocabOverviewData,
  type VocabOverviewWord,
  type VocabUserSettings,
  type VocabDeckScope,
  type VocabNewOrder,
  type VocabStudyMode,
  type VocabWordbookSummary,
} from '../../services/api'
import { getWordExamCount } from '../../utils/vocabFrequency'
import WordbookAssignPopover from '../vocab/WordbookAssignPopover'

export interface VocabTabProps {
  onGoToLibrary?: () => void
  onGoToImport?: () => void
  onGoToWordbooks?: () => void
  pendingWordbookId?: string | null
  onClearPendingWordbook?: () => void
}

type SessionKind = 'review' | 'learn' | 'starred'

const DEFAULT_SETTINGS: VocabUserSettings = {
  dailyNewGoal: 20,
  dailyReviewLimit: 80,
  activeDeckScope: 'core_vocab',
  filterYear: null,
  sourceBook: '',
  newWordOrder: 'exam_freq',
  defaultMode: 'card',
  autoSpeak: true,
  accent: 'en-US',
  speechRate: 0.95,
  maskInExample: true,
  hideExampleCnDefault: true,
  soundFx: true,
}

const SCOPE_LABELS: Record<VocabDeckScope, string> = {
  core_vocab: '2026 考研核心增量词 (剔除初中高基础)',
  all: '2026 考研大纲全量词表',
  high: '核心高频必考词',
  real_years: '真题实考出现词汇',
  custom: '仅我导入的新考纲词库',
}

const ORDER_LABELS: Record<VocabNewOrder, string> = {
  exam_freq: '真题考频从高到低',
  recent_year: '最新真题年份优先',
  unit: '按词库单元顺序',
}

class SoundFxEngine {
  private ctx: AudioContext | null = null

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  playSuccess() {
    try {
      this.initCtx()
      if (!this.ctx) return
      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(587.33, now)
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1)
      gain.gain.setValueAtTime(0.1, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + 0.2)
    } catch {
      // ignore
    }
  }

  playWrong() {
    try {
      this.initCtx()
      if (!this.ctx) return
      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(240, now)
      osc.frequency.linearRampToValueAtTime(180, now + 0.18)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + 0.22)
    } catch {
      // ignore
    }
  }
}

const sfx = new SoundFxEngine()

function predictNextDays(word: VocabOverviewWord, sessionKind: SessionKind, result: 'known' | 'fuzzy' | 'unknown'): number {
  if (result === 'unknown') return 1
  const prevInterval = word.intervalDays || 0
  const ease = word.easeFactor || 2.5
  if (result === 'fuzzy') {
    return prevInterval > 2 ? Math.max(1, Math.floor(prevInterval * 0.5)) : 1
  }
  if (sessionKind === 'learn' && word.reviews === 0) return 1
  if (prevInterval <= 0) return 1
  if (prevInterval === 1) return 3
  return Math.min(60, Math.round(prevInterval * ease))
}

export default function VocabTab({
  onGoToLibrary,
  onGoToImport,
  onGoToWordbooks,
  pendingWordbookId,
  onClearPendingWordbook,
}: VocabTabProps) {
  const [overview, setOverview] = useState<VocabOverviewData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toastTip, setToastTip] = useState<string | null>(null)

  // 学习计划 / 换词书 / 浓缩统计 / 指定单词本弹窗
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [deckSwitchOpen, setDeckSwitchOpen] = useState(false)
  const [statsModalOpen, setStatsModalOpen] = useState(false)
  const [assignWordTarget, setAssignWordTarget] = useState<VocabOverviewWord | null>(null)
  const [activeWordbookName, setActiveWordbookName] = useState<string | null>(null)
  const [draftSettings, setDraftSettings] = useState<VocabUserSettings>(DEFAULT_SETTINGS)
  const [savingSettings, setSavingSettings] = useState(false)

  // 当前视图：null = 今日背词看板；非 null = 专注学习/复习界面
  const [activeSession, setActiveSession] = useState<SessionKind | null>(null)
  const [queue, setQueue] = useState<VocabOverviewWord[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [loopQueue, setLoopQueue] = useState<VocabOverviewWord[]>([])
  const [isLoopingRound, setIsLoopingRound] = useState(false)
  const [loopRoundCount, setLoopRoundCount] = useState(0)
  const [sessionDone, setSessionDone] = useState(false)

  // 单卡交互状态
  const [studyMode, setStudyMode] = useState<VocabStudyMode>('card')
  const [revealed, setRevealed] = useState(false)
  const [unmaskExample, setUnmaskExample] = useState(false)
  const [showExampleCn, setShowExampleCn] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // 随堂选义
  const [quizSelected, setQuizSelected] = useState<number | null>(null)
  const [quizChecked, setQuizChecked] = useState(false)

  // 拼写默写
  const [spellInput, setSpellInput] = useState('')
  const [spellChecked, setSpellChecked] = useState<'correct' | 'wrong' | null>(null)
  const [spellHintLevel, setSpellHintLevel] = useState(1)
  const spellInputRef = useRef<HTMLInputElement | null>(null)

  // 会话统计
  const [sessionReviewed, setSessionReviewed] = useState(0)
  const [sessionResults, setSessionResults] = useState<{ known: number; fuzzy: number; unknown: number }>({
    known: 0,
    fuzzy: 0,
    unknown: 0,
  })

  const settings = overview?.settings || DEFAULT_SETTINGS

  const showToast = useCallback((msg: string) => {
    setToastTip(msg)
    window.setTimeout(() => {
      setToastTip((prev) => (prev === msg ? null : prev))
    }, 2400)
  }, [])

  const loadOverview = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getVocabOverview()
      setOverview(data)
      setDraftSettings(data.settings)
      setStudyMode(data.settings.defaultMode || 'card')
    } catch (err: any) {
      setError(err?.message || '加载词汇数据失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadOverview()
  }, [loadOverview])

  const speakText = useCallback(
    (text: string, isSentence = false) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = settings.accent || 'en-US'
      utter.rate = isSentence ? Math.max(0.75, (settings.speechRate || 0.95) * 0.94) : settings.speechRate || 0.95
      window.speechSynthesis.speak(utter)
    },
    [settings.accent, settings.speechRate]
  )

  const resetCardStepState = useCallback(
    (hideCn: boolean) => {
      setRevealed(false)
      setUnmaskExample(false)
      setShowExampleCn(!hideCn)
      setQuizSelected(null)
      setQuizChecked(false)
      setSpellInput('')
      setSpellChecked(null)
      setSpellHintLevel(1)
    },
    []
  )

  const startWordbookSession = useCallback(
    async (bookId: string) => {
      try {
        const res = await api.getVocabWordbooks()
        const book = res.wordbooks?.find((b) => b.id === bookId)
        if (!book || !book.items || book.items.length === 0) {
          showToast('该单词本目前还没有收藏单词')
          return
        }
        setActiveWordbookName(book.name)
        setActiveSession('starred')
        setQueue([...book.items])
        setCurrentIdx(0)
        setLoopQueue([])
        setIsLoopingRound(false)
        setLoopRoundCount(0)
        setSessionDone(false)
        setSessionReviewed(0)
        setSessionResults({ known: 0, fuzzy: 0, unknown: 0 })
        setStudyMode(settings.defaultMode || 'card')
        resetCardStepState(settings.hideExampleCnDefault)
      } catch (err: any) {
        showToast(err?.message || '加载单词本队列失败')
      }
    },
    [settings.defaultMode, settings.hideExampleCnDefault, resetCardStepState, showToast]
  )

  useEffect(() => {
    if (pendingWordbookId && overview) {
      startWordbookSession(pendingWordbookId)
      onClearPendingWordbook?.()
    }
  }, [pendingWordbookId, overview, startWordbookSession, onClearPendingWordbook])

  const startSession = (kind: SessionKind) => {
    if (!overview) return
    const list =
      kind === 'review'
        ? overview.reviewQueue
        : kind === 'learn'
        ? overview.learnQueue
        : overview.starredQueue

    if (!list || list.length === 0) {
      showToast(
        kind === 'review'
          ? '当前没有到期需要复习的旧词'
          : kind === 'starred'
          ? '星标生词本为空'
          : '当前筛选范围下暂无待学新词，可调整词书或切换词书'
      )
      return
    }

    setActiveWordbookName(kind === 'starred' ? '全部已收藏单词本' : null)
    setActiveSession(kind)
    setQueue([...list])
    setCurrentIdx(0)
    setLoopQueue([])
    setIsLoopingRound(false)
    setLoopRoundCount(0)
    setSessionDone(false)
    setSessionReviewed(0)
    setSessionResults({ known: 0, fuzzy: 0, unknown: 0 })
    setStudyMode(settings.defaultMode || 'card')
    resetCardStepState(settings.hideExampleCnDefault)
  }

  const exitSessionToDashboard = () => {
    setActiveSession(null)
    setActiveWordbookName(null)
    setQueue([])
    loadOverview()
  }

  const currentWord = queue[currentIdx]

  useEffect(() => {
    if (activeSession && currentWord && settings.autoSpeak && !sessionDone) {
      const t = window.setTimeout(() => speakText(currentWord.word), 120)
      return () => window.clearTimeout(t)
    }
  }, [activeSession, currentWord, settings.autoSpeak, sessionDone, speakText])

  useEffect(() => {
    if (activeSession && studyMode === 'spell' && !spellChecked) {
      window.setTimeout(() => spellInputRef.current?.focus(), 80)
    }
  }, [activeSession, studyMode, currentIdx, spellChecked])

  // 为语境选义生成 4 选 1 干扰项（从当前队列与已有队列池抽取）
  const quizOptions = useMemo(() => {
    if (!currentWord || !overview) return []
    const allPool = [
      ...overview.learnQueue,
      ...overview.reviewQueue,
      ...overview.starredQueue,
    ].filter((w) => w.word.toLowerCase() !== currentWord.word.toLowerCase())

    const dedup = Array.from(new Map(allPool.map((w) => [w.word.toLowerCase(), w])).values())
    const distractors = dedup.toSorted(() => 0.5 - Math.random()).slice(0, 3)

    const fallbackDefs = [
      'v. 抑制；约束 n. 限制',
      'adj. 含糊不清的；有歧义的',
      'v. 促进；加快进程',
    ]
    while (distractors.length < 3) {
      distractors.push({
        word: `opt-${distractors.length}`,
        phonetic: '',
        definition: fallbackDefs[distractors.length] || 'n. 概念；假设',
        example: '',
        exampleCn: '',
        frequency: '中频',
        unit: 1,
        reviews: 0,
      })
    }

    const items = [
      { word: currentWord.word, definition: currentWord.definition, isCorrect: true },
      ...distractors.map((d) => ({
        word: d.word,
        definition: d.definition,
        isCorrect: false,
      })),
    ]
    return items.sort(() => 0.5 - Math.random())
  }, [currentWord, overview])

  const advanceToNext = useCallback(() => {
    if (currentIdx < queue.length - 1) {
      setCurrentIdx((i) => i + 1)
      resetCardStepState(settings.hideExampleCnDefault)
    } else if (loopQueue.length > 0) {
      setIsLoopingRound(true)
      setLoopRoundCount((c) => c + 1)
      setQueue([...loopQueue])
      setLoopQueue([])
      setCurrentIdx(0)
      resetCardStepState(settings.hideExampleCnDefault)
    } else {
      setSessionDone(true)
    }
  }, [currentIdx, queue.length, loopQueue, resetCardStepState, settings.hideExampleCnDefault])

  const handleSubmitWord = useCallback(
    async (result: 'known' | 'fuzzy' | 'unknown' | 'mastered') => {
      if (!currentWord || !activeSession || submitting) return
      setSubmitting(true)

      if (settings.soundFx) {
        if (result === 'known' || result === 'mastered') sfx.playSuccess()
        else sfx.playWrong()
      }

      try {
        await api.submitVocabSession({
          word: currentWord.word,
          sessionType: activeSession === 'learn' ? 'learn' : 'review',
          result,
        })
      } catch {
        // ignore offline fallback
      }

      setSessionReviewed((c) => c + 1)
      const statBucket = result === 'mastered' ? 'known' : result
      setSessionResults((prev) => ({
        ...prev,
        [statBucket]: prev[statBucket] + 1,
      }))

      if (result === 'fuzzy' || result === 'unknown') {
        setLoopQueue((prev) => {
          if (prev.some((w) => w.word.toLowerCase() === currentWord.word.toLowerCase())) return prev
          return [...prev, currentWord]
        })
      }

      setSubmitting(false)
      advanceToNext()
    },
    [currentWord, activeSession, submitting, settings.soundFx, advanceToNext]
  )

  const handleToggleStar = useCallback(
    async (wordObj: VocabOverviewWord) => {
      const nextStar = !wordObj.isStarred
      setQueue((prev) =>
        prev.map((item) =>
          item.word.toLowerCase() === wordObj.word.toLowerCase()
            ? { ...item, isStarred: nextStar }
            : item
        )
      )
      try {
        await api.toggleVocabStar(wordObj.word, nextStar)
        showToast(nextStar ? `已星标收藏「${wordObj.word}」` : `已取消星标「${wordObj.word}」`)
      } catch {
        showToast('星标状态同步失败')
      }
    },
    [showToast]
  )

  const handleSelectQuizOption = (idx: number) => {
    if (quizChecked || !currentWord) return
    setQuizSelected(idx)
    setQuizChecked(true)
    const chosen = quizOptions[idx]
    if (chosen?.isCorrect) {
      if (settings.soundFx) sfx.playSuccess()
      window.setTimeout(() => handleSubmitWord('known'), 550)
    } else {
      if (settings.soundFx) sfx.playWrong()
      setRevealed(true)
    }
  }

  const handleCheckSpelling = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentWord) return
    if (spellChecked) {
      handleSubmitWord(spellChecked === 'correct' ? 'known' : 'unknown')
      return
    }
    const clean = spellInput.trim().toLowerCase()
    if (!clean) return
    if (clean === currentWord.word.trim().toLowerCase()) {
      setSpellChecked('correct')
      if (settings.soundFx) sfx.playSuccess()
      speakText(currentWord.word)
      window.setTimeout(() => handleSubmitWord('known'), 650)
    } else {
      setSpellChecked('wrong')
      if (settings.soundFx) sfx.playWrong()
      speakText(currentWord.word)
    }
  }

  const handleSaveSettings = async () => {
    setSavingSettings(true)
    try {
      const res = await api.saveVocabSettings(draftSettings)
      setSettingsOpen(false)
      showToast('学习计划与设置已永久保存')
      const fresh = await api.getVocabOverview()
      setOverview(fresh)
      setDraftSettings(res.settings || fresh.settings)
      setStudyMode(fresh.settings.defaultMode || 'card')
    } catch (err: any) {
      showToast(err?.message || '保存设置失败')
    } finally {
      setSavingSettings(false)
    }
  }

  // 键盘快捷键（仅专注背词视图）
  useEffect(() => {
    if (!activeSession || sessionDone || settingsOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.code === 'Space') {
        e.preventDefault()
        if (studyMode === 'card') setRevealed((r) => !r)
        else if (currentWord) speakText(currentWord.word)
      } else if (e.code === 'KeyP') {
        e.preventDefault()
        if (currentWord?.example) speakText(currentWord.example, true)
      } else if (e.code === 'KeyS') {
        e.preventDefault()
        if (currentWord) handleToggleStar(currentWord)
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        if (studyMode === 'card' && revealed && !submitting) {
          if (e.key === '1') handleSubmitWord('known')
          if (e.key === '2') handleSubmitWord('fuzzy')
          if (e.key === '3') handleSubmitWord('unknown')
          if (e.key === '4') handleSubmitWord('mastered')
        } else if (studyMode === 'quiz' && !quizChecked) {
          const idx = parseInt(e.key, 10) - 1
          if (idx >= 0 && idx < quizOptions.length) handleSelectQuizOption(idx)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    activeSession,
    sessionDone,
    settingsOpen,
    studyMode,
    revealed,
    submitting,
    currentWord,
    quizChecked,
    quizOptions,
    speakText,
    handleToggleStar,
    handleSubmitWord,
  ])

  const renderMaskedExample = (exampleText: string, targetWord: string, forceMask = false) => {
    if (!exampleText) return null
    const escaped = targetWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`\\b(${escaped}(?:s|es|ed|ing|ly)?)\\b`, 'gi')
    const parts: Array<{ text: string; isMatch: boolean }> = []
    let lastIndex = 0
    let match: RegExpExecArray | null
    while ((match = regex.exec(exampleText)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ text: exampleText.substring(lastIndex, match.index), isMatch: false })
      }
      parts.push({ text: match[0], isMatch: true })
      lastIndex = regex.lastIndex
    }
    if (lastIndex < exampleText.length) {
      parts.push({ text: exampleText.substring(lastIndex), isMatch: false })
    }
    const shouldMask = forceMask || (settings.maskInExample && !unmaskExample && !revealed)

    return (
      <span className="leading-relaxed">
        {parts.map((p, idx) => {
          if (!p.isMatch) return <span key={idx}>{p.text}</span>
          if (shouldMask) {
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!forceMask) setUnmaskExample(true)
                }}
                className="inline-flex items-center mx-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 font-mono font-semibold text-xs cursor-pointer"
              >
                [ ______ ]
              </button>
            )
          }
          return (
            <span
              key={idx}
              className="mx-0.5 px-1.5 py-0.5 rounded bg-amber-200/80 dark:bg-amber-500/30 text-amber-950 dark:text-amber-100 font-semibold"
            >
              {p.text}
            </span>
          )
        })}
      </span>
    )
  }

  // ── 加载 / 异常态 ──────────────────────────────────────────────────────────
  if (loading && !overview) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500 text-xs">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
        <span>正在同步您的专属背词计划与 SM-2 进度...</span>
      </div>
    )
  }

  if (error && !overview) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-xs">
        <span className="text-rose-600 font-semibold">{error}</span>
        <button
          type="button"
          onClick={loadOverview}
          className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold cursor-pointer"
        >
          重试加载
        </button>
      </div>
    )
  }

  if (!overview) return null

  const handleSwitchDeck = async (
    nextScope: VocabDeckScope,
    options?: { filterYear?: number | null; sourceBook?: string }
  ) => {
    setSavingSettings(true)
    try {
      const payload: Partial<VocabUserSettings> = {
        ...settings,
        activeDeckScope: nextScope,
        filterYear: options?.filterYear !== undefined ? options.filterYear : null,
        sourceBook: options?.sourceBook !== undefined ? options.sourceBook : '',
      }
      await api.saveVocabSettings(payload)
      setDeckSwitchOpen(false)
      showToast(`已切换词书：${SCOPE_LABELS[nextScope]}`)
      await loadOverview()
    } catch (err: any) {
      showToast(err?.message || '切换词书失败')
    } finally {
      setSavingSettings(false)
    }
  }

  const handleAssignedWordbooks = (
    word: string,
    nextBookIds: string[],
    updatedBooks?: VocabWordbookSummary[]
  ) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.word.toLowerCase() === word.toLowerCase()
          ? { ...item, isStarred: nextBookIds.length > 0, bookIds: nextBookIds }
          : item
      )
    )
    setOverview((prev) => {
      if (!prev) return prev
      const nextMap = { ...(prev.wordBookMap || {}), [word.toLowerCase()]: nextBookIds }
      return {
        ...prev,
        wordbooks: updatedBooks || prev.wordbooks,
        wordBookMap: nextMap,
      }
    })
    showToast(
      nextBookIds.length > 0
        ? `已将「${word}」收录进 ${nextBookIds.length} 个单词本`
        : `已将「${word}」移出所有单词本`
    )
  }

  const { stats, availableYears, availableSources } = overview
  const newGoalRemain = Math.max(0, settings.dailyNewGoal - stats.todayLearned)
  const masteredPct =
    stats.totalPool > 0 ? Math.round((stats.mastered / stats.totalPool) * 100) : 0
  const learnedPct =
    stats.totalPool > 0 ? Math.round((stats.learnedTotal / stats.totalPool) * 100) : 0

  // ── 换词书快捷弹窗 ───────────────────────────────────────────────────────
  const deckSwitchModal =
    deckSwitchOpen &&
    typeof document !== 'undefined' &&
    createPortal(
      <div
        className="fixed inset-0 z-[75] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDeckSwitchOpen(false)
        }}
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full max-h-[88dvh] flex flex-col overflow-hidden font-sans">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-slate-100">
                  切换背单词词书与真题范围
                </h3>
                <p className="text-[11px] text-slate-400">切换后立即更新今日待学新词队列，已学进度不受影响</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDeckSwitchOpen(false)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 overflow-y-auto space-y-4 text-xs">
            <div className="space-y-2">
              <div className="font-bold text-slate-500 dark:text-slate-400">内置 2026 考纲与真题分册</div>
              {(
                [
                  {
                    scope: 'core_vocab' as const,
                    title: '2026 考研核心增量词（推荐）',
                    desc: `剔除初高中基础 3000 词，直攻核心考点词（共 ${stats.coreSyllabusCount ?? 2696} 词）`,
                    badge: '最推荐',
                  },
                  {
                    scope: 'all' as const,
                    title: '2026 考研大纲全量词汇',
                    desc: `完整覆盖 2026 考纲全部词汇与个人导入词汇（共 ${stats.totalPool} 词）`,
                    badge: '全量',
                  },
                  {
                    scope: 'high' as const,
                    title: '核心高频必考词分册',
                    desc: `真题高频出现词汇，冲刺快速提分（共 ${stats.highFreqTotal ?? '--'} 词）`,
                    badge: '高频',
                  },
                  {
                    scope: 'real_years' as const,
                    title: '近 20 年真题实考词库',
                    desc: '仅抽取在历年考研英语(一)/(二)真题原文实际考过的单词',
                    badge: '真题',
                  },
                  {
                    scope: 'custom' as const,
                    title: '仅我导入的新考纲词库',
                    desc: `专注学习自行上传/粘贴的补充考纲词汇（当前 ${stats.customCount} 词）`,
                    badge: '自建',
                  },
                ]
              ).map((item) => {
                const active = settings.activeDeckScope === item.scope && !settings.filterYear && !settings.sourceBook
                return (
                  <button
                    key={item.scope}
                    type="button"
                    disabled={savingSettings}
                    onClick={() => handleSwitchDeck(item.scope)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-indigo-600 dark:text-indigo-300">
                          {item.badge}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</div>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                  </button>
                )
              })}
            </div>

            {overview.wordbooks && overview.wordbooks.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500 dark:text-slate-400">专项复习我的单词本</span>
                  {onGoToWordbooks && (
                    <button
                      type="button"
                      onClick={() => {
                        setDeckSwitchOpen(false)
                        onGoToWordbooks()
                      }}
                      className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      管理单词本 →
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {overview.wordbooks.map((wb) => (
                    <button
                      key={wb.id}
                      type="button"
                      disabled={wb.wordCount === 0}
                      onClick={() => {
                        setDeckSwitchOpen(false)
                        startWordbookSession(wb.id)
                      }}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:border-amber-400 text-left disabled:opacity-45 cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span className="font-bold text-slate-800 dark:text-slate-100 truncate">{wb.name}</span>
                      <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 shrink-0">
                        {wb.wordCount} 词
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>,
      document.body
    )

  // ── 浓缩学习进度与掌握度统计弹窗 ────────────────────────────────────────────
  const statsModal =
    statsModalOpen &&
    typeof document !== 'undefined' &&
    createPortal(
      <div
        className="fixed inset-0 z-[75] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) setStatsModalOpen(false)
        }}
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full max-h-[88dvh] flex flex-col overflow-hidden font-sans">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-slate-100">
                  词汇学习进度与掌握度概览
                </h3>
                <p className="text-[11px] text-slate-400">基于 SM-2 记忆曲线实时统计 · 浓缩呈现</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStatsModalOpen(false)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 overflow-y-auto space-y-5 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800 text-center">
                <div className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-300">
                  {stats.todayLearned}
                </div>
                <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400">今日已学</div>
              </div>
              <div className="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800 text-center">
                <div className="text-lg font-black font-mono text-indigo-700 dark:text-indigo-300">
                  {stats.todayReviewed}
                </div>
                <div className="text-[11px] text-indigo-700/80 dark:text-indigo-400">今日复习</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center">
                <div className="text-lg font-black font-mono text-slate-800 dark:text-slate-100">
                  {stats.learnedTotal}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">累计已学</div>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800 text-center">
                <div className="text-lg font-black font-mono text-amber-700 dark:text-amber-300 flex items-center justify-center gap-1">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>{stats.streakDays ?? 0}</span>
                </div>
                <div className="text-[11px] text-amber-700/80 dark:text-amber-400">连续背词(天)</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center gap-5">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="10" className="text-slate-200 dark:text-slate-700" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - masteredPct / 100)}
                    strokeLinecap="round"
                    className="text-emerald-500 transition-all duration-500"
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-base font-black font-mono text-slate-900 dark:text-white">{masteredPct}%</div>
                  <div className="text-[10px] text-slate-400">掌握度</div>
                </div>
              </div>

              <div className="flex-1 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">已完全掌握（连续记忆≥5次）</span>
                  <span className="font-mono font-bold text-emerald-600">{stats.mastered} 词</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">抗遗忘巩固中</span>
                  <span className="font-mono font-bold text-indigo-600">{stats.learning} 词</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">待开启新词（全库 {stats.totalPool} 词）</span>
                  <span className="font-mono font-bold text-slate-600 dark:text-slate-300">{stats.unlearnedCount} 词</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200/70 dark:border-slate-700">
                  <span className="text-slate-500">总覆盖率</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{learnedPct}%</span>
                </div>
              </div>
            </div>

            {stats.freqSummary && stats.freqSummary.length > 0 && (
              <div className="space-y-2.5">
                <div className="font-bold text-slate-700 dark:text-slate-200">考频分层掌握度</div>
                {stats.freqSummary.map((item) => {
                  const mPct = item.total > 0 ? (item.mastered / item.total) * 100 : 0
                  const lPct = item.total > 0 ? (item.learning / item.total) * 100 : 0
                  return (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{item.label}考词 ({item.total})</span>
                        <span className="font-mono text-slate-500">掌握 {item.mastered} · 在学 {item.learning}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden flex">
                        <div className="bg-emerald-500 h-full" style={{ width: `${mPct}%` }} />
                        <div className="bg-indigo-500 h-full" style={{ width: `${lPct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>,
      document.body
    )

  const assignWordPopoverNode = (
    <WordbookAssignPopover
      word={assignWordTarget?.word || null}
      initialBookIds={
        assignWordTarget
          ? assignWordTarget.bookIds ||
            overview.wordBookMap?.[assignWordTarget.word.toLowerCase()] ||
            []
          : []
      }
      wordbooks={overview.wordbooks || []}
      onClose={() => setAssignWordTarget(null)}
      onAssigned={handleAssignedWordbooks}
    />
  )

  // ── 永久学习计划设置弹窗 ───────────────────────────────────────────────────
  const settingsModal =
    settingsOpen &&
    typeof document !== 'undefined' &&
    createPortal(
      <div
        className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSettingsOpen(false)
        }}
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden font-sans">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-slate-100">
                  背单词长期学习计划与偏好设置
                </h3>
                <p className="text-[11px] text-slate-400">保存至个人专属沙箱，每次进入自动生效</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 overflow-y-auto space-y-4 text-xs">
            {/* 每日配额 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  每日新学单词目标
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[10, 20, 30, 50].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setDraftSettings((p) => ({ ...p, dailyNewGoal: num }))}
                      className={`py-2 rounded-xl font-mono font-bold border transition-all cursor-pointer ${
                        draftSettings.dailyNewGoal === num
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  每日复习上限
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[30, 50, 80, 120].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setDraftSettings((p) => ({ ...p, dailyReviewLimit: num }))}
                      className={`py-2 rounded-xl font-mono font-bold border transition-all cursor-pointer ${
                        draftSettings.dailyReviewLimit === num
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 新词词书范围 */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-200">
                新词词书与范围
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['core_vocab', 'all', 'high', 'real_years', 'custom'] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setDraftSettings((p) => ({ ...p, activeDeckScope: sc }))}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                      draftSettings.activeDeckScope === sc
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-800 dark:text-indigo-200'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {SCOPE_LABELS[sc]}
                  </button>
                ))}
              </div>
            </div>

            {/* 按真题年份 / 词书来源锁定 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  按真题出现年份限定新词
                </label>
                <select
                  value={draftSettings.filterYear ?? ''}
                  onChange={(e) =>
                    setDraftSettings((p) => ({
                      ...p,
                      filterYear: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none"
                >
                  <option value="">不限年份（全部）</option>
                  {availableYears.map((y) => (
                    <option key={y} value={y}>
                      仅背 {y} 年真题出现过的词
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  按词书来源筛选
                </label>
                <select
                  value={draftSettings.sourceBook || ''}
                  onChange={(e) =>
                    setDraftSettings((p) => ({ ...p, sourceBook: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none"
                >
                  <option value="">全部词书来源</option>
                  {availableSources.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 出词顺序 & 默认背词方式 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">新词出词顺序</label>
                <select
                  value={draftSettings.newWordOrder}
                  onChange={(e) =>
                    setDraftSettings((p) => ({
                      ...p,
                      newWordOrder: e.target.value as VocabNewOrder,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none"
                >
                  {(['exam_freq', 'recent_year', 'unit'] as const).map((ord) => (
                    <option key={ord} value={ord}>
                      {ORDER_LABELS[ord]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-200">默认记忆模式</label>
                <select
                  value={draftSettings.defaultMode}
                  onChange={(e) =>
                    setDraftSettings((p) => ({
                      ...p,
                      defaultMode: e.target.value as VocabStudyMode,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none"
                >
                  <option value="card">卡片记忆（看词想义）</option>
                  <option value="quiz">语境选义（四选一）</option>
                  <option value="spell">拼写默写（看义拼词）</option>
                </select>
              </div>
            </div>

            {/* 视听习惯 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <span>切词自动发音</span>
                <input
                  type="checkbox"
                  checked={draftSettings.autoSpeak}
                  onChange={(e) =>
                    setDraftSettings((p) => ({ ...p, autoSpeak: e.target.checked }))
                  }
                  className="accent-indigo-600 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <span>例句先遮目标词</span>
                <input
                  type="checkbox"
                  checked={draftSettings.maskInExample}
                  onChange={(e) =>
                    setDraftSettings((p) => ({ ...p, maskInExample: e.target.checked }))
                  }
                  className="accent-indigo-600 cursor-pointer"
                />
              </label>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
                <span>口音与语速</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((p) => ({
                        ...p,
                        accent: p.accent === 'en-US' ? 'en-GB' : 'en-US',
                      }))
                    }
                    className="px-2 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-bold cursor-pointer"
                  >
                    {draftSettings.accent === 'en-US' ? '美音' : '英音'}
                  </button>
                  <select
                    value={draftSettings.speechRate}
                    onChange={(e) =>
                      setDraftSettings((p) => ({ ...p, speechRate: Number(e.target.value) }))
                    }
                    className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-mono"
                  >
                    <option value={0.8}>0.8x</option>
                    <option value={0.95}>1.0x</option>
                    <option value={1.15}>1.2x</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <span>答对/答错提示音</span>
                <input
                  type="checkbox"
                  checked={draftSettings.soundFx}
                  onChange={(e) =>
                    setDraftSettings((p) => ({ ...p, soundFx: e.target.checked }))
                  }
                  className="accent-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
            >
              取消
            </button>
            <button
              type="button"
              disabled={savingSettings}
              onClick={handleSaveSettings}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60"
            >
              {savingSettings ? '保存中...' : '保存并应用计划'}
            </button>
          </div>
        </div>
      </div>,
      document.body
    )

  // ══════════════════════════════════════════════════════════════════════════
  // 视图 A：今日背词总览看板（学习与复习完全分离、清晰直观）
  // ══════════════════════════════════════════════════════════════════════════
  if (!activeSession) {
    return (
      <div className="space-y-5 animate-fade-in font-sans">
        {settingsModal}
        {deckSwitchModal}
        {statsModal}
        {assignWordPopoverNode}

        {toastTip && (
          <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{toastTip}</span>
          </div>
        )}

        {/* 顶栏：当前词书 + 换词书 / 掌握统计 / 学习计划设置 */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-black text-slate-900 dark:text-slate-100">
                今日背词工作台
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                {SCOPE_LABELS[settings.activeDeckScope] || '2026 考纲词库'}
              </span>
              {settings.filterYear && (
                <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-800 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  {settings.filterYear} 年真题词
                </span>
              )}
              {settings.sourceBook && (
                <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 border border-teal-200/70 dark:border-teal-800 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                  {settings.sourceBook}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              新学 {settings.dailyNewGoal} 词/天 · 复习上限 {settings.dailyReviewLimit} 词/天 · 当前词书剩余待学 {stats.scopedRemainingCount ?? stats.unlearnedCount} 词
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDeckSwitchOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>换词书</span>
            </button>

            <button
              type="button"
              onClick={() => setStatsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>掌握统计 ({masteredPct}%)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDraftSettings(settings)
                setSettingsOpen(true)
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>计划设置</span>
            </button>
          </div>
        </div>

        {/* 核心双卡：严格区分「复习旧词」与「学习新词」 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 📘 复习旧词卡片 */}
          <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900 p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                  <Repeat className="w-3.5 h-3.5" />
                  <span>复习到期旧词</span>
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  今日已复习 {stats.todayReviewed} 词
                </span>
              </div>

              <div className="pt-2 flex items-baseline gap-2">
                <span className="text-4xl font-black font-mono text-slate-900 dark:text-slate-100">
                  {stats.dueReviewCount}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  个已学词汇今日到期（SM-2 抗遗忘队列）
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                只会出现您之前学过且按记忆曲线今天到期的单词，绝不混入未学新词。
              </p>
            </div>

            {stats.dueReviewCount > 0 ? (
              <button
                type="button"
                onClick={() => startSession('review')}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shadow-md shadow-indigo-600/20 transition-all cursor-pointer active:scale-98"
              >
                开始复习旧词（本轮 {overview.reviewQueue.length} 词）
              </button>
            ) : (
              <div className="w-full py-3 px-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>今日到期旧词已全部复习完毕</span>
              </div>
            )}
          </div>

          {/* 📗 学习新词卡片 */}
          <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50/50 via-white to-white dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>学习全新词汇</span>
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  今日已学 {stats.todayLearned} / {settings.dailyNewGoal} 词
                </span>
              </div>

              <div className="pt-2 flex items-baseline gap-2">
                <span className="text-4xl font-black font-mono text-slate-900 dark:text-slate-100">
                  {newGoalRemain > 0 ? newGoalRemain : overview.learnQueue.length}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {newGoalRemain > 0
                    ? `个今日待学新词（待学池剩余 ${stats.unlearnedCount} 词）`
                    : `今日新词目标已达成，可继续加学`}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                严格按您设定的词书范围与真题考频/年份抽取未学新词，学完后次日进入复习队列。
              </p>
            </div>

            <button
              type="button"
              onClick={() => startSession('learn')}
              disabled={overview.learnQueue.length === 0}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-45 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition-all cursor-pointer active:scale-98"
            >
              {overview.learnQueue.length === 0
                ? '当前筛选条件下暂无未学新词'
                : newGoalRemain > 0
                ? `开始学习新词（本轮 ${overview.learnQueue.length} 词）`
                : `再加学一组新词（${overview.learnQueue.length} 词）`}
            </button>
          </div>
        </div>

        {/* 底部浓缩进度与单词本入口 */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                2026大纲 {stats.totalPool} 词
              </span>
              <span className="text-slate-600 dark:text-slate-300 font-semibold">
                累计已学 {stats.learnedTotal}
              </span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                已掌握 {stats.mastered} ({masteredPct}%)
              </span>
              <span className="text-indigo-700 dark:text-indigo-400 font-semibold">
                复习中 {stats.learning}
              </span>
              {(stats.streakDays ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                  <Flame className="w-3 h-3 text-amber-500" />
                  <span>连学 {stats.streakDays} 天</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onGoToWordbooks ? (
                <button
                  type="button"
                  onClick={onGoToWordbooks}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800 text-amber-800 dark:text-amber-200 font-bold cursor-pointer hover:bg-amber-100"
                >
                  <BookMarked className="w-3 h-3 text-amber-600" />
                  <span>我的单词本 ({overview.wordbooks?.length || 1}本 · {stats.starredCount}词)</span>
                </button>
              ) : (
                stats.starredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => startSession('starred')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800 text-amber-800 dark:text-amber-200 font-bold cursor-pointer hover:bg-amber-100"
                  >
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    <span>单词本巩固 ({stats.starredCount})</span>
                  </button>
                )
              )}
              {onGoToLibrary && (
                <button
                  type="button"
                  onClick={onGoToLibrary}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer hover:bg-slate-100"
                >
                  <Library className="w-3 h-3 text-indigo-500" />
                  <span>真题词库</span>
                </button>
              )}
              {onGoToImport && (
                <button
                  type="button"
                  onClick={onGoToImport}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer hover:bg-slate-100"
                >
                  <Upload className="w-3 h-3 text-teal-600" />
                  <span>导入词库</span>
                </button>
              )}
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden flex">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${stats.totalPool > 0 ? (stats.mastered / stats.totalPool) * 100 : 0}%` }}
            />
            <div
              className="h-full bg-indigo-500 transition-all duration-500"
              style={{ width: `${stats.totalPool > 0 ? (stats.learning / stats.totalPool) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 视图 B：完成结算卡片
  // ══════════════════════════════════════════════════════════════════════════
  if (sessionDone || queue.length === 0) {
    const totalChecked = sessionResults.known + sessionResults.fuzzy + sessionResults.unknown
    const accuracy = totalChecked > 0 ? Math.round((sessionResults.known / totalChecked) * 100) : 100

    return (
      <div className="max-w-xl mx-auto py-6 space-y-5 animate-fade-in-up">
        {settingsModal}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 mx-auto flex items-center justify-center text-emerald-600">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
              {activeSession === 'learn' ? '新词学习完成' : activeSession === 'review' ? '到期复习清零' : '星标巩固完成'}
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mt-2">
              本轮共完成 {sessionReviewed} 次词义核验
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              已按 SM-2 记忆曲线安排下次复习日期{loopRoundCount > 0 ? `（含 ${loopRoundCount} 轮生词回流巩固）` : ''}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700">
              <div className="text-[11px] text-slate-500">清晰记住</div>
              <div className="text-2xl font-black font-mono text-emerald-600 mt-0.5">{sessionResults.known}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700">
              <div className="text-[11px] text-slate-500">回流强化</div>
              <div className="text-2xl font-black font-mono text-amber-600 mt-0.5">
                {sessionResults.fuzzy + sessionResults.unknown}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700">
              <div className="text-[11px] text-slate-500">精准率</div>
              <div className="text-2xl font-black font-mono text-indigo-600 mt-0.5">{accuracy}%</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={exitSessionToDashboard}
              className="flex-1 py-3 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
            >
              返回今日背词看板
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 视图 C：纯净专注背词卡片界面
  // ══════════════════════════════════════════════════════════════════════════
  const progressPct = ((currentIdx + 1) / queue.length) * 100
  const examYearsList = currentWord?.examYears && currentWord.examYears.length > 0 ? currentWord.examYears : []
  const examCountVal = currentWord?.examCount || (examYearsList.length > 0 ? examYearsList.length : getWordExamCount(currentWord as any))

  const spellSkeleton = currentWord
    ? currentWord.word
        .split('')
        .map((ch, idx, arr) => (idx < spellHintLevel || idx === arr.length - 1 ? ch : '_'))
        .join(' ')
    : ''

  return (
    <div className="max-w-2xl mx-auto space-y-4 animate-fade-in-up pb-4 relative">
      {settingsModal}
      {deckSwitchModal}
      {statsModal}
      {assignWordPopoverNode}

      {toastTip && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{toastTip}</span>
        </div>
      )}

      {/* 顶栏：极简导航 + 明确的当前任务类型 */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exitSessionToDashboard}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回看板</span>
          </button>

          <span
            className={`px-2.5 py-1 rounded-xl font-bold text-[11px] ${
              activeSession === 'learn'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800'
                : activeSession === 'review'
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800'
                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800'
            }`}
          >
            {activeSession === 'learn'
              ? '📗 学新词'
              : activeSession === 'review'
              ? '📘 复习旧词'
              : activeWordbookName
              ? `📒 ${activeWordbookName}`
              : '⭐ 星标巩固'}
            {isLoopingRound ? ` · 回流圈 #${loopRoundCount}` : ''}
          </span>

          <span className="font-mono font-bold text-slate-500 dark:text-slate-400">
            {currentIdx + 1} / {queue.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
            {(
              [
                { id: 'card', label: '卡片' },
                { id: 'quiz', label: '选义' },
                { id: 'spell', label: '默写' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setStudyMode(m.id)}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  studyMode === m.id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftSettings(settings)
              setSettingsOpen(true)
            }}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            title="学习计划设置"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 进度条 */}
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isLoopingRound
              ? 'bg-rose-500'
              : activeSession === 'learn'
              ? 'bg-emerald-500'
              : 'bg-indigo-600'
          }`}
          style={{ width: `${Math.min(progressPct, 100)}%` }}
        />
      </div>

      {/* 主单词卡片 */}
      {currentWord && (
        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-xs space-y-5">
          {/* 元信息：真题年份徽章 + 考频 + 来源 + 星标 */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {examYearsList.length > 0 ? (
                <>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold text-[11px]">
                    <Calendar className="w-3 h-3" />
                    <span>
                      真题：{examYearsList.slice(0, 5).join(' / ')}
                      {examYearsList.length > 5 ? ` 等${examYearsList.length}年` : ''}
                    </span>
                  </span>
                </>
              ) : (
                <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold text-[11px]">
                  真题出现 {examCountVal} 次
                </span>
              )}

              {currentWord.sourceBook && (
                <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800 text-[11px] font-semibold">
                  {currentWord.sourceBook}
                </span>
              )}

              {activeSession === 'review' && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono text-[11px]">
                  已复习 {currentWord.reviews} 次
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleToggleStar(currentWord)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-all ${
                  currentWord.isStarred
                    ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
                title="快速星标默认词本 [S]"
              >
                <Star className={`w-3.5 h-3.5 ${currentWord.isStarred ? 'fill-amber-400 text-amber-500' : ''}`} />
                <span>{currentWord.isStarred ? '已星标' : '星标'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAssignWordTarget(currentWord)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold cursor-pointer hover:bg-indigo-100"
                title="将此词收藏到指定单词本"
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>
                  {currentWord.bookIds && currentWord.bookIds.length > 0
                    ? `已入 ${currentWord.bookIds.length} 词本`
                    : '存指定词本'}
                </span>
              </button>
            </div>
          </div>

          {/* 英文单词 + 音标发音 */}
          <div className="text-center space-y-2.5 py-1">
            {studyMode === 'spell' && !spellChecked ? (
              <div className="text-2xl sm:text-3xl font-mono font-bold tracking-widest text-indigo-700 dark:text-indigo-300">
                {spellSkeleton}
              </div>
            ) : (
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight font-serif text-slate-900 dark:text-white">
                {currentWord.word}
              </h2>
            )}

            <div className="flex items-center justify-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => speakText(currentWord.word)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-mono cursor-pointer transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-500" />
                <span>
                  {studyMode === 'spell' && !spellChecked
                    ? '点击听发音'
                    : currentWord.phonetic || '点击发音'}
                </span>
              </button>
              {currentWord.partOfSpeech && (
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-mono font-semibold">
                  {currentWord.partOfSpeech}
                </span>
              )}
            </div>
          </div>

          {/* 模式 1：沉浸卡片 */}
          {studyMode === 'card' && (
            <div className="space-y-4">
              {currentWord.example && (
                <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2 text-left">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold">
                    <span className="inline-flex items-center gap-1">
                      <Quote className="w-3.5 h-3.5 text-amber-500" />
                      <span>真题 / 核心例句</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(currentWord.example, true)}
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>朗读例句 [P]</span>
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-serif text-slate-800 dark:text-slate-100 leading-relaxed">
                    {renderMaskedExample(currentWord.example, currentWord.word)}
                  </p>
                  {currentWord.exampleCn && (
                    <div className="pt-1.5 border-t border-slate-200/60 dark:border-slate-700 flex items-center justify-between text-xs">
                      {showExampleCn ? (
                        <span className="text-slate-600 dark:text-slate-300">{currentWord.exampleCn}</span>
                      ) : (
                        <span className="text-[11px] text-slate-400">译文已隐藏，点击右侧显示</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowExampleCn((v) => !v)}
                        className="p-1 text-slate-400 hover:text-indigo-500 cursor-pointer"
                      >
                        {showExampleCn ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="w-full py-5 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-indigo-500 text-slate-700 dark:text-slate-200 text-xs font-bold flex flex-col items-center gap-1.5 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-indigo-500" />
                    <span>点击查看释义与真题考点（空格键）</span>
                  </div>
                </button>
              ) : (
                <div className="space-y-4 animate-in fade-in">
                  <div className="rounded-2xl p-4 sm:p-5 bg-slate-900 dark:bg-slate-950 text-white space-y-3 border border-slate-800">
                    <div>
                      <div className="text-[11px] text-slate-400 font-bold">核心释义</div>
                      <p className="text-base sm:text-lg font-bold text-amber-200 mt-0.5 leading-relaxed">
                        {currentWord.definition}
                      </p>
                    </div>

                    {currentWord.examMeaning && (
                      <div className="pt-2.5 border-t border-slate-800">
                        <div className="text-[11px] text-rose-300 font-bold">⚡ 真题熟词僻义 / 考点义</div>
                        <p className="text-sm font-semibold text-white mt-0.5">
                          {currentWord.examMeaning}
                        </p>
                      </div>
                    )}

                    {currentWord.roots && (
                      <div className="pt-2.5 border-t border-slate-800 text-xs">
                        <div className="text-[11px] text-slate-400 font-bold flex items-center gap-1">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                          <span>词根词缀</span>
                        </div>
                        <p className="text-purple-200 font-mono mt-0.5">{currentWord.roots}</p>
                      </div>
                    )}

                    {currentWord.synonyms && (
                      <div className="pt-2.5 border-t border-slate-800 text-xs">
                        <div className="text-[11px] text-slate-400 font-bold">同义替换</div>
                        <p className="text-emerald-300 font-mono mt-0.5">{currentWord.synonyms}</p>
                      </div>
                    )}
                  </div>

                  {/* 底部清晰分离的学习 / 复习评分按键 */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSubmitWord('known')}
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex flex-col items-center gap-0.5 cursor-pointer active:scale-98"
                    >
                      <span>[1] 认识</span>
                      <span className="text-[10px] opacity-85 font-mono">
                        {predictNextDays(currentWord, activeSession, 'known')} 天后复习
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSubmitWord('fuzzy')}
                      className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-white text-xs font-bold flex flex-col items-center gap-0.5 cursor-pointer active:scale-98"
                    >
                      <span>[2] 模糊</span>
                      <span className="text-[10px] opacity-90 font-mono">本轮再测</span>
                    </button>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSubmitWord('unknown')}
                      className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex flex-col items-center gap-0.5 cursor-pointer active:scale-98"
                    >
                      <span>[3] 不认识</span>
                      <span className="text-[10px] opacity-90 font-mono">重学回流</span>
                    </button>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSubmitWord('mastered')}
                      className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1">
                        <SkipForward className="w-3 h-3" />
                        <span>[4] 太简单</span>
                      </span>
                      <span className="text-[10px] text-slate-400">标为已掌握</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 模式 2：语境选义 */}
          {studyMode === 'quiz' && (
            <div className="space-y-3.5">
              {currentWord.example && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-serif text-slate-800 dark:text-slate-100">
                  {renderMaskedExample(currentWord.example, currentWord.word, !quizChecked)}
                </div>
              )}
              <div className="grid grid-cols-1 gap-2">
                {quizOptions.map((opt, idx) => {
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-indigo-400'
                  if (quizChecked) {
                    if (opt.isCorrect) {
                      cls = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold'
                    } else if (quizSelected === idx) {
                      cls = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300 line-through'
                    } else {
                      cls = 'opacity-50 border-slate-100 dark:border-slate-800'
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={quizChecked}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`p-3 rounded-xl border text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-all ${cls}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{opt.definition}</span>
                      </div>
                      {quizChecked && opt.isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  )
                })}
              </div>

              {quizChecked && !quizOptions[quizSelected || 0]?.isCorrect && (
                <button
                  type="button"
                  onClick={() => handleSubmitWord('unknown')}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  记住了，加入本轮回流并继续 →
                </button>
              )}
            </div>
          )}

          {/* 模式 3：拼写默写 */}
          {studyMode === 'spell' && (
            <form onSubmit={handleCheckSpelling} className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  <span>根据释义拼写单词（{currentWord.word.length} 个字母）</span>
                  {!spellChecked && (
                    <button
                      type="button"
                      onClick={() =>
                        setSpellHintLevel((lv) => Math.min(currentWord.word.length - 1, lv + 1))
                      }
                      className="underline cursor-pointer"
                    >
                      提示字母
                    </button>
                  )}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {currentWord.definition}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  ref={spellInputRef}
                  type="text"
                  value={spellInput}
                  onChange={(e) => setSpellInput(e.target.value)}
                  disabled={spellChecked !== null}
                  placeholder="输入英文拼写后回车..."
                  autoComplete="off"
                  spellCheck={false}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  {spellChecked ? '下一词 →' : '核对拼写'}
                </button>
              </div>

              {spellChecked === 'wrong' && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between">
                  <span>
                    正确拼写：<strong className="font-mono text-sm">{currentWord.word}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSubmitWord('unknown')}
                    className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                  >
                    继续
                  </button>
                </div>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  )
}

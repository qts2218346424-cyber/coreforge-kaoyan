import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import {
  Gamepad2,
  X,
  Volume2,
  VolumeX,
  Flame,
  Trophy,
  Sparkles,
  RotateCw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Lightbulb,
  AlertTriangle,
  Star,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Shuffle,
  Layers,
  BookOpen,
  Zap,
  Target,
  Clock,
  RefreshCw,
  Award
} from 'lucide-react'
import MarkdownRenderer from '../MarkdownRenderer'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { getAuthHeaders, getStoredUser } from '../../services/auth'
import type { FlashcardItem } from './FlashcardsTab'

interface FlashcardGameModalProps {
  open: boolean
  onClose: () => void
  cards: FlashcardItem[]
  initialDomain?: 'all' | 'cs_408' | 'math' | 'politics'
  initialSubject?: string
  initialStrategy?: PoolStrategy
  onCardUpdated: (card: FlashcardItem) => void
  onRefreshCards?: () => void
}

type GamePhase = 'setup' | 'playing' | 'summary'
type DrawScope = 'subject' | 'chapter' | 'random'
type PoolStrategy = 'priority' | 'all' | 'forgotten' | 'unmastered'
type BatchCount = 5 | 10 | 15 | 20 | 'all'
type GameMode = 'recall' | 'quiz'

interface GameLifetimeStats {
  bestScore: number
  maxStreak: number
  totalGames: number
  totalMastered: number
}

const STATS_STORAGE_KEY_PREFIX = 'coreforge_flashcard_game_stats_v1'
const SOUND_STORAGE_KEY = 'coreforge_flashcard_game_sound_v1'

function getStatsStorageKey(): string {
  const uid = getStoredUser()?.id
  return uid ? `${STATS_STORAGE_KEY_PREFIX}_${uid}` : STATS_STORAGE_KEY_PREFIX
}

const DEFAULT_LIFETIME_STATS: GameLifetimeStats = {
  bestScore: 0,
  maxStreak: 0,
  totalGames: 0,
  totalMastered: 0
}

const DOMAIN_LABELS: Record<'all' | 'cs_408' | 'math' | 'politics', string> = {
  all: '全部领域',
  cs_408: '408 计算机',
  math: '考研数学',
  politics: '考研政治'
}

const DIFFICULTY_META: Record<'easy' | 'medium' | 'hard', { label: string; cls: string }> = {
  easy: { label: '基础', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200/70' },
  medium: { label: '进阶', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200/70' },
  hard: { label: '高频难点', cls: 'bg-rose-50 text-rose-700 border-rose-200/70' }
}

// 轻量 Web Audio API 合成音效引擎（零外部资源依赖）
class GameSoundFx {
  private ctx: AudioContext | null = null

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playCorrect() {
    try {
      const ctx = this.getCtx()
      if (!ctx) return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(587.33, now)
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12)
      gain.gain.setValueAtTime(0.11, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.24)
    } catch {}
  }

  playCombo() {
    try {
      const ctx = this.getCtx()
      if (!ctx) return
      const now = ctx.currentTime
      const freqs = [659.25, 880, 1174.66]
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        const t = now + idx * 0.055
        osc.frequency.setValueAtTime(f, t)
        gain.gain.setValueAtTime(0.1, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t)
        osc.stop(t + 0.18)
      })
    } catch {}
  }

  playWrong() {
    try {
      const ctx = this.getCtx()
      if (!ctx) return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(250, now)
      osc.frequency.linearRampToValueAtTime(175, now + 0.2)
      gain.gain.setValueAtTime(0.13, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.24)
    } catch {}
  }

  playVictory() {
    try {
      const ctx = this.getCtx()
      if (!ctx) return
      const now = ctx.currentTime
      const notes = [523.25, 659.25, 783.99, 1046.5]
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        const t = now + i * 0.085
        osc.frequency.setValueAtTime(f, t)
        gain.gain.setValueAtTime(0.11, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t)
        osc.stop(t + 0.32)
      })
    } catch {}
  }
}

const sfx = new GameSoundFx()

function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function getChapterLabel(card: FlashcardItem): string {
  return (card.chapter || '').trim() || '未分章节'
}

export default function FlashcardGameModal({
  open,
  onClose,
  cards,
  initialDomain = 'all',
  initialSubject = 'all',
  initialStrategy = 'priority',
  onCardUpdated,
  onRefreshCards
}: FlashcardGameModalProps) {
  // ===== 持久化状态 =====
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY)
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })

  const [lifetimeStats, setLifetimeStats] = useState<GameLifetimeStats>(() => {
    try {
      const raw = localStorage.getItem(getStatsStorageKey())
      return raw ? { ...DEFAULT_LIFETIME_STATS, ...JSON.parse(raw) } : DEFAULT_LIFETIME_STATS
    } catch {
      return DEFAULT_LIFETIME_STATS
    }
  })

  // ===== 游戏阶段与大厅配置 =====
  const [phase, setPhase] = useState<GamePhase>('setup')
  const [drawScope, setDrawScope] = useState<DrawScope>('subject')
  const [setupDomain, setSetupDomain] = useState<'all' | 'cs_408' | 'math' | 'politics'>(initialDomain)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
  const [chapterSubjectFilter, setChapterSubjectFilter] = useState<string>('all')
  const [selectedChapters, setSelectedChapters] = useState<string[]>([])
  const [poolStrategy, setPoolStrategy] = useState<PoolStrategy>('priority')
  const [batchCount, setBatchCount] = useState<BatchCount>(10)
  const [gameMode, setGameMode] = useState<GameMode>('recall')
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true)

  // ===== 对局运行时状态 =====
  const [queue, setQueue] = useState<FlashcardItem[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [wrongPool, setWrongPool] = useState<FlashcardItem[]>([])
  const [reviewRound, setReviewRound] = useState(1) // 1 = 首轮，>=2 = 错卡回炉轮次
  const [initialTotal, setInitialTotal] = useState(0)
  const [firstPassCorrectIds, setFirstPassCorrectIds] = useState<Set<string>>(() => new Set())
  const [everWrongCards, setEverWrongCards] = useState<FlashcardItem[]>([])
  const [sessionDeck, setSessionDeck] = useState<FlashcardItem[]>([])
  const [sessionOutcomes, setSessionOutcomes] = useState<Record<string, 'known' | 'fuzzy' | 'forgot'>>({})
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreakInGame, setMaxStreakInGame] = useState(0)
  const [startedAt, setStartedAt] = useState<number>(0)
  const [elapsedSec, setElapsedSec] = useState(0)

  // 单题交互状态
  const [recallRevealed, setRecallRevealed] = useState(false)
  const [showHintMnemonic, setShowHintMnemonic] = useState(false)
  const [recallFeedback, setRecallFeedback] = useState<'known' | 'fuzzy' | 'forgot' | null>(null)
  const [quizOptions, setQuizOptions] = useState<FlashcardItem[]>([])
  const [quizSelectedId, setQuizSelectedId] = useState<string | null>(null)
  const [quizShowDetail, setQuizShowDetail] = useState(false)
  const [isStepLocked, setIsStepLocked] = useState(false)
  const [expandedSummaryIds, setExpandedSummaryIds] = useState<Record<string, boolean>>({})

  const wasOpenRef = useRef<boolean>(false)
  const autoNextTimerRef = useRef<number | null>(null)
  const submittedReviewRef = useRef<boolean>(false)

  const clearAutoTimer = useCallback(() => {
    if (autoNextTimerRef.current !== null) {
      window.clearTimeout(autoNextTimerRef.current)
      autoNextTimerRef.current = null
    }
  }, [])

  // 同步音效开关到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled))
    } catch {}
  }, [soundEnabled])

  // 仅在弹窗从关闭变为打开的瞬间初始化大厅设置，避免答题同步 cards / 结算刷新卡片时打断对局或跳出总结页
  useEffect(() => {
    if (!open) {
      wasOpenRef.current = false
      clearAutoTimer()
      return
    }
    if (wasOpenRef.current) return
    wasOpenRef.current = true

    setPhase('setup')
    setSetupDomain(initialDomain)
    setPoolStrategy(initialStrategy)
    if (initialSubject && initialSubject !== 'all') {
      setSelectedSubjects([initialSubject])
      setChapterSubjectFilter(initialSubject)
    } else {
      const domainCards = initialDomain === 'all' ? cards : cards.filter(c => c.domain === initialDomain)
      const subs = Array.from(new Set(domainCards.map(c => c.subject)))
      setSelectedSubjects(subs)
      setChapterSubjectFilter('all')
    }
    setSelectedChapters([])
  }, [open, initialDomain, initialSubject, initialStrategy, cards, clearAutoTimer])

  // 切换领域时同步可选科目
  const availableSubjects = useMemo(() => {
    const scoped = setupDomain === 'all' ? cards : cards.filter(c => c.domain === setupDomain)
    const map = new Map<string, number>()
    for (const c of scoped) {
      map.set(c.subject, (map.get(c.subject) || 0) + 1)
    }
    return Array.from(map.entries()).map(([subject, count]) => ({ subject, count }))
  }, [cards, setupDomain])

  // 所有科目列表（用于按章节抽取时的科目下拉）
  const allSubjectList = useMemo(() => {
    const map = new Map<string, number>()
    for (const c of cards) {
      map.set(c.subject, (map.get(c.subject) || 0) + 1)
    }
    return Array.from(map.entries()).map(([subject, count]) => ({ subject, count }))
  }, [cards])

  // 动态章节列表
  const availableChapters = useMemo(() => {
    const scoped = chapterSubjectFilter === 'all'
      ? cards
      : cards.filter(c => c.subject === chapterSubjectFilter)
    const map = new Map<string, { chapter: string; count: number; subject: string }>()
    for (const c of scoped) {
      const ch = getChapterLabel(c)
      const prev = map.get(ch)
      if (prev) {
        prev.count += 1
      } else {
        map.set(ch, { chapter: ch, count: 1, subject: c.subject })
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count)
  }, [cards, chapterSubjectFilter])

  // 计算当前配置匹配到的基础卡池
  const matchedPool = useMemo(() => {
    let base = cards
    if (drawScope === 'subject') {
      if (setupDomain !== 'all') {
        base = base.filter(c => c.domain === setupDomain)
      }
      if (selectedSubjects.length > 0) {
        const subSet = new Set(selectedSubjects)
        base = base.filter(c => subSet.has(c.subject))
      } else {
        base = []
      }
    } else if (drawScope === 'chapter') {
      if (chapterSubjectFilter !== 'all') {
        base = base.filter(c => c.subject === chapterSubjectFilter)
      }
      if (selectedChapters.length > 0) {
        const chSet = new Set(selectedChapters)
        base = base.filter(c => chSet.has(getChapterLabel(c)))
      } else {
        base = []
      }
    }

    if (poolStrategy === 'forgotten') {
      base = base.filter(c => c.isForgotten)
    } else if (poolStrategy === 'unmastered') {
      base = base.filter(c => c.masteryLevel < 3)
    }
    return base
  }, [cards, drawScope, setupDomain, selectedSubjects, chapterSubjectFilter, selectedChapters, poolStrategy])

  const targetDrawCount = useMemo(() => {
    if (matchedPool.length === 0) return 0
    if (batchCount === 'all') return matchedPool.length
    return Math.min(batchCount, matchedPool.length)
  }, [matchedPool.length, batchCount])

  // 生成四选一干扰项
  const buildQuizOptions = useCallback((target: FlashcardItem, allCards: FlashcardItem[]): FlashcardItem[] => {
    const others = allCards.filter(c => c.id !== target.id)
    const sameSubject = shuffleArray(others.filter(c => c.subject === target.subject))
    const sameDomain = shuffleArray(others.filter(c => c.subject !== target.subject && c.domain === target.domain))
    const rest = shuffleArray(others.filter(c => c.domain !== target.domain))

    const distractors: FlashcardItem[] = []
    for (const pool of [sameSubject, sameDomain, rest]) {
      for (const item of pool) {
        if (distractors.length >= 3) break
        if (!distractors.some(d => d.id === item.id)) {
          distractors.push(item)
        }
      }
      if (distractors.length >= 3) break
    }
    return shuffleArray([target, ...distractors])
  }, [])

  // 初始化单题状态
  const prepareQuestionState = useCallback((card: FlashcardItem | undefined, mode: GameMode) => {
    clearAutoTimer()
    submittedReviewRef.current = false
    setRecallRevealed(false)
    setShowHintMnemonic(false)
    setRecallFeedback(null)
    setQuizSelectedId(null)
    setQuizShowDetail(false)
    setIsStepLocked(false)
    if (card && mode === 'quiz') {
      setQuizOptions(buildQuizOptions(card, cards))
    } else {
      setQuizOptions([])
    }
  }, [buildQuizOptions, cards, clearAutoTimer])

  // 开始一局游戏
  const startGameWithDeck = useCallback((deck: FlashcardItem[], mode: GameMode) => {
    if (deck.length === 0) return
    clearAutoTimer()
    setQueue(deck)
    setCurrentIdx(0)
    setWrongPool([])
    setReviewRound(1)
    setInitialTotal(deck.length)
    setFirstPassCorrectIds(new Set())
    setEverWrongCards([])
    setSessionDeck(deck)
    setSessionOutcomes({})
    setScore(0)
    setStreak(0)
    setMaxStreakInGame(0)
    setStartedAt(Date.now())
    setElapsedSec(0)
    setExpandedSummaryIds({})
    setPhase('playing')
    prepareQuestionState(deck[0], mode)
  }, [clearAutoTimer, prepareQuestionState])

  const handleStartFromSetup = () => {
    if (matchedPool.length === 0) return
    if (gameMode === 'quiz' && cards.length < 2) return

    let ordered: FlashcardItem[] = []
    if (poolStrategy === 'priority') {
      const now = Date.now()
      const highPriority = shuffleArray(
        matchedPool.filter(c => c.isForgotten || !c.nextReviewAt || new Date(c.nextReviewAt).getTime() <= now)
      )
      const normalPool = shuffleArray(
        matchedPool.filter(c => !c.isForgotten && c.nextReviewAt && new Date(c.nextReviewAt).getTime() > now)
      )
      ordered = [...highPriority, ...normalPool]
    } else {
      ordered = shuffleArray(matchedPool)
    }

    const picked = batchCount === 'all' ? ordered : ordered.slice(0, batchCount)
    startGameWithDeck(picked, gameMode)
  }

  // 对局计时器
  useEffect(() => {
    if (!open || phase !== 'playing' || !startedAt) return
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [open, phase, startedAt])

  // 结算并保存战绩
  const finishGame = useCallback((finalScore: number, finalMaxStreak: number, masteredCount: number) => {
    clearAutoTimer()
    setElapsedSec(Math.floor((Date.now() - startedAt) / 1000))
    setPhase('summary')
    if (soundEnabled) sfx.playVictory()

    setLifetimeStats(prev => {
      const next: GameLifetimeStats = {
        bestScore: Math.max(prev.bestScore, finalScore),
        maxStreak: Math.max(prev.maxStreak, finalMaxStreak),
        totalGames: prev.totalGames + 1,
        totalMastered: prev.totalMastered + masteredCount
      }
      try {
        localStorage.setItem(getStatsStorageKey(), JSON.stringify(next))
      } catch {}
      return next
    })
    onRefreshCards?.()
  }, [clearAutoTimer, startedAt, soundEnabled, onRefreshCards])

  // 同步单卡复习结果到后端
  const syncReviewToServer = useCallback(async (cardId: string, remembered: boolean, grade: number) => {
    try {
      const res = await fetch('/api/flashcards/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ id: cardId, remembered, grade })
      })
      const data = await res.json()
      if (data.success && data.card) {
        onCardUpdated(data.card)
      }
    } catch (err) {
      console.error('Game review sync failed:', err)
    }
  }, [onCardUpdated])

  // 切换易忘星标
  const handleToggleStar = async (card: FlashcardItem) => {
    try {
      const res = await fetch('/api/flashcards/toggle-forgotten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ id: card.id, isForgotten: !card.isForgotten })
      })
      const data = await res.json()
      if (data.success && data.card) {
        onCardUpdated(data.card)
        setQueue(prev => prev.map(c => c.id === card.id ? data.card : c))
        setEverWrongCards(prev => prev.map(c => c.id === card.id ? data.card : c))
        setSessionDeck(prev => prev.map(c => c.id === card.id ? data.card : c))
      }
    } catch (err) {
      console.error('Toggle star failed:', err)
    }
  }

  // 推进到下一张或下一轮回炉或结算
  const advanceStep = useCallback((
    nextWrongPool: FlashcardItem[],
    latestScore: number,
    latestMaxStreak: number
  ) => {
    if (currentIdx + 1 < queue.length) {
      const nextIdx = currentIdx + 1
      setCurrentIdx(nextIdx)
      prepareQuestionState(queue[nextIdx], gameMode)
      return
    }

    if (nextWrongPool.length > 0) {
      const nextDeck = shuffleArray(nextWrongPool)
      setQueue(nextDeck)
      setCurrentIdx(0)
      setWrongPool([])
      setReviewRound(r => r + 1)
      prepareQuestionState(nextDeck[0], gameMode)
      return
    }

    finishGame(latestScore, latestMaxStreak, initialTotal)
  }, [currentIdx, queue, gameMode, prepareQuestionState, finishGame, initialTotal])

  // 速认闯关：提交记忆评估
  const handleRecallChoice = useCallback((choice: 'forgot' | 'fuzzy' | 'known') => {
    const cur = queue[currentIdx]
    if (!cur || submittedReviewRef.current) return
    submittedReviewRef.current = true

    const remembered = choice === 'known'
    const grade = choice === 'known' ? 5 : choice === 'fuzzy' ? 2 : 1
    syncReviewToServer(cur.id, remembered, grade)
    setSessionOutcomes(prev => ({ ...prev, [cur.id]: choice }))

    setRecallFeedback(choice)
    let nextScore = score
    let nextStreak = streak
    let nextMaxStreak = maxStreakInGame
    let nextWrongPool = wrongPool

    if (remembered) {
      nextStreak = streak + 1
      nextMaxStreak = Math.max(maxStreakInGame, nextStreak)
      const gained = 100 + Math.min(nextStreak - 1, 8) * 20
      nextScore = score + gained
      setScore(nextScore)
      setStreak(nextStreak)
      setMaxStreakInGame(nextMaxStreak)
      if (reviewRound === 1) {
        setFirstPassCorrectIds(prev => new Set(prev).add(cur.id))
      }
      if (soundEnabled) {
        if (nextStreak >= 3) sfx.playCombo()
        else sfx.playCorrect()
      }

      if (autoAdvance) {
        setIsStepLocked(true)
        autoNextTimerRef.current = window.setTimeout(() => {
          advanceStep(nextWrongPool, nextScore, nextMaxStreak)
        }, 420)
        return
      }
      setRecallRevealed(true)
    } else {
      nextStreak = 0
      setStreak(0)
      if (soundEnabled) sfx.playWrong()
      if (!wrongPool.some(c => c.id === cur.id)) {
        nextWrongPool = [...wrongPool, cur]
        setWrongPool(nextWrongPool)
      }
      setEverWrongCards(prev => (prev.some(c => c.id === cur.id) ? prev : [...prev, cur]))
      setRecallRevealed(true)
    }
  }, [
    queue,
    currentIdx,
    syncReviewToServer,
    score,
    streak,
    maxStreakInGame,
    wrongPool,
    reviewRound,
    soundEnabled,
    autoAdvance,
    advanceStep
  ])

  // 四选一速答：选择答案
  const handleQuizSelect = useCallback((option: FlashcardItem) => {
    const cur = queue[currentIdx]
    if (!cur || submittedReviewRef.current) return
    submittedReviewRef.current = true
    setQuizSelectedId(option.id)

    const isCorrect = option.id === cur.id
    syncReviewToServer(cur.id, isCorrect, isCorrect ? 4 : 1)
    setSessionOutcomes(prev => ({ ...prev, [cur.id]: isCorrect ? 'known' : 'forgot' }))

    let nextScore = score
    let nextStreak = streak
    let nextMaxStreak = maxStreakInGame
    let nextWrongPool = wrongPool

    if (isCorrect) {
      nextStreak = streak + 1
      nextMaxStreak = Math.max(maxStreakInGame, nextStreak)
      const gained = 120 + Math.min(nextStreak - 1, 8) * 25
      nextScore = score + gained
      setScore(nextScore)
      setStreak(nextStreak)
      setMaxStreakInGame(nextMaxStreak)
      if (reviewRound === 1) {
        setFirstPassCorrectIds(prev => new Set(prev).add(cur.id))
      }
      if (soundEnabled) {
        if (nextStreak >= 3) sfx.playCombo()
        else sfx.playCorrect()
      }
      if (autoAdvance) {
        setIsStepLocked(true)
        autoNextTimerRef.current = window.setTimeout(() => {
          advanceStep(nextWrongPool, nextScore, nextMaxStreak)
        }, 650)
      }
    } else {
      nextStreak = 0
      setStreak(0)
      setQuizShowDetail(true)
      if (soundEnabled) sfx.playWrong()
      if (!wrongPool.some(c => c.id === cur.id)) {
        nextWrongPool = [...wrongPool, cur]
        setWrongPool(nextWrongPool)
      }
      setEverWrongCards(prev => (prev.some(c => c.id === cur.id) ? prev : [...prev, cur]))
    }
  }, [
    queue,
    currentIdx,
    syncReviewToServer,
    score,
    streak,
    maxStreakInGame,
    wrongPool,
    reviewRound,
    soundEnabled,
    autoAdvance,
    advanceStep
  ])

  // 键盘快捷键（仅在对局阶段生效）
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const active = document.activeElement as HTMLElement | null
      if (
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement ||
        active?.isContentEditable
      ) {
        return
      }

      if (e.key === 'Escape') {
        e.preventDefault()
        clearAutoTimer()
        onClose()
        return
      }

      if (phase !== 'playing' || isStepLocked) return

      if (gameMode === 'recall') {
        if (!submittedReviewRef.current) {
          if (e.key === '1') {
            e.preventDefault()
            handleRecallChoice('forgot')
          } else if (e.key === '2') {
            e.preventDefault()
            handleRecallChoice('fuzzy')
          } else if (e.key === '3') {
            e.preventDefault()
            handleRecallChoice('known')
          } else if (e.code === 'Space' || e.key === ' ') {
            e.preventDefault()
            setRecallRevealed(prev => !prev)
          }
        } else if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          advanceStep(wrongPool, score, maxStreakInGame)
        }
      } else if (gameMode === 'quiz') {
        if (!submittedReviewRef.current) {
          const num = Number(e.key)
          if (num >= 1 && num <= quizOptions.length) {
            e.preventDefault()
            handleQuizSelect(quizOptions[num - 1])
          }
        } else if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          advanceStep(wrongPool, score, maxStreakInGame)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    open,
    phase,
    isStepLocked,
    gameMode,
    quizOptions,
    wrongPool,
    score,
    maxStreakInGame,
    handleRecallChoice,
    handleQuizSelect,
    advanceStep,
    clearAutoTimer,
    onClose
  ])

  useBodyScrollLock(open)

  if (!open) return null

  const currentCard = queue[currentIdx]
  const answeredTotalCount = Object.keys(sessionOutcomes).length
  const rateDenominator = answeredTotalCount > 0 ? answeredTotalCount : initialTotal
  const firstPassRate = rateDenominator > 0 ? Math.round((firstPassCorrectIds.size / rateDenominator) * 100) : 0
  const rankBadge = firstPassRate >= 90 ? 'S' : firstPassRate >= 75 ? 'A' : firstPassRate >= 60 ? 'B' : 'C'

  const toggleSubjectItem = (sub: string) => {
    setSelectedSubjects(prev =>
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    )
  }

  const toggleChapterItem = (ch: string) => {
    setSelectedChapters(prev =>
      prev.includes(ch) ? prev.filter(c => c !== ch) : [...prev, ch]
    )
  }

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 modal-backdrop-contain"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface rounded-2xl sm:rounded-3xl border border-cream-300 shadow-2xl w-[92vw] sm:w-full max-w-2xl max-h-[82dvh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* 顶部通用标题栏 */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-cream-200 bg-cream-50/90 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {phase === 'playing' && (
              <button
                type="button"
                onClick={() => {
                  clearAutoTimer()
                  setPhase('setup')
                }}
                className="p-1.5 rounded-xl border border-cream-200 bg-white text-warm-600 hover:text-warm-900 hover:bg-cream-100 transition-all active:scale-[0.98] cursor-pointer"
                title="返回抽卡大厅"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-xs shrink-0">
              <Gamepad2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-warm-900 truncate">
                  闪卡背诵 · 闯关模式
                </h2>
                {phase === 'playing' && reviewRound > 1 && (
                  <span className="px-2 py-0.5 rounded-full text-2xs font-bold bg-rose-100 text-rose-700 border border-rose-200 animate-pulse shrink-0">
                    错卡回炉 第 {reviewRound - 1} 轮
                  </span>
                )}
              </div>
              <p className="text-2xs text-warm-500 truncate">
                {phase === 'setup' && '支持按科目 / 章节 / 全库抽卡，含速认翻卡与四选一速答，错卡自动回炉'}
                {phase === 'playing' && (gameMode === 'recall' ? '速认闯关模式 · 1 忘了 / 2 模糊 / 3 记住 · Space 翻面' : '四选一速答模式 · 快捷键 1-4 选择 · Space 下一张')}
                {phase === 'summary' && '本轮闪卡记忆挑战已通关结算'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {phase === 'playing' && (
              <div className="hidden sm:flex items-center gap-2 mr-1">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-bold tabular-nums">
                  <Flame className={`w-3.5 h-3.5 ${streak >= 3 ? 'text-orange-500 animate-bounce' : 'text-amber-500'}`} />
                  <span>{streak} 连击</span>
                </div>
                <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold tabular-nums">
                  {score} 分
                </div>
              </div>
            )}

            {phase === 'playing' && Object.keys(sessionOutcomes).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const answeredCount = Object.values(sessionOutcomes).filter(v => v === 'known').length
                  finishGame(score, maxStreakInGame, answeredCount)
                }}
                className="px-2.5 py-1.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-warm-700 text-2xs sm:text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer"
                title="结束当前挑战并进入总结与复盘战报"
              >
                结束复盘
              </button>
            )}

            <button
              type="button"
              onClick={() => setSoundEnabled(prev => !prev)}
              className={`p-2 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                soundEnabled
                  ? 'bg-white border-cream-200 text-warm-700 hover:bg-cream-100'
                  : 'bg-cream-100 border-cream-200 text-warm-400'
              }`}
              title={soundEnabled ? '关闭游戏音效' : '开启游戏音效'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                clearAutoTimer()
                onClose()
              }}
              className="p-2 rounded-xl border border-cream-200 bg-white text-warm-500 hover:text-warm-800 hover:bg-cream-100 transition-all active:scale-[0.98] cursor-pointer"
              title="关闭 (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ===== 阶段一：抽卡配置大厅 ===== */}
        {phase === 'setup' && (
          <div className="flex-1 min-h-0 overflow-y-auto modal-scroll-contain p-4 sm:p-6 space-y-5">
            {/* 历史战绩条 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-cream-50 border border-cream-200/80">
                <div className="text-2xs text-warm-500 flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  <span>历史最高分</span>
                </div>
                <div className="text-lg font-bold text-warm-900 tabular-nums mt-0.5">
                  {lifetimeStats.bestScore}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-cream-50 border border-cream-200/80">
                <div className="text-2xs text-warm-500 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  <span>最长连击</span>
                </div>
                <div className="text-lg font-bold text-warm-900 tabular-nums mt-0.5">
                  {lifetimeStats.maxStreak}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-cream-50 border border-cream-200/80">
                <div className="text-2xs text-warm-500 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-indigo-500" />
                  <span>累计通关</span>
                </div>
                <div className="text-lg font-bold text-warm-900 tabular-nums mt-0.5">
                  {lifetimeStats.totalGames} 局
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-cream-50 border border-cream-200/80">
                <div className="text-2xs text-warm-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>累计斩杀卡</span>
                </div>
                <div className="text-lg font-bold text-warm-900 tabular-nums mt-0.5">
                  {lifetimeStats.totalMastered} 张
                </div>
              </div>
            </div>

            {/* 1. 抽取范围选择 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-warm-800 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-accent-orange" />
                  <span>1. 选择抽卡范围</span>
                </span>
                <span className="text-2xs text-warm-500 tabular-nums">
                  当前匹配卡池：<strong className="text-indigo-600">{matchedPool.length}</strong> 张
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-cream-100 border border-cream-200">
                {[
                  { id: 'subject' as const, label: '按科目抽取', icon: BookOpen },
                  { id: 'chapter' as const, label: '按章节抽取', icon: Target },
                  { id: 'random' as const, label: '全库随机盲抽', icon: Shuffle }
                ].map(tab => {
                  const Icon = tab.icon
                  const active = drawScope === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDrawScope(tab.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-white text-warm-900 shadow-xs border border-cream-200/80'
                          : 'text-warm-600 hover:text-warm-900'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${active ? 'text-accent-orange' : ''}`} />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* 按科目抽取面板 */}
              {drawScope === 'subject' && (
                <div className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', 'cs_408', 'math', 'politics'] as const).map(dom => (
                        <button
                          key={dom}
                          type="button"
                          onClick={() => {
                            setSetupDomain(dom)
                            const scoped = dom === 'all' ? cards : cards.filter(c => c.domain === dom)
                            setSelectedSubjects(Array.from(new Set(scoped.map(c => c.subject))))
                          }}
                          className={`px-2.5 py-1 rounded-lg text-2xs font-bold transition-all cursor-pointer ${
                            setupDomain === dom
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-warm-600 border border-cream-200 hover:bg-cream-100'
                          }`}
                        >
                          {DOMAIN_LABELS[dom]}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-2xs">
                      <button
                        type="button"
                        onClick={() => setSelectedSubjects(availableSubjects.map(s => s.subject))}
                        className="text-indigo-600 hover:underline font-semibold cursor-pointer"
                      >
                        全选
                      </button>
                      <span className="text-warm-300">|</span>
                      <button
                        type="button"
                        onClick={() => setSelectedSubjects([])}
                        className="text-warm-500 hover:underline cursor-pointer"
                      >
                        清空
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {availableSubjects.map(({ subject, count }) => {
                      const active = selectedSubjects.includes(subject)
                      return (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => toggleSubjectItem(subject)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 active:scale-[0.98] ${
                            active
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                              : 'bg-white text-warm-700 border-cream-200 hover:border-indigo-300'
                          }`}
                        >
                          <span>{subject}</span>
                          <span className={`text-2xs px-1.5 rounded-full tabular-nums ${
                            active ? 'bg-white/20 text-white' : 'bg-cream-100 text-warm-500'
                          }`}>
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* 按章节抽取面板 */}
              {drawScope === 'chapter' && (
                <div className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xs font-semibold text-warm-600">限定科目：</span>
                      <select
                        value={chapterSubjectFilter}
                        onChange={e => {
                          setChapterSubjectFilter(e.target.value)
                          setSelectedChapters([])
                        }}
                        className="text-xs rounded-xl border border-cream-300 px-2.5 py-1.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-accent-orange"
                      >
                        <option value="all">全部科目 ({cards.length})</option>
                        {allSubjectList.map(s => (
                          <option key={s.subject} value={s.subject}>
                            {s.subject} ({s.count})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2 text-2xs">
                      <button
                        type="button"
                        onClick={() => setSelectedChapters(availableChapters.map(c => c.chapter))}
                        className="text-indigo-600 hover:underline font-semibold cursor-pointer"
                      >
                        全选章节
                      </button>
                      <span className="text-warm-300">|</span>
                      <button
                        type="button"
                        onClick={() => setSelectedChapters([])}
                        className="text-warm-500 hover:underline cursor-pointer"
                      >
                        清空
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                    {availableChapters.map(({ chapter, count }) => {
                      const active = selectedChapters.includes(chapter)
                      return (
                        <button
                          key={chapter}
                          type="button"
                          onClick={() => toggleChapterItem(chapter)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 active:scale-[0.98] ${
                            active
                              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                              : 'bg-white text-warm-700 border-cream-200 hover:border-amber-300'
                          }`}
                        >
                          <span>{chapter}</span>
                          <span className={`text-2xs px-1.5 rounded-full tabular-nums ${
                            active ? 'bg-white/25 text-white' : 'bg-cream-100 text-warm-500'
                          }`}>
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  {selectedChapters.length === 0 && (
                    <p className="text-2xs text-amber-600">
                      请至少勾选 1 个章节，或点击右上角“全选章节”。
                    </p>
                  )}
                </div>
              )}

              {/* 全库随机盲抽面板 */}
              {drawScope === 'random' && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/80 via-purple-50/60 to-amber-50/70 border border-indigo-200/70 flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-white border border-indigo-200/80 text-indigo-600 shrink-0 shadow-2xs">
                    <Shuffle className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-warm-700 leading-relaxed">
                    <div className="font-bold text-warm-900">全库随机盲盒突击</div>
                    <div className="text-2xs text-warm-600 mt-0.5">
                      打乱 408 / 考研数学 / 考研政治全库记忆卡片，模拟考场跨学科知识检索与快速唤醒。
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. 卡池筛选策略 + 抽卡数量 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-warm-800 block">2. 抽卡优先级策略</span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'priority' as const, label: '优先易忘与到期', desc: '智能高优排序' },
                    { id: 'all' as const, label: '范围全随机', desc: '完全均等抽选' },
                    { id: 'forgotten' as const, label: '仅易忘星标卡', desc: '攻坚高频弱项' },
                    { id: 'unmastered' as const, label: '仅未牢固掌握', desc: '排除已满级卡' }
                  ].map(opt => {
                    const active = poolStrategy === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPoolStrategy(opt.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-indigo-50/90 border-indigo-400 text-indigo-900 shadow-2xs'
                            : 'bg-white border-cream-200 text-warm-700 hover:bg-cream-50'
                        }`}
                      >
                        <div className="text-xs font-bold">{opt.label}</div>
                        <div className="text-2xs text-warm-500 mt-0.5">{opt.desc}</div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-warm-800 block">3. 本局抽卡数量</span>
                <div className="flex flex-wrap gap-2">
                  {([5, 10, 15, 20, 'all'] as const).map(cnt => {
                    const active = batchCount === cnt
                    return (
                      <button
                        key={String(cnt)}
                        type="button"
                        onClick={() => setBatchCount(cnt)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer tabular-nums ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-warm-700 border-cream-200 hover:bg-cream-50'
                        }`}
                      >
                        {cnt === 'all' ? '全部抽完' : `${cnt} 张`}
                      </button>
                    )
                  })}
                </div>

                <label className="flex items-center gap-2 pt-2 text-xs text-warm-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={e => setAutoAdvance(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>记住 / 答对后自动切下一张（丝滑连击流）</span>
                </label>
              </div>
            </div>

            {/* 3. 玩法模式选择 */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-warm-800 block">4. 选择背词玩法模式</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGameMode('recall')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    gameMode === 'recall'
                      ? 'bg-amber-50/70 border-amber-400 ring-1 ring-amber-300/60 shadow-xs'
                      : 'bg-white border-cream-200 hover:border-cream-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-warm-900 flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-amber-600" />
                      <span>速认闯关（不背单词流）</span>
                    </span>
                    {gameMode === 'recall' && (
                      <span className="text-2xs px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold">
                        已选
                      </span>
                    )}
                  </div>
                  <p className="text-2xs text-warm-600 leading-relaxed">
                    看考点设问回忆推导，支持偷看口诀提示；三态自评「忘了 / 模糊 / 秒杀记住」，错卡自动进入回炉轮次直至清零。
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setGameMode('quiz')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    gameMode === 'quiz'
                      ? 'bg-indigo-50/70 border-indigo-400 ring-1 ring-indigo-300/60 shadow-xs'
                      : 'bg-white border-cream-200 hover:border-cream-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-warm-900 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-indigo-600" />
                      <span>四选一速答（百词斩流）</span>
                    </span>
                    {gameMode === 'quiz' && (
                      <span className="text-2xs px-2 py-0.5 rounded-full bg-indigo-600 text-white font-bold">
                        已选
                      </span>
                    )}
                  </div>
                  <p className="text-2xs text-warm-600 leading-relaxed">
                    隐藏考点标题只看设问描述，从 4 个相似考点中快速匹配正确答案，支持数字键 1-4 极速抢答与连击加分。
                  </p>
                </button>
              </div>
              {gameMode === 'quiz' && cards.length < 2 && (
                <p className="text-2xs text-rose-600">
                  当前全库卡片不足 2 张，无法生成四选一干扰项，请先切回「速认闯关」或补充卡片。
                </p>
              )}
            </div>
          </div>
        )}

        {/* ===== 阶段二：沉浸式闯关竞技场 ===== */}
        {phase === 'playing' && currentCard && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* 进度条与移动端指标 */}
            <div className="px-4 sm:px-6 pt-3 pb-2 bg-cream-50/50 border-b border-cream-100 shrink-0 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-warm-800 tabular-nums">
                    第 {currentIdx + 1} / {queue.length} 张
                  </span>
                  {wrongPool.length > 0 && (
                    <span className="text-2xs px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 tabular-nums">
                      待回炉 {wrongPool.length} 张
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-2xs text-warm-500 tabular-nums">
                  <span className="sm:hidden font-bold text-amber-600">{streak} 连击</span>
                  <span className="sm:hidden font-bold text-indigo-600">{score} 分</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDuration(elapsedSec)}
                  </span>
                </div>
              </div>
              <div className="w-full h-1.5 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 transition-all duration-300"
                  style={{ width: `${Math.round(((currentIdx + 1) / queue.length) * 100)}%` }}
                />
              </div>
            </div>

            {/* 题目主体滚动区 */}
            <div className="flex-1 min-h-0 overflow-y-auto modal-scroll-contain p-4 sm:p-6 space-y-4">
              {/* 卡片元信息行 */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                    {currentCard.subject}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg text-xs font-medium bg-cream-100 text-warm-600 border border-cream-200">
                    {getChapterLabel(currentCard)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-2xs font-bold border ${DIFFICULTY_META[currentCard.difficulty || 'medium'].cls}`}>
                    {DIFFICULTY_META[currentCard.difficulty || 'medium'].label}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleStar(currentCard)}
                  className={`px-2.5 py-1 rounded-xl text-2xs font-bold border transition-all cursor-pointer flex items-center gap-1 active:scale-[0.98] ${
                    currentCard.isForgotten
                      ? 'bg-amber-50 border-amber-300 text-amber-700'
                      : 'bg-white border-cream-200 text-warm-500 hover:text-amber-600'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${currentCard.isForgotten ? 'fill-amber-500 text-amber-500' : ''}`} />
                  <span>{currentCard.isForgotten ? '易忘星标' : '标为易忘'}</span>
                </button>
              </div>

              {/* 模式 A：速认闯关 */}
              {gameMode === 'recall' && (
                <div className="space-y-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-cream-200 shadow-xs space-y-3">
                    <h3 className="text-base sm:text-lg font-bold text-warm-900 leading-snug">
                      {currentCard.title}
                    </h3>
                    <div className="p-3.5 rounded-xl bg-cream-50/90 border border-cream-200/80 text-xs sm:text-sm text-warm-800 leading-relaxed">
                      <div className="flex items-center gap-1.5 text-2xs font-bold text-amber-700 mb-1.5">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>核心记忆设问：</span>
                      </div>
                      <MarkdownRenderer content={currentCard.front} inline />
                    </div>

                    {!recallRevealed && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        {currentCard.mnemonic ? (
                          <button
                            type="button"
                            onClick={() => setShowHintMnemonic(prev => !prev)}
                            className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                            <span>{showHintMnemonic ? '收起口诀提示' : '偷看记忆口诀提示'}</span>
                          </button>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={() => setRecallRevealed(true)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>翻面看完整答案</span>
                          <kbd className="px-1.5 py-0.2 rounded bg-white border border-indigo-200 text-2xs font-mono">
                            Space
                          </kbd>
                        </button>
                      </div>
                    )}

                    {!recallRevealed && showHintMnemonic && currentCard.mnemonic && (
                      <div className="p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-xs text-amber-900 animate-in fade-in duration-150">
                        <span className="font-bold block mb-0.5">💡 口诀提示：</span>
                        <MarkdownRenderer content={currentCard.mnemonic} inline />
                      </div>
                    )}
                  </div>

                  {/* 翻面后完整答案与陷阱 */}
                  {recallRevealed && (
                    <div className="space-y-3 animate-in fade-in duration-150">
                      {recallFeedback && (
                        <div className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                          recallFeedback === 'known'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : recallFeedback === 'fuzzy'
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}>
                          {recallFeedback === 'known' ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>已秒杀记住！已计入 SM-2 记忆曲线</span>
                            </>
                          ) : (
                            <>
                              <RefreshCw className="w-4 h-4" />
                              <span>已加入本局错卡回炉队列，稍后再次强化！</span>
                            </>
                          )}
                        </div>
                      )}

                      <div className="p-4 rounded-2xl bg-white border border-indigo-200/80 shadow-xs text-xs text-warm-800 leading-relaxed">
                        <div className="font-bold text-indigo-700 mb-2">📖 核心解析与推导</div>
                        <MarkdownRenderer content={currentCard.back} />
                      </div>

                      {currentCard.mnemonic && (
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                          <span className="font-bold flex items-center gap-1 mb-0.5">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-600" /> 速记口诀：
                          </span>
                          <MarkdownRenderer content={currentCard.mnemonic} inline />
                        </div>
                      )}

                      {currentCard.pitfall && (
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs">
                          <span className="font-bold flex items-center gap-1 mb-0.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> 考研命题陷阱：
                          </span>
                          <MarkdownRenderer content={currentCard.pitfall} inline />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 模式 B：四选一速答 */}
              {gameMode === 'quiz' && (
                <div className="space-y-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-cream-200 shadow-xs space-y-2">
                    <div className="flex items-center gap-1.5 text-2xs font-bold text-indigo-600">
                      <Zap className="w-3.5 h-3.5" />
                      <span>根据以下考点描述，选出对应的核心知识点：</span>
                    </div>
                    <div className="text-sm text-warm-900 leading-relaxed">
                      <MarkdownRenderer content={currentCard.front} inline />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quizOptions.map((opt, idx) => {
                      const answered = quizSelectedId !== null
                      const isCorrectOpt = opt.id === currentCard.id
                      const isChosen = opt.id === quizSelectedId

                      let cardCls = 'bg-white border-cream-200 hover:border-indigo-300 hover:bg-indigo-50/30 text-warm-800'
                      if (answered) {
                        if (isCorrectOpt) {
                          cardCls = 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-1 ring-emerald-300'
                        } else if (isChosen) {
                          cardCls = 'bg-rose-50 border-rose-400 text-rose-900 ring-1 ring-rose-300'
                        } else {
                          cardCls = 'bg-cream-50 border-cream-200 text-warm-400 opacity-70'
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={answered}
                          onClick={() => handleQuizSelect(opt)}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-2.5 cursor-pointer disabled:cursor-default active:scale-[0.98] ${cardCls}`}
                        >
                          <span className={`w-6 h-6 rounded-lg text-xs font-bold font-mono flex items-center justify-center shrink-0 border ${
                            answered && isCorrectOpt
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : answered && isChosen
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-cream-100 text-warm-700 border-cream-200'
                          }`}>
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold leading-snug">{opt.title}</div>
                            <div className="text-2xs opacity-75 mt-1">
                              {opt.subject} · {getChapterLabel(opt)}
                            </div>
                          </div>
                          {answered && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {answered && isChosen && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  {/* 答题后解析区 */}
                  {quizSelectedId !== null && (
                    <div className="space-y-3 animate-in fade-in duration-150">
                      {currentCard.mnemonic && (
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                          <span className="font-bold flex items-center gap-1 mb-0.5">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-600" /> 速记口诀：
                          </span>
                          <MarkdownRenderer content={currentCard.mnemonic} inline />
                        </div>
                      )}

                      <div className="rounded-2xl border border-cream-200 bg-white overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setQuizShowDetail(prev => !prev)}
                          className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-warm-700 hover:bg-cream-50 cursor-pointer"
                        >
                          <span>{quizShowDetail ? '收起完整解析' : '展开完整解析与命题陷阱'}</span>
                          {quizShowDetail ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {quizShowDetail && (
                          <div className="p-4 pt-2 border-t border-cream-100 space-y-3 text-xs text-warm-800">
                            <MarkdownRenderer content={currentCard.back} />
                            {currentCard.pitfall && (
                              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
                                <span className="font-bold block mb-0.5">⚠️ 考研命题陷阱：</span>
                                <MarkdownRenderer content={currentCard.pitfall} inline />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 底部操作栏 */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-cream-200 bg-cream-50/90 shrink-0">
              {gameMode === 'recall' && !recallFeedback && (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRecallChoice('forgot')}
                    className="py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
                  >
                    <span>忘了</span>
                    <kbd className="px-1.5 py-0.2 rounded bg-white border border-rose-200 text-2xs font-mono">1</kbd>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRecallChoice('fuzzy')}
                    className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
                  >
                    <span>模糊</span>
                    <kbd className="px-1.5 py-0.2 rounded bg-white border border-amber-200 text-2xs font-mono">2</kbd>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRecallChoice('known')}
                    className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
                  >
                    <span>秒杀记住</span>
                    <kbd className="px-1.5 py-0.2 rounded bg-white/20 border border-white/30 text-2xs font-mono text-white">3</kbd>
                  </button>
                </div>
              )}

              {((gameMode === 'recall' && recallFeedback !== null) || (gameMode === 'quiz' && quizSelectedId !== null)) && !isStepLocked && (
                <button
                  type="button"
                  onClick={() => advanceStep(wrongPool, score, maxStreakInGame)}
                  className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <span>
                    {currentIdx + 1 < queue.length
                      ? '下一张卡片'
                      : wrongPool.length > 0
                      ? `进入错卡回炉强化 (${wrongPool.length} 张)`
                      : '查看本局通关战报'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                  <kbd className="px-1.5 py-0.2 rounded bg-white/20 border border-white/30 text-2xs font-mono">Space</kbd>
                </button>
              )}

              {gameMode === 'quiz' && quizSelectedId === null && (
                <div className="text-center text-2xs text-warm-500">
                  点击上方选项或按下键盘数字键 <kbd className="px-1.5 py-0.5 rounded bg-white border border-cream-300 font-mono">1</kbd> - <kbd className="px-1.5 py-0.5 rounded bg-white border border-cream-300 font-mono">{quizOptions.length}</kbd> 快速作答
                </div>
              )}

              {isStepLocked && (
                <div className="text-center text-xs font-bold text-emerald-600 py-2">
                  ✨ 漂亮！正在切入下一张卡片...
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== 阶段三：通关结算战报 ===== */}
        {phase === 'summary' && (
          <div className="flex-1 min-h-0 overflow-y-auto modal-scroll-contain p-4 sm:p-6 space-y-5">
            <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-50/90 via-white to-indigo-50/80 border border-cream-200 text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white font-black text-3xl flex items-center justify-center mx-auto shadow-md shadow-amber-500/20">
                {rankBadge}
              </div>
              <h3 className="text-lg font-bold text-warm-900">
                {Object.keys(sessionOutcomes).length >= initialTotal ? '本轮闪卡挑战通关！' : '本轮闪卡复盘结算'}
              </h3>
              <p className="text-xs text-warm-600">
                共抽取 <strong className="text-warm-900 tabular-nums">{initialTotal}</strong> 张 · 已作答{' '}
                <strong className="text-warm-900 tabular-nums">{Object.keys(sessionOutcomes).length}</strong> 张
                {reviewRound > 1 && ` · 经历 ${reviewRound - 1} 轮错卡回炉彻底清零`}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200">
                <div className="text-2xs text-warm-500">本局得分</div>
                <div className="text-2xl font-bold text-indigo-600 tabular-nums mt-0.5">{score}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200">
                <div className="text-2xs text-warm-500">最高连击</div>
                <div className="text-2xl font-bold text-orange-600 tabular-nums mt-0.5">{maxStreakInGame}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200">
                <div className="text-2xs text-warm-500">首遍秒杀率</div>
                <div className="text-2xl font-bold text-emerald-600 tabular-nums mt-0.5">{firstPassRate}%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200">
                <div className="text-2xs text-warm-500">本局用时</div>
                <div className="text-2xl font-bold text-warm-800 tabular-nums mt-0.5">{formatDuration(elapsedSec)}</div>
              </div>
            </div>

            {everWrongCards.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-warm-800 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-rose-500" />
                    <span>本局高频易忘错卡复盘 ({everWrongCards.length})</span>
                  </h4>
                  <span className="text-2xs text-warm-400">点击卡片可展开答案</span>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {everWrongCards.map(card => {
                    const expanded = Boolean(expandedSummaryIds[card.id])
                    return (
                      <div key={card.id} className="rounded-2xl border border-rose-200/70 bg-white overflow-hidden">
                        <div className="p-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedSummaryIds(prev => ({ ...prev, [card.id]: !prev[card.id] }))}
                            className="flex-1 text-left min-w-0 cursor-pointer"
                          >
                            <div className="text-xs font-bold text-warm-900 truncate">{card.title}</div>
                            <div className="text-2xs text-warm-500 mt-0.5">
                              {card.subject} · {getChapterLabel(card)}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStar(card)}
                            className={`p-1.5 rounded-lg border cursor-pointer shrink-0 ${
                              card.isForgotten
                                ? 'bg-amber-50 border-amber-200 text-amber-500'
                                : 'bg-cream-50 border-cream-200 text-warm-400'
                            }`}
                            title={card.isForgotten ? '已标易忘' : '标为易忘'}
                          >
                            <Star className={`w-3.5 h-3.5 ${card.isForgotten ? 'fill-amber-500' : ''}`} />
                          </button>
                        </div>

                        {expanded && (
                          <div className="p-3 pt-2 border-t border-cream-100 bg-cream-50/50 text-xs text-warm-700 space-y-2">
                            <MarkdownRenderer content={card.back} />
                            {card.mnemonic && (
                              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-2xs">
                                <MarkdownRenderer content={card.mnemonic} inline />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* 本局全部挑战卡片作答明细复盘（即便全对也能复盘回看） */}
            {sessionDeck.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-warm-800 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-500" />
                    <span>本局挑战卡片复盘清单 ({sessionDeck.length})</span>
                  </h4>
                  <span className="text-2xs text-warm-400">点击任意题目可核对解析与记忆口诀</span>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {sessionDeck.map((card, idx) => {
                    const key = `all-${card.id}`
                    const expanded = Boolean(expandedSummaryIds[key])
                    const isFirstPassOk = firstPassCorrectIds.has(card.id)
                    const wasWrong = everWrongCards.some(w => w.id === card.id)
                    const latestOutcome = sessionOutcomes[card.id]
                    const statusBadge = isFirstPassOk
                      ? { text: '首遍秒杀', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200/80' }
                      : wasWrong && latestOutcome === 'known'
                      ? { text: '回炉攻克', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200/80' }
                      : wasWrong
                      ? { text: '需重点强化', cls: 'bg-rose-50 text-rose-700 border-rose-200/80' }
                      : { text: '未作答', cls: 'bg-slate-100 text-slate-500 border-slate-200' }

                    return (
                      <div key={card.id} className="rounded-2xl border border-cream-200 bg-white overflow-hidden">
                        <div className="p-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedSummaryIds(prev => ({ ...prev, [key]: !prev[key] }))}
                            className="flex-1 text-left min-w-0 cursor-pointer flex items-center gap-2"
                          >
                            <span className="text-2xs font-mono text-warm-400 shrink-0 w-5">{idx + 1}.</span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-warm-900 truncate">{card.title}</div>
                              <div className="text-2xs text-warm-500 mt-0.5 truncate">
                                {card.subject} · {getChapterLabel(card)}
                              </div>
                            </div>
                          </button>

                          <span className={`px-2 py-0.5 rounded-full border text-2xs font-semibold shrink-0 ${statusBadge.cls}`}>
                            {statusBadge.text}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleToggleStar(card)}
                            className={`p-1.5 rounded-lg border cursor-pointer shrink-0 ${
                              card.isForgotten
                                ? 'bg-amber-50 border-amber-200 text-amber-500'
                                : 'bg-cream-50 border-cream-200 text-warm-400'
                            }`}
                            title={card.isForgotten ? '已标易忘' : '标为易忘'}
                          >
                            <Star className={`w-3.5 h-3.5 ${card.isForgotten ? 'fill-amber-500' : ''}`} />
                          </button>
                        </div>

                        {expanded && (
                          <div className="p-3 pt-2 border-t border-cream-100 bg-cream-50/50 text-xs text-warm-700 space-y-2">
                            <div className="text-2xs font-semibold text-warm-500">
                              问题：<MarkdownRenderer content={card.front} inline />
                            </div>
                            <MarkdownRenderer content={card.back} />
                            {card.mnemonic && (
                              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-2xs">
                                <MarkdownRenderer content={card.mnemonic} inline />
                              </div>
                            )}
                            {card.pitfall && (
                              <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-2xs">
                                <MarkdownRenderer content={card.pitfall} inline />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== 底部固定主操作栏（大厅 / 结算） ===== */}
        {phase === 'setup' && (
          <div className="px-4 sm:px-6 py-3.5 border-t border-cream-200 bg-cream-50/90 flex items-center justify-between gap-3 shrink-0">
            <div className="text-xs text-warm-500 hidden sm:block">
              {drawScope === 'subject' && `已选 ${selectedSubjects.length} 个科目`}
              {drawScope === 'chapter' && `已选 ${selectedChapters.length} 个章节`}
              {drawScope === 'random' && '全库随机盲抽'}
              {' · '}
              {gameMode === 'recall' ? '速认闯关' : '四选一速答'}
            </div>

            <button
              type="button"
              disabled={targetDrawCount === 0 || (gameMode === 'quiz' && cards.length < 2)}
              onClick={handleStartFromSetup}
              className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold shadow-sm shadow-amber-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>
                {targetDrawCount > 0 ? `抽取 ${targetDrawCount} 张开始闯关` : '当前范围暂无可抽卡片'}
              </span>
            </button>
          </div>
        )}

        {phase === 'summary' && (
          <div className="px-4 sm:px-6 py-3.5 border-t border-cream-200 bg-cream-50/90 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="px-4 py-2 rounded-xl border border-cream-300 bg-white text-warm-700 hover:bg-cream-100 text-xs font-semibold cursor-pointer"
            >
              返回抽卡大厅
            </button>
            {everWrongCards.length > 0 && (
              <button
                type="button"
                onClick={() => startGameWithDeck(shuffleArray(everWrongCards), gameMode)}
                className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold cursor-pointer"
              >
                只重练本局错卡 ({everWrongCards.length})
              </button>
            )}
            <button
              type="button"
              onClick={handleStartFromSetup}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>再来一局</span>
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

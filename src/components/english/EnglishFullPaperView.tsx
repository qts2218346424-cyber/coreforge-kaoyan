import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getAuthHeaders } from '../../services/auth'
import {
  clearQuizProgressFromStorage,
  loadSavedQuizProgress,
  saveQuizProgressToStorage,
  type QuizProgressRecord,
} from '../../features/quiz/utils/quizSessionPersistence'
import {
  Clock,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Layers,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  HelpCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  Calendar,
  History,
  Trash2,
  X,
  AlertTriangle,
  LogOut,
  Save,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
} from 'lucide-react'
import { useEnglishPassageTranslation } from '../../hooks/useEnglishPassageTranslation'
import {
  ENGLISH_FULL_EXAM_PAPERS,
  ENGLISH_CLOZE_BANK,
  ENGLISH_READING_BANK,
  ENGLISH_NEW_TYPE_BANK,
  ENGLISH_TRANSLATION_BANK,
  type EnglishFullPaper,
  type EnglishExamCategory,
} from '../../data/englishPracticeData'
import { ALL_ENGLISH_REAL_PAPERS } from '../../data/examPapers'
import type { ExamPaper, ExamPaperQuestion } from '../../data/examPapers/types'
import {
  parseOrderingInfo,
  splitPassageText,
  stripDuplicatedQuestionLists,
  collectUnderlinedSegments,
  isNewTypeQuestion,
  isTranslationQuestion,
  NEWTYPE_PASSAGE_IDS,
} from '../../data/englishPassageUtils'
import MarkedPassageText from './MarkedPassageText'
import OrderingChainStrip from './OrderingChainStrip'
import QuestionStemBlock from './QuestionStemBlock'
import MarkdownRenderer from '../MarkdownRenderer'
import EnglishClozeViewer from './EnglishClozeViewer'
import EnglishReadingViewer from './EnglishReadingViewer'
import EnglishNewTypeViewer from './EnglishNewTypeViewer'
import EnglishTranslationViewer from './EnglishTranslationViewer'
import WordLookupPopover, { useEnglishWordLookup } from './WordLookupPopover'

interface EnglishFullPaperViewProps {
  onGoToEssayGrading?: () => void
  onGoToPractice?: () => void
}

type SectionKey = 'cloze' | 'reading' | 'new_type' | 'translation' | 'writing'
type PaperKind = 'modular' | 'full_raw'
type FontScale = 'sm' | 'md' | 'lg'

function getRemainingSecondsFromRecord(
  rec: QuizProgressRecord | null,
  defaultDurationSec: number
): number {
  if (!rec) return defaultDurationSec
  return Math.max(0, defaultDurationSec - (rec.timeElapsed || 0))
}

function hasMeaningfulDraft(
  draft: QuizProgressRecord | null,
  defaultDurationSec: number
): boolean {
  if (!draft || !draft.englishMeta?.paperId) return false
  const answeredCount = Object.keys(draft.answers || {}).filter((k) =>
    Boolean(draft.answers[k]?.trim())
  ).length
  return (
    answeredCount > 0 ||
    (draft.currentIndex || 0) > 0 ||
    (defaultDurationSec > 0 && (draft.timeElapsed || 0) > 5) ||
    Boolean(draft.englishMeta.rawIsSubmitted)
  )
}

function formatRelativeDateTime(ts: number): string {
  try {
    const d = new Date(ts)
    const pad = (n: number) => n.toString().padStart(2, '0')
    return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`
  } catch {
    return '最近'
  }
}

interface DisplayPaperItem {
  id: string
  year: number
  kind: PaperKind
  examType: EnglishExamCategory
  categoryLabel: string
  title: string
  subtitle: string
  totalScore: number
  durationMinutes: number
  hotTopics: string[]
  avgScoreDesc?: string
  modularPaper?: EnglishFullPaper
  rawPaper?: ExamPaper
}

interface ParsedRawPassageResult {
  hasPassage: boolean
  passageText: string
  passageKey: string
  cleanStem: string
  isClozeStyle: boolean
  /** 篇章标题（如 "Text 1"），栏头单独展示，不拼进正文 */
  passageTitle: string
}

/**
 * 自动检测并剥离全国统考原卷题目中的 ```text ... ``` 英文篇章代码块（或扩展 passage 字段）
 */
function parseRawQuestionPassage(
  q: ExamPaperQuestion | undefined,
  allQuestions: ExamPaperQuestion[]
): ParsedRawPassageResult {
  if (!q) {
    return {
      hasPassage: false,
      passageText: '',
      passageKey: '',
      cleanStem: '',
      isClozeStyle: false,
      passageTitle: '',
    }
  }

  const explicitPassage = typeof (q as any).passage === 'string' ? (q as any).passage.trim() : ''
  const passageTitle =
    typeof (q as any).passageTitle === 'string' ? (q as any).passageTitle.trim() : ''
  const codeBlockRegex = /(?:\*\*(?:篇章语境|篇章节选|阅读原文|文章原文)\*\*[：:\s]*)?```(?:text|en|markdown)?\s*([\s\S]*?)```/i
  const match = q.question.match(codeBlockRegex)

  let extractedPassage = explicitPassage || (match ? match[1].trim() : '')
  let cleanStem = q.question

  if (match) {
    cleanStem = q.question
      .replace(codeBlockRegex, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  } else if (!extractedPassage && q.chapter) {
    // 若同章节相邻小题带有共享篇章代码块，智能回溯复用
    const siblingWithBlock = allQuestions.find(
      (item) =>
        item.sectionName === q.sectionName &&
        item.chapter === q.chapter &&
        codeBlockRegex.test(item.question)
    )
    const sibMatch = siblingWithBlock?.question.match(codeBlockRegex)
    if (sibMatch) {
      extractedPassage = sibMatch[1].trim()
    }
  }

  if (!extractedPassage) {
    return {
      hasPassage: false,
      passageText: '',
      passageKey: '',
      cleanStem: q.question,
      isClozeStyle: false,
      passageTitle: '',
    }
  }

  // 移除首行冗余重复的【2010 考研英语一...】题头提示，使右侧题干聚焦干脆
  const stemWithoutRedundantTitle = cleanStem
    .replace(/^【[^】]+】\s*/, '')
    .replace(/^\*\*题干\*\*[：:\s]*/i, '')
    .trim()

  const isClozeStyle = /\[\d+\]/.test(extractedPassage)
  const passageKey = `${q.sectionName}::${extractedPassage.slice(0, 120)}`

  return {
    hasPassage: true,
    passageText: extractedPassage,
    passageKey,
    cleanStem: stemWithoutRedundantTitle || cleanStem,
    isClozeStyle,
    passageTitle,
  }
}

export default function EnglishFullPaperView({
  onGoToEssayGrading,
  onGoToPractice,
}: EnglishFullPaperViewProps) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const autoRestoredRef = useRef<string | null>(null)
  const allPapers = useMemo<DisplayPaperItem[]>(() => {
    const list: DisplayPaperItem[] = []
    const coveredRealKeys = new Set(
      ALL_ENGLISH_REAL_PAPERS.map(
        (p) => `${p.category === '英语二' ? 'english_2' : 'english_1'}::${p.year}`
      )
    )

    for (const p of ENGLISH_FULL_EXAM_PAPERS) {
      if (coveredRealKeys.has(`${p.examType}::${p.year}`)) continue
      list.push({
        id: p.id,
        year: p.year,
        kind: 'modular',
        examType: p.examType,
        categoryLabel: p.examType === 'english_1' ? '英语(一)' : '英语(二)',
        title: p.title,
        subtitle: p.subtitle,
        totalScore: p.totalScore,
        durationMinutes: p.durationMinutes,
        hotTopics: p.hotTopics,
        avgScoreDesc: `全国历年平均分: ${p.avgNationalScore} 分`,
        modularPaper: p,
      })
    }

    for (const p of ALL_ENGLISH_REAL_PAPERS) {
      const isEnglish2 = p.category === '英语二'
      list.push({
        id: p.id,
        year: p.year,
        kind: 'full_raw',
        examType: isEnglish2 ? 'english_2' : 'english_1',
        categoryLabel: `${isEnglish2 ? '英语(二)' : '英语(一)'} 全国统考原卷${p.isRecalled ? '（回忆版）' : ''}`,
        title: p.title,
        subtitle: p.subtitle || `${p.year} 年全国硕士研究生统一命题官方真实原卷`,
        totalScore: p.totalScore,
        durationMinutes: p.durationMinutes,
        hotTopics: ['全国统考原卷', '完形填空', '阅读理解', '新题型', '翻译', '写作'],
        avgScoreDesc: `共 ${p.questions.length} 题，含答案与解析`,
        rawPaper: p,
      })
    }

    return list.sort((a, b) => b.year - a.year)
  }, [])

  const [examTypeFilter, setExamTypeFilter] = useState<EnglishExamCategory | 'all'>('all')
  const [yearFilter, setYearFilter] = useState<string>('all')
  const [paperSearch, setPaperSearch] = useState<string>('')
  const [isPaperListExpanded, setIsPaperListExpanded] = useState<boolean>(false)
  const [draftVersion, setDraftVersion] = useState<number>(0)

  const availableYears = useMemo(() => {
    const ys = Array.from(new Set(allPapers.map((p) => p.year))).sort((a, b) => b - a)
    return ys
  }, [allPapers])

  const filteredPaperList = useMemo(() => {
    const kw = paperSearch.trim().toLowerCase()
    return allPapers.filter((p) => {
      if (
        examTypeFilter !== 'all' &&
        p.examType !== examTypeFilter &&
        p.examType !== 'both'
      ) {
        return false
      }
      if (yearFilter !== 'all' && String(p.year) !== yearFilter) {
        return false
      }
      if (kw) {
        const hay = `${p.year} ${p.title} ${p.categoryLabel} ${p.subtitle} ${p.hotTopics.join(' ')}`.toLowerCase()
        if (!hay.includes(kw)) return false
      }
      return true
    })
  }, [allPapers, examTypeFilter, yearFilter, paperSearch])

  const hasActiveFilters =
    examTypeFilter !== 'all' || yearFilter !== 'all' || Boolean(paperSearch.trim())

  const visiblePaperList = useMemo(() => {
    if (isPaperListExpanded || hasActiveFilters) return filteredPaperList
    return filteredPaperList.slice(0, 4)
  }, [filteredPaperList, isPaperListExpanded, hasActiveFilters])

  const [selectedPaperId, setSelectedPaperId] = useState<string>(allPapers[0]?.id || '')

  const currentPaper = useMemo(() => {
    return allPapers.find((p) => p.id === selectedPaperId) || allPapers[0]
  }, [allPapers, selectedPaperId])

  const [isExamMode, setIsExamMode] = useState<boolean>(false)
  const [showRawBilingual, setShowRawBilingual] = useState<boolean>(false)
  const [timerSeconds, setTimerSeconds] = useState<number>(180 * 60)
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false)
  const [fontScale, setFontScale] = useState<FontScale>('md')

  // 断点续考 / 重新开始 选择弹窗状态
  const [resumeChoiceModalOpen, setResumeChoiceModalOpen] = useState<boolean>(false)
  const [pendingStartModularSection, setPendingStartModularSection] =
    useState<SectionKey | null>(null)
  const [pendingDraftInfo, setPendingDraftInfo] = useState<QuizProgressRecord | null>(null)
  // 内置退出模考确认 & 交卷二次确认弹窗（彻底规避 WebView 屏蔽 window.confirm）
  const [exitConfirmModalOpen, setExitConfirmModalOpen] = useState<boolean>(false)
  const [submitConfirmModalOpen, setSubmitConfirmModalOpen] = useState<boolean>(false)

  // ── 模块化套卷状态 ───────────────────────────────────────────
  const [activeModularSection, setActiveModularSection] = useState<SectionKey>('cloze')
  const [activeReadingIndex, setActiveReadingIndex] = useState<number>(0)

  const activeModularPaper = currentPaper?.modularPaper || ENGLISH_FULL_EXAM_PAPERS[0]
  const clozeExam = useMemo(() => {
    return (
      ENGLISH_CLOZE_BANK.find((c) => c.id === activeModularPaper.clozeId) ||
      ENGLISH_CLOZE_BANK[0]
    )
  }, [activeModularPaper.clozeId])

  const readingExams = useMemo(() => {
    return ENGLISH_READING_BANK.filter((r) => activeModularPaper.readingIds.includes(r.id))
  }, [activeModularPaper.readingIds])

  const newTypeExam = useMemo(() => {
    return (
      ENGLISH_NEW_TYPE_BANK.find((n) => n.id === activeModularPaper.newTypeId) ||
      ENGLISH_NEW_TYPE_BANK[0]
    )
  }, [activeModularPaper.newTypeId])

  const translationExam = useMemo(() => {
    return (
      ENGLISH_TRANSLATION_BANK.find((t) => t.id === activeModularPaper.translationId) ||
      ENGLISH_TRANSLATION_BANK[0]
    )
  }, [activeModularPaper.translationId])

  // ── 统考原卷状态 ─────────────────────────────────────────────
  const rawPaperQuestions = useMemo<ExamPaperQuestion[]>(() => {
    const paper = currentPaper?.rawPaper
    if (!paper) return []
    if (!paper.passages?.length) return paper.questions
    // 篇章只在试卷中存一份，这里按 passageId 挂到题目上，供左侧原文栏显示
    // 标题不再拼进正文（否则 "Text 1" 会被当作第一段），标题单独挂在 passageTitle 上由栏头展示
    // 新题型篇章里重复拼接的左栏人名 / 右栏选项剥掉（题目区已有），避免显示成多余段落
    const passageById = new Map(
      paper.passages.map((ps) => {
        if (!NEWTYPE_PASSAGE_IDS.includes(String(ps.id).toLowerCase())) return [ps.id, ps]
        const qs = paper.questions.filter((q) => q.passageId === ps.id)
        return [ps.id, { ...ps, text: stripDuplicatedQuestionLists(ps.text, qs) }]
      }),
    )
    return paper.questions.map((q) => {
      const ps = q.passageId ? passageById.get(q.passageId) : undefined
      if (!ps) return q
      return { ...q, passage: ps.text, passageTitle: ps.title || '' } as ExamPaperQuestion
    })
  }, [currentPaper])

  const [rawQuestionIndex, setRawQuestionIndex] = useState<number>(0)
  const [rawUserAnswers, setRawUserAnswers] = useState<Record<string, string>>({})
  const [rawShowExplanations, setRawShowExplanations] = useState<Record<string, boolean>>({})
  const [rawIsSubmitted, setRawIsSubmitted] = useState<boolean>(false)
  const [rawSectionFilter, setRawSectionFilter] = useState<string>('all')
  const [rawMatrixExpanded, setRawMatrixExpanded] = useState<boolean>(false)

  // 左侧独立篇章滚动容器引用（切换同篇小题时保持滚动位置不跳动！）
  const passageScrollRef = useRef<HTMLDivElement | null>(null)
  const lastPassageKeyRef = useRef<string>('')

  const {
    lookupState,
    closeLookup,
    handleWordLookupClick,
    handleWordLookupDoubleClick,
  } = useEnglishWordLookup({ disabled: isExamMode && !rawIsSubmitted })

  const displayedRawQuestions = useMemo(() => {
    if (rawSectionFilter === 'all') return rawPaperQuestions
    return rawPaperQuestions.filter((q) => q.sectionName === rawSectionFilter)
  }, [rawPaperQuestions, rawSectionFilter])

  const currentRawQ = displayedRawQuestions[rawQuestionIndex] || displayedRawQuestions[0]

  // 解析当前原卷题是否携带共享阅读/完形篇章
  const parsedRaw = useMemo(() => {
    return parseRawQuestionPassage(currentRawQ, rawPaperQuestions)
  }, [currentRawQ, rawPaperQuestions])

  // 找出共享同一篇原文的所有关联题（如第 21~25 题，或完形 1~20 题）
  const samePassageGroup = useMemo(() => {
    if (!parsedRaw.hasPassage) return []
    return displayedRawQuestions
      .map((q, idx) => ({
        q,
        idx,
        parsed: parseRawQuestionPassage(q, rawPaperQuestions),
      }))
      .filter((entry) => entry.parsed.passageKey === parsedRaw.passageKey)
  }, [displayedRawQuestions, parsedRaw.hasPassage, parsedRaw.passageKey, rawPaperQuestions])

  // 仅当真正切换到另一篇不同文章（passageKey 变化）时才重置左侧阅读栏滚动条，同篇切题绝对保持原位！
  useEffect(() => {
    if (parsedRaw.hasPassage && parsedRaw.passageKey !== lastPassageKeyRef.current) {
      lastPassageKeyRef.current = parsedRaw.passageKey
      if (passageScrollRef.current) {
        passageScrollRef.current.scrollTop = 0
      }
    }
  }, [parsedRaw.hasPassage, parsedRaw.passageKey])

  // 排序题：从当前篇章 Directions 句 + 文末排序链解析预给段与顺序链（7 卷排序卷）
  const rawOrdering = useMemo(() => {
    if (!parsedRaw.hasPassage) return null
    return parseOrderingInfo(
      parsedRaw.passageText,
      samePassageGroup.map((entry) => entry.q)
    )
  }, [parsedRaw.hasPassage, parsedRaw.passageText, samePassageGroup])

  // 计算原卷答题统计
  const rawStats = useMemo(() => {
    let answered = 0
    let correct = 0
    let earnedScore = 0

    for (const q of rawPaperQuestions) {
      const userAns = rawUserAnswers[q.id]?.trim().toUpperCase()
      if (userAns) {
        answered++
        if (q.type === 'choice' && userAns === q.correctAnswer?.trim().toUpperCase()) {
          correct++
          earnedScore += q.score || 0
        }
      }
    }

    const totalChoice = rawPaperQuestions.filter((q) => q.type === 'choice').length
    return {
      total: rawPaperQuestions.length,
      totalChoice,
      answered,
      correct,
      earnedScore: Number(earnedScore.toFixed(1)),
      percentage: totalChoice > 0 ? Math.round((correct / totalChoice) * 100) : 0,
    }
  }, [rawPaperQuestions, rawUserAnswers])

  const rawAnsweredCount = useMemo(
    () => rawPaperQuestions.filter((q) => Boolean(rawUserAnswers[q.id]?.trim())).length,
    [rawPaperQuestions, rawUserAnswers]
  )

  const isSubmittedLock = currentPaper?.kind === 'full_raw' && rawIsSubmitted

  // 倒计时计时器（全卷交卷复盘后强制停表锁定）
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null
    if (isExamMode && isTimerRunning && !isSubmittedLock && timerSeconds > 0) {
      timer = setInterval(() => {
        setTimerSeconds((prev) => Math.max(0, prev - 1))
      }, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [isExamMode, isTimerRunning, isSubmittedLock, timerSeconds])

  // 进入全屏模考界面时锁定底层页面滚动
  useEffect(() => {
    if (!isExamMode) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isExamMode])

  const latestTimerRef = useRef<number>(timerSeconds)
  useEffect(() => {
    latestTimerRef.current = timerSeconds
  }, [timerSeconds])

  const persistCurrentDraft = useCallback(
    (overrideTimerSeconds?: number, options?: { isActiveSession?: boolean }) => {
      if (!currentPaper?.id) return
      const defaultDurationSec = (currentPaper.durationMinutes || 180) * 60
      const remainingSec =
        typeof overrideTimerSeconds === 'number'
          ? overrideTimerSeconds
          : latestTimerRef.current
      const timeElapsed = Math.max(0, defaultDurationSec - remainingSec)
      const totalCount =
        currentPaper.kind === 'full_raw' ? rawPaperQuestions.length || 52 : 52

      saveQuizProgressToStorage(
        {
          id: `english-paper-${currentPaper.id}`,
          title: currentPaper.title,
          mode: 'exam',
          categoryType: 'paper',
          workspace: 'english',
          workspaceRoute: '/english',
          isActiveSession: options?.isActiveSession ?? !rawIsSubmitted,
          questions: [],
          totalQuestions: totalCount,
          currentIndex: rawQuestionIndex,
          answers: rawUserAnswers,
          timeElapsed,
          timerMode: 'countdown',
          timeLimitMinutes: currentPaper.durationMinutes || 180,
          bookmarkedIds: [],
          errorReasons: {},
          scratchpads: {},
          activePaperContext: null,
          activeTopicLabel: currentPaper.categoryLabel,
          englishMeta: {
            paperId: currentPaper.id,
            paperKind: currentPaper.kind,
            rawSectionFilter,
            rawIsSubmitted,
            activeModularSection,
            activeReadingIndex,
          },
          updatedAt: Date.now(),
        },
        'english'
      )
      setDraftVersion((v) => v + 1)
    },
    [
      currentPaper?.id,
      currentPaper?.title,
      currentPaper?.durationMinutes,
      currentPaper?.kind,
      currentPaper?.categoryLabel,
      rawPaperQuestions.length,
      rawUserAnswers,
      rawQuestionIndex,
      rawSectionFilter,
      rawIsSubmitted,
      activeModularSection,
      activeReadingIndex,
    ]
  )

  // 做题状态变化时自动暂存到统一会话持久化（已交卷复盘态不再写活跃草稿）
  useEffect(() => {
    if (!isExamMode || !currentPaper?.id || rawIsSubmitted) return
    persistCurrentDraft(undefined, { isActiveSession: true })
  }, [isExamMode, currentPaper?.id, rawIsSubmitted, persistCurrentDraft])

  // 倒计时每 5 秒同步一次剩余时间
  useEffect(() => {
    if (!isExamMode || !currentPaper?.id || rawIsSubmitted) return
    if (timerSeconds % 5 === 0) {
      persistCurrentDraft(timerSeconds, { isActiveSession: true })
    }
  }, [isExamMode, timerSeconds, currentPaper?.id, rawIsSubmitted, persistCurrentDraft])

  const savedEnglishProgress = useMemo(() => {
    void draftVersion
    return loadSavedQuizProgress('english')
  }, [draftVersion])

  const currentPaperDraft = useMemo(() => {
    if (!currentPaper?.id || !savedEnglishProgress) return null
    if (savedEnglishProgress.englishMeta?.paperId !== currentPaper.id) return null
    const defaultSec = (currentPaper.durationMinutes || 180) * 60
    return hasMeaningfulDraft(savedEnglishProgress, defaultSec) ? savedEnglishProgress : null
  }, [currentPaper?.id, currentPaper?.durationMinutes, savedEnglishProgress])

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const resetLocalPaperViewState = useCallback(() => {
    setRawUserAnswers({})
    setRawQuestionIndex(0)
    setRawSectionFilter('all')
    setRawShowExplanations({})
    setRawIsSubmitted(false)
    setRawMatrixExpanded(false)
    setActiveModularSection('cloze')
    setActiveReadingIndex(0)
  }, [])

  const restoreProgressIntoSession = useCallback(
    (target: QuizProgressRecord, targetModularSection?: SectionKey) => {
      const paperId = target.englishMeta?.paperId
      if (!paperId) return
      const matchedPaper = allPapers.find((p) => p.id === paperId)
      if (!matchedPaper) return

      const totalSec = (matchedPaper.durationMinutes || 180) * 60
      const wasSubmitted = Boolean(target.englishMeta?.rawIsSubmitted)
      setSelectedPaperId(matchedPaper.id)
      setRawUserAnswers(target.answers || {})
      setRawQuestionIndex(target.currentIndex || 0)
      setRawSectionFilter(target.englishMeta?.rawSectionFilter || 'all')
      setRawIsSubmitted(wasSubmitted)
      setRawShowExplanations({})
      setActiveModularSection(
        targetModularSection || target.englishMeta?.activeModularSection || 'cloze'
      )
      setActiveReadingIndex(target.englishMeta?.activeReadingIndex || 0)
      setTimerSeconds(getRemainingSecondsFromRecord(target, totalSec))
      setIsExamMode(true)
      setIsTimerRunning(!wasSubmitted)
    },
    [allPapers]
  )

  // 刷新页面或从侧边栏/顶栏点击「继续刷题」返回时，自动恢复未退出的活跃英语模考现场
  useEffect(() => {
    const resumeParam = searchParams.get('resume') === '1'
    const restoreSig = resumeParam ? '1' : '0'
    if (autoRestoredRef.current === restoreSig && !resumeParam) return

    const existing = loadSavedQuizProgress('english')
    if (existing && existing.englishMeta?.paperId && (resumeParam || existing.isActiveSession)) {
      autoRestoredRef.current = restoreSig
      restoreProgressIntoSession(existing)
      if (resumeParam) {
        navigate('/english?tab=papers', { replace: true })
      }
    } else {
      autoRestoredRef.current = restoreSig
    }
  }, [searchParams, restoreProgressIntoSession, navigate])

  const enterFreshExam = useCallback(
    (targetModularSection?: SectionKey) => {
      resetLocalPaperViewState()
      if (targetModularSection) {
        setActiveModularSection(targetModularSection)
      }
      setTimerSeconds((currentPaper?.durationMinutes || 180) * 60)
      setIsExamMode(true)
      setIsTimerRunning(true)
    },
    [currentPaper?.durationMinutes, resetLocalPaperViewState]
  )

  const handleStartExam = (targetModularSection?: SectionKey) => {
    if (!currentPaper?.id) return
    const defaultDurationSec = (currentPaper.durationMinutes || 180) * 60
    const saved = loadSavedQuizProgress('english')
    if (
      saved &&
      saved.englishMeta?.paperId === currentPaper.id &&
      hasMeaningfulDraft(saved, defaultDurationSec)
    ) {
      setPendingDraftInfo(saved)
      setPendingStartModularSection(targetModularSection || null)
      setResumeChoiceModalOpen(true)
      return
    }
    enterFreshExam(targetModularSection)
  }

  const handleResumePreviousExam = () => {
    if (!pendingDraftInfo) return
    restoreProgressIntoSession(pendingDraftInfo, pendingStartModularSection || undefined)
    setResumeChoiceModalOpen(false)
    setPendingDraftInfo(null)
    setPendingStartModularSection(null)
  }

  const handleRestartFreshExam = () => {
    clearQuizProgressFromStorage('english')
    setDraftVersion((v) => v + 1)
    const targetSec = pendingStartModularSection || undefined
    setResumeChoiceModalOpen(false)
    setPendingDraftInfo(null)
    setPendingStartModularSection(null)
    enterFreshExam(targetSec)
  }

  const handleExitWithOption = useCallback(
    (option: 'save' | 'clear', goToPractice?: boolean) => {
      if (option === 'save' && !rawIsSubmitted) {
        persistCurrentDraft(timerSeconds, { isActiveSession: false })
      } else {
        clearQuizProgressFromStorage('english')
        if (option === 'clear') {
          resetLocalPaperViewState()
        }
      }
      setDraftVersion((v) => v + 1)
      setExitConfirmModalOpen(false)
      setSubmitConfirmModalOpen(false)
      setIsExamMode(false)
      setIsTimerRunning(false)
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
      if (goToPractice && onGoToPractice) {
        onGoToPractice()
      }
    },
    [
      rawIsSubmitted,
      persistCurrentDraft,
      timerSeconds,
      resetLocalPaperViewState,
      onGoToPractice,
    ]
  )

  const handleExitExam = () => {
    const canClearDirectly =
      currentPaper?.kind === 'full_raw' && (rawIsSubmitted || rawAnsweredCount === 0)
    if (canClearDirectly) {
      handleExitWithOption('clear', false)
      return
    }
    setExitConfirmModalOpen(true)
  }

  const handleConfirmSubmitRawPaper = async () => {
    setRawIsSubmitted(true)
    setIsTimerRunning(false)
    setSubmitConfirmModalOpen(false)
    clearQuizProgressFromStorage('english')
    setDraftVersion((v) => v + 1)

    if (!currentPaper || currentPaper.kind !== 'full_raw') return
    const totalSec = (currentPaper.durationMinutes || 180) * 60
    const timeTaken = Math.max(1, totalSec - timerSeconds)
    const objectiveQuestions = rawPaperQuestions.filter((q) => q.type === 'choice')
    if (objectiveQuestions.length === 0) return

    const objectiveAnswers: Record<string, string> = {}
    for (const q of objectiveQuestions) {
      if (rawUserAnswers[q.id]?.trim()) {
        objectiveAnswers[q.id] = rawUserAnswers[q.id].trim()
      }
    }

    try {
      const resp = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          mode: 'exam',
          answers: objectiveAnswers,
          questions: objectiveQuestions.map((q) => ({
            id: q.id,
            domain: 'english',
            subject:
              q.sectionName ||
              (currentPaper.examType === 'english_2' ? '考研英语二' : '考研英语一'),
            chapter: q.chapter || currentPaper.title,
            type: q.type,
            difficulty: q.difficulty || '真题',
            passage: (q as any).passage,
            question: q.question,
            options: q.options,
            answer: q.correctAnswer || '',
            explanation: q.explanation || '',
            tags: [
              currentPaper.categoryLabel,
              q.sectionName || '英语真题',
              `${currentPaper.year}年`,
            ],
          })),
          timeTaken,
        }),
      })
      if (resp.ok) {
        window.dispatchEvent(new CustomEvent('daily-errors-updated'))
      }
    } catch {
      // 离线或接口异常时保留前端即时交卷复盘
    }
  }

  const handleSelectRawChoice = (questionId: string, optKey: string) => {
    setRawUserAnswers((prev) => ({
      ...prev,
      [questionId]: optKey,
    }))
  }

  const typographyClass =
    fontScale === 'sm'
      ? 'font-serif text-[14.5px] sm:text-[15.5px] leading-[1.82] tracking-[0.01em]'
      : fontScale === 'lg'
      ? 'font-serif text-[17px] sm:text-[18px] leading-[1.94] tracking-[0.012em]'
      : 'font-serif text-[15.5px] sm:text-[16.5px] leading-[1.88] tracking-[0.01em]'

  // 翻译题 (46)~(50) 待译原句，用于在原文中定位并加下划线
  const underlineSegments = useMemo(
    () => collectUnderlinedSegments(rawPaperQuestions),
    [rawPaperQuestions]
  )

  const splitRawPassage = useMemo(
    () => (parsedRaw.hasPassage ? splitPassageText(parsedRaw.passageText) : null),
    [parsedRaw.hasPassage, parsedRaw.passageText]
  )

  const rawPassageSegments = useMemo(
    () => splitRawPassage?.paragraphs || [],
    [splitRawPassage]
  )

  const canShowRawTranslation = !isExamMode || rawIsSubmitted
  const {
    translations: rawPassageTranslations,
    isTranslating: isTranslatingRawPassage,
    error: rawPassageTransError,
    retry: retryRawPassageTrans,
  } = useEnglishPassageTranslation({
    segments: rawPassageSegments,
    enabled: Boolean(showRawBilingual && canShowRawTranslation && rawPassageSegments.length > 0),
  })

  // 渲染原卷左侧独立篇章段落（支持完形 [1]~[20] 交互跳题或传统阅读自然段标号）
  const renderedRawPassageParagraphs = useMemo(() => {
    if (!parsedRaw.hasPassage || !splitRawPassage) return null
    // 段落切分只按空行切（共用 splitPassageText）；开头的 Directions 行与
    // 排序卷文末附加行从正文剥离，分别作指令条与脚注展示
    const { instruction, paragraphs, footnote } = splitRawPassage

    // 新题型 / 翻译篇章：(41)~(50) 标记可点击，翻译划线句按原卷加下划线
    const useMarks = Boolean(
      currentRawQ && (isNewTypeQuestion(currentRawQ) || isTranslationQuestion(currentRawQ)),
    )
    const jumpTo = (num: number) => {
      const idx = displayedRawQuestions.findIndex((item) => item.paperQuestionNumber === num)
      if (idx >= 0) setRawQuestionIndex(idx)
    }

    const paragraphNodes = paragraphs.map((paraText, pIdx) => {
      const rawZhText = (rawPassageTranslations[pIdx] || '').trim()
      const zhBlock =
        showRawBilingual && canShowRawTranslation ? (
          rawZhText ? (
            <p className="font-sans text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l-2 border-indigo-300 dark:border-indigo-700 mt-1.5">
              {rawZhText}
            </p>
          ) : isTranslatingRawPassage ? (
            <p className="font-sans text-xs text-indigo-600/80 dark:text-indigo-300/80 leading-relaxed pl-3 border-l-2 border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 mt-1.5">
              <Loader2 className="w-3 h-3 animate-spin shrink-0" />
              <span>正在精译本段中文对照...</span>
            </p>
          ) : (
            <div className="font-sans text-xs text-rose-600 dark:text-rose-400 leading-relaxed pl-3 border-l-2 border-rose-200 dark:border-rose-800 flex items-center justify-between gap-2 mt-1.5">
              <span>{rawPassageTransError || '译文生成受限，请重试'}</span>
              <button
                type="button"
                onClick={retryRawPassageTrans}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3 h-3" />
                <span>重试</span>
              </button>
            </div>
          )
        ) : null

      if (!parsedRaw.isClozeStyle) {
        return (
          <div
            key={pIdx}
            className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1.5"
          >
            <div className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
              PARAGRAPH {pIdx + 1}
            </div>
            <p className="text-slate-800 dark:text-slate-100 indent-6 select-text cursor-text">
              {useMarks ? (
                <MarkedPassageText
                  text={paraText}
                  segments={underlineSegments}
                  activeNum={currentRawQ?.paperQuestionNumber}
                  onJump={jumpTo}
                />
              ) : (
                paraText
              )}
            </p>
            {zhBlock}
          </div>
        )
      }

      // 完形风格：将 [1]~[20] 渲染为可交互词槽胶囊
      const slotRegex = /\[(\d+)\]/g
      const parts: React.ReactNode[] = []
      let lastIndex = 0
      let m: RegExpExecArray | null

      while ((m = slotRegex.exec(paraText)) !== null) {
        if (m.index > lastIndex) {
          parts.push(paraText.slice(lastIndex, m.index))
        }
        const slotNum = parseInt(m[1], 10)
        const targetEntry = displayedRawQuestions.findIndex(
          (item) => item.paperQuestionNumber === slotNum
        )
        const targetQ = targetEntry >= 0 ? displayedRawQuestions[targetEntry] : undefined
        const userAnsKey = targetQ ? rawUserAnswers[targetQ.id] : undefined
        const chosenOptRaw =
          targetQ && userAnsKey && targetQ.options
            ? targetQ.options
                .find((o) => o.startsWith(`${userAnsKey}.`))
                ?.replace(/^[A-D]\.\s*/, '')
            : null
        const isCurrentSlot = currentRawQ?.paperQuestionNumber === slotNum

        let slotCls =
          'inline-flex items-baseline gap-1 mx-1 px-2 py-0.5 rounded-lg border text-[13.5px] font-serif font-bold transition-all cursor-pointer select-none '
        if (isCurrentSlot) {
          slotCls += 'bg-indigo-600 border-indigo-700 text-white ring-2 ring-indigo-400/30'
        } else if (rawIsSubmitted && targetQ && userAnsKey) {
          slotCls +=
            userAnsKey.toUpperCase() === targetQ.correctAnswer?.toUpperCase()
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-600 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 dark:border-rose-600 text-rose-800 dark:text-rose-200'
        } else if (chosenOptRaw) {
          slotCls +=
            'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-200'
        } else {
          slotCls +=
            'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
        }

        parts.push(
          <button
            key={`raw-slot-${slotNum}`}
            type="button"
            onClick={() => {
              if (targetEntry >= 0) setRawQuestionIndex(targetEntry)
            }}
            className={slotCls}
            title={`点击跳转至第 ${slotNum} 题`}
          >
            <span className="font-mono text-[10.5px] opacity-75">[{slotNum}]</span>
            <span>{chosenOptRaw || '______'}</span>
          </button>
        )

        lastIndex = m.index + m[0].length
      }

      if (lastIndex < paraText.length) {
        parts.push(paraText.slice(lastIndex))
      }

      return (
        <div key={pIdx} className="space-y-1.5">
          <p className="text-slate-800 dark:text-slate-100 indent-6 select-text">
            {parts}
          </p>
          {zhBlock}
        </div>
      )
    })

    return (
      <>
        {instruction && (
          <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-800 text-xs text-indigo-800 dark:text-indigo-200 leading-relaxed">
            {instruction}
          </div>
        )}
        {paragraphNodes}
        {footnote && (
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {footnote}
          </div>
        )}
      </>
    )
  }, [
    parsedRaw,
    splitRawPassage,
    displayedRawQuestions,
    rawUserAnswers,
    currentRawQ,
    rawIsSubmitted,
    underlineSegments,
    showRawBilingual,
    canShowRawTranslation,
    rawPassageTranslations,
    isTranslatingRawPassage,
    rawPassageTransError,
    retryRawPassageTrans,
  ])

  // 复用的题号矩阵色板渲染函数
  const renderQuestionNumberGrid = (compact = false) => (
    <div
      className={`grid ${
        compact
          ? 'grid-cols-8 sm:grid-cols-12 md:grid-cols-16 lg:grid-cols-20 gap-1.5'
          : 'grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-5 gap-1.5 max-h-72 overflow-y-auto pr-1'
      }`}
    >
      {displayedRawQuestions.map((q, idx) => {
        const userAns = rawUserAnswers[q.id]
        const isCurrent = idx === rawQuestionIndex
        const isCorrect =
          rawIsSubmitted &&
          q.type === 'choice' &&
          userAns?.toUpperCase() === q.correctAnswer?.toUpperCase()
        const isWrong =
          rawIsSubmitted &&
          q.type === 'choice' &&
          Boolean(userAns) &&
          userAns.toUpperCase() !== q.correctAnswer?.toUpperCase()

        let btnStyle =
          'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
        if (isCurrent) {
          btnStyle =
            'ring-2 ring-indigo-500 font-bold border-indigo-400 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-200'
        } else if (rawIsSubmitted) {
          if (isCorrect) btnStyle = 'bg-emerald-500 text-white border-emerald-600'
          else if (isWrong) btnStyle = 'bg-rose-500 text-white border-rose-600'
          else if (userAns)
            btnStyle =
              'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 border-indigo-300 dark:border-indigo-700'
        } else if (userAns) {
          btnStyle =
            'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700 font-semibold'
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => setRawQuestionIndex(idx)}
            className={`h-7 sm:h-8 rounded-lg text-xs font-mono border flex items-center justify-center transition-all cursor-pointer ${btnStyle}`}
            title={`第 ${q.paperQuestionNumber} 题 (${q.sectionName})`}
          >
            {q.paperQuestionNumber}
          </button>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <WordLookupPopover state={lookupState} onClose={closeLookup} />

      {/* 模考打开期间隐藏大厅与选卷区，杜绝堆叠遮挡并消除粘性顶栏拦截 */}
      {!isExamMode && (
        <>
          {/* 头部：考研英语学科整卷库与模考舱 */}
          <div className="scroll-mt-20 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                📜
              </span>
              <h2 className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">
                考研英语 · 历年真题套卷与全真模考舱
              </h2>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              汇聚考研英语(一)与英语(二)全国统考历年官方真实整卷，支持 180 分钟实战计时、自动左右分栏学术阅读与即点即查生词
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 科目切换 */}
            <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setExamTypeFilter('all')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  examTypeFilter === 'all'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                全部 ({allPapers.length})
              </button>
              <button
                type="button"
                onClick={() => setExamTypeFilter('english_1')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  examTypeFilter === 'english_1'
                    ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                英语(一)
              </button>
              <button
                type="button"
                onClick={() => setExamTypeFilter('english_2')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  examTypeFilter === 'english_2'
                    ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                英语(二)
              </button>
            </div>

            {onGoToPractice && (
              <button
                type="button"
                onClick={onGoToPractice}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition-all cursor-pointer shrink-0 border border-indigo-200/60 dark:border-indigo-800/60"
              >
                <span>切换至分题型专项刷题</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 紧凑筛选工具条：年份筛选 + 关键词搜索 + 快速直选下拉 + 展开收起 */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-xs">
            <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-slate-500 dark:text-slate-400 font-semibold shrink-0">年份:</span>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="bg-transparent font-bold text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
              aria-label="按年份筛选真题试卷"
            >
              <option value="all">全部年份</option>
              {availableYears.map((y) => (
                <option key={y} value={String(y)}>
                  {y} 年真题
                </option>
              ))}
            </select>
          </div>

          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={paperSearch}
              onChange={(e) => setPaperSearch(e.target.value)}
              placeholder="搜索年份、卷名或考点标签..."
              className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            {paperSearch && (
              <button
                type="button"
                onClick={() => setPaperSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="清空搜索"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 快速切换任意试卷下拉框 */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/60 text-xs max-w-full sm:max-w-[260px]">
            <span className="text-indigo-700 dark:text-indigo-300 font-bold shrink-0">直达:</span>
            <select
              value={currentPaper?.id || ''}
              onChange={(e) => {
                setSelectedPaperId(e.target.value)
                resetLocalPaperViewState()
                if (isExamMode) setIsExamMode(false)
              }}
              className="bg-transparent font-bold text-indigo-950 dark:text-indigo-100 outline-none cursor-pointer truncate min-w-0"
              aria-label="快速切换历年真题试卷"
            >
              {allPapers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.year} · {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setExamTypeFilter('all')
                  setYearFilter('all')
                  setPaperSearch('')
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                重置筛选
              </button>
            )}

            {!hasActiveFilters && filteredPaperList.length > 4 && (
              <button
                type="button"
                onClick={() => setIsPaperListExpanded((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
              >
                <span>
                  {isPaperListExpanded
                    ? '收起试卷列表'
                    : `展开全部 ${filteredPaperList.length} 套真题`}
                </span>
                {isPaperListExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* 试卷列表网格（默认收起仅显示精选 4 套，支持展开或筛选查看全部） */}
        {visiblePaperList.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800">
            未找到符合筛选条件的真题套卷，请尝试调整年份或关键词。
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {visiblePaperList.map((paper) => {
              const isSelected = selectedPaperId === paper.id
              const isRaw = paper.kind === 'full_raw'
              void draftVersion
              const paperDraft =
                savedEnglishProgress && savedEnglishProgress.englishMeta?.paperId === paper.id
                  ? savedEnglishProgress
                  : null
              const paperHasDraft = hasMeaningfulDraft(
                paperDraft,
                (paper.durationMinutes || 180) * 60
              )
              const draftAnsweredCount = paperDraft
                ? Object.keys(paperDraft.answers || {}).filter((k) =>
                    Boolean(paperDraft.answers[k]?.trim())
                  ).length
                : 0

              return (
                <div
                  key={paper.id}
                  onClick={() => {
                    setSelectedPaperId(paper.id)
                    resetLocalPaperViewState()
                    if (isExamMode) setIsExamMode(false)
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden group ${
                    isSelected
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/35 dark:bg-indigo-950/35 ring-2 ring-indigo-500/20 shadow-xs'
                      : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-2xs'
                  }`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      isRaw
                        ? 'bg-gradient-to-r from-teal-500 to-indigo-600'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                    }`}
                  />

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md font-bold text-[10px] border truncate ${
                          isRaw
                            ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-200/60 dark:border-teal-800/60'
                            : 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200/60 dark:border-indigo-800/60'
                        }`}
                      >
                        {paper.year} 年 · {paper.categoryLabel}
                      </span>
                      <span className="text-slate-400 font-mono text-[10px] shrink-0">
                        {paper.durationMinutes} 分钟
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {paper.title}
                    </h3>

                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {paperHasDraft && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 text-[10px] font-bold">
                          📌 已暂存{draftAnsweredCount > 0 ? ` (${draftAnsweredCount}题)` : ''}
                        </span>
                      )}
                      {paper.hotTopics.slice(0, paperHasDraft ? 2 : 3).map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-400 font-medium truncate max-w-[150px]">
                      {paper.avgScoreDesc}
                    </span>
                    <span
                      className={`font-bold text-xs shrink-0 ${
                        isSelected
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isSelected ? '✓ 选定' : '选择'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ── 模考大厅 ─────────────────────────────── */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60">
                {currentPaper.year} 年官方真题
              </span>
              <span>
                {currentPaper.kind === 'full_raw'
                  ? '全国硕士研究生统一命题 · 官方统考原卷'
                  : currentPaper.examType === 'english_1'
                  ? '英语(一) 权威全题型全真模考舱'
                  : '英语(二) 权威全题型全真模考舱'}
              </span>
              {currentPaperDraft && (
                <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 inline-flex items-center gap-1">
                  <History className="w-3 h-3" />
                  <span>
                    已暂存进度 · 剩余{' '}
                    {formatTime(
                      getRemainingSecondsFromRecord(
                        currentPaperDraft,
                        (currentPaper.durationMinutes || 180) * 60
                      )
                    )}
                  </span>
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-slate-100 mt-2">
              {currentPaper.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {currentPaper.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleStartExam()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all cursor-pointer shrink-0 active:scale-95"
          >
            <Play className="w-4 h-4" />
            <span>
              {currentPaperDraft
                ? '进入全真模考（可选继续上次）'
                : '进入全真模考 (180分钟全卷)'}
            </span>
          </button>
        </div>

          {currentPaper.kind === 'modular' ? (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>试卷模块明细与分值构成 (总计 100 分)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">
                      Section I: 完形填空 (Use of English)
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                      20 题 · 10 分
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    篇目：{clozeExam.title} (约 {clozeExam.wordCount} 词，考查词汇搭配与语境连词)
                  </p>
                  <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleStartExam('cloze')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 cursor-pointer"
                      >
                        单项做题 →
                      </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">
                      Section II Part A: 传统阅读 (Reading)
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                      4 篇 · 40 分
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    篇目：{readingExams.map((r) => r.textNumber).join(', ') || 'Text 1~4'} (考查主旨细节推理)
                  </p>
                  <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleStartExam('reading')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 cursor-pointer"
                      >
                        单项做题 →
                      </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">
                      Section II Part B: 新题型 (New Types)
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                      5 题 · 10 分
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    题型：{newTypeExam.variantLabel} ({newTypeExam.title})
                  </p>
                  <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleStartExam('new_type')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 cursor-pointer"
                      >
                        单项做题 →
                      </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">
                      Section II Part C: 英汉翻译 (Translation)
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                      {activeModularPaper.examType === 'english_1' ? '5 题 · 10 分' : '整段 · 15 分'}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    考查长难句切分主干、从句转换与地道中文译文。
                  </p>
                  <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleStartExam('translation')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 cursor-pointer"
                      >
                        单项做题 →
                      </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>
                  全国统考真实原卷试卷架构 (总题数 {rawPaperQuestions.length} 题 · 满分 100 分)
                </span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">Section I 英语知识运用</span>
                    <span className="text-teal-600 dark:text-teal-400 font-mono">20 题 · 10 分</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    完形填空 20 道客观单选题，左右双栏交互词槽实时同步
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">Section II 阅读理解</span>
                    <span className="text-teal-600 dark:text-teal-400 font-mono">20 题 · 40 分</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    左 7 列固定独立滚动阅读栏 + 右 5 列小题作答，同篇切题不跳动
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900 dark:text-slate-100">
                      Section II Part C / 写作
                    </span>
                    <span className="text-teal-600 dark:text-teal-400 font-mono">主观题 · 50 分</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    英汉翻译 5 句核心长难句攻关 + 应用文小作文与图画大作文
                  </p>
                </div>
              </div>

              {currentPaper.rawPaper?.description && (
                <div className="p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/35 border border-teal-200/60 dark:border-teal-800/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <span className="font-bold text-teal-900 dark:text-teal-200 mr-1.5">
                    📌 试卷导读：
                  </span>
                  <MarkdownRenderer content={currentPaper.rawPaper.description} inline />
                </div>
              )}
            </div>
          )}
      </div>
        </>
      )}

      {/* ── 全真模考独立全屏新界面（Portal 挂载至 document.body，z-[75] 高于全局顶栏与伴学灵动岛） ── */}
      {isExamMode &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[75] bg-[#f8fafc] dark:bg-slate-950 overflow-y-auto overscroll-contain animate-fade-in">
            {/* 模考顶栏控制条（Sticky 吸顶） */}
            <div className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md text-white shadow-md border-b border-slate-800">
              <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={handleExitExam}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    ← 退出模考
                  </button>
                  <div className="text-xs font-bold flex items-center gap-2 flex-wrap min-w-0">
                    <span className="truncate">{currentPaper.title}</span>
                    <span className="text-[10px] bg-indigo-500 px-1.5 py-0.5 rounded font-mono shrink-0">
                      {currentPaper.kind === 'full_raw' ? '原卷双栏实战模考' : '模考舱实战中'}
                    </span>
                  </div>
                </div>

                {/* 字号调节与倒计时器 */}
                <div className="flex items-center gap-2.5 shrink-0">
                  {currentPaper.kind === 'full_raw' && (
                    <div className="inline-flex items-center rounded-xl bg-white/10 p-0.5 border border-white/10">
                      {(['sm', 'md', 'lg'] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setFontScale(sz)}
                          className={`px-2 py-0.5 rounded-lg text-[11px] font-serif font-bold transition-all cursor-pointer ${
                            fontScale === sz ? 'bg-indigo-500 text-white' : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 font-mono text-sm font-bold bg-white/10 px-3 py-1 rounded-xl">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className={timerSeconds < 600 && !isSubmittedLock ? 'text-rose-400 animate-pulse' : 'text-white'}>
                      {formatTime(timerSeconds)}
                    </span>
                    {isSubmittedLock && (
                      <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-sans font-semibold">
                        已停表
                      </span>
                    )}
                  </div>

                  {!isSubmittedLock && (
                    <button
                      type="button"
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-xs"
                      title={isTimerRunning ? '暂停计时' : '继续计时'}
                    >
                      {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  )}

                  {currentPaper.kind === 'full_raw' && (
                    rawIsSubmitted ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>已交卷复盘</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSubmitConfirmModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white text-xs font-extrabold shadow-md shadow-emerald-500/30 ring-1 ring-emerald-300/40 transition-all cursor-pointer active:scale-95 shrink-0"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>交卷结算</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">

          {/* 如果是模块化套卷 */}
          {currentPaper.kind === 'modular' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveModularSection('cloze')}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeModularSection === 'cloze'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  1. 完形填空 (10分)
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModularSection('reading')}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeModularSection === 'reading'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  2. 传统阅读 (40分)
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModularSection('new_type')}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeModularSection === 'new_type'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  3. 新题型 (10分)
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModularSection('translation')}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeModularSection === 'translation'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  4. 英汉翻译 ({activeModularPaper.examType === 'english_1' ? '10分' : '15分'})
                </button>

                {onGoToEssayGrading && (
                  <button
                    type="button"
                    onClick={onGoToEssayGrading}
                    className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800/70 transition-all cursor-pointer shrink-0 flex items-center gap-1 ml-auto"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>5. 作文智能批改舱 →</span>
                  </button>
                )}
              </div>

              <div>
                {activeModularSection === 'cloze' && (
                  <EnglishClozeViewer
                    exam={clozeExam}
                    onBack={handleExitExam}
                    disableWordLookup={isExamMode}
                  />
                )}

                {activeModularSection === 'reading' && (
                  <div className="space-y-4">
                    {readingExams.length > 1 && (
                      <div className="flex items-center gap-2 pb-1">
                        {readingExams.map((r, idx) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setActiveReadingIndex(idx)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              activeReadingIndex === idx
                                ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            {r.textNumber}
                          </button>
                        ))}
                      </div>
                    )}
                    {readingExams[activeReadingIndex] && (
                      <EnglishReadingViewer
                        passage={readingExams[activeReadingIndex]}
                        onBack={handleExitExam}
                        disableWordLookup={isExamMode}
                      />
                    )}
                  </div>
                )}

                {activeModularSection === 'new_type' && (
                  <EnglishNewTypeViewer
                    exam={newTypeExam}
                    onBack={handleExitExam}
                    disableWordLookup={isExamMode}
                  />
                )}

                {activeModularSection === 'translation' && (
                  <EnglishTranslationViewer
                    exam={translationExam}
                    onBack={handleExitExam}
                    disableWordLookup={isExamMode}
                  />
                )}
              </div>
            </div>
          ) : (
            /* ── 全国统考原卷实战交互舱（识别出英文篇章代码块时自动切换左 7 列阅读栏 + 右 5 列小题栏） ── */
            <div className="space-y-4">
              {/* 顶部紧凑答题卡导航与交卷评分横条 */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 mr-1">
                      <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>试卷模块:</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setRawSectionFilter('all')
                        setRawQuestionIndex(0)
                      }}
                      className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                        rawSectionFilter === 'all'
                          ? 'bg-slate-900 dark:bg-indigo-600 text-white font-bold'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      全卷 ({rawPaperQuestions.length})
                    </button>
                    {Array.from(new Set(rawPaperQuestions.map((q) => q.sectionName))).map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => {
                          setRawSectionFilter(sec)
                          setRawQuestionIndex(0)
                        }}
                        className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer truncate max-w-[150px] transition-colors ${
                          rawSectionFilter === sec
                            ? 'bg-indigo-600 text-white font-bold'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                        title={sec}
                      >
                        {sec.replace(/^Section\s*/i, '')}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                      已答 {rawStats.answered}/{rawStats.total} 题
                    </span>

                    <button
                      type="button"
                      onClick={() => setRawMatrixExpanded((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      <span>{rawMatrixExpanded ? '收起答题卡' : '展开答题卡'}</span>
                      {rawMatrixExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {!rawIsSubmitted ? (
                      <button
                        type="button"
                        onClick={() => setSubmitConfirmModalOpen(true)}
                        className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold transition-all shadow-md shadow-emerald-600/25 ring-2 ring-emerald-500/20 cursor-pointer flex items-center gap-1.5 active:scale-95"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>提交并全卷评分</span>
                      </button>
                    ) : (
                      <>
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>全卷已评 · 精解开放中</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setRawIsSubmitted(false)
                            setRawUserAnswers({})
                            setRawShowExplanations({})
                            setTimerSeconds((currentPaper?.durationMinutes || 180) * 60)
                            setIsTimerRunning(true)
                          }}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs transition-colors cursor-pointer"
                          title="清空重刷"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* 可折叠全卷题号矩阵 */}
                {rawMatrixExpanded && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 animate-fade-in">
                    {renderQuestionNumberGrid(true)}
                  </div>
                )}

                {/* 评分结果报告卡片（完整暗夜适配，彻底杜绝白底白字灾难） */}
                {rawIsSubmitted && (
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900/95 dark:to-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/70 shadow-xs flex flex-wrap items-center justify-between gap-3 animate-fade-in">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                      <span>🎉 全卷模考评估结果</span>
                      <span className="font-mono text-indigo-700 dark:text-indigo-300 text-sm">
                        客观选择题得分: {rawStats.earnedScore} 分
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-[11.5px] text-slate-600 dark:text-slate-300">
                      <span>
                        客观题正确率: <strong>{rawStats.percentage}%</strong> ({rawStats.correct} /{' '}
                        {rawStats.totalChoice} 题)
                      </span>
                      <span>
                        已作答总计: {rawStats.answered} / {rawStats.total} 题
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* 主做题区：若当前题含英文阅读/完形篇章，自动启用「左 7 列固定独立滚动篇章 + 右 5 列小题作答」 */}
              {currentRawQ ? (
                parsedRaw.hasPassage ? (
                  <div
                    onClick={handleWordLookupClick}
                    onDoubleClick={handleWordLookupDoubleClick}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                  >
                    {/* 左 7 列：英文篇章独立滚动阅读栏（同篇切题滚动条保持不动） */}
                    <div className="lg:col-span-7">
                      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden flex flex-col lg:max-h-[78vh]">
                        <div className="px-5 sm:px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-2 shrink-0">
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-xs font-black text-slate-900 dark:text-slate-100">
                              {parsedRaw.passageTitle ? `${parsedRaw.passageTitle} · ` : ''}
                              {currentRawQ.chapter || currentRawQ.sectionName} · 篇章原文精读区
                            </span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            {canShowRawTranslation && (
                              <button
                                type="button"
                                onClick={() => setShowRawBilingual((v) => !v)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                                  showRawBilingual
                                    ? 'bg-indigo-600 text-white shadow-2xs'
                                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                                }`}
                              >
                                {isTranslatingRawPassage ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : showRawBilingual ? (
                                  <EyeOff className="w-3 h-3" />
                                ) : (
                                  <Eye className="w-3 h-3" />
                                )}
                                <span>
                                  {showRawBilingual
                                    ? isTranslatingRawPassage
                                      ? '正在精译...'
                                      : '收起译文'
                                    : '显示译文'}
                                </span>
                              </button>
                            )}
                            <span
                              className={`text-[11px] px-2.5 py-0.5 rounded-lg border font-medium ${
                                isExamMode && !rawIsSubmitted
                                  ? 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200/70 dark:border-amber-800/60'
                                  : 'text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200/60 dark:border-indigo-800/60'
                              }`}
                            >
                              {isExamMode && !rawIsSubmitted
                                ? '🔒 模考期间禁用点词查词 · 交卷复盘后开放'
                                : '💡 点词即查生词 · 切题保持阅读位置'}
                            </span>
                          </div>
                        </div>

                        <div
                          ref={passageScrollRef}
                          className={`p-5 sm:p-7 overflow-y-auto space-y-4 ${typographyClass}`}
                        >
                          {renderedRawPassageParagraphs}
                        </div>
                      </div>
                    </div>

                    {/* 右 5 列：当前小题选项与解析面板 */}
                    <div className="lg:col-span-5 lg:sticky lg:top-4">
                      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
                        {/* 排序题顺序链：预给段固定展示，数字槽位点击跳到对应题号 */}
                        {rawOrdering?.isOrdering && (
                          <OrderingChainStrip
                            ordering={rawOrdering}
                            onJumpToQuestion={(num) => {
                              const entry = samePassageGroup.find(
                                (e) => e.q.paperQuestionNumber === num
                              )
                              if (entry) setRawQuestionIndex(entry.idx)
                            }}
                          />
                        )}

                        {/* 同篇关联小题快速切换药丸（如第 21~25 题） */}
                        {samePassageGroup.length > 1 && (
                          <div className="space-y-1.5 pb-3 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="font-bold">本篇关联小题速切：</span>
                              <span className="font-mono">
                                共 {samePassageGroup.length} 题
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {samePassageGroup.map(({ q, idx }) => {
                                const active = idx === rawQuestionIndex
                                const ans = rawUserAnswers[q.id]
                                return (
                                  <button
                                    key={q.id}
                                    type="button"
                                    onClick={() => setRawQuestionIndex(idx)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                                      active
                                        ? 'bg-indigo-600 border-indigo-700 text-white shadow-2xs'
                                        : ans
                                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    }`}
                                  >
                                    #{q.paperQuestionNumber}
                                    {ans ? ` (${ans})` : ''}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}

                        {/* 当前小题头部 */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs">
                              第 {currentRawQ.paperQuestionNumber} 题
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                              ({currentRawQ.score} 分)
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={!rawIsSubmitted}
                            onClick={() => {
                              if (!rawIsSubmitted) return
                              setRawShowExplanations((prev) => ({
                                ...prev,
                                [currentRawQ.id]:
                                  prev[currentRawQ.id] === false
                                    ? true
                                    : !(prev[currentRawQ.id] ?? true),
                              }))
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                              rawIsSubmitted
                                ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer'
                                : 'bg-slate-100/70 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-75'
                            }`}
                          >
                            <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
                            <span>
                              {!rawIsSubmitted
                                ? '交卷后开放精解'
                                : rawShowExplanations[currentRawQ.id] === false
                                ? '查看考点精解'
                                : '隐藏考点精解'}
                            </span>
                          </button>
                        </div>

                        {/* 剥离代码块后的干净题干：instruction / stem / material 三段分样式渲染 */}
                        <QuestionStemBlock raw={parsedRaw.cleanStem} />

                        {/* 学术衬线选项 */}
                        {currentRawQ.type === 'choice' && currentRawQ.options && (
                          <div className="space-y-2.5 pt-1">
                            {currentRawQ.options.map((opt, oIdx) => {
                              const optKey =
                                opt.match(/^([A-H])\./)?.[1] ||
                                ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'][oIdx]
                              const pureOptText = opt.replace(/^[A-H]\.\s*/, '')
                              // 排序题已给段：置灰、标注"已给出"、不可点击（选项键拓宽到 A–H）
                              const isGivenOpt =
                                rawOrdering?.givenParagraphs.includes(optKey) ?? false
                              const isSelected = rawUserAnswers[currentRawQ.id] === optKey
                              const isCorrect =
                                rawIsSubmitted &&
                                optKey === currentRawQ.correctAnswer?.toUpperCase()
                              const isWrong = rawIsSubmitted && isSelected && !isCorrect

                              let optStyle =
                                'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                              if (isGivenOpt) {
                                optStyle =
                                  'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 opacity-60 cursor-not-allowed'
                              } else if (isSelected) {
                                optStyle =
                                  'border-indigo-600 dark:border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20 font-semibold text-indigo-950 dark:text-indigo-100'
                              }
                              if (rawIsSubmitted) {
                                if (isCorrect) {
                                  optStyle =
                                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 ring-2 ring-emerald-500/25 text-emerald-950 dark:text-emerald-100 font-semibold'
                                } else if (isWrong) {
                                  optStyle =
                                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100'
                                }
                              }

                              return (
                                <div
                                  key={oIdx}
                                  onClick={() => {
                                    if (isGivenOpt) return
                                    handleSelectRawChoice(currentRawQ.id, optKey)
                                  }}
                                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${optStyle}`}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <span
                                      className={`w-6 h-6 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                                        isSelected
                                          ? 'bg-indigo-600 text-white'
                                          : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                                      }`}
                                    >
                                      {optKey}
                                    </span>
                                    <span className="font-serif text-[15px] leading-snug">
                                      {pureOptText}
                                    </span>
                                  </div>
                                  {rawIsSubmitted && isCorrect && (
                                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                                      ✓ 正确
                                    </span>
                                  )}
                                  {rawIsSubmitted && isWrong && (
                                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400 shrink-0">
                                      ✗ 错选
                                    </span>
                                  )}
                                  {isGivenOpt && (
                                    <span className="rounded-md bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300 shrink-0">
                                      已给出
                                    </span>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        )}

                        {/* 主观题答题区：翻译题（type !== 'choice'）在有原文分支也需要填答案处，
                            与无原文分支一致，答案记入同一 rawUserAnswers */}
                        {currentRawQ.type !== 'choice' && (
                          <div className="pt-2 space-y-2" data-no-word-lookup="true">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                              <span>你的答题草稿 / 译文练习：</span>
                              {onGoToEssayGrading && (
                                <button
                                  type="button"
                                  onClick={onGoToEssayGrading}
                                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Sparkles className="w-3 h-3" />
                                  <span>前往作文智能批改舱 →</span>
                                </button>
                              )}
                            </label>
                            <textarea
                              rows={5}
                              value={rawUserAnswers[currentRawQ.id] || ''}
                              onChange={(e) =>
                                setRawUserAnswers((prev) => ({
                                  ...prev,
                                  [currentRawQ.id]: e.target.value,
                                }))
                              }
                              placeholder="在此输入你的答题思路、英文写作或中文译文草稿..."
                              className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed"
                            />
                          </div>
                        )}

                        {/* 官方解析 */}
                        {rawIsSubmitted && rawShowExplanations[currentRawQ.id] !== false && (
                          <div className="mt-3 p-4 rounded-2xl bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 text-xs space-y-2 animate-fade-in">
                            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              <span>官方标准答案与名师解析</span>
                              {currentRawQ.correctAnswer && (
                                <span className="font-mono text-emerald-700 dark:text-emerald-300 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 font-bold ml-auto">
                                  正确答案：{currentRawQ.correctAnswer}
                                </span>
                              )}
                            </div>
                            <div className="text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
                              <MarkdownRenderer content={currentRawQ.explanation} />
                            </div>
                          </div>
                        )}

                        {/* 上下题切换 */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <button
                            type="button"
                            disabled={rawQuestionIndex <= 0}
                            onClick={() => setRawQuestionIndex((prev) => Math.max(0, prev - 1))}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>上一题</span>
                          </button>

                          <span className="text-xs font-mono text-slate-400">
                            {rawQuestionIndex + 1} / {displayedRawQuestions.length}
                          </span>

                          <button
                            type="button"
                            disabled={rawQuestionIndex >= displayedRawQuestions.length - 1}
                            onClick={() =>
                              setRawQuestionIndex((prev) =>
                                Math.min(displayedRawQuestions.length - 1, prev + 1)
                              )
                            }
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition-all cursor-pointer shadow-2xs"
                          >
                            <span>下一题</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* 无共享阅读篇章的主观题（如第 46~50 题翻译、第 51~52 题大小作文）：左 4 列题号卡 + 右 8 列精练台 */
                  <div
                    onClick={handleWordLookupClick}
                    onDoubleClick={handleWordLookupDoubleClick}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5"
                  >
                    <div className="lg:col-span-4">
                      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-3">
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                          题号快速跳转
                        </div>
                        {renderQuestionNumberGrid(false)}
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-xs space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs">
                              第 {currentRawQ.paperQuestionNumber} 题
                            </span>
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                              {currentRawQ.sectionName}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono">
                              ({currentRawQ.score} 分)
                            </span>
                          </div>
                        </div>

                        <QuestionStemBlock raw={currentRawQ.question} />

                        {currentRawQ.type !== 'choice' && (
                          <div className="pt-2 space-y-2" data-no-word-lookup="true">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                              <span>你的答题草稿 / 译文练习：</span>
                              {onGoToEssayGrading && (
                                <button
                                  type="button"
                                  onClick={onGoToEssayGrading}
                                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Sparkles className="w-3 h-3" />
                                  <span>前往作文智能批改舱 →</span>
                                </button>
                              )}
                            </label>
                            <textarea
                              rows={5}
                              value={rawUserAnswers[currentRawQ.id] || ''}
                              onChange={(e) =>
                                setRawUserAnswers((prev) => ({
                                  ...prev,
                                  [currentRawQ.id]: e.target.value,
                                }))
                              }
                              placeholder="在此输入你的答题思路、英文写作或中文译文草稿..."
                              className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed"
                            />
                          </div>
                        )}

                        {rawIsSubmitted && rawShowExplanations[currentRawQ.id] !== false && (
                          <div className="mt-4 p-4 rounded-2xl bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 text-xs space-y-2 animate-fade-in">
                            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              <span>官方参考译文 / 高分范文与名师解析</span>
                            </div>
                            <div className="text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
                              <MarkdownRenderer content={currentRawQ.explanation} />
                            </div>
                          </div>
                        )}

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <button
                            type="button"
                            disabled={rawQuestionIndex <= 0}
                            onClick={() => setRawQuestionIndex((prev) => Math.max(0, prev - 1))}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>上一题</span>
                          </button>

                          <span className="text-xs font-mono text-slate-400">
                            {rawQuestionIndex + 1} / {displayedRawQuestions.length}
                          </span>

                          <button
                            type="button"
                            disabled={rawQuestionIndex >= displayedRawQuestions.length - 1}
                            onClick={() =>
                              setRawQuestionIndex((prev) =>
                                Math.min(displayedRawQuestions.length - 1, prev + 1)
                              )
                            }
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition-all cursor-pointer shadow-2xs"
                          >
                            <span>下一题</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ) : (
                <div className="p-12 text-center text-xs text-slate-400">
                  当前筛选下无题目
                </div>
              )}
            </div>
          )}
            </div>
          </div>,
          document.body
        )}

      {/* ── 检测到上次模考记录：选择继续或重新开始弹窗 ── */}
      {resumeChoiceModalOpen &&
        pendingDraftInfo &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setResumeChoiceModalOpen(false)
              }
            }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-5 animate-in zoom-in-95 font-sans">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-slate-100">
                      检测到上次模考记录
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {currentPaper.title}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeChoiceModalOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">上次暂存时间</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {formatRelativeDateTime(pendingDraftInfo.updatedAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">已作答进度</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {
                      Object.keys(pendingDraftInfo.answers || {}).filter((k) =>
                        Boolean(pendingDraftInfo.answers[k]?.trim())
                      ).length
                    }{' '}
                    / {pendingDraftInfo.totalQuestions || rawPaperQuestions.length || 52} 题
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">剩余倒计时</span>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                    {formatTime(
                      getRemainingSecondsFromRecord(
                        pendingDraftInfo,
                        (currentPaper.durationMinutes || 180) * 60
                      )
                    )}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleResumePreviousExam}
                  className="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98"
                >
                  <Play className="w-4 h-4" />
                  <span>读取上次记录并继续模考</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestartFreshExam}
                  className="w-full py-3 px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>清空记录并重新开始</span>
                </button>
                <button
                  type="button"
                  onClick={() => setResumeChoiceModalOpen(false)}
                  className="w-full py-2.5 px-4 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors cursor-pointer"
                >
                  取消
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ── 退出模考确认弹窗（Portal z-[90]，替代原生 window.confirm） ── */}
      {exitConfirmModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setExitConfirmModalOpen(false)
            }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-5 font-sans">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-slate-100">
                      确定退出当前模考？
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      您可以保存进度以便下次断点续考，也可以彻底清除本次记录。
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExitConfirmModalOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {currentPaper.kind === 'full_raw' && (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 p-3.5 text-xs flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">当前已作答题数</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {rawAnsweredCount} / {rawPaperQuestions.length} 题
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => handleExitWithOption('save', false)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>保存进度并退出 (推荐，下次可回溯继续)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExitWithOption('clear', false)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>清除记录并退出 (放弃本次进度，不再保留)</span>
                </button>
                {onGoToPractice && (
                  <button
                    type="button"
                    onClick={() => handleExitWithOption('save', true)}
                    className="w-full py-2.5 px-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>保存并前往分题型专项刷题</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExitConfirmModalOpen(false)}
                  className="w-full py-2 px-4 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors cursor-pointer"
                >
                  取消，继续做题
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ── 交卷二次确认弹窗（Portal z-[90]，防止 0 题或误触直接交卷） ── */}
      {submitConfirmModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSubmitConfirmModalOpen(false)
            }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-5 font-sans">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-slate-100">
                      确认提交并结算全卷？
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {currentPaper.title}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitConfirmModalOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">已作答进度</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {rawAnsweredCount} / {rawPaperQuestions.length} 题
                  </span>
                </div>
                {rawPaperQuestions.length - rawAnsweredCount > 0 && (
                  <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-700 text-amber-700 dark:text-amber-300 font-semibold leading-relaxed">
                    ⚠️ 当前仍有 {rawPaperQuestions.length - rawAnsweredCount} 题尚未作答。确认交卷后计时器将立即停表，并进入只读精解复盘模式。
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSubmitConfirmModalOpen(false)}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
                >
                  返回继续作答
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmitRawPaper}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  确认交卷并停表
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

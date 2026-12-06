import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  Award,
  ArrowRight,
  Filter,
  Search,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Upload,
  Inbox,
  Calendar,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
} from 'lucide-react'
import { useEnglishPassageTranslation } from '../../hooks/useEnglishPassageTranslation'
import {
  ENGLISH_CLOZE_BANK,
  ENGLISH_READING_BANK,
  ENGLISH_NEW_TYPE_BANK,
  ENGLISH_TRANSLATION_BANK,
  type EnglishExamCategory,
  type EnglishQuestionType,
  type EnglishClozeExam,
  type EnglishReadingPassage,
  type EnglishNewTypeExam,
  type EnglishTranslationExam,
  type ClozeQuestionItem,
  type ReadingQuestionItem,
} from '../../data/englishPracticeData'
import { ALL_ENGLISH_REAL_PAPERS } from '../../data/examPapers'
import type { ExamPaper, ExamPaperQuestion } from '../../data/examPapers/types'
import {
  isWritingQuestion,
  isNewTypeQuestion,
  isTranslationQuestion,
  findEnglishPassage,
  NEWTYPE_PASSAGE_IDS,
  TRANSLATION_PASSAGE_IDS,
  parseOrderingInfo,
  inferTargetParagraph,
  splitPassageText,
  stripDuplicatedQuestionLists,
  collectUnderlinedSegments,
  type OrderingInfo,
} from '../../data/englishPassageUtils'
import MarkedPassageText from './MarkedPassageText'
import OrderingChainStrip from './OrderingChainStrip'
import QuestionStemBlock from './QuestionStemBlock'
import { authService } from '../../services/auth'
import MarkdownRenderer from '../MarkdownRenderer'
import EnglishClozeViewer from './EnglishClozeViewer'
import EnglishReadingViewer from './EnglishReadingViewer'
import EnglishNewTypeViewer from './EnglishNewTypeViewer'
import EnglishTranslationViewer from './EnglishTranslationViewer'
import WordLookupPopover, { useEnglishWordLookup } from './WordLookupPopover'

export interface CustomEnglishQuestion {
  id: string
  domain?: string
  subject?: string
  chapter?: string
  type?: 'choice' | 'multiple' | 'blank' | 'analysis' | string
  difficulty?: string
  passage?: string
  question: string
  options?: Record<string, string> | string[]
  answer?: string
  correctAnswer?: string
  explanation?: string
  tags?: string[]
  importedAt?: string
  /** 真题原题号（如 41–45），排序链跳转用 */
  number?: number
}

export interface CustomQuestionGroup {
  id: string
  title: string
  subjectLabel: string
  hasSharedPassage: boolean
  sharedPassage?: string
  questions: CustomEnglishQuestion[]
  badgeLabel?: string
  year?: number
  examType?: EnglishExamCategory
  summary?: string
  isRealExam?: boolean
  /** 该组题目在题库中未收录原文（建组时 passage 查找仍为空），渲染时提示而非静默单栏 */
  passageMissing?: boolean
  /** 排序题解析出的预给段与顺序链（仅排序卷有值） */
  ordering?: OrderingInfo
}

function parseRealChoiceOptions(rawOpts?: string[]): {
  A: string
  B: string
  C: string
  D: string
} {
  const map: { A: string; B: string; C: string; D: string } = {
    A: '',
    B: '',
    C: '',
    D: '',
  }
  if (!Array.isArray(rawOpts)) return map
  rawOpts.forEach((opt, idx) => {
    const str = String(opt || '').trim()
    const m = str.match(/^([A-D])[.、)\s]\s*([\s\S]*)$/i)
    const key = (m ? m[1].toUpperCase() : ['A', 'B', 'C', 'D'][idx]) as
      | 'A'
      | 'B'
      | 'C'
      | 'D'
    if (key && key in map) {
      map[key] = m ? m[2].trim() : str
    }
  })
  return map
}

function normalizeRealAnswerLetter(ans?: string): 'A' | 'B' | 'C' | 'D' {
  const ch = String(ans || '').trim().toUpperCase().slice(0, 1)
  if (ch === 'A' || ch === 'B' || ch === 'C' || ch === 'D') return ch
  return 'A'
}

function stripRealStemPrefix(stem: string): string {
  return String(stem || '')
    .replace(/```(?:text|en|markdown)?\s*[\s\S]*?```/gi, '')
    .replace(/^【[^】]+】\s*/, '')
    .replace(/^\*\*题干\*\*[：:\s]*/i, '')
    .trim()
}

function extractRealPapersBySection(): {
  realClozes: EnglishClozeExam[]
  realReadings: EnglishReadingPassage[]
  realNewTypeGroups: CustomQuestionGroup[]
  realTranslationGroups: CustomQuestionGroup[]
  realWritingGroups: CustomQuestionGroup[]
} {
  const realClozes: EnglishClozeExam[] = []
  const realReadings: EnglishReadingPassage[] = []
  const realNewTypeGroups: CustomQuestionGroup[] = []
  const realTranslationGroups: CustomQuestionGroup[] = []
  const realWritingGroups: CustomQuestionGroup[] = []

  const sortedPapers: ExamPaper[] = [...ALL_ENGLISH_REAL_PAPERS].sort(
    (a, b) => b.year - a.year
  )

  for (const paper of sortedPapers) {
    const examType: EnglishExamCategory =
      paper.category === '英语二' ? 'english_2' : 'english_1'
    const catLabel = examType === 'english_2' ? '英语(二)' : '英语(一)'
    const passages = paper.passages || []
    const questions = paper.questions || []

    // 1. 完形填空
    const clozePassage = passages.find((p) => p.id === 'cloze')
    const clozeQs = questions.filter(
      (q) =>
        q.passageId === 'cloze' ||
        /Use of English|英语知识运用|完形/i.test(q.sectionName || '')
    )
    if (clozePassage?.text && clozeQs.length > 0) {
      const mappedClozeQs: ClozeQuestionItem[] = clozeQs.map((q, idx) => ({
        number: q.paperQuestionNumber || idx + 1,
        options: parseRealChoiceOptions(q.options),
        answer: normalizeRealAnswerLetter(q.correctAnswer),
        type: '语境推断',
        analysis: q.explanation || '请结合上下文语义与固定搭配作答。',
        translation: q.chapter ? `考查考点：${q.chapter}` : '',
      }))
      realClozes.push({
        id: `real-cloze-${paper.id}`,
        year: paper.year,
        examType,
        title: `${paper.year} 年${catLabel}完形填空真题`,
        source: `${paper.year} 全国统考真题`,
        topic: clozeQs[0]?.chapter || '全国统考真题 · 完形填空',
        wordCount: clozePassage.text.split(/\s+/).filter(Boolean).length,
        summary: clozePassage.text.replace(/\s+/g, ' ').slice(0, 140) + '...',
        fullArticleEn: clozePassage.text,
        fullArticleZh: '',
        questions: mappedClozeQs,
      })
    }

    // 2. 传统阅读理解 (Text 1 ~ Text 4)
    const textIds: Array<{ pid: string; label: 'Text 1' | 'Text 2' | 'Text 3' | 'Text 4' }> = [
      { pid: 'text1', label: 'Text 1' },
      { pid: 'text2', label: 'Text 2' },
      { pid: 'text3', label: 'Text 3' },
      { pid: 'text4', label: 'Text 4' },
    ]
    for (const { pid, label } of textIds) {
      const pObj = passages.find((p) => p.id === pid)
      const tQs = questions.filter((q) => q.passageId === pid)
      if (pObj?.text && tQs.length > 0) {
        // 段落切分只按空行切（共用 splitPassageText），行内折行拼回，不再按单换行碎切
        const paras = splitPassageText(pObj.text).paragraphs
        const readingQs: ReadingQuestionItem[] = tQs.map((q, idx) => ({
          id: q.id,
          number: q.paperQuestionNumber || idx + 1,
          stem: stripRealStemPrefix(q.question) || `第 ${q.paperQuestionNumber} 题`,
          category: '事实细节',
          // 附带修：此前写死为 1，所有题“定位第 N 段”恒指第 1 段；
          // 现从题干 "Paragraph N" 推断，无则默认 1
          targetParagraph: inferTargetParagraph(q.question || '', paras.length, q.explanation, paras),
          locatingKeywords: [],
          options: parseRealChoiceOptions(q.options),
          answer: normalizeRealAnswerLetter(q.correctAnswer),
          analysis: q.explanation || '',
          paraphraseDetail: q.keyPoints?.join('；') || '真题原卷解析',
        }))
        realReadings.push({
          id: `real-reading-${paper.id}-${pid}`,
          year: paper.year,
          examType,
          textNumber: label,
          title: `${paper.year} 年${catLabel} ${label} 阅读理解真题`,
          source: `${paper.year} 全国统考真题`,
          topic: tQs[0]?.chapter || '全国统考真题',
          summary: paras[0] ? paras[0].slice(0, 130) + '...' : `${paper.year} ${catLabel} ${label}`,
          paragraphs: paras.map((para, pIdx) => ({
            paraIndex: pIdx + 1,
            sentences: [{ en: para, zh: '' }],
          })),
          questions: readingQs,
          vocabularyList: [],
        })
      }
    }

    // 3. 新题型 (Part B)：先排除写作题（Section III/IV Writing Part B 也含 "Part B"），
    // 再用 Reading Comprehension Part B 精确匹配，避免大作文被正则误收
    // passage 查找用别名表（partB/newtype→partb），兼容数据里多种 id 写法
    const partBPassage = findEnglishPassage(passages, NEWTYPE_PASSAGE_IDS)
    const partBQs: ExamPaperQuestion[] = questions.filter((q) => isNewTypeQuestion(q))
    // 篇章末尾重复的左栏人名 / 右栏选项剥掉（题目区已有）
    const partBText = partBPassage?.text
      ? stripDuplicatedQuestionLists(partBPassage.text, partBQs)
      : ''
    if (partBQs.length > 0) {
      // 排序题：从 Directions 句 + 文末排序链解析预给段与顺序链（7 卷排序卷）
      const ordering = partBPassage?.text
        ? parseOrderingInfo(partBPassage.text, partBQs)
        : null
      const mappedPartB: CustomEnglishQuestion[] = partBQs.map((q) => ({
        id: q.id,
        domain: 'english',
        subject: '新题型',
        chapter: q.chapter || 'Section II Part B',
        type: q.type,
        difficulty: q.difficulty,
        passage: partBText,
        question: stripRealStemPrefix(q.question),
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        number: q.paperQuestionNumber,
      }))
      realNewTypeGroups.push({
        id: `real-newtype-${paper.id}`,
        title: `${paper.year} 年${catLabel}新题型真题`,
        subjectLabel: `${catLabel} · 新题型`,
        badgeLabel: `📜 ${paper.year} ${catLabel} · 新题型`,
        hasSharedPassage: Boolean(partBText),
        sharedPassage: partBText,
        questions: mappedPartB,
        year: paper.year,
        examType,
        ordering: ordering || undefined,
        summary:
          (partBText || partBQs[0]?.question || '')
            .replace(/\s+/g, ' ')
            .slice(0, 130) + '...',
        isRealExam: true,
        passageMissing: !partBPassage?.text,
      })
    }

    // 4. 英汉翻译 (Part C / Translation)：passage 查找用别名表（partC→translation），兼容多种 id 写法
    const transPassage = findEnglishPassage(passages, TRANSLATION_PASSAGE_IDS)
    const transQs: ExamPaperQuestion[] = questions.filter((q) => isTranslationQuestion(q))
    if (transQs.length > 0) {
      const mappedTrans: CustomEnglishQuestion[] = transQs.map((q) => ({
        id: q.id,
        domain: 'english',
        subject: '英汉翻译',
        chapter: q.chapter || '英汉翻译',
        type: q.type,
        difficulty: q.difficulty,
        passage: transPassage?.text || '',
        question: stripRealStemPrefix(q.question),
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        number: q.paperQuestionNumber,
      }))
      realTranslationGroups.push({
        id: `real-translation-${paper.id}`,
        title: `${paper.year} 年${catLabel}英汉翻译真题`,
        subjectLabel: `${catLabel} · 英汉翻译`,
        badgeLabel: `📜 ${paper.year} ${catLabel} · 英汉翻译`,
        hasSharedPassage: Boolean(transPassage?.text),
        sharedPassage: transPassage?.text || '',
        questions: mappedTrans,
        year: paper.year,
        examType,
        summary:
          (transPassage?.text || transQs[0]?.question || '')
            .replace(/\s+/g, ' ')
            .slice(0, 130) + '...',
        isRealExam: true,
        passageMissing: !transPassage?.text,
      })
    }
    // 5. 写作 (Section III/IV Writing)：大小作文单独成组，用主观题渲染（带 textarea），
    // 不再混入新题型
    const writingQs: ExamPaperQuestion[] = questions.filter((q) => isWritingQuestion(q))
    if (writingQs.length > 0) {
      const mappedWriting: CustomEnglishQuestion[] = writingQs.map((q) => ({
        id: q.id,
        domain: 'english',
        subject: '写作',
        chapter: q.chapter || q.sectionName,
        type: q.type,
        difficulty: q.difficulty,
        question: stripRealStemPrefix(q.question),
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
      }))
      realWritingGroups.push({
        id: `real-writing-${paper.id}`,
        title: `${paper.year} 年${catLabel}写作真题`,
        subjectLabel: `${catLabel} · 写作`,
        badgeLabel: `📝 ${paper.year} ${catLabel} · 写作`,
        hasSharedPassage: false,
        questions: mappedWriting,
        year: paper.year,
        examType,
        summary:
          (writingQs[0]?.question || '')
            .replace(/\s+/g, ' ')
            .slice(0, 130) + '...',
        isRealExam: true,
      })
    }
  }

  return {
    realClozes,
    realReadings,
    realNewTypeGroups,
    realTranslationGroups,
    realWritingGroups,
  }
}

interface EnglishPracticeViewProps {
  onGoToPapers?: () => void
  onOpenImportModal?: () => void
  refreshTrigger?: number
}

type ExtendedQuestionType = EnglishQuestionType | 'custom' | 'all' | 'writing'

type PracticeActiveItem =
  | { type: 'cloze'; data: EnglishClozeExam }
  | { type: 'reading'; data: EnglishReadingPassage }
  | { type: 'new_type'; data: EnglishNewTypeExam }
  | { type: 'translation'; data: EnglishTranslationExam }
  | { type: 'custom_group'; data: CustomQuestionGroup }
  | null

function extractPassageFromCustomQ(q: CustomEnglishQuestion): {
  passage: string
  cleanStem: string
} {
  const directPassage = (q.passage || '').trim()
  const blockRegex = /```(?:text|en|markdown)?\s*([\s\S]*?)```/i
  const match = (q.question || '').match(blockRegex)
  if (directPassage) {
    return {
      passage: directPassage,
      cleanStem: match ? q.question.replace(blockRegex, '').trim() : q.question,
    }
  }
  if (match) {
    return {
      passage: match[1].trim(),
      cleanStem: q.question.replace(blockRegex, '').trim(),
    }
  }
  return { passage: '', cleanStem: q.question }
}

function normalizeOptionsRecord(
  rawOpts?: Record<string, string> | string[]
): Array<{ key: string; text: string }> {
  if (!rawOpts) return []
  if (Array.isArray(rawOpts)) {
    return rawOpts.map((item, idx) => {
      const m = String(item).match(/^([A-H])[.、)\s]\s*(.*)$/i)
      const fallbackKey = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'][idx] || String(idx + 1)
      return {
        key: m ? m[1].toUpperCase() : fallbackKey,
        text: m ? m[2].trim() : String(item),
      }
    })
  }
  return Object.entries(rawOpts).map(([k, v]) => ({
    key: k.trim().toUpperCase(),
    text: String(v).replace(/^[A-H][.、)\s]\s*/i, '').trim(),
  }))
}

/**
 * 用户导入英语题库专属做题器（自动支持带 passage 共享短文的左 7 右 5 分栏阅读与独立单题刷题）
 */
function CustomEnglishGroupViewer({
  group,
  onBack,
}: {
  group: CustomQuestionGroup
  onBack?: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({})
  const [isAllSubmitted, setIsAllSubmitted] = useState(false)
  const [instantFeedback, setInstantFeedback] = useState(true)
  const [showBilingual, setShowBilingual] = useState(false)
  const passageScrollRef = useRef<HTMLDivElement | null>(null)
  const lastPassageSigRef = useRef<string>('')

  const {
    lookupState,
    closeLookup,
    handleWordLookupClick,
    handleWordLookupDoubleClick,
  } = useEnglishWordLookup()

  const currentQ = group.questions[currentIndex] || group.questions[0]
  const parsed = useMemo(() => extractPassageFromCustomQ(currentQ), [currentQ])
  const effectivePassage = parsed.passage || group.sharedPassage || ''

  // 真题翻译组：(46)~(50) 待译原句，用于在原文里加下划线
  const underlineSegments = useMemo(
    () =>
      collectUnderlinedSegments(
        group.questions
          .filter((q) => typeof q.number === 'number')
          .map((q) => ({ question: q.question, paperQuestionNumber: q.number as number }))
      ),
    [group.questions]
  )
  const jumpToNumber = useCallback(
    (num: number) => {
      const idx = group.questions.findIndex((q) => q.number === num)
      if (idx >= 0) setCurrentIndex(idx)
    },
    [group.questions]
  )

  // 共享原文段落切分：Directions/附加行剥离，段落只按空行切
  const splitSharedPassage = useMemo(
    () => splitPassageText(effectivePassage),
    [effectivePassage]
  )

  const {
    translations: dynamicGroupTranslations,
    isTranslating: isTranslatingGroup,
    error: groupTransError,
    retry: retryGroupTrans,
  } = useEnglishPassageTranslation({
    segments: splitSharedPassage.paragraphs,
    enabled: showBilingual && splitSharedPassage.paragraphs.length > 0,
  })

  useEffect(() => {
    const sig = effectivePassage.slice(0, 120)
    if (sig && sig !== lastPassageSigRef.current) {
      lastPassageSigRef.current = sig
      if (passageScrollRef.current) {
        passageScrollRef.current.scrollTop = 0
      }
    }
  }, [effectivePassage])

  const optionsList = useMemo(
    () => normalizeOptionsRecord(currentQ?.options),
    [currentQ?.options]
  )
  const stdAnswer = (currentQ?.answer || currentQ?.correctAnswer || '').trim()
  const isChoice = optionsList.length > 0 && currentQ?.type !== 'multiple'
  const isMultiple = optionsList.length > 0 && currentQ?.type === 'multiple'
  const showExplanation = isAllSubmitted || Boolean(revealedMap[currentQ?.id || ''])
  const userAns = (userAnswers[currentQ?.id || ''] || '').trim()

  const givenSet = useMemo(
    () => new Set(group.ordering?.givenParagraphs || []),
    [group.ordering]
  )

  const handleToggleOption = (qId: string, key: string) => {
    // 排序题：已给段在原文中固定，不可选择
    if (givenSet.has(key)) return
    if (isMultiple) {
      setUserAnswers((prev) => {
        const cur = prev[qId] || ''
        const set = new Set(cur.split('').filter(Boolean))
        if (set.has(key)) set.delete(key)
        else set.add(key)
        return { ...prev, [qId]: Array.from(set).sort().join('') }
      })
    } else {
      setUserAnswers((prev) => ({ ...prev, [qId]: key }))
      if (instantFeedback) {
        setRevealedMap((prev) => ({ ...prev, [qId]: true }))
      }
    }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <WordLookupPopover state={lookupState} onClose={closeLookup} />

      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2.5 flex-wrap">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="px-2.5 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              ← 返回题库
            </button>
          )}
          <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800 text-[11px] font-bold text-teal-700 dark:text-teal-300">
            {group.badgeLabel || `📥 我的导入题库 · ${group.subjectLabel}`}
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {group.title}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          {effectivePassage && (
            <button
              type="button"
              onClick={() => setShowBilingual((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer ${
                showBilingual
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isTranslatingGroup ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : showBilingual ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
              <span>
                {showBilingual
                  ? isTranslatingGroup
                    ? '正在精译...'
                    : '收起原文译文'
                  : '双语译文对照'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setInstantFeedback((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold transition-colors cursor-pointer ${
              instantFeedback
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{instantFeedback ? '作答即时解析: 开' : '作答即时解析: 关'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setUserAnswers({})
              setRevealedMap({})
              setIsAllSubmitted(false)
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置</span>
          </button>
          <button
            type="button"
            onClick={() => setIsAllSubmitted(true)}
            className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-xs cursor-pointer"
          >
            全部判分与展开解析
          </button>
        </div>
      </div>

      {/* 题号快速跳转条 */}
      {group.questions.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1 shrink-0">
            题号导航:
          </span>
          {group.questions.map((q, idx) => {
            const active = idx === currentIndex
            const answered = Boolean(userAnswers[q.id]?.trim())
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'bg-indigo-600 border-indigo-700 text-white'
                    : answered
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            )
          })}
        </div>
      )}

      {/* 原文缺失提示：该组题目在题库中未收录原文，明确告知而非静默单栏 */}
      {group.passageMissing && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
          <span className="font-bold">⚠️ 本组原文缺失：</span>
          该年份真题未收录原文，仅展示题目与解析。可切换到同年「全真模拟」查看完整卷面，或等待题库补录。
        </div>
      )}

      {/* 排序题顺序链：预给段固定展示，数字槽位点击跳到对应题号 */}
      {group.ordering?.isOrdering && (
        <OrderingChainStrip
          ordering={group.ordering}
          onJumpToQuestion={(num) => {
            const idx = group.questions.findIndex((q) => q.number === num)
            if (idx >= 0) setCurrentIndex(idx)
          }}
        />
      )}

      {/* 主体：若存在共享阅读短文则左 7 列固定独立滚动阅读 + 右 5 列作答；否则单栏精致大卡 */}
      <div
        onClick={handleWordLookupClick}
        onDoubleClick={handleWordLookupDoubleClick}
        className={
          effectivePassage
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start'
            : 'max-w-4xl mx-auto'
        }
      >
        {effectivePassage && (
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden flex flex-col lg:max-h-[78vh]">
              <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>阅读篇章原文（点击任意单词即点即查）</span>
                </span>
              </div>
              <div
                ref={passageScrollRef}
                className="p-5 sm:p-7 overflow-y-auto space-y-4 font-serif text-[15.5px] sm:text-[16.5px] leading-[1.86] tracking-[0.01em] text-slate-800 dark:text-slate-100"
              >
                {splitSharedPassage.instruction && (
                  <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-800 font-sans text-xs text-indigo-800 dark:text-indigo-200 leading-relaxed">
                    {splitSharedPassage.instruction}
                  </div>
                )}
                {splitSharedPassage.paragraphs.map((p, idx) => {
                  const zhText = (dynamicGroupTranslations[idx] || '').trim()
                  return (
                    <div key={idx} className="space-y-2">
                      <p className="indent-6 select-text cursor-text">
                        {group.isRealExam && /新题型|翻译/.test(group.subjectLabel) ? (
                          <MarkedPassageText
                            text={p}
                            segments={underlineSegments}
                            activeNum={currentQ?.number}
                            onJump={jumpToNumber}
                          />
                        ) : (
                          p
                        )}
                      </p>
                      {showBilingual && (
                        zhText ? (
                          <p className="font-sans text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l-2 border-indigo-300 dark:border-indigo-700">
                            {zhText}
                          </p>
                        ) : isTranslatingGroup ? (
                          <p className="font-sans text-xs text-indigo-600/80 dark:text-indigo-300/80 leading-relaxed pl-3 border-l-2 border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
                            <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                            <span>正在精译本段中文对照...</span>
                          </p>
                        ) : (
                          <div className="font-sans text-xs text-rose-600 dark:text-rose-400 leading-relaxed pl-3 border-l-2 border-rose-200 dark:border-rose-800 flex items-center justify-between gap-2">
                            <span>{groupTransError || '译文生成受限，请重试'}</span>
                            <button
                              type="button"
                              onClick={retryGroupTrans}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold cursor-pointer shrink-0"
                            >
                              <RefreshCw className="w-3 h-3" />
                              <span>重试</span>
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  )
                })}
                {splitSharedPassage.footnote && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {splitSharedPassage.footnote}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className={effectivePassage ? 'lg:col-span-5 lg:sticky lg:top-4' : ''}>
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs">
                  第 {currentIndex + 1} / {group.questions.length} 题
                </span>
                {currentQ?.difficulty && (
                  <span className="text-[11px] px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 font-semibold">
                    {currentQ.difficulty}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setRevealedMap((prev) => ({
                    ...prev,
                    [currentQ.id]: !prev[currentQ.id],
                  }))
                }
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {showExplanation ? '收起解析' : '查看本题答案与解析'}
              </button>
            </div>

            {/* 题干：instruction / stem / material 三段分样式渲染 */}
            <QuestionStemBlock raw={parsed.cleanStem} />

            {/* 选项或文本输入 */}
            {isChoice || isMultiple ? (
              <div className="space-y-2.5">
                {optionsList.map((opt) => {
                  const chosen = isMultiple
                    ? userAns.includes(opt.key)
                    : userAns.toUpperCase() === opt.key
                  const isRightOpt = stdAnswer.toUpperCase().includes(opt.key)
                  // 排序题已给段：置灰、标注"已给出"、不可点击
                  const isGiven = givenSet.has(opt.key)

                  let cls =
                    'w-full text-left p-3.5 rounded-xl border font-serif text-[15px] leading-relaxed transition-all flex items-start gap-2.5 cursor-pointer '
                  if (isGiven) {
                    cls +=
                      'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60 cursor-not-allowed'
                  } else if (showExplanation && stdAnswer) {
                    if (isRightOpt) {
                      cls +=
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold'
                    } else if (chosen && !isRightOpt) {
                      cls +=
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100'
                    } else {
                      cls +=
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 opacity-70'
                    }
                  } else if (chosen) {
                    cls +=
                      'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-100 font-semibold ring-1 ring-indigo-500/20'
                  } else {
                    cls +=
                      'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      title={isGiven ? '该段落已在原文中给出，不可选' : undefined}
                      onClick={() => handleToggleOption(currentQ.id, opt.key)}
                      className={cls}
                    >
                      <span
                        className={`w-5 h-5 rounded-full font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          chosen
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                      {isGiven && (
                        <span className="ml-auto shrink-0 rounded-md bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                          已给出
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            ) : (
              <div data-no-word-lookup="true" className="space-y-1.5">
                <textarea
                  rows={4}
                  value={userAns}
                  onChange={(e) =>
                    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                  }
                  placeholder="在此输入您的译文、填空或作答草稿..."
                  className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed"
                />
              </div>
            )}

            {/* 解析卡片 */}
            {showExplanation && (
              <div className="p-4 rounded-2xl bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 text-xs space-y-2 animate-fade-in">
                <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-200">
                  <span className="flex items-center gap-1.5">
                    {isChoice && userAns ? (
                      userAns.toUpperCase() === stdAnswer.toUpperCase() ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          <span>回答正确！</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          <span>作答有误</span>
                        </>
                      )
                    ) : (
                      <span>📋 参考答案与考点详解</span>
                    )}
                  </span>
                  {stdAnswer && (
                    <span className="font-mono px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-700 text-emerald-700 dark:text-emerald-300">
                      答案：{stdAnswer}
                    </span>
                  )}
                </div>
                {currentQ.explanation && (
                  <div className="text-slate-700 dark:text-slate-200 leading-relaxed pt-1 border-t border-amber-200/50 dark:border-amber-800/50">
                    <MarkdownRenderer content={currentQ.explanation} />
                  </div>
                )}
              </div>
            )}

            {/* 上下题控制 */}
            {group.questions.length > 1 && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  disabled={currentIndex <= 0}
                  onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>上一题</span>
                </button>
                <button
                  type="button"
                  disabled={currentIndex >= group.questions.length - 1}
                  onClick={() =>
                    setCurrentIndex((p) => Math.min(group.questions.length - 1, p + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  <span>下一题</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function EnglishPracticeView({
  onGoToPapers,
  onOpenImportModal,
  refreshTrigger = 0,
}: EnglishPracticeViewProps) {
  const [activeItem, setActiveItem] = useState<PracticeActiveItem>(null)
  const [selectedType, setSelectedType] = useState<ExtendedQuestionType>('all')
  const [selectedExam, setSelectedExam] = useState<EnglishExamCategory>('both')
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [customQuestions, setCustomQuestions] = useState<CustomEnglishQuestion[]>([])

  // 一次性从 ALL_ENGLISH_REAL_PAPERS 提取全量历年真题（完形、阅读、新题型、翻译）
  const extractedRealData = useMemo(() => extractRealPapersBySection(), [])

  const mergedClozes = useMemo<EnglishClozeExam[]>(() => {
    const seen = new Set(ENGLISH_CLOZE_BANK.map((c) => `${c.examType}::${c.year}`))
    const extra = extractedRealData.realClozes.filter(
      (c) => !seen.has(`${c.examType}::${c.year}`)
    )
    return [...ENGLISH_CLOZE_BANK, ...extra].sort((a, b) => b.year - a.year)
  }, [extractedRealData.realClozes])

  const mergedReadings = useMemo<EnglishReadingPassage[]>(() => {
    const seen = new Set(
      ENGLISH_READING_BANK.map((r) => `${r.examType}::${r.year}::${r.textNumber}`)
    )
    const extra = extractedRealData.realReadings.filter(
      (r) => !seen.has(`${r.examType}::${r.year}::${r.textNumber}`)
    )
    return [...ENGLISH_READING_BANK, ...extra].sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year
      return a.textNumber.localeCompare(b.textNumber)
    })
  }, [extractedRealData.realReadings])

  const mergedRealNewTypeGroups = useMemo<CustomQuestionGroup[]>(() => {
    const seen = new Set(ENGLISH_NEW_TYPE_BANK.map((n) => `${n.examType}::${n.year}`))
    return extractedRealData.realNewTypeGroups.filter(
      (g) => !seen.has(`${g.examType}::${g.year}`)
    )
  }, [extractedRealData.realNewTypeGroups])

  const mergedRealTranslationGroups = useMemo<CustomQuestionGroup[]>(() => {
    const seen = new Set(ENGLISH_TRANSLATION_BANK.map((t) => `${t.examType}::${t.year}`))
    return extractedRealData.realTranslationGroups.filter(
      (g) => !seen.has(`${g.examType}::${g.year}`)
    )
  }, [extractedRealData.realTranslationGroups])

  // 写作真题无内置题库，直接采用提取结果
  const mergedRealWritingGroups = useMemo<CustomQuestionGroup[]>(
    () => extractedRealData.realWritingGroups,
    [extractedRealData.realWritingGroups]
  )

  const availableYears = useMemo(() => {
    const years = new Set<number>()
    mergedClozes.forEach((c) => years.add(c.year))
    mergedReadings.forEach((r) => years.add(r.year))
    ENGLISH_NEW_TYPE_BANK.forEach((n) => years.add(n.year))
    mergedRealNewTypeGroups.forEach((g) => {
      if (g.year) years.add(g.year)
    })
    ENGLISH_TRANSLATION_BANK.forEach((t) => years.add(t.year))
    mergedRealTranslationGroups.forEach((g) => {
      if (g.year) years.add(g.year)
    })
    mergedRealWritingGroups.forEach((g) => {
      if (g.year) years.add(g.year)
    })
    return Array.from(years).sort((a, b) => b - a)
  }, [
    mergedClozes,
    mergedReadings,
    mergedRealNewTypeGroups,
    mergedRealTranslationGroups,
    mergedRealWritingGroups,
  ])

  // 自动拉取用户通过 PDF 提取或手动导入的自定义英语题库
  const fetchCustomEnglishQuestions = useCallback(async () => {
    try {
      const res = await fetch('/api/quiz/custom?domain=english', {
        headers: authService.getAuthHeaders(),
      })
      if (!res.ok) return
      const data = await res.json()
      const rawList = Array.isArray(data?.questions) ? data.questions : []
      const englishOnly = rawList.filter(
        (q: CustomEnglishQuestion) =>
          q.domain === 'english' ||
          (!q.domain && /英语|阅读|完形|翻译|新题型|长难句|外刊/i.test(q.subject || ''))
      )
      setCustomQuestions(englishOnly)
    } catch {
      // 未登录或离线静默忽略
    }
  }, [])

  useEffect(() => {
    fetchCustomEnglishQuestions()
  }, [fetchCustomEnglishQuestions, refreshTrigger])

  // 将导入的英语题目智能聚合成篇章题组或章节题组
  const customGroups = useMemo<CustomQuestionGroup[]>(() => {
    if (customQuestions.length === 0) return []
    const passageBuckets = new Map<string, CustomEnglishQuestion[]>()
    const standaloneBuckets = new Map<string, CustomEnglishQuestion[]>()

    for (const q of customQuestions) {
      if (
        searchQuery &&
        !q.question?.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !(q.subject || '').includes(searchQuery) &&
        !(q.chapter || '').includes(searchQuery)
      ) {
        continue
      }

      const { passage } = extractPassageFromCustomQ(q)
      if (passage) {
        const key = passage.slice(0, 140)
        const arr = passageBuckets.get(key) || []
        arr.push(q)
        passageBuckets.set(key, arr)
      } else {
        const key = `${q.subject || '考研英语'}::${q.chapter || '自定义专项训练'}`
        const arr = standaloneBuckets.get(key) || []
        arr.push(q)
        standaloneBuckets.set(key, arr)
      }
    }

    const groups: CustomQuestionGroup[] = []
    let pIndex = 1
    for (const [, list] of passageBuckets.entries()) {
      const first = list[0]
      const { passage } = extractPassageFromCustomQ(first)
      groups.push({
        id: `custom-passage-${pIndex}`,
        title: first.chapter || `${first.subject || '英语阅读/完形'} · 导入篇章 #${pIndex}`,
        subjectLabel: first.subject || '阅读/完形篇章',
        hasSharedPassage: true,
        sharedPassage: passage,
        questions: list,
      })
      pIndex++
    }

    let sIndex = 1
    for (const [, list] of standaloneBuckets.entries()) {
      const first = list[0]
      groups.push({
        id: `custom-standalone-${sIndex}`,
        title: first.chapter || `${first.subject || '英语专项'} · 导入题集 #${sIndex}`,
        subjectLabel: first.subject || '单题精练',
        hasSharedPassage: false,
        questions: list,
      })
      sIndex++
    }

    return groups
  }, [customQuestions, searchQuery])

  const filteredClozes = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mergedClozes.filter((c) => {
      if (selectedExam !== 'both' && c.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(c.year) !== selectedYear) return false
      if (
        kw &&
        !c.title.toLowerCase().includes(kw) &&
        !c.topic.toLowerCase().includes(kw) &&
        !String(c.year).includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [mergedClozes, selectedExam, selectedYear, searchQuery])

  const filteredReadings = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mergedReadings.filter((r) => {
      if (selectedExam !== 'both' && r.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(r.year) !== selectedYear) return false
      if (
        kw &&
        !r.title.toLowerCase().includes(kw) &&
        !r.topic.toLowerCase().includes(kw) &&
        !r.summary.toLowerCase().includes(kw) &&
        !String(r.year).includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [mergedReadings, selectedExam, selectedYear, searchQuery])

  const filteredNewTypes = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return ENGLISH_NEW_TYPE_BANK.filter((n) => {
      if (selectedExam !== 'both' && n.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(n.year) !== selectedYear) return false
      if (
        kw &&
        !n.title.toLowerCase().includes(kw) &&
        !n.variantLabel.toLowerCase().includes(kw) &&
        !n.summary.toLowerCase().includes(kw) &&
        !String(n.year).includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [selectedExam, selectedYear, searchQuery])

  const filteredRealNewTypeGroups = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mergedRealNewTypeGroups.filter((g) => {
      if (selectedExam !== 'both' && g.examType && g.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(g.year || '') !== selectedYear) return false
      if (
        kw &&
        !g.title.toLowerCase().includes(kw) &&
        !(g.summary || '').toLowerCase().includes(kw) &&
        !String(g.year || '').includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [mergedRealNewTypeGroups, selectedExam, selectedYear, searchQuery])

  const filteredTranslations = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return ENGLISH_TRANSLATION_BANK.filter((t) => {
      if (selectedExam !== 'both' && t.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(t.year) !== selectedYear) return false
      if (
        kw &&
        !t.title.toLowerCase().includes(kw) &&
        !String(t.year).includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [selectedExam, selectedYear, searchQuery])

  const filteredRealTranslationGroups = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mergedRealTranslationGroups.filter((g) => {
      if (selectedExam !== 'both' && g.examType && g.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(g.year || '') !== selectedYear) return false
      if (
        kw &&
        !g.title.toLowerCase().includes(kw) &&
        !(g.summary || '').toLowerCase().includes(kw) &&
        !String(g.year || '').includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [mergedRealTranslationGroups, selectedExam, selectedYear, searchQuery])

  const filteredRealWritingGroups = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase()
    return mergedRealWritingGroups.filter((g) => {
      if (selectedExam !== 'both' && g.examType && g.examType !== selectedExam) return false
      if (selectedYear !== 'all' && String(g.year || '') !== selectedYear) return false
      if (
        kw &&
        !g.title.toLowerCase().includes(kw) &&
        !(g.summary || '').toLowerCase().includes(kw) &&
        !String(g.year || '').includes(kw)
      ) {
        return false
      }
      return true
    })
  }, [mergedRealWritingGroups, selectedExam, selectedYear, searchQuery])

  const totalNewTypeCount = filteredNewTypes.length + filteredRealNewTypeGroups.length
  const totalTranslationCount =
    filteredTranslations.length + filteredRealTranslationGroups.length
  const totalWritingCount = filteredRealWritingGroups.length

  const totalItemsCount =
    filteredClozes.length +
    filteredReadings.length +
    totalNewTypeCount +
    totalTranslationCount +
    totalWritingCount +
    customGroups.length

  useEffect(() => {
    if (!activeItem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [activeItem])

  const navTabs: Array<{ key: ExtendedQuestionType; label: string; count: number; emoji: string }> = [
    { key: 'all', label: '全部题型', count: totalItemsCount, emoji: '⚡' },
    ...(customGroups.length > 0
      ? [{ key: 'custom' as const, label: '我的导入题库', count: customGroups.length, emoji: '📥' }]
      : []),
    { key: 'cloze', label: '完形填空 (Cloze)', count: filteredClozes.length, emoji: '🧩' },
    { key: 'reading', label: '传统阅读 (Reading)', count: filteredReadings.length, emoji: '📖' },
    { key: 'new_type', label: '新题型 (New Types)', count: totalNewTypeCount, emoji: '🔀' },
    { key: 'translation', label: '英汉翻译 (Translation)', count: totalTranslationCount, emoji: '✍️' },
    { key: 'writing', label: '写作 (Writing)', count: totalWritingCount, emoji: '📝' },
  ]

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* 顶栏控制台与题型快速切换 */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                🎯
              </span>
              <h2 className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">
                考研英语 · 分题型专项刷题中心
              </h2>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              按考研官方题型划分：完形填空、传统阅读双向题眼定位、新题型双语推演、英汉翻译 AI 批改及自定义导入题库
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenImportModal && (
              <button
                type="button"
                onClick={onOpenImportModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/60 border border-teal-200/80 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-bold transition-all cursor-pointer shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>导入英语题目</span>
              </button>
            )}
            {onGoToPapers && (
              <button
                type="button"
                onClick={onGoToPapers}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold hover:bg-slate-800 dark:hover:bg-indigo-500 transition-all cursor-pointer shadow-xs shrink-0"
              >
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>切换至整套真题模考</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* 题型大药丸导航 */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 border-t border-slate-100 dark:border-slate-800">
          {navTabs.map((tab) => {
            const isActive = selectedType === tab.key

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedType(tab.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700'
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* 次级筛选栏：科目与关键词 */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-slate-400 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              <span>适用考试:</span>
            </span>
            {(
              [
                { key: 'both', label: '英一 / 英二 通用' },
                { key: 'english_1', label: '仅英语(一)' },
                { key: 'english_2', label: '仅英语(二)' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelectedExam(item.key)}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  selectedExam === item.key
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white font-bold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-transparent font-bold text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
                aria-label="按年份筛选分题型真题"
              >
                <option value="all">全部年份</option>
                {availableYears.map((y) => (
                  <option key={y} value={String(y)}>
                    {y} 年真题
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索真题年份、篇目、话题..."
                className="h-8 pl-8 pr-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none w-48 sm:w-60 text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 题型模块列表流 */}
      <div className="space-y-6">
        {/* 0. 我的导入题库卡片区（若用户通过 PDF 或文本提取了英语题） */}
        {(selectedType === 'all' || selectedType === 'custom') && customGroups.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Inbox className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>📥 我的导入题库（PDF 提取 / 自定义英语专项 · 共 {customQuestions.length} 题）</span>
              </h3>
              <span className="text-[11px] text-slate-400">{customGroups.length} 个题组</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {customGroups.map((grp) => (
                <div
                  key={grp.id}
                  onClick={() => setActiveItem({ type: 'custom_group', data: grp })}
                  className="rounded-2xl border border-teal-200/90 dark:border-teal-800/70 bg-gradient-to-br from-teal-50/40 via-white to-indigo-50/20 dark:from-slate-900 dark:via-slate-900/95 dark:to-teal-950/35 p-5 hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-teal-100/80 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-bold border border-teal-200/70 dark:border-teal-800">
                        {grp.hasSharedPassage ? '📖 双栏篇章题组' : '📝 独立专项题集'} · {grp.subjectLabel}
                      </span>
                      <span className="text-slate-400 font-mono">{grp.questions.length} 题</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors leading-snug">
                      {grp.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-serif">
                      {grp.sharedPassage
                        ? grp.sharedPassage.slice(0, 140) + '...'
                        : grp.questions[0]?.question?.slice(0, 120) || '自定义导入英语题目'}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-teal-700 dark:text-teal-300 font-medium">
                      {grp.hasSharedPassage ? '支持左文右题分栏与点词即查' : '支持逐题精练与解析对照'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform">
                      <span>进入刷题</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 1. 完形填空卡片区 */}
        {(selectedType === 'all' || selectedType === 'cloze') && filteredClozes.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-base">🧩</span>
                <span>完形填空专项 (Section I Use of English · 20空 10分)</span>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{filteredClozes.length} 篇收录</span>
                {selectedType === 'all' && filteredClozes.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('cloze')}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    查看全部 {filteredClozes.length} 篇 →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedType === 'all' ? filteredClozes.slice(0, 6) : filteredClozes).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem({ type: 'cloze', data: item })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200/60 dark:border-indigo-800/60">
                        {item.year} 年 · {item.examType === 'english_1' ? '英语(一)' : '英语(二)'}
                      </span>
                      <span className="text-slate-400 font-mono">约 {item.wordCount} 词</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200/60 dark:border-amber-800/50 px-2 py-0.5 rounded-md font-medium">
                      考查：{item.topic}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开始刷题</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. 传统阅读卡片区 */}
        {(selectedType === 'all' || selectedType === 'reading') && filteredReadings.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-base">📖</span>
                <span>传统阅读理解 (Section II Part A · 四选一精读 5题 10分)</span>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{filteredReadings.length} 篇收录</span>
                {selectedType === 'all' && filteredReadings.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('reading')}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    查看全部 {filteredReadings.length} 篇 →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedType === 'all' ? filteredReadings.slice(0, 6) : filteredReadings).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem({ type: 'reading', data: item })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200/60 dark:border-emerald-800/60">
                        {item.year} 年 · {item.examType === 'english_1' ? '英语(一)' : '英语(二)'} · {item.textNumber}
                      </span>
                      <span className="text-slate-400">{item.questions.length} 题选择</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-medium truncate max-w-[200px]">
                      {item.topic}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                      <span>题文联动精读</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. 新题型卡片区（精讲题组 + 历年真题提取） */}
        {(selectedType === 'all' || selectedType === 'new_type') && totalNewTypeCount > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-base">🔀</span>
                <span>新题型专项 (Section II Part B · 七选五 / 排序 / 小标题匹配 10分)</span>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{totalNewTypeCount} 篇收录</span>
                {selectedType === 'all' && totalNewTypeCount > 6 && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('new_type')}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    查看全部 {totalNewTypeCount} 篇 →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedType === 'all' ? filteredNewTypes.slice(0, 2) : filteredNewTypes).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem({ type: 'new_type', data: item })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold border border-purple-200/60 dark:border-purple-800/60">
                        {item.year} 年 · {item.examType === 'english_1' ? '英语(一)' : '英语(二)'}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 border border-amber-200/60 dark:border-amber-800/50 text-amber-800 dark:text-amber-200 text-[10px] font-bold">
                        {item.variantLabel}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400 font-mono">
                      7 选 5 逻辑槽位 · 支持双语对照
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开启逻辑推演</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}

              {(selectedType === 'all'
                ? filteredRealNewTypeGroups.slice(0, Math.max(0, 6 - Math.min(2, filteredNewTypes.length)))
                : filteredRealNewTypeGroups
              ).map((grp) => (
                <div
                  key={grp.id}
                  onClick={() => setActiveItem({ type: 'custom_group', data: grp })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold border border-purple-200/60 dark:border-purple-800/60">
                        {grp.year} 年 · {grp.examType === 'english_2' ? '英语(二)' : '英语(一)'}
                      </span>
                      <span className="flex items-center gap-1.5">
                        {grp.passageMissing && (
                          <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                            ⚠️ 原文缺失
                          </span>
                        )}
                        <span className="text-slate-400 font-mono">{grp.questions.length} 题</span>
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-snug">
                      {grp.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {grp.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400 font-mono">
                      全国统考真题 · 左文右题精练
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-purple-600 dark:text-purple-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开始刷题</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. 翻译卡片区（精讲题组 + 历年真题提取） */}
        {(selectedType === 'all' || selectedType === 'translation') && totalTranslationCount > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-base">✍️</span>
                <span>英汉翻译专项 (Section II Part C · 画线长难句 / 全文精译 10/15分)</span>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{totalTranslationCount} 篇收录</span>
                {selectedType === 'all' && totalTranslationCount > 6 && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('translation')}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    查看全部 {totalTranslationCount} 篇 →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedType === 'all' ? filteredTranslations.slice(0, 2) : filteredTranslations).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem({ type: 'translation', data: item })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200/60 dark:border-blue-800/60">
                        {item.year} 年 · {item.examType === 'english_1' ? '英语(一)' : '英语(二)'}
                      </span>
                      <span className="text-slate-400 font-mono">
                        {item.items.length} 题翻译
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.source}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400">
                      支持 AI 对照官方采分点流式批改
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开始翻译</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}

              {(selectedType === 'all'
                ? filteredRealTranslationGroups.slice(0, Math.max(0, 6 - Math.min(2, filteredTranslations.length)))
                : filteredRealTranslationGroups
              ).map((grp) => (
                <div
                  key={grp.id}
                  onClick={() => setActiveItem({ type: 'custom_group', data: grp })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200/60 dark:border-blue-800/60">
                        {grp.year} 年 · {grp.examType === 'english_2' ? '英语(二)' : '英语(一)'}
                      </span>
                      <span className="flex items-center gap-1.5">
                        {grp.passageMissing && (
                          <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                            ⚠️ 原文缺失
                          </span>
                        )}
                        <span className="text-slate-400 font-mono">
                          {grp.questions.length} 题翻译
                        </span>
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {grp.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {grp.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400">
                      全国统考真题 · 含参考译文与解析
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开始翻译</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(selectedType === 'all' || selectedType === 'writing') && totalWritingCount > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-base">📝</span>
                <span>写作真题 (Section III/IV Writing · 小作文 10 分 / 大作文 20 分)</span>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{totalWritingCount} 篇收录</span>
                {selectedType === 'all' && totalWritingCount > 6 && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('writing')}
                    className="text-[11px] font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                  >
                    查看全部 {totalWritingCount} 篇 →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedType === 'all'
                ? filteredRealWritingGroups.slice(0, 6)
                : filteredRealWritingGroups
              ).map((grp) => (
                <div
                  key={grp.id}
                  onClick={() => setActiveItem({ type: 'custom_group', data: grp })}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 font-bold border border-orange-200/60 dark:border-orange-800/60">
                        {grp.year} 年 · {grp.examType === 'english_2' ? '英语(二)' : '英语(一)'}
                      </span>
                      <span className="text-slate-400 font-mono">
                        {grp.questions.length} 道作文题
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug">
                      {grp.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {grp.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400">
                      全国统考真题 · 支持在线作答与 AI 批改
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-orange-600 dark:text-orange-400 group-hover:translate-x-0.5 transition-transform">
                      <span>开始写作</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── 分题型专项刷题专有全屏界面（Portal 挂载至 document.body，z-[75] 高于全局顶栏与伴学灵动岛） ── */}
      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[75] bg-[#f8fafc] dark:bg-slate-950 overflow-y-auto overscroll-contain animate-fade-in font-sans">
            <div className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md text-white shadow-md border-b border-slate-800">
              <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    ← 退出专项刷题
                  </button>
                  <div className="text-xs font-bold flex items-center gap-2 flex-wrap min-w-0">
                    <span className="truncate">
                      {activeItem.type === 'reading'
                        ? `${activeItem.data.year} 年 · ${activeItem.data.textNumber} · ${activeItem.data.title}`
                        : activeItem.data.title}
                    </span>
                    <span className="text-[10px] bg-indigo-500 px-1.5 py-0.5 rounded font-mono shrink-0">
                      {activeItem.type === 'cloze'
                        ? '完形填空专项'
                        : activeItem.type === 'reading'
                        ? '传统阅读精练'
                        : activeItem.type === 'new_type'
                        ? '新题型实战'
                        : activeItem.type === 'translation'
                        ? '英汉翻译实战'
                        : activeItem.data.subjectLabel || '专项题组'}
                    </span>
                  </div>
                </div>

                {onGoToPapers && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveItem(null)
                      onGoToPapers()
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    切换至整套真题模考 →
                  </button>
                )}
              </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
              {activeItem.type === 'cloze' && <EnglishClozeViewer exam={activeItem.data} />}
              {activeItem.type === 'reading' && <EnglishReadingViewer passage={activeItem.data} />}
              {activeItem.type === 'new_type' && <EnglishNewTypeViewer exam={activeItem.data} />}
              {activeItem.type === 'translation' && <EnglishTranslationViewer exam={activeItem.data} />}
              {activeItem.type === 'custom_group' && (
                <CustomEnglishGroupViewer group={activeItem.data} />
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

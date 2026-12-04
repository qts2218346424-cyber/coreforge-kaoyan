import {
  POLITICS_SUBJECT_META,
  type PoliticsQuestion,
  type PoliticsSubject,
} from '../../data/politicsQuestions'

export type PoliticsQuizMode = 'practice' | 'exam' | 'recite'
export type PoliticsQuestionSource = 'all' | 'real' | 'mock' | 'xiao' | 'custom'
export type PoliticsStatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked'

export const POLITICS_ERROR_REASONS = [
  '概念偷换',
  '多选漏选',
  '多选错选/多选',
  '时间轴混淆',
  '绝对化表述陷阱',
  '时政记忆模糊',
] as const

export interface PoliticsQuestionMeta {
  wrongCount: number
  errorReason?: string
  note?: string
  mistakeStatus?: 'active' | 'mastered'
  lastWrongAnswer?: string
  lastPracticedAt?: number
}

export interface PoliticsSessionRecord {
  id: string
  title: string
  mode: PoliticsQuizMode
  kind: 'real_paper' | 'special' | 'mistakes_retest' | 'favorites_retest'
  year?: number
  questionIds: string[]
  answers: Record<string, string | string[]>
  totalQuestions: number
  answeredCount: number
  correctCount: number
  wrongCount: number
  singleTotal: number
  singleCorrect: number
  multipleTotal: number
  multipleCorrect: number
  earnedPoints: number
  totalPoints: number
  timeTakenSec: number
  timeLimitSec?: number
  isOvertime?: boolean
  subjectBreakdown: Record<
    string,
    { total: number; answered: number; correct: number; wrong: number }
  >
  wrongQuestionIds: string[]
  createdAt: string
}

export interface PoliticsActiveDraft {
  id: string
  title: string
  mode: PoliticsQuizMode
  kind: 'real_paper' | 'special' | 'mistakes_retest' | 'favorites_retest'
  year?: number
  questionIds: string[]
  currentIndex: number
  answers: Record<string, string | string[]>
  multiBuffer: Record<string, string[]>
  flaggedIds: string[]
  timeSeconds: number
  timerMode: 'countdown' | 'elapsed'
  timeLimitSec?: number
  updatedAt: number
}

export interface PoliticsRealPaperSummary {
  year: number
  title: string
  questions: PoliticsQuestion[]
  singleCount: number
  multipleCount: number
  totalScore: number
  durationMinutes: number
  subjectsCovered: PoliticsSubject[]
}

export function getPoliticsQuestionSource(
  q: PoliticsQuestion
): Exclude<PoliticsQuestionSource, 'all'> {
  if (q.isCustom || q.id.startsWith('custom-')) return 'custom'
  if (q.id.startsWith('real-') || (q.sourceLabel && /全国硕士|真题/.test(q.sourceLabel))) {
    return 'real'
  }
  if (q.id.startsWith('mock-') || (q.sourceLabel && /模拟/.test(q.sourceLabel))) {
    return 'mock'
  }
  return 'xiao'
}

export function getPoliticsSourceBadge(q: PoliticsQuestion): {
  label: string
  source: Exclude<PoliticsQuestionSource, 'all'>
} {
  const src = getPoliticsQuestionSource(q)
  if (src === 'custom') return { label: '我的导入题库', source: src }
  if (src === 'real') {
    const m = q.id.match(/^real-(\d{4})-(\d+)/)
    if (m) return { label: `${m[1]} 真题 第${Number(m[2])}题`, source: src }
    return { label: q.sourceLabel || `${q.relatedYear || ''} 历年真题`, source: src }
  }
  if (src === 'mock') return { label: q.sourceLabel || '模拟题', source: src }
  return { label: '核心母题', source: src }
}

export function cleanPoliticsStem(raw: string): string {
  return String(raw || '')
    .replace(/\s*【选项】\s*$/g, '')
    .replace(/\(\s*\)\s*[。.]?\s*$/g, '（ ）')
    .replace(/\s+/g, ' ')
    .trim()
}

export function normalizePoliticsAnswer(
  ans: string | string[] | undefined
): string[] {
  if (!ans) return []
  if (Array.isArray(ans)) {
    return Array.from(
      new Set(
        ans
          .map((x) => String(x).trim().toUpperCase())
          .filter((x) => ['A', 'B', 'C', 'D'].includes(x))
      )
    ).sort()
  }
  const letters = String(ans)
    .toUpperCase()
    .match(/[ABCD]/g)
  return letters ? Array.from(new Set(letters)).sort() : []
}

export function formatPoliticsAnswer(
  ans: string | string[] | undefined
): string {
  return normalizePoliticsAnswer(ans).join('')
}

export function evaluatePoliticsAnswer(
  q: PoliticsQuestion,
  userAns: string | string[] | undefined
): {
  isAnswered: boolean
  isCorrect: boolean
  isPartialOnly: boolean
  hasWrongOption: boolean
  userLetters: string[]
  correctLetters: string[]
  scoreEarned: number
  maxScore: number
} {
  const maxScore = q.type === 'multiple' ? 2 : 1
  const userLetters = normalizePoliticsAnswer(userAns)
  const correctLetters = normalizePoliticsAnswer(q.answer)
  const isAnswered = userLetters.length > 0

  if (!isAnswered || correctLetters.length === 0) {
    return {
      isAnswered,
      isCorrect: false,
      isPartialOnly: false,
      hasWrongOption: false,
      userLetters,
      correctLetters,
      scoreEarned: 0,
      maxScore,
    }
  }

  const isCorrect =
    userLetters.length === correctLetters.length &&
    userLetters.every((x, i) => x === correctLetters[i])

  const hasWrongOption = userLetters.some((x) => !correctLetters.includes(x))
  const isPartialOnly =
    q.type === 'multiple' && !isCorrect && !hasWrongOption && userLetters.length < correctLetters.length

  return {
    isAnswered,
    isCorrect,
    isPartialOnly,
    hasWrongOption,
    userLetters,
    correctLetters,
    scoreEarned: isCorrect ? maxScore : 0,
    maxScore,
  }
}

export function buildRealExamPapers(
  questions: PoliticsQuestion[]
): PoliticsRealPaperSummary[] {
  const byYear = new Map<number, PoliticsQuestion[]>()
  for (const q of questions) {
    if (getPoliticsQuestionSource(q) !== 'real') continue
    const match = q.id.match(/^real-(\d{4})-(\d+)/)
    const year = match ? Number(match[1]) : q.relatedYear
    if (!year) continue
    const list = byYear.get(year) || []
    list.push(q)
    byYear.set(year, list)
  }

  const papers: PoliticsRealPaperSummary[] = []
  byYear.forEach((qs, year) => {
    const sorted = [...qs].sort((a, b) => {
      const na = Number(a.id.match(/^real-\d{4}-(\d+)/)?.[1] || 999)
      const nb = Number(b.id.match(/^real-\d{4}-(\d+)/)?.[1] || 999)
      return na - nb
    })
    const singleCount = sorted.filter((q) => q.type === 'single').length
    const multipleCount = sorted.filter((q) => q.type === 'multiple').length
    const totalScore = singleCount * 1 + multipleCount * 2
    const subjectsCovered = Array.from(new Set(sorted.map((q) => q.subject)))
    papers.push({
      year,
      title: `${year} 年全国考研政治真题（客观题整卷）`,
      questions: sorted,
      singleCount,
      multipleCount,
      totalScore,
      durationMinutes: 50,
      subjectsCovered,
    })
  })

  return papers.sort((a, b) => b.year - a.year)
}

export function computePoliticsSubjectStats(
  questions: PoliticsQuestion[],
  quizAnswers: Record<string, string | string[]>
): Array<{
  subject: PoliticsSubject
  shortLabel: string
  fullLabel: string
  total: number
  answered: number
  correct: number
  wrong: number
  accuracy: number | null
}> {
  return POLITICS_SUBJECT_META.map((meta) => {
    const pool = questions.filter((q) => q.subject === meta.value)
    let answered = 0
    let correct = 0
    let wrong = 0
    for (const q of pool) {
      const evalRes = evaluatePoliticsAnswer(q, quizAnswers[q.id])
      if (!evalRes.isAnswered) continue
      answered++
      if (evalRes.isCorrect) correct++
      else wrong++
    }
    return {
      subject: meta.value,
      shortLabel: meta.shortLabel,
      fullLabel: meta.fullLabel,
      total: pool.length,
      answered,
      correct,
      wrong,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : null,
    }
  })
}

export function formatDurationCompact(sec: number): string {
  const safe = Math.max(0, Math.floor(sec))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function formatRelativeTimeLabel(isoOrTs: string | number): string {
  const ts = typeof isoOrTs === 'number' ? isoOrTs : Date.parse(isoOrTs)
  if (!Number.isFinite(ts)) return '最近'
  const diff = Date.now() - ts
  const min = Math.floor(diff / 60000)
  if (min < 1) return '刚刚'
  if (min < 60) return `${min} 分钟前`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr} 小时前`
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes()
  ).padStart(2, '0')}`
}

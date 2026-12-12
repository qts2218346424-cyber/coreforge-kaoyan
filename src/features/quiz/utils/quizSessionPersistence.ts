import { getStoredUser } from '../../../services/auth'
import type { PaperCategory, PaperFilterSection } from '../../../data/examPapers'
import type { ActiveQuizQuestion } from './questionTopics'

export type QuizWorkspaceKey = 'cs_408' | 'math' | 'english' | 'all'
export type QuizWorkspaceRoute = '/cs408' | '/math' | '/english' | '/quiz'

export const QUIZ_SESSION_CHANGED_EVENT = 'coreforge-quiz-session-changed'

export interface QuizProgressRecord {
  id: string
  title: string
  mode: 'practice' | 'exam'
  categoryType: 'paper' | 'topic' | 'custom' | 'free'
  workspace?: QuizWorkspaceKey
  workspaceRoute?: QuizWorkspaceRoute
  isActiveSession?: boolean
  questions: ActiveQuizQuestion[]
  totalQuestions?: number
  currentIndex: number
  answers: Record<string, string>
  timeElapsed: number
  timerMode?: 'countdown' | 'elapsed'
  timeLimitMinutes?: number
  bookmarkedIds: string[]
  errorReasons: Record<string, string>
  scratchpads: Record<string, string>
  activePaperContext: {
    paperId: string
    title: string
    year: number
    category: PaperCategory
    section: PaperFilterSection
    totalScore: number
    durationMinutes: number
  } | null
  activeTopicLabel: string | null
  englishMeta?: {
    paperId: string
    paperKind: 'modular' | 'full_raw'
    rawSectionFilter?: string
    rawIsSubmitted?: boolean
    activeModularSection?: 'cloze' | 'reading' | 'new_type' | 'translation' | 'writing'
    activeReadingIndex?: number
  }
  updatedAt: number
}

export interface ActiveQuizSessionSummary {
  title: string
  workspace: QuizWorkspaceKey
  workspaceRoute: QuizWorkspaceRoute
  currentIndex: number
  totalQuestions: number
  answeredCount: number
  updatedAt: number
}

function getUserSuffix(): string {
  try {
    const user = getStoredUser()
    return user?.id ? String(user.id) : 'guest'
  } catch {
    return 'guest'
  }
}

export function getWorkspaceRoute(workspace: QuizWorkspaceKey): QuizWorkspaceRoute {
  if (workspace === 'cs_408') return '/cs408'
  if (workspace === 'math') return '/math'
  if (workspace === 'english') return '/english'
  return '/quiz'
}

export function getQuizProgressKey(workspace: QuizWorkspaceKey = 'all'): string {
  return `coreforge_quiz_progress_${getUserSuffix()}_${workspace}`
}

function getLegacyQuizProgressKey(): string {
  return `coreforge_quiz_progress_${getUserSuffix()}`
}

function emitQuizSessionChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUIZ_SESSION_CHANGED_EVENT))
  }
}

function parseQuizProgressRaw(raw: string | null): QuizProgressRecord | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as QuizProgressRecord
    if (
      parsed &&
      ((Array.isArray(parsed.questions) && parsed.questions.length > 0) ||
        Boolean(parsed.englishMeta?.paperId))
    ) {
      return parsed
    }
  } catch (e) {
    console.error('Failed to parse quiz progress record', e)
  }
  return null
}

export function loadSavedQuizProgress(workspace: QuizWorkspaceKey = 'all'): QuizProgressRecord | null {
  try {
    const scoped = parseQuizProgressRaw(localStorage.getItem(getQuizProgressKey(workspace)))
    if (scoped) return scoped
    // 兼容旧版本未分工作区的缓存
    const legacy = parseQuizProgressRaw(localStorage.getItem(getLegacyQuizProgressKey()))
    if (!legacy) return null
    if (workspace === 'all') return legacy
    const legacyWs = legacy.workspace
    if (legacyWs === workspace) return legacy
  } catch (e) {
    console.error('Failed to load saved quiz progress', e)
  }
  return null
}

export function saveQuizProgressToStorage(
  data: QuizProgressRecord,
  workspace: QuizWorkspaceKey = data.workspace || 'all'
): void {
  try {
    const normalized: QuizProgressRecord = {
      ...data,
      workspace,
      workspaceRoute: data.workspaceRoute || getWorkspaceRoute(workspace),
    }
    localStorage.setItem(getQuizProgressKey(workspace), JSON.stringify(normalized))
    emitQuizSessionChanged()
  } catch (e) {
    console.error('Failed to save quiz progress', e)
  }
}

export function clearQuizProgressFromStorage(workspace: QuizWorkspaceKey = 'all'): void {
  try {
    localStorage.removeItem(getQuizProgressKey(workspace))
    // 若旧 key 与当前工作区匹配或处于 all 空间，一并清理
    const legacyKey = getLegacyQuizProgressKey()
    const legacy = parseQuizProgressRaw(localStorage.getItem(legacyKey))
    if (legacy && (workspace === 'all' || legacy.workspace === workspace || !legacy.workspace)) {
      localStorage.removeItem(legacyKey)
    }
    emitQuizSessionChanged()
  } catch (e) {
    console.error('Failed to clear quiz progress', e)
  }
}

export function getLatestActiveQuizSession(): ActiveQuizSessionSummary | null {
  if (typeof window === 'undefined') return null
  const workspaces: QuizWorkspaceKey[] = ['cs_408', 'math', 'english', 'all']
  let best: QuizProgressRecord | null = null

  for (const ws of workspaces) {
    const rec = loadSavedQuizProgress(ws)
    if (!rec || !rec.isActiveSession || (!rec.questions?.length && !rec.englishMeta?.paperId)) continue
    if (!best || (rec.updatedAt || 0) > (best.updatedAt || 0)) {
      best = {
        ...rec,
        workspace: rec.workspace || ws,
        workspaceRoute: rec.workspaceRoute || getWorkspaceRoute(rec.workspace || ws),
      }
    }
  }

  if (!best) return null
  const ws = best.workspace || 'all'
  const answeredCount = Object.keys(best.answers || {}).filter((k) => Boolean(best?.answers[k])).length
  return {
    title: best.title,
    workspace: ws,
    workspaceRoute: best.workspaceRoute || getWorkspaceRoute(ws),
    currentIndex: best.currentIndex || 0,
    totalQuestions: best.totalQuestions || best.questions.length,
    answeredCount,
    updatedAt: best.updatedAt || 0,
  }
}

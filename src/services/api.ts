// API service layer for communicating with Express backend
import { getAuthHeaders, getAuthTokenHeaders, getStoredToken } from './auth'

const BASE = '/api'
const GATEWAY_RETRY_STATUSES = new Set([502, 503, 504])
const inFlightGetText = new Map<string, Promise<string>>()
let isReconnectingBannerActive = false
let reconnectingAutoClearTimer: ReturnType<typeof setTimeout> | null = null

function emitNetworkStatus(state: 'reconnecting' | 'online' | 'idle', message?: string) {
  if (typeof window === 'undefined') return
  if (state === 'reconnecting') {
    if (reconnectingAutoClearTimer) clearTimeout(reconnectingAutoClearTimer)
    reconnectingAutoClearTimer = setTimeout(() => {
      if (isReconnectingBannerActive) {
        isReconnectingBannerActive = false
        emitNetworkStatus('idle')
      }
    }, 8000)
  } else {
    if (reconnectingAutoClearTimer) {
      clearTimeout(reconnectingAutoClearTimer)
      reconnectingAutoClearTimer = null
    }
  }
  try {
    window.dispatchEvent(new CustomEvent('coreforge-network-status', { detail: { state, message } }))
  } catch { /* ignore */ }
}

function sleepWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
  if (!signal) return new Promise(resolve => setTimeout(resolve, ms))
  if (signal.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'))
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    signal.addEventListener('abort', onAbort, { once: true })
  })
}

async function resolveGatewayRetryDelayMs(res: Response | null, attempt: number): Promise<number> {
  const defaultDelays = [700, 1600]
  const fallback = defaultDelays[attempt] ?? 1600
  if (!res) return fallback
  try {
    const clone = res.clone()
    const body = await clone.json()
    const retryAfterSec = Number(body?.retryAfter)
    if (Number.isFinite(retryAfterSec) && retryAfterSec > 0) {
      return Math.min(4000, Math.max(500, Math.round(retryAfterSec * 1000)))
    }
  } catch { /* not JSON */ }
  return fallback
}

// Extract error message from response body, fall back to status text
async function extractErrorMessage(res: Response): Promise<string> {
  if (res.status === 401) {
    window.dispatchEvent(new CustomEvent('auth-unauthorized'))
  }
  try {
    const body = await res.json()
    if (body.error) return body.error
  } catch { /* not JSON */ }
  return `HTTP ${res.status} ${res.statusText}`
}

async function fetchTextWithTimeout(
  fullUrl: string,
  init: RequestInit,
  timeoutMs: number,
  retryOnGateway: boolean
): Promise<string> {
  const maxRetries = retryOnGateway ? 2 : 0
  const externalSignal = init.signal ?? undefined

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (externalSignal?.aborted) {
      throw new DOMException('Aborted', 'AbortError')
    }

    const controller = new AbortController()
    let timedOut = false
    const onExternalAbort = () => controller.abort(externalSignal?.reason)
    if (externalSignal) {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true })
    }
    const timer = timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true
          controller.abort(new Error('请求超时'))
        }, timeoutMs)
      : null

    try {
      const res = await fetch(fullUrl, {
        ...init,
        headers: {
          ...getAuthHeaders(),
          ...(init.headers as Record<string, string> | undefined),
        },
        signal: controller.signal,
      })

      if (!res.ok) {
        if (retryOnGateway && GATEWAY_RETRY_STATUSES.has(res.status) && attempt < maxRetries) {
          isReconnectingBannerActive = true
          emitNetworkStatus('reconnecting', '服务瞬时重连中，正在自动恢复…')
          const delayMs = await resolveGatewayRetryDelayMs(res, attempt)
          await sleepWithSignal(delayMs, externalSignal)
          continue
        }
        throw new Error(await extractErrorMessage(res))
      }

      if (isReconnectingBannerActive) {
        isReconnectingBannerActive = false
        emitNetworkStatus('online')
      }
      return await res.text()
    } catch (err: any) {
      if (externalSignal?.aborted) {
        throw err
      }
      const isNetworkOrTimeout =
        timedOut ||
        err?.name === 'TypeError' ||
        (err?.name === 'AbortError' && !externalSignal?.aborted)
      if (retryOnGateway && isNetworkOrTimeout && attempt < maxRetries) {
        isReconnectingBannerActive = true
        emitNetworkStatus('reconnecting', '服务瞬时重连中，正在自动恢复…')
        const delayMs = await resolveGatewayRetryDelayMs(null, attempt)
        await sleepWithSignal(delayMs, externalSignal)
        continue
      }
      if (timedOut) {
        if (isReconnectingBannerActive) {
          isReconnectingBannerActive = false
          emitNetworkStatus('idle')
        }
        throw new Error('请求超时，请检查网络或稍后重试')
      }
      if (isReconnectingBannerActive) {
        isReconnectingBannerActive = false
        emitNetworkStatus('idle')
      }
      throw err
    } finally {
      if (timer) clearTimeout(timer)
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort)
      }
    }
  }

  throw new Error('请求失败')
}

async function requestJSON<T>(
  url: string,
  init: RequestInit = {},
  options?: { timeoutMs?: number; retryOnGateway?: boolean; deduplicate?: boolean }
): Promise<T> {
  const method = (init.method || 'GET').toUpperCase()
  const isGet = method === 'GET'
  const timeoutMs = options?.timeoutMs ?? (isGet ? 30_000 : 120_000)
  const retryOnGateway = options?.retryOnGateway ?? isGet
  const deduplicate = options?.deduplicate ?? isGet
  const fullUrl = `${BASE}${url}`

  if (deduplicate && isGet && !init.signal) {
    const key = `${getStoredToken() || 'anon'}::${url}`
    let pending = inFlightGetText.get(key)
    if (!pending) {
      pending = fetchTextWithTimeout(fullUrl, { ...init, method: 'GET' }, timeoutMs, retryOnGateway).finally(() => {
        inFlightGetText.delete(key)
      })
      inFlightGetText.set(key, pending)
    }
    const raw = await pending
    return (raw ? JSON.parse(raw) : null) as T
  }

  const raw = await fetchTextWithTimeout(fullUrl, init, timeoutMs, retryOnGateway)
  return (raw ? JSON.parse(raw) : null) as T
}

async function fetchJSON<T>(url: string): Promise<T> {
  return requestJSON<T>(url, { method: 'GET' }, { timeoutMs: 30_000, retryOnGateway: true, deduplicate: true })
}

async function postJSON<T>(url: string, body: unknown = {}): Promise<T> {
  return requestJSON<T>(
    url,
    { method: 'POST', body: JSON.stringify(body) },
    { timeoutMs: 120_000, retryOnGateway: false, deduplicate: false }
  )
}

async function deleteJSON<T>(url: string): Promise<T> {
  return requestJSON<T>(
    url,
    { method: 'DELETE' },
    { timeoutMs: 120_000, retryOnGateway: false, deduplicate: false }
  )
}

async function putJSON<T>(url: string, body: unknown): Promise<T> {
  return requestJSON<T>(
    url,
    { method: 'PUT', body: JSON.stringify(body) },
    { timeoutMs: 120_000, retryOnGateway: false, deduplicate: false }
  )
}

async function delJSON<T>(url: string, body: unknown): Promise<T> {
  return requestJSON<T>(
    url,
    { method: 'DELETE', body: JSON.stringify(body) },
    { timeoutMs: 120_000, retryOnGateway: false, deduplicate: false }
  )
}

async function patchJSON<T>(url: string, body: unknown): Promise<T> {
  return requestJSON<T>(
    url,
    { method: 'PATCH', body: JSON.stringify(body) },
    { timeoutMs: 120_000, retryOnGateway: false, deduplicate: false }
  )
}

// ===== Types =====

export type ExamScopeId =
  | 'auto'
  | 'cs_408'
  | 'math_1'
  | 'math_2'
  | 'math_3'
  | 'politics'
  | 'english_1'
  | 'english_2'

export interface QuizFollowUpMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface GraphNode {
  id: string
  label: string
  group: string
  size: number
  path: string
  tags: string[]
  linkCount: number
}

export interface GraphLink {
  source: string
  target: string
  value: number
}

export interface GraphData {
  nodes: GraphNode[]
  links: GraphLink[]
}

export interface VaultStats {
  vaultPath: string
  connected: boolean
  totalNotes: number
  totalLinks: number
  totalTags: number
  totalWords: number
  avgWordsPerNote: number
  orphanNotes: number
  danglingLinks: number
  recentActivity: { date: string; modified: number; created: number }[]
  tagDistribution: { name: string; count: number }[]
  folderDistribution: { name: string; count: number }[]
}

export interface HealthCategory {
  name: string
  label: string
  score: number
  maxScore: number
  issues: { severity: string; message: string; note?: string }[]
}

export interface HealthReport {
  overallScore: number
  categories: HealthCategory[]
  stats: VaultStats
}

export interface FileListItem {
  path: string
  title: string
  tags: string[]
  modified: string
  wordCount: number
  score?: number
  snippet?: string
}

export interface FileDetail {
  path: string
  title: string
  frontmatter: Record<string, unknown>
  content: string
  links: string[]
  tags: string[]
  modified: string
  wordCount: number
  isSubstantive?: boolean
  backlinks?: Array<{ path: string; title: string }>
  relatedNotes?: Array<{ path: string; title: string; sharedTags: string[]; score: number }>
  noteCards?: any[]
}

export interface ValidWikilinkItem {
  title: string
  path: string
  subject?: string
  tags: string[]
}

let _validWikilinksLoaded = false
let _validWikilinksLastAt = 0
let _validWikilinksPromise: Promise<Map<string, ValidWikilinkItem>> | null = null
let _validWikilinksMap = new Map<string, ValidWikilinkItem>()

export function invalidateValidWikilinksCache() {
  _validWikilinksLastAt = 0
  _validWikilinksPromise = null
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent('coreforge-wikilinks-updated'))
    } catch {}
  }
}

export function hasValidWikilinksLoaded(): boolean {
  return _validWikilinksLoaded
}

export function resolveValidWikilink(rawTarget: string): ValidWikilinkItem | null {
  const clean = String(rawTarget || '')
    .split('#')[0]
    .split('^')[0]
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .replace(/\.md$/i, '')
    .toLowerCase()
  if (!clean) return null
  const byFull = _validWikilinksMap.get(clean)
  if (byFull) return byFull
  const base = clean.includes('/') ? clean.slice(clean.lastIndexOf('/') + 1) : clean
  return _validWikilinksMap.get(base) || null
}

export function stripInvalidWikilinksLocal(markdown: string): string {
  if (!markdown || !_validWikilinksLoaded) return markdown
  return markdown.replace(
    /(!?)\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (full, bang, target, alias) => {
      if (bang === '!') return full
      if (resolveValidWikilink(target)) return full
      return String(alias || target || '').trim()
    }
  )
}

export async function fetchValidWikilinks(force = false): Promise<Map<string, ValidWikilinkItem>> {
  const now = Date.now()
  if (!force && _validWikilinksLoaded && now - _validWikilinksLastAt < 60_000) {
    return _validWikilinksMap
  }
  if (!force && _validWikilinksPromise) {
    return _validWikilinksPromise
  }
  _validWikilinksPromise = (async () => {
    try {
      const res = await fetchJSON<{ items: ValidWikilinkItem[] }>('/vault/valid-wikilinks')
      const next = new Map<string, ValidWikilinkItem>()
      for (const item of res?.items || []) {
        const titleKey = String(item.title || '').trim().toLowerCase()
        const normPath = String(item.path || '').replace(/\\/g, '/').trim()
        const pathNoMd = normPath.replace(/\.md$/i, '').toLowerCase()
        const baseNoMd = (pathNoMd.includes('/') ? pathNoMd.slice(pathNoMd.lastIndexOf('/') + 1) : pathNoMd).trim()
        if (titleKey && !next.has(titleKey)) next.set(titleKey, item)
        if (baseNoMd && !next.has(baseNoMd)) next.set(baseNoMd, item)
        if (pathNoMd && !next.has(pathNoMd)) next.set(pathNoMd, item)
      }
      _validWikilinksMap = next
      _validWikilinksLoaded = true
      _validWikilinksLastAt = Date.now()
      return _validWikilinksMap
    } catch {
      return _validWikilinksMap
    } finally {
      _validWikilinksPromise = null
    }
  })()
  return _validWikilinksPromise
}

export interface TreeNode {
  name: string
  path: string
  type: 'folder' | 'file'
  children?: TreeNode[]
  ext?: string
}

export interface ChatResponse {
  reply: string
  citedNotes: {
    title: string
    path: string
    excerpt: string
    tags: string[]
  }[]
  timestamp: string
}

export interface IngestResult {
  originalName: string
  markdownPath: string
  wordCount: number
  domain?: string
  subject?: string
  tags: string[]
  entities: string[]
  wikilinks: number
  mocPath?: string
  questionsCount?: number
  preview: string
  method?: string
}

export interface IngestStatus {
  installed: boolean
  pythonVersion?: string
  error?: string
  supportedFormats: string[]
}

export interface ResearchGap {
  topic: string
  references: number
}

export interface ResearchResult {
  topic: string
  path: string
  wordCount: number
  preview: string
}

export interface LintFixResult {
  category: string
  fixed: number
  skipped: number
  details: { fixed: string[]; skipped: string[] }
}

export interface Flashcard {
  q: string
  a: string
}

export type BookScope = 'shared' | 'personal'
export type ResourceDomain = 'cs_408' | 'math' | 'english' | 'politics' | 'general'

export interface BookItem {
  id: string
  name: string
  relativePath: string
  fullPath: string
  domain: ResourceDomain
  category: string
  size: number
  ext: string
  lastModified: string
  isTextReadable: boolean
  isPdf?: boolean
  isHtml?: boolean
  fileType?: 'pdf' | 'html' | 'handout' | 'paper' | 'text'
  scope?: BookScope
  canManage?: boolean
  ownerName?: string
  extractedInfo?: {
    isExtracted: boolean
    noteTitle?: string
    notePath?: string
    questionCount?: number
    lastExtracted?: string
    mode?: 'concept' | 'question' | 'dual'
    chapterCount?: number
  }
}

export interface ChapterOutlineItem {
  id: string
  title: string
  rawContent: string
  subSections: string[]
  startPage?: number
  endPage?: number
  pageCount?: number
  exercisePagesCount?: number
}

export interface PdfInspectResult {
  success: boolean
  isPdf: boolean
  scope: BookScope
  relativePath: string
  fileSizeBytes: number
  totalPages: number
  outlineTitles: string[]
  isScannedImageOnly: boolean
  avgCharsPerPage?: number
  error?: string
}

export interface ScanTaskState {
  taskId: string
  userId: string
  scope: BookScope
  relativePath: string
  bookName: string
  domain: ResourceDomain
  subject: string
  mode: 'concept' | 'question' | 'dual'
  status: 'queued' | 'extracting' | 'scanning' | 'saving' | 'completed' | 'error'
  progress: number
  totalPages: number
  scannedPageRange: string
  currentChunk: number
  totalChunks: number
  currentPageRange: string
  stepMessage: string
  extractedQuestionsCount: number
  previewQuestions: any[]
  savedNotePath?: string
  note?: { title: string; suggestedPath: string; content: string }
  isScannedImageOnly: boolean
  warningMessage?: string
  error?: string
  createdAt: string
  updatedAt: string
}

export interface BookOutlineResult {
  success: boolean
  bookName: string
  inferredTitle: string
  domain: ResourceDomain
  subject: string
  totalPages?: number
  totalChapters: number
  chapters: ChapterOutlineItem[]
  fullOutline: string
}

export interface DeepExtractResult {
  success: boolean
  bookName: string
  chaptersCount: number
  totalQuestionsCount: number
  indexNoteTitle: string
  indexNotePath: string
  notes: Array<{ title: string; path: string; chapterTitle: string }>
  questions: any[]
  domain: string
  subject: string
}

export interface FlashcardResult {
  flashcards: Flashcard[]
  notePath: string
  noteTitle: string
}

export interface SubjectStats {
  subject: string
  totalNotes: number
  totalWords: number
  lastModified: string
}

export interface ReviewDueData {
  reviewQueue: {
    subject: string
    totalNotes: number
    totalWords: number
    lastModified: string
    dueCount: number
    dueNotes: {
      path: string
      title: string
      tags: string[]
      daysSinceModified: number
      priority: 'high' | 'medium' | 'low'
      interval: string
      wordCount: number
    }[]
  }[]
  stats: SubjectStats[]
}

export interface CloudEndpoint {
  id: string
  name: string
  apiFormat: 'anthropic' | 'openai'
  baseURL: string
  apiKey: string
  models: string[]
  defaultModel?: string
}

export interface OpenSourceCustomizationConfig {
  vault: {
    flashcardsDir: string
    aiNotesDir: string
    attachmentsDir: string
    ignoredPatterns: string[]
    autoWriteFrontmatter: boolean
    autoUpdateWikiLog: boolean
  }
  ai: {
    requestTimeoutSec: number
    globalSystemPrompt: string
    rulesFilePath: string
  }
  study: {
    dailyNewCardLimit: number
    dailyReviewLimit: number
    initialEasinessFactor: number
    mistakeReviewIntervals: number[]
  }
  workspace: {
    enabledModules: Record<string, boolean>
    customCss: string
  }
}

export interface DefaultBuiltinAiConfig {
  provider: 'antigravity' | 'claude-code' | 'codex' | 'ollama' | 'lm-studio' | 'web'
  model: string
  thinkingEffort: 'medium' | 'high'
}

export interface AppSettings {
  vaultPath: string
  port: number
  host?: string
  allowedOrigins?: string[]
  proxy?: string
  ai?: {
    apiKey: string
    baseURL: string
    model?: string
    models?: string[]
    provider?: 'anthropic' | 'openai-compatible'
    apiFormat?: 'anthropic' | 'openai'
    endpoints?: CloudEndpoint[]
    activeEndpointId?: string
  }
  localAgents?: {
    defaultProvider?: 'antigravity' | 'claude-code' | 'codex' | 'ollama' | 'lm-studio' | 'web'
    defaultModel?: string
    defaultThinkingEffort?: 'medium' | 'high'
    antigravityCommand?: string
    antigravityBridgeURL?: string
    antigravityBridgeToken?: string
    claudeCommand?: string
    codexCommand?: string
    defaultCwd?: string
    ollamaBaseURL?: string
    lmStudioBaseURL?: string
  }
  customization?: OpenSourceCustomizationConfig
  defaultBuiltinAi?: DefaultBuiltinAiConfig
  configPath?: string
}

export interface LocalAgentStatus {
  provider: 'antigravity' | 'claude-code' | 'codex' | 'ollama' | 'lm-studio'
  available: boolean
  command: string
  resolvedPath?: string
  version?: string
  detail?: string
  models?: string[]
  defaultModel?: string
  source?: 'local-host' | 'bridge-tunnel' | 'cloud-fallback'
  latencyMs?: number
  hostName?: string
  lastCheckedAt?: string
}

export type MentorObservationCategory = 'preference' | 'weakness' | 'strength' | 'goal' | 'habit'
export type MentorPacePreference = 'concise' | 'balanced' | 'detailed'

export interface MentorEvolutionNote {
  id: string
  category: MentorObservationCategory
  content: string
  source: 'ai' | 'auto' | 'user'
  updatedAt: string
}

export interface UserMentorProfile {
  userId: string
  agentId: string
  agentName: string
  version: number
  learningStyle: string
  pacePreference: MentorPacePreference
  communicationTone: string
  currentFocus: string[]
  masteredTopics: string[]
  recurringMistakes: string[]
  customDirectives: string[]
  observations: MentorEvolutionNote[]
  interactionCount: number
  updatedAt: string
  lastInteractionAt: string
}

export interface LocalSkill {
  id: string
  name: string
  displayName: string
  description: string
  source: 'claude' | 'agents' | 'codex' | 'antigravity' | 'plugin' | 'builtin'
  category: '研学与考研' | '文档与办公' | '开发与架构' | '安全与审计' | '浏览器与自动化' | '通用技能'
  path: string
  instructions: string
  allowedTools?: string[]
}

export type MemoryType = 'concept' | 'chunk' | 'mistake' | 'profile'
export type MemoryMastery = 'mastered' | 'learning' | 'weak'

export interface MemoryItem {
  id: string
  type: MemoryType
  title: string
  content: string
  subject: '数据结构' | '计算机组成' | '操作系统' | '计算机网络' | '高等数学' | '线性代数' | '概率论' | '考研全科'
  domain: 'cs_408' | 'math' | 'general'
  mastery?: MemoryMastery
  tags: string[]
  reviewCount: number
  lastReviewed: string
  examFrequency?: '高频核心' | '历年必考' | '常见陷阱' | '考点拔高'
  formulaKatex?: string
  createdAt: string
  updatedAt: string
}

export interface MemoryStats {
  total: number
  conceptsCount: number
  masteredCount: number
  learningCount: number
  weakCount: number
  mistakesCount: number
  chunksCount: number
  masteryRate: number
}

export interface AgentPersona {
  name: string
  role: string
  tone: string
  avatarEmoji?: string
  summary: string
}

export interface AgentDirective {
  id: string
  title: string
  content: string
  category: 'behavior' | 'knowledge' | 'preference' | 'habit'
  enabled: boolean
  lastUpdated: string
}

export interface UserProfileContext {
  targetExam: string
  targetSchool: string
  userBackground: string
  currentStage: string
  weakPoints: string[]
  customPreferences: string[]
}

export interface AgentMemoryConfig {
  persona: AgentPersona
  rules: string[]
  userProfile: UserProfileContext
  directives: AgentDirective[]
  lastUpdated: string
}

export interface DetailedErrorQuestion {
  id: string
  userId?: string
  domain: string
  subject: string
  chapter: string
  syllabusId: string
  question: string
  options: Record<string, string>
  optionsJson?: string
  userAnswer: string
  correctAnswer: string
  explanation: string
  errorType: string
  difficulty: string
  sourceNote: string
  status: 'active' | 'reviewing' | 'mastered'
  notes?: string
  createdAt: string
  updatedAt: string
  sm2?: {
    repetition: number
    intervalDays: number
    easinessFactor: number
    reviewCount: number
    nextReviewAt: string | null
  }
}

export interface ErrorNotebookStats {
  total: number
  active: number
  mastered: number
  dueToday: number
  subjectBreakdown: Record<string, number>
  errorTypeBreakdown: Record<string, number>
}

export interface ErrorQuestion {
  source: string
  question: string
  userAnswer: string
  correctAnswer: string
  explanation: string
  reviewCount: string
  nextReview: string
  _sourceFile?: string
}

export interface DailyReviewData {
  date: string
  dueQuestions: ErrorQuestion[]
  generatedQuestions: any[]
  stats: {
    totalQuestions: number
    masteredCount: number
    dueCount: number
    subjectCounts: Record<string, number>
    streakDays: number
  }
}

export interface VocabWord {
  word: string
  phonetic?: string
  definition: string
  example?: string
  exampleCn?: string
  frequency?: string
  unit?: number
  roots?: string
  synonyms?: string
  subject?: string
  reviews?: number
  reviewCount?: number
  nextReview?: string
  addedDate?: string
}

export interface VocabData {
  totalWords: number
  dueWords: number
  dueRecords: VocabWord[]
  suggested: Array<{ word: string; definition: string; phonetic?: string; example?: string; subject: string }>
  subjectDistribution: Record<string, number>
  stats: { mastered: number; learning: number; newWords: number }
}

// Extended Vocabulary Management Types
export type VocabDeckScope = 'all' | 'core_vocab' | 'custom' | 'high' | 'real_years'
export type VocabNewOrder = 'exam_freq' | 'recent_year' | 'unit'
export type VocabStudyMode = 'card' | 'quiz' | 'spell'

export interface VocabWordbookSummary {
  id: string
  name: string
  description?: string
  color?: string
  wordCount: number
  masteredCount?: number
  isDefault?: boolean
}

export interface VocabWordbookDetail extends VocabWordbookSummary {
  createdAt: string
  updatedAt: string
  items: VocabOverviewWord[]
}

export interface VocabUserSettings {
  dailyNewGoal: number
  dailyReviewLimit: number
  activeDeckScope: VocabDeckScope
  filterYear: number | null
  sourceBook: string
  newWordOrder: VocabNewOrder
  defaultMode: VocabStudyMode
  autoSpeak: boolean
  accent: 'en-US' | 'en-GB'
  speechRate: number
  maskInExample: boolean
  hideExampleCnDefault: boolean
  soundFx: boolean
}

export interface VocabOverviewWord {
  word: string
  phonetic: string
  definition: string
  example: string
  exampleCn: string
  frequency: string
  unit: number
  roots?: string
  synonyms?: string
  examAppearances?: string[]
  exampleSource?: '真题' | '词表'
  examYears?: number[]
  examCount?: number
  examMeaning?: string
  partOfSpeech?: string
  sourceBook?: string
  tags?: string[]
  reviews: number
  lapses?: number
  intervalDays?: number
  easeFactor?: number
  nextReview?: string
  status?: 'new' | 'learning' | 'review' | 'mastered' | 'ignored'
  isStarred?: boolean
  bookIds?: string[]
}

export interface VocabFreqSummaryItem {
  label: string
  total: number
  mastered: number
  learning: number
}

export interface VocabOverviewData {
  today: string
  settings: VocabUserSettings
  stats: {
    totalPool: number
    coreSyllabusCount?: number
    highFreqTotal?: number
    customCount: number
    learnedTotal: number
    mastered: number
    learning: number
    dueReviewCount: number
    unlearnedCount: number
    scopedRemainingCount?: number
    todayLearned: number
    todayReviewed: number
    starredCount: number
    streakDays?: number
    freqSummary?: VocabFreqSummaryItem[]
  }
  reviewQueue: VocabOverviewWord[]
  learnQueue: VocabOverviewWord[]
  starredQueue: VocabOverviewWord[]
  wordbooks?: VocabWordbookSummary[]
  wordBookMap?: Record<string, string[]>
  availableYears: number[]
  availableSources: string[]
}

export interface VocabBrowseItem {
  word: string
  phonetic: string
  definition: string
  example: string
  exampleCn: string
  frequency: string
  unit: number
  roots?: string
  synonyms?: string
  examAppearances?: string[]
  exampleSource?: '真题' | '词表'
  examYears?: number[]
  examCount?: number
  examMeaning?: string
  partOfSpeech?: string
  sourceBook?: string
  bookIds?: string[]
  progress: {
    status: string
    reviews: number
    intervalDays?: number
    nextReview: string
  } | null
}

export interface VocabBrowseData {
  words: VocabBrowseItem[]
  total: number
  page: number
  size: number
  units: number[]
  years?: number[]
  sources?: string[]
  stats: { total: number; mastered: number; learning: number; newWords: number; notAdded: number }
}

export interface VocabUnitProgress {
  unit: number
  total: number
  mastered: number
  learning: number
  newWords: number
  notAdded: number
}

export interface VocabStatsData {
  unitProgress: VocabUnitProgress[]
  frequencyDistribution: Record<string, { total: number; mastered: number; learning: number; newWords: number; notAdded: number }>
  overall: { total: number; mastered: number; learning: number; newWords: number; notAdded: number; masteredPct: number }
}

export interface VocabRootEntry {
  root: string
  meaning: string
  words: Array<{ word: string; definition: string; unit: number; frequency: string }>
}

export interface VocabRelationsData {
  roots: VocabRootEntry[]
  connections: Array<{ from: string; to: string; type: string }>
}

export interface VocabImportResult {
  imported: number
  updated?: number
  skipped: number
  errors: string[]
  total: number
  customTotal?: number
}

export interface DefuddleResult {
  url: string
  filePath: string
  title: string
  wordCount: number
  tags: string[]
  preview: string
}

export interface QueryResultItem {
  path: string
  title: string
  tags: string[]
  snippet: string
  score: number
}

export interface QueryResult {
  query: string
  results: QueryResultItem[]
  insights: string
  relatedTopics: string[]
}

export interface FoldSuggestion {
  type: 'move' | 'merge' | 'tag' | 'link' | 'create'
  description: string
  from: string
  to?: string
  reason: string
}

export interface FoldResult {
  totalNotes: number
  totalFolders: number
  folders: string[]
  analysis: string
  suggestions: FoldSuggestion[]
  proposedStructure: string[]
}

export interface ThinkBranch {
  id: string
  label: string
  color?: string
  children?: { id: string; label: string; note?: string }[]
}

export interface ThinkResult {
  center: { id: string; label: string; color?: string }
  branches: ThinkBranch[]
  connections: { from: string; to: string; label?: string }[]
  summary?: string
  canvas?: {
    nodes: { id: string; x: number; y: number; width: number; height: number; text: string; color?: string }[]
    edges: { id: string; fromNode: string; toNode: string }[]
  }
}

export interface VaultEvent {
  type: 'file-added' | 'file-changed' | 'file-deleted'
  path: string
  timestamp: string
}

export interface MusicFile {
  name: string
  path: string
  size: number
  ext: string
}

export interface MusicScanResult {
  path: string
  effectivePath?: string
  isDefault?: boolean
  files: MusicFile[]
}

export type StudyStage = 'not_started' | 'foundation' | 'reinforcement' | 'sprint' | 'mock'

export interface SubjectGoalConfig {
  stage: StudyStage
  targetScore: number
  manualProgress?: number
  note?: string
}

export type StudyTaskSource = 'custom' | 'auto' | 'ai'
export type StudyPlanPresetId = 'sprint' | 'balanced' | 'work' | 'custom'

export interface StudySubjectMinutes {
  cs_408: number
  math: number
  english: number
  politics: number
}

export interface StudyDailyTask {
  id: string
  title: string
  domain: 'cs_408' | 'math' | 'english' | 'politics' | 'general'
  done: boolean
  date: string
  source?: StudyTaskSource
  estimatedMinutes?: number
  recurring?: boolean
  route?: string
  actionLabel?: string
  reason?: string
  progressCurrent?: number
  progressTarget?: number
  progressUnit?: string
  completedAt?: string
}

export interface StudyGoalsConfig {
  userId: string
  targetSchool: string
  targetTotalScore: number
  weeklyQuestionGoal: number
  dailyQuestionGoal: number
  dailyVocabGoal: number
  dailyHours: number
  presetId: StudyPlanPresetId
  subjectMinutes: StudySubjectMinutes
  subjectGoals: {
    cs_408: SubjectGoalConfig
    math: SubjectGoalConfig
    english: SubjectGoalConfig
    politics: SubjectGoalConfig
  }
  dailyTasks: StudyDailyTask[]
  updatedAt: string
}

export interface StudyPlanLiveMetrics {
  today: string
  daysToExam: number
  todayQuestionsDone: number
  todayVocabDone: number
  vocabDueToday: number
  vocabMastered: number
  vocabPoolTotal: number
  flashcardsDue: number
  flashcardsForgotten: number
  errorPending: number
  errorMastered: number
  weeklyQuestionsDone: number
  subjectAccuracies: Record<'cs_408' | 'math' | 'english' | 'politics', { attempted: number; accuracy: number | null }>
  domainErrorPending: Record<'cs_408' | 'math' | 'english' | 'politics', number>
  weakestNodes: Array<{
    syllabusId: string
    domain: string
    subject: string
    topic: string
    score: number
    wrongCount: number
  }>
}

export interface StudyPlanResponse {
  today: string
  daysToExam: number
  plan: StudyGoalsConfig
  liveMetrics: StudyPlanLiveMetrics
  hasUndoSnapshot: boolean
}

export interface StudyPlanAiDiffItem {
  id: string
  type: 'add' | 'adjust' | 'replace'
  badge: string
  title: string
  domain: 'cs_408' | 'math' | 'english' | 'politics' | 'general'
  estimatedMinutes: number
  reason: string
  route?: string
  actionLabel?: string
  targetTaskId?: string
  newDailyQuestionGoal?: number
  newDailyVocabGoal?: number
}

export interface StudyPlanAiRecommendation {
  mode: 'ai' | 'rule'
  generatedAt: string
  summary: string
  insights: Array<{ title: string; detail: string; tone: 'urgent' | 'info' | 'tip' }>
  recommendedDailyHours: number
  recommendedQuestionGoal: number
  recommendedVocabGoal: number
  recommendedSubjectMinutes: StudySubjectMinutes
  diffItems: StudyPlanAiDiffItem[]
}

export interface StudyPlanApplyPayload {
  applySubjectMinutes?: boolean
  recommendedDailyHours?: number
  recommendedSubjectMinutes?: StudySubjectMinutes
  recommendedQuestionGoal?: number
  recommendedVocabGoal?: number
  selectedDiffItems: StudyPlanAiDiffItem[]
}

export interface StudySubjectProgress {
  key: 'cs_408' | 'math' | 'english' | 'politics'
  name: string
  subtitle: string
  maxScore: number
  stage: StudyStage
  targetScore: number
  manualProgress: number
  quizSessions: number
  attemptedQuestions: number
  correctQuestions: number
  accuracy: number | null
  lastPracticedAt: string | null
  errorsTotal: number
  errorsPending: number
  errorsMastered: number
  flashcardsTotal: number
  flashcardsDue: number
  booksTotal: number
  booksExtracted: number
  customQuestionsCount: number
  mastery: {
    total: number
    green: number
    yellow: number
    red: number
    avgScore: number
  } | null
}

export interface StudyProgressOverview {
  generatedAt: string
  today: string
  summary: {
    totalQuizSessions: number
    totalQuestionsAttempted: number
    totalCorrect: number
    overallAccuracy: number
    totalTimeMinutes: number
    weeklyQuestionsDone: number
    streakDays: number
    checkedInToday: boolean
    errorTotal: number
    errorPending: number
    errorMastered: number
    flashcardsTotal: number
    flashcardsDue: number
    flashcardsForgotten: number
    flashcardsMastered: number
    syllabusTotal: number
    syllabusMastered: number
    syllabusInProgress: number
    syllabusWeak: number
    vocabPoolTotal: number
    vocabLearned: number
    vocabMastered: number
    vocabLearning: number
    vocabDueToday: number
    booksTotal: number
    booksExtracted: number
    customQuestionsTotal: number
  }
  weeklyTrend: Array<{
    date: string
    label: string
    attempted: number
    correct: number
    accuracy: number
    sessions: number
  }>
  errorTypeDistribution: Array<{ name: string; count: number }>
  subjects: StudySubjectProgress[]
  weakestNodes: Array<{
    syllabusId: string
    domain: string
    subject: string
    topic: string
    score: number
    status: string
    attempted: number
    wrongCount: number
  }>
  recentErrors: Array<{
    id: string
    domain: string
    subject: string
    chapter: string
    question: string
    errorType: string
    updatedAt: string
  }>
  todayActions: Array<{
    id: string
    priority: 'urgent' | 'recommended' | 'advance'
    title: string
    description: string
    actionLabel: string
    targetType: 'tab' | 'route'
    target: string
  }>
  goals: StudyGoalsConfig
}

// ===== API Functions =====

export const api = {
  // ===== 多租户专属 AI 对话历史云端同步 =====
  getAiConversations: () => fetchJSON<{ success: boolean; conversations: any[] }>('/ai/conversations').then(r => r.conversations || []),
  saveAiConversations: (conversations: any[]) => postJSON<{ success: boolean; count: number }>('/ai/conversations', { conversations }),
  deleteAiConversation: (id: string) => delJSON<{ success: boolean; id: string }>(`/ai/conversations/${encodeURIComponent(id)}`, {}),

  getGraph: () => fetchJSON<GraphData>('/vault/graph'),

  getHealth: () => fetchJSON<HealthReport>('/vault/health'),

  getStats: () => fetchJSON<VaultStats>('/vault/stats'),

  getFiles: (query?: string) =>
    fetchJSON<FileListItem[]>(query ? `/vault/files?q=${encodeURIComponent(query)}` : '/vault/files'),

  getFile: (filePath: string) =>
    fetchJSON<FileDetail>(`/vault/file?path=${encodeURIComponent(filePath)}`),

  getTree: () => fetchJSON<TreeNode[]>('/vault/tree'),

  sendMessage: (message: string, history?: { role: 'user' | 'assistant'; content: string }[]) =>
    postJSON<ChatResponse>('/chat', { message, history }),

  refreshVault: () => postJSON<{ ok: boolean; noteCount: number }>('/vault/refresh', {}),
  openVaultFolder: () => postJSON<{ ok: boolean; vaultPath: string }>('/vault/open-folder', {}),
  exportSandboxZipUrl: () => `${BASE}/vault/export-zip`,

  // Folder & File CRUD
  createFolder: (folderPath: string) =>
    postJSON<{ ok: boolean; path: string; name: string }>('/vault/folder', { path: folderPath }),

  deleteFolder: (folderPath: string) =>
    delJSON<{ ok: boolean; deletedPath: string }>('/vault/folder', { path: folderPath }),

  createFile: async (filePath: string, content: string, frontmatter?: Record<string, unknown>) => {
    const res = await postJSON<FileDetail>('/vault/file', { path: filePath, content, frontmatter })
    invalidateValidWikilinksCache()
    return res
  },

  updateFile: async (filePath: string, content: string, frontmatter?: Record<string, unknown>) => {
    const res = await putJSON<FileDetail>('/vault/file', { path: filePath, content, frontmatter })
    invalidateValidWikilinksCache()
    return res
  },

  deleteFile: async (filePath: string) => {
    const res = await delJSON<{ ok: boolean; deletedPath: string }>('/vault/file', { path: filePath })
    invalidateValidWikilinksCache()
    return res
  },

  renameFile: async (oldPath: string, newPath: string) => {
    const res = await patchJSON<{ ok: boolean; newPath: string; linksUpdated: number }>('/vault/file/rename', { oldPath, newPath })
    invalidateValidWikilinksCache()
    return res
  },

  getValidWikilinks: () => fetchJSON<{ items: ValidWikilinkItem[]; count: number }>('/vault/valid-wikilinks'),

  generateDeepNote: (payload: { topic: string; subjectHint?: string; existingPath?: string }) =>
    postJSON<{
      success: boolean
      topic: string
      suggestedPath: string
      content: string
      relatedCount: number
      linkedMistakesCount: number
    }>('/vault/generate-deep-note', payload),

  // Document Ingest
  getIngestStatus: () => fetchJSON<IngestStatus>('/ingest/status'),

  uploadFile: async (file: File): Promise<IngestResult> => {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch(`${BASE}/ingest/upload`, {
      method: 'POST',
      headers: getAuthTokenHeaders(),
      body: formData,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }))
      throw new Error(err.error || `Upload failed: ${res.status}`)
    }
    return res.json()
  },

  // Auto-Research
  getResearchGaps: () => fetchJSON<{ gaps: ResearchGap[] }>('/research/gaps'),

  research: (topic?: string) =>
    postJSON<ResearchResult>('/research', topic ? { topic } : { auto: true }),

  // Lint Fix
  lintFix: (category: string, issueIndex?: number) =>
    postJSON<LintFixResult>('/vault/lint/fix', { category, issueIndex }),

  // Study
  generateFlashcards: (notePath: string) =>
    postJSON<FlashcardResult>('/study/flashcards', { notePath }),

  getReviewDue: () => fetchJSON<ReviewDueData>('/study/review-due'),

  getStudyProgressOverview: () => fetchJSON<StudyProgressOverview>('/study/progress-overview'),

  updateStudyProgressGoals: (patch: Partial<Omit<StudyGoalsConfig, 'userId' | 'updatedAt'>>) =>
    putJSON<{ success: boolean; goals: StudyGoalsConfig }>('/study/progress-goals', patch),

  getStudyPlan: () => fetchJSON<StudyPlanResponse>('/study/plan'),

  updateStudyPlan: (patch: Partial<Omit<StudyGoalsConfig, 'userId' | 'updatedAt'>>) =>
    putJSON<{ success: boolean } & StudyPlanResponse>('/study/plan', patch),

  toggleStudyPlanTask: (taskId: string) =>
    patchJSON<{ success: boolean; task: StudyDailyTask; plan: StudyGoalsConfig; liveMetrics: StudyPlanLiveMetrics; hasUndoSnapshot: boolean }>(
      `/study/plan/tasks/${encodeURIComponent(taskId)}/toggle`,
      {}
    ),

  optimizeStudyPlanWithAi: () =>
    postJSON<{ success: boolean; recommendation: StudyPlanAiRecommendation }>('/study/plan/ai-optimize', {}),

  applyStudyPlanAiOptimization: (payload: StudyPlanApplyPayload) =>
    postJSON<{ success: boolean } & StudyPlanResponse>('/study/plan/ai-apply', payload),

  undoStudyPlanAiOptimization: () =>
    postJSON<{ success: boolean } & StudyPlanResponse>('/study/plan/ai-undo', {}),

  getOfficialSyllabus2027: () =>
    fetchJSON<OfficialSyllabus2027Response>('/study/syllabus-official'),

  // Settings
  getSettings: () => fetchJSON<AppSettings>('/settings'),

  getSystemDoctor: () => fetchJSON<{
    status: 'healthy' | 'partial'
    summary: {
      passed: number
      total: number
      hasAnyAi: boolean
      vaultReady: boolean
    }
    checks: Array<{
      key: string
      title: string
      status: 'passed' | 'warning' | 'failed'
      detail: string
      fixCommand?: string
    }>
  }>('/system/doctor'),

  autoDiscover: () => fetchJSON<{
    vaults: Array<{
      id: string
      name: string
      path: string
      isOpen: boolean
      lastUsedTimestamp?: number
      noteCount?: number
      isRecommended?: boolean
    }>
    recommendedVault?: {
      id: string
      name: string
      path: string
      isOpen: boolean
      isRecommended?: boolean
    }
    agents: Array<{
      provider: string
      available: boolean
      version?: string
      detail?: string
      models?: string[]
      defaultModel?: string
    }>
    recommendedAgent?: any
    extractedCredentials?: {
      sourcePlugin: string
      vaultPath: string
      apiKey: string
      baseURL?: string
      model?: string
      provider?: string
    }
    currentConfig: {
      vaultPath: string
      aiModel?: string
      aiProvider?: string
      hasApiKey: boolean
    }
  }>('/system/auto-discover'),

  autoApplyDiscovered: (params?: { vaultPath?: string; applyExtractedAi?: boolean; selectedAgent?: string }) =>
    postJSON<{ ok: boolean; appliedConfig: any; message: string }>('/system/auto-apply', params || {}),

  updateSettings: (settings: {
    vaultPath?: string
    port?: number
    host?: string
    allowedOrigins?: string[]
    proxy?: string
    localAgents?: AppSettings['localAgents']
    customization?: {
      vault?: Partial<OpenSourceCustomizationConfig['vault']>
      ai?: Partial<OpenSourceCustomizationConfig['ai']>
      study?: Partial<OpenSourceCustomizationConfig['study']>
      workspace?: Partial<OpenSourceCustomizationConfig['workspace']>
    }
    ai?: {
      apiKey: string
      baseURL: string
      model?: string
      models?: string[]
      provider?: 'anthropic' | 'openai-compatible'
      apiFormat?: 'anthropic' | 'openai'
      endpoints?: CloudEndpoint[]
      activeEndpointId?: string
    }
  }) =>
    putJSON<{
      ok: boolean
      vaultPath: string
      aiConfigured: boolean
      customization?: OpenSourceCustomizationConfig
      defaultBuiltinAi?: DefaultBuiltinAiConfig
    }>('/settings', settings),

  exportSettingsConfig: (redactSecrets = true) =>
    fetchJSON<{
      exportedAt: string
      appVersion: string
      redacted: boolean
      config: Record<string, any>
    }>(`/settings/export?redactSecrets=${redactSecrets ? '1' : '0'}`),

  importSettingsConfig: (payload: Record<string, any>) =>
    postJSON<{
      ok: boolean
      message: string
      customization?: OpenSourceCustomizationConfig
      defaultBuiltinAi?: DefaultBuiltinAiConfig
    }>('/settings/import', payload),

  exportLocalBackup: () =>
    fetchJSON<{
      exportedAt: string
      appVersion: string
      vaultPath: string
      data: Record<string, any>
    }>('/settings/backup-data'),

  // Filesystem browse (for folder picker)
  fsBrowse: (dirPath?: string) => {
    const url = dirPath ? `/fs/browse?path=${encodeURIComponent(dirPath)}` : '/fs/browse'
    return fetchJSON<{ current?: string; parent?: string | null; entries: { name: string; path: string }[] }>(url)
  },

  fsExists: (dirPath: string) =>
    fetchJSON<{ exists: boolean; isDirectory?: boolean }>(`/fs/exists?path=${encodeURIComponent(dirPath)}`),

  // AI Models
  fetchAIModels: (params?: { endpointId?: string; baseURL?: string; apiKey?: string }) => {
    const q = new URLSearchParams()
    if (params?.endpointId) q.set('endpointId', params.endpointId)
    if (params?.baseURL) q.set('baseURL', params.baseURL)
    if (params?.apiKey) q.set('apiKey', params.apiKey)
    const qs = q.toString()
    return fetchJSON<{
      endpoints?: CloudEndpoint[]
      models: { id: string; name: string; model?: string; endpointId?: string; endpointName?: string }[]
      current: string
      source: string
      message?: string
    }>(`/ai/models${qs ? `?${qs}` : ''}`)
  },
  testAI: (params?: string | { model?: string; endpointId?: string; apiKey?: string; baseURL?: string; apiFormat?: 'anthropic' | 'openai' }) => {
    const body = typeof params === 'string' ? { model: params } : (params || {})
    return postJSON<{ ok: boolean; provider?: string; model?: string; reply?: string; error?: string; status?: number }>('/ai/test', body)
  },

  testProxy: (proxy?: string) =>
    postJSON<{ ok: boolean; latency: number; message: string }>('/test-proxy', { proxy }),

  getLocalAgentStatus: (refresh?: boolean) =>
    fetchJSON<{
      agents: LocalAgentStatus[]
      defaultCwd: string
      defaultBuiltinAi?: DefaultBuiltinAiConfig
      scannedAt?: string
    }>(refresh ? '/local-agents/status?refresh=1' : '/local-agents/status'),

  syncLocalAgentModels: () =>
    postJSON<{
      success: boolean
      agents: LocalAgentStatus[]
      deletedModels?: string[]
      scannedAt?: string
      summary?: { availableCount: number; totalModels: number; hostBridgeOnline: boolean }
      defaultCwd: string
    }>('/local-agents/sync-models', {}),

  addLocalModel: (provider: LocalAgentStatus['provider'], model: string) =>
    postJSON<{ success: boolean; agents: LocalAgentStatus[]; deletedModels: string[]; message: string }>('/local-agents/add-model', { provider, model }),

  deleteLocalModel: (model: string, provider?: LocalAgentStatus['provider']) =>
    postJSON<{ success: boolean; agents: LocalAgentStatus[]; deletedModels: string[]; message: string }>('/local-agents/delete-model', { model, provider }),

  undeleteLocalModel: (model: string) =>
    postJSON<{ success: boolean; agents: LocalAgentStatus[]; deletedModels: string[]; message: string }>('/local-agents/undelete-model', { model }),

  restoreLocalModels: () =>
    postJSON<{ success: boolean; agents: LocalAgentStatus[]; deletedModels: string[]; message: string }>('/local-agents/restore-models', {}),

  getDeletedModels: () =>
    fetchJSON<{ success: boolean; deletedModels: string[] }>('/local-agents/deleted-models'),

  getMentorProfiles: () =>
    fetchJSON<{ success: boolean; userId: string; profiles: UserMentorProfile[] }>('/mentor-profiles'),

  getMentorProfile: (agentId: string) =>
    fetchJSON<{ success: boolean; profile: UserMentorProfile }>(`/mentor-profiles/${encodeURIComponent(agentId)}`),

  updateMentorProfile: (
    agentId: string,
    patch: Partial<{
      agentName: string
      learningStyle: string
      pacePreference: MentorPacePreference
      communicationTone: string
      currentFocus: string[]
      masteredTopics: string[]
      recurringMistakes: string[]
      customDirectives: string[]
      addDirective: string
      removeDirective: string
      addWeakness: string[]
      addMastered: string[]
      addFocus: string[]
      category: MentorObservationCategory
      observation: string
      removeObservationId: string
    }>,
  ) => putJSON<{ success: boolean; profile: UserMentorProfile }>(`/mentor-profiles/${encodeURIComponent(agentId)}`, patch),

  resetMentorProfile: (agentId: string) =>
    deleteJSON<{ success: boolean; profile: UserMentorProfile; message: string }>(`/mentor-profiles/${encodeURIComponent(agentId)}`),

  getLocalSkills: () =>
    fetchJSON<{ success: boolean; skills: LocalSkill[]; totalCount: number; categories: string[]; sources: string[] }>('/local-agents/skills'),

  syncLocalSkills: () =>
    postJSON<{ success: boolean; skills: LocalSkill[]; totalCount: number; categories: string[]; sources: string[]; scannedCount: number }>('/local-agents/sync-skills', {}),

  // AI Visual Memory Warehouse (agent.md)
  getAgentMemoryConfig: () =>
    fetchJSON<{ success: boolean; config: AgentMemoryConfig; rawMarkdown: string; filePath: string }>('/memory/agent-config'),

  saveAgentMemoryConfig: (config: AgentMemoryConfig) =>
    postJSON<{ success: boolean; config: AgentMemoryConfig; rawMarkdown: string; filePath: string; message: string }>('/memory/agent-config', { config }),

  saveRawAgentMarkdown: (rawMarkdown: string) =>
    postJSON<{ success: boolean; config: AgentMemoryConfig; rawMarkdown: string; filePath: string; message: string }>('/memory/agent-config', { rawMarkdown }),

  addAgentDirective: (directive: { title: string; content: string; category?: string; enabled?: boolean }) =>
    postJSON<{ success: boolean; directive: AgentDirective }>('/memory/directive', directive),

  updateAgentDirective: (id: string, patch: Partial<AgentDirective>) =>
    putJSON<{ success: boolean; directive: AgentDirective }>(`/memory/directive/${id}`, patch),

  deleteAgentDirective: (id: string) =>
    delJSON<{ success: boolean }>(`/memory/directive/${id}`, {}),

  resetAgentMemoryDefault: () =>
    postJSON<{ success: boolean; config: AgentMemoryConfig; rawMarkdown: string; filePath: string; message: string }>('/memory/reset-default', {}),

  getAllMemories: () =>
    fetchJSON<{ success: boolean; memories: MemoryItem[]; stats: MemoryStats }>('/memory/all'),

  addMemory: (item: Partial<MemoryItem>) =>
    postJSON<{ success: boolean; item: MemoryItem }>('/memory/item', item),

  updateMemory: (id: string, patch: Partial<MemoryItem>) =>
    putJSON<{ success: boolean; item: MemoryItem }>(`/memory/item/${id}`, patch),

  deleteMemory: (id: string) =>
    delJSON<{ success: boolean }>(`/memory/item/${id}`, {}),

  exportMemoryToObsidian: (data: { memoryId?: string; title: string; content: string; tags?: string[]; subject?: string }) =>
    postJSON<{ success: boolean; notePath: string; message: string }>('/memory/export-to-obsidian', data),

  // Obsidian AI plugin config detection
  detectAIPlugins: () =>
    fetchJSON<{ plugins: { pluginId: string; displayName: string; apiKey: string; baseURL: string; model: string; hasConfig: boolean }[] }>('/obsidian/plugins/ai-config'),

  importAIPluginConfig: (pluginId: string) =>
    postJSON<{ ok: boolean; imported: { pluginId: string; displayName: string; baseURL: string; model: string } }>('/obsidian/plugins/import-ai-config', { pluginId }),

  // Daily Error Log & Quiz Errors
  saveErrorQuestion: (params: {
    question: any
    userAnswer: string
    errorType: string
    notes?: string
  }) => postJSON<{ success: boolean; savedPath: string; fileName: string; syllabus?: any }>('/quiz/save-error', params),

  // ── 新一代错题攻克中心体系 API ──
  getErrorNotebookStats: () =>
    fetchJSON<{ success: boolean; stats: ErrorNotebookStats }>('/quiz/errors/stats'),

  getErrorNotebookList: (params?: {
    subject?: string
    status?: string
    errorType?: string
    search?: string
    domain?: string
  }) => {
    const q = new URLSearchParams()
    if (params?.subject && params.subject !== 'all' && params.subject !== '全部') q.set('subject', params.subject)
    if (params?.status && params.status !== 'all' && params.status !== '全部') q.set('status', params.status)
    if (params?.errorType && params.errorType !== 'all' && params.errorType !== '全部') q.set('errorType', params.errorType)
    if (params?.search) q.set('search', params.search)
    if (params?.domain) q.set('domain', params.domain)
    const qs = q.toString()
    return fetchJSON<{ success: boolean; errors: DetailedErrorQuestion[]; total: number }>(`/quiz/errors${qs ? `?${qs}` : ''}`)
  },

  updateErrorNotebookQuestion: (id: string, updates: {
    status?: 'active' | 'reviewing' | 'mastered'
    errorType?: string
    notes?: string
    userAnswer?: string
    difficulty?: string
  }) => patchJSON<{ success: boolean; id: string; status?: string; notes?: string; errorType?: string }>(`/quiz/errors/${id}`, updates),

  deleteErrorNotebookQuestion: (id: string) =>
    deleteJSON<{ success: boolean; id: string }>(`/quiz/errors/${id}`),

  batchUpdateErrorNotebook: (data: {
    ids: string[]
    action: 'update_status' | 'delete' | 'update_error_type'
    status?: 'active' | 'mastered'
    errorType?: string
  }) => postJSON<{ success: boolean; count: number; action: string }>(`/quiz/errors/batch`, data),

  syncVaultErrors: () =>
    postJSON<{ success: boolean; importedCount: number }>('/quiz/errors/sync-vault', {}),

  parseQuizText: (params: { text: string; domain?: string; subject?: string }) =>
    postJSON<{ questions: any[] }>('/quiz/parse-text', params),

  getCustomQuestions: () => fetchJSON<{ questions: any[] }>('/quiz/custom'),

  saveCustomQuestions: (questions: any[]) => postJSON<{ success: boolean; count: number; total: number }>('/quiz/custom', { questions }),
  deleteCustomQuestion: (id: string) => deleteJSON<{ success: boolean; remaining: number }>(`/quiz/custom/${id}`),

  generateQuizVariants: (question: any) => postJSON<{ variants: any[] }>('/quiz/variant', { question }),

  generateQuizFromNote: (params: {
    title: string
    content: string
    path?: string
    domain?: string
    examScope?: ExamScopeId
    subject?: string
    preferredMathScope?: 'math_1' | 'math_2' | 'math_3'
    model?: string
  }) =>
    postJSON<{
      success: boolean
      subject: string
      domain: string
      examScope: ExamScopeId
      examScopeLabel: string
      questions: any[]
    }>('/quiz/generate-from-note', params),

  replaceQuizQuestion: (params: {
    title?: string
    content?: string
    path?: string
    domain?: string
    examScope?: ExamScopeId
    subject?: string
    preferredMathScope?: 'math_1' | 'math_2' | 'math_3'
    rejectedQuestion: any
    reason?: 'out_of_scope' | 'too_hard' | 'too_easy' | 'different_angle'
    existingQuestions?: string[]
    model?: string
  }) =>
    postJSON<{
      success: boolean
      question: any
      domain: string
      subject: string
      examScope: ExamScopeId
      examScopeLabel: string
    }>('/quiz/replace-question', params),

  askQuizFollowUp: (params: {
    question: any
    userAnswer?: string
    examScope?: ExamScopeId
    noteTitle?: string
    followUpQuestion: string
    history?: QuizFollowUpMessage[]
    model?: string
  }) =>
    postJSON<{
      success: boolean
      answer: string
    }>('/quiz/followup', params),

  // Daily Error Log
  addErrorLog: (data: { notePath?: string; question: string; userAnswer?: string; correctAnswer: string; explanation?: string }) =>
    postJSON<{ ok: boolean; path: string; totalQuestions: number }>('/study/error-log', data),

  getErrorLog: (date?: string) =>
    fetchJSON<{ date: string; questions: ErrorQuestion[]; path: string }>(`/study/error-log${date ? `?date=${date}` : ''}`),

  getDailyReview: () => fetchJSON<DailyReviewData>('/study/daily-review'),

  markReviewComplete: (date: string, questionIndex: number, result: 'mastered' | 'hard' | 'easy') =>
    postJSON<{ ok: boolean }>('/study/review-complete', { date, questionIndex, result }),

  // Vocabulary
  getVocabulary: () => fetchJSON<VocabData>('/study/vocabulary'),

  addVocabulary: (words: Array<{ word: string; definition: string; phonetic?: string; example?: string; subject?: string }>) =>
    postJSON<{ ok: boolean; added: number; total: number }>('/study/vocabulary/add', { words }),

  reviewVocabulary: (word: string, result: 'known' | 'fuzzy' | 'unknown') =>
    postJSON<{ ok: boolean; word: string; reviewCount: number; nextReview: string }>('/study/vocabulary/review', { word, result }),

  generateVocabulary: (subject?: string, notePath?: string) =>
    postJSON<{ words: Array<{ word: string; definition: string; phonetic?: string; example?: string; subject: string }> }>('/study/vocabulary/generate', { subject, notePath }),

  // Vocabulary Management (Extended & Structured Learning/Review)
  getVocabOverview: () => fetchJSON<VocabOverviewData>('/vocab/overview'),

  getVocabSettings: () => fetchJSON<{ settings: VocabUserSettings }>('/vocab/settings'),

  saveVocabSettings: (settings: Partial<VocabUserSettings>) =>
    putJSON<{ ok: boolean; settings: VocabUserSettings }>('/vocab/settings', settings),

  submitVocabSession: (payload: {
    word: string
    sessionType: 'learn' | 'review'
    result: 'known' | 'fuzzy' | 'unknown' | 'mastered'
  }) =>
    postJSON<{
      ok: boolean
      word: string
      status: string
      reviews: number
      intervalDays: number
      nextReview: string
    }>('/vocab/session/submit', payload),

  toggleVocabStar: (word: string, starred: boolean, bookId?: string) =>
    postJSON<{ ok: boolean; starredWords: string[]; bookIds?: string[] }>('/vocab/star', {
      word,
      starred,
      ...(bookId ? { bookId } : {}),
    }),

  getVocabWordbooks: () =>
    fetchJSON<{ wordbooks: VocabWordbookDetail[]; wordBookMap: Record<string, string[]> }>(
      '/vocab/wordbooks'
    ),

  createVocabWordbook: (payload: { name: string; description?: string; color?: string }) =>
    postJSON<{ ok: boolean; wordbook: VocabWordbookDetail }>('/vocab/wordbooks', payload),

  updateVocabWordbook: (
    id: string,
    payload: { name?: string; description?: string; color?: string }
  ) => putJSON<{ ok: boolean; wordbook: VocabWordbookDetail }>(`/vocab/wordbooks/${encodeURIComponent(id)}`, payload),

  deleteVocabWordbook: (id: string) =>
    deleteJSON<{ ok: boolean }>(`/vocab/wordbooks/${encodeURIComponent(id)}`),

  updateWordbookWords: (id: string, words: string[], action: 'add' | 'remove' = 'add') =>
    postJSON<{ ok: boolean; wordCount: number; wordBookMap: Record<string, string[]> }>(
      `/vocab/wordbooks/${encodeURIComponent(id)}/words`,
      { words, action }
    ),

  assignWordToWordbooks: (word: string, bookIds: string[]) =>
    postJSON<{ ok: boolean; bookIds: string[]; wordBookMap: Record<string, string[]> }>(
      '/vocab/wordbooks/assign',
      { word, bookIds }
    ),

  getAllVocab: (params?: {
    page?: number
    size?: number
    unit?: number
    year?: number
    sourceBook?: string
    bookId?: string
    frequency?: string
    status?: string
    sort?: string
    search?: string
  }) => {
    const q = new URLSearchParams()
    if (params?.page) q.set('page', String(params.page))
    if (params?.size) q.set('size', String(params.size))
    if (params?.unit) q.set('unit', String(params.unit))
    if (params?.year) q.set('year', String(params.year))
    if (params?.sourceBook) q.set('sourceBook', params.sourceBook)
    if (params?.bookId) q.set('bookId', params.bookId)
    if (params?.frequency) q.set('frequency', params.frequency)
    if (params?.status) q.set('status', params.status)
    if (params?.sort) q.set('sort', params.sort)
    if (params?.search) q.set('search', params.search)
    return fetchJSON<VocabBrowseData>(`/vocab/all?${q.toString()}`)
  },

  getVocabStats: () => fetchJSON<VocabStatsData>('/vocab/stats'),

  getVocabRelations: (root?: string) =>
    fetchJSON<VocabRelationsData>(`/vocab/relations${root ? `?root=${encodeURIComponent(root)}` : ''}`),

  importVocab: (
    format: 'csv' | 'json',
    data: string,
    options?: { mergeMode?: 'overwrite' | 'skip'; sourceBook?: string }
  ) =>
    postJSON<VocabImportResult>('/vocab/import', {
      format,
      data,
      mergeMode: options?.mergeMode || 'overwrite',
      sourceBook: options?.sourceBook || '',
    }),

  clearCustomVocab: () => deleteJSON<{ ok: boolean; total: number }>('/vocab/custom'),

  // Music
  scanMusicFolder: (folderPath?: string) => {
    const q = folderPath ? `?path=${encodeURIComponent(folderPath)}` : ''
    return fetchJSON<MusicScanResult>(`/music/scan${q}`)
  },

  getMusicStreamUrl: (filePath: string) =>
    `${BASE}/music/stream?path=${encodeURIComponent(filePath)}`,

  getMusicPath: () =>
    fetchJSON<{ musicPath: string; effectivePath?: string; isDefault?: boolean }>('/music/path'),

  setMusicPath: (musicPath: string) =>
    putJSON<{ ok: boolean; musicPath: string; effectivePath?: string }>('/music/path', { musicPath }),

  uploadMusicFiles: async (files: File[]): Promise<{ ok: boolean; files: MusicFile[]; message?: string }> => {
    const formData = new FormData()
    for (const f of files) {
      formData.append('files', f)
    }
    const headers: Record<string, string> = {}
    const token = getStoredToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    const res = await fetch(`${BASE}/music/upload`, {
      method: 'POST',
      headers,
      body: formData,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }))
      throw new Error(err.error || `音乐上传失败: ${res.status}`)
    }
    return res.json()
  },

  deleteMusicFile: (filePath: string) =>
    postJSON<{ ok: boolean; files: MusicFile[] }>('/music/delete', { path: filePath }),

  // Wiki Skills
  defuddle: (url: string, targetFolder?: string) =>
    postJSON<DefuddleResult>('/defuddle', { url, targetFolder }),

  query: (query: string, limit?: number) =>
    postJSON<QueryResult>('/query', { query, limit }),

  fold: (targetFolder?: string) =>
    postJSON<FoldResult>('/fold', { targetFolder }),

  think: (topic: string, depth?: number) =>
    postJSON<ThinkResult>('/think', { topic, depth }),

  // Duplicates
  getDuplicates: () =>
    fetchJSON<{ pairs: Array<{ fileA: string; fileB: string; similarity: number; matchType: 'prefix' | 'jaccard' | 'title'; longerFile: string; shorterFile: string }> }>('/vault/duplicates'),

  mergeDuplicates: (pairs: { keepFile: string; mergeFile: string; mode: string }[]) =>
    postJSON<{ results: Array<{ keepFile: string; mergedFile: string; success: boolean; appendedChars: number; error?: string }> }>('/vault/duplicates/merge', { pairs }),

  // Tag management
  getVaultTags: () =>
    fetchJSON<{ tags: Array<{ name: string; count: number; files: string[] }> }>('/vault/tags'),

  renameTag: (oldTag: string, newTag: string) =>
    postJSON<{ oldTag: string; newTag: string; filesUpdated: number }>('/vault/tags/rename', { oldTag, newTag }),

  mergeTags: (keepTag: string, mergeTag: string) =>
    postJSON<{ keepTag: string; mergeTag: string; filesUpdated: number }>('/vault/tags/merge', { keepTag, mergeTag }),

  deleteTag: (tag: string) =>
    postJSON<{ tag: string; filesUpdated: number }>('/vault/tags/delete', { tag }),

  // Fold apply
  foldApply: (suggestions: FoldSuggestion[]) =>
    postJSON<{
      results: Array<{ index: number; success: boolean; action: string; error?: string }>,
      summary: { total: number; succeeded: number; failed: number },
      backupPath: string
    }>('/fold/apply', { suggestions }),

  // Reorganize
  reorganize: (mode: 'preview' | 'execute', targetFolder?: string) =>
    postJSON<{
      proposedMoves: Array<{ file: string; currentFolder: string; proposedFolder: string; reason: string }>,
      executionResults?: {
        results: Array<{ index: number; success: boolean; action: string; error?: string }>,
        summary: { total: number; succeeded: number; failed: number },
        backupPath: string
      }
    }>('/vault/reorganize', { mode, targetFolder }),

  // Rollback
  rollback: (backupPath: string) =>
    postJSON<{ ok: boolean; restored: number }>('/vault/rollback', { backupPath }),

  // Schedule
  getScheduleStatus: () =>
    fetchJSON<{
      enabled: boolean; intervalMinutes: number; autoApplySafe: boolean;
      safeCategories: string[]; lastRun: string | null; schedulerStatus: string
    }>('/schedule/status'),

  updateScheduleConfig: (patch: { enabled?: boolean; intervalMinutes?: number; autoApplySafe?: boolean; safeCategories?: string[] }) =>
    postJSON<{ ok: boolean }>('/schedule/config', patch),

  runScheduleNow: () =>
    postJSON<{ ok: boolean; fixed: number; message: string }>('/schedule/run-now', {}),

  // Books & Materials
  getBooks: () => fetchJSON<{ books: BookItem[] }>('/books/list'),
  getBookRawUrl: (relativePath: string, scope?: BookScope) => {
    const q = new URLSearchParams()
    q.set('path', relativePath)
    if (scope) q.set('scope', scope)
    const token = getStoredToken()
    if (token) q.set('token', token)
    return `${BASE}/books/raw?${q.toString()}`
  },
  readBook: (relativePath: string, scope?: BookScope) =>
    postJSON<{ content: string; name: string; totalPages?: number; isScannedImageOnly?: boolean }>('/books/read', { relativePath, scope }),
  inspectBook: (relativePath: string, scope?: BookScope) =>
    postJSON<PdfInspectResult>('/books/inspect', { relativePath, scope }),
  startBookScan: (data: {
    relativePath: string
    scope?: BookScope
    domain?: ResourceDomain
    subject?: string
    mode?: 'concept' | 'question' | 'dual'
    startPage?: number
    endPage?: number
    maxChunks?: number
  }) => postJSON<{ success: boolean; task: ScanTaskState }>('/books/scan-start', data),
  getBookScanStatus: (taskId: string) =>
    fetchJSON<{ success: boolean; task: ScanTaskState }>(`/books/scan-status/${encodeURIComponent(taskId)}`),
  getBookScanTasks: () =>
    fetchJSON<{ success: boolean; tasks: ScanTaskState[] }>('/books/scan-tasks'),
  autoExtractBook: (data: {
    relativePath: string
    scope?: BookScope
    domain?: ResourceDomain
    subject?: string
    mode?: 'concept' | 'question' | 'dual'
    customText?: string
    startPage?: number
    endPage?: number
  }) => postJSON<{
    success: boolean
    isScannedImageOnly?: boolean
    totalPages?: number
    scannedPageRange?: string
    note?: { title: string; suggestedPath: string; content: string }
    questions: any[]
    savedNotePath?: string
    questionsCount: number
    newlyAddedCount?: number
    warningMessage?: string
    domain: string
    subject: string
  }>('/books/auto-extract', data),
  batchAutoExtractBooks: (items: Array<{ relativePath: string; scope?: BookScope; mode?: 'concept' | 'question' | 'dual' }>) =>
    postJSON<{ success: boolean; queued?: boolean; count: number; results: any[] }>('/books/batch-auto-extract', { items }),
  getBookOutline: (relativePath: string, scope?: BookScope) =>
    postJSON<BookOutlineResult>('/books/outline', { relativePath, scope }),
  deepExtractBook: (data: {
    relativePath: string
    scope?: BookScope
    domain?: ResourceDomain
    subject?: string
    selectedChapterIds?: string[]
    mode?: 'concept' | 'question' | 'dual'
  }) => postJSON<DeepExtractResult>('/books/deep-extract', data),

  // ===== SM-2 艾宾浩斯记忆与考点热力 =====
  gradeSM2Card: (params: { cardId: string; grade: number; subject?: string; title?: string; syllabusId?: string }) =>
    postJSON<{ success: boolean; cardId: string; state: any; retentionRate: number }>('/study/sm2/grade', params),

  getSM2DueCards: (subject?: string) =>
    fetchJSON<{ today: string; totalDue: number; cards: Array<any> }>(`/study/sm2/due${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`),

  getMasteryHeatmap: (domain?: 'cs_408' | 'math' | 'english' | 'politics') =>
    fetchJSON<{ timestamp: string; summaries: Array<{ domain: string; totalPoints: number; masteredCount: number; inProgressCount: number; weakCount: number; averageScore: number; tree: any[] }> }>(`/study/mastery-heatmap${domain ? `?domain=${domain}` : ''}`),

  updateMasteryStatus: (params: { syllabusId: string; status: 'red' | 'yellow' | 'green'; score?: number }) =>
    postJSON<{ success: boolean; record: any }>('/study/mastery-update', params),

  getMasteryNodeDetail: (syllabusId: string) =>
    fetchJSON<{ success: boolean; detail: { node: any; record: any; errorQuestions: any[] } }>(`/study/mastery-node-detail?syllabusId=${encodeURIComponent(syllabusId)}`),

  // ===== 考研 AI 启发式分步思维链辅导 =====
  askStepTutor: (params: {
    mode: 'hint' | 'audit' | 'formula' | 'followup'
    questionText: string
    subject?: string
    studentSteps?: string
    optionsText?: string
    provider?: string
    model?: string
  }) =>
    postJSON<{ mode: 'hint' | 'audit' | 'formula' | 'followup'; syllabusMatch?: { id: string; subject: string; level1: string; level2: string; level3: string }; content: string; engineUsed?: string }>('/ai/tutor/step', params),

  // ===== 笔记附件与图片上传接口 =====
  uploadAttachment: async (file: File | Blob, prefix = 'image', customFilename?: string): Promise<AttachmentResult> => {
    const formData = new FormData()
    formData.append('file', file, customFilename || (file instanceof File ? file.name : `${prefix}.png`))
    formData.append('prefix', prefix)
    if (customFilename) {
      formData.append('filename', customFilename)
    }
    const res = await fetch(`${BASE}/vault/attachment`, {
      method: 'POST',
      headers: getAuthTokenHeaders(),
      body: formData,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }))
      throw new Error(err.error || `上传附件失败: ${res.status}`)
    }
    return res.json()
  },

  uploadBase64Attachment: async (base64: string, prefix = 'drawing', filename?: string): Promise<AttachmentResult> => {
    return postJSON<AttachmentResult>('/vault/attachment', { base64, prefix, filename })
  },

  // ===== 随页手写笔迹图层 (Strokes) =====
  getStrokes: (notePath: string) =>
    fetchJSON<{ strokes: HandwritingStroke[] }>(`/vault/strokes?path=${encodeURIComponent(notePath)}`),

  saveStrokes: (notePath: string, strokes: HandwritingStroke[]) =>
    postJSON<{ success: boolean; count: number }>('/vault/strokes', { path: notePath, strokes }),

  // ===== 习题册错题秒录（660/880/1800/王道/肖1000） =====
  getBookMistakes: (params?: {
    status?: 'active' | 'mastered' | 'all'
    domain?: string
    bookId?: string
    questionType?: string
    dueOnly?: boolean
  }) => {
    const qs = new URLSearchParams()
    if (params?.status) qs.set('status', params.status)
    if (params?.domain) qs.set('domain', params.domain)
    if (params?.bookId) qs.set('bookId', params.bookId)
    if (params?.questionType) qs.set('questionType', params.questionType)
    if (params?.dueOnly) qs.set('dueOnly', 'true')
    const suffix = qs.toString()
    return fetchJSON<{
      items: BookMistakeItem[]
      summary: { activeCount: number; dueCount: number; masteredCount: number }
      dueItems: BookMistakeItem[]
    }>(`/book-mistakes${suffix ? `?${suffix}` : ''}`)
  },

  createBookMistake: (payload: {
    bookId: string
    bookName: string
    domain: string
    subject: string
    chapterId: string
    chapterName: string
    questionNo: string
    reason: string
    questionType?: string
    syllabusId?: string
    coursewareId?: string
    photoData?: string
    note?: string
  }) =>
    postJSON<{
      success: boolean
      item: BookMistakeItem
      isDuplicateBumped: boolean
      message: string
    }>('/book-mistakes', payload),

  reviewBookMistake: (id: string, result: 'correct' | 'wrong', masterNow = false) =>
    postJSON<{ success: boolean; item: BookMistakeItem; message: string }>(
      `/book-mistakes/${encodeURIComponent(id)}/review`,
      { result, masterNow }
    ),

  updateBookMistake: (
    id: string,
    patch: Partial<Pick<BookMistakeItem, 'reason' | 'questionType' | 'syllabusId' | 'coursewareId' | 'note' | 'status'>>
  ) =>
    patchJSON<{ success: boolean; item: BookMistakeItem }>(
      `/book-mistakes/${encodeURIComponent(id)}`,
      patch
    ),

  deleteBookMistake: (id: string) =>
    deleteJSON<{ success: boolean }>(`/book-mistakes/${encodeURIComponent(id)}`),

  exportBookMistakesMd: (domain?: string) => {
    const suffix = domain && domain !== 'all' ? `?domain=${encodeURIComponent(domain)}` : ''
    return fetchJSON<{ filename: string; markdown: string; count: number }>(`/book-mistakes/export-md${suffix}`)
  },

  // ===== 目标院校分差诊断 + 首页今日清单 =====
  getScoreGap: () => fetchJSON<ScoreGapSummary>('/study/score-gap'),

  getTodayChecklist: () => fetchJSON<TodayChecklistResponse>('/study/today-checklist'),

  updateGoalSettings: (payload: {
    targetSchool?: string
    targetMajor?: string
    lastYearCutoff?: number
    targetTotalScore?: number
    estimatedSelfScores?: { cs_408?: number; math?: number; english?: number; politics?: number }
    stageOverride?: 'auto' | 'foundation' | 'reinforcement' | 'sprint'
  }) => putJSON<{ success: boolean; goals: any }>('/study/progress-goals', payload),

  // ===== 复试 AI 模拟导师追问 =====
  askRetestInterviewer: (payload: {
    questionTitle: string
    subject: string
    standardPoints: string[]
    history: Array<{ role: 'interviewer' | 'candidate'; content: string }>
    candidateAnswer: string
    round: number
    followUpScripts?: string[]
  }) =>
    postJSON<{
      mode: 'ai' | 'local'
      feedback: string
      scoreDelta: number
      followUpQuestion: string
      hint: string
      finished: boolean
    }>('/ai/retest-interview', payload),
}

export interface BookMistakeItem {
  id: string
  userId: string
  bookId: string
  bookName: string
  domain: string
  subject: string
  chapterId: string
  chapterName: string
  questionNo: string
  reason: string
  questionType: string
  syllabusId: string
  coursewareId: string
  photoData: string
  note: string
  reviewStage: number
  nextReviewAt: string
  lastReviewedAt: string
  reviewCount: number
  wrongCount: number
  status: 'active' | 'mastered'
  createdAt: string
  updatedAt: string
}

export interface ScoreGapSubjectEstimate {
  domain: 'math' | 'cs_408' | 'english' | 'politics'
  label: string
  maxScore: number
  estimatedScore: number
  targetScore: number
  accuracy: number | null
  attempted: number
  source: 'practice' | 'self' | 'baseline'
}

export interface ScoreGapSummary {
  targetSchool: string
  targetMajor: string
  lastYearCutoff: number
  targetScore: number
  estimatedTotal: number
  gap: number
  subjectEstimates: ScoreGapSubjectEstimate[]
  easiestGain: {
    label: string
    domain: string
    accuracy: number
    potentialPoints: number
    route: string
    reason: string
  }
  hasConfiguredTarget: boolean
}

export interface TodayChecklistItem {
  id: string
  title: string
  subtitle: string
  count: number
  unit: string
  done: boolean
  route: string
  actionLabel: string
  priority: number
}

export interface TodayChecklistResponse {
  today: string
  daysToExam: number
  stageOverride: 'auto' | 'foundation' | 'reinforcement' | 'sprint'
  stage: 'foundation' | 'reinforcement' | 'sprint'
  stageLabel: string
  monthsHint: string
  stageTip: string
  flashcardsDue: number
  quizErrorsPending: number
  todayQuestionsDone: number
  todayVocabDone: number
  bookMistakesSummary: {
    activeCount: number
    dueCount: number
    masteredCount: number
  }
  bookMistakesDue: BookMistakeItem[]
  weakestNode: {
    syllabusId: string
    domain: string
    subject: string
    topic: string
    score: number
    wrongCount: number
  } | null
  scoreGap: ScoreGapSummary
  checklistItems: TodayChecklistItem[]
}

export interface HandwritingPoint {
  x: number
  y: number
  pressure?: number
}

export interface HandwritingStroke {
  id?: string
  points: HandwritingPoint[]
  color: string
  size: number
  tool: 'pen' | 'highlighter' | 'eraser'
}

export interface AttachmentResult {
  success: boolean
  filename: string
  relativePath: string
  url: string
  markdown: string
  standardMarkdown: string
}


export interface OfficialSyllabusChapter {
  title: string
  items: string[]
}

export interface OfficialSyllabusSubject {
  name: string
  scoreInfo: string
  chapterCount: number
  objectives: string[]
  chapters: OfficialSyllabusChapter[]
}

export interface OfficialSyllabusDoc {
  scope: 'cs_408' | 'math_1'
  code: string
  title: string
  version: string
  publisher: string
  totalScore: number
  durationMinutes: number
  examNature: string
  examTargets: string[]
  applicableMajors?: string
  weights: Array<{ subject: string; weight: string; score: string }>
  questionTypes: Array<{ name: string; detail: string; score: number }>
  subjects: OfficialSyllabusSubject[]
  changeNote: string
  sources: Array<{ label: string; url: string }>
}

export interface OfficialSyllabus2027Response {
  version: string
  updatedAt: string
  docs: Record<'cs_408' | 'math_1', OfficialSyllabusDoc>
  metadata: Record<string, unknown>
  nodeCounts: {
    cs_408: number
    math_1: number
  }
}

// Check if the API is available
export async function checkApiHealth(): Promise<boolean> {
  try {
    await fetchJSON('/vault/stats')
    return true
  } catch {
    return false
  }
}

// ===== 五层认知记忆 · 六角色多智能体协同 · 自我进化闭环 API =====

export type {
  AgentContribution,
  CognitiveDomain,
  CollaborationPlan,
  CollaborationPreference,
  CollaborationReport,
  EvolutionOverview,
  EvolutionProposal,
  MemoryOverview,
  QuizEvolutionFeedback,
  RoleCatalogItem,
  TeachingStrategyId,
} from '../../shared/cognitive'

import type {
  CognitiveDomain as CogDomain,
  CollaborationReport as CogReport,
  EvolutionOverview as CogEvoOverview,
  EvolutionProposal as CogEvoProposal,
  MemoryOverview as CogMemOverview,
  QuizEvolutionFeedback as CogEvoFeedback,
  RoleCatalogItem as CogRole,
} from '../../shared/cognitive'

export const cognitiveApi = {
  getMemory(params?: { sessionId?: string; domain?: CogDomain; query?: string }): Promise<{ success: boolean; overview: CogMemOverview }> {
    const qs = new URLSearchParams()
    if (params?.sessionId) qs.set('sessionId', params.sessionId)
    if (params?.domain) qs.set('domain', params.domain)
    if (params?.query) qs.set('query', params.query)
    const suffix = qs.toString() ? `?${qs.toString()}` : ''
    return fetchJSON(`/cognitive/memory${suffix}`)
  },
  consolidateMemory(): Promise<{ success: boolean; consolidation: { activeCount: number; archivedCount: number; mergedCount: number }; profile: CogMemOverview['profile'] }> {
    return postJSON('/cognitive/memory/consolidate', {})
  },
  addEpisode(payload: { domain?: CogDomain; subject?: string; topic?: string; summary: string; outcome?: 'positive' | 'negative' | 'neutral'; kind?: string }): Promise<{ success: boolean }> {
    return postJSON('/cognitive/memory/episode', payload)
  },
  getTeam(): Promise<{ success: boolean; roster: CogRole[]; stats: { briefingCount: number; chatCount: number; totalInterventions: number; evaluatedCount: number } }> {
    return fetchJSON('/cognitive/team')
  },
  collaborate(payload: { prompt?: string; useAi?: boolean }): Promise<{ success: boolean; report: CogReport }> {
    return postJSON('/cognitive/collaborate', payload)
  },
  getEvolution(): Promise<{ success: boolean; overview: CogEvoOverview }> {
    return fetchJSON('/cognitive/evolution')
  },
  evaluateEvolution(): Promise<{ success: boolean; feedback: CogEvoFeedback; overview: CogEvoOverview }> {
    return postJSON('/cognitive/evolution/evaluate', {})
  },
  applyProposal(id: string): Promise<{ success: boolean; proposal: CogEvoProposal; plan: StudyGoalsConfig; overview: CogEvoOverview }> {
    return postJSON(`/cognitive/evolution/proposals/${encodeURIComponent(id)}/apply`, {})
  },
  revertProposal(id: string): Promise<{ success: boolean; proposal: CogEvoProposal; plan: StudyGoalsConfig; overview: CogEvoOverview }> {
    return postJSON(`/cognitive/evolution/proposals/${encodeURIComponent(id)}/revert`, {})
  },
  dismissProposal(id: string): Promise<{ success: boolean; proposal: CogEvoProposal; overview: CogEvoOverview }> {
    return postJSON(`/cognitive/evolution/proposals/${encodeURIComponent(id)}/dismiss`, {})
  },
}

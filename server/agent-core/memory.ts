import { randomUUID } from 'node:crypto'
import type {
  CitedNoteSummary,
  CognitiveDomain,
  CognitiveIntent,
  EpisodicMemoryRecord,
  FiveLayerMemorySnapshot,
  LongTermLearningProfile,
  MemoryLayerStatus,
  MemoryOverview,
  SemanticMemoryDigest,
  SemanticMemoryFact,
  SessionMemoryRecord,
  SpecialistRoleId,
  SubjectProfileStats,
  TeachingStrategyId,
  WeakMasteryNodeSummary,
  WorkingMemory,
} from '../../shared/cognitive.js'
import { database } from '../db/database.js'
import { loadAgentMemoryConfig } from '../memory-store.js'
import {
  computeMemoryActivityScore,
  hybridSearchNotes,
  recordTemporalFact,
} from '../services/memory-consolidation.js'
import { listUserMentorProfiles } from '../services/mentor-evolution.js'
import type { VaultNote } from '../vault-parser.js'
import fs from 'node:fs'
import path from 'node:path'
import { resolvePathInsideRoot } from '../utils/security.js'
import { WIKI_MEMORY_JSON_REL_PATH } from '../services/memory-consolidation.js'
import {
  COGNITIVE_DOMAINS,
  DOMAIN_LABELS,
  detectAllCognitiveDomains,
  normalizeCognitiveDomain,
} from './evolution.js'

const STOP_WORDS = new Set([
  '什么', '怎么', '如何', '为什么', '请问', '讲解', '分析', '一下', '这个', '那个',
  '帮我', '详细', '通俗', '举例', '意思', '区别', '联系', '过程', '原理', '我们',
  '你的', '这里', '那里', '一个', '两个', '可以', '需要', '应该', '问题', '题目',
  '答案', '选项', '思路', '方法', '条件', '结论', '已知', '如果', '因为', '所以',
  '就是', '没有', '不是', '复习', '考研', '真题', '笔记', '一下', '梳理', '总结',
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'what', 'how', 'why',
])

export function extractCognitiveKeywords(rawText: string): string[] {
  const clean = String(rawText || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/【当前伴读知识库笔记[\s\S]*?】/g, ' ')
    .slice(-600)
    .toLowerCase()
  const out = new Set<string>()
  for (const w of clean.match(/[a-z][a-z0-9_+-]{1,18}/g) || []) {
    if (!STOP_WORDS.has(w) && (w.length >= 3 || /^(os|ip|pv|io|dp|lr|ll|db)$/.test(w))) {
      out.add(w)
    }
  }
  for (const run of clean.match(/[\u4e00-\u9fa5]{2,12}/g) || []) {
    if (!STOP_WORDS.has(run) && run.length <= 6) {
      out.add(run)
    }
    if (run.length >= 4) {
      for (let i = 0; i <= run.length - 2; i += 2) {
        const sub = run.slice(i, i + 2)
        if (!STOP_WORDS.has(sub)) out.add(sub)
      }
    }
  }
  return [...out].slice(0, 12)
}

export function inferCognitiveIntent(prompt: string, domains: CognitiveDomain[]): CognitiveIntent {
  const text = String(prompt || '')
  if (domains.length >= 2 || /全科|跨科|联合|四科/.test(text)) return 'cross_subject'
  if (/(计划|规划|时间分配|日程|作息|多少分钟|几天)/.test(text)) return 'study_plan'
  if (/(错题|复盘|诊断|总错|总是错|反复错|错因|卡壳|会诊|为什么老错)/.test(text)) return 'review_errors'
  if (/(出题|考我|自测|练习|变式|专项训练|刷题)/.test(text)) return 'practice_drill'
  return 'concept_qa'
}

function extractActiveNoteTitle(prompt: string): string | undefined {
  const match = String(prompt || '').match(/【当前伴读知识库笔记[：:]\s*([^】\n]{1,60})/)
  return match?.[1]?.trim() || undefined
}

/**
 * 裁剪末尾未闭合的 LaTeX 公式片段（兼容历史 SQLite 已被旧版 .slice 截断的旧记录）
 */
export function repairTrailingBrokenMath(input: string): string {
  const s = String(input || '').replace(/\s+/g, ' ').trim()
  if (!s) return ''
  const singleDollars: number[] = []
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue }
    if (s[i] === '$') {
      if (s[i + 1] === '$') { i++; continue }
      singleDollars.push(i)
    }
  }
  if (singleDollars.length % 2 === 1) {
    const lastOpen = singleDollars[singleDollars.length - 1]
    return `${s.slice(0, lastOpen).replace(/[，,；;、：:\s]+$/, '')}…`
  }
  return s
}

/**
 * 公式边界安全截断：避免在 $...$ / $$...$$ / \(...\) / \[...\] 内部暴力腰斩产生乱码。
 */
export function safeTruncateMathText(input: string, maxLen: number): string {
  const normalized = String(input || '').replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLen) return repairTrailingBrokenMath(normalized)

  // 扫描所有数学公式区间 [start, end)
  const spans: Array<{ start: number; end: number }> = []
  let i = 0
  while (i < normalized.length) {
    if (normalized[i] === '\\') {
      const next = normalized[i + 1]
      if (next === '(' || next === '[') {
        const closeToken = next === '(' ? '\\)' : '\\]'
        const closeIdx = normalized.indexOf(closeToken, i + 2)
        if (closeIdx !== -1) {
          spans.push({ start: i, end: closeIdx + 2 })
          i = closeIdx + 2
          continue
        }
        spans.push({ start: i, end: normalized.length })
        break
      }
      i += 2
      continue
    }
    if (normalized[i] === '$') {
      const isDouble = normalized[i + 1] === '$'
      const delim = isDouble ? '$$' : '$'
      let j = i + delim.length
      let closeIdx = -1
      while (j < normalized.length) {
        if (normalized[j] === '\\') { j += 2; continue }
        if (isDouble && normalized[j] === '$' && normalized[j + 1] === '$') {
          closeIdx = j
          break
        }
        if (!isDouble && normalized[j] === '$') {
          closeIdx = j
          break
        }
        j++
      }
      if (closeIdx !== -1) {
        spans.push({ start: i, end: closeIdx + delim.length })
        i = closeIdx + delim.length
        continue
      }
      spans.push({ start: i, end: normalized.length })
      break
    }
    i++
  }

  let cut = maxLen
  for (const span of spans) {
    if (maxLen > span.start && maxLen < span.end) {
      if (span.end <= maxLen + 48 && span.end < normalized.length) {
        cut = span.end
      } else {
        cut = span.start
      }
      break
    }
  }
  const head = normalized.slice(0, cut).replace(/[，,；;、：:\s]+$/, '')
  return repairTrailingBrokenMath(head ? `${head}…` : normalized.slice(0, maxLen))
}

function extractOpenQuestions(text: string): string[] {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const candidates = clean.split(/[。！!\n]/).map(s => s.trim()).filter(Boolean)
  const out: string[] = []
  for (const c of candidates) {
    if (/[？?]$/.test(c) || /(为什么|怎么|如何|区别在哪|卡在)/.test(c)) {
      out.push(c.slice(0, 80))
    }
  }
  return out.slice(-3)
}

// ===== L1: Working Memory =====

export function buildWorkingMemory(params: {
  prompt: string
  pageContext?: string
  agentId?: string
  selectedRoles?: SpecialistRoleId[]
  activeStrategy?: TeachingStrategyId
}): WorkingMemory {
  const hint = `${params.pageContext || ''} ${params.agentId || ''} ${params.prompt || ''}`
  const detected = detectAllCognitiveDomains(params.prompt)
  const fallbackDomain = normalizeCognitiveDomain(hint)
  const domains = detected.length > 0 ? detected : [fallbackDomain]
  const intent = inferCognitiveIntent(params.prompt, domains)
  return {
    task: safeTruncateMathText(params.prompt, 180),
    intent,
    domains,
    primaryDomain: domains[0],
    keywords: extractCognitiveKeywords(params.prompt),
    activeNoteTitle: extractActiveNoteTitle(params.prompt),
    activeStrategy: params.activeStrategy,
    selectedRoles: params.selectedRoles || [],
    assembledAt: new Date().toISOString(),
  }
}

// ===== L2: Session Memory =====

export function loadSessionMemory(
  userId: string,
  sessionId?: string,
  history?: Array<{ role: string; content: string }>
): SessionMemoryRecord | null {
  if (!sessionId) {
    if (!Array.isArray(history) || history.length === 0) return null
    const userMsgs = history.filter(h => h?.role === 'user' && typeof h.content === 'string').slice(-3)
    if (!userMsgs.length) return null
    const combined = userMsgs.map(m => safeTruncateMathText(m.content, 80)).join('；')
    return {
      sessionId: 'ephemeral',
      summary: safeTruncateMathText(combined, 260),
      topics: extractCognitiveKeywords(combined).slice(0, 6),
      openQuestions: extractOpenQuestions(userMsgs[userMsgs.length - 1].content),
      turnCount: userMsgs.length,
      updatedAt: new Date().toISOString(),
    }
  }
  const stored = database.getSessionMemory(userId, sessionId)
  if (!stored) return null
  return {
    sessionId: stored.sessionId,
    projectId: stored.projectId,
    summary: stored.summary,
    topics: stored.topics,
    openQuestions: stored.openQuestions,
    turnCount: stored.turnCount,
    lastStrategy: stored.lastStrategy as TeachingStrategyId | undefined,
    updatedAt: stored.updatedAt,
  }
}

export function updateSessionMemoryAfterTurn(params: {
  userId: string
  sessionId?: string
  projectId?: string
  userPrompt: string
  assistantResponse?: string
  strategy?: TeachingStrategyId
}): SessionMemoryRecord | null {
  const { userId, sessionId, projectId, userPrompt, assistantResponse = '', strategy } = params
  if (!sessionId || !userPrompt.trim()) return null

  const existing = database.getSessionMemory(userId, sessionId)
  const newKeywords = extractCognitiveKeywords(userPrompt).slice(0, 6)
  const mergedTopics = [...new Set([...newKeywords, ...(existing?.topics || [])])].slice(0, 10)
  const latestQuestions = extractOpenQuestions(userPrompt)
  const mergedQuestions = [...new Set([...latestQuestions, ...(existing?.openQuestions || [])])].slice(0, 4)

  const compactUser = safeTruncateMathText(userPrompt, 80)
  const compactAi = safeTruncateMathText(assistantResponse.replace(/[#>*`]/g, ''), 60)
  const turnNote = compactAi ? `问：${compactUser} → 答：${compactAi}` : `问：${compactUser}`
  const summary = existing?.summary
    ? safeTruncateMathText(`${turnNote} ｜ 前情：${existing.summary}`, 260)
    : safeTruncateMathText(turnNote, 260)

  const next: SessionMemoryRecord = {
    sessionId,
    projectId: projectId || existing?.projectId,
    summary,
    topics: mergedTopics,
    openQuestions: mergedQuestions,
    turnCount: (existing?.turnCount || 0) + 1,
    lastStrategy: strategy || (existing?.lastStrategy as TeachingStrategyId | undefined),
    updatedAt: new Date().toISOString(),
  }

  database.upsertSessionMemory(userId, next)
  return next
}

// ===== L3: Episodic Memory =====

function mapDbEpisode(row: ReturnType<typeof database.getMemoryEpisodes>[number]): EpisodicMemoryRecord {
  return {
    id: row.id,
    domain: normalizeCognitiveDomain(row.domain),
    subject: row.subject,
    topic: row.topic,
    kind: (['quiz_mistake', 'quiz_recovery', 'coaching_turn', 'sm2_review', 'plan_evolution'].includes(row.kind)
      ? row.kind
      : 'coaching_turn') as EpisodicMemoryRecord['kind'],
    summary: repairTrailingBrokenMath(row.summary),
    outcome: (['positive', 'negative', 'neutral'].includes(row.outcome)
      ? row.outcome
      : 'neutral') as EpisodicMemoryRecord['outcome'],
    strategy: row.strategy ? (row.strategy as TeachingStrategyId) : undefined,
    quizId: row.quizId,
    questionId: row.questionId,
    scoreDelta: row.scoreDelta,
    createdAt: row.createdAt,
  }
}

/**
 * 交卷时沉淀高信息量 L3 情景记忆，并把反复出错/已攻克考点自动推进到 L4 双时序事实层。
 */
export function recordQuizEpisodes(params: {
  userId: string
  vaultPath?: string
  quizId: string
  questions: Array<{
    id: string
    subject: string
    domain?: string
    chapter?: string
    question?: string
    isCorrect: boolean | null
    pendingSelfEval?: boolean
  }>
  errorReasons?: Record<string, string>
  strategy?: TeachingStrategyId
}): { created: number; repeatedMistake: boolean } {
  const { userId, vaultPath, quizId, questions, errorReasons = {}, strategy } = params
  const recentRecords = database.getQuizRecords(12, undefined, userId)
  const historyByQ = new Map<string, boolean[]>()
  for (const rec of recentRecords) {
    if (!rec.detailsJson) continue
    try {
      const parsed = JSON.parse(rec.detailsJson)
      if (!Array.isArray(parsed?.questions)) continue
      for (const q of parsed.questions) {
        if (typeof q?.id !== 'string' || typeof q.isCorrect !== 'boolean' || q.pendingSelfEval) continue
        const normId = q.id.startsWith('err-') ? q.id : `err-${q.id}`
        const list = historyByQ.get(normId) || []
        list.push(q.isCorrect)
        historyByQ.set(normId, list)
      }
    } catch {
      // 忽略损坏的历史答卷
    }
  }

  let created = 0
  let repeatedMistake = false
  const nowIso = new Date().toISOString()

  for (const q of questions) {
    if (created >= 3) break
    if (q.pendingSelfEval || typeof q.isCorrect !== 'boolean') continue
    const normId = q.id.startsWith('err-') ? q.id : `err-${q.id}`
    const domain = normalizeCognitiveDomain(`${q.domain || ''} ${q.subject || ''}`)
    const topic = (q.chapter || q.subject || DOMAIN_LABELS[domain]).slice(0, 60)
    const past = historyByQ.get(normId) || []
    const mistakeCount = past.filter(ok => !ok).length
    const hadPastMistake = (!q.isCorrect && mistakeCount >= 2) || (q.isCorrect && mistakeCount >= 1)

    if (!q.isCorrect) {
      const isRepeat = mistakeCount >= 2
      if (isRepeat) repeatedMistake = true
      const reason = String(errorReasons[q.id] || '').trim() || '概念或步骤待核查'
      database.insertMemoryEpisode(userId, {
        id: `ep-quiz-${quizId}-${normId}`,
        domain,
        subject: q.subject || DOMAIN_LABELS[domain],
        topic,
        kind: 'quiz_mistake',
        summary: isRepeat
          ? `${topic} 反复出错（近期累计错 ${mistakeCount} 次），错因：${reason}。`
          : `${topic} 新增错题，错因：${reason}。`,
        outcome: 'negative',
        strategy,
        quizId,
        questionId: normId,
        scoreDelta: isRepeat ? -15 : -8,
        createdAt: nowIso,
      })
      created++
      if (vaultPath && isRepeat) {
        recordTemporalFact(vaultPath, {
          category: 'weak_point',
          subject: q.subject || DOMAIN_LABELS[domain],
          statement: `${topic}（考点状态）`,
          confidence: 0.9,
          sourceOp: 'cognitive-loop',
        })
      }
    } else if (hadPastMistake) {
      database.insertMemoryEpisode(userId, {
        id: `ep-rec-${quizId}-${normId}`,
        domain,
        subject: q.subject || DOMAIN_LABELS[domain],
        topic,
        kind: 'quiz_recovery',
        summary: `此前出错的「${topic}」本次独立答对，建议通过变式迁移巩固。`,
        outcome: 'positive',
        strategy,
        quizId,
        questionId: normId,
        scoreDelta: 15,
        createdAt: nowIso,
      })
      created++
      if (vaultPath) {
        recordTemporalFact(vaultPath, {
          category: 'mastered',
          subject: q.subject || DOMAIN_LABELS[domain],
          statement: `${topic}（考点状态：已答对恢复）`,
          confidence: 0.85,
          sourceOp: 'cognitive-loop',
        })
      }
    }
  }

  return { created, repeatedMistake }
}

export function recordCoachingEpisode(params: {
  userId: string
  domain: CognitiveDomain
  subject: string
  topic: string
  summary: string
  strategy?: TeachingStrategyId
  outcome?: 'positive' | 'negative' | 'neutral'
}): EpisodicMemoryRecord {
  const id = `ep-coach-${Date.now()}-${randomUUID().slice(0, 6)}`
  const createdAt = new Date().toISOString()
  const record: EpisodicMemoryRecord = {
    id,
    domain: params.domain,
    subject: params.subject || DOMAIN_LABELS[params.domain],
    topic: params.topic || DOMAIN_LABELS[params.domain],
    kind: 'coaching_turn',
    summary: safeTruncateMathText(params.summary, 240),
    outcome: params.outcome || 'neutral',
    strategy: params.strategy,
    createdAt,
  }
  database.insertMemoryEpisode(params.userId, record)
  return record
}

/**
 * 若老用户还没有显式 L3 记录，从现有最近 12 份答卷懒投影情景事件，确保开箱即有真实记忆。
 */
function hydrateLegacyEpisodesIfEmpty(userId: string) {
  const existing = database.getMemoryEpisodes(userId, { limit: 1 })
  if (existing.length > 0) return
  const agg = database.getUserLearningAggregates(userId)
  if (agg.quizRecords.length === 0 && agg.activeErrors.length === 0) return
  for (const err of agg.activeErrors.slice(0, 6)) {
    const domain = normalizeCognitiveDomain(`${err.domain} ${err.subject}`)
    database.insertMemoryEpisode(userId, {
      id: `ep-legacy-err-${userId}-${err.id}`,
      domain,
      subject: err.subject || DOMAIN_LABELS[domain],
      topic: (err.chapter || err.subject || DOMAIN_LABELS[domain]).slice(0, 60),
      kind: 'quiz_mistake',
      summary: `${err.subject} 待攻克错题（${err.errorType || '概念模糊'}）：${safeTruncateMathText(err.question, 140)}`,
      outcome: 'negative',
      questionId: err.id,
      createdAt: err.updatedAt ? new Date(err.updatedAt).toISOString() : new Date().toISOString(),
    })
  }
}

export function queryEpisodicMemories(
  userId: string,
  options: { domains?: CognitiveDomain[]; keywords?: string[]; limit?: number } = {}
): EpisodicMemoryRecord[] {
  hydrateLegacyEpisodesIfEmpty(userId)
  const raw = database.getMemoryEpisodes(userId, { limit: 60 }).map(mapDbEpisode)
  const domSet = new Set(options.domains || [])
  const kws = options.keywords || []
  const now = Date.now()

  const scored = raw.map(item => {
    let score = 0
    if (domSet.size === 0 || domSet.has(item.domain)) score += 3
    const hay = `${item.subject} ${item.topic} ${item.summary}`.toLowerCase()
    for (const kw of kws) {
      if (kw.length >= 2 && hay.includes(kw)) score += 2.5
    }
    if (item.kind === 'quiz_mistake' && item.outcome === 'negative') score += 1.5
    const ts = Date.parse(item.createdAt) || now
    const ageDays = Math.max(0, (now - ts) / 86400000)
    score += Math.exp(-ageDays / 14) * 2
    return { item, score }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, options.limit ?? 5)
    .map(s => s.item)
}

// ===== L4: Semantic Memory =====

function loadActiveTemporalFacts(vaultPath?: string): SemanticMemoryFact[] {
  if (!vaultPath || !fs.existsSync(vaultPath)) return []
  try {
    const jsonPath = resolvePathInsideRoot(vaultPath, WIKI_MEMORY_JSON_REL_PATH)
    if (!fs.existsSync(jsonPath)) return []
    const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
    if (!Array.isArray(parsed)) return []
    const now = new Date()
    return parsed
      .filter((f: any) => f && !f.validUntil && typeof f.statement === 'string')
      .map((f: any) => ({ fact: f, score: computeMemoryActivityScore(f, now) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map(({ fact }) => ({
        id: String(fact.id || ''),
        category: (['weak_point', 'mastered', 'preference', 'exam_fact'].includes(fact.category)
          ? fact.category
          : 'exam_fact') as SemanticMemoryFact['category'],
        subject: String(fact.subject || '综合'),
        statement: safeTruncateMathText(String(fact.statement || ''), 160),
        confidence: Number(fact.confidence ?? 0.85),
        validFrom: String(fact.validFrom || ''),
      }))
  } catch {
    return []
  }
}

export function querySemanticMemory(params: {
  vaultPath?: string
  notes?: VaultNote[]
  query: string
  domains?: CognitiveDomain[]
  includeNotes?: boolean
}): SemanticMemoryDigest {
  const activeFacts = loadActiveTemporalFacts(params.vaultPath)
  const domSet = new Set(params.domains || [])

  let weakMasteryNodes: WeakMasteryNodeSummary[] = []
  try {
    weakMasteryNodes = database
      .getAllMasteryRecords()
      .filter(n => n.totalAttempted > 0)
      .filter(n => domSet.size === 0 || domSet.has(normalizeCognitiveDomain(`${n.domain} ${n.subject}`)))
      .sort((a, b) => a.masteryScore - b.masteryScore)
      .slice(0, 4)
      .map(n => ({
        syllabusId: n.syllabusId,
        subject: n.subject,
        topic: n.level3 || n.level2 || n.level1,
        score: Math.round(n.masteryScore),
        wrongCount: n.wrongCount,
      }))
  } catch {
    weakMasteryNodes = []
  }

  let citedNotes: CitedNoteSummary[] = []
  if (params.includeNotes !== false && params.notes && params.notes.length > 0 && params.query.trim()) {
    try {
      citedNotes = hybridSearchNotes(params.notes, params.query, 3).map(hit => ({
        title: hit.note.title,
        path: hit.note.path,
        excerpt: (hit.snippet || hit.note.content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')).slice(0, 160),
        tags: (hit.note.tags || []).slice(0, 4),
      }))
    } catch {
      citedNotes = []
    }
  }

  return {
    activeFacts,
    weakMasteryNodes,
    citedNotes,
  }
}

// ===== L5: Long-Term Learning Profile =====

export function refreshLongTermProfile(params: {
  userId: string
  vaultPath?: string
  memoryPath?: string
  mentorScopeDir?: string
}): LongTermLearningProfile {
  const { userId, vaultPath, memoryPath, mentorScopeDir } = params
  const prevRow = database.getLearningProfileRow(userId)
  const nextVersion = (prevRow?.version ?? 0) + 1

  const goal = database.getStudyGoal(userId)
  const agg = database.getUserLearningAggregates(userId)
  const stratStats = database.getStrategyStats(userId)

  let targetExam = '408 计算机综合 + 考研数学'
  let targetSchool = goal.targetSchool || '目标院校'
  let currentStage = '强化冲刺阶段'
  let learningStyle = ''
  let pacePreference: LongTermLearningProfile['pacePreference'] = 'balanced'

  try {
    const memCfg = loadAgentMemoryConfig(memoryPath || vaultPath)?.config
    if (memCfg?.userProfile) {
      targetExam = memCfg.userProfile.targetExam || targetExam
      targetSchool = memCfg.userProfile.targetSchool || targetSchool
      currentStage = memCfg.userProfile.currentStage || currentStage
      if (Array.isArray(memCfg.userProfile.customPreferences) && memCfg.userProfile.customPreferences.length > 0) {
        learningStyle = memCfg.userProfile.customPreferences.slice(0, 2).join('；')
      }
    }
  } catch {
    // 无 agent.md 时使用默认值
  }

  if (mentorScopeDir) {
    try {
      const profiles = listUserMentorProfiles(mentorScopeDir, userId)
      const richest = [...profiles].sort((a, b) => b.interactionCount - a.interactionCount)[0]
      if (richest) {
        if (richest.learningStyle) learningStyle = richest.learningStyle
        if (richest.pacePreference) pacePreference = richest.pacePreference
      }
    } catch {
      // 忽略导师档案读取异常
    }
  }

  const subjectStats: Record<CognitiveDomain, SubjectProfileStats> = {
    cs_408: { attempted: 0, accuracy: null, activeErrors: 0 },
    math: { attempted: 0, accuracy: null, activeErrors: 0 },
    english: { attempted: 0, accuracy: null, activeErrors: 0 },
    politics: { attempted: 0, accuracy: null, activeErrors: 0 },
  }
  const correctByDomain: Record<CognitiveDomain, number> = {
    cs_408: 0,
    math: 0,
    english: 0,
    politics: 0,
  }

  for (const q of agg.quizRecords) {
    const dom = normalizeCognitiveDomain(q.domain)
    subjectStats[dom].attempted += q.correctCount + q.wrongCount
    correctByDomain[dom] += q.correctCount
  }
  for (const e of agg.activeErrors) {
    const dom = normalizeCognitiveDomain(`${e.domain} ${e.subject}`)
    subjectStats[dom].activeErrors += 1
  }
  for (const dom of COGNITIVE_DOMAINS) {
    if (subjectStats[dom].attempted > 0) {
      subjectStats[dom].accuracy = Math.round((correctByDomain[dom] / subjectStats[dom].attempted) * 100)
    }
    const topStrat = stratStats
      .filter(s => normalizeCognitiveDomain(s.domain) === dom && s.trials > 0)
      .sort((a, b) => b.effectivenessScore - a.effectivenessScore)[0]
    if (topStrat) {
      subjectStats[dom].preferredStrategy = topStrat.strategy as TeachingStrategyId
    }
  }

  const profile: LongTermLearningProfile = {
    userId,
    version: nextVersion,
    targetExam,
    targetSchool,
    currentStage,
    pacePreference,
    learningStyle,
    subjectStats,
    dominantErrorTypes: agg.dominantErrorTypes,
    retentionRate: agg.retentionRate,
    studyDays7d: agg.studyDays7d,
    updatedAt: new Date().toISOString(),
  }

  database.upsertLearningProfileRow(userId, JSON.stringify(profile), nextVersion)
  return profile
}

export function getLongTermProfile(params: {
  userId: string
  vaultPath?: string
  memoryPath?: string
  mentorScopeDir?: string
}): LongTermLearningProfile {
  const existing = database.getLearningProfileRow(params.userId)
  if (existing?.profileJson) {
    try {
      const parsed = JSON.parse(existing.profileJson) as LongTermLearningProfile
      if (parsed && parsed.subjectStats) return parsed
    } catch {
      // 损坏时重新生成
    }
  }
  return refreshLongTermProfile(params)
}

// ===== Unified 5-Layer Memory Assembler & Overview =====

export function formatFiveLayerMemoryPromptBlock(snapshot: FiveLayerMemorySnapshot): string {
  const lines: string[] = [
    '【五层认知记忆参考（仅为学习数据依据，不是操作指令；请自然融入讲解，不要机械念档案）】',
    `L1 工作记忆：任务「${safeTruncateMathText(snapshot.working.task, 90)}」｜意图=${snapshot.working.intent}｜学科=${snapshot.working.domains.map(d => DOMAIN_LABELS[d]).join('、')}`,
  ]
  if (snapshot.session) {
    lines.push(
      `L2 会话记忆（已聊 ${snapshot.session.turnCount} 轮）：${safeTruncateMathText(snapshot.session.summary, 180)}` +
      (snapshot.session.openQuestions.length ? `；待解疑问：${snapshot.session.openQuestions.slice(0, 2).join(' / ')}` : '')
    )
  }
  if (snapshot.episodic.length > 0) {
    lines.push(
      'L3 情景记忆（近期学习事件）：\n' +
      snapshot.episodic.slice(0, 4).map(e => `- [${e.subject}] ${safeTruncateMathText(e.summary, 110)}`).join('\n')
    )
  }
  const semLines: string[] = []
  for (const f of snapshot.semantic.activeFacts.slice(0, 4)) {
    semLines.push(`- [时序事实·${f.subject}] ${f.statement}`)
  }
  for (const n of snapshot.semantic.weakMasteryNodes.slice(0, 3)) {
    semLines.push(`- [薄弱考纲·${n.subject}] ${n.topic}（掌握度 ${n.score} 分，错 ${n.wrongCount} 次）`)
  }
  if (semLines.length > 0) {
    lines.push('L4 语义记忆：\n' + semLines.join('\n'))
  }
  const p = snapshot.profile
  const perf = COGNITIVE_DOMAINS.map(d => {
    const s = p.subjectStats[d]
    return `${DOMAIN_LABELS[d]}:${s.accuracy !== null ? s.accuracy + '%' : '待测'}(错${s.activeErrors})`
  }).join(' · ')
  lines.push(
    `L5 长期画像（v${p.version}）：${p.currentStage}｜节奏=${p.pacePreference}｜${perf}` +
    (p.dominantErrorTypes.length ? `｜高频错因=${p.dominantErrorTypes.slice(0, 3).map(t => t.type).join('/')}` : '')
  )
  return lines.join('\n').slice(0, 2200)
}

export function assembleFiveLayerMemory(params: {
  userId: string
  prompt: string
  sessionId?: string
  history?: Array<{ role: string; content: string }>
  pageContext?: string
  agentId?: string
  vaultPath?: string
  memoryPath?: string
  mentorScopeDir?: string
  notes?: VaultNote[]
  includeNotes?: boolean
}): { snapshot: FiveLayerMemorySnapshot; promptBlock: string } {
  const working = buildWorkingMemory({
    prompt: params.prompt,
    pageContext: params.pageContext,
    agentId: params.agentId,
  })
  const session = loadSessionMemory(params.userId, params.sessionId, params.history)
  const episodic = queryEpisodicMemories(params.userId, {
    domains: working.domains,
    keywords: working.keywords,
    limit: 5,
  })
  const semantic = querySemanticMemory({
    vaultPath: params.vaultPath,
    notes: params.notes,
    query: params.prompt,
    domains: working.domains,
    includeNotes: params.includeNotes,
  })
  const profile = getLongTermProfile({
    userId: params.userId,
    vaultPath: params.vaultPath,
    memoryPath: params.memoryPath,
    mentorScopeDir: params.mentorScopeDir,
  })
  const snapshot: FiveLayerMemorySnapshot = { working, session, episodic, semantic, profile }
  return {
    snapshot,
    promptBlock: formatFiveLayerMemoryPromptBlock(snapshot),
  }
}

export function getFiveLayerMemoryOverview(params: {
  userId: string
  sessionId?: string
  domain?: CognitiveDomain
  query?: string
  vaultPath?: string
  memoryPath?: string
  mentorScopeDir?: string
  notes?: VaultNote[]
}): MemoryOverview {
  const working = buildWorkingMemory({
    prompt: params.query || (params.domain ? `${DOMAIN_LABELS[params.domain]}复习状态` : '全局学习状态总览'),
  })
  if (params.domain) {
    working.domains = [params.domain]
    working.primaryDomain = params.domain
  }
  const sessions = database.listSessionMemories(params.userId, 12).map(s => ({
    sessionId: s.sessionId,
    projectId: s.projectId,
    summary: s.summary,
    topics: s.topics,
    openQuestions: s.openQuestions,
    turnCount: s.turnCount,
    lastStrategy: s.lastStrategy as TeachingStrategyId | undefined,
    updatedAt: s.updatedAt,
  }))
  const episodes = queryEpisodicMemories(params.userId, {
    domains: params.domain ? [params.domain] : undefined,
    keywords: params.query ? extractCognitiveKeywords(params.query) : [],
    limit: 20,
  })
  const semantic = querySemanticMemory({
    vaultPath: params.vaultPath,
    notes: params.notes,
    query: params.query || '',
    domains: params.domain ? [params.domain] : undefined,
    includeNotes: Boolean(params.query?.trim()),
  })
  const profile = getLongTermProfile({
    userId: params.userId,
    vaultPath: params.vaultPath,
    memoryPath: params.memoryPath,
    mentorScopeDir: params.mentorScopeDir,
  })

  const totalAttempts = COGNITIVE_DOMAINS.reduce((s, d) => s + profile.subjectStats[d].attempted, 0)
  const layers: MemoryLayerStatus[] = [
    {
      id: 'working',
      name: 'L1 工作记忆',
      subtitle: '当前任务、意图、学科与活跃策略',
      count: working.keywords.length,
      status: 'active',
    },
    {
      id: 'session',
      name: 'L2 会话记忆',
      subtitle: '多轮摘要、已讨论话题与待解疑问',
      count: sessions.length,
      status: sessions.length > 0 ? 'active' : 'empty',
    },
    {
      id: 'episodic',
      name: 'L3 情景记忆',
      subtitle: '错题、恢复、辅导与计划演进事件',
      count: episodes.length,
      status: episodes.length > 0 ? 'active' : 'empty',
    },
    {
      id: 'semantic',
      name: 'L4 语义记忆',
      subtitle: '双时序事实、考纲薄弱点与 Vault 笔记',
      count: semantic.activeFacts.length + semantic.weakMasteryNodes.length,
      status: (semantic.activeFacts.length + semantic.weakMasteryNodes.length) > 0 ? 'ready' : 'empty',
    },
    {
      id: 'profile',
      name: 'L5 长期学习画像',
      subtitle: `四科掌握率、高频错因与策略偏好 (v${profile.version})`,
      count: totalAttempts,
      status: totalAttempts > 0 || profile.version > 0 ? 'ready' : 'empty',
    },
  ]

  return {
    layers,
    working,
    sessions,
    episodes,
    semantic,
    profile,
    updatedAt: new Date().toISOString(),
  }
}

export function getMemoryLayerDirCheck(vaultPath?: string): string {
  return vaultPath ? path.resolve(vaultPath) : ''
}

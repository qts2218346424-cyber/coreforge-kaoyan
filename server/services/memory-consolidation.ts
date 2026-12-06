import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { VaultNote } from '../vault-parser.js'
import { resolvePathInsideRoot, writeFileAtomic } from '../utils/security.js'
import { hasSubstantiveNoteContent, isWikiSystemFile } from './llm-wiki-engine.js'

export const WIKI_MEMORY_MD_REL_PATH = 'wiki/memory.md'
export const WIKI_MEMORY_JSON_REL_PATH = 'wiki/memory-facts.json'

export type MemoryCategory = 'weak_point' | 'mastered' | 'preference' | 'exam_fact'

export interface TemporalMemoryFact {
  id: string
  category: MemoryCategory
  subject: string
  statement: string
  confidence: number
  validFrom: string
  validUntil?: string
  supersededBy?: string
  sourceOp: string
  accessCount: number
  lastAccessedAt: string
}

export interface ConsolidationResult {
  activeCount: number
  archivedCount: number
  mergedCount: number
}

export interface HybridSearchHit {
  note: VaultNote
  score: number
  snippet?: string
}

function formatDate(d = new Date()): string {
  return d.toISOString().split('T')[0]
}

function normalizeText(s: string): string {
  return String(s || '')
    .toLowerCase()
    .replace(/[\s\-_.,，。！？!?:：；;()（）【】[\]「」`*_#]/g, '')
}

function bigrams(s: string): Set<string> {
  const norm = normalizeText(s)
  const set = new Set<string>()
  if (norm.length <= 1) {
    if (norm) set.add(norm)
    return set
  }
  for (let i = 0; i < norm.length - 1; i++) {
    set.add(norm.slice(i, i + 2))
  }
  return set
}

function jaccardSimilarity(a: string, b: string): number {
  const sa = bigrams(a)
  const sb = bigrams(b)
  if (sa.size === 0 || sb.size === 0) return 0
  let inter = 0
  for (const item of sa) {
    if (sb.has(item)) inter++
  }
  const union = sa.size + sb.size - inter
  return union > 0 ? inter / union : 0
}

function loadFacts(vaultPath: string): TemporalMemoryFact[] {
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) return []
    const jsonFullPath = resolvePathInsideRoot(vaultPath, WIKI_MEMORY_JSON_REL_PATH)
    if (!fs.existsSync(jsonFullPath)) return []
    const raw = fs.readFileSync(jsonFullPath, 'utf-8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveFactsAndRenderMarkdown(vaultPath: string, facts: TemporalMemoryFact[]): void {
  if (!vaultPath || !fs.existsSync(vaultPath)) return

  const jsonFullPath = resolvePathInsideRoot(vaultPath, WIKI_MEMORY_JSON_REL_PATH)
  const mdFullPath = resolvePathInsideRoot(vaultPath, WIKI_MEMORY_MD_REL_PATH)
  fs.mkdirSync(path.dirname(jsonFullPath), { recursive: true })
  writeFileAtomic(jsonFullPath, JSON.stringify(facts, null, 2))

  const today = formatDate()
  const activeFacts = facts.filter(f => !f.validUntil)
  const archivedFacts = facts.filter(f => Boolean(f.validUntil))

  const categoryLabels: Record<MemoryCategory, string> = {
    weak_point: '⚠️ 薄弱考点与易错点',
    mastered: '✅ 已攻克/掌握考点',
    preference: '🎯 学习偏好与习惯',
    exam_fact: '📌 备考目标与关键事实',
  }

  const lines: string[] = [
    '# 🧠 考生时序记忆档案 (Temporal AI Memory)',
    '',
    `> 采用双时序事实继任模型（\`validFrom\` / \`validUntil\`）与遗忘衰减巩固算法自动维护。当前有效记忆 **${activeFacts.length}** 条，历史演进 **${archivedFacts.length}** 条。`,
    '',
  ]

  const categories: MemoryCategory[] = ['weak_point', 'exam_fact', 'preference', 'mastered']
  for (const cat of categories) {
    const list = activeFacts.filter(f => f.category === cat)
    if (list.length === 0) continue
    lines.push(`## ${categoryLabels[cat]} (${list.length})`, '')
    for (const f of list) {
      lines.push(`- **[${f.subject}]** ${f.statement} *(置信度 ${Math.round(f.confidence * 100)}% · 自 ${f.validFrom} · 引用 ${f.accessCount} 次)*`)
    }
    lines.push('')
  }

  if (archivedFacts.length > 0) {
    lines.push(`## 📜 历史演进与已攻克记录 (${archivedFacts.length})`, '')
    for (const f of archivedFacts.slice(-30).reverse()) {
      lines.push(`- ~~[${f.subject}] {${f.category}}~~ ${f.statement} *(${f.validFrom} → ${f.validUntil}${f.supersededBy ? `，已由 ${f.supersededBy} 继任` : ''})*`)
    }
    lines.push('')
  }

  const mdContent = matter.stringify(lines.join('\n'), {
    title: '考生时序记忆档案 (Temporal AI Memory)',
    type: 'wiki_memory',
    tags: ['wiki', 'memory', 'temporal'],
    updated: today,
    active_facts: activeFacts.length,
    archived_facts: archivedFacts.length,
  })
  writeFileAtomic(mdFullPath, mdContent)
}

export function computeMemoryActivityScore(fact: TemporalMemoryFact, now = new Date()): number {
  const lastMs = Date.parse(fact.lastAccessedAt || fact.validFrom) || now.getTime()
  const daysSinceAccess = Math.max(0, (now.getTime() - lastMs) / (24 * 60 * 60 * 1000))
  const decay = Math.exp(-daysSinceAccess / 30)
  return fact.confidence * decay * (1 + Math.log1p(Math.max(0, fact.accessCount)))
}

/**
 * 记录一条双时序记忆事实，若存在同考点冲突或状态跃迁（weak_point <-> mastered），
 * 自动关闭旧事实 validUntil 并建立 supersededBy 继任链（借鉴 Zep/Graphiti）。
 */
export function recordTemporalFact(
  vaultPath: string,
  input: {
    category: MemoryCategory
    subject: string
    statement: string
    confidence?: number
    sourceOp?: string
  },
): { fact: TemporalMemoryFact; supersededIds: string[] } {
  const today = formatDate()
  const nowIso = new Date().toISOString()
  const subject = String(input.subject || '综合').trim()
  const statement = String(input.statement || '').trim()
  const confidence = Math.max(0.1, Math.min(1, Number(input.confidence ?? 0.85)))
  const sourceOp = String(input.sourceOp || 'agent').trim()

  const newFact: TemporalMemoryFact = {
    id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    category: input.category,
    subject,
    statement,
    confidence,
    validFrom: today,
    sourceOp,
    accessCount: 1,
    lastAccessedAt: nowIso,
  }

  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) {
      return { fact: newFact, supersededIds: [] }
    }

    const facts = loadFacts(vaultPath)
    const supersededIds: string[] = []
    const subjectNorm = normalizeText(subject)

    for (const old of facts) {
      if (old.validUntil) continue
      const sameSubject = normalizeText(old.subject) === subjectNorm
      if (!sameSubject) continue

      const sim = jaccardSimilarity(old.statement, statement)
      const isStateTransition =
        (old.category === 'weak_point' && input.category === 'mastered') ||
        (old.category === 'mastered' && input.category === 'weak_point')

      // 高度相似（>= 0.55）或同考点发生掌握/薄弱状态跃迁（>= 0.25）时触发事实继任
      if ((old.category === input.category && sim >= 0.55) || (isStateTransition && sim >= 0.25)) {
        old.validUntil = today
        old.supersededBy = newFact.id
        supersededIds.push(old.id)
      }
    }

    facts.push(newFact)
    saveFactsAndRenderMarkdown(vaultPath, facts)
    return { fact: newFact, supersededIds }
  } catch (err: any) {
    console.warn('[Memory recordTemporalFact Warning]:', err?.message || err)
    return { fact: newFact, supersededIds: [] }
  }
}

/**
 * 周期性时序记忆巩固（衰减清理低活跃冗余条目、合并同义重复条目）
 */
export function consolidateTemporalMemories(vaultPath: string, now = new Date()): ConsolidationResult {
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) {
      return { activeCount: 0, archivedCount: 0, mergedCount: 0 }
    }
    const facts = loadFacts(vaultPath)
    if (facts.length === 0) {
      return { activeCount: 0, archivedCount: 0, mergedCount: 0 }
    }

    const today = formatDate(now)
    let archivedCount = 0
    let mergedCount = 0

    // 1. 合并同 category + 同 subject 下高度相似的活跃条目
    const active = facts.filter(f => !f.validUntil)
    for (let i = 0; i < active.length; i++) {
      const a = active[i]
      if (a.validUntil) continue
      for (let j = i + 1; j < active.length; j++) {
        const b = active[j]
        if (b.validUntil) continue
        if (a.category === b.category && normalizeText(a.subject) === normalizeText(b.subject)) {
          if (jaccardSimilarity(a.statement, b.statement) >= 0.72) {
            // 保留较新或置信度更高的，关闭另一条
            const keepA = a.confidence >= b.confidence
            const loser = keepA ? b : a
            const winner = keepA ? a : b
            loser.validUntil = today
            loser.supersededBy = winner.id
            winner.accessCount += loser.accessCount
            mergedCount++
          }
        }
      }
    }

    // 2. 时序衰减归档：超过 60 天未访问且活跃分极低（< 0.15）的普通记录自动归档
    for (const f of facts) {
      if (f.validUntil) continue
      if (f.category === 'exam_fact' || f.category === 'preference') continue
      const score = computeMemoryActivityScore(f, now)
      if (score < 0.15) {
        f.validUntil = today
        archivedCount++
      }
    }

    saveFactsAndRenderMarkdown(vaultPath, facts)
    const remainingActive = facts.filter(f => !f.validUntil).length
    return {
      activeCount: remainingActive,
      archivedCount,
      mergedCount,
    }
  } catch (err: any) {
    console.warn('[Memory consolidateTemporalMemories Warning]:', err?.message || err)
    return { activeCount: 0, archivedCount: 0, mergedCount: 0 }
  }
}

/**
 * 获取当前最活跃的 Top-K 长期记忆摘要，供 AI System Prompt 无感注入
 */
export function getActiveMemoryDigest(vaultPath: string, maxItems = 8): string {
  try {
    const facts = loadFacts(vaultPath).filter(f => !f.validUntil)
    if (facts.length === 0) return ''

    const now = new Date()
    const ranked = facts
      .map(f => ({ fact: f, score: computeMemoryActivityScore(f, now) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, maxItems)

    const catTag: Record<MemoryCategory, string> = {
      weak_point: '薄弱点',
      mastered: '已攻克',
      preference: '偏好',
      exam_fact: '目标事实',
    }

    return ranked
      .map(({ fact }) => `- [${catTag[fact.category]} · ${fact.subject}] ${fact.statement} (${fact.validFrom})`)
      .join('\n')
  } catch {
    return ''
  }
}

/**
 * 切分中英文检索词元（英文词 + 中文单字/双字组合）
 */
function tokenizeQuery(query: string): string[] {
  const q = String(query || '').toLowerCase().trim()
  if (!q) return []
  const tokens = new Set<string>()
  const parts = q.split(/\s+/).filter(Boolean)
  for (const p of parts) {
    tokens.add(p)
    // 提取连续中文片段并生成 2-gram
    const zhRuns = p.match(/[\u4e00-\u9fff]{2,}/g) || []
    for (const run of zhRuns) {
      for (let i = 0; i < run.length - 1; i++) {
        tokens.add(run.slice(i, i + 2))
      }
    }
  }
  return [...tokens]
}

/**
 * 混合检索（BM25-lite 词频 + 标题/标签/摘要加权 + 反向链接图谱热度）
 */
export function hybridSearchNotes(
  notes: VaultNote[],
  query: string,
  limit = 10,
  options?: { includeEmpty?: boolean },
): HybridSearchHit[] {
  const tokens = tokenizeQuery(query)
  if (tokens.length === 0) return []

  // 统计每篇笔记的入链热度
  const inboundCounts = new Map<string, number>()
  for (const n of notes) {
    for (const lk of n.links || []) {
      const key = lk.toLowerCase()
      inboundCounts.set(key, (inboundCounts.get(key) || 0) + 1)
    }
  }

  const hits: HybridSearchHit[] = []
  const rawQueryLower = query.toLowerCase().trim()

  for (const note of notes) {
    if (isWikiSystemFile(note.path)) continue
    if (!options?.includeEmpty && !hasSubstantiveNoteContent(note)) continue

    const titleLower = note.title.toLowerCase()
    const pathLower = note.path.toLowerCase()
    const summaryLower = String(note.frontmatter?.summary || '').toLowerCase()
    const contentLower = note.content.toLowerCase()

    let score = 0
    let snippet = ''

    if (titleLower === rawQueryLower) score += 12
    else if (titleLower.includes(rawQueryLower)) score += 6

    for (const token of tokens) {
      if (titleLower.includes(token)) score += 4.5
      if (summaryLower.includes(token)) score += 2.5
      if (pathLower.includes(token)) score += 1.5
      for (const tag of note.tags) {
        if (tag.toLowerCase().includes(token)) {
          score += 3
          break
        }
      }

      // BM25-lite 饱和词频：tf / (tf + 1.5)
      let tf = 0
      let searchPos = 0
      let firstHitIdx = -1
      while (tf < 10) {
        const idx = contentLower.indexOf(token, searchPos)
        if (idx === -1) break
        if (firstHitIdx === -1) firstHitIdx = idx
        tf++
        searchPos = idx + token.length
      }
      if (tf > 0) {
        score += (tf / (tf + 1.5)) * 3.0
        if (!snippet && firstHitIdx !== -1) {
          const start = Math.max(0, firstHitIdx - 40)
          const end = Math.min(note.content.length, firstHitIdx + token.length + 80)
          snippet = (start > 0 ? '...' : '') + note.content.slice(start, end) + (end < note.content.length ? '...' : '')
        }
      }
    }

    if (score > 0) {
      const inbound = inboundCounts.get(titleLower) || 0
      score += Math.min(inbound, 5) * 0.4
      hits.push({ note, score: Number(score.toFixed(2)), snippet: snippet || undefined })
    }
  }

  hits.sort((a, b) => b.score - a.score)
  return hits.slice(0, limit)
}

import crypto from 'crypto'
import { updateFile, type VaultNote } from '../vault-parser.js'
import {
  loadFlashcardsForVault,
  saveFlashcardsForVault,
  type FlashcardItem,
} from './flashcard-store.js'
import { isWikiSystemFile } from './llm-wiki-engine.js'

export interface ParsedInlineCard {
  id: string
  inlineKey: string
  syntax: 'qa' | 'cloze'
  front: string
  back: string
  sourceLine: number
}

export interface InlineCardSyncResult {
  syncedCount: number
  addedCount: number
  removedCount: number
  cards: FlashcardItem[]
}

function makeInlineCardId(notePath: string, syntax: 'qa' | 'cloze', front: string): { id: string; inlineKey: string } {
  const normPath = notePath.replace(/\\/g, '/').toLowerCase()
  const inlineKey = `${normPath}|${syntax}|${front.trim()}`
  const hash = crypto.createHash('sha1').update(inlineKey).digest('hex').slice(0, 12)
  return { id: `inline-${hash}`, inlineKey }
}

function stripListPrefix(line: string): string {
  return line.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '').trim()
}

/**
 * 从 Markdown 正文解析 RemNote 风格行内卡片：
 * 1. 问答卡：问题 :: 答案（支持英文 :: 与中文 ：：）
 * 2. 挖空卡：包含 {{关键词}} 的句子
 */
export function parseInlineCardsFromMarkdown(markdown: string, notePath: string): ParsedInlineCard[] {
  if (!markdown || isWikiSystemFile(notePath)) return []

  const lines = markdown.split(/\r?\n/)
  const results: ParsedInlineCard[] = []
  const seenIds = new Set<string>()
  let inCodeBlock = false
  let inFrontmatter = false

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i]
    const trimmed = rawLine.trim()

    if (i === 0 && trimmed === '---') {
      inFrontmatter = true
      continue
    }
    if (inFrontmatter) {
      if (trimmed === '---') inFrontmatter = false
      continue
    }

    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock || !trimmed) continue
    if (trimmed.startsWith('#') || trimmed.startsWith('<!--')) continue

    const cleanLine = stripListPrefix(trimmed)
    const lineNo = i + 1

    // 1. 识别问答卡：问题 :: 答案（或 ：：）
    const qaMatch = cleanLine.match(/^(.+?)\s*(?:::|：：)\s*(.+)$/)
    if (qaMatch) {
      const front = qaMatch[1].replace(/`+/g, '').trim()
      const back = qaMatch[2].trim()
      if (front.length >= 2 && back.length >= 1 && !/^（.*）$/.test(back)) {
        const { id, inlineKey } = makeInlineCardId(notePath, 'qa', front)
        if (!seenIds.has(id)) {
          seenIds.add(id)
          results.push({ id, inlineKey, syntax: 'qa', front, back, sourceLine: lineNo })
        }
      }
      continue
    }

    // 2. 识别挖空卡：{{关键词}}（跳过空花括号或 Obsidian 模板占位）
    const clozeMatches = [...cleanLine.matchAll(/\{\{([^{}]+?)\}\}/g)]
    if (clozeMatches.length > 0) {
      // 剔除行内反引号占位提示（如 `包含 {{关键词}} 的句子`）
      if (cleanLine.includes('`包含 {{关键词}} 的句子`') || cleanLine.includes('在这里直接写')) continue

      for (let mIdx = 0; mIdx < clozeMatches.length; mIdx++) {
        const match = clozeMatches[mIdx]
        const answer = (match[1] || '').trim()
        if (!answer) continue

        // 构造正面：仅将当前命中挖空替换成 [____]，其余挖空剥去花括号展示
        let currentOcc = 0
        const frontText = cleanLine.replace(/\{\{([^{}]+?)\}\}/g, (_full, inner) => {
          const isCurrent = currentOcc === mIdx
          currentOcc++
          return isCurrent ? '[____]' : String(inner).trim()
        })
        const fullSentence = cleanLine.replace(/\{\{([^{}]+?)\}\}/g, (_full, inner) => String(inner).trim())
        const backText = `**答案**：\`${answer}\`\n\n**完整原句**：${fullSentence}`

        const { id, inlineKey } = makeInlineCardId(notePath, 'cloze', `${frontText}#${mIdx}`)
        if (!seenIds.has(id)) {
          seenIds.add(id)
          results.push({ id, inlineKey, syntax: 'cloze', front: frontText, back: backText, sourceLine: lineNo })
        }
      }
    }
  }

  return results
}

function inferFlashcardDomain(note: VaultNote): 'cs_408' | 'math' | 'politics' {
  const d = String(note.frontmatter?.domain || '').toLowerCase()
  const p = note.path.toLowerCase()
  if (d === 'math' || p.includes('考研数学')) return 'math'
  if (d === 'politics' || p.includes('考研政治')) return 'politics'
  return 'cs_408'
}

/**
 * 将单篇笔记中的行内卡片同步至当前用户 Vault 的 SM-2 闪卡队列（完整保留既有复习进度）
 */
export function syncInlineCardsFromNote(vaultPath: string, note: VaultNote): InlineCardSyncResult {
  if (!vaultPath || !note || isWikiSystemFile(note.path)) {
    return { syncedCount: 0, addedCount: 0, removedCount: 0, cards: [] }
  }

  const normPath = note.path.replace(/\\/g, '/')
  const parsed = parseInlineCardsFromMarkdown(note.content, normPath)
  const existingAll = loadFlashcardsForVault(vaultPath)
  const existingMap = new Map(existingAll.map(c => [c.id, c]))
  const parsedIds = new Set(parsed.map(p => p.id))
  const nowIso = new Date().toISOString()

  let addedCount = 0
  let removedCount = 0
  const domain = inferFlashcardDomain(note)
  const subject = String(note.frontmatter?.subject || '综合考点').trim()
  const chapter = String(note.frontmatter?.chapter || note.title).trim()

  const nextAll: FlashcardItem[] = []
  const syncedNoteCards: FlashcardItem[] = []

  for (const card of existingAll) {
    const belongsToThisNote = card.sourceNotePath?.replace(/\\/g, '/') === normPath
    const isInlineCard = Boolean(card.inlineKey || card.id.startsWith('inline-'))
    if (belongsToThisNote && isInlineCard && !parsedIds.has(card.id)) {
      removedCount++
      continue
    }
    nextAll.push(card)
    if (belongsToThisNote && !isInlineCard) {
      syncedNoteCards.push(card)
    }
  }

  for (const p of parsed) {
    const prev = existingMap.get(p.id)
    if (prev) {
      const updatedItem: FlashcardItem = {
        ...prev,
        title: `${note.title} · 行内卡片`,
        domain,
        subject,
        chapter,
        front: p.front,
        back: p.back,
        sourceNotePath: normPath,
        sourceLine: p.sourceLine,
        sourceSyntax: p.syntax,
        inlineKey: p.inlineKey,
        updatedAt: nowIso,
      }
      const idx = nextAll.findIndex(c => c.id === prev.id)
      if (idx !== -1) nextAll[idx] = updatedItem
      syncedNoteCards.push(updatedItem)
    } else {
      const createdItem: FlashcardItem = {
        id: p.id,
        title: `${note.title} · 行内卡片`,
        domain,
        subject,
        chapter,
        front: p.front,
        back: p.back,
        isForgotten: true,
        difficulty: 'medium',
        tags: [...new Set(['笔记制卡', subject, ...(note.tags || []).slice(0, 2)])],
        repetition: 0,
        intervalDays: 1,
        easinessFactor: 2.5,
        reviewCount: 0,
        masteryLevel: 0,
        createdAt: nowIso,
        updatedAt: nowIso,
        sourceNotePath: normPath,
        sourceLine: p.sourceLine,
        sourceSyntax: p.syntax,
        inlineKey: p.inlineKey,
      }
      nextAll.push(createdItem)
      syncedNoteCards.push(createdItem)
      addedCount++
    }
  }

  if (addedCount > 0 || removedCount > 0 || parsed.length > 0) {
    saveFlashcardsForVault(vaultPath, nextAll)
  }

  // 若为未学状态的考点页且已有行内卡片，自动推进为 learning
  if (note.frontmatter?.status === 'unlearned' && parsed.length > 0) {
    try {
      updateFile(vaultPath, note.path, note.content, {
        ...note.frontmatter,
        status: 'learning',
        updated: nowIso.split('T')[0],
      })
    } catch {}
  }

  return {
    syncedCount: syncedNoteCards.length,
    addedCount,
    removedCount,
    cards: syncedNoteCards,
  }
}

/**
 * 查询某篇笔记关联的所有 SM-2 闪卡状态（包含行内写卡与导出绑定/同名闪卡笔记）
 */
export function getInlineCardsForNote(
  vaultPath: string,
  notePath: string,
  noteFrontmatter?: Record<string, any>
): FlashcardItem[] {
  if (!vaultPath || !notePath) return []
  const normPath = notePath.replace(/\\/g, '/')
  const all = loadFlashcardsForVault(vaultPath)
  const seen = new Set<string>()
  const matched: FlashcardItem[] = []

  const pushUnique = (card: FlashcardItem | undefined) => {
    if (!card || seen.has(card.id)) return
    seen.add(card.id)
    matched.push(card)
  }

  // 1. 优先通过 sourceNotePath 精确匹配（包含行内卡及导出回写绑定的闪卡）
  for (const c of all) {
    if (c.sourceNotePath?.replace(/\\/g, '/') === normPath) {
      pushUnique(c)
    }
  }

  // 2. 通过 frontmatter.flashcardId 精确匹配
  const fmId = noteFrontmatter?.flashcardId ? String(noteFrontmatter.flashcardId).trim() : ''
  if (fmId) {
    pushUnique(all.find(c => c.id === fmId))
  }

  // 3. 兼容历史已导出的闪卡笔记（type: flashcard 或位于 wiki/03-记忆闪卡/ 下）
  const isExportedFlashcardNote =
    noteFrontmatter?.type === 'flashcard' || normPath.startsWith('wiki/03-记忆闪卡/')
  if (isExportedFlashcardNote && matched.length === 0) {
    const baseName = normPath.split('/').pop()?.replace(/\.md$/i, '') || ''
    const fmTitle = noteFrontmatter?.title ? String(noteFrontmatter.title).trim() : ''
    for (const c of all) {
      const cleanCardTitle = c.title.replace(/[\\/:*?"<>|]/g, '_')
      if (
        (fmTitle && (c.title === fmTitle || cleanCardTitle === fmTitle)) ||
        (baseName && (c.title === baseName || cleanCardTitle === baseName))
      ) {
        pushUnique(c)
      }
    }
  }

  return matched.sort((a, b) => (a.sourceLine || 0) - (b.sourceLine || 0))
}

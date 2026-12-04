import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { CORE_SYLLABUS, matchSyllabusNode, type SyllabusExamScope, type SyllabusNode } from '../data/syllabus.js'
import { OFFICIAL_SYLLABUS_2027_MARKDOWN } from '../data/official-syllabus-2027.js'
import { getSyllabusRealExamInsight } from '../data/real-exam-insights.js'
import { createFile, scanVault, updateFile, type VaultNote } from '../vault-parser.js'
import { resolvePathInsideRoot, sanitizeFilename, writeFileAtomic } from '../utils/security.js'
import { appendWikiLog, ensureWikiIndex } from './llm-wiki-engine.js'
import { recordTemporalFact } from './memory-consolidation.js'

export interface ConceptNodeSeed {
  id: string
  domain: 'cs_408' | 'math' | 'english' | 'politics' | 'custom'
  subject: string
  chapter: string
  conceptName: string
  keywords: string[]
}

export interface CustomSubjectTrack {
  subject: string
  chapters: string[]
}

export interface ScaffoldResult {
  createdCount: number
  skippedCount: number
  tracks: string[]
  indexPath: string
}

function syllabusNodeToConceptSeed(node: SyllabusNode): ConceptNodeSeed {
  return {
    id: node.id,
    domain: node.domain,
    subject: node.subject,
    chapter: node.level1,
    conceptName: node.level2,
    keywords: node.keywords,
  }
}

function getDomainFolder(domain: ConceptNodeSeed['domain'], subject: string): string {
  switch (domain) {
    case 'cs_408':
      return path.posix.join('wiki', '02-408计算机', sanitizeFilename(subject, '408综合'))
    case 'math':
      return path.posix.join('wiki', '01-考研数学', sanitizeFilename(subject, '考研数学'))
    case 'english':
      return path.posix.join('wiki', '03-考研英语', sanitizeFilename(subject, '考研英语'))
    case 'politics':
      return path.posix.join('wiki', '04-考研政治', sanitizeFilename(subject, '考研政治'))
    default:
      return path.posix.join('wiki', '06-自命题专业课', sanitizeFilename(subject, '专业课'))
  }
}

/**
 * 统一五段式固定考点页模板：降低选择负担，天然支持行内卡片与三入口自动沉淀
 */
export function buildConceptPageMarkdown(seed: ConceptNodeSeed): {
  relPath: string
  frontmatter: Record<string, any>
  content: string
} {
  const today = new Date().toISOString().split('T')[0]
  const safeConcept = sanitizeFilename(seed.conceptName, '核心考点')
  const safeChapter = sanitizeFilename(seed.chapter, '核心章节')
  const folderRel = path.posix.join(getDomainFolder(seed.domain, seed.subject), safeChapter)
  const relPath = path.posix.join(folderRel, `${safeConcept}.md`)

  const insight = getSyllabusRealExamInsight(seed.id)

  const frontmatter: Record<string, any> = {
    title: seed.conceptName,
    type: 'concept_page',
    syllabus_id: seed.id,
    domain: seed.domain,
    subject: seed.subject,
    chapter: seed.chapter,
    status: 'unlearned',
    tags: [seed.subject, seed.chapter, '考点页'],
    ...(insight
      ? {
          exam_frequency: insight.totalCount,
          exam_recent_5y: insight.recent5YearsCount,
          exam_heat: insight.heatLevel,
          exam_years: insight.years,
        }
      : {}),
    created: today,
    updated: today,
  }

  const realExamLines: string[] = []
  if (insight && insight.totalCount > 0) {
    const yearPreview = insight.years.slice(0, 12).join('、')
    const moreSuffix = insight.years.length > 12 ? ` 等 ${insight.years.length} 个年份` : ''
    realExamLines.push(
      `- 历年考情：累计考查 **${insight.totalCount} 次**（近 5 年 ${insight.recent5YearsCount} 次 · ${insight.heatLevel}），涉及年份：${yearPreview}${moreSuffix}`
    )
    if (insight.topAngles.length > 0) {
      realExamLines.push(`- 高频命题角度：${insight.topAngles.join(' · ')}`)
    }
    for (const q of insight.sampleQuestions) {
      const qNo = q.questionNumber ? ` 第${q.questionNumber}题` : ''
      realExamLines.push(`- [${q.year} ${q.category}${qNo}] ${q.brief}`)
    }
  }

  const content = `# ${seed.conceptName}

> 考纲归属：[[_index|${seed.subject} › ${seed.chapter}]] · 状态：未学

## 一句话定义
${seed.conceptName}的核心定义 :: 

## 我的理解
- （用自己的话复述核心机理、适用条件与推导逻辑，写完可点击「费曼追问」自查漏洞）

## 易错点
- （做错题时会自动归档到这里）

## 我的卡片
- （在这里直接写 \`问题 :: 答案\` 或 \`包含 {{关键词}} 的句子\`，保存即同步进 SM-2 复习队列）

## 相关真题
- 关联考纲目录：[[_index]]
- 核心关键词：${seed.keywords.slice(0, 5).join(' · ')}${realExamLines.length > 0 ? '\n' + realExamLines.join('\n') : ''}
`

  return { relPath, frontmatter, content }
}

/**
 * 按用户所选考试科目一键预建考纲考点骨架，并生成章节 _index.md（知识图谱天然呈树形）
 */
export function scaffoldSyllabusVault(
  vaultPath: string,
  tracks: string[],
  customSubjects?: CustomSubjectTrack[],
): ScaffoldResult {
  if (!vaultPath) {
    throw new Error('缺少知识库路径')
  }
  if (!fs.existsSync(vaultPath)) {
    fs.mkdirSync(vaultPath, { recursive: true })
  }

  const normalizedTracks = [...new Set((tracks || []).map(t => String(t).trim().toLowerCase()).filter(Boolean))]
  const seeds: ConceptNodeSeed[] = []

  if (normalizedTracks.includes('408') || normalizedTracks.includes('cs_408')) {
    seeds.push(...CORE_SYLLABUS.filter(n => n.domain === 'cs_408').map(syllabusNodeToConceptSeed))
  }

  if (normalizedTracks.includes('math1') || normalizedTracks.includes('math2') || normalizedTracks.includes('math3') || normalizedTracks.includes('math')) {
    const selectedMathScopes = new Set<SyllabusExamScope>()
    if (normalizedTracks.includes('math1') || normalizedTracks.includes('math')) selectedMathScopes.add('math_1')
    if (normalizedTracks.includes('math2')) selectedMathScopes.add('math_2')
    if (normalizedTracks.includes('math3')) selectedMathScopes.add('math_3')

    const mathNodes = CORE_SYLLABUS.filter(n => {
      if (n.domain !== 'math') return false
      if (!n.examScopes || n.examScopes.length === 0) return true
      return n.examScopes.some(scope => selectedMathScopes.has(scope))
    })
    seeds.push(...mathNodes.map(syllabusNodeToConceptSeed))
  }

  if (normalizedTracks.includes('english1') || normalizedTracks.includes('english2') || normalizedTracks.includes('english')) {
    const selectedEnglishScopes = new Set<SyllabusExamScope>()
    if (normalizedTracks.includes('english1') || normalizedTracks.includes('english')) selectedEnglishScopes.add('english_1')
    if (normalizedTracks.includes('english2') || normalizedTracks.includes('english')) selectedEnglishScopes.add('english_2')

    const englishNodes = CORE_SYLLABUS.filter(n => {
      if (n.domain !== 'english') return false
      if (!n.examScopes || n.examScopes.length === 0) return true
      return n.examScopes.some(scope => selectedEnglishScopes.has(scope))
    })
    seeds.push(...englishNodes.map(syllabusNodeToConceptSeed))
  }

  if (normalizedTracks.includes('politics')) {
    seeds.push(...CORE_SYLLABUS.filter(n => n.domain === 'politics').map(syllabusNodeToConceptSeed))
  }

  if (Array.isArray(customSubjects)) {
    for (const cs of customSubjects) {
      const subjName = String(cs?.subject || '').trim()
      if (!subjName) continue
      const chapters = Array.isArray(cs.chapters) && cs.chapters.length > 0 ? cs.chapters : ['核心考点']
      chapters.forEach((ch, idx) => {
        const chName = String(ch || '').trim()
        if (!chName) return
        seeds.push({
          id: `CUSTOM_${sanitizeFilename(subjName, 'SUBJ')}_${idx + 1}`,
          domain: 'custom',
          subject: subjName,
          chapter: chName,
          conceptName: chName,
          keywords: [subjName, chName],
        })
      })
    }
  }

  let createdCount = 0
  let skippedCount = 0
  const chapterMocEntries = new Map<string, { subject: string; chapter: string; concepts: string[] }>()
  const today = new Date().toISOString().split('T')[0]

  for (const seed of seeds) {
    const built = buildConceptPageMarkdown(seed)
    const fullPath = resolvePathInsideRoot(vaultPath, built.relPath)
    const chapterDirRel = path.posix.dirname(built.relPath)

    const mocEntry = chapterMocEntries.get(chapterDirRel) || {
      subject: seed.subject,
      chapter: seed.chapter,
      concepts: [],
    }
    if (!mocEntry.concepts.includes(seed.conceptName)) {
      mocEntry.concepts.push(seed.conceptName)
    }
    chapterMocEntries.set(chapterDirRel, mocEntry)

    if (fs.existsSync(fullPath)) {
      skippedCount++
      continue
    }

    createFile(vaultPath, built.relPath, built.content, built.frontmatter)
    createdCount++
  }

  // 生成章节级 _index.md，使知识图谱天然呈考纲树形
  for (const [chapterDirRel, meta] of chapterMocEntries.entries()) {
    const mocRelPath = path.posix.join(chapterDirRel, '_index.md')
    const mocFullPath = resolvePathInsideRoot(vaultPath, mocRelPath)
    if (!fs.existsSync(mocFullPath)) {
      const mocBody = `# 📂 ${meta.subject} › ${meta.chapter}\n\n> 本章节考纲考点地图由系统自动维护。 · [[2027考研考纲-408与数学一|📖 查阅 2027 官方考纲原文]]\n\n${meta.concepts.map(c => `- [[${c}]]`).join('\n')}\n`
      const mocRaw = matter.stringify(mocBody, {
        title: `${meta.subject} - ${meta.chapter}`,
        type: 'moc',
        subject: meta.subject,
        chapter: meta.chapter,
        tags: [meta.subject, meta.chapter, 'MOC'],
        created: today,
        updated: today,
      })
      fs.mkdirSync(path.dirname(mocFullPath), { recursive: true })
      writeFileAtomic(mocFullPath, mocRaw)
    }
  }

  // 当包含 408 或 数学一 赛道时，同步写入 2027 官方考纲原文参考页
  if (
    normalizedTracks.includes('408') ||
    normalizedTracks.includes('cs_408') ||
    normalizedTracks.includes('math1') ||
    normalizedTracks.includes('math')
  ) {
    const officialSyllabusRelPath = 'reference/2027考研考纲-408与数学一.md'
    const officialSyllabusFullPath = resolvePathInsideRoot(vaultPath, officialSyllabusRelPath)
    if (!fs.existsSync(officialSyllabusFullPath)) {
      fs.mkdirSync(path.dirname(officialSyllabusFullPath), { recursive: true })
      writeFileAtomic(officialSyllabusFullPath, OFFICIAL_SYLLABUS_2027_MARKDOWN)
      createdCount++
    } else {
      skippedCount++
    }
  }

  const { indexPath } = ensureWikiIndex(vaultPath, { force: true })
  appendWikiLog(vaultPath, {
    op: 'ingest',
    title: '考纲考点骨架初始化',
    detail: `按科目 [${normalizedTracks.join(', ')}] 预建考点页：新增 ${createdCount} 篇，保留既有 ${skippedCount} 篇`,
  })

  return {
    createdCount,
    skippedCount,
    tracks: normalizedTracks,
    indexPath,
  }
}

/**
 * 在指定用户 Vault 中定位匹配的考点页；若尚不存在则按五段式结构自动建页
 */
export function findOrCreateConceptPage(
  vaultPath: string,
  query: {
    syllabusId?: string
    domain?: string
    subject?: string
    keywordText?: string
  },
): VaultNote {
  const notes = scanVault(vaultPath)

  // 1. 精确匹配 frontmatter.syllabus_id
  if (query.syllabusId) {
    const byId = notes.find(n => String(n.frontmatter?.syllabus_id || '').trim() === query.syllabusId)
    if (byId) return byId
  }

  // 2. 尝试匹配 CORE_SYLLABUS 节点
  const searchText = `${query.subject || ''} ${query.keywordText || ''}`.trim()
  const matchedSysNode = matchSyllabusNode(searchText, query.subject)

  if (matchedSysNode) {
    const byMatchedId = notes.find(n => String(n.frontmatter?.syllabus_id || '').trim() === matchedSysNode.id)
    if (byMatchedId) return byMatchedId

    const byTitle = notes.find(
      n =>
        n.title.toLowerCase() === matchedSysNode.level2.toLowerCase() ||
        n.title.toLowerCase().includes(matchedSysNode.level2.toLowerCase()),
    )
    if (byTitle) return byTitle

    const built = buildConceptPageMarkdown(syllabusNodeToConceptSeed(matchedSysNode))
    return createFile(vaultPath, built.relPath, built.content, built.frontmatter)
  }

  // 3. 兜底匹配英语/政治或自建通用考点页
  const fallbackName = sanitizeFilename(query.keywordText?.slice(0, 24) || query.subject || '核心考点归纳', '核心考点归纳')
  const domainVal: ConceptNodeSeed['domain'] =
    query.domain === 'cs_408' || query.domain === 'math' || query.domain === 'english' || query.domain === 'politics'
      ? query.domain
      : 'custom'
  const built = buildConceptPageMarkdown({
    id: `AUTO_${Date.now()}`,
    domain: domainVal,
    subject: query.subject || '综合考点',
    chapter: '高频专题',
    conceptName: fallbackName,
    keywords: [query.subject || '核心考点', fallbackName],
  })
  const fullPath = resolvePathInsideRoot(vaultPath, built.relPath)
  if (fs.existsSync(fullPath)) {
    const existing = notes.find(n => n.path.replace(/\\/g, '/') === built.relPath)
    if (existing) return existing
  }
  return createFile(vaultPath, built.relPath, built.content, built.frontmatter)
}

function appendLineUnderSection(markdown: string, sectionHeading: string, lineToAppend: string): string {
  const cleanLine = lineToAppend.trim()
  if (!cleanLine) return markdown
  if (markdown.includes(cleanLine)) return markdown

  const idx = markdown.indexOf(sectionHeading)
  if (idx === -1) {
    return `${markdown.trimEnd()}\n\n${sectionHeading}\n${cleanLine}\n`
  }

  // 找到该小节末尾（下一个 ## 标题之前）
  const afterHeaderIdx = idx + sectionHeading.length
  const rest = markdown.slice(afterHeaderIdx)
  const nextSectionMatch = rest.match(/\r?\n##\s+/)
  const insertOffset = nextSectionMatch && nextSectionMatch.index !== undefined
    ? afterHeaderIdx + nextSectionMatch.index
    : markdown.length

  const before = markdown.slice(0, insertOffset).trimEnd()
  const after = markdown.slice(insertOffset)
  // 清理占位提示行
  const cleanedBefore = before
    .replace(/\n-\s*（做错题时会自动归档到这里）/g, '')
    .replace(/\n-\s*（用自己的话复述[^）]*）/g, '')
    .replace(/\n-\s*（在这里直接写[^）]*）/g, '')

  return `${cleanedBefore}\n${cleanLine}${after.startsWith('\n') ? after : `\n${after}`}`
}

/**
 * 入口一：做错题自动挂到对应考点页的「易错点」小节
 */
export function appendMistakeToConceptPage(
  vaultPath: string,
  payload: {
    syllabusId?: string
    domain?: string
    subject?: string
    title: string
    reason: string
    detail?: string
  },
): { notePath: string; title: string } | null {
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) return null

    const targetNote = findOrCreateConceptPage(vaultPath, {
      syllabusId: payload.syllabusId,
      domain: payload.domain,
      subject: payload.subject,
      keywordText: `${payload.title} ${payload.detail || ''}`,
    })

    const today = new Date().toISOString().split('T')[0]
    const detailPart = payload.detail ? ` — ${payload.detail.replace(/\s+/g, ' ').trim().slice(0, 90)}` : ''
    const bullet = `- [${today}] **${payload.title}**（错因：${payload.reason}）${detailPart}`

    const nextContent = appendLineUnderSection(targetNote.content, '## 易错点', bullet)
    const nextFm = {
      ...targetNote.frontmatter,
      status: targetNote.frontmatter?.status === 'unlearned' ? 'learning' : (targetNote.frontmatter?.status || 'learning'),
      updated: today,
    }
    updateFile(vaultPath, targetNote.path, nextContent, nextFm)

    ensureWikiIndex(vaultPath, { force: true })
    recordTemporalFact(vaultPath, {
      category: 'weak_point',
      subject: targetNote.frontmatter?.subject || payload.subject || '综合',
      statement: `${targetNote.title}：${payload.title}（${payload.reason}）`,
      confidence: 0.9,
      sourceOp: 'concept_mistake_hook',
    })
    appendWikiLog(vaultPath, {
      op: 'note_save',
      title: `易错点归档：${targetNote.title}`,
      detail: `将错题「${payload.title}」(${payload.reason}) 挂载至 ${targetNote.path}`,
      relatedPaths: [targetNote.path],
    })

    return { notePath: targetNote.path, title: targetNote.title }
  } catch (err: any) {
    console.warn('[SyllabusScaffold appendMistake Warning]:', err?.message || err)
    return null
  }
}

/**
 * 入口二：问 AI 一键「存到考点」——只存精华并自动追加 2 张行内卡片
 */
export function distillInsightToConceptPage(
  vaultPath: string,
  payload: {
    summaryPoint: string
    cards: Array<{ front: string; back: string }>
    targetPath?: string
    domain?: string
    subject?: string
    titleHint?: string
  },
): { notePath: string; title: string; updatedContent: string } {
  if (!vaultPath || !fs.existsSync(vaultPath)) {
    fs.mkdirSync(vaultPath, { recursive: true })
  }

  let targetNote: VaultNote | undefined
  if (payload.targetPath) {
    const notes = scanVault(vaultPath)
    targetNote = notes.find(n => n.path.replace(/\\/g, '/') === payload.targetPath!.replace(/\\/g, '/'))
  }
  if (!targetNote) {
    targetNote = findOrCreateConceptPage(vaultPath, {
      domain: payload.domain,
      subject: payload.subject,
      keywordText: `${payload.titleHint || ''} ${payload.summaryPoint}`,
    })
  }

  const today = new Date().toISOString().split('T')[0]
  let nextContent = appendLineUnderSection(
    targetNote.content,
    '## 我的理解',
    `- [${today} AI提炼] ${payload.summaryPoint.replace(/\s+/g, ' ').trim()}`,
  )

  for (const c of payload.cards.slice(0, 2)) {
    const f = String(c.front || '').replace(/\s+/g, ' ').trim()
    const b = String(c.back || '').replace(/\s+/g, ' ').trim()
    if (f && b) {
      nextContent = appendLineUnderSection(nextContent, '## 我的卡片', `- ${f} :: ${b}`)
    }
  }

  const nextFm = {
    ...targetNote.frontmatter,
    status: targetNote.frontmatter?.status === 'unlearned' ? 'learning' : (targetNote.frontmatter?.status || 'learning'),
    updated: today,
  }
  const saved = updateFile(vaultPath, targetNote.path, nextContent, nextFm)

  ensureWikiIndex(vaultPath, { force: true })
  appendWikiLog(vaultPath, {
    op: 'query',
    title: `AI 精华存考点：${saved.title}`,
    detail: `提炼核心要点并生成 ${Math.min(payload.cards.length, 2)} 张行内复习卡至 ${saved.path}`,
    relatedPaths: [saved.path],
  })

  return {
    notePath: saved.path,
    title: saved.title,
    updatedContent: saved.content,
  }
}

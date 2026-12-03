import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { CORE_SYLLABUS, matchSyllabusNode, type SyllabusNode } from '../data/syllabus.js'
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

const ENGLISH_CONCEPT_NODES: ConceptNodeSeed[] = [
  { id: 'ENG_CLOZE_01', domain: 'english', subject: '考研英语', chapter: '完形填空', conceptName: '逻辑衔接与词义辨析', keywords: ['完形填空', '逻辑关系', '转折', '因果', '固定搭配'] },
  { id: 'ENG_READ_01', domain: 'english', subject: '考研英语', chapter: '阅读理解', conceptName: '细节定位与同义替换', keywords: ['阅读理解', '细节题', '同义替换', '定位', '干扰项'] },
  { id: 'ENG_READ_02', domain: 'english', subject: '考研英语', chapter: '阅读理解', conceptName: '主旨大意与作者态度', keywords: ['主旨题', '中心思想', '态度题', '情感色彩'] },
  { id: 'ENG_NEW_01', domain: 'english', subject: '考研英语', chapter: '新题型', conceptName: '七选五与段落排序衔接', keywords: ['新题型', '七选五', '段落排序', '小标题', '指代衔接'] },
  { id: 'ENG_TRANS_01', domain: 'english', subject: '考研英语', chapter: '英译汉翻译', conceptName: '长难句拆分与语序重组', keywords: ['翻译', '长难句', '定语从句', '状语从句', '被动语态'] },
  { id: 'ENG_WRITING_01', domain: 'english', subject: '考研英语', chapter: '英语写作', conceptName: '应用文小作文格式与功能句', keywords: ['小作文', '书信', '通知', '建议信', '邀请信'] },
  { id: 'ENG_WRITING_02', domain: 'english', subject: '考研英语', chapter: '英语写作', conceptName: '图画与图表大作文三段论', keywords: ['大作文', '图画作文', '图表作文', '模板', '升格表达'] },
]

const POLITICS_CONCEPT_NODES: ConceptNodeSeed[] = [
  { id: 'POL_MY_01', domain: 'politics', subject: '马克思主义基本原理', chapter: '唯物论与辩证法', conceptName: '物质意识辩证关系与对立统一规律', keywords: ['马原', '唯物论', '辩证法', '矛盾', '对立统一', '量变质变'] },
  { id: 'POL_MY_02', domain: 'politics', subject: '马克思主义基本原理', chapter: '认识论与唯物史观', conceptName: '实践与认识的辩证运动规律', keywords: ['认识论', '实践', '真理', '价值', '社会基本矛盾'] },
  { id: 'POL_MY_03', domain: 'politics', subject: '马克思主义基本原理', chapter: '政治经济学', conceptName: '劳动价值论与剩余价值规律', keywords: ['商品二因素', '剩余价值', '资本有机构成', '经济危机'] },
  { id: 'POL_SG_01', domain: 'politics', subject: '中国近现代史纲要', chapter: '旧民主主义革命', conceptName: '近代屈辱史与早期救亡探索', keywords: ['史纲', '鸦片战争', '洋务运动', '戊戌变法', '辛亥革命'] },
  { id: 'POL_SG_02', domain: 'politics', subject: '中国近现代史纲要', chapter: '新民主主义革命', conceptName: '建党伟业与农村包围城市道路', keywords: ['五四运动', '遵义会议', '抗日战争', '解放战争', '土地革命'] },
  { id: 'POL_MZT_01', domain: 'politics', subject: '毛泽东思想和中国特色社会主义理论体系概论', chapter: '社会主义改造与建设', conceptName: '新民主主义理论与三大改造', keywords: ['毛中特', '三大改造', '实事求是', '群众路线', '独立自主'] },
  { id: 'POL_XI_01', domain: 'politics', subject: '习近平新时代中国特色社会主义思想概论', chapter: '中国式现代化', conceptName: '新发展理念与新质生产力', keywords: ['习思想', '中国式现代化', '高质量发展', '新质生产力', '两个确立'] },
  { id: 'POL_SX_01', domain: 'politics', subject: '思想道德与法治', chapter: '道德与法治基础', conceptName: '社会主义核心价值观与全面依法治国', keywords: ['思修', '人生观', '核心价值观', '宪法', '依法治国'] },
]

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

  const frontmatter: Record<string, any> = {
    title: seed.conceptName,
    type: 'concept_page',
    syllabus_id: seed.id,
    domain: seed.domain,
    subject: seed.subject,
    chapter: seed.chapter,
    status: 'unlearned',
    tags: [seed.subject, seed.chapter, '考点页'],
    created: today,
    updated: today,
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
- 核心关键词：${seed.keywords.slice(0, 5).join(' · ')}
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
    const isMath2 = normalizedTracks.includes('math2') && !normalizedTracks.includes('math1') && !normalizedTracks.includes('math3')
    const mathNodes = CORE_SYLLABUS.filter(n => {
      if (n.domain !== 'math') return false
      if (isMath2) {
        if (n.subject === '概率论与数理统计') return false
        if (/无穷级数|曲线曲面积分|向量代数|空间解析几何/.test(`${n.level1} ${n.level2} ${n.level3}`)) return false
      }
      return true
    })
    seeds.push(...mathNodes.map(syllabusNodeToConceptSeed))
  }

  if (normalizedTracks.includes('english1') || normalizedTracks.includes('english2') || normalizedTracks.includes('english')) {
    seeds.push(...ENGLISH_CONCEPT_NODES)
  }

  if (normalizedTracks.includes('politics')) {
    seeds.push(...POLITICS_CONCEPT_NODES)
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
      const mocBody = `# 📂 ${meta.subject} › ${meta.chapter}\n\n> 本章节考纲考点地图由系统自动维护。\n\n${meta.concepts.map(c => `- [[${c}]]`).join('\n')}\n`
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

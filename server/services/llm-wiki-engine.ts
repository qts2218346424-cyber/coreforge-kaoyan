import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { scanVault, updateFile, type VaultNote } from '../vault-parser.js'
import { resolvePathInsideRoot, sanitizeFilename, writeFileAtomic } from '../utils/security.js'
import { isAutoUpdateWikiLogEnabled, setAutoUpdateWikiLogEnabled } from './customization-runtime.js'

export const WIKI_INDEX_REL_PATH = 'wiki/index.md'
export const WIKI_LOG_REL_PATH = 'wiki/log.md'

export { isAutoUpdateWikiLogEnabled, setAutoUpdateWikiLogEnabled }

export type WikiLogOp = 'ingest' | 'query' | 'note_save' | 'lint' | 'merge' | 'delete' | 'rename'

export interface WikiLogEntry {
  op: WikiLogOp
  title: string
  detail: string
  relatedPaths?: string[]
}

export interface NewNoteContext {
  title: string
  path: string
  summary?: string
  entities?: string[]
  tags?: string[]
  subject?: string
}

export interface NoteNetworkContext {
  backlinks: Array<{ path: string; title: string }>
  relatedNotes: Array<{ path: string; title: string; sharedTags: string[]; score: number }>
}

/**
 * 识别系统维护文件与原始只读资料，避免纳入普通内容统计或触发自写死循环
 */
export function isWikiSystemFile(relPath: string): boolean {
  const norm = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase()
  if (!norm) return false
  if (norm === WIKI_INDEX_REL_PATH || norm === WIKI_LOG_REL_PATH) return true
  if (norm === 'wiki/memory.md' || norm === 'wiki/memory-facts.json') return true
  if (norm === 'agent.md' || norm === 'wiki/agent.md') return true
  if (norm === 'claude.md' || norm === 'hot.md' || norm === 'overview.md' || norm === 'log.md') return true
  if (
    norm === '00-新手指南/01-coreforge 研核完全使用手册.md' ||
    norm === '随手记/00-随手记收件箱说明.md' ||
    norm === '💡 新手指引 · coreforge 研核完全使用手册.md'
  ) {
    return true
  }
  if (norm.startsWith('raw-sources/') || norm === 'raw-sources') return true
  if (norm.startsWith('.')) return true
  const base = norm.split('/').pop() || ''
  if (base === '_index.md' || base === '00-目录_moc.md') return true
  return false
}

const TEMPLATE_PLACEHOLDER_PATTERNS: RegExp[] = [
  />\s*🎯\s*\*\*考研大纲考点精读与真题归纳\*\*/g,
  />\s*-\s*关联科目：考研核心统考学科/g,
  />\s*-\s*来源导航：知识图谱考纲节点推荐（草稿待归档）/g,
  />\s*考纲归属：\[\[[^\]]+\]\]\s*·\s*状态：未学/g,
  /基本定义与核心理论推导背景[；;]?/g,
  /统考大纲对本考点的重点考察形式[（(]选择题\s*\/\s*综合应用大题[)）][。.]?/g,
  /重点算法\s*\/\s*逻辑结构[：:]/g,
  /关键时空复杂度分析[：:]/g,
  /陷阱剖析[：:]\s*易混淆概念与做题误区[；;]?/g,
  /阅卷采分点踩分提示[。.]?/g,
  /关联前置考点[：:]\s*\[\[考研核心讲义\]\]/g,
  /关联真题测验[：:]\s*\[\[做题中心错题本\]\]/g,
  /[（(]用自己的话复述核心机理、适用条件与推导逻辑，写完可点击「费曼追问」自查漏洞[)）]/g,
  /[（(]做错题时会自动归档到这里[)）]/g,
  /[（(]本考点暂无错题记录，作答做错后点击「存为错题」将自动沉淀到这里[)）]/g,
  /^.*的核心定义\s*::\s*$/gm,
  /^##\s*(一句话定义|我的理解|易错点|我的卡片|相关真题|一、\s*核心概念与大纲要求|二、\s*核心性质与定理推导|三、\s*历年统考真题考法与避坑指南|四、\s*双链延伸网络)\s*$/gm,
]

/**
 * 判定一篇笔记是否具备「实际知识意义的内容」：
 * 严密过滤系统页、空白考纲骨架页、未填充占位模板或过短的无效水页，
 * 避免无意义空壳混入 RAG 上下文、AI 索引与双链推荐。
 */
export function hasSubstantiveNoteContent(
  note: Pick<VaultNote, 'path' | 'title' | 'content' | 'frontmatter'>,
): boolean {
  if (!note || isWikiSystemFile(note.path)) return false

  let text = String(note.content || '')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .trim()
  if (!text) return false

  let matchedPlaceholder = false
  for (const pat of TEMPLATE_PLACEHOLDER_PATTERNS) {
    pat.lastIndex = 0
    if (pat.test(text)) {
      matchedPlaceholder = true
      pat.lastIndex = 0
      text = text.replace(pat, '')
    }
  }

  // 去掉首行一级标题与无实义的模板结构标签
  text = text
    .replace(/^#\s+[^\r\n]*$/gm, '')
    .replace(/^>\s*[^\r\n]*$/gm, '')
    .replace(/^-{3,}$/gm, '')
    .replace(/^\s*[-*]\s*\d*\.?\s*$/gm, '')
    .replace(/^\s*\d+\.\s*$/gm, '')
    .replace(/\[\[(考研核心讲义|做题中心错题本)\]\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  const status = String(note.frontmatter?.status || '').trim().toLowerCase()
  const contentWithoutEmptyDef = String(note.content || '').replace(/^.*的核心定义[ \t]*::[ \t]*$/gm, '')
  const hasFilledCard = /^[^\r\n:]{3,}[ \t]*::[ \t]*\S[^\r\n]*$/m.test(contentWithoutEmptyDef)
  const plainChars = text.replace(/[#>*`|~_\-\[\]()]/g, '').replace(/\s+/g, '').trim()

  // 1. 若属于未学骨架页或命中了空模板占位符：必须补充了足够实质正文(>= 20字)或有效闪卡才视为有内容
  if (status === 'unlearned' || matchedPlaceholder) {
    if (hasFilledCard) return true
    return plainChars.length >= 20
  }

  // 2. 普通手写笔记/问答沉淀：非空壳且至少包含 4 个实质字符或完整问答卡片即算有效笔记
  if (hasFilledCard) return true
  return plainChars.length >= 4
}

export interface ValidWikilinkTarget {
  title: string
  path: string
  subject?: string
  tags: string[]
}

/**
 * 构建当前知识库「真实有效（有实质内容）」的双链目标查找表（小写索引）
 */
export function resolveValidWikilinkMap(notes: VaultNote[]): Map<string, ValidWikilinkTarget> {
  const map = new Map<string, ValidWikilinkTarget>()
  for (const n of notes) {
    if (!hasSubstantiveNoteContent(n)) continue
    const entry: ValidWikilinkTarget = {
      title: n.title,
      path: n.path.replace(/\\/g, '/'),
      subject: typeof n.frontmatter?.subject === 'string' ? n.frontmatter.subject : undefined,
      tags: Array.isArray(n.tags) ? n.tags.slice(0, 5) : [],
    }
    const keys = [
      n.title.trim().toLowerCase(),
      path.posix.basename(entry.path, '.md').trim().toLowerCase(),
      entry.path.trim().toLowerCase(),
      entry.path.replace(/\.md$/i, '').trim().toLowerCase(),
    ].filter(Boolean)
    for (const k of keys) {
      if (!map.has(k)) map.set(k, entry)
    }
  }
  return map
}

/**
 * 清洗 Markdown 中的无效/虚假 [[双链]]：
 * 仅保留确实存在于知识库有效笔记集合里的双链，将臆想或空壳目标退化为纯文本。
 */
export function sanitizeInvalidWikilinks(
  markdown: string,
  validTargets: Map<string, unknown> | Set<string>,
): string {
  if (!markdown) return ''
  const hasTarget = (rawKey: string): boolean => {
    const k = rawKey.split('#')[0].split('^')[0].trim().replace(/\.md$/i, '').toLowerCase()
    if (!k) return false
    if (validTargets instanceof Map) {
      return validTargets.has(k) || validTargets.has(`${k}.md`)
    }
    return validTargets.has(k) || validTargets.has(`${k}.md`)
  }

  return markdown.replace(
    /(!?)\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (full, bang, target, alias) => {
      // 保留图片附件嵌入 ![[img.png]]
      if (bang === '!') return full
      const cleanTarget = String(target || '').trim()
      if (hasTarget(cleanTarget)) {
        return full
      }
      const display = String(alias || cleanTarget).trim()
      return display || cleanTarget
    },
  )
}

/**
 * 按路径或 [[标题]] 智能解析知识库中的真实笔记文件，避免仅有标题时返回 404
 */
export function resolveNoteByLinkTarget(notes: VaultNote[], rawTarget: string): VaultNote | null {
  const norm = String(rawTarget || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('#')[0]
    .split('^')[0]
    .trim()
  if (!norm) return null

  const lower = norm.toLowerCase()
  const lowerWithMd = lower.endsWith('.md') ? lower : `${lower}.md`
  const lowerNoMd = lower.replace(/\.md$/i, '')
  const baseNoMd = path.posix.basename(lowerNoMd)

  // 1. 精确路径命中
  const exactPath = notes.find(n => {
    const np = n.path.replace(/\\/g, '/').toLowerCase()
    return np === lower || np === lowerWithMd
  })
  if (exactPath) return exactPath

  // 2. 按标题或文件名匹配（优先选择具备实质内容的笔记）
  const matches = notes.filter(n => {
    const t = n.title.trim().toLowerCase()
    const b = path.posix.basename(n.path.replace(/\\/g, '/'), '.md').trim().toLowerCase()
    return t === lowerNoMd || b === baseNoMd
  })
  if (matches.length === 0) return null
  const substantive = matches.find(m => hasSubstantiveNoteContent(m))
  return substantive || matches[0]
}

function formatDate(d = new Date()): string {
  return d.toISOString().split('T')[0]
}

function formatDateTime(d = new Date()): string {
  const iso = d.toISOString()
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)}`
}

function extractNoteSummary(note: VaultNote, maxLen = 60): string {
  const fmSummary = note.frontmatter?.summary
  if (typeof fmSummary === 'string' && fmSummary.trim()) {
    const clean = fmSummary.replace(/\s+/g, ' ').trim()
    return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean
  }

  const lines = String(note.content || '')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => {
      if (!l) return false
      if (l.startsWith('#')) return false
      if (l.startsWith('>') || l.startsWith('---') || l.startsWith('```')) return false
      if (l.startsWith('![') || l.startsWith('<!--')) return false
      return true
    })

  const raw = (lines[0] || '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, p1, p2) => p2 || p1)
  const clean = raw.replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim()
  if (!clean) return `${note.wordCount}字`
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean
}

function getGroupLabel(relPath: string): string {
  const norm = relPath.replace(/\\/g, '/')
  if (norm.startsWith('wiki/01-考研数学')) return '📐 考研数学'
  if (norm.startsWith('wiki/02-408计算机')) return '💻 408计算机学科综合'
  if (norm.startsWith('wiki/03-考研英语')) return '📖 考研英语'
  if (norm.startsWith('wiki/04-考研政治')) return '🏛️ 考研政治'
  if (norm.startsWith('wiki/05-AI问答沉淀')) return '💡 AI 问答沉淀'
  if (norm.startsWith('wiki/06-自命题专业课')) return '📘 自命题专业课'
  if (norm.startsWith('wiki/07-真题与错题') || norm.startsWith('wiki/03-真题与错题')) return '❌ 真题与错题本'
  if (norm.startsWith('00-新手指南') || norm.startsWith('00-试玩留存笔记')) return '🧭 新手指南与试玩留存'
  if (norm.startsWith('随手记')) return '⚡ 极速随手记'
  const top = norm.includes('/') ? norm.split('/')[0] : '根目录笔记'
  return `📁 ${top}`
}

/**
 * 自动生成与同步全局 wiki/index.md（Karpathy LLM-Wiki 核心目录）
 */
export function ensureWikiIndex(
  vaultPath: string,
  options?: { force?: boolean; notes?: VaultNote[] },
): { indexPath: string; totalIndexed: number } {
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) {
      return { indexPath: WIKI_INDEX_REL_PATH, totalIndexed: 0 }
    }

    const indexFullPath = resolvePathInsideRoot(vaultPath, WIKI_INDEX_REL_PATH)
    if (!options?.force && fs.existsSync(indexFullPath) && !options?.notes) {
      // 若仅做存在性懒加载，文件已存在则直接统计行数返回
      const raw = fs.readFileSync(indexFullPath, 'utf-8')
      const match = raw.match(/total_notes:\s*(\d+)/)
      if (match) {
        return { indexPath: WIKI_INDEX_REL_PATH, totalIndexed: Number(match[1]) }
      }
    }

    const allNotes = options?.notes || scanVault(vaultPath)
    const contentNotes = allNotes
      .filter(n => !isWikiSystemFile(n.path))
      .sort((a, b) => a.path.localeCompare(b.path, 'zh-CN'))

    const grouped = new Map<string, VaultNote[]>()
    for (const note of contentNotes) {
      const group = getGroupLabel(note.path)
      const list = grouped.get(group) || []
      list.push(note)
      grouped.set(group, list)
    }

    const today = formatDate()
    let createdDate = today
    if (fs.existsSync(indexFullPath)) {
      try {
        const existing = matter(fs.readFileSync(indexFullPath, 'utf-8'))
        if (existing.data?.created) createdDate = String(existing.data.created)
      } catch {}
    }

    const bodyLines: string[] = [
      '# 📚 知识库总目录 (LLM-Wiki Index)',
      '',
      `> 本索引由系统自动维护，共收录 **${contentNotes.length}** 篇知识笔记。AI 伴学与问答会优先检索本目录定位核心考点。`,
      '',
      '## 🗺️ 标准目录约定（按需自动生长）',
      '- `wiki/01-考研数学/` · `02-408计算机/` · `03-考研英语/` · `04-考研政治/` · `06-自命题专业课/`：在编辑器点「**考纲骨架**」按所选科目一键生成「一考点一页」',
      '- `wiki/05-AI问答沉淀/` · `07-真题与错题/`：AI 精华归档与做题错因沉淀区',
      '- `随手记/`：碎片速记收件箱 ｜ `raw-sources/`：PDF/讲义不可变原始档案馆',
      '',
    ]

    const preferredOrder = [
      '📐 考研数学',
      '💻 408计算机学科综合',
      '📖 考研英语',
      '🏛️ 考研政治',
      '📘 自命题专业课',
      '💡 AI 问答沉淀',
      '❌ 真题与错题本',
      '⚡ 极速随手记',
      '🧭 新手指南与试玩留存',
    ]
    const sortedGroups = [...grouped.keys()].sort((a, b) => {
      const ia = preferredOrder.indexOf(a)
      const ib = preferredOrder.indexOf(b)
      if (ia !== -1 && ib !== -1) return ia - ib
      if (ia !== -1) return -1
      if (ib !== -1) return 1
      return a.localeCompare(b, 'zh-CN')
    })

    for (const group of sortedGroups) {
      const list = grouped.get(group) || []
      bodyLines.push(`## ${group} (${list.length})`, '')
      for (const n of list) {
        const summary = extractNoteSummary(n)
        const tagsPart = n.tags.slice(0, 3).map(t => `#${t}`).join(' ')
        const modDate = n.modified ? formatDate(new Date(n.modified)) : today
        const tagSuffix = tagsPart ? ` · ${tagsPart}` : ''
        bodyLines.push(`- [[${n.title}]] (\`${n.path}\`) · ${summary}${tagSuffix} (${modDate})`)
      }
      bodyLines.push('')
    }

    const fileContent = matter.stringify(bodyLines.join('\n'), {
      title: '知识库总目录 (LLM-Wiki Index)',
      type: 'wiki_index',
      tags: ['wiki', 'index', 'MOC'],
      created: createdDate,
      updated: today,
      total_notes: contentNotes.length,
    })

    fs.mkdirSync(path.dirname(indexFullPath), { recursive: true })
    writeFileAtomic(indexFullPath, fileContent)
    return { indexPath: WIKI_INDEX_REL_PATH, totalIndexed: contentNotes.length }
  } catch (err: any) {
    console.warn('[LLM-Wiki ensureWikiIndex Warning]:', err?.message || err)
    return { indexPath: WIKI_INDEX_REL_PATH, totalIndexed: 0 }
  }
}

/**
 * 读取紧凑版全局索引摘要，供 AI System Prompt 无感注入或 read_wiki_index 工具使用
 */
export function getWikiIndexDigest(vaultPath: string, maxChars = 3200): string {
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) return ''
    const allNotes = scanVault(vaultPath)
    ensureWikiIndex(vaultPath, { notes: allNotes })

    // 仅将「确实有实质内容」的高质量笔记列入 AI 可引用总目录，彻底排除空白考纲骨架与空模板
    const substantiveNotes = allNotes
      .filter(n => hasSubstantiveNoteContent(n))
      .sort((a, b) => a.path.localeCompare(b.path, 'zh-CN'))
    const emptyShellCount = Math.max(
      0,
      allNotes.filter(n => !isWikiSystemFile(n.path)).length - substantiveNotes.length,
    )

    if (substantiveNotes.length === 0) {
      return emptyShellCount > 0
        ? `当前知识库尚无已充实干货内容的笔记（另有 ${emptyShellCount} 篇空白待学考纲骨架，未列入可引用列表；请勿引用不存在或空壳的 [[双链]]）。`
        : ''
    }

    const grouped = new Map<string, VaultNote[]>()
    for (const note of substantiveNotes) {
      const group = getGroupLabel(note.path)
      const list = grouped.get(group) || []
      list.push(note)
      grouped.set(group, list)
    }

    const lines: string[] = [
      `共检索到 **${substantiveNotes.length}** 篇已具备实质内容的有效笔记（仅允许使用下方实际列出的真实标题做 [[双链]] 引用；严禁自己编造不存在的 [[双链]]${emptyShellCount > 0 ? `，另有 ${emptyShellCount} 篇空白待学骨架已自动屏蔽` : ''}）：`,
      '',
    ]
    for (const [group, list] of grouped.entries()) {
      lines.push(`### ${group} (${list.length})`)
      for (const n of list) {
        const summary = extractNoteSummary(n, 48)
        lines.push(`- [[${n.title}]] (\`${n.path}\`) · ${summary}`)
      }
      lines.push('')
    }

    const body = lines.join('\n').trim()
    if (body.length <= maxChars) {
      return body
    }
    return `${body.slice(0, maxChars)}\n\n...(索引已截断，共 ${substantiveNotes.length} 篇有效笔记，完整检索请使用 search_notes 工具)`
  } catch {
    return ''
  }
}

/**
 * 追加时间线演进日志到 wiki/log.md（自动初始化与最近 200 条裁剪）
 */
export function appendWikiLog(vaultPath: string, entry: WikiLogEntry): string {
  try {
    if (!isAutoUpdateWikiLogEnabled()) return WIKI_LOG_REL_PATH
    if (!vaultPath || !fs.existsSync(vaultPath)) return WIKI_LOG_REL_PATH

    const logFullPath = resolvePathInsideRoot(vaultPath, WIKI_LOG_REL_PATH)
    fs.mkdirSync(path.dirname(logFullPath), { recursive: true })

    const today = formatDate()
    const nowStr = formatDateTime()
    let existingEntries: string[] = []
    let createdDate = today

    if (fs.existsSync(logFullPath)) {
      try {
        const parsed = matter(fs.readFileSync(logFullPath, 'utf-8'))
        if (parsed.data?.created) createdDate = String(parsed.data.created)
        const body = (parsed.content || '').trim()
        // 按 "## [" 分割既有日志块
        const parts = body.split(/\n(?=## \[)/)
        for (const p of parts) {
          const trimmed = p.trim()
          if (trimmed.startsWith('## [')) {
            existingEntries.push(trimmed)
          }
        }
      } catch {}
    }

    const relatedLine = entry.relatedPaths && entry.relatedPaths.length > 0
      ? `\n- 关联笔记：${entry.relatedPaths.map(p => `[[${path.basename(p, '.md')}]]`).join('、')}`
      : ''

    const newBlock = `## [${nowStr}] ${entry.op} | ${entry.title}\n- ${entry.detail}${relatedLine}`
    const allBlocks = [...existingEntries, newBlock].slice(-200)

    const body = [
      '# 📝 知识库演进日志 (LLM-Wiki Log)',
      '',
      '> 自动记录资料摄取、问答沉淀、笔记编辑与健康巡检轨迹（保留最近 200 条）。',
      '',
      ...allBlocks,
      '',
    ].join('\n\n').replace(/\n{3,}/g, '\n\n')

    const fileContent = matter.stringify(body, {
      title: '知识库演进日志 (LLM-Wiki Log)',
      type: 'wiki_log',
      tags: ['wiki', 'log'],
      created: createdDate,
      updated: today,
    })

    writeFileAtomic(logFullPath, fileContent)
    return WIKI_LOG_REL_PATH
  } catch (err: any) {
    console.warn('[LLM-Wiki appendWikiLog Warning]:', err?.message || err)
    return WIKI_LOG_REL_PATH
  }
}

/**
 * 原始资料不可变留档至 raw-sources/<subCategory>/<YYYY-MM>/
 */
export function archiveRawSource(
  vaultPath: string,
  sourceTempPath: string,
  originalName: string,
  subCategory = '已摄取资料',
): string | null {
  try {
    if (!vaultPath || !sourceTempPath || !fs.existsSync(sourceTempPath)) return null

    const ym = formatDate().slice(0, 7)
    const safeSub = sanitizeFilename(subCategory, '已摄取资料')
    const safeFile = sanitizeFilename(originalName, 'source.bin')
    const ext = path.extname(safeFile)
    const base = path.basename(safeFile, ext)

    let relPath = path.posix.join('raw-sources', safeSub, ym, safeFile)
    let targetFullPath = resolvePathInsideRoot(vaultPath, relPath)
    let counter = 1
    while (fs.existsSync(targetFullPath)) {
      relPath = path.posix.join('raw-sources', safeSub, ym, `${base}_${counter}${ext}`)
      targetFullPath = resolvePathInsideRoot(vaultPath, relPath)
      counter++
    }

    fs.mkdirSync(path.dirname(targetFullPath), { recursive: true })
    fs.copyFileSync(sourceTempPath, targetFullPath)
    return relPath
  } catch (err: any) {
    console.warn('[LLM-Wiki archiveRawSource Warning]:', err?.message || err)
    return null
  }
}

/**
 * Ingest 多页增量融合：匹配既有相关概念/笔记，幂等追加双向关联与摘要补充
 */
export function crossUpdateRelatedNotes(
  vaultPath: string,
  newNote: NewNoteContext,
  maxUpdates = 3,
): string[] {
  const updatedPaths: string[] = []
  try {
    if (!vaultPath || !fs.existsSync(vaultPath)) return updatedPaths

    const notes = scanVault(vaultPath)
    const newPathNorm = newNote.path.replace(/\\/g, '/').toLowerCase()
    const entities = (newNote.entities || []).map(e => e.trim()).filter(Boolean)
    const newTags = new Set((newNote.tags || []).map(t => t.toLowerCase()))
    const wikilinkToken = `[[${newNote.title}]]`

    const candidates: Array<{ note: VaultNote; score: number }> = []
    for (const n of notes) {
      if (isWikiSystemFile(n.path) || !hasSubstantiveNoteContent(n)) continue
      if (n.path.replace(/\\/g, '/').toLowerCase() === newPathNorm) continue

      let score = 0
      const titleLower = n.title.toLowerCase()
      const contentLower = n.content.toLowerCase()

      for (const ent of entities) {
        const entLower = ent.toLowerCase()
        if (!entLower) continue
        if (titleLower === entLower || titleLower.includes(entLower)) {
          score += 5
        } else if (contentLower.includes(entLower)) {
          score += 2
        }
      }

      for (const tag of n.tags) {
        if (newTags.has(tag.toLowerCase())) {
          score += 2
        }
      }

      if (newNote.subject && String(n.frontmatter?.subject || '').trim() === newNote.subject) {
        score += 1
      }

      if (score >= 3) {
        candidates.push({ note: n, score })
      }
    }

    candidates.sort((a, b) => b.score - a.score)
    const today = formatDate()
    const summaryText = (newNote.summary || '已自动建立双向关联').replace(/\s+/g, ' ').trim().slice(0, 80)
    const appendItem = `- [${today}] 关联新资料 ${wikilinkToken}：${summaryText}`

    for (const { note } of candidates.slice(0, maxUpdates)) {
      try {
        if (note.content.includes(wikilinkToken)) continue

        const sectionHeader = '## 🔗 关联资料增量补充'
        let nextContent = note.content.trimEnd()
        if (nextContent.includes(sectionHeader)) {
          nextContent = `${nextContent}\n${appendItem}\n`
        } else {
          nextContent = `${nextContent}\n\n${sectionHeader}\n${appendItem}\n`
        }

        const nextFm = {
          ...note.frontmatter,
          updated: today,
        }
        updateFile(vaultPath, note.path, nextContent, nextFm)
        updatedPaths.push(note.path)
      } catch (innerErr: any) {
        console.warn(`[LLM-Wiki crossUpdate Warning] (${note.path}):`, innerErr?.message || innerErr)
      }
    }
  } catch (err: any) {
    console.warn('[LLM-Wiki crossUpdateRelatedNotes Warning]:', err?.message || err)
  }
  return updatedPaths
}

/**
 * 读取单篇笔记时自动计算反向链接 (backlinks) 与相关笔记推荐 (relatedNotes)
 */
export function getNoteNetworkContext(
  vaultPath: string,
  targetNote: VaultNote,
  allNotes?: VaultNote[],
): NoteNetworkContext {
  try {
    const notes = allNotes || scanVault(vaultPath)
    const targetPathNorm = targetNote.path.replace(/\\/g, '/').toLowerCase()
    const targetTitleLower = targetNote.title.trim().toLowerCase()
    const targetBaseLower = path.basename(targetNote.path, '.md').toLowerCase()
    const targetTags = new Set(targetNote.tags.map(t => t.toLowerCase()))
    const targetLinks = new Set(targetNote.links.map(l => l.toLowerCase()))

    const backlinks: Array<{ path: string; title: string }> = []
    const relatedCandidates: Array<{ path: string; title: string; sharedTags: string[]; score: number }> = []

    for (const n of notes) {
      if (n.path.replace(/\\/g, '/').toLowerCase() === targetPathNorm) continue

      const linkMatches = n.links.some(l => {
        const lower = l.toLowerCase()
        return lower === targetTitleLower || lower === targetBaseLower
      })
      if (linkMatches) {
        backlinks.push({ path: n.path, title: n.title })
      }

      if (isWikiSystemFile(n.path) || !hasSubstantiveNoteContent(n)) continue

      const sharedTags = n.tags.filter(t => targetTags.has(t.toLowerCase()))
      let sharedLinksCount = 0
      for (const l of n.links) {
        if (targetLinks.has(l.toLowerCase())) sharedLinksCount++
      }

      const score = sharedTags.length * 2 + sharedLinksCount * 3 + (linkMatches ? 2 : 0)
      if (score > 0) {
        relatedCandidates.push({
          path: n.path,
          title: n.title,
          sharedTags: [...new Set(sharedTags)].slice(0, 4),
          score,
        })
      }
    }

    relatedCandidates.sort((a, b) => b.score - a.score)
    return {
      backlinks,
      relatedNotes: relatedCandidates.slice(0, 5),
    }
  } catch {
    return { backlinks: [], relatedNotes: [] }
  }
}

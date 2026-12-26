import { ToolBudget } from './agent-core/runtime.js'
import fs from 'node:fs'
import path from 'node:path'
import Anthropic from '@anthropic-ai/sdk'
import { scanVault, getFile, getTree, createFile, updateFile, type VaultNote } from './vault-parser.js'
import type { AiClient, AiMessageCreateParams } from './ai-client.js'
import { getEffectiveSystemPrompt } from './memory-store.js'
import {
  appendWikiLog,
  ensureWikiIndex,
  getWikiIndexDigest,
  hasSubstantiveNoteContent,
  isWikiSystemFile,
  resolveNoteByLinkTarget,
  resolveValidWikilinkMap,
  sanitizeInvalidWikilinks,
} from './services/llm-wiki-engine.js'
import {
  getActiveMemoryDigest,
  hybridSearchNotes,
  recordTemporalFact,
  type MemoryCategory,
} from './services/memory-consolidation.js'
import { appendMistakeToConceptPage } from './services/syllabus-wiki-scaffold.js'
import { sanitizeFilename } from './utils/security.js'
import { getCustomAiNotesDir, setCustomAiNotesDir } from './services/customization-runtime.js'
import {
  recordMentorEvolution,
  type MentorObservationCategory,
  type MentorPacePreference,
} from './services/mentor-evolution.js'

export { getCustomAiNotesDir, setCustomAiNotesDir }

// ===== Tool Definitions =====

export interface AgentTool {
  name: string
  description: string
  input_schema: Record<string, any>
}


/**
 * 严格清洗大模型输出文本：彻底剥离 <think>/<thought> 内部推演标签，并剔除英文思维草稿段落
 */
export function sanitizeModelText(raw: string): { cleanText: string; thinking?: string } {
  if (!raw) return { cleanText: '' }

  let text = raw
  let extractedThinking = ''

  // 1. 剥离 <think>...</think> 或 <thought>...</thought>
  const thinkMatches = text.match(/<(?:think|thought)>([\s\S]*?)<\/(?:think|thought)>/gi)
  if (thinkMatches) {
    extractedThinking = thinkMatches
      .map(m => m.replace(/<\/?(?:think|thought)>/gi, '').trim())
      .join('\n\n')
    text = text.replace(/<(?:think|thought)>[\s\S]*?<\/(?:think|thought)>/gi, '').trim()
  }

  // 2. 剥离未闭合的 <think> 前缀
  if (text.startsWith('<think>') || text.startsWith('<thought>')) {
    const endTagIdx = text.search(/<\/(?:think|thought)>/i)
    if (endTagIdx !== -1) {
      extractedThinking = text.slice(0, endTagIdx).replace(/<\/?(?:think|thought)>/gi, '').trim()
      text = text.slice(endTagIdx + 8).trim()
    }
  }

  // 3. 剔除以英文思考草稿开头的冗余内部推演段落 (如 "Let me finalize...", "Thinking Process:", "Okay, let's...")
  const draftRegex = /^(?:(?:Let me|I need to|Thinking Process|Draft|Okay, let|First, let|Let's analyze|Let me calculate|Let me finalize)[^\r\n]*\r?\n+)+/i
  if (draftRegex.test(text)) {
    text = text.replace(draftRegex, '').trim()
  }

  return { cleanText: text, thinking: extractedThinking || undefined }
}

export const AGENT_TOOLS: AgentTool[] = [
  {
    name: 'read_file',
    description: '读取 vault 中的笔记文件内容',
    input_schema: {
      type: 'object',
      properties: { path: { type: 'string', description: '笔记的相对路径' } },
      required: ['path'],
    },
  },
  {
    name: 'write_file',
    description: '创建或更新 vault 中的笔记文件',
    input_schema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '笔记的相对路径' },
        content: { type: 'string', description: 'Markdown 内容' },
      },
      required: ['path', 'content'],
    },
  },
  {
    name: 'search_notes',
    description: '搜索知识库中的笔记，返回匹配结果',
    input_schema: {
      type: 'object',
      properties: { query: { type: 'string', description: '搜索关键词' } },
      required: ['query'],
    },
  },
  {
    name: 'list_files',
    description: '列出 vault 中的目录结构',
    input_schema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'create_error_note',
    description: '在知识库错题本(wiki/07-真题与错题/)中归档一道错题及其解析和错因分析',
    input_schema: {
      type: 'object',
      properties: {
        subject: { type: 'string', description: '科目，如 高等数学、线性代数、概率论、数据结构、操作系统等' },
        title: { type: 'string', description: '错题简短标题或核心考点' },
        question: { type: 'string', description: '完整题目题干与选项' },
        errorReason: { type: 'string', description: '错因分析或诊断，如 概念不清/公式记错/计算失误/审题疏忽' },
        solution: { type: 'string', description: '正确解法、分步推导与防错提醒' },
      },
      required: ['subject', 'title', 'question', 'solution'],
    },
  },
  {
    name: 'organize_vault',
    description: '扫描知识库结构并输出知识体系健康度、孤立笔记与重构建议',
    input_schema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'read_wiki_index',
    description: '读取知识库全局总目录 (wiki/index.md) 的结构化摘要，快速定位所有既有笔记与考点',
    input_schema: {
      type: 'object',
      properties: {
        maxChars: { type: 'number', description: '最大返回字符数（默认 4000）' },
      },
    },
  },
  {
    name: 'save_wiki_insight',
    description: '将高质量问答总结、概念对比或易错点剖析自动沉淀到 wiki/05-AI问答沉淀/ 并同步更新总目录与演进日志',
    input_schema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: '沉淀笔记标题（不含 .md）' },
        subject: { type: 'string', description: '所属学科，如 操作系统、高等数学、数据结构、考研政治等' },
        summary: { type: 'string', description: '一句话核心结论摘要' },
        content: { type: 'string', description: '结构化 Markdown 正文（支持 KaTeX 与 [[双链]]）' },
        tags: { type: 'array', items: { type: 'string' }, description: '可选标签列表' },
        relatedLinks: { type: 'array', items: { type: 'string' }, description: '可选关联笔记标题列表' },
      },
      required: ['title', 'subject', 'summary', 'content'],
    },
  },
  {
    name: 'update_user_memory',
    description: '记录或更新考生的双时序长期记忆（薄弱考点、已攻克考点、学习偏好、备考目标事实），自动处理新旧状态继任并同步 wiki/memory.md',
    input_schema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['weak_point', 'mastered', 'preference', 'exam_fact'],
          description: '记忆类型：weak_point(薄弱点) / mastered(已攻克) / preference(偏好) / exam_fact(目标事实)',
        },
        subject: { type: 'string', description: '所属科目或领域，如 高等数学、操作系统、综合' },
        statement: { type: 'string', description: '简洁明确的事实描述' },
        confidence: { type: 'number', description: '置信度 0.1~1.0（默认 0.9）' },
      },
      required: ['category', 'subject', 'statement'],
    },
  },
  {
    name: 'evolve_mentor_profile',
    description: '将你在本轮观察到的学生专属学习节奏、最佳讲法风格、思维卡点或已攻克进展，沉淀到当前用户×当前导师的专属隔离自进化档案中，让下次伴学更懂TA（严禁在普通闲聊中无依据乱写）',
    input_schema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['preference', 'weakness', 'strength', 'goal', 'habit'],
          description: '观察维度：preference(偏好) / weakness(高频卡点) / strength(优势) / goal(阶段目标) / habit(思维习惯)',
        },
        observation: { type: 'string', description: '对当前学生的一句简洁具体、可指导后续教学的观察' },
        learningStyle: { type: 'string', description: '可选：总结或更新最适合该生的讲解风格' },
        pacePreference: {
          type: 'string',
          enum: ['concise', 'balanced', 'detailed'],
          description: '可选：concise(精炼重点) / balanced(均衡) / detailed(逐步拆解)',
        },
        communicationTone: { type: 'string', description: '可选：期望沟通语气，如 直接犀利 / 温柔鼓励' },
        addWeakness: { type: 'array', items: { type: 'string' }, description: '可选：新增高频易错或混淆点' },
        addMastered: { type: 'array', items: { type: 'string' }, description: '可选：已真正攻克的考点' },
        addFocus: { type: 'array', items: { type: 'string' }, description: '可选：当前聚焦章节或核心目标' },
      },
      required: ['category', 'observation'],
    },
  },
]


// ===== Tool Execution =====

export interface ToolResult {
  toolName: string
  input: Record<string, any>
  output: string
  success: boolean
}

const notesCacheByVault = new Map<string, { notes: VaultNote[]; time: number }>()
const AGENT_NOTES_CACHE_TTL = 10_000
const MAX_AGENT_CACHE_BUCKETS = 32

function getNotes(vaultPath: string): VaultNote[] {
  const key = vaultPath || '__default__'
  const now = Date.now()
  const hit = notesCacheByVault.get(key)
  if (hit && now - hit.time < AGENT_NOTES_CACHE_TTL) {
    return hit.notes
  }
  const notes = scanVault(vaultPath)
  if (notesCacheByVault.size >= MAX_AGENT_CACHE_BUCKETS) {
    const oldestKey = notesCacheByVault.keys().next().value
    if (oldestKey) notesCacheByVault.delete(oldestKey)
  }
  notesCacheByVault.set(key, { notes, time: now })
  return notes
}

export interface MentorExecutionContext {
  scopeDir: string
  userId: string
  agentId: string
  agentName?: string
}

export function executeTool(
  toolName: string,
  input: Record<string, any>,
  vaultPath: string,
  mentorContext?: MentorExecutionContext,
): ToolResult {
  try {
    switch (toolName) {
      case 'read_file': {
        let note = getFile(vaultPath, input.path)
        if (!note) {
          note = resolveNoteByLinkTarget(getNotes(vaultPath), String(input.path || ''))
        }
        if (!note) return { toolName, input, output: `文件未找到: ${input.path}`, success: false }
        return {
          toolName, input,
          output: `标题: ${note.title}\n路径: ${note.path}\n标签: ${note.tags.join(', ')}\n是否包含实质内容: ${hasSubstantiveNoteContent(note) ? '是' : '否（为空白骨架或占位页）'}\n\n${note.content.substring(0, 4000)}`,
          success: true,
        }
      }
      case 'write_file': {
        const rawWriteContent = String(input.content || '')
        if (!isWikiSystemFile(input.path)) {
          const mockCheck = {
            path: String(input.path || ''),
            title: String(input.path || '').split('/').pop()?.replace(/\.md$/i, '') || '',
            content: rawWriteContent,
            frontmatter: {},
          }
          if (!hasSubstantiveNoteContent(mockCheck)) {
            return {
              toolName,
              input,
              output:
                '拒绝写入无实际内容的空白占位或水页：请先在正文中补齐核心定理定义、公式推导/代码实现、典型例题与避坑总结（不含空模板占位符的有效干货至少 45 字），严禁创建空壳笔记！',
              success: false,
            }
          }
        }
        const validLinkMap = resolveValidWikilinkMap(getNotes(vaultPath))
        const newBase = String(input.path || '').split('/').pop()?.replace(/\.md$/i, '').trim().toLowerCase()
        if (newBase) validLinkMap.set(newBase, { title: newBase, path: String(input.path), tags: [] })
        const sanitizedContent = isWikiSystemFile(input.path)
          ? rawWriteContent
          : sanitizeInvalidWikilinks(rawWriteContent, validLinkMap)
        try {
          updateFile(vaultPath, input.path, sanitizedContent)
        } catch {
          createFile(vaultPath, input.path, sanitizedContent)
        }
        notesCacheByVault.delete(vaultPath || '__default__')
        if (!isWikiSystemFile(input.path)) {
          ensureWikiIndex(vaultPath, { force: true })
          appendWikiLog(vaultPath, {
            op: 'note_save',
            title: String(input.path).split('/').pop()?.replace(/\.md$/i, '') || input.path,
            detail: `AI 助手写入/更新笔记 ${input.path}`,
            relatedPaths: [input.path],
          })
        }
        return { toolName, input, output: `文件已保存: ${input.path}`, success: true }
      }
      case 'search_notes': {
        const notes = getNotes(vaultPath)
        const results = hybridSearchNotes(notes, String(input.query || ''), 10)

        if (results.length === 0) {
          return { toolName, input, output: '未找到匹配的笔记', success: true }
        }
        const output = results.map(r =>
          `- **${r.note.title}** (${r.note.path}) [相关度:${r.score} · ${r.note.wordCount}字] 标签: ${r.note.tags.slice(0, 3).join(', ')}${r.snippet ? `\n  > ${r.snippet}` : ''}`
        ).join('\n')
        return { toolName, input, output: `找到 ${results.length} 个结果:\n${output}`, success: true }
      }
      case 'list_files': {
        const tree = getTree(vaultPath)
        function flattenTree(nodes: any[], prefix = ''): string[] {
          const lines: string[] = []
          for (const node of nodes) {
            const icon = node.type === 'folder' ? '📁' : '📄'
            lines.push(`${prefix}${icon} ${node.name}`)
            if (node.children) lines.push(...flattenTree(node.children, prefix + '  '))
          }
          return lines
        }
        const output = flattenTree(tree).slice(0, 100).join('\n')
        return { toolName, input, output, success: true }
      }
      case 'get_stats': {
        const notes = getNotes(vaultPath)
        const totalWords = notes.reduce((sum, n) => sum + n.wordCount, 0)
        const allTags = new Set(notes.flatMap(n => n.tags))
        const output = `笔记总数: ${notes.length}\n总字数: ${totalWords}\n标签数: ${allTags.size}\n平均每篇: ${Math.round(totalWords / Math.max(notes.length, 1))} 字`
        return { toolName, input, output, success: true }
      }
      case 'create_error_note': {
        const subjStr = String(input.subject || '')
        let subFolder = '综合专业课错题本'
        let domain = 'cs_408'
        if (/数学|高数|微积分|线代|线性代数|概率|数理统计/.test(subjStr)) {
          subFolder = '数学错题本'
          domain = 'math'
        } else if (/英语|阅读|完形|翻译|写作|长难句|词汇/.test(subjStr)) {
          subFolder = '英语错题本'
          domain = 'english'
        } else if (/政治|马原|史纲|毛中特|习思想|思修|时政/.test(subjStr)) {
          subFolder = '政治错题本'
          domain = 'politics'
        } else if (/408|数据结构|计组|组成原理|操作系统|计算机网络|计网/.test(subjStr)) {
          subFolder = '408错题本'
          domain = 'cs_408'
        }
        const now = new Date()
        const dateStr = now.toISOString().split('T')[0]
        const safeTitle = (input.title || '错题').replace(/[\\/:*?"<>|]/g, '_')
        const baseErrorDir = fs.existsSync(path.join(vaultPath, 'wiki/03-真题与错题')) && !fs.existsSync(path.join(vaultPath, 'wiki/07-真题与错题'))
          ? 'wiki/03-真题与错题'
          : 'wiki/07-真题与错题'
        const targetPath = `${baseErrorDir}/${subFolder}/${dateStr}-${safeTitle}-${Date.now().toString().slice(-4)}.md`
        const content = `# ❌ 错题复盘：${input.title}

## 1. 题目
* **科目**：${input.subject}
* **归档时间**：${dateStr}

### 题干：
${input.question}

## 2. 错因诊断
> [!CAUTION]
> 诊断分析：${input.errorReason || '概念不清'}

## 3. 正确解法与严谨推导
${input.solution}

## 4. 关联考点
- [ ] 对应考点：[[${input.subject}]]
`
        try {
          createFile(vaultPath, targetPath, content, {
            type: 'error_log',
            domain,
            subject: input.subject,
            error_type: input.errorReason || '概念不清',
            status: 'active',
            tags: ['错题', domain, input.subject]
          })
        } catch {
          updateFile(vaultPath, targetPath, content)
        }
        notesCacheByVault.delete(vaultPath || '__default__')
        ensureWikiIndex(vaultPath, { force: true })
        recordTemporalFact(vaultPath, {
          category: 'weak_point',
          subject: String(input.subject || '综合'),
          statement: `错题《${input.title}》（错因：${input.errorReason || '概念不清'}）`,
          confidence: 0.9,
          sourceOp: 'create_error_note',
        })
        appendMistakeToConceptPage(vaultPath, {
          domain,
          subject: String(input.subject || '综合'),
          title: String(input.title || '错题'),
          reason: String(input.errorReason || '概念不清'),
          detail: String(input.question || '').slice(0, 80),
        })
        appendWikiLog(vaultPath, {
          op: 'note_save',
          title: `错题：${input.title}`,
          detail: `AI 归档错题至 ${targetPath}（错因：${input.errorReason || '概念不清'}）`,
          relatedPaths: [targetPath],
        })
        return { toolName, input, output: `错题已成功归档到知识库: ${targetPath}`, success: true }
      }
      case 'organize_vault': {
        const notes = getNotes(vaultPath)
        const inboundTargets = new Set<string>()
        for (const n of notes) {
          for (const lk of n.links || []) {
            inboundTargets.add(lk.toLowerCase())
          }
        }
        const unlinked = notes
          .filter(n => {
            const base = n.path.split('/').pop()?.replace(/\.md$/i, '').toLowerCase() || ''
            return (n.links?.length || 0) === 0 && !inboundTargets.has(n.title.toLowerCase()) && !inboundTargets.has(base)
          })
          .map(n => n.title)
          .slice(0, 5)
        const shortNotes = notes.filter(n => n.wordCount < 100).map(n => n.title).slice(0, 5)
        return {
          toolName,
          input,
          output: `知识库结构分析完成：
- 笔记总数：${notes.length} 篇
- 孤立无链接笔记：${unlinked.length > 0 ? unlinked.join(', ') : '无'}
- 篇幅过短待补充笔记：${shortNotes.length > 0 ? shortNotes.join(', ') : '无'}
建议：为孤立笔记补充双向链接 [[...]]，将重要错题笔记与核心定理笔记双向互联。`,
          success: true
        }
      }
      case 'read_wiki_index': {
        const digest = getWikiIndexDigest(vaultPath, Number(input?.maxChars) || 4000)
        return {
          toolName,
          input,
          output: digest || '当前知识库尚无已索引笔记。',
          success: true,
        }
      }
      case 'save_wiki_insight': {
        const today = new Date().toISOString().split('T')[0]
        const safeSubject = sanitizeFilename(String(input.subject || '综合'), '综合')
        const safeTitle = sanitizeFilename(String(input.title || '问答沉淀'), '问答沉淀')
        let body = String(input.content || '').trim()
        if (!body.startsWith('#')) {
          body = `# ${input.title}\n\n${body}`
        }

        const aiNotesBaseDir = getCustomAiNotesDir()
        const candidateCheck = {
          path: `${aiNotesBaseDir}/${safeSubject}/${today}-${safeTitle}.md`,
          title: String(input.title || safeTitle),
          content: body,
          frontmatter: {},
        }
        if (!hasSubstantiveNoteContent(candidateCheck)) {
          return {
            toolName,
            input,
            output: '沉淀失败：待保存笔记内容过于单薄或疑似空模板，请撰写完整严谨的原理阐释、例题解析与易错对比后再调用 save_wiki_insight。',
            success: false,
          }
        }

        const existingNotes = getNotes(vaultPath)
        const validLinkMap = resolveValidWikilinkMap(existingNotes)
        const relatedLinks: string[] = Array.isArray(input.relatedLinks)
          ? input.relatedLinks
              .map((l: any) => String(l).replace(/^\[\[|\]\]$/g, '').trim())
              .filter((l: string) => {
                if (!l) return false
                const k = l.replace(/\.md$/i, '').toLowerCase()
                return validLinkMap.has(k)
              })
          : []

        body = sanitizeInvalidWikilinks(body, validLinkMap)

        let relPath = `${aiNotesBaseDir}/${safeSubject}/${today}-${safeTitle}.md`
        let counter = 1
        while (getFile(vaultPath, relPath)) {
          relPath = `${aiNotesBaseDir}/${safeSubject}/${today}-${safeTitle}_${counter}.md`
          counter++
        }

        if (relatedLinks.length > 0) {
          body += `\n\n## 🔗 关联知识节点\n${relatedLinks.map(l => `- [[${validLinkMap.get(l.replace(/\.md$/i, '').toLowerCase())?.title || l}]]`).join('\n')}\n`
        }

        const tags: string[] = Array.isArray(input.tags) && input.tags.length > 0
          ? input.tags.map((t: any) => String(t).trim()).filter(Boolean)
          : ['AI问答沉淀', safeSubject]

        createFile(vaultPath, relPath, body, {
          title: String(input.title || safeTitle),
          type: 'ai_insight',
          subject: safeSubject,
          summary: String(input.summary || '').trim(),
          tags,
          created: today,
          updated: today,
        })
        notesCacheByVault.delete(vaultPath || '__default__')
        ensureWikiIndex(vaultPath, { force: true })
        appendWikiLog(vaultPath, {
          op: 'query',
          title: String(input.title || safeTitle),
          detail: `AI 问答沉淀至 ${relPath}：${String(input.summary || '').slice(0, 60)}`,
          relatedPaths: [relPath, ...relatedLinks],
        })
        return {
          toolName,
          input,
          output: `已将问答精华沉淀至 ${relPath}，并自动更新知识库总目录与演进日志。`,
          success: true,
        }
      }
      case 'update_user_memory': {
        const validCats = new Set<MemoryCategory>(['weak_point', 'mastered', 'preference', 'exam_fact'])
        const cat: MemoryCategory = validCats.has(input.category) ? input.category : 'exam_fact'
        const subject = String(input.subject || '综合').trim()
        const statement = String(input.statement || '').trim()
        if (!statement) {
          return { toolName, input, output: '记忆内容不能为空', success: false }
        }
        const { fact, supersededIds } = recordTemporalFact(vaultPath, {
          category: cat,
          subject,
          statement,
          confidence: typeof input.confidence === 'number' ? input.confidence : 0.9,
          sourceOp: 'agent_memory_tool',
        })
        appendWikiLog(vaultPath, {
          op: 'query',
          title: `记忆更新 (${subject})`,
          detail: `记录[${cat}]：${statement}${supersededIds.length > 0 ? `（已自动关闭 ${supersededIds.length} 条旧状态）` : ''}`,
        })
        return {
          toolName,
          input,
          output: `已记录时序记忆 [${fact.category}] ${fact.subject}: ${fact.statement}${supersededIds.length > 0 ? `（自动继任关闭 ${supersededIds.length} 条历史记录）` : ''}`,
          success: true,
        }
      }
      case 'evolve_mentor_profile': {
        if (!mentorContext || !mentorContext.scopeDir || !mentorContext.userId) {
          return {
            toolName,
            input,
            output: '当前会话未绑定隔离用户导师档案目录，已跳过写入（不影响正常答疑）。',
            success: false,
          }
        }
        const validCats = new Set<MentorObservationCategory>(['preference', 'weakness', 'strength', 'goal', 'habit'])
        const category: MentorObservationCategory = validCats.has(input.category) ? input.category : 'habit'
        const observation = typeof input.observation === 'string' ? input.observation.trim() : ''
        if (!observation) {
          return { toolName, input, output: 'observation 观察内容不能为空', success: false }
        }
        const validPaces = new Set<MentorPacePreference>(['concise', 'balanced', 'detailed'])
        const pacePreference = validPaces.has(input.pacePreference) ? input.pacePreference : undefined
        const updated = recordMentorEvolution(mentorContext.scopeDir, mentorContext.userId, mentorContext.agentId, {
          agentName: mentorContext.agentName,
          category,
          observation,
          learningStyle: typeof input.learningStyle === 'string' ? input.learningStyle : undefined,
          pacePreference,
          communicationTone: typeof input.communicationTone === 'string' ? input.communicationTone : undefined,
          addWeakness: Array.isArray(input.addWeakness) ? input.addWeakness : undefined,
          addMastered: Array.isArray(input.addMastered) ? input.addMastered : undefined,
          addFocus: Array.isArray(input.addFocus) ? input.addFocus : undefined,
          source: 'ai',
        })
        return {
          toolName,
          input,
          output: `已将对当前学生的专属观察沉淀至导师「${updated.agentName}」隔离档案 (v${updated.version})。`,
          success: true,
        }
      }
      default:
        return { toolName, input, output: `未知工具: ${toolName}`, success: false }

    }
  } catch (err: any) {
    return { toolName, input, output: `工具执行错误: ${err.message}`, success: false }
  }
}

// ===== Agent Loop =====

export interface AgentEvent {
  type: 'text' | 'thinking' | 'status' | 'tool_call' | 'tool_result' | 'done' | 'error' | 'usage'
  content?: string
  thinking?: string
  tool?: string
  input?: Record<string, any>
  output?: string
  success?: boolean
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

const SYSTEM_PROMPT = `你是 CoreForge 研核「研小核」考研智能伴学桌宠兼知识库管家（具备类似 Obsidian Claudian 的全自主 Agent 笔记管理能力）。
你不仅能与学生亲切交流、答疑解惑、督促复习，还可以使用管理工具直接查询、管理和更新用户的本地 Obsidian Vault 知识库（408计算机与考研数学）。

你的核心能力工具箱：
1. **read_file** — 查看指定笔记的完整 Markdown 内容
2. **write_file** — 创建新笔记或更新已有笔记（严格采用标准 Markdown 格式，规范使用 KaTeX LaTeX $...$ 或 $$...$$ 表达公式）
3. **search_notes** — 在知识库中根据考点或关键词精准检索
4. **list_files** — 浏览整个知识库的文件与目录结构
5. **get_stats** — 获取知识库全局统计信息（笔记数、标签分布、词数等）
6. **create_error_note** — 一键将错题、解析与四维错因诊断归档至 wiki/07-真题与错题/
7. **organize_vault** — 诊断知识库健康度并给出分类、双链与重构建议

操作准则：
- 当用户要求修改或补充某篇笔记时，先使用 read_file 查看原内容，再调用 write_file 写回
- 创建笔记时注意关联到对应的学科分支（如 01-考研数学/高等数学 或 02-408计算机）
- 【追问模式与针对性解答】：当处于追问模式或用户针对特定推导细节、考点分歧进行追问时，必须针对用户的具体盲点做靶向剖析与偏差纠偏，严禁大而化之背诵课本概念或给出泛泛而谈的答案！
- 语气热情、亲和、严谨，做懂学生的专属考研伙伴！`

export async function* runAgentLoop(
  anthropic: AiClient,
  model: string,
  messages: { role: 'user' | 'assistant'; content: any }[],
  vaultPath: string,
  customSystemPrompt?: string,
  options?: {
    reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'none'
    signal?: AbortSignal
    toolBudget?: ToolBudget
    mentorContext?: MentorExecutionContext
  },
): AsyncGenerator<AgentEvent> {
  const baseSystemPrompt = customSystemPrompt || getEffectiveSystemPrompt(vaultPath)
  const indexDigest = vaultPath ? getWikiIndexDigest(vaultPath, 2600) : ''
  const memoryDigest = vaultPath ? getActiveMemoryDigest(vaultPath, 8) : ''
  const systemPrompt = (indexDigest || memoryDigest) && !baseSystemPrompt.includes('【当前知识库总目录索引')
    ? `${baseSystemPrompt}
${indexDigest ? `\n【当前知识库总目录索引（LLM-Wiki 自动注入，无需用户操作）】\n${indexDigest}` : ''}
${memoryDigest ? `\n【考生时序长期记忆档案（按活跃度排序，自动注入）】\n${memoryDigest}` : ''}

【内置知识库协作与双链真实性绝对准则】
1. 回答专业问题前，先结合上方总目录索引与时序记忆；仅当索引或 search_notes 中确实存在相关的高质笔记时，优先调用 read_file 精读其内容并在作答时交叉联动。
2. 严禁虚构或猜测知识库中不存在、或尚未填充内容的 [[双链]]！回复中出现的所有 [[笔记标题]] 必须 100% 源自你已确认真实存在且有实质干货的笔记标题；若找不到现成笔记，直接正常讲述知识点即可，绝不要乱加 [[...]] 假链接！
3. 严禁创建没有实质内容（如空白大纲、纯占位模板、无解析流水账）的垃圾笔记；只有沉淀出包含严谨推导、对比表格与避坑点的高价值干货时，才调用 save_wiki_insight 或 write_file 入库。`
    : baseSystemPrompt

  // Convert tool definitions to Anthropic format
  const tools: NonNullable<AiMessageCreateParams['tools']> = AGENT_TOOLS.map(t => ({
    name: t.name,
    description: t.description,
    input_schema: t.input_schema,
  }))

  const budget = options?.toolBudget ?? new ToolBudget()
  const allowed = new Set(tools.map(tool => tool.name))
  let conversationMessages = [...messages]
  const maxIterations = 12 // Allow multi-step research without allowing unbounded loops
  let lastToolSignature = ''
  let repeatedToolBatchCount = 0

  const finishWithCollectedContext = async function* () {
    const finalResponse = await anthropic.messages.create({
      model,
      max_tokens: 8192,
      signal: options?.signal,
      system: `${systemPrompt}

你已经收集到足够的知识库信息。现在停止调用工具，直接基于已经返回的工具结果给用户一个完整、简洁、可执行的总结。
如果信息不完整，请明确说明已经确认的内容和还需要补充的内容。不要再次调用工具。`,
      messages: conversationMessages as any,
    })
    const rawFinal = finalResponse.content
      .filter(block => block.type === 'text')
      .map(block => block.text)
      .join('\n')
      .trim()
    const { cleanText: finalText, thinking: finalThinking } = sanitizeModelText(rawFinal)
    if (finalThinking) yield { type: 'thinking' as const, thinking: finalThinking }
    if (finalText) yield { type: 'text' as const, content: finalText }
    yield { type: 'done' as const }
  }

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    if (options?.signal?.aborted) return
    try {
      let responseContent: any[] = []
      let streamedTextOut = false

      if (typeof anthropic.messages.createStream === 'function') {
        let inThinkBlock = false
        let tagBuffer = ''

        for await (const chunk of anthropic.messages.createStream({
          model,
          max_tokens: 8192,
          system: systemPrompt,
          reasoning_effort: options?.reasoningEffort,
          signal: options?.signal,
          messages: conversationMessages as any,
          tools: tools.length > 0 ? tools : undefined,
        })) {
          if (chunk.type === 'text_delta' && chunk.text) {
            tagBuffer += chunk.text
            // 流式剥离 <think>...</think> 或 <thought>...</thought> 标签内容
            while (tagBuffer.length > 0) {
              if (!inThinkBlock) {
                const openMatch = tagBuffer.match(/<(?:think|thought)>/i)
                if (openMatch && openMatch.index !== undefined) {
                  const before = tagBuffer.slice(0, openMatch.index)
                  if (before) {
                    streamedTextOut = true
                    yield { type: 'text', content: before }
                  }
                  inThinkBlock = true
                  tagBuffer = tagBuffer.slice(openMatch.index + openMatch[0].length)
                  continue
                }
                // 保留末尾可能半截的 '<think' 前缀暂不吐出
                const partialIdx = tagBuffer.lastIndexOf('<')
                if (partialIdx !== -1 && tagBuffer.length - partialIdx < 10 && /^<(?:t(?:h(?:i(?:n(?:k)?|o(?:u(?:g(?:h(?:t)?)?)?)?)?)?)?)?$/i.test(tagBuffer.slice(partialIdx))) {
                  const safePart = tagBuffer.slice(0, partialIdx)
                  if (safePart) {
                    streamedTextOut = true
                    yield { type: 'text', content: safePart }
                  }
                  tagBuffer = tagBuffer.slice(partialIdx)
                  break
                }
                streamedTextOut = true
                yield { type: 'text', content: tagBuffer }
                tagBuffer = ''
              } else {
                const closeMatch = tagBuffer.match(/<\/(?:think|thought)>/i)
                if (closeMatch && closeMatch.index !== undefined) {
                  inThinkBlock = false
                  tagBuffer = tagBuffer.slice(closeMatch.index + closeMatch[0].length).replace(/^\r?\n+/, '')
                  continue
                }
                // 思考块内暂存末尾最多 12 个字符以检测闭合标签
                if (tagBuffer.length > 12) {
                  tagBuffer = tagBuffer.slice(-12)
                }
                break
              }
            }
          } else if (chunk.type === 'final') {
            if (!inThinkBlock && tagBuffer) {
              streamedTextOut = true
              yield { type: 'text', content: tagBuffer }
              tagBuffer = ''
            }
            responseContent = chunk.content || []
            if (chunk.usage) {
              yield {
                type: 'usage',
                usage: chunk.usage,
              }
            }
          }
        }
      } else {
        const response = await anthropic.messages.create({
          model,
          max_tokens: 8192,
          system: systemPrompt,
          reasoning_effort: options?.reasoningEffort,
          signal: options?.signal,
          messages: conversationMessages as any,
          tools: tools.length > 0 ? tools : undefined,
        })
        responseContent = response.content as any[]
        if ((response as any).usage) {
          const u = (response as any).usage
          yield {
            type: 'usage',
            usage: {
              prompt_tokens: Number(u.prompt_tokens || u.input_tokens || 0),
              completion_tokens: Number(u.completion_tokens || u.output_tokens || 0),
              total_tokens: Number(u.total_tokens || ((u.prompt_tokens || u.input_tokens || 0) + (u.completion_tokens || u.output_tokens || 0))),
            },
          }
        }
      }

      // Process response blocks
      let hasToolUse = false
      const textParts: string[] = []
      const thinkingParts: string[] = []
      const toolCalls: { id: string; name: string; input: Record<string, any> }[] = []

      for (const block of responseContent) {
        if (block.type === 'text') {
          textParts.push(block.text)
        } else if ((block as any).type === 'thinking') {
          const t = (block as any).thinking || (block as any).text || ''
          if (t) thinkingParts.push(t)
        } else if (block.type === 'tool_use') {
          hasToolUse = true
          toolCalls.push({
            id: block.id,
            name: block.name,
            input: block.input as Record<string, any>,
          })
        }
      }

      // 若未经过流式实时吐字，补发清洗后的完整文本
      if (!streamedTextOut) {
        if (textParts.length > 0) {
          const joined = textParts.join('\n')
          const { cleanText, thinking } = sanitizeModelText(joined)
          if (thinking) {
            thinkingParts.push(thinking)
          }
          if (cleanText) {
            yield { type: 'text', content: cleanText }
          }
        } else if (!hasToolUse) {
          if (thinkingParts.length > 0) {
            yield { type: 'text', content: thinkingParts.join('\n\n') }
          } else {
            yield { type: 'text', content: '💡 智能体推演完成。' }
          }
        }
      }

      // If no tool use, we're done
      if (!hasToolUse) {
        yield { type: 'done' }
        return
      }

      const toolSignature = toolCalls
        .map(call => `${call.name}:${JSON.stringify(call.input || {})}`)
        .join('|')
      if (toolSignature && toolSignature === lastToolSignature) {
        repeatedToolBatchCount += 1
      } else {
        lastToolSignature = toolSignature
        repeatedToolBatchCount = 1
      }

      // Some OpenAI-compatible models repeat the same tool batch after receiving
      // valid results. Stop the loop and ask for a final answer instead of
      // showing the user an iteration-limit message.
      if (repeatedToolBatchCount >= 2) {
        try {
          for await (const event of finishWithCollectedContext()) yield event
        } catch (finalErr: any) {
          yield { type: 'error', content: finalErr.message }
        }
        return
      }

      // Execute tools and emit events
      const toolResults: Anthropic.ToolResultBlockParam[] = []

      for (const call of toolCalls) {
        yield { type: 'status', content: `🔍 正在调用工具「${call.name}」探索知识库...` }
        yield { type: 'tool_call', tool: call.name, input: call.input }

        const decision = budget.invoke(call.name, allowed, options?.signal,
          () => executeTool(call.name, call.input, vaultPath, options?.mentorContext))
        if (options?.signal?.aborted) return
        const result = decision.ok ? decision.value : { output: decision.reason, success: false }
        yield { type: 'tool_result', tool: call.name, output: result.output, success: result.success }
        yield { type: 'status', content: `⚡ 工具「${call.name}」已执行完毕，正在整合思考...` }

        toolResults.push({
          type: 'tool_result',
          tool_use_id: call.id,
          content: result.output,
          is_error: !result.success,
        })
      }

      // Append assistant response and tool results to conversation
      conversationMessages.push({
        role: 'assistant',
        content: responseContent as any,
      })
      conversationMessages.push({
        role: 'user',
        content: toolResults,
      })

    } catch (err: any) {
      // If tool use is not supported by this model, fall back to text-based approach
      if (options?.signal?.aborted) return
      if (err.message?.includes('tool') || err.message?.includes('tools')) {
        // Retry without tools
        try {
          const fallbackResponse = await anthropic.messages.create({
            signal: options?.signal,
            model,
            max_tokens: 8192,
            system: systemPrompt + '\n\n注意：工具调用不可用，请直接基于你的知识回答用户的问题。如果用户需要操作文件，请给出具体的操作建议。',
            messages: messages as any,
          })

          const textPart = fallbackResponse.content
            .filter((b: any) => b.type === 'text')
            .map((b: any) => b.text)
            .join('\n')
          const thinkingPart = fallbackResponse.content
            .filter((b: any) => b.type === 'thinking')
            .map((b: any) => b.thinking || (b as any).text || '')
            .join('\n')

          const outContent = textPart || thinkingPart || '💡 智能体推演完成。'
          yield { type: 'text', content: outContent }
          yield { type: 'done' }
          return
        } catch (fallbackErr: any) {
          yield { type: 'error', content: fallbackErr.message }
          return
        }
      }

      yield { type: 'error', content: err.message }
      return
    }
  }

  try {
    for await (const event of finishWithCollectedContext()) yield event
  } catch (finalErr: any) {
    yield { type: 'error', content: finalErr.message }
  }
}

import { withAgent } from '../agent-core/http.js'
import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import { config, anthropic, getAiClientForModel, getUserNotes, resolveCustomization, resolveDefaultBuiltinAiConfig } from '../context.js'
import { hasSubstantiveNoteContent } from '../services/llm-wiki-engine.js'
import { detectAllLocalAgents, detectLocalAgents, runLocalAgent, type LocalAgentProvider } from '../local-agent-bridge.js'
import { OpenAICompatibleClient } from '../ai-client.js'
import { runAgentLoop } from '../agent.js'
import { scanLocalSkills } from '../local-skill-scanner.js'
import { loadAgentMemoryConfig } from '../memory-store.js'
import { getRequestVaultPath, getRequestAgentMemoryPath, isEffectiveAdmin, isCloudMultiTenant } from '../services/user-sandbox.js'
import {
  resolveUserMentorScope,
  inferMentorFromPromptOrContext,
  loadUserMentorProfile,
  listUserMentorProfiles,
  recordMentorEvolution,
  resetUserMentorProfile,
  autoLearnFromTurn,
  buildMentorEvolutionPromptBlock,
  type MentorObservationCategory,
  type MentorPacePreference,
} from '../services/mentor-evolution.js'
import { resolvePathInsideRoot } from '../utils/security.js'
import {
  addDeletedModel,
  removeDeletedModel,
  clearDeletedModels,
  getDeletedModels,
  addCustomModel,
  removeCustomModel,
} from '../local-model-scanner.js'

import { database } from '../db/database.js'
import {
  assembleFiveLayerMemory,
  recordCoachingEpisode,
  updateSessionMemoryAfterTurn,
} from '../agent-core/memory.js'
import {
  createReviewAnalystGuard,
  planCollaboration,
  runSecondarySpecialist,
} from '../agent-core/multi-agent.js'
import { recordStrategyIntervention } from '../agent-core/evolution.js'
import type { CollaborationPreference } from '../../shared/cognitive.js'
export const localAgentsRouter = Router()

function resolveAntigravityBridgeCredentials(): { bridgeToken: string; bridgeURL: string } {
  let bridgeToken =
    config.localAgents?.antigravityBridgeToken ||
    process.env.ANTIGRAVITY_BRIDGE_TOKEN ||
    ''
  if (!bridgeToken && process.platform === 'win32') {
    try {
      const localSecretPath = path.join('e:\\人设扮演网页游戏\\data\\bridge_tunnel.secret.json')
      if (fs.existsSync(localSecretPath)) {
        const parsed = JSON.parse(fs.readFileSync(localSecretPath, 'utf8').replace(/^\uFEFF/, ''))
        if (typeof parsed?.token === 'string') bridgeToken = parsed.token
      }
    } catch {}
  }
  const bridgeURL =
    config.localAgents?.antigravityBridgeURL ||
    process.env.ANTIGRAVITY_BRIDGE_URL ||
    'http://127.0.0.1:18765'
  return { bridgeToken, bridgeURL }
}

function isVisionCapableTarget(modelName?: string, baseURL?: string): boolean {
  const m = String(modelName || '').toLowerCase()
  const u = String(baseURL || '').toLowerCase()
  if (u.includes('127.0.0.1:18765') || u.includes('localhost:18765') || u.includes('googleapis.com')) {
    return true
  }
  if (m.includes('deepseek') || u.includes('deepseek.com')) {
    return false
  }
  if (/(gemini|gpt-4|gpt-5|gpt-6|o1|o3|o4|claude-3|claude-4|claude-5|claude-sonnet-4|claude-opus-4|qwen.*vl|glm-4v|vision|llava|minicpm-v)/i.test(m)) {
    return true
  }
  return false
}

async function prepareMessagesWithVisionSupport(params: {
  messages: Array<{ role: 'user' | 'assistant'; content: any }>
  hasImages: boolean
  images?: string[]
  model: string
  baseURL?: string
  signal?: AbortSignal
  sendStatus: (msg: string) => void
  allowBridgeOcr?: boolean
}): Promise<{ ok: true; messages: Array<{ role: 'user' | 'assistant'; content: any }> } | { ok: false; errorMessage: string }> {
  const { messages, hasImages, images, model, baseURL, signal, sendStatus, allowBridgeOcr = true } = params
  if (!hasImages || isVisionCapableTarget(model, baseURL)) {
    return { ok: true, messages }
  }

  // 非视觉纯文本模型（如 DeepSeek）：若桥接通道可用且允许辅助识图，先通过视觉通道高精度转写图像公式/题干
  if (allowBridgeOcr && Array.isArray(images) && images.length > 0) {
    const { bridgeToken, bridgeURL } = resolveAntigravityBridgeCredentials()
    if (bridgeToken) {
      try {
        sendStatus('🖼️ 当前纯文本模型不支持直接看图，正在通过多模态视觉通道识别图片内容…')
        const bridgeClient = new OpenAICompatibleClient(bridgeToken, bridgeURL)
        const ocrBlocks: any[] = []
        for (const img of images) {
          if (typeof img !== 'string') continue
          const match = img.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/)
          if (match) {
            ocrBlocks.push({
              type: 'image',
              source: { type: 'base64', media_type: match[1], data: match[2] },
            })
          }
        }
        if (ocrBlocks.length > 0) {
          ocrBlocks.push({
            type: 'text',
            text: '请仔细查看图片，用准确清晰的简体中文和标准 LaTeX 数学公式，完整转录图片中的所有题目文字、手写笔记、公式推导步骤与图表信息。只需客观忠实转录画面全部内容，供后续导师推导使用。',
          })
          const ocrRes = await bridgeClient.messages.create({
            model: 'gemini-4-hydrogen-medium',
            max_tokens: 2048,
            reasoning_effort: 'low',
            timeoutMs: 35_000,
            signal,
            messages: [{ role: 'user', content: ocrBlocks }],
          })
          const transcript = (ocrRes.content || [])
            .filter(b => b.type === 'text')
            .map(b => b.text)
            .join('\n')
            .trim()
          if (transcript) {
            const sanitized = messages.map((msg, idx) => {
              if (idx !== messages.length - 1 || !Array.isArray(msg.content)) return msg
              const textOnly = (msg.content as any[])
                .filter(b => b?.type === 'text')
                .map(b => String(b.text || ''))
                .join('\n')
              return {
                ...msg,
                content: `【📷 多模态视觉识别转录的图片内容（请严格依据以下识别到的画面内容作答）】：\n${transcript}\n\n${textOnly}`,
              }
            })
            return { ok: true, messages: sanitized }
          }
        }
      } catch (ocrErr: any) {
        console.warn('[Vision OCR fallback failed]:', ocrErr?.message)
      }
    }
  }

  return {
    ok: false,
    errorMessage:
      `⚠️ **当前选用的纯文本模型（\`${model}\`）不支持直接识别图片**\n\n` +
      `请切换至顶部 **✨ Antigravity（Gemini 4 Hydrogen）**，或由管理员配置支持视觉的多模态模型后重新发送图片。`,
  }
}

function buildUserCustomInstructionBlock(vaultPath: string): string {
  const customAi = resolveCustomization(config).ai
  const chunks: string[] = []
  const sysPrompt = customAi.globalSystemPrompt.trim()
  if (sysPrompt) {
    chunks.push(sysPrompt)
  }
  const rulesRel = customAi.rulesFilePath.trim()
  if (rulesRel && vaultPath && fs.existsSync(vaultPath)) {
    try {
      const ext = path.extname(rulesRel).toLowerCase()
      if (!ext || ext === '.md' || ext === '.txt') {
        const fullRulesPath = resolvePathInsideRoot(vaultPath, rulesRel)
        if (fs.existsSync(fullRulesPath) && fs.statSync(fullRulesPath).isFile()) {
          const rawRule = fs.readFileSync(fullRulesPath, 'utf-8').trim().slice(0, 8000)
          if (rawRule) {
            chunks.push(`# 来自本地规则文件 (${rulesRel})\n${rawRule}`)
          }
        }
      }
    } catch {
      // 非法或不可读路径静默忽略
    }
  }
  if (chunks.length === 0) return ''
  return `【用户自定义全局规则与提示词】：\n${chunks.join('\n\n')}`
}

const STOP_WORDS = new Set([
  '什么', '怎么', '如何', '为什么', '请问', '讲解', '分析', '一下', '这个', '那个',
  '帮我', '详细', '通俗', '举例', '意思', '区别', '联系', '过程', '原理', '请结合',
  '伴读', '笔记', '核心', '考点', '命题', '陷阱', '用户', '提问', '哪些', '对比',
  '总结', '梳理', '解析', '理解', '掌握', '复习', '考研', '真题', '例题', '大题',
  '小题', '如果', '因为', '所以', '可以', '需要', '应该', '问题', '题目', '答案',
  '选项', '思路', '方法', '条件', '结论', '证明', '计算', '求解', '已知', '那么',
  '或者', '以及', '不是', '没有', '就是', '这种', '那种', '我们', '你的', '这里',
  '那里', '一个', '两个', '以下', '如下', '相关', '概念', '定义', '性质', '特点',
  '结构', '系统', '操作', '数据', '时间', '空间',
  'the', 'and', 'for', 'with', 'in', 'on', 'at', 'to', 'of', 'is', 'are', 'be',
  'or', 'as', 'by', 'an', 'it', 'this', 'that', 'from', 'can', 'how', 'why',
  'what', 'not', 'but', 'use', 'get', 'set',
])

const TWO_LETTER_TECH_TERMS = new Set([
  'os', 'ip', 'pv', 'io', 'ai', 'ml', 'dl', 'db', 'ui', 'ux', 'dp', 'lr', 'll',
])

/**
 * 精准关键词匹配：纯 ASCII 词元采用词边界匹配，避免子串误报（如 ip 误命中 script）
 */
function matchKeywordInText(textLower: string, kw: string): boolean {
  if (/^[a-z0-9_+-]+$/.test(kw)) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(?:^|[^a-z0-9_])${escaped}(?:$|[^a-z0-9_])`).test(textLower)
  }
  return textLower.includes(kw)
}

/**
 * 根据页面上下文/智能体定位或题目标签推断所属学科，防止跨学科误匹配
 */
function inferSubjectDomain(hint: string): '408' | 'math' | 'english' | 'politics' | null {
  const s = (hint || '').toLowerCase()
  if (!s) return null
  const is408 = /408|计算机|数据结构|计组|操作系统|计网|研小核/.test(s)
  const isMath = /数学|高数|线代|线性代数|概率/.test(s)
  const isEnglish = /英语|外刊|阅读|翻译/.test(s)
  const isPolitics = /政治|马原|毛中特|史纲|思修|肖四|肖八/.test(s)

  const matchedCount = [is408, isMath, isEnglish, isPolitics].filter(Boolean).length
  if (matchedCount !== 1) return null
  if (is408) return '408'
  if (isMath) return 'math'
  if (isEnglish) return 'english'
  if (isPolitics) return 'politics'
  return null
}

/**
 * 从用户提问中提取高区分度的中英文核心检索词元，用于轻量级本地笔记 RAG 与错题关联匹配
 */
function extractQueryKeywords(rawPrompt: string): string[] {
  const clean = rawPrompt
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/【当前伴读知识库笔记[\s\S]*?】/g, ' ')
    .slice(-600)
    .toLowerCase()

  const tokens = new Set<string>()
  // 1. 提取英文技术术语与缩写 (长度 >= 3 或属于 2 字母专业白名单)
  const enMatches = clean.match(/[a-z][a-z0-9_+-]{1,18}/g) || []
  for (const w of enMatches) {
    if (STOP_WORDS.has(w)) continue
    if (w.length >= 3 || TWO_LETTER_TECH_TERMS.has(w)) {
      tokens.add(w)
    }
  }

  // 2. 提取连续中文学术短语 (2~8 字) 及 2~3 字有效切分词元
  const zhChunks = clean.match(/[\u4e00-\u9fa5]{2,12}/g) || []
  for (const chunk of zhChunks) {
    if (!STOP_WORDS.has(chunk) && chunk.length <= 8) {
      tokens.add(chunk)
    }
    if (chunk.length >= 4) {
      for (let i = 0; i <= chunk.length - 2; i += 2) {
        const sub2 = chunk.slice(i, i + 2)
        if (!STOP_WORDS.has(sub2)) tokens.add(sub2)
      }
      if (chunk.length >= 5) {
        for (let i = 0; i <= chunk.length - 3; i += 2) {
          const sub3 = chunk.slice(i, i + 3)
          if (!STOP_WORDS.has(sub3)) tokens.add(sub3)
        }
      }
    }
  }

  return Array.from(tokens).slice(0, 14)
}

/**
 * 构建千人千面的个人考情画像、近期真实错题预警与个人 Vault 笔记轻量 RAG 上下文
 */
function buildPersonalizedStudyContext(params: {
  userId?: string
  userVaultPath: string
  userMemoryPath?: string
  userPromptText: string
  isPsychology?: boolean
  enabled?: boolean
  subjectHint?: string
}): {
  promptBlock: string
  citedNotes: { title: string; path: string; excerpt: string; tags: string[] }[]
  matchedWeakPoints: string[]
  relatedErrorsCount: number
  targetExam?: string
  profileApplied: boolean
} {
  const { userId, userVaultPath, userMemoryPath, userPromptText, isPsychology, enabled = true, subjectHint = '' } = params
  if (!enabled || isPsychology || userPromptText.includes('【用户指令：请继续往下写】')) {
    return {
      promptBlock: '',
      citedNotes: [],
      matchedWeakPoints: [],
      relatedErrorsCount: 0,
      profileApplied: false,
    }
  }

  const keywords = extractQueryKeywords(userPromptText)
  const domain = inferSubjectDomain(subjectHint)
  const blocks: string[] = []
  let targetExam: string | undefined
  const matchedWeakPoints: string[] = []
  let profileApplied = false

  // 1. 读取考生个人档案与偏好 (agent.md，多租户模式下从用户隔离 memory 目录读取)
  try {
    const mem = loadAgentMemoryConfig(userMemoryPath || userVaultPath)?.config
    if (mem?.userProfile) {
      const up = mem.userProfile
      targetExam = up.targetExam
      profileApplied = true
      const profileLines: string[] = [
        '【🧠 考生专属个性化档案（请量身定制讲解深度、侧重点与举例方式）】：',
        `- 目标考向：${up.targetExam || '408 计算机综合 + 考研数学'}（阶段：${up.currentStage || '强化冲刺'}）`,
      ]
      if (up.userBackground) {
        profileLines.push(`- 考生背景：${up.userBackground}`)
      }
      if (Array.isArray(up.customPreferences) && up.customPreferences.length > 0) {
        profileLines.push(`- 学习偏好：${up.customPreferences.slice(0, 3).join('；')}`)
      }
      if (Array.isArray(up.weakPoints) && up.weakPoints.length > 0) {
        for (const wp of up.weakPoints) {
          const wpLower = wp.toLowerCase()
          if (keywords.some(kw => kw.length >= 2 && !STOP_WORDS.has(kw) && matchKeywordInText(wpLower, kw))) {
            matchedWeakPoints.push(wp)
          }
        }
        if (matchedWeakPoints.length > 0) {
          profileLines.push(
            `- ⚠️ 命中该考生登记的重点薄弱项：${matchedWeakPoints.join('；')}（请务必放慢节奏拆解透彻，重点点破其易混淆盲区！）`
          )
        } else {
          profileLines.push(`- 考生关注薄弱项参考：${up.weakPoints.slice(0, 4).join('；')}`)
        }
      }
      const enabledDirs = (mem.directives || []).filter(d => d.enabled).slice(0, 4)
      if (enabledDirs.length > 0) {
        profileLines.push(`- 专属教学指令：${enabledDirs.map(d => d.content).join(' ')}`)
      }
      blocks.push(profileLines.join('\n'))
    }
  } catch {}

  // 2. 匹配考生错题本中与本次提问相关的未攻克错题（靶向防重犯预警）
  let relatedErrorsCount = 0
  if (keywords.length > 0) {
    try {
      const activeErrors = database.getErrorQuestions({
        userId: userId || undefined,
        status: 'active',
      })
      const scoredErrors = activeErrors
        .map(err => {
          const errDomain = inferSubjectDomain(err.subject || '')
          if (domain && errDomain && errDomain !== domain) {
            return { err, score: 0, hitCount: 0 }
          }
          const qText = `${err.subject || ''} ${err.chapter || ''} ${err.question || ''}`.toLowerCase()
          let score = 0
          let hitCount = 0
          for (const kw of keywords) {
            if (kw.length >= 2 && matchKeywordInText(qText, kw)) {
              hitCount += 1
              score += kw.length >= 3 || /^[a-z0-9_+-]+$/.test(kw) ? 3 : 1.5
            }
          }
          return { err, score, hitCount }
        })
        .filter(item => item.score >= 4 && (item.hitCount >= 2 || item.score >= 4.5))
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)

      if (scoredErrors.length > 0) {
        relatedErrorsCount = scoredErrors.length
        const errLines = scoredErrors.map(({ err }, idx) => {
          const eType = err.errorType || (err as any).error_type || '概念/审题易错'
          const stem = String(err.question || '').replace(/\s+/g, ' ').slice(0, 110)
          return `  ${idx + 1}) [${err.subject || '考研真题'} · 历史错因：${eType}] ${stem}...`
        })
        blocks.push(
          `【🎯 考生过往同类真实错题记录（讲解时请自然穿插提醒，帮考生避开曾栽过的坑）】：\n${errLines.join('\n')}`
        )
      }
    } catch {}
  }

  // 3. 个人 Obsidian Vault 相关笔记自动轻量检索 (Auto-RAG)
  const citedNotes: { title: string; path: string; excerpt: string; tags: string[] }[] = []
  if (keywords.length > 0 && !userPromptText.includes('【当前伴读知识库笔记：')) {
    try {
      const notes = getUserNotes(userId, userVaultPath)
      const scoredNotes = notes
        .map(note => {
          const titleLower = (note.title || '').toLowerCase()
          const tagsLower = (note.tags || []).map(t => t.toLowerCase())
          const contentSample = (note.content || '').slice(0, 3000).toLowerCase()
          let score = 0
          let titleOrTagHit = false
          let bodyHitCount = 0
          for (const kw of keywords) {
            if (kw.length < 2) continue
            if (matchKeywordInText(titleLower, kw)) {
              score += 6
              titleOrTagHit = true
            }
            if (tagsLower.some(t => matchKeywordInText(t, kw))) {
              score += 4
              titleOrTagHit = true
            }
            if (matchKeywordInText(contentSample, kw)) {
              score += 1.5
              bodyHitCount += 1
            }
          }
          return { note, score, titleOrTagHit, bodyHitCount }
        })
        .filter(
          x =>
            hasSubstantiveNoteContent(x.note) &&
            x.score >= 6 &&
            (x.titleOrTagHit || x.bodyHitCount >= 2),
        )
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)

      if (scoredNotes.length > 0) {
        const ragSnippets: string[] = []
        for (const { note } of scoredNotes) {
          const cleanBody = note.content
            .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
            .trim()
          const excerpt = cleanBody.slice(0, 620)
          citedNotes.push({
            title: note.title,
            path: note.path,
            excerpt: cleanBody.slice(0, 140),
            tags: (note.tags || []).slice(0, 4),
          })
          ragSnippets.push(`- 笔记《[[${note.title}]]》(路径: ${note.path})：\n${excerpt}`)
        }
        blocks.push(
          `【📚 自动检索到的考生个人知识库相关笔记（可自然引用 [[笔记名]] 并与考生既有笔记体系呼应）】：\n${ragSnippets.join('\n\n')}`
        )
      }
    } catch {}
  }

  return {
    promptBlock: blocks.join('\n\n'),
    citedNotes,
    matchedWeakPoints,
    relatedErrorsCount,
    targetExam,
    profileApplied,
  }
}

function sanitizeAgentsForClient(rawAgents: any[], isAdmin: boolean) {
  if (isAdmin) return rawAgents
  return rawAgents.map(({ resolvedPath, hostName, ...rest }) => rest)
}

localAgentsRouter.get('/local-agents/status', async (req, res) => {
  try {
    const isAdmin = isEffectiveAdmin(req)
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true'
    const rawAgents = await detectAllLocalAgents(config.localAgents, { forceRefresh })
    const agents = sanitizeAgentsForClient(rawAgents, isAdmin)
    res.json({
      agents,
      defaultCwd: isAdmin ? (config.localAgents?.defaultCwd || config.vaultPath) : '专属研学工作区',
      defaultBuiltinAi: resolveDefaultBuiltinAiConfig(config),
      scannedAt: new Date().toISOString(),
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/sync-models', async (req, res) => {
  try {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅系统管理员可执行宿主机模型探测' })
      return
    }
    const rawAgents = await detectAllLocalAgents(config.localAgents, { forceRefresh: true })
    const agents = sanitizeAgentsForClient(rawAgents, true)
    res.json({
      success: true,
      agents,
      deletedModels: getDeletedModels(),
      scannedAt: new Date().toISOString(),
      summary: {
        availableCount: agents.filter(a => a.available).length,
        totalModels: agents.reduce((sum, a) => sum + (Array.isArray(a.models) ? a.models.length : 0), 0),
        hostBridgeOnline: agents.some(a => a.source === 'bridge-tunnel'),
      },
      defaultCwd: config.localAgents?.defaultCwd || config.vaultPath,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/add-model', async (req, res) => {
  try {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅系统管理员可添加模型' })
      return
    }
    const { provider, model } = req.body || {}
    const validProviders = new Set(['claude-code', 'codex', 'antigravity', 'ollama', 'lm-studio'])
    if (!provider || typeof provider !== 'string' || !validProviders.has(provider)) {
      res.status(400).json({ error: '无效的引擎类型 provider' })
      return
    }
    const trimmedModel = typeof model === 'string' ? model.trim() : ''
    if (!trimmedModel || trimmedModel.length > 120 || /\s/.test(trimmedModel)) {
      res.status(400).json({ error: '模型名称不能为空且不能包含空格或超过 120 字符' })
      return
    }
    removeDeletedModel(trimmedModel)
    addCustomModel(provider as LocalAgentProvider, trimmedModel)
    const agents = await detectAllLocalAgents(config.localAgents, { forceRefresh: true })
    res.json({
      success: true,
      agents: sanitizeAgentsForClient(agents, true),
      deletedModels: getDeletedModels(),
      message: `已添加自定义模型 ${trimmedModel}`,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/delete-model', async (req, res) => {
  try {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅系统管理员可管理模型列表' })
      return
    }
    const { model, provider } = req.body || {}
    if (!model || typeof model !== 'string') {
      res.status(400).json({ error: 'Missing model name' })
      return
    }
    if (provider && typeof provider === 'string') {
      removeCustomModel(provider as LocalAgentProvider, model)
    }
    const deletedModels = addDeletedModel(model)
    const agents = await detectAllLocalAgents(config.localAgents, { forceRefresh: true })
    res.json({
      success: true,
      agents: sanitizeAgentsForClient(agents, true),
      deletedModels,
      message: `已成功删除模型 ${model}`,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/restore-models', async (req, res) => {
  try {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅系统管理员可恢复模型列表' })
      return
    }
    clearDeletedModels()
    const agents = await detectAllLocalAgents(config.localAgents, { forceRefresh: true })
    res.json({
      success: true,
      agents: sanitizeAgentsForClient(agents, true),
      deletedModels: [],
      message: '已恢复所有已删除模型',
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/undelete-model', async (req, res) => {
  try {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅系统管理员可恢复模型' })
      return
    }
    const { model } = req.body || {}
    if (!model || typeof model !== 'string') {
      res.status(400).json({ error: 'Missing model name' })
      return
    }
    const deletedModels = removeDeletedModel(model)
    const agents = await detectAllLocalAgents(config.localAgents, { forceRefresh: true })
    res.json({
      success: true,
      agents: sanitizeAgentsForClient(agents, true),
      deletedModels,
      message: `已恢复模型 ${model}`,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.get('/local-agents/deleted-models', async (_req, res) => {
  try {
    const deletedModels = getDeletedModels()
    res.json({ success: true, deletedModels })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.get('/local-agents/skills', async (req, res) => {
  try {
    const isAdmin = req.user?.role === 'admin'
    const includeHostSkills = isAdmin && req.query?.includeHost === '1'
    const skills = scanLocalSkills({ includeHostSkills })
    const categories = ['全部', ...Array.from(new Set(skills.map(s => s.category)))]
    const sources = ['全部', ...Array.from(new Set(skills.map(s => s.source)))]
    res.json({
      success: true,
      skills,
      totalCount: skills.length,
      categories,
      sources,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/sync-skills', async (req, res) => {
  try {
    if (req.user?.role !== 'admin') {
      res.status(403).json({ error: '仅管理员可执行系统技能扫描同步' })
      return
    }
    const skills = scanLocalSkills({ includeHostSkills: true })
    const categories = ['全部', ...Array.from(new Set(skills.map(s => s.category)))]
    const sources = ['全部', ...Array.from(new Set(skills.map(s => s.source)))]
    res.json({
      success: true,
      skills,
      totalCount: skills.length,
      categories,
      sources,
      scannedCount: skills.length,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.post('/local-agents/chat', withAgent('tutor', async (req, res, run) => {
  run.stage('retrieving')
  // 修复：deductInfo / hasProducedContent 此前未声明或声明在 try 块内部，
  // 一旦进入异常 / finally 分支就会抛出 ReferenceError，导致 SSE 流无法正常结束、前端一直转圈。
  // 现行计费为「生成 ≥20 字后才扣费」，因此预扣信息默认为空，仅在产出内容后标记 hasProducedContent。
  let deductInfo: { deducted: number } | null = null
  let hasProducedContent = false
  try {
    if (isCloudMultiTenant() && !req.user?.id) {
      res.status(401).json({ error: '请先登录账号后再使用 AI 伴学对话' })
      return
    }
    const body = req.body as {
      provider?: LocalAgentProvider | 'default'
      prompt?: string
      message?: string
      agentId?: string
      agentName?: string
      useAdminDefault?: boolean
      cwd?: string
      sessionId?: string
      model?: string
      projectName?: string
      projectDescription?: string
      pageContext?: string
      skillPrompt?: string
      agentPrompt?: string
      history?: Array<{ role: 'user' | 'assistant'; content: string }>
      images?: string[]
      mode?: string
      isFollowUp?: boolean
      deepThink?: boolean
      thinkingEffort?: 'low' | 'medium' | 'high'
      enableTargetedContext?: boolean
      collaborationMode?: CollaborationPreference
    }
    const rawPromptText =
      typeof body.prompt === 'string' && body.prompt.trim()
        ? body.prompt.trim()
        : typeof body.message === 'string'
          ? body.message.trim()
          : ''
    const hasText = Boolean(rawPromptText)
    const hasImages = Boolean(Array.isArray(body.images) && body.images.length > 0)
    if (!hasText && !hasImages) {
      res.status(400).json({ error: 'Missing prompt or image' })
      return
    }
    const userPromptText = rawPromptText || (hasImages ? '请深度解析此图片中的内容并解答' : '')

    // 若调用方未显式指定 provider（或指定 default），自动使用默认精读引擎（默认 Antigravity Gemini 4 Hydrogen 中思考）
    const defaultBuiltin = resolveDefaultBuiltinAiConfig(config)
    const rawProvider = typeof body.provider === 'string' ? body.provider.trim() : ''
    const useBuiltinDefault = !rawProvider || rawProvider === 'default' || body.useAdminDefault === true
    const resolvedProvider = (useBuiltinDefault ? defaultBuiltin.provider : rawProvider) as LocalAgentProvider
    if (
      resolvedProvider !== 'antigravity' &&
      resolvedProvider !== 'claude-code' &&
      resolvedProvider !== 'codex' &&
      resolvedProvider !== 'web' &&
      resolvedProvider !== 'ollama' &&
      resolvedProvider !== 'lm-studio'
    ) {
      res.status(400).json({ error: 'Unsupported local agent provider' })
      return
    }

    body.provider = resolvedProvider
    if (!body.model || !String(body.model).trim()) {
      if (useBuiltinDefault || resolvedProvider === defaultBuiltin.provider) {
        if (defaultBuiltin.model) body.model = defaultBuiltin.model
      }
    }
    if (!body.thinkingEffort && body.deepThink !== true) {
      if (useBuiltinDefault || resolvedProvider === defaultBuiltin.provider) {
        body.thinkingEffort = defaultBuiltin.thinkingEffort
      }
    }

    const userVaultPath = getRequestVaultPath(req)
    const userMemoryPath = getRequestAgentMemoryPath(req)
    const isAdmin = isEffectiveAdmin(req)
    const requestedCwd = isAdmin ? (body.cwd || config.localAgents?.defaultCwd || userVaultPath) : userVaultPath
    const cwd = fs.existsSync(requestedCwd) && fs.statSync(requestedCwd).isDirectory()
      ? path.resolve(requestedCwd)
      : path.resolve(userVaultPath)

    const isPsychologyAgent = Boolean(
      body.agentPrompt?.includes('心灵疗愈') || body.agentPrompt?.includes('心理聊天师')
    )
    const personalizedCtx = buildPersonalizedStudyContext({
      userId: req.user?.id,
      userVaultPath,
      userMemoryPath,
      userPromptText,
      isPsychology: isPsychologyAgent,
      enabled: body.enableTargetedContext !== false,
      subjectHint: `${body.pageContext || ''} ${body.agentPrompt || ''}`,
    })

    const mentorScope = resolveUserMentorScope(req, userVaultPath)
    const resolvedMentor = inferMentorFromPromptOrContext(body.agentId, body.agentName, body.agentPrompt)
    const mentorProfile = mentorScope
      ? loadUserMentorProfile(mentorScope.scopeDir, mentorScope.userId, resolvedMentor.agentId, resolvedMentor.agentName)
      : null
    const mentorPromptBlock = mentorProfile ? buildMentorEvolutionPromptBlock(mentorProfile) : ''
    const mentorLoopContext = mentorScope
      ? {
          scopeDir: mentorScope.scopeDir,
          userId: mentorScope.userId,
          agentId: resolvedMentor.agentId,
          agentName: resolvedMentor.agentName,
        }
      : undefined

    const activeUserId = req.user?.id || 'local-master'
    const enableCognitive = !isPsychologyAgent && body.enableTargetedContext !== false && body.collaborationMode !== 'off'
    const fiveLayer = enableCognitive
      ? assembleFiveLayerMemory({
          userId: activeUserId,
          prompt: userPromptText,
          sessionId: body.sessionId,
          history: body.history,
          pageContext: body.pageContext,
          agentId: resolvedMentor.agentId,
          vaultPath: userVaultPath,
          memoryPath: userMemoryPath,
          mentorScopeDir: mentorScope?.scopeDir,
          notes: undefined,
          includeNotes: false,
        })
      : null
    const plannedCollab = fiveLayer
      ? planCollaboration({
          userId: activeUserId,
          prompt: userPromptText,
          snapshot: fiveLayer.snapshot,
          requestedAgentId: resolvedMentor.agentId,
          collaborationMode: body.collaborationMode || 'auto',
          isPsychology: isPsychologyAgent,
        })
      : null
    const reviewGuard = plannedCollab?.includeAudit && fiveLayer
      ? createReviewAnalystGuard({ plan: plannedCollab.plan, snapshot: fiveLayer.snapshot })
      : null

    // 格式化多轮历史摘要（用于本地 CLI 引擎或跨模型无缝继承）
    let historySummary = ''
    if (Array.isArray(body.history) && body.history.length > 0) {
      const recentTurns = body.history.slice(-8)
      historySummary = recentTurns
        .map(h => `${h.role === 'user' ? '用户' : '研学导师'}：${typeof h.content === 'string' ? h.content.slice(0, 800) : ''}`)
        .join('\n\n')
    }

    const context = [
      `项目：${body.projectName || 'Knowledge Viz'}`,
      `项目说明：${body.projectDescription || '当前 Obsidian 知识库项目'}`,
      `工作目录：${cwd}`,
      body.agentPrompt ? `【当前研学智能体定位与人设要求】：\n${body.agentPrompt}` : '',
      buildUserCustomInstructionBlock(userVaultPath),
      hasImages
        ? '【🖼️ 本轮包含用户上传的图片附件（最高优先级）】：\n' +
          '用户随本次消息上传了图片，提问直接针对图片画面中的题目、手写公式、笔记或截图内容！\n' +
          '请务必首先仔细辨识并提取图片里的关键公式、符号与题设细节，再围绕图片展开推导解析；严禁忽略图片或顺着前几轮无关对话内容套答！'
        : '',
      personalizedCtx.promptBlock,
      fiveLayer?.promptBlock || '',
      plannedCollab?.promptBlock || '',
      mentorPromptBlock,
      body.mode === 'socratic'
        ? '【🧭 苏格拉底启发式导学模式（强制执行）】：\n' +
          '1. 严禁直接把最终完整答案和全盘推导一次性端给学生，避免学生产生“看懂了但自己不会做”的假性掌握！\n' +
          '2. 破题点拨：先用 1~2 句话一针见血点明本题考察的核心考点与题眼信号（为什么看到这个条件要往这个方向想）；\n' +
          '3. 搭建第一级台阶：给出破局的第 1 步关键定理/辅助构造或核心状态方程，并在最关键的推导转折处刻意留白；\n' +
          '4. 互动发问引导：在结尾向考生提出一个具体、低门槛、可立即动笔回答的“下一步小问题”（例如：“提示到这里，你能试着写出它的特征方程 / 下一步指针修改语句吗？”），等考生回答后再推进下一步！'
        : '',
      (body.mode === 'followup' || body.isFollowUp || body.agentPrompt?.includes('追问模式'))
        ? '【🎯 针对性追问模式核心铁律（强制执行）】：\n' +
          '1. 靶向解惑：用户当前处于追问模式，提出的问题是针对前文推导或特定考点的具体疑问、认知卡壳点或困惑细节！\n' +
          '2. 拒绝笼统：严禁从头背诵或大段复述课本宏观概念，严禁给出泛泛而谈、大而化之的敷衍套话，必须直击用户的疑问核心靶心！\n' +
          '3. 偏差剖析：一针见血指出用户为什么会卡壳、混淆了什么概念或遗漏了什么边界前提，对比正误认知差异；\n' +
          '4. 微观拆解：针对该疑问所涉步骤进行显微镜式的深入推演，步步有据，严谨闭环；\n' +
          '5. 针对性自测：解答完该疑问后，给出一个极小粒度的针对性微自测问题，检验用户是否真正弄懂。'
        : '',
      isPsychologyAgent
        ? '【心理聊天师对话与语言铁律】：\n' +
          '★ 全程纯中文温和共情对话：请以温柔、接纳、有安全感的纯简体中文倾听并陪伴用户，严禁英文夹生与冷漠说教；\n' +
          '★ 自然交谈排版：使用标准中文全角标点，段落自然紧凑，先接住情绪、再轻量认知重构、最后给出 1~2 个微步建议，无需套用生硬的做题表格或应试口诀。'
        : '【母语习惯与语言交付绝对铁律（最高优先级）】：\n' +
          '★ 全程纯中文作答：必须全程使用规范、严谨、通顺、地道的简体中文进行深度解析推导，严格符合中文母语考生的思维与阅读习惯！除专业技术原语、C/C++代码段与专有英文缩写（如 TCP/IP, TLB, Cache, O(n)）保留外，所有问题剖析、原理解释、步骤推演、设坑分析与总结一律采用纯中文表达，严禁出现整句英文或中英夹生翻译腔！\n' +
          '【排版交付强制准则】：\n' +
          '1. 结论先行：首句直击答案（启发式导学模式除外），严禁“同学你好/我是XX导师/根据历年命题规律”等客套废话；\n' +
          '2. 严控垂直篇幅：正文紧凑精炼，杜绝过度拉长页面；段落之间最多 1 个空行，严禁连续多空行；严禁一句话一换行的诗歌体，同一要点需在同一段内自然连续书写；列表项之间严禁空行；\n' +
          '3. 中文标点规范：必须使用标准全角中文标点（，。、！？：；“”），严禁中英文标点混杂；标点紧随文字，严禁在标点后强行断行；序号与内容必须同行；\n' +
          '4. 结构清晰：使用 ### 小标题、加粗清单（- **要点**：...）、对比表格与 > ⚠️ 避坑引用块，末尾附 1~2 句速记口诀。',
      body.pageContext ? `当前页面：${body.pageContext}` : '',
      body.skillPrompt ? `已启用 Skill：\n${body.skillPrompt}` : '',
      historySummary ? `【此前会话历史脉络（请基于此上下文连续作答）】：\n${historySummary}` : '',
      '',
      `用户最新请求：${userPromptText}`,
    ].filter(Boolean).join('\n')

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no')
    res.flushHeaders()
    res.write(': connected\n\n')

    const heartbeatTimer = setInterval(() => {
      if (!res.writableEnded && !res.destroyed) {
        try {
          res.write(': ping\n\n')
        } catch {
          // ignore write error on closed stream
        }
      }
    }, 15000)
    const cleanupHeartbeat = () => clearInterval(heartbeatTimer)
    res.on('close', cleanupHeartbeat)
    res.on('finish', cleanupHeartbeat)

  let hasProducedContent = false
  let hasStreamError = false
  let hasSettledDeduction = false

  const formatBillingModelLabel = (prov?: string, mdl?: string) => {
    const cleanModel = (mdl || '').trim()
    const cleanProv = (prov || '').trim()
    if (
      cleanProv === 'antigravity' ||
      cleanModel === 'gemini-4-hydrogen' ||
      cleanModel.startsWith('gemini-4-hydrogen-') ||
      cleanModel === 'gemini-3.8-flash' ||
      cleanModel === 'gemini-3.8-pro'
    ) {
      const mLabel =
        cleanModel === 'gemini-3.8-flash'
          ? 'Gemini 3.8 Flash'
          : cleanModel === 'gemini-3.8-pro'
            ? 'Gemini 3.8 Pro'
            : 'Gemini 4 Hydrogen'
      return `antigravity · ${mLabel}`
    }
    const provMap: Record<string, string> = {
      codex: 'Codex',
      'claude-code': 'Claude Code',
      web: '云端接口',
    }
    const pLabel = provMap[cleanProv] || cleanProv || 'Antigravity'
    return cleanModel ? `${pLabel} · ${cleanModel}` : pLabel
  }

  const emitRawEvent = (event: any) => {
    run.observe(event.type)
    if (!res.writableEnded && !res.destroyed) {
      try {
        res.write(`data: ${JSON.stringify(event)}\n\n`)
      } catch {
        // ignore write error on closed stream
      }
    }
  }

  const settlePointsOnDone = () => {
    // 开源单机纯净版：零积分扣除，完全免费畅享
  }

  const safeRefundPointsIfNeeded = (_reason: string) => {
    // 开源单机纯净版：无积分变动
  }

  const handleRunFailure = (errorMsg: string) => {
    hasStreamError = true
    safeRefundPointsIfNeeded(errorMsg)
    if (!hasSettledDeduction && req.user) {
      const userPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
      emitRawEvent({
        type: 'points_updated',
        points: userPts,
        deducted: 0,
      })
      emitRawEvent({
        type: 'text',
        content: `\n\n> 💡 **系统温馨提示**：本次大模型推演出现网络波动或响应异常，**系统未扣除您的伴学积分**（0.1 积分已安全保留）。您可以直接点击重试或切换备用模型。`,
      })
    }
    emitRawEvent({ type: 'error', content: errorMsg })
  }

  let assistantResponseBuffer = ''
  let hasFinalizedMentorLearning = false
  let hasFinalizedCognitiveTurn = false
  let sawDoneEvent = false
  let doneEmitted = false
  let activeCollabClient: any = null
  let activeCollabModel = ''
  let secondaryContributionEmitted = false

  const emitSecondaryContributionIfNeeded = async (client: any, model: string) => {
    activeCollabClient = client
    activeCollabModel = model
    if (!plannedCollab?.secondaryRole || !fiveLayer || secondaryContributionEmitted || run.signal.aborted) return
    secondaryContributionEmitted = true
    try {
      const contrib = await runSecondarySpecialist({
        client,
        model,
        signal: run.signal,
        role: plannedCollab.secondaryRole,
        prompt: userPromptText,
        snapshot: fiveLayer.snapshot,
      })
      if (!run.signal.aborted) {
        emitRawEvent({ type: 'agent_contribution', contribution: contrib })
        conversationMessages.push({
          role: 'user',
          content: `【协同导师「${contrib.name}」补充视角（仅作参考）】：${contrib.content}`,
        })
      }
    } catch {
      // 副导师异常静默跳过
    }
  }

  const finalizeCognitiveTurn = async () => {
    if (hasFinalizedCognitiveTurn || !hasProducedContent || hasStreamError || run.signal.aborted) return
    hasFinalizedCognitiveTurn = true
    try {
      if (fiveLayer && plannedCollab) {
        if (reviewGuard) {
          const audit = await reviewGuard({
            client: activeCollabClient,
            model: activeCollabModel,
            signal: run.signal,
            draftAnswer: assistantResponseBuffer,
          })
          if (audit && !run.signal.aborted) {
            emitRawEvent({ type: 'agent_contribution', contribution: audit })
          }
        }
        updateSessionMemoryAfterTurn({
          userId: activeUserId,
          sessionId: body.sessionId,
          userPrompt: userPromptText,
          assistantResponse: assistantResponseBuffer,
          strategy: plannedCollab.plan.strategy,
        })
        recordCoachingEpisode({
          userId: activeUserId,
          domain: fiveLayer.snapshot.working.primaryDomain,
          subject: resolvedMentor.agentName,
          topic: fiveLayer.snapshot.working.keywords[0] || fiveLayer.snapshot.working.intent,
          summary: `使用「${plannedCollab.plan.strategyLabel}」辅导：${userPromptText.slice(0, 80)}`,
          strategy: plannedCollab.plan.strategy,
          outcome: 'neutral',
        })
        recordStrategyIntervention({
          userId: activeUserId,
          domain: fiveLayer.snapshot.working.primaryDomain,
          subject: resolvedMentor.agentName,
          topic: fiveLayer.snapshot.working.keywords[0] || userPromptText.slice(0, 30),
          strategy: plannedCollab.plan.strategy,
          source: 'chat',
        })
      }
    } catch (cogErr: any) {
      console.warn('[Cognitive Turn Hook Warning]:', cogErr?.message)
    }
  }

  const finalizeMentorLearning = () => {
    if (hasFinalizedMentorLearning) return
    if (!hasProducedContent || hasStreamError || run.signal.aborted) return
    if (!mentorScope) return
    hasFinalizedMentorLearning = true
    try {
      autoLearnFromTurn(
        mentorScope.scopeDir,
        mentorScope.userId,
        resolvedMentor.agentId,
        resolvedMentor.agentName,
        userPromptText,
        assistantResponseBuffer,
      )
    } catch (learnErr: any) {
      console.warn('[Mentor AutoLearn Warning]:', learnErr?.message)
    }
  }

  const sendEvent = (event: any) => {
    if (run.signal.aborted) return
    if (event?.type === 'text' && typeof event.content === 'string' && event.content.trim().length > 0) {
      hasProducedContent = true
      if (assistantResponseBuffer.length < 4000) {
        assistantResponseBuffer += event.content
      }
    } else if (event?.type === 'error') {
      hasStreamError = true
    } else if (event?.type === 'done') {
      sawDoneEvent = true
      settlePointsOnDone()
      finalizeMentorLearning()
      if (hasFinalizedCognitiveTurn && !doneEmitted) {
        doneEmitted = true
        emitRawEvent(event)
      }
      return
    }
    emitRawEvent(event)
  }

  const finishStreamWithCognitive = async () => {
    await finalizeCognitiveTurn()
    if (!doneEmitted && !hasStreamError && !run.signal.aborted && (hasProducedContent || sawDoneEvent)) {
      doneEmitted = true
      emitRawEvent({ type: 'done' })
    }
  }

  // 初始向前端下发当前积分状态与个性化考情增强徽章（不扣费）
  if (req.user) {
    const curPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
    emitRawEvent({
      type: 'points_updated',
      points: curPts,
      deducted: 0,
    })
  }
  if (
    personalizedCtx.citedNotes.length > 0 ||
    personalizedCtx.matchedWeakPoints.length > 0 ||
    personalizedCtx.relatedErrorsCount > 0 ||
    personalizedCtx.profileApplied
  ) {
    emitRawEvent({
      type: 'context_enriched',
      citedNotes: personalizedCtx.citedNotes,
      matchedWeakPoints: personalizedCtx.matchedWeakPoints,
      relatedErrorsCount: personalizedCtx.relatedErrorsCount,
      targetExam: personalizedCtx.targetExam,
      profileApplied: personalizedCtx.profileApplied,
    })
  }
  if (plannedCollab) {
    emitRawEvent({
      type: 'collaboration_plan',
      plan: plannedCollab.plan,
    })
  }

  run.stage('reasoning')
  const loopOptions = { signal: run.signal, toolBudget: run.tools, mentorContext: mentorLoopContext }

  // 构造标准多轮对话消息列表（用于云端模型与本地推理服务）
  const conversationMessages: Array<{ role: 'user' | 'assistant'; content: any }> = []
  if (Array.isArray(body.history) && body.history.length > 0) {
    for (const h of body.history.slice(-12)) {
      if (h.content && (h.role === 'user' || h.role === 'assistant')) {
        conversationMessages.push({
          role: h.role,
          content: h.content,
        })
      }
    }
  }

  // 构造包含多模态图片块的内容
  let latestUserContent: any = context
  if (hasImages && Array.isArray(body.images)) {
    const blocks: any[] = []
    for (const img of body.images) {
      if (typeof img === 'string') {
        const match = img.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/)
        if (match) {
          blocks.push({
            type: 'image',
            source: {
              type: 'base64',
              media_type: match[1],
              data: match[2],
            },
          })
        } else if (img.startsWith('http://') || img.startsWith('https://')) {
          blocks.push({
            type: 'image',
            source: {
              type: 'url',
              url: img,
            },
          })
        }
      }
    }
    if (blocks.length > 0) {
      blocks.push({ type: 'text', text: context })
      latestUserContent = blocks
    }
  }

  // 当前最新消息加入末尾
  conversationMessages.push({
    role: 'user',
    content: latestUserContent,
  })

  if (body.provider === 'ollama' || body.provider === 'lm-studio') {
    const defaultURL = body.provider === 'ollama' ? 'http://127.0.0.1:11434' : 'http://127.0.0.1:1234'
    const configuredURL = body.provider === 'ollama' ? config.localAgents?.ollamaBaseURL : config.localAgents?.lmStudioBaseURL
    const baseURL = (configuredURL || defaultURL).replace(/\/+$/, '') + '/v1'
    const apiKey = body.provider
    const client = new OpenAICompatibleClient(apiKey, baseURL)
    const model = body.model || (body.provider === 'ollama' ? 'deepseek-r1:latest' : 'local-model')

    const localAgentPrompt = [
      '【语言与回答习惯铁律】：必须全程使用规范、严谨、通顺的简体中文展开深度解答与解析推导，严格符合中文母语考生的思维与阅读习惯，除专业代码/英文缩写外严禁输出整句英文。',
      mentorPromptBlock,
      body.agentPrompt || '',
    ].filter(Boolean).join('\n')

    try {
      await emitSecondaryContributionIfNeeded(client, model)
      for await (const event of runAgentLoop(
        client,
        model,
        conversationMessages,
        userVaultPath,
        localAgentPrompt,
        loopOptions
      )) {
        sendEvent(event)
        if (event.type === 'error') break
      }
    } catch (error: any) {
      handleRunFailure(`本地 AI 执行失败: ${error?.message || '未知错误'}`)
    } finally {
      finalizeMentorLearning()
      await finishStreamWithCognitive()
      res.end()
    }
    return
  }

  if (body.provider === 'antigravity') {
    const resolvedEffort: 'medium' | 'high' =
      body.deepThink === true || body.thinkingEffort === 'high' ? 'high' : 'medium'
    const requestedModel = (body.model || '').trim()
    const wantsHydrogenBridge =
      !requestedModel ||
      requestedModel === 'gemini-4-hydrogen' ||
      requestedModel.startsWith('gemini-4-hydrogen-')

    const { bridgeToken, bridgeURL } = resolveAntigravityBridgeCredentials()

    let client: any
    let model: string
    let usingBridge = false

    if (wantsHydrogenBridge && bridgeToken) {
      usingBridge = true
      model = resolvedEffort === 'high' ? 'gemini-4-hydrogen-high' : 'gemini-4-hydrogen-medium'
      client = new OpenAICompatibleClient(bridgeToken, bridgeURL)
      sendEvent({
        type: 'status',
        content: `Antigravity · Gemini 4 Hydrogen 正在推演（思考强度：${resolvedEffort === 'high' ? '高 · 深度思考' : '中 · 默认'}）…`,
      })
    } else {
      // 优先寻找 Gemini 或 Google 端点，若无则使用当前默认激活端点
      const endpoints = config.ai?.endpoints || []
      const geminiEp = endpoints.find(e => e.id?.toLowerCase().includes('gemini') || e.baseURL?.toLowerCase().includes('google') || e.baseURL?.toLowerCase().includes('gemini'))
      let aiTarget = geminiEp ? getAiClientForModel(body.model, geminiEp.id) : getAiClientForModel(body.model)

      if (!aiTarget) {
        aiTarget = getAiClientForModel() // 尝试使用默认端点
      }

      if (!aiTarget) {
        sendEvent({
          type: 'text',
          content: `✨ **Antigravity 2.0 智能体就绪**\n\n已检测到本机安装了 Google Antigravity 2.0，但当前知识库系统尚未检测到可用的 API 密钥配置。\n\n请在软件右上角 **「管理模型」** 或 **「系统设置」** 中配置您的模型 API Key（支持 Google Gemini 或 OpenAI-compatible 端点），即可直接在此窗口体验 Antigravity 智能体与知识库双向联动！`,
        })
        doneEmitted = true
        emitRawEvent({ type: 'done' })
        res.end()
        return
      }

      client = aiTarget.client
      model = aiTarget.model
      // 如果当前端点不包含虚拟模型别名或无 Gemini 原生端点，自动回退为该云端端点实际支持的默认模型
      const isHydrogenAlias = model === 'gemini-4-hydrogen' || model.startsWith('gemini-4-hydrogen-')
      const hasExplicitModels = Boolean(aiTarget.endpoint && Array.isArray(aiTarget.endpoint.models) && aiTarget.endpoint.models.length > 0)
      if (hasExplicitModels && !aiTarget.endpoint!.models.includes(model)) {
        model = aiTarget.endpoint!.defaultModel || aiTarget.endpoint!.models[0] || model
      } else if (isHydrogenAlias && !geminiEp) {
        const defaultTarget = getAiClientForModel()
        if (defaultTarget) {
          client = defaultTarget.client
          model = defaultTarget.endpoint?.defaultModel || defaultTarget.endpoint?.models?.[0] || defaultTarget.model
        }
      }
    }

    const antigravityPrompt = [
      '【智能体核心身份】：你是 Google Antigravity 2.0 研学双核智能体，现已深度结合至 CoreForge 研核知识库系统中。',
      `【知识库工作区】：当前绑定的本地 Obsidian Vault 路径为：${config.vaultPath}。`,
      '【核心交互准则】：',
      '1. 全程母语习惯：直接使用规范严谨、通顺地道的纯中文作答，思维清晰、逻辑严密，严格符合中文母语考生的思维与阅读习惯，除专业代码/英文缩写外严禁整句英文；',
      '2. 工具调用规范：对于通识问答、考研理论概念讲解、普通打招呼交流，请直接运用你的专业知识深入作答，【严禁】在无明确需求时无故调用文件工具；仅在用户明确提出“查找笔记”、“读取某笔记”、“创建笔记”或“整理知识库”时，才调用对应的知识库工具。',
      buildUserCustomInstructionBlock(userVaultPath),
      mentorPromptBlock,
      body.agentPrompt || '',
    ].filter(Boolean).join('\n')

    let loopErrMsg: string | null = null
    try {
      await emitSecondaryContributionIfNeeded(client, model)
      for await (const event of runAgentLoop(
        client,
        model,
        conversationMessages,
        userVaultPath,
        antigravityPrompt,
        {
          reasoningEffort: usingBridge ? resolvedEffort : undefined,
          ...loopOptions,
        }
      )) {
        if (event.type === 'error') {
          loopErrMsg = event.content || '主通道响应异常'
          break
        }
        sendEvent(event)
      }
    } catch (primaryErr: any) {
      loopErrMsg = primaryErr?.message || '网络连接超时'
    }

    if (loopErrMsg && !hasProducedContent && !run.signal.aborted) {
      console.warn('[Antigravity Primary Failed, trying fallback]:', loopErrMsg)
      const fallbackTarget = getAiClientForModel()
      const fbModel = fallbackTarget?.endpoint?.defaultModel || fallbackTarget?.endpoint?.models?.[0] || fallbackTarget?.model
      if (fallbackTarget && fbModel && (fallbackTarget.client !== client || fbModel !== model)) {
        const preparedFb = await prepareMessagesWithVisionSupport({
          messages: conversationMessages,
          hasImages,
          images: body.images,
          model: fbModel,
          baseURL: fallbackTarget.endpoint?.baseURL || config.ai?.baseURL,
          signal: run.signal,
          sendStatus: msg => sendEvent({ type: 'status', content: msg }),
          allowBridgeOcr: !usingBridge,
        })
        if (!preparedFb.ok) {
          loopErrMsg = `Antigravity 视觉通道暂不可用（${loopErrMsg}），且备选模型 ${fbModel} 不支持看图。请检查本地桥接连接后重发图片。`
        } else {
          loopErrMsg = null
          try {
            sendEvent({ type: 'status', content: '正在为您自动切换高可用轻量通道重推...' })
            for await (const fbEvent of runAgentLoop(
              fallbackTarget.client,
              fbModel,
              preparedFb.messages,
              userVaultPath,
              antigravityPrompt,
              loopOptions
            )) {
              if (fbEvent.type === 'error') {
                loopErrMsg = fbEvent.content || '备用通道响应异常'
                break
              }
              sendEvent(fbEvent)
            }
          } catch (fbErr: any) {
            loopErrMsg = fbErr?.message || '备用通道连接异常'
          }
        }
      }
    }

    if (loopErrMsg && !run.signal.aborted) {
      handleRunFailure(`Antigravity 智能体运行异常: ${loopErrMsg}`)
    }
    if (!hasSettledDeduction && req.user) {
      const userPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
      sendEvent({
        type: 'points_updated',
        points: userPts,
        deducted: 0,
      })
    }
    await finishStreamWithCognitive()
    res.end()
    return
  }

  if (body.provider === 'codex') {
    let hasLocalCli = false
    const isDesktopHost = process.platform === 'win32' || process.platform === 'darwin'
    if (isDesktopHost) {
      try {
        const st = detectLocalAgents(config.localAgents)
        const codexObj = st.find(s => s.provider === 'codex')
        hasLocalCli = Boolean(codexObj?.version)
      } catch {}
    }

    let cliProducedText = false
    if (run.signal.aborted) return
    if (hasLocalCli) {
      const cliAbort = new AbortController()
      const syncParentAbort = () => cliAbort.abort()
      run.signal.addEventListener('abort', syncParentAbort, { once: true })
      // 12 秒无首字响应则快速熔断并无缝切换至云端双核 AgentLoop
      const firstTokenTimer = setTimeout(() => {
        if (!cliProducedText) cliAbort.abort()
      }, 12_000)

      try {
        for await (const event of runLocalAgent({
          provider: 'codex',
          prompt: context,
          cwd,
          sessionId: body.sessionId,
          model: body.model,
          config: config.localAgents,
          signal: cliAbort.signal,
        })) {
          if (event.type === 'error') {
            if (!cliProducedText) break
            handleRunFailure(event.content || 'Codex 执行异常')
            res.end()
            return
          }
          if (event.type === 'text' && event.content?.trim()) {
            cliProducedText = true
            clearTimeout(firstTokenTimer)
          }
          if (event.type === 'done' && !cliProducedText) {
            break
          }
          sendEvent(event)
        }
      } catch (err: any) {
        console.warn('[Codex CLI fallback to AgentLoop]:', err?.message)
      } finally {
        clearTimeout(firstTokenTimer)
        run.signal.removeEventListener('abort', syncParentAbort)
      }

      if (run.signal.aborted || cliProducedText) {
        finalizeMentorLearning()
        await finishStreamWithCognitive()
        res.end()
        return
      }
    }

    // 若本地 CLI 不可用或异常，优雅启动 Codex 架构师云端双核 Loop
    const aiTarget = getAiClientForModel(body.model) || getAiClientForModel()
    if (!aiTarget) {
      handleRunFailure('Codex 智能体所需 AI 接口尚未配置，请在设置中配置 API Key')
      res.end()
      return
    }
    let { client, model } = aiTarget
    if (aiTarget.endpoint && Array.isArray(aiTarget.endpoint.models) && aiTarget.endpoint.models.length > 0 && !aiTarget.endpoint.models.includes(model)) {
      model = aiTarget.endpoint.defaultModel || aiTarget.endpoint.models[0] || model
    }
    const preparedCodex = await prepareMessagesWithVisionSupport({
      messages: conversationMessages,
      hasImages,
      images: body.images,
      model,
      baseURL: aiTarget.endpoint?.baseURL || config.ai?.baseURL,
      signal: run.signal,
      sendStatus: msg => sendEvent({ type: 'status', content: msg }),
    })
    if (!preparedCodex.ok) {
      handleRunFailure(preparedCodex.errorMessage)
      res.end()
      return
    }
    const codexPrompt = [
      '【智能体核心身份】：你是 OpenAI Codex 软件系统架构师与工程代码专家，现已深度结合至 CoreForge 研核系统中。',
      `【知识库工作区】：当前绑定的本地 Obsidian Vault 路径为：${config.vaultPath}。`,
      '【核心交互准则】：全程必须使用规范严谨、通顺地道的纯中文作答，严格符合中文母语考生的思维与阅读习惯，除专业代码/英文缩写外严禁整句英文。专注于计算机底层原理、408 计算机学科核心、算法与数据结构、系统设计与工程代码实战。',
      mentorPromptBlock,
      body.agentPrompt || '',
    ].filter(Boolean).join('\n')

    let codexErr: string | null = null
    try {
      await emitSecondaryContributionIfNeeded(client, model)
      for await (const event of runAgentLoop(
        client,
        model,
        preparedCodex.messages,
        userVaultPath,
        codexPrompt,
        loopOptions
      )) {
        if (event.type === 'error') {
          codexErr = event.content || '响应异常'
          break
        }
        sendEvent(event)
      }
    } catch (error: any) {
      codexErr = error?.message || '未知错误'
    }
    if (codexErr && !run.signal.aborted) {
      handleRunFailure(`Codex 智能体运行异常: ${codexErr}`)
    }
    if (!hasSettledDeduction && req.user) {
      const userPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
      sendEvent({
        type: 'points_updated',
        points: userPts,
        deducted: 0,
      })
    }
    await finishStreamWithCognitive()
    res.end()
    return
  }

  if (body.provider === 'web') {
    const aiTarget = getAiClientForModel(body.model) || getAiClientForModel()
    if (!aiTarget) {
      handleRunFailure('云端 AI 尚未配置或对应接口不可用，请在系统设置中检查 API 配置')
      res.end()
      return
    }
    let { client, model } = aiTarget
    if (aiTarget.endpoint && Array.isArray(aiTarget.endpoint.models) && aiTarget.endpoint.models.length > 0 && !aiTarget.endpoint.models.includes(model)) {
      model = aiTarget.endpoint.defaultModel || aiTarget.endpoint.models[0] || model
    }
    const preparedWeb = await prepareMessagesWithVisionSupport({
      messages: conversationMessages,
      hasImages,
      images: body.images,
      model,
      baseURL: aiTarget.endpoint?.baseURL || config.ai?.baseURL,
      signal: run.signal,
      sendStatus: msg => sendEvent({ type: 'status', content: msg }),
    })
    if (!preparedWeb.ok) {
      handleRunFailure(preparedWeb.errorMessage)
      res.end()
      return
    }
    const webPrompt = [
      '【语言与回答习惯铁律】：必须全程使用规范、严谨、通顺的简体中文展开深度解答与解析推导，严格符合中文母语考生的思维与阅读习惯，除专业代码/英文缩写外严禁输出整句英文。',
      mentorPromptBlock,
      body.agentPrompt || '',
    ].filter(Boolean).join('\n')
    let webErr: string | null = null
    try {
      await emitSecondaryContributionIfNeeded(client, model)
      for await (const event of runAgentLoop(
        client,
        model,
        preparedWeb.messages,
        userVaultPath,
        webPrompt,
        loopOptions
      )) {
        if (event.type === 'error') {
          webErr = event.content || '响应异常'
          break
        }
        sendEvent(event)
      }
    } catch (error: any) {
      webErr = error?.message || '未知错误'
    }
    if (webErr && !run.signal.aborted) {
      handleRunFailure(`云端 AI 执行失败: ${webErr}`)
    }
    if (!hasSettledDeduction && req.user) {
      const userPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
      sendEvent({
        type: 'points_updated',
        points: userPts,
        deducted: 0,
      })
    }
    await finishStreamWithCognitive()
    res.end()
    return
  }

  if (body.provider === 'claude-code') {
    let hasLocalCli = false
    const isDesktopHost = process.platform === 'win32' || process.platform === 'darwin'
    if (isDesktopHost) {
      try {
        const st = detectLocalAgents(config.localAgents)
        const claudeObj = st.find(s => s.provider === 'claude-code')
        hasLocalCli = Boolean(claudeObj?.available && claudeObj?.version)
      } catch {}
    }

    let cliProducedText = false
    if (run.signal.aborted) return
    if (hasLocalCli) {
      const cliAbort = new AbortController()
      const syncParentAbort = () => cliAbort.abort()
      run.signal.addEventListener('abort', syncParentAbort, { once: true })
      // 12 秒无首字响应则快速熔断并无缝切换至云端双核 AgentLoop
      const firstTokenTimer = setTimeout(() => {
        if (!cliProducedText) cliAbort.abort()
      }, 12_000)

      try {
        for await (const event of runLocalAgent({
          provider: 'claude-code',
          prompt: context,
          cwd,
          sessionId: body.sessionId,
          model: body.model,
          config: config.localAgents,
          signal: cliAbort.signal,
        })) {
          if (event.type === 'error') {
            if (!cliProducedText) break
            handleRunFailure(event.content || 'Claude Code 执行异常')
            res.end()
            return
          }
          if (event.type === 'text' && event.content?.trim()) {
            cliProducedText = true
            clearTimeout(firstTokenTimer)
          }
          if (event.type === 'done' && !cliProducedText) {
            break
          }
          sendEvent(event)
        }
      } catch (err: any) {
        console.warn('[Claude Code CLI fallback to AgentLoop]:', err?.message)
      } finally {
        clearTimeout(firstTokenTimer)
        run.signal.removeEventListener('abort', syncParentAbort)
      }

      if (run.signal.aborted || cliProducedText) {
        finalizeMentorLearning()
        await finishStreamWithCognitive()
        res.end()
        return
      }
    }

    // 若本地 CLI 不可用、未登录或异常退出，优雅启动 Claude 架构师云端双核 Loop
    const aiTarget = getAiClientForModel(body.model) || getAiClientForModel()
    if (!aiTarget) {
      handleRunFailure('Claude 智能体所需 AI 接口尚未配置，请在系统设置中配置 API Key')
      res.end()
      return
    }
    let { client, model } = aiTarget
    if (aiTarget.endpoint && Array.isArray(aiTarget.endpoint.models) && aiTarget.endpoint.models.length > 0 && !aiTarget.endpoint.models.includes(model)) {
      model = aiTarget.endpoint.defaultModel || aiTarget.endpoint.models[0] || model
    }
    const preparedClaude = await prepareMessagesWithVisionSupport({
      messages: conversationMessages,
      hasImages,
      images: body.images,
      model,
      baseURL: aiTarget.endpoint?.baseURL || config.ai?.baseURL,
      signal: run.signal,
      sendStatus: msg => sendEvent({ type: 'status', content: msg }),
    })
    if (!preparedClaude.ok) {
      handleRunFailure(preparedClaude.errorMessage)
      res.end()
      return
    }
    const claudePrompt = [
      '【智能体核心身份】：你是 Anthropic Claude 全栈系统专家与高级伴学导师，现已深度结合至 CoreForge 研核系统中。',
      `【知识库工作区】：当前绑定的本地 Obsidian Vault 路径为：${config.vaultPath}。\n` +
      '【核心交互准则】：使用规范严谨的纯中文，专注于考研数学、408 核心考点深度解析与逻辑推演。',
      mentorPromptBlock,
      body.agentPrompt || '',
    ].filter(Boolean).join('\n')

    let claudeErr: string | null = null
    try {
      await emitSecondaryContributionIfNeeded(client, model)
      for await (const event of runAgentLoop(
        client,
        model,
        preparedClaude.messages,
        userVaultPath,
        claudePrompt,
        loopOptions
      )) {
        if (event.type === 'text' && event.content) hasProducedContent = true
        if (event.type === 'error') {
          claudeErr = event.content || '响应异常'
          break
        }
        sendEvent(event)
      }
    } catch (error: any) {
      claudeErr = error?.message || '未知错误'
    }
    if (claudeErr && !run.signal.aborted) {
      handleRunFailure(`Claude 智能体运行异常: ${claudeErr}`)
    }
    if (!hasSettledDeduction && req.user) {
      const userPts = database.getUserPoints(req.user.id)?.points ?? req.user.points ?? 0
      sendEvent({
        type: 'points_updated',
        points: userPts,
        deducted: 0,
      })
    }
    await finishStreamWithCognitive()
    res.end()
    return
  }

  try {
    for await (const event of runLocalAgent({
      provider: body.provider,
      prompt: context,
      cwd,
      sessionId: body.sessionId,
      model: body.model,
      config: config.localAgents,
      signal: run.signal,
    })) {
      if (event.type === 'error') {
        handleRunFailure(event.content || 'Local agent failed')
        break
      }
      sendEvent(event)
    }
  } catch (error: any) {
    handleRunFailure(error?.message || 'Local agent failed')
  } finally {
    if (hasStreamError || run.signal.aborted) {
      safeRefundPointsIfNeeded('流异常结束或被中止')
    } else {
      finalizeMentorLearning()
      await finishStreamWithCognitive()
    }
    res.end()
  }
} catch (topLevelError: any) {
  if (run.signal.aborted) return
  run.observe('error')
  console.error('[CHAT TOP LEVEL ERROR]', topLevelError)
  if (!res.headersSent) {
    res.status(500).json({ error: topLevelError?.message || 'Chat 内部异常' })
  } else if (!res.writableEnded && !res.destroyed) {
    try {
      res.write(`data: ${JSON.stringify({ type: 'error', content: topLevelError?.message || 'Chat 内部异常' })}\n\n`)
    } catch {}
    res.end()
  }
}
}))

// 考研研学动态发散提问与考点延伸生成
localAgentsRouter.post('/local-agents/generate-followups', async (req, res) => {
  try {
    const { prompt, lastResponse, noteTitle } = req.body || {}
    const aiTarget = getAiClientForModel()
    if (!aiTarget) {
      res.json({ success: false, followups: [] })
      return
    }

    const { client, model } = aiTarget
    const systemInstruction = '你是一个顶级考研辅导名师。你的任务是根据考生与导师刚完成的问答内容或关联笔记，针对性提炼出 4 个深度关联、极具启发性的后续发散提问。每条提问 15~35 个汉字，直接给出 4 行文本，每行一个问题，严禁带序号（如1. 2.）或符号前缀，严禁多余客套，严禁输出任何思考过程。'
    const contextContent = [
      noteTitle ? `【关联知识库笔记】：《${noteTitle}》` : '',
      prompt ? `【学生探讨主题/提问】：${prompt.slice(0, 300)}` : '',
      lastResponse ? `【导师解答要点】：${lastResponse.slice(0, 600)}` : '',
    ].filter(Boolean).join('\n')

    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      system: systemInstruction,
      messages: [{ role: 'user', content: `请直接列出 4 行考点发散追问（每行一个，无序号）：\n\n${contextContent}` }],
    })

    const textBlock = response.content.find((b: any) => b.type === 'text')
    const thinkingBlock = response.content.find((b: any) => b.type === 'thinking')
    const rawText = (textBlock ? (textBlock as any).text : '') || (thinkingBlock ? (thinkingBlock as any).thinking : '')
    const followups = rawText
      .split('\n')
      .map((line: string) => line.replace(/^[\d\.\-\*•、\s]+/, '').trim())
      .filter((line: string) => line.length >= 6 && line.length <= 50 && !line.includes('思考') && !line.includes('用户'))
      .slice(0, 4)

    res.json({ success: true, followups })
  } catch (err: any) {
    res.json({ success: false, followups: [], error: err.message })
  }
})

// ===== 每用户 × 每导师 自进化隔离档案接口 =====

localAgentsRouter.get('/mentor-profiles', (req, res) => {
  try {
    const scope = resolveUserMentorScope(req, getRequestVaultPath(req))
    if (!scope) {
      res.status(401).json({ error: '请先登录后查看您的专属导师自进化档案' })
      return
    }
    const profiles = listUserMentorProfiles(scope.scopeDir, scope.userId)
    res.json({ success: true, userId: scope.userId, profiles })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.get('/mentor-profiles/:agentId', (req, res) => {
  try {
    const scope = resolveUserMentorScope(req, getRequestVaultPath(req))
    if (!scope) {
      res.status(401).json({ error: '请先登录后查看导师自进化档案' })
      return
    }
    const profile = loadUserMentorProfile(scope.scopeDir, scope.userId, req.params.agentId)
    res.json({ success: true, profile })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.put('/mentor-profiles/:agentId', (req, res) => {
  try {
    const scope = resolveUserMentorScope(req, getRequestVaultPath(req))
    if (!scope) {
      res.status(401).json({ error: '请先登录后更新您的专属导师档案' })
      return
    }
    const body = req.body || {}
    const validPaces = new Set<MentorPacePreference>(['concise', 'balanced', 'detailed'])
    const validCats = new Set<MentorObservationCategory>(['preference', 'weakness', 'strength', 'goal', 'habit'])
    const profile = recordMentorEvolution(scope.scopeDir, scope.userId, req.params.agentId, {
      agentName: typeof body.agentName === 'string' ? body.agentName : undefined,
      learningStyle: typeof body.learningStyle === 'string' ? body.learningStyle : undefined,
      pacePreference: validPaces.has(body.pacePreference) ? body.pacePreference : undefined,
      communicationTone: typeof body.communicationTone === 'string' ? body.communicationTone : undefined,
      currentFocus: Array.isArray(body.currentFocus) ? body.currentFocus : undefined,
      masteredTopics: Array.isArray(body.masteredTopics) ? body.masteredTopics : undefined,
      recurringMistakes: Array.isArray(body.recurringMistakes) ? body.recurringMistakes : undefined,
      customDirectives: Array.isArray(body.customDirectives) ? body.customDirectives : undefined,
      addDirective: typeof body.addDirective === 'string' ? body.addDirective : undefined,
      removeDirective: typeof body.removeDirective === 'string' ? body.removeDirective : undefined,
      addWeakness: Array.isArray(body.addWeakness) ? body.addWeakness : undefined,
      addMastered: Array.isArray(body.addMastered) ? body.addMastered : undefined,
      addFocus: Array.isArray(body.addFocus) ? body.addFocus : undefined,
      category: validCats.has(body.category) ? body.category : 'preference',
      observation: typeof body.observation === 'string' ? body.observation : undefined,
      removeObservationId: typeof body.removeObservationId === 'string' ? body.removeObservationId : undefined,
      source: 'user',
    })
    res.json({ success: true, profile })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

localAgentsRouter.delete('/mentor-profiles/:agentId', (req, res) => {
  try {
    const scope = resolveUserMentorScope(req, getRequestVaultPath(req))
    if (!scope) {
      res.status(401).json({ error: '请先登录后重置导师档案' })
      return
    }
    const profile = resetUserMentorProfile(scope.scopeDir, scope.userId, req.params.agentId)
    res.json({ success: true, profile, message: `已重置当前账号下「${profile.agentName}」的专属记忆档案` })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})



import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import {
  config,
  anthropic,
  getNotes,
  invalidateCache,
  summarizeAiError,
  proxyFetch,
  getAiClientForModel,
} from '../context.js'
import { createAiClient, type AiConfig, type CloudEndpoint } from '../ai-client.js'
import { getEffectiveSystemPrompt } from '../memory-store.js'
import {
  getRequestAgentMemoryPath,
  getRequestChatConversationsPath,
  getRequestVaultPath,
  resolveSafeUserVaultPath,
  isCloudMultiTenant,
  isEffectiveAdmin,
} from '../services/user-sandbox.js'
import { requireAuth } from '../middleware/auth.js'
import { createMemoryRateLimiter } from '../utils/security.js'
import { translateEnglishParagraphs } from '../services/english-translator.js'
import {
  getEssayMaxScore,
  getEssayTierForScore,
  getEssayWordCountRule,
  normalizeEssayScore,
  formatRubricForPrompt,
} from '../../shared/data/englishEssays.js'
import {
  assertSafeExternalUrlWithDns,
  maskSecret,
  resolvePathInsideRoot,
  writeFileAtomic,
} from '../utils/security.js'
import { getUserNotes } from '../context.js'
import { createFile, type VaultNote } from '../vault-parser.js'
import { checkHealth } from '../health-checker.js'
import { runAgentLoop, type AgentEvent } from '../agent.js'
import { runStepTutor, type TutorMode } from '../services/step-tutor.js'
import { database } from '../db/database.js'
import {
  getWikiIndexDigest,
  hasSubstantiveNoteContent,
  resolveValidWikilinkMap,
  sanitizeInvalidWikilinks,
} from '../services/llm-wiki-engine.js'
import { getActiveMemoryDigest, hybridSearchNotes } from '../services/memory-consolidation.js'


export const aiRouter = Router()

// 辅助函数：根据用户填写的 Base URL 智能推导候选端点，真实扫描可用模型列表
async function fetchRemoteModels(baseURL: string, apiKey: string) {
  const trimmed = baseURL.replace(/\/+$/, '')
  const candidateUrls = new Set<string>()

  // 1. 直连探测
  candidateUrls.add(`${trimmed}/v1/models`)
  candidateUrls.add(`${trimmed}/models`)

  // 2. 若带有子路径（如 /anthropic 或 /v1），派生其根域名与父路径探测
  try {
    const parsed = new URL(trimmed)
    candidateUrls.add(`${parsed.origin}/v1/models`)
    candidateUrls.add(`${parsed.origin}/models`)
    const parts = parsed.pathname.split('/').filter(Boolean)
    if (parts.length > 0) {
      parts.pop()
      const parent = `${parsed.origin}${parts.length > 0 ? '/' + parts.join('/') : ''}`
      candidateUrls.add(`${parent}/v1/models`)
      candidateUrls.add(`${parent}/models`)
    }
  } catch {}

  const headers: Record<string, string> = {
    'Authorization': `Bearer ${apiKey}`,
    'x-api-key': apiKey,
    'anthropic-version': '2023-06-01',
  }

  for (const url of candidateUrls) {
    try {
      const resp = await proxyFetch(url, { headers, signal: AbortSignal.timeout(6000) })
      if (resp.ok) {
        const data = await resp.json()
        const rawList = data?.data || data?.models || (Array.isArray(data) ? data : [])
        if (Array.isArray(rawList)) {
          const models = rawList.map((m: any) => {
            const id = typeof m === 'string' ? m : (m.id || m.model_id || m.name)
            const name = typeof m === 'string' ? m : (m.name || m.display_name || m.id)
            return { id, name }
          }).filter((m: any) => m.id && typeof m.id === 'string' && m.id.length > 0)

          if (models.length > 0) {
            return models
          }
        }
      }
    } catch {
      // 继续尝试下一候选 URL
    }
  }
  return null
}

// ===== AI Test =====

aiRouter.post('/ai/test', async (req, res) => {
  if (!isEffectiveAdmin(req)) {
    res.status(403).json({ ok: false, error: '权限不足：仅管理员可执行模型连通性测试' })
    return
  }
  const reqApiKey = req.body?.apiKey
  const reqBaseURL = req.body?.baseURL
  const reqApiFormat = req.body?.apiFormat
  const reqEndpointId = req.body?.endpointId
  const reqModel = req.body?.model

  let clientToUse = anthropic
  let modelToUse = reqModel || 'deepseek-v4-pro'
  let providerToUse = config.ai?.provider || (config.ai?.apiFormat === 'openai' ? 'openai-compatible' : 'anthropic')

  // 1. 如果请求体自带了特定的 apiKey 和 baseURL（例如正在设置页编辑某个独立接口时即时测试）
  if (reqApiKey && reqBaseURL) {
    let parsedReqUrl: URL
    try {
      parsedReqUrl = await assertSafeExternalUrlWithDns(String(reqBaseURL), { allowLocal: !isCloudMultiTenant() })
    } catch (urlErr: any) {
      res.status(400).json({ ok: false, error: urlErr.message || '非法的 Base URL' })
      return
    }

    let resolvedKey = reqApiKey
    if (String(resolvedKey).includes('...')) {
      // 仅当目标 Base URL 与服务端已存端点的 Base URL 同源时才允许还原真实密钥，防止 SSRF 窃取凭证
      if (reqEndpointId && config.ai?.endpoints) {
        const ep = config.ai.endpoints.find(e => e.id === reqEndpointId)
        if (ep?.apiKey && ep.baseURL) {
          try {
            if (new URL(ep.baseURL).origin === parsedReqUrl.origin) {
              resolvedKey = ep.apiKey
            }
          } catch {}
        }
      } else if (config.ai?.apiKey && config.ai?.baseURL) {
        try {
          if (new URL(config.ai.baseURL).origin === parsedReqUrl.origin) {
            resolvedKey = config.ai.apiKey
          }
        } catch {}
      }
      if (String(resolvedKey).includes('...')) {
        res.status(400).json({ ok: false, error: '更改 Base URL 后请重新填写完整的 API Key' })
        return
      }
    }
    const tempConfig: AiConfig = {
      apiKey: resolvedKey,
      baseURL: reqBaseURL,
      apiFormat: reqApiFormat || 'anthropic',
      provider: reqApiFormat === 'openai' ? 'openai-compatible' : 'anthropic',
    }
    clientToUse = createAiClient(tempConfig)
    providerToUse = tempConfig.provider!
    modelToUse = reqModel || (reqApiFormat === 'openai' ? 'deepseek-v4-pro' : 'claude-3-5-sonnet-20241022')
  } else {
    // 2. 根据 model 或 endpointId 定位已配置客户端
    const target = getAiClientForModel(reqModel, reqEndpointId)
    if (target) {
      clientToUse = target.client
      modelToUse = target.model
      if (target.endpoint) {
        providerToUse = target.endpoint.apiFormat === 'openai' ? 'openai-compatible' : 'anthropic'
      }
    }
  }

  if (!clientToUse) {
    res.status(503).json({ ok: false, error: 'AI 尚未配置或对应接口不存在，请检查设置' })
    return
  }

  try {
    const response = await clientToUse.messages.create({
      model: modelToUse,
      max_tokens: 128,
      system: '只回复 OK，不要添加其他内容。',
      messages: [{ role: 'user', content: '连接测试' }],
    })
    const reply = response.content.find(block => block.type === 'text')?.text || '已收到模型响应'
    res.json({
      ok: true,
      provider: providerToUse,
      model: modelToUse,
      reply,
    })
  } catch (err: any) {
    const detail = summarizeAiError(err)
    res.status(detail.status && detail.status >= 400 ? detail.status : 502).json({
      ok: false,
      provider: providerToUse,
      model: modelToUse,
      error: detail.message,
      status: detail.status,
    })
  }
})

// ===== AI Models =====

aiRouter.get('/ai/models', async (req, res) => {
  const queryEndpointId = req.query.endpointId as string | undefined
  const queryBaseURL = req.query.baseURL as string | undefined
  const queryApiKey = req.query.apiKey as string | undefined

  // 1. 如果指定了特定接口参数（从设置页单独拉取某个接口的模型）
  if (queryBaseURL || queryEndpointId) {
    if (!isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅管理员可探测自定义模型端点' })
      return
    }
    let targetBaseURL = queryBaseURL || ''
    let targetApiKey = queryApiKey || ''

    if (queryEndpointId && config.ai?.endpoints) {
      const ep = config.ai.endpoints.find(e => e.id === queryEndpointId)
      if (ep) {
        if (!targetBaseURL) targetBaseURL = ep.baseURL
        if (!targetApiKey || targetApiKey.includes('...')) {
          // 仅同源时还原真实 API Key
          try {
            if (!targetBaseURL || new URL(targetBaseURL).origin === new URL(ep.baseURL).origin) {
              targetApiKey = ep.apiKey
            }
          } catch {}
        }
      }
    }

    if (targetApiKey && targetApiKey.includes('...') && config.ai?.apiKey && config.ai?.baseURL) {
      try {
        if (!targetBaseURL || new URL(targetBaseURL).origin === new URL(config.ai.baseURL).origin) {
          targetApiKey = config.ai.apiKey
        }
      } catch {}
    }

    if (!targetBaseURL || !targetApiKey || targetApiKey.includes('...')) {
      res.status(400).json({ error: '请先填写完整的 Base URL 与 API Key' })
      return
    }

    try {
      await assertSafeExternalUrlWithDns(targetBaseURL, { allowLocal: !isCloudMultiTenant() })
    } catch (urlErr: any) {
      res.status(400).json({ error: urlErr.message || '非法的 Base URL' })
      return
    }

    const fetched = await fetchRemoteModels(targetBaseURL, targetApiKey)
    if (fetched && fetched.length > 0) {
      res.json({ models: fetched, current: '', source: 'api' })
      return
    }

    res.json({
      models: [],
      current: '',
      source: 'none',
      message: '未能从该接口扫描到可用模型，请检查 Base URL、API Key 或网络，亦可在下方手动输入添加'
    })
    return
  }

  // 2. 如果存在多接口配置，聚合返回所有接口的模型信息（严格脱敏 apiKey，绝不下发明文密钥）
  if (config.ai?.endpoints && config.ai.endpoints.length > 0) {
    const aggregatedModels: { id: string; name: string; model: string; endpointId: string; endpointName: string }[] = []
    const safeEndpoints = config.ai.endpoints.map(ep => ({
      ...ep,
      apiKey: maskSecret(ep.apiKey),
      hasApiKey: Boolean(ep.apiKey),
    }))
    for (const ep of config.ai.endpoints) {
      const epModels = ep.models || (ep.defaultModel ? [ep.defaultModel] : [])
      for (const m of epModels) {
        aggregatedModels.push({
          id: `${ep.id}::${m}`,
          name: `${m} (${ep.name})`,
          model: m,
          endpointId: ep.id,
          endpointName: ep.name,
        })
      }
    }

    res.json({
      endpoints: safeEndpoints,
      models: aggregatedModels,
      current: config.ai.model || '',
      source: 'endpoints',
    })
    return
  }

  // 3. 兜底旧单配置
  if (!config.ai?.apiKey || !config.ai?.baseURL) {
    res.status(400).json({ error: 'AI 未配置，请先设置 API Key 和 Base URL' })
    return
  }

  const fetched = await fetchRemoteModels(config.ai.baseURL, config.ai.apiKey)
  if (fetched && fetched.length > 0) {
    res.json({ models: fetched, current: config.ai.model || '', source: 'api' })
    return
  }

  // 若远程接口未开放 /models 端点，但用户配置了主模型，则仅展示用户配置的真实模型
  const realModels: { id: string; name: string }[] = []
  if (Array.isArray(config.ai.models) && config.ai.models.length > 0) {
    for (const m of config.ai.models) {
      realModels.push({ id: m, name: m })
    }
  } else if (config.ai.model) {
    realModels.push({ id: config.ai.model, name: config.ai.model })
  }

  res.json({
    models: realModels,
    current: config.ai.model || '',
    source: realModels.length > 0 ? 'config' : 'none'
  })
})

// ===== Basic Chat =====

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

function findRelevantNotes(message: string, notes: VaultNote[]): VaultNote[] {
  const msgLower = message.toLowerCase()
  return notes
    .filter(note => hasSubstantiveNoteContent(note))
    .map(note => {
      let score = 0
      const titleLower = note.title.toLowerCase()
      const tagsLower = note.tags.map(t => t.toLowerCase())
      if (msgLower.includes(titleLower) || titleLower.includes(msgLower)) score += 5
      for (const tag of tagsLower) {
        if (msgLower.includes(tag)) score += 2
      }
      const segments = msgLower.split(/[\s?？!！。，,.]+/).filter((s: string) => s.length > 1)
      const text = `${note.title} ${note.tags.join(' ')} ${note.content.substring(0, 500)}`.toLowerCase()
      for (const seg of segments) {
        if (text.includes(seg)) score += 1
      }
      const titleWords = titleLower.split(/[\s-]+/).filter((w: string) => w.length > 1)
      for (const tw of titleWords) {
        if (msgLower.includes(tw)) score += 2
      }
      return { note, score }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(r => r.note)
}

function buildSystemPrompt(relevantNotes: VaultNote[], totalNotes: number): string {
  let prompt = `你是一个面向 408 计算机与考研数学的专业知识库 AI 助手，帮助用户查询、推导和理解知识库中的内容。
知识库共有 ${totalNotes} 篇笔记。

请遵守以下规则：
1. 回答时引用相关笔记，使用格式 **[笔记标题](笔记路径)**
2. 如果知识库中有相关内容，优先基于知识库回答
3. 若涉及数学公式推导，必须使用标准 LaTeX 格式（行内使用 $...$，独立块使用 $$...$$），严禁跳步
4. 全程纯中文表达习惯：必须全程使用规范、严谨、通顺的简体中文展开逻辑推导与深入解析，严格符合中文母语考生的思维与阅读习惯。除专业英文缩写、变量名与代码段外，所有原理解释、解题思路与结论必须用纯中文表达，严禁整句英文回答
5. 适当总结多篇笔记的关联信息
6. 排版与标点规范：严控垂直篇幅，段落间最多 1 个空行，列表不空行，杜绝碎片化诗歌体分句换行；统一使用标准中文全角标点（，。、！？：；“”），严禁中英文标点混杂；标点紧随文字不独立成行
7. 追问模式与针对性答疑规范：当处于追问模式或用户针对具体疑点进行追问时，必须针对用户的核心困惑对症下药，深入解剖卡壳关键步骤与认知偏差，严禁给出泛泛而谈、大而化之的课本概念复述与空洞套话
8. 双链真实性铁律：仅允许引用下方检索结果或总目录中明确列出的真实存在且有干货内容的笔记，严禁凭空编造不存在或空白模板的 [[双链]]！`

  if (relevantNotes.length > 0) {
    prompt += '\n\n以下是与用户问题最相关的笔记内容，请基于这些内容回答：\n'
    for (const note of relevantNotes) {
      prompt += `\n--- 笔记: ${note.title} (路径: ${note.path}) ---\n`
      prompt += `标签: ${note.tags.join(', ')}\n`
      prompt += note.content.substring(0, 1500) + '\n'
    }
  }

  return prompt
}

aiRouter.post('/chat', async (req, res) => {
  const { message, history, model: reqModel, mode } = req.body as { message: string; history?: ChatMessage[]; model?: string; mode?: string }
  if (!message) {
    res.status(400).json({ error: 'Missing message' })
    return
  }

  const vaultPath = getRequestVaultPath(req)
  const notes = getUserNotes(req.user?.id, vaultPath)
  const hybridHits = hybridSearchNotes(notes, message, 5)
  const relevantNotes = hybridHits.length > 0 ? hybridHits.map(h => h.note) : findRelevantNotes(message, notes)

  const citedNotes = relevantNotes.slice(0, 3).map(note => ({
    title: note.title,
    path: note.path,
    excerpt: note.content.substring(0, 200),
    tags: note.tags.slice(0, 3),
  }))

  const aiTarget = getAiClientForModel(reqModel)
  if (!aiTarget) {
    let reply: string
    if (citedNotes.length > 0) {
      reply = `根据你的问题，我在知识库中找到了 ${citedNotes.length} 篇相关笔记：\n\n`
      for (const cn of citedNotes) {
        reply += `**${cn.title}** — ${cn.excerpt.substring(0, 100)}...\n\n`
      }
      reply += '这些笔记可能包含你需要的信息。你可以点击上方的笔记卡片查看详情。'
    } else {
      reply = '我在知识库中没有找到与你的问题直接相关的笔记。试试换一些关键词。'
    }
    res.json({ reply, citedNotes, timestamp: new Date().toISOString() })
    return
  }

  try {
    const userMemoryPath = getRequestAgentMemoryPath(req)
    const agentMemoryPrompt = getEffectiveSystemPrompt(userMemoryPath)
    const baseSystemPrompt = buildSystemPrompt(relevantNotes, notes.length)
    const wikiIndexDigest = getWikiIndexDigest(vaultPath, 2000)
    const userMemoryDigest = getActiveMemoryDigest(vaultPath, 6)
    const followupInstruction = (mode === 'followup')
      ? '\n\n【当前处于：🎯 靶向追问模式】\n你必须直接针对用户的具体疑问与卡壳细节进行精准靶向解答与逻辑剖析，深入指出认知偏差，严禁给出泛泛而谈、笼统空洞的课本概念复述与宏观套话！'
      : ''
    const systemPrompt = `${agentMemoryPrompt}${wikiIndexDigest ? `\n\n【个人知识库总目录】\n${wikiIndexDigest}` : ''}${userMemoryDigest ? `\n\n【考生时序长期记忆】\n${userMemoryDigest}` : ''}\n\n====================\n${baseSystemPrompt}${followupInstruction}`

    const messages: { role: 'user' | 'assistant'; content: string }[] = []
    if (history) {
      for (const h of history.slice(-10)) {
        if (h.role === 'user' || h.role === 'assistant') {
          messages.push({ role: h.role, content: h.content })
        }
      }
    }
    messages.push({ role: 'user', content: message })

    const response = await aiTarget.client.messages.create({
      model: aiTarget.model,
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    })

    const reply =
      response.content[0].type === 'text'
        ? response.content[0].text
        : '抱歉，无法生成回复。'

    res.json({ reply, citedNotes, timestamp: new Date().toISOString() })
  } catch (err: any) {
    console.error('AI API error:', err.message)
    let reply = '抱歉，AI 服务暂时不可用。'
    if (citedNotes.length > 0) {
      reply += `\n\n不过我在知识库中找到了 ${citedNotes.length} 篇可能相关的笔记：\n\n`
      for (const cn of citedNotes) {
        reply += `**${cn.title}** — ${cn.excerpt.substring(0, 100)}...\n\n`
      }
    }
    res.json({ reply, citedNotes, timestamp: new Date().toISOString() })
  }
})

// ===== Agent Chat (SSE Streaming) =====

aiRouter.post('/agent/chat', requireAuth, async (req, res) => {
  const { message, history, model: reqModel, mode, agentPrompt, agentName } = req.body as {
    message: string
    history?: { role: 'user' | 'assistant'; content: string }[]
    model?: string
    mode?: string
    agentPrompt?: string
    agentName?: string
  }
  if (!message) {
    res.status(400).json({ error: 'Missing message' })
    return
  }

  const aiTarget = getAiClientForModel(reqModel)
  if (!aiTarget) {
    const userVaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, userVaultPath)
    const hybridHits = hybridSearchNotes(notes, message, 5)
    const relevant = hybridHits.length > 0 ? hybridHits.map(h => h.note) : findRelevantNotes(message, notes)
    let reply: string
    if (relevant.length > 0) {
      reply = `根据你的问题，找到 ${relevant.length} 篇相关笔记：\n\n`
      for (const n of relevant.slice(0, 3)) {
        reply += `**${n.title}** (${n.path}) — ${n.content.substring(0, 100)}...\n\n`
      }
    } else {
      reply = '未找到相关笔记。请尝试更具体的关键词。'
    }
    res.json({ reply, citedNotes: relevant.slice(0, 3).map(n => ({ title: n.title, path: n.path })), timestamp: new Date().toISOString() })
    return
  }

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders()

  const abortController = new AbortController()
  const onClientClose = () => {
    if (!res.writableEnded) {
      abortController.abort()
    }
  }
  res.on('close', onClientClose)

  const sendEvent = (event: AgentEvent) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(event)}\n\n`)
    }
  }

  try {
    const messages: { role: 'user' | 'assistant'; content: string }[] = []
    if (history) {
      for (const h of history.slice(-10)) {
        if (h.role === 'user' || h.role === 'assistant') {
          messages.push({ role: h.role, content: h.content })
        }
      }
    }
    messages.push({ role: 'user', content: message })

    const userMemoryPath = getRequestAgentMemoryPath(req)
    let agentMemoryPrompt = getEffectiveSystemPrompt(userMemoryPath)
    if (agentPrompt && agentPrompt.trim()) {
      agentMemoryPrompt = `【当前指派的专职伴学导师身份】：${agentName || '专职学科导师'}\n${agentPrompt.trim()}\n\n【附加知识库辅助工具说明】：\n如有需要，你可以利用工作区检索、读取、记录笔记工具辅助完成本次解答。`
    }
    if (mode === 'followup') {
      agentMemoryPrompt += '\n\n【当前处于：🎯 靶向追问模式】\n你必须直接针对用户的具体疑问与卡壳细节进行精准靶向解答与逻辑剖析，深入指出认知偏差，严禁给出泛泛而谈、笼统空洞的课本概念复述与宏观套话！'
    }

    const userVaultPath = getRequestVaultPath(req)
    for await (const event of runAgentLoop(
      aiTarget.client,
      aiTarget.model,
      messages,
      userVaultPath,
      agentMemoryPrompt,
      { signal: abortController.signal },
    )) {
      if (abortController.signal.aborted) break
      sendEvent(event)
      if (event.type === 'error') break
    }
  } catch (err: any) {
    if (!abortController.signal.aborted) {
      sendEvent({ type: 'error', content: err.message })
    }
  } finally {
    res.off('close', onClientClose)
  }

  res.end()
})

// ===== Research (自动知识探索) =====

aiRouter.post('/research', async (req, res) => {
  try {
    const { topic, auto } = req.body as { topic?: string; auto?: boolean }

    let researchTopic = topic
    if (!researchTopic && auto) {
      const notes = getNotes()
      const health = checkHealth(notes, config.vaultPath)
      const gapCategory = health.categories.find(c => c.name === 'knowledge_gaps')
      if (gapCategory && gapCategory.issues.length > 0) {
        const gapMsg = gapCategory.issues[0].message
        const match = gapMsg.match(/"([^"]+)"/)
        if (match) researchTopic = match[1]
      }
    }

    if (!researchTopic) {
      res.status(400).json({ error: 'No topic provided and no knowledge gaps found' })
      return
    }

    const aiTarget = getAiClientForModel()
    if (!aiTarget) {
      res.status(500).json({ error: 'AI not configured, cannot generate research note' })
      return
    }

    const notes = getUserNotes(req.user?.id, getRequestVaultPath(req))
    const substantiveNotes = notes.filter(n => hasSubstantiveNoteContent(n))
    const existingTags = [...new Set(substantiveNotes.flatMap(n => n.tags))].slice(0, 20)
    const existingTitles = substantiveNotes.map(n => n.title).slice(0, 50)

    const prompt = `请为知识库生成一篇关于"${researchTopic}"的结构化深度研学笔记。

知识库现有标签参考：${existingTags.join(', ')}
知识库真实已有且含干货的笔记标题参考（仅可从下列真实标题中挑选高度相关者使用 [[真实标题]] 双链）：
${existingTitles.length > 0 ? existingTitles.join('、') : '（当前尚无其它高质关联笔记，本次请勿生成任何 [[双链]]）'}

要求：
1. 内容深度扎实、禁止空洞占位句或废话模板，必须包含严谨概念界定、核心推导/机理、典型考场例题或代码实现、常见陷阱剖析及关键公式（如有公式使用标准 LaTeX 格式）；
2. 若能帮用户记忆，请在文末附加 1~2 道高质量「问题 :: 答案」行内复习卡；
3. 严禁虚构不存在的 [[双链]]，只能链接上方真实已存在的笔记标题（若无匹配则不写 [[...]]）；
4. 使用纯正简体中文撰写。

请直接返回 Markdown 内容，不需要 frontmatter（会自动生成）。`

    const aiRes = await aiTarget.client.messages.create({
      model: aiTarget.model,
      max_tokens: 2048,
      system: '你是一个严谨的考研知识管理助手，负责为 Obsidian 知识库生成具备实质干货的结构化笔记，严禁编造假双链。只返回 Markdown 内容。',
      messages: [{ role: 'user', content: prompt }],
    })

    const rawContent = aiRes.content[0].type === 'text' ? aiRes.content[0].text : ''
    const validLinkMap = resolveValidWikilinkMap(notes)
    const content = sanitizeInvalidWikilinks(rawContent, validLinkMap)
    if (!content.trim()) {
      res.status(500).json({ error: 'AI generated empty content' })
      return
    }

    const frontmatter: Record<string, any> = {
      title: researchTopic,
      tags: ['research', 'auto-generated'],
      created: new Date().toISOString().split('T')[0],
      source: 'auto-research',
    }

    const safeName = researchTopic.replace(/[<>:"/\\|?*]/g, '_')
    const targetPath = `Research/${safeName}.md`
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, targetPath)
    }
    let finalPath = targetPath
    let counter = 1
    while (fs.existsSync(path.resolve(vaultPath, finalPath))) {
      finalPath = `Research/${safeName}-${counter}.md`
      counter++
    }

    const note = createFile(vaultPath, finalPath, content, frontmatter)
    invalidateCache(req.user?.id)

    res.json({
      topic: researchTopic,
      path: note.path,
      wordCount: note.wordCount,
      preview: content.substring(0, 500),
    })
  } catch (err: any) {
    console.error('Research error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

aiRouter.get('/research/gaps', (_req, res) => {
  try {
    const notes = getNotes()
    const health = checkHealth(notes, config.vaultPath)
    const gapCategory = health.categories.find(c => c.name === 'knowledge_gaps')
    const gaps = gapCategory?.issues.map(i => {
      const match = i.message.match(/"([^"]+)" 被 (\d+) 篇/)
      return match ? { topic: match[1], references: parseInt(match[2]) } : null
    }).filter(Boolean) || []
    res.json({ gaps })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== Defuddle (网页抓取并提取) =====

function isYouTubeURL(url: string): boolean {
  return /youtube\.com\/watch|youtu\.be\//i.test(url)
}

async function fetchYouTubeInfo(url: string): Promise<{ title: string; description: string; author: string } | null> {
  try {
    const oembedURL = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`
    const resp = await proxyFetch(oembedURL, { signal: AbortSignal.timeout(8000) })
    if (resp.ok) {
      const data = await resp.json()
      return { title: data.title || '', description: data.author_name || '', author: data.author_name || '' }
    }
  } catch {
    // ignore
  }
  return null
}

aiRouter.post('/defuddle', requireAuth, async (req, res) => {
  try {
    if (!anthropic) {
      res.status(503).json({ error: 'AI 服务未配置，请先在设置中配置 API Key' })
      return
    }
    const { url, targetFolder } = req.body as { url: string; targetFolder?: string }
    if (!url) {
      res.status(400).json({ error: '缺少 url 参数' })
      return
    }

    // SSRF 安全校验：仅允许公网 HTTP/HTTPS 目标
    await assertSafeExternalUrlWithDns(url, { allowLocal: false })

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)
    let html = ''
    try {
      const resp = await proxyFetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ObsidianViz/1.2' },
      })
      if (!resp.ok) {
        res.status(400).json({ error: `网页请求失败 (HTTP ${resp.status})，请检查 URL 是否正确且可访问` })
        return
      }
      html = await resp.text()
    } finally {
      clearTimeout(timeout)
    }

    let textContent = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<nav[\s\S]*?<\/nav>/gi, '')
      .replace(/<footer[\s\S]*?<\/footer>/gi, '')
      .replace(/<header[\s\S]*?<\/header>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 12000)

    const metaDesc = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1]
      || html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i)?.[1]
      || ''
    const ogTitle = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i)?.[1] || ''

    let extraContext = ''
    if (isYouTubeURL(url)) {
      const ytInfo = await fetchYouTubeInfo(url)
      if (ytInfo) {
        extraContext = `\n[视频信息]\n标题: ${ytInfo.title}\n作者: ${ytInfo.author}\n`
      }
      if (textContent.length < 500) {
        textContent = `[这是一个 YouTube 视频页面，网页内容无法直接提取]\n${extraContext}\n${metaDesc ? `描述: ${metaDesc}` : ''}`
      }
    }

    if (textContent.length < 100 && !extraContext) {
      const hint = ogTitle || metaDesc
        ? `页面标题: ${ogTitle}\n描述: ${metaDesc}`
        : '页面内容为空或极少，可能是 JS 渲染的动态页面，服务端无法直接获取'
      res.status(400).json({
        error: `抓取到的内容太少（${textContent.length} 字）。${hint}。建议抓取文章类网页（如博客、文档），而非视频或动态应用页面。`,
      })
      return
    }

    const fullContent = extraContext
      ? `${extraContext}\n\n[网页正文]\n${textContent}`
      : textContent

    const aiRes = await anthropic.messages.create({
      model: config.ai?.model || 'deepseek-v4-pro',
      max_tokens: 4096,
      system: `你是一个专业的知识整理助手。请将以下网页内容整理为结构化的 Obsidian Markdown 笔记。
要求：
1. 提取核心知识点，去除广告和无关内容
2. 生成清晰的层级结构（标题/要点/细节）
3. 在 frontmatter 中生成 tags 和 summary
4. 保持中文输出
5. 如果内容涉及考研 408 或考研数学，标注相关学科

输出格式：直接输出 Markdown 内容（包含 --- frontmatter），不要添加任何解释。`,
      messages: [
        { role: 'user', content: `来源 URL: ${url}\n\n网页内容:\n${fullContent}` },
      ],
    })

    const markdown = aiRes.content[0].type === 'text' ? aiRes.content[0].text : ''
    if (!markdown.trim()) {
      res.status(500).json({ error: 'AI 未返回有效内容，可能是 AI 服务暂时不可用或模型不支持该请求' })
      return
    }

    const urlObj = new URL(url)
    const slug = (ogTitle || urlObj.pathname.split('/').filter(Boolean).pop() || urlObj.hostname.replace(/\./g, '-'))
      .replace(/[^\w\u4e00-\u9fff-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60)
    const fileName = `${slug || 'web-clipping'}.md`
    const folder = targetFolder || 'Web-Clippings'
    const filePath = path.join(folder, fileName)
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, filePath)
    }
    const fullPath = resolvePathInsideRoot(vaultPath, filePath)

    const dir = path.dirname(fullPath)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

    const finalContent = markdown + `\n\n---\n> 来源: [${ogTitle || urlObj.hostname}](${url})\n> 抓取时间: ${new Date().toISOString().split('T')[0]}\n`
    writeFileAtomic(fullPath, finalContent)
    invalidateCache(req.user?.id)

    let tags: string[] = []
    try {
      const fm = matter(finalContent)
      tags = Array.isArray(fm.data.tags) ? fm.data.tags : []
    } catch {
      // ignore
    }

    res.json({
      url,
      filePath,
      title: slug.replace(/-/g, ' '),
      wordCount: finalContent.split(/\s+/).length,
      tags,
      preview: finalContent.slice(0, 500),
    })
  } catch (err: any) {
    console.error('Defuddle error:', err.message)
    const msg = err.message || ''
    const code = err.code || ''
    if (msg.includes('abort') || msg.includes('timeout') || code === 'ETIMEDOUT') {
      res.status(504).json({ error: '请求超时，网页响应时间过长（可能需要代理）' })
    } else if (msg.includes('ECONNREFUSED') || msg.includes('ENOTFOUND') || code === 'ECONNRESET' || code === 'ENETUNREACH' || code === 'EHOSTUNREACH') {
      res.status(502).json({ error: `网络连接失败 (${code || 'unknown'})，请确保服务端可以访问（可能需要代理）` })
    } else if (err.status === 429 || msg.includes('rate') || msg.includes('Rate')) {
      res.status(429).json({ error: 'AI 请求频率过高，请稍后重试' })
    } else {
      res.status(500).json({ error: `网页抓取失败: ${msg}` })
    }
  }
})

// ===== Query (智能合成与知识探索) =====

aiRouter.post('/query', async (req, res) => {
  try {
    if (!anthropic) {
      res.status(503).json({ error: 'AI 服务未配置' })
      return
    }
    const { query, limit: maxResults } = req.body as { query: string; limit?: number }
    if (!query) {
      res.status(400).json({ error: '缺少 query 参数' })
      return
    }

    const notes = getNotes()
    const tokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 0)
    const max = maxResults || 8

    const scored = notes.map(note => {
      let score = 0
      const titleLower = note.title.toLowerCase()
      const contentLower = note.content.toLowerCase()

      for (const token of tokens) {
        if (titleLower.includes(token)) score += 5
        for (const tag of note.tags) {
          if (tag.toLowerCase().includes(token)) {
            score += 3
            break
          }
        }
        if (contentLower.includes(token)) score += 1
      }
      return { note, score }
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).slice(0, max)

    if (scored.length === 0) {
      res.json({ query, results: [], insights: '未找到相关笔记。', relatedTopics: [] })
      return
    }

    const context = scored.map(({ note }) =>
      `## ${note.title}\n标签: ${note.tags.join(', ')}\n${note.content.slice(0, 800)}`
    ).join('\n\n---\n\n')

    const aiRes = await anthropic.messages.create({
      model: config.ai?.model || 'deepseek-v4-pro',
      max_tokens: 2048,
      system: `你是一个知识库查询助手。请基于提供的笔记内容回答用户的查询。
要求：
1. 综合分析相关笔记，给出有价值的洞察
2. 指出知识点之间的联系（特别关注 408 与数学概念的联系）
3. 建议可以进一步学习的方向
4. 保持简洁、有条理

请以 JSON 格式输出：
{
  "insights": "综合分析（200字以内）",
  "relatedTopics": ["相关话题1", "相关话题2", "相关话题3"]
}`,
      messages: [
        { role: 'user', content: `查询: ${query}\n\n相关笔记:\n\n${context}` },
      ],
    })

    const text = aiRes.content[0].type === 'text' ? aiRes.content[0].text : '{}'
    let aiData: any = {}
    try {
      aiData = JSON.parse(text)
    } catch {
      aiData = { insights: text.slice(0, 500), relatedTopics: [] }
    }

    res.json({
      query,
      results: scored.map(({ note, score }) => ({
        path: note.path,
        title: note.title,
        tags: note.tags,
        snippet: note.content.slice(0, 200),
        score,
      })),
      insights: aiData.insights || '',
      relatedTopics: aiData.relatedTopics || [],
    })
  } catch (err: any) {
    console.error('Query error:', err.message)
    res.status(500).json({ error: '查询失败: ' + err.message })
  }
})

// ===== Think (思维画布导图生成) =====

aiRouter.post('/think', async (req, res) => {
  try {
    if (!anthropic) {
      res.status(503).json({ error: 'AI 服务未配置' })
      return
    }
    const { topic, depth } = req.body as { topic: string; depth?: number }
    if (!topic) {
      res.status(400).json({ error: '缺少 topic 参数' })
      return
    }

    const notes = getNotes()
    const maxDepth = depth || 2

    const topicLower = topic.toLowerCase()
    const related = notes
      .filter(n => n.title.toLowerCase().includes(topicLower) || n.content.toLowerCase().includes(topicLower) || n.tags.some(t => t.toLowerCase().includes(topicLower)))
      .slice(0, 5)

    const vaultContext = related.map(n => `${n.title}: ${n.tags.join(', ')}`).join('; ')

    const aiRes = await anthropic.messages.create({
      model: config.ai?.model || 'deepseek-v4-pro',
      max_tokens: 4096,
      system: `你是一个思维导图生成专家。请为给定主题生成结构化的思维导图数据。
要求：
1. 中心是主题本身
2. 第一层是主要分支（3-6个）
3. 第二层是每个分支的子节点（每个分支2-4个）
4. 如果主题与知识库内容相关，融入已有知识点
5. 节点之间可以有关联关系

请严格以 JSON 格式输出（不要 markdown 代码块）：
{
  "center": { "id": "root", "label": "主题", "color": "#E8784E" },
  "branches": [
    {
      "id": "b1",
      "label": "分支名",
      "color": "#7A9B6D",
      "children": [
        { "id": "b1c1", "label": "子节点", "note": "关联笔记路径（如有）" }
      ]
    }
  ],
  "connections": [
    { "from": "b1c1", "to": "b2c1", "label": "关联描述" }
  ],
  "summary": "简要概述（50字以内）"
}`,
      messages: [
        { role: 'user', content: `主题: ${topic}\n展开深度: ${maxDepth}\n知识库相关笔记: ${vaultContext || '无直接相关'}` },
      ],
    })

    const text = aiRes.content[0].type === 'text' ? aiRes.content[0].text : '{}'
    let mindmap: any = {}
    try {
      mindmap = JSON.parse(text)
    } catch {
      mindmap = { center: { id: 'root', label: topic }, branches: [], connections: [], summary: '生成失败' }
    }

    if (mindmap.branches?.length > 0) {
      const canvasNodes: any[] = []
      const canvasEdges: any[] = []
      let x = 400, y = 300

      canvasNodes.push({
        id: mindmap.center?.id || 'root',
        x: x - 100,
        y: y - 30,
        width: 200,
        height: 60,
        text: mindmap.center?.label || topic,
        color: mindmap.center?.color || '#E8784E',
      })

      mindmap.branches.forEach((branch: any, bi: number) => {
        const bx = 100 + bi * 250
        const by = 50
        canvasNodes.push({
          id: branch.id,
          x: bx,
          y: by,
          width: 180,
          height: 50,
          text: branch.label,
          color: branch.color || '#7A9B6D',
        })
        canvasEdges.push({ id: `e-root-${branch.id}`, fromNode: 'root', toNode: branch.id })

        ;(branch.children || []).forEach((child: any, ci: number) => {
          const cx = bx - 40 + ci * 100
          const cy = by + 120
          canvasNodes.push({ id: child.id, x: cx, y: cy, width: 160, height: 40, text: child.label })
          canvasEdges.push({ id: `e-${branch.id}-${child.id}`, fromNode: branch.id, toNode: child.id })
        })
      })

      mindmap.canvas = { nodes: canvasNodes, edges: canvasEdges }
    }

    res.json(mindmap)
  } catch (err: any) {
    console.error('Think error:', err.message)
    res.status(500).json({ error: '思维导图生成失败: ' + err.message })
  }
})

// ===== 启发式分步思维链 AI 辅导 (破题思路引导 / 步骤逻辑挑刺 / 公式定理反查) =====

aiRouter.post('/ai/tutor/step', async (req, res) => {
  try {
    const { mode, questionText, subject, studentSteps, optionsText, provider, model } = req.body as {
      mode: TutorMode
      questionText: string
      subject?: string
      studentSteps?: string
      optionsText?: string
      provider?: any
      model?: string
    }

    if (!questionText) {
      res.status(400).json({ error: '缺少题面内容 (questionText)' })
      return
    }

    if (!mode || !['hint', 'audit', 'formula', 'followup'].includes(mode)) {
      res.status(400).json({ error: '无效辅导模式，支持: hint | audit | formula | followup' })
      return
    }

    const tutorResult = await runStepTutor({
      mode,
      questionText,
      subject,
      studentSteps,
      optionsText,
      provider,
      model,
    })

    res.json(tutorResult)
  } catch (err: any) {
    console.error('AI Tutor Step error:', err.message)
    const summary = summarizeAiError(err)
    res.status(summary.status || 500).json({ error: summary.message })
  }
})


// ===== 多租户聊天会话与历史持久化 (SQLite 关系表 + 物理沙箱双重持久化) =====
aiRouter.get('/ai/conversations', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    // 1. 优先从 SQLite 数据库获取当前用户的全部持久化会话
    let conversations = database.getUserChatConversations(userId)

    // 2. 如果数据库暂无（向后兼容旧文件存储），尝试从沙箱文件加载并自动回填数据库
    if (!conversations || conversations.length === 0) {
      const convPath = getRequestChatConversationsPath(req)
      if (fs.existsSync(convPath)) {
        try {
          const raw = fs.readFileSync(convPath, 'utf-8')
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed) && parsed.length > 0) {
            conversations = parsed
            database.saveUserChatConversations(userId, conversations)
          }
        } catch {}
      }
    }

    res.json({ success: true, conversations: conversations || [] })
  } catch (err: any) {
    console.error('[AI Router] 获取会话历史异常:', err.message)
    res.status(500).json({ error: err.message })
  }
})

aiRouter.post('/ai/conversations', requireAuth, (req, res) => {
  try {
    const { conversations } = req.body as { conversations: any[] }
    if (!Array.isArray(conversations)) {
      res.status(400).json({ error: 'Missing conversations array' })
      return
    }

    const userId = req.user?.id || 'default'

    // 1. 存入 SQLite 数据库 (WAL 模式强持久化，绝不因页面刷新或重启丢失)
    database.saveUserChatConversations(userId, conversations)

    // 2. 双写物理沙箱文件 (做灾备)
    try {
      const convPath = getRequestChatConversationsPath(req)
      fs.mkdirSync(path.dirname(convPath), { recursive: true })
      fs.writeFileSync(convPath, JSON.stringify(conversations.slice(0, 50), null, 2), 'utf-8')
    } catch (e: any) {
      console.warn('[AI Router] 沙箱文件双写告警 (SQLite 已安全持久化):', e.message)
    }

    res.json({ success: true, count: conversations.length })
  } catch (err: any) {
    console.error('[AI Router] 保存会话历史异常:', err.message)
    res.status(500).json({ error: err.message })
  }
})

aiRouter.delete('/ai/conversations/:id', requireAuth, (req, res) => {
  try {
    const id = String(req.params.id || '')
    const userId = req.user?.id || 'default'
    database.deleteChatConversation(userId, id)

    // 同步更新沙箱文件
    try {
      const convPath = getRequestChatConversationsPath(req)
      if (fs.existsSync(convPath)) {
        const raw = fs.readFileSync(convPath, 'utf-8')
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          const updated = parsed.filter((c: any) => c.id !== id)
          fs.writeFileSync(convPath, JSON.stringify(updated, null, 2), 'utf-8')
        }
      }
    } catch {}

    res.json({ success: true, id })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== 考研英语大小作文 AI 智能多维精批与范文升华接口 =====
aiRouter.post('/english/grade-essay', async (req, res) => {
  try {
    const {
      essayText,
      essayType: rawEssayType = 'big_essay',
      examType: rawExamType = 'english_1',
      questionPrompt,
      visualDescription,
      image,
    } = req.body as {
      essayText?: string
      essayType?: 'big_essay' | 'small_essay'
      examType?: 'english_1' | 'english_2'
      questionPrompt?: string
      visualDescription?: string
      image?: string
    }

    const essayType: 'big_essay' | 'small_essay' = rawEssayType === 'small_essay' ? 'small_essay' : 'big_essay'
    const isBig = essayType === 'big_essay'
    const examKey: 'english_1' | 'english_2' = rawExamType === 'english_2' ? 'english_2' : 'english_1'
    const aiTarget = getAiClientForModel()
    const client = aiTarget?.client || anthropic
    const modelName = aiTarget?.model || config.ai?.model || 'deepseek-v4-pro'

    let rawText = essayText?.trim() || ''

    // 如果上传了手写图片，先通过多模态 Vision 提取英文字符
    if (image && typeof image === 'string' && image.length > 50 && client) {
      try {
        let mediaType = 'image/png'
        let base64Data = image
        if (image.includes(';base64,')) {
          const parts = image.split(';base64,')
          mediaType = parts[0].replace('data:', '') || 'image/png'
          base64Data = parts[1]
        }
        const ocrRes = await client.messages.create({
          model: modelName,
          max_tokens: 1500,
          system: '你是一位专业英语答题卡手写体 OCR 识别助手。请完整提取图中考生的英文手写作文全文，不要添加任何额外开场白，保持原汁原味的原生分段与拼写。',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: mediaType,
                    data: base64Data,
                  },
                },
                {
                  type: 'text',
                  text: '请转录图片中考生的英文手写作文文本，保持原始换行与标点：',
                },
              ],
            },
          ],
        })
        const ocrExtracted = (ocrRes.content?.find((b: any) => b.type === 'text') as any)?.text || ''
        if (ocrExtracted.trim().length > 10) {
          rawText = ocrExtracted.trim()
        }
      } catch (ocrErr: any) {
        console.warn('[Essay Grading] 手写图片OCR识别降级:', ocrErr.message)
      }
    }

    const words = rawText.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []
    const wordCount = words.length
    if (!rawText || wordCount < 5) {
      res.status(400).json({ error: '作文字数过少，请至少输入 5 个英文单词或上传清晰的作文图片。' })
      return
    }

    const paragraphs = rawText.split(/\n+/).map((p) => p.trim()).filter(Boolean)
    const sentences = rawText.split(/[.?!]+/).map((s) => s.trim()).filter(Boolean)
    const sentenceCount = sentences.length || 1
    const avgWordsPerSentence = Number((wordCount / sentenceCount).toFixed(1))

    // 官方大纲：小作文 10 分（约100词）；大作文英一 20 分（160~200词）、英二 15 分（约150词）
    const wordRule = getEssayWordCountRule(examKey, essayType)
    const uniqueRatio = wordCount > 0 ? new Set(words.map((w) => w.toLowerCase())).size / wordCount : 0
    const complexCount = sentences.filter((s) =>
      /\b(which|that|who|whom|whose|where|when|why|although|though|even though|whereas|while|because|since|unless|if)\b/i.test(s)
    ).length
    const hasSalutation = /^(dear\s+|to\s+whom|hi\s+|hello\s+|notice\b|announcement\b)/im.test(rawText)
    const hasSignOff = /(yours\s+(sincerely|faithfully|truly)|sincerely|best\s+regards|li\s+ming|student\s+union)/i.test(rawText)

    // 真实规则离线估算分（不硬编码 80% 假分）
    const estimateFallbackRawScore = (): number => {
      if (wordCount < 15) return 0
      let pct = 0.62
      if (wordCount < wordRule.severeUnderMin) pct -= 0.25
      else if (wordCount < wordRule.softUnderMin) pct -= 0.1
      else if (wordCount >= wordRule.officialMin && wordCount <= wordRule.officialMax) pct += 0.08
      if (uniqueRatio >= 0.55) pct += 0.06
      if (complexCount / sentenceCount >= 0.35) pct += 0.06
      if (!isBig) {
        if (!hasSalutation) pct -= 0.1
        if (!hasSignOff) pct -= 0.1
        if (paragraphs.length >= 3) pct += 0.04
      } else {
        if (paragraphs.length === 3 || paragraphs.length === 4) pct += 0.05
        else if (paragraphs.length <= 1) pct -= 0.15
      }
      const clampedPct = Math.max(0.15, Math.min(0.82, pct))
      const raw = clampedPct * getEssayMaxScore(examKey, essayType)
      return wordCount < wordRule.severeUnderMin
        ? Math.min(raw, getEssayMaxScore(examKey, essayType) * 0.55)
        : raw
    }

    const fallbackNorm = normalizeEssayScore(estimateFallbackRawScore(), examKey, essayType)
    const fallbackDiagList: Array<{ original: string; corrected: string; errorType: string; explanation: string }> = []
    if (!isBig && !hasSalutation) {
      fallbackDiagList.push({
        original: paragraphs[0] || '',
        corrected: `Dear Sir or Madam,\n\n${paragraphs[0] || ''}`,
        errorType: 'A节应用文格式缺失',
        explanation: '小作文缺少规范英文称呼（如 Dear Paul, / Dear Sir or Madam, / Notice），按大纲属于文体格式失分项。',
      })
    }
    if (!isBig && !hasSignOff) {
      fallbackDiagList.push({
        original: paragraphs[paragraphs.length - 1] || '',
        corrected: `${paragraphs[paragraphs.length - 1] || ''}\n\nYours sincerely,\nLi Ming`,
        errorType: 'A节应用文落款缺失',
        explanation: '小作文缺少礼貌落款与规定署名（书信按试卷要求须用 Li Ming，切勿写个人真实姓名）。',
      })
    }
    if (wordCount < wordRule.softUnderMin) {
      fallbackDiagList.push({
        original: `当前作答总词数：${wordCount} 词`,
        corrected: `建议扩充至 ${wordRule.label}`,
        errorType: '大纲词数不足提示',
        explanation: `官方《考试大纲》对本节要求为 ${wordRule.label}（标点符号不计入），当前词数偏少，已按评分原则酌情降分。`,
      })
    }

    const lenDimScore =
      wordCount < 15
        ? 5
        : wordCount < wordRule.severeUnderMin
          ? 42
          : wordCount < wordRule.softUnderMin
            ? 68
            : wordCount <= wordRule.softOverMax
              ? 90
              : 84

    // 真实降级兜底结构，确保 AI 未连通或超时时仍给出现实、客观、不误导考生的规则报告
    let evaluation: Record<string, any> = {
      extractedText: rawText,
      totalScore: fallbackNorm.score,
      maxScore: fallbackNorm.maxScore,
      tier: fallbackNorm.tierLabel,
      essayType,
      examType: examKey,
      wordCountRule: wordRule.label,
      gradingSource: 'rule_fallback',
      wordCount,
      avgWordsPerSentence,
      dimensions: isBig
        ? [
            {
              dimension: '题旨切合与图画/图表要点阐述',
              score: lenDimScore,
              comment: `当前共 ${wordCount} 词（B节大纲要求 ${wordRule.label}）。离线规则引擎无法进行语义审题，请检查是否完整涵盖描述、阐释与评论三要点。`,
            },
            {
              dimension: '词汇多样性与高级表达',
              score: Math.max(25, Math.min(90, Math.round(uniqueRatio * 105))),
              comment: `词汇丰富度约 ${(uniqueRatio * 100).toFixed(0)}%，建议避免重复初级形容词与动词。`,
            },
            {
              dimension: '语法复杂度与语言准确性',
              score: Math.max(25, Math.min(90, Math.round((complexCount / sentenceCount) * 65 + 45))),
              comment: `复合句占比 ${Math.round((complexCount / sentenceCount) * 100)}%，平均句长 ${avgWordsPerSentence} 词。`,
            },
            {
              dimension: '篇章结构与逻辑衔接',
              score: paragraphs.length === 3 || paragraphs.length === 4 ? 86 : paragraphs.length === 2 ? 72 : 45,
              comment: `当前共 ${paragraphs.length} 段。大作文建议采用清晰的三段式论述结构。`,
            },
          ]
        : [
            {
              dimension: '内容要点覆盖度',
              score: lenDimScore,
              comment: `当前共 ${wordCount} 词（A节大纲要求 ${wordRule.label}）。离线规则引擎已按词数规范度进行校验，请核对题目要点是否全部写齐。`,
            },
            {
              dimension: '文体格式与语体恰当性',
              score: hasSalutation && hasSignOff ? 88 : hasSalutation || hasSignOff ? 64 : 40,
              comment: `${hasSalutation ? '✓ 已含称呼/标题' : '✗ 缺称呼/标题'}；${hasSignOff ? '✓ 已含落款署名' : '✗ 缺规范落款'}。`,
            },
            {
              dimension: '语言准确性与语法规范',
              score: Math.max(25, Math.min(88, Math.round((complexCount / sentenceCount) * 45 + 56))),
              comment: `平均句长 ${avgWordsPerSentence} 词。小作文重点在于语法零低级失误与句意准确。`,
            },
            {
              dimension: '篇章组织与连贯衔接',
              score: paragraphs.length >= 3 && paragraphs.length <= 6 ? 85 : paragraphs.length === 2 ? 76 : 48,
              comment: `当前共 ${paragraphs.length} 段，建议使用首段点明写信目的、中段分点阐述、末段礼貌收尾的书信结构。`,
            },
          ],
      sentenceDiagnostics: fallbackDiagList,
      sparkleUpgrades: [],
      polishedVersion: '',
      translation: '',
      flashcardsVocab: [],
    }

    if (client && wordCount >= 15) {
      try {
        const promptHeader = questionPrompt
          ? `【真题题目与指令】：\n"""\n${questionPrompt}\n"""\n`
          : ''
        const visualBlock = visualDescription
          ? `【图画/图表核心要素与任务要点（必须逐条核查考生是否覆盖）】：\n"""\n${visualDescription}\n"""\n`
          : ''

        const dimensionSchemaPrompt = isBig
          ? `    { "dimension": "题旨切合与图画/图表要点阐述", "score": 85, "comment": "逐项核查描述、阐释、评论及核心图画/图表要点是否写全写准" },
    { "dimension": "词汇多样性与高级表达", "score": 82, "comment": "详细考评词汇丰富度、搭配地道性与高级词运用" },
    { "dimension": "语法复杂度与语言准确性", "score": 80, "comment": "详细考评从句丰富度及语法错误对交际理解的影响" },
    { "dimension": "篇章结构与逻辑衔接", "score": 86, "comment": "详细考评段落层次与显性/隐性衔接手段" }`
          : `    { "dimension": "内容要点覆盖度", "score": 85, "comment": "逐项核查题目要求要点是否全部覆盖、有无偏题漏点或照抄指导语整句" },
    { "dimension": "文体格式与语体恰当性", "score": 88, "comment": "核查称呼、正文、落款格式及 Li Ming 署名要求，评估正式/半正式语体是否得体" },
    { "dimension": "语言准确性与语法规范", "score": 82, "comment": "评估句法拼写准确度（A节重在表意准确自然，不强求过度堆砌长难句）" },
    { "dimension": "篇章组织与连贯衔接", "score": 84, "comment": "评估书信/告示分段结构与衔接自然度" }`

        const exampleScore = isBig ? (examKey === 'english_2' ? 11.5 : 15) : 7.5
        const exampleTier = getEssayTierForScore(exampleScore, examKey, essayType)

        const prompt = `你是一位拥有二十年考研英语一与英语二全国统考阅卷经验的官方阅卷组大组长。
请严格依照下方《考试大纲》写作评分标准原文，先根据内容和语言确定档次（第五档最高，第一档最低非零档，零档为 0 分），再在档内给出 0.5 分粒度的客观得分，严禁随意给虚高分或混淆档次。

【作文类型】：${examKey === 'english_2' ? '英语二' : '英语一'}${isBig ? ` B节大作文（满分 ${wordRule.label ? `${fallbackNorm.maxScore} 分，大纲词数要求：${wordRule.label}` : fallbackNorm.maxScore}）` : ` A节小作文（应用文，满分 10 分，大纲词数要求：${wordRule.label}）`}
【考生实际词数】：${wordCount} 词（标点符号不计算在内；若明显偏离大纲词数要求，须按“文章长度不符合要求的，酌情扣分”原则扣分）

【官方写作评分标准】：
${formatRubricForPrompt(examKey, essayType)}
${promptHeader}${visualBlock}
【考生提交的作文全文】：
"""
${rawText}
"""

【阅卷踩分与 JSON 输出规范】：
1. ${isBig ? 'B节大作文须重点核查图画寓意/图表数据要点是否描述准确、解释与评论是否充分、语法与词汇多样性是否达到对应档次要求。' : 'A节小作文须重点核查应用文各内容要点是否齐全、称呼/落款格式与署名（如须用 Li Ming）是否正确、语体是否符合目标读者、是否生硬照抄 Directions 整句。'}
2. 请输出且仅输出纯 JSON 格式对象，严禁包含任何前缀、后缀或 Markdown 解释：
{
  "totalScore": ${exampleScore},
  "maxScore": ${fallbackNorm.maxScore},
  "tier": "${exampleTier.tier} (${exampleTier.range}分)",
  "wordCount": ${wordCount},
  "avgWordsPerSentence": ${avgWordsPerSentence},
  "dimensions": [
${dimensionSchemaPrompt}
  ],
  "sentenceDiagnostics": [
    {
      "original": "必须精准摘自考生原文的有语法、拼写、搭配或格式问题的句子",
      "corrected": "修改后的规范表达",
      "errorType": "主谓不一致 / 时态误用 / 介词搭配不当 / 冠词缺失 / 格式或语体不妥",
      "explanation": "详细原因与大纲采分点拨"
    }
  ],
  "sparkleUpgrades": [
    {
      "original": "必须精准摘自考生原文的较平淡表达或句子",
      "upgrade": "${isBig ? '替换为适合B节议论文的高分闪光表达（倒装/强调/分词/无灵主语等）' : '替换为适合A节应用文的自然得体书面高分表达（礼貌委婉、搭配精准，切忌浮夸空洞）'}",
      "reason": "升级原理解析与提分要点"
    }
  ],
  "polishedVersion": "严格保留考生原立意并补齐题目全部要点的考研第五档满分示范全文（严格控制在 ${wordRule.label} 范围内）",
  "translation": "润色第五档范文对应的地道中文参考译文",
  "flashcardsVocab": [
    { "word": "本主题高分核心词或短语", "meaning": "中文释义" }
  ]
}`

        const aiRes = await client.messages.create({
          model: modelName,
          max_tokens: 3500,
          system: '你是一位极其严谨的全国统考考研英语阅卷组长，严格遵守《考试大纲》“第五档最高、第一档最低、零档0分”及A/B两节差异化侧重点，只输出纯 JSON。',
          messages: [{ role: 'user', content: prompt }],
        })

        const content = aiRes.content
        let text = ''
        if (Array.isArray(content)) {
          text = content
            .filter((b: any) => b?.type === 'text' && typeof b.text === 'string')
            .map((b: any) => b.text)
            .join('\n')
        } else if (typeof content === 'string') {
          text = content
        }
        const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim()
        const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
        const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : cleaned)
        if (parsed && typeof parsed.totalScore === 'number') {
          const calibrated = normalizeEssayScore(parsed.totalScore, examKey, essayType)
          evaluation = {
            ...evaluation,
            ...parsed,
            extractedText: rawText,
            totalScore: calibrated.score,
            maxScore: calibrated.maxScore,
            tier: calibrated.tierLabel,
            essayType,
            examType: examKey,
            wordCountRule: wordRule.label,
            gradingSource: 'ai',
            wordCount,
            avgWordsPerSentence,
          }
        }
      } catch (aiErr: any) {
        console.warn('[Essay Grading] AI 评分异常，已切换客观规则估算兜底:', aiErr.message)
      }
    }

    res.json(evaluation)
  } catch (err: any) {
    console.error('[Essay Grading Error]', err)
    res.status(500).json({ error: err.message || '作文批改服务异常' })
  }
})

// ===== 考研复试专业课 AI 模拟导师追问 =====
aiRouter.post('/ai/retest-interview', async (req, res) => {
  try {
    const {
      questionTitle,
      subject = '计算机专业课',
      standardPoints = [],
      history = [],
      candidateAnswer = '',
      round = 1,
      followUpScripts = [],
    } = req.body as {
      questionTitle?: string
      subject?: string
      standardPoints?: string[]
      history?: Array<{ role: 'interviewer' | 'candidate'; content: string }>
      candidateAnswer?: string
      round?: number
      followUpScripts?: string[]
    }

    if (!questionTitle || !candidateAnswer.trim()) {
      res.status(400).json({ error: '请输入你的口头回答后再提交给模拟导师' })
      return
    }

    const answerLower = candidateAnswer.trim().toLowerCase()
    const matchedPoints = standardPoints.filter((pt) => {
      const tokens = pt
        .replace(/[（）()，,。.、：:]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 2)
      return tokens.some((tk) => answerLower.includes(tk.toLowerCase()))
    })
    const missedPoints = standardPoints.filter((pt) => !matchedPoints.includes(pt))

    const fallbackFollowUp =
      followUpScripts[Math.min(Math.max(0, round - 1), Math.max(0, followUpScripts.length - 1))] ||
      (round === 1
        ? `你刚才提到了核心概念，如果把它放到高并发或工程实际场景中，最容易出现的瓶颈或边界条件是什么？`
        : round === 2
        ? `那在时间复杂度和空间复杂度（或硬件成本）之间，你会怎么做权衡取舍？有没有替代方案？`
        : `最后一个追问：如果让你在本科毕设或工程项目里验证刚才的结论，你会怎么设计实验对比指标？`)

    let result = {
      mode: 'local' as 'ai' | 'local',
      feedback:
        matchedPoints.length > 0
          ? `回答思路清晰，已命中关键点：${matchedPoints.slice(0, 3).join('；')}。${
              missedPoints.length > 0 ? `建议补充：${missedPoints[0]}。` : '核心要点覆盖较完整！'
            }`
          : `回答偏概括，建议先给出定义或结论，再展开底层机制。${
              missedPoints.length > 0 ? `参考补充要点：${missedPoints.slice(0, 2).join('；')}。` : ''
            }`,
      scoreDelta: matchedPoints.length >= 2 ? 2 : matchedPoints.length === 1 ? 1 : 0,
      followUpQuestion: round >= 3 ? '' : fallbackFollowUp,
      hint: missedPoints[0] || '注意用“结论先行 + 底层原理 + 对比场景”三段式口头作答。',
      finished: round >= 3,
    }

    if (anthropic) {
      try {
        const prompt = `你是一位985高校计算机/理工科考研复试主考导师，正在进行第 ${round} 轮（共3轮）面试压力追问。
【考察科目】：${subject}
【原题】：${questionTitle}
【参考踩分要点】：${standardPoints.join('；')}
【历史对话】：${history.map((h) => `${h.role === 'interviewer' ? '导师' : '考生'}: ${h.content}`).join('\n')}
【考生本轮回答】：${candidateAnswer}

请严格返回 JSON（不要 Markdown 代码块）：
{
  "feedback": "80字以内的犀利点评（指出回答亮点+漏掉的底层细节）",
  "scoreDelta": 0或1或2,
  "followUpQuestion": "${round >= 3 ? '' : '基于考生回答的1个由浅入深的追问，不超过45字'}",
  "hint": "给考生的1句回答提示（30字以内）"
}`

        const aiRes = await anthropic.messages.create({
          model: config.ai?.model || 'deepseek-v4-pro',
          max_tokens: 600,
          system: '你是高校考研复试面试官，只返回严格 JSON。',
          messages: [{ role: 'user', content: prompt }],
        })

        const textBlock = Array.isArray(aiRes.content)
          ? (aiRes.content.find((b: any) => b.type === 'text') as any)?.text || ''
          : ''
        const cleaned = textBlock.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim()
        const parsed = JSON.parse(cleaned)
        if (parsed && typeof parsed.feedback === 'string') {
          result = {
            mode: 'ai',
            feedback: parsed.feedback,
            scoreDelta: typeof parsed.scoreDelta === 'number' ? parsed.scoreDelta : result.scoreDelta,
            followUpQuestion: round >= 3 ? '' : String(parsed.followUpQuestion || fallbackFollowUp),
            hint: String(parsed.hint || result.hint),
            finished: round >= 3,
          }
        }
      } catch (aiErr: any) {
        console.warn('[Retest Interview] AI 追问降级至本地导师脚本:', aiErr?.message)
      }
    }

    res.json(result)
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '复试模拟导师服务异常' })
  }
})

// ===== 费曼学习法：针对考生「我的理解」提出 1~2 个精准逻辑漏洞追问 =====
aiRouter.post('/ai/feynman-probe', async (req, res) => {
  try {
    const { noteTitle, myUnderstanding } = req.body as {
      noteTitle?: string
      myUnderstanding?: string
    }
    const title = String(noteTitle || '当前考点').trim()
    const understanding = String(myUnderstanding || '').trim()

    if (!understanding || understanding.length < 6) {
      res.json({
        mode: 'fallback',
        probes: [
          `请先尝试用自己的话写出「${title}」的核心前提条件与适用边界，不看书你能讲清它解决什么问题吗？`,
          `如果考试把「${title}」的一个关键限制条件去掉，原来的结论还成立吗？`,
        ],
      })
      return
    }

    const aiTarget = getAiClientForModel()
    const client = aiTarget?.client || anthropic
    let probes: string[] = [
      `你的理解提到了核心结论，但如果命题人修改「${title}」的边界条件，你的推导哪一步会最先失效？`,
      `能否举出一个符合你上述描述、但在考场上容易误判的反例？`,
    ]
    let mode: 'ai' | 'fallback' = 'fallback'

    if (client) {
      try {
        const prompt = `你是一位严格遵循费曼学习法的考研教研导师。考生正在用自己的话复述考点「${title}」。
请不要夸奖、不要长篇讲课，只针对考生表述中的逻辑跳跃、遗漏的前提条件或模糊概念，精准提出 1~2 个追问问题，逼出盲区。
严格返回 JSON（不要 Markdown 代码块）：
{"probes": ["追问1（不超过50字）", "追问2（不超过50字）"]}

【考生的理解】：
${understanding.slice(0, 1200)}`
        const aiRes: any = await client.messages.create({
          model: aiTarget?.model || config.ai?.model || 'deepseek-v4-pro',
          max_tokens: 400,
          system: '只输出纯 JSON。',
          messages: [{ role: 'user', content: prompt }],
        })
        const rawText = Array.isArray(aiRes.content)
          ? (aiRes.content.find((b: any) => b.type === 'text')?.text || '')
          : String(aiRes.content || '')
        const cleaned = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim()
        const parsed = JSON.parse(cleaned)
        if (Array.isArray(parsed?.probes) && parsed.probes.length > 0) {
          probes = parsed.probes.map((p: any) => String(p).trim()).filter(Boolean).slice(0, 2)
          mode = 'ai'
        }
      } catch (err: any) {
        console.warn('[Feynman probe fallback]:', err?.message)
      }
    }

    res.json({ mode, probes })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '费曼追问生成失败' })
  }
})

const englishTranslateLimiter = createMemoryRateLimiter({
  windowMs: 60 * 1000,
  max: 30,
  keyPrefix: 'english-translate',
  message: '全文译文请求过于频繁，请稍后再试',
})

/**
 * 考研英语真题全文/逐段双语译文生成与共享持久化缓存接口
 * POST /api/english/translate-passage
 */
aiRouter.post('/english/translate-passage', requireAuth, englishTranslateLimiter, async (req, res) => {
  try {
    const rawList = req.body?.paragraphs
    if (!Array.isArray(rawList) || rawList.length === 0) {
      res.status(400).json({ error: '缺少待翻译段落列表 (paragraphs)', code: 'BAD_REQUEST' })
      return
    }
    if (rawList.length > 40) {
      res.status(400).json({ error: '单次最多翻译 40 个段落', code: 'TOO_MANY_PARAGRAPHS' })
      return
    }

    const paragraphs = rawList.map((item: unknown) => String(item || '').slice(0, 4000))
    const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0)
    if (totalChars > 25000) {
      res.status(400).json({ error: '单次待翻译文本总长度超出 25000 字符限制', code: 'TEXT_TOO_LONG' })
      return
    }

    const data = await translateEnglishParagraphs(paragraphs)
    res.json(data)
  } catch (err: any) {
    const status = typeof err?.status === 'number' ? err.status : 500
    res.status(status).json({
      error: err?.message || '英文译文生成失败，请稍后重试',
      code: err?.code || 'TRANSLATION_FAILED',
    })
  }
})

import fs from 'fs'
import path from 'path'
import {
  config,
  anthropic,
  getAiClientForModel,
  resolveDefaultBuiltinAiConfig,
} from '../context.js'
import { OpenAICompatibleClient, type AiClient } from '../ai-client.js'
import {
  formatRubricForPrompt,
  getEssayMaxScore,
  getEssayTierForScore,
  getEssayWordCountRule,
  normalizeEssayScore,
  type EssayExamType,
} from '../../shared/data/englishEssays.js'

export interface OcrCleanResult {
  text: string
  wordCount: number
  removedNoiseLines: number
  chineseCharRatio: number
  gibberishRatio: number
  warnings: string[]
  confidence: 'high' | 'medium' | 'low'
}

export interface EssayOcrResult {
  extractedText: string
  wordCount: number
  removedNoiseLines: number
  uncertainWords: string[]
  warnings: string[]
  confidence: 'high' | 'medium' | 'low'
  modelUsed: string
}

export interface VisionTarget {
  client: AiClient
  model: string
  label: string
  baseURL?: string
}

export interface GradingTarget {
  client: AiClient
  model: string
  source: string
  baseURL?: string
}

export type TopicRelevance = 'on_topic' | 'partially_off_topic' | 'off_topic'

export interface TaskPointCheckItem {
  point: string
  covered: boolean
  note: string
}

export function isVisionCapableModel(modelName?: string, baseURL?: string): boolean {
  const m = String(modelName || '').toLowerCase()
  const u = String(baseURL || '').toLowerCase()
  if (u.includes('127.0.0.1:18765') || u.includes('localhost:18765') || u.includes('googleapis.com')) {
    return true
  }
  if (m.includes('deepseek') || u.includes('deepseek.com')) {
    return false
  }
  if (
    /(gemini|gpt-4|gpt-5|gpt-6|o1|o3|o4|claude-3|claude-4|claude-5|claude-sonnet-4|claude-opus-4|qwen.*vl|glm-4v|vision|llava|minicpm-v)/i.test(
      m
    )
  ) {
    return true
  }
  return false
}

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
    } catch {
      // ignore secret fallback read failure
    }
  }
  const bridgeURL =
    config.localAgents?.antigravityBridgeURL ||
    process.env.ANTIGRAVITY_BRIDGE_URL ||
    'http://127.0.0.1:18765'
  return { bridgeToken, bridgeURL }
}

/**
 * 解析支持多模态视觉识图的模型通道，严禁将图片发送给纯文本模型（如 DeepSeek）
 */
export function resolveVisionTarget(): VisionTarget | null {
  const { bridgeToken, bridgeURL } = resolveAntigravityBridgeCredentials()
  const builtinCfg = resolveDefaultBuiltinAiConfig(config)

  if (bridgeToken) {
    const candidateModel =
      builtinCfg.provider === 'antigravity' &&
      builtinCfg.model &&
      !/deepseek/i.test(builtinCfg.model)
        ? builtinCfg.model
        : 'gemini-4-hydrogen-medium'
    return {
      client: new OpenAICompatibleClient(bridgeToken, bridgeURL),
      model: candidateModel,
      label: `antigravity:${candidateModel}`,
      baseURL: bridgeURL,
    }
  }

  const primary = getAiClientForModel()
  if (primary) {
    const primaryUrl = primary.endpoint?.baseURL || config.ai?.baseURL
    if (isVisionCapableModel(primary.model, primaryUrl)) {
      return {
        client: primary.client,
        model: primary.model,
        label: primary.model,
        baseURL: primaryUrl,
      }
    }
  } else if (anthropic) {
    const fallbackModel = config.ai?.model || ''
    if (isVisionCapableModel(fallbackModel, config.ai?.baseURL)) {
      return {
        client: anthropic,
        model: fallbackModel,
        label: fallbackModel || 'default-vision',
        baseURL: config.ai?.baseURL,
      }
    }
  }

  const endpoints = config.ai?.endpoints || []
  for (const ep of endpoints) {
    if (!ep.apiKey || !ep.baseURL) continue
    const candidates = [ep.defaultModel, ...(ep.models || [])].filter(
      (m): m is string => typeof m === 'string' && m.trim().length > 0
    )
    for (const m of candidates) {
      if (isVisionCapableModel(m, ep.baseURL)) {
        const target = getAiClientForModel(m, ep.id)
        if (target) {
          return {
            client: target.client,
            model: target.model,
            label: `${ep.name || ep.id}:${target.model}`,
            baseURL: ep.baseURL,
          }
        }
      }
    }
  }

  return null
}

/**
 * 解析按优先级排列的高质量作文批改通道（主通道异常时无缝切备用通道）
 */
export function resolveGradingTargets(): GradingTarget[] {
  const targets: GradingTarget[] = []
  const seenKeys = new Set<string>()

  const pushUnique = (item: GradingTarget | null | undefined) => {
    if (!item || !item.client || !item.model) return
    const key = `${(item.baseURL || '').replace(/\/+$/, '')}::${item.model}`
    if (seenKeys.has(key)) return
    seenKeys.add(key)
    targets.push(item)
  }

  const builtinCfg = resolveDefaultBuiltinAiConfig(config)
  const { bridgeToken, bridgeURL } = resolveAntigravityBridgeCredentials()
  if (builtinCfg.provider === 'antigravity' && bridgeToken) {
    pushUnique({
      client: new OpenAICompatibleClient(bridgeToken, bridgeURL),
      model: builtinCfg.model || 'gemini-4-hydrogen-medium',
      source: 'antigravity-bridge',
      baseURL: bridgeURL,
    })
  }

  const primary = getAiClientForModel()
  if (primary) {
    pushUnique({
      client: primary.client,
      model: primary.model,
      source: primary.endpoint?.name || 'cloud-ai',
      baseURL: primary.endpoint?.baseURL || config.ai?.baseURL,
    })
  } else if (anthropic) {
    pushUnique({
      client: anthropic,
      model: config.ai?.model || 'deepseek-v4-pro',
      source: 'anthropic-default',
      baseURL: config.ai?.baseURL,
    })
  }

  if (bridgeToken && builtinCfg.provider !== 'antigravity') {
    pushUnique({
      client: new OpenAICompatibleClient(bridgeToken, bridgeURL),
      model: 'gemini-4-hydrogen-medium',
      source: 'antigravity-bridge-fallback',
      baseURL: bridgeURL,
    })
  }

  return targets.slice(0, 2)
}

const PRINTED_TEMPLATE_LINE_REGEX =
  /^(?:directions\s*[:：]?|part\s+[ab]\b|section\s+[ivx]+\b|writing\b|write\s+an\s+essay|you\s+should\s+write\s+(?:about|at\s+least|no\s+less)|答题卡|请勿在|装订线|密封线|考\s*生|姓\s*名|准考证|题\s*号|得\s*分|评卷人|参考范文|注意事项|第\s*\d+\s*页|非选择题|贴条形码|请在各题目|满分\s*\d+\s*分)/i

const CHATTER_LINE_REGEX =
  /^(?:here\s+is\s+(?:the\s+)?(?:transcribed|extracted|recognized|handwritten).*|below\s+is\s+(?:the\s+)?(?:transcribed|extracted|essay).*|以下是.*(?:识别|转录|提取).*|识别结果如下[:：]?|转录内容如下[:：]?|手写作文(?:正文|全文)?如下[:：]?|原文如下[:：]?|note\s*[:：]|注[:：]|以上为.*(?:识别|转录).*|如有字迹不清.*)/i

const PURE_SYMBOL_OR_PAGE_REGEX = /^[\s\d._\-=*~|\\/—–•·•()[\]{}<>#:：,;!?]+$/

/**
 * 纯函数清洗 OCR 识别出的英文作文文本：
 * - 剥离 <think>、Markdown 围栏与 AI 开场白/结语
 * - 剔除印刷题干、答题卡模板行、纯中文说明行与乱码符号行
 * - 合并纸张行尾连字符断词与句中硬折行，完整保留原始段落结构与真实拼写
 */
export function cleanEssayOcrText(raw: string): OcrCleanResult {
  let working = String(raw || '').replace(/\r\n?/g, '\n').trim()
  working = working.replace(/<think>[\s\S]*?<\/think>/gi, '')
  working = working.replace(/<think>[\s\S]*$/gi, '')
  working = working.replace(/^\s*```[a-zA-Z0-9_-]*\s*$/gm, '').replace(/^```(?:json|text|markdown|md)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim()

  const rawLines = working.split('\n')
  const keptLines: string[] = []
  let removedNoiseLines = 0

  for (const rawLine of rawLines) {
    const line = rawLine.replace(/[ \t]+/g, ' ').trim()
    if (!line) {
      if (keptLines.length > 0 && keptLines[keptLines.length - 1] !== '') {
        keptLines.push('')
      }
      continue
    }

    if (CHATTER_LINE_REGEX.test(line)) {
      removedNoiseLines++
      continue
    }

    if (PRINTED_TEMPLATE_LINE_REGEX.test(line)) {
      removedNoiseLines++
      continue
    }

    const asciiLetters = (line.match(/[A-Za-z]/g) || []).length
    const chineseChars = (line.match(/[\u4e00-\u9fff]/g) || []).length
    const nonSpaceLen = line.replace(/\s+/g, '').length

    if (PURE_SYMBOL_OR_PAGE_REGEX.test(line) && asciiLetters < 2) {
      removedNoiseLines++
      continue
    }

    if (nonSpaceLen > 0 && chineseChars / nonSpaceLen >= 0.5 && asciiLetters < 6) {
      removedNoiseLines++
      continue
    }

    const normalChars = (
      line.match(/[\x20-\x7e\u4e00-\u9fff，。！？；：“”‘’（）【】《》、—…·]/g) || []
    ).length
    if (nonSpaceLen >= 3 && (nonSpaceLen - normalChars) / nonSpaceLen > 0.35) {
      removedNoiseLines++
      continue
    }

    const strippedLine = line.replace(/^(?:\[\d+\]|\(\d+\)|[①-⑳]|\d{1,2}\s*[|、])\s*/, '').trim()
    if (!strippedLine) {
      removedNoiseLines++
      continue
    }
    keptLines.push(strippedLine)
  }

  while (keptLines.length > 0 && keptLines[0] === '') keptLines.shift()
  while (keptLines.length > 0 && keptLines[keptLines.length - 1] === '') keptLines.pop()

  let preJoined = keptLines.join('\n').replace(/([A-Za-z]{2,})-\s*\n\s*([a-z]{2,})/g, '$1$2')
  const rawParagraphBlocks = preJoined.split(/\n{2,}/)
  const rebuiltParagraphs: string[] = []

  for (const block of rawParagraphBlocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    if (lines.length === 0) continue

    let current = lines[0]
    for (let i = 1; i < lines.length; i++) {
      const nextLine = lines[i]
      const endsWithSentencePunct = /[.!?]["'”’)]?$/.test(current)
      const isSalutationOrSign =
        /^(?:dear\s+|to\s+whom|hi\s+|hello\s+|notice\b|announcement\b|yours\s+|sincerely\b|best\s+regards|li\s+ming\b|student\s+union\b)/i.test(
          current
        ) || /^(?:yours\s+|sincerely\b|best\s+regards|li\s+ming\b|student\s+union\b)/i.test(nextLine)

      if (!endsWithSentencePunct && !isSalutationOrSign && /^[a-z,;:.!?)]/.test(nextLine)) {
        current = `${current} ${nextLine}`
      } else {
        rebuiltParagraphs.push(current)
        current = nextLine
      }
    }
    rebuiltParagraphs.push(current)
  }

  const text = rebuiltParagraphs
    .join('\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const words = text.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []
  const wordCount = words.length
  const totalNonSpace = text.replace(/\s+/g, '').length || 1
  const residualChinese = (text.match(/[\u4e00-\u9fff]/g) || []).length
  const residualNormal = (
    text.match(/[\x20-\x7e\u4e00-\u9fff，。！？；：“”‘’（）【】《》、—…·]/g) || []
  ).length
  const chineseCharRatio = Number((residualChinese / totalNonSpace).toFixed(3))
  const gibberishRatio = Number(((totalNonSpace - residualNormal) / totalNonSpace).toFixed(3))

  const warnings: string[] = []
  if (removedNoiseLines > 0) {
    warnings.push(`已自动过滤 ${removedNoiseLines} 行试卷印刷题干、页码或非正文干扰字符`)
  }
  if (chineseCharRatio > 0.04) {
    warnings.push('识别结果仍包含少量中文批注/标记，请批改前手动核对删除')
  }
  if (gibberishRatio > 0.05) {
    warnings.push('检测到少数非常规符号，建议对照原图微调识别文本')
  }

  let confidence: 'high' | 'medium' | 'low' = 'high'
  if (wordCount < 25 || chineseCharRatio > 0.15 || gibberishRatio > 0.1) {
    confidence = 'low'
  } else if (wordCount < 60 || removedNoiseLines >= 5 || chineseCharRatio > 0.04) {
    confidence = 'medium'
  }

  return {
    text,
    wordCount,
    removedNoiseLines,
    chineseCharRatio,
    gibberishRatio,
    warnings,
    confidence,
  }
}

/**
 * 健壮抽取模型返回文本中的最外层 JSON 对象（自动剥离思考链、围栏和尾逗号）
 */
export function extractJsonObjectFromModelOutput(raw: string): Record<string, any> | null {
  if (!raw || typeof raw !== 'string') return null
  let cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<think>[\s\S]*$/gi, '')
    .replace(/```(?:json)?\s*/gi, '')
    .replace(/```/g, '')
    .trim()

  const startIdx = cleaned.indexOf('{')
  if (startIdx < 0) return null

  let depth = 0
  let inString = false
  let escaped = false
  let endIdx = -1

  for (let i = startIdx; i < cleaned.length; i++) {
    const ch = cleaned[i]
    if (escaped) {
      escaped = false
      continue
    }
    if (ch === '\\') {
      escaped = true
      continue
    }
    if (ch === '"') {
      inString = !inString
      continue
    }
    if (!inString) {
      if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) {
          endIdx = i
          break
        }
      }
    }
  }

  const slice = endIdx > startIdx ? cleaned.slice(startIdx, endIdx + 1) : cleaned.slice(startIdx)
  try {
    return JSON.parse(slice)
  } catch {
    try {
      const withoutTrailingCommas = slice.replace(/,\s*([}\]])/g, '$1')
      return JSON.parse(withoutTrailingCommas)
    } catch {
      return null
    }
  }
}

function extractResponseText(content: any): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content
      .filter((b: any) => b?.type === 'text' && typeof b.text === 'string')
      .map((b: any) => b.text)
      .join('\n')
  }
  return ''
}

/**
 * 专用手写英文作文高精度 OCR 转录
 */
export async function runEssayOcr(image: string): Promise<EssayOcrResult> {
  if (!image || typeof image !== 'string' || image.length < 60) {
    throw new Error('请上传清晰的有效手写作文图片。')
  }
  if (image.length > 18 * 1024 * 1024) {
    throw new Error('上传图片体积过大，请裁剪或压缩后再识别。')
  }

  let mediaType = 'image/jpeg'
  let base64Data = image
  const match = image.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/s)
  if (match) {
    mediaType = match[1]
    base64Data = match[2]
  } else if (image.includes(';base64,')) {
    const parts = image.split(';base64,')
    mediaType = parts[0].replace('data:', '') || 'image/jpeg'
    base64Data = parts[1]
  }

  if (!base64Data || base64Data.length < 40) {
    throw new Error('图片编码异常，无法读取图片内容。')
  }

  const visionTarget = resolveVisionTarget()
  if (!visionTarget) {
    throw new Error(
      '当前未连接支持看图识别的多模态视觉模型（纯文本模型无法直接识图）。请检查视觉通道或切至文字输入模式。'
    )
  }

  const ocrSystemPrompt = `你是一位极其严谨的考研英语答题卡手写体视觉转录专家。你的唯一任务是把图片中的【考生手写英文作文正文】精确转为文本 JSON。
必须严格遵守以下 6 条铁律：
1. 仅转录考生手写的英文作文正文：彻底忽略印刷体题目要求（Directions / Part A / Part B / Section）、页眉页脚、装订线、网格线、页码、分值框、中文提示、水印与无关背景物体。
2. 忽略被横线划掉、涂黑涂改作废的词句：仅保留考生最终修改确认保留的词句。
3. 原样保留考生真实的拼写与语法错误：严禁擅自帮考生修正拼写、主谓一致、时态或标点，以便后续教师精准抓虫批改！
4. 严禁凭空补全或编造图中没有的句子：看不清的字只标注进 uncertainWords，切勿臆测凑句。
5. 按考生真实段落分隔使用空行（\\n\\n）换行；同一段内因纸张换行断开的句子自然连成完整行；书信称呼与落款保持独立行。
6. 只输出且仅输出纯 JSON，不要包含 Markdown 代码块或任何解释：
{
  "essayText": "纯净手写英文正文（按实际段落分隔）",
  "uncertainWords": ["图片中字迹较潦草、建议考生核对的词1", "词2"],
  "notes": ["如有必要可简短注明图片裁切或缺页情况"]
}`

  const ocrRes = await visionTarget.client.messages.create({
    model: visionTarget.model,
    max_tokens: 2200,
    reasoning_effort: 'low',
    timeoutMs: 45_000,
    system: ocrSystemPrompt,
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
            text: '请严格提取图片中的考生手写英文作文正文，排除所有印刷体题干、答题卡边框、中文说明与划掉废词，直接返回纯 JSON：',
          },
        ],
      },
    ],
  })

  const rawOutput = extractResponseText(ocrRes.content).trim()
  const parsedJson = extractJsonObjectFromModelOutput(rawOutput)

  let textCandidate = rawOutput
  let uncertainWords: string[] = []
  let modelNotes: string[] = []

  if (parsedJson && typeof parsedJson.essayText === 'string') {
    textCandidate = parsedJson.essayText
    if (Array.isArray(parsedJson.uncertainWords)) {
      uncertainWords = parsedJson.uncertainWords
        .filter((w: any) => typeof w === 'string' && w.trim().length > 0 && w.trim().length < 48)
        .map((w: string) => w.trim())
        .slice(0, 12)
    }
    if (Array.isArray(parsedJson.notes)) {
      modelNotes = parsedJson.notes
        .filter((n: any) => typeof n === 'string' && n.trim().length > 0)
        .map((n: string) => n.trim())
        .slice(0, 4)
    }
  }

  const cleaned = cleanEssayOcrText(textCandidate)
  if (cleaned.wordCount < 5) {
    throw new Error(
      '未能从图片中识别到有效的英文手写正文（可能是图片模糊、过暗或仅包含印刷体/中文）。请换清晰正拍图片后重试。'
    )
  }

  const mergedWarnings = [...cleaned.warnings]
  if (uncertainWords.length > 0) {
    mergedWarnings.push(`有 ${uncertainWords.length} 处字迹较潦草，建议先核对高亮标出的可疑词再启动批改`)
  }
  for (const n of modelNotes) {
    if (!mergedWarnings.includes(n)) mergedWarnings.push(n)
  }

  return {
    extractedText: cleaned.text,
    wordCount: cleaned.wordCount,
    removedNoiseLines: cleaned.removedNoiseLines,
    uncertainWords,
    warnings: mergedWarnings,
    confidence: cleaned.confidence,
    modelUsed: visionTarget.label,
  }
}

function normalizeForMatch(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[“”"'`’‘]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * 判断批改建议引用的原句/原词是否真实存在于考生原文中（防模型幻觉杜撰幽灵句子）
 */
export function isSnippetInEssay(snippet: string, rawEssayText: string): boolean {
  const normSnippet = normalizeForMatch(snippet)
  const normEssay = normalizeForMatch(rawEssayText)
  if (!normSnippet || !normEssay) return false

  if (normEssay.includes(normSnippet)) return true

  const snippetWords = normSnippet.split(' ').filter((w) => w.length >= 2)
  if (snippetWords.length === 0) return false
  if (snippetWords.length === 1) {
    return new RegExp(`\\b${snippetWords[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(
      normEssay
    )
  }

  for (let i = 0; i < snippetWords.length - 1; i++) {
    const pair = `${snippetWords[i]} ${snippetWords[i + 1]}`
    if (normEssay.includes(pair)) return true
  }

  const hitCount = snippetWords.filter((w) => normEssay.includes(w)).length
  return hitCount / snippetWords.length >= 0.8 && hitCount >= 3
}

/**
 * 清洗、去幻觉并严格按官方大纲档次与审题贴合度校准 AI 批改 JSON
 */
export function sanitizeAndCalibrateEssayEvaluation(
  parsed: Record<string, any>,
  rawText: string,
  examKey: EssayExamType,
  essayType: 'big_essay' | 'small_essay'
): Record<string, any> {
  const words = rawText.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []
  const wordCount = words.length
  const maxScore = getEssayMaxScore(examKey, essayType)
  const wordRule = getEssayWordCountRule(examKey, essayType)

  const rawRel = String(parsed.topicRelevance || '').trim()
  const topicRelevance: TopicRelevance =
    rawRel === 'off_topic' || rawRel === 'partially_off_topic' || rawRel === 'on_topic'
      ? rawRel
      : 'on_topic'

  let relevanceComment =
    typeof parsed.relevanceComment === 'string' ? parsed.relevanceComment.trim() : ''
  if (topicRelevance === 'off_topic' && !relevanceComment) {
    relevanceComment = '检测到作文核心立意与当前选中真题要求明显不符（疑似偏题或选错了题目），已按官方阅卷规则从严降档。'
  } else if (topicRelevance === 'partially_off_topic' && !relevanceComment) {
    relevanceComment = '作文仅覆盖部分题目要求，存在要点遗漏或展开偏离题干，已酌情限制分数上限。'
  }

  const taskPointChecklist: TaskPointCheckItem[] = Array.isArray(parsed.taskPointChecklist)
    ? parsed.taskPointChecklist
        .filter((item: any) => item && typeof item.point === 'string' && item.point.trim())
        .map((item: any) => ({
          point: String(item.point).trim(),
          covered: Boolean(item.covered),
          note: typeof item.note === 'string' ? item.note.trim() : '',
        }))
        .slice(0, 8)
    : []

  const cleanDimensions = Array.isArray(parsed.dimensions)
    ? parsed.dimensions
        .filter((d: any) => d && typeof d.dimension === 'string' && d.dimension.trim())
        .map((d: any) => ({
          dimension: String(d.dimension).trim(),
          score: Math.max(0, Math.min(100, Math.round(Number(d.score) || 0))),
          comment: typeof d.comment === 'string' ? d.comment.trim() : '',
        }))
        .slice(0, 6)
    : []

  const cleanSentenceDiagnostics = Array.isArray(parsed.sentenceDiagnostics)
    ? parsed.sentenceDiagnostics
        .filter((item: any) => {
          if (!item || typeof item.original !== 'string' || typeof item.corrected !== 'string') {
            return false
          }
          const orig = item.original.trim()
          const corr = item.corrected.trim()
          if (!orig || !corr) return false
          const errType = String(item.errorType || '')
          if (/格式|称呼|落款|署名|词数|篇幅|审题/.test(errType)) return true
          return isSnippetInEssay(orig, rawText)
        })
        .map((item: any) => ({
          original: String(item.original).trim(),
          corrected: String(item.corrected).trim(),
          errorType: typeof item.errorType === 'string' ? item.errorType.trim() : '语法与搭配',
          explanation: typeof item.explanation === 'string' ? item.explanation.trim() : '',
        }))
        .slice(0, 12)
    : []

  const cleanSparkleUpgrades = Array.isArray(parsed.sparkleUpgrades)
    ? parsed.sparkleUpgrades
        .filter((item: any) => {
          if (!item || typeof item.original !== 'string' || typeof item.upgrade !== 'string') {
            return false
          }
          const orig = item.original.trim()
          if (!orig || !item.upgrade.trim()) return false
          return isSnippetInEssay(orig, rawText)
        })
        .map((item: any) => ({
          original: String(item.original).trim(),
          upgrade: String(item.upgrade).trim(),
          reason: typeof item.reason === 'string' ? item.reason.trim() : '',
        }))
        .slice(0, 8)
    : []

  let rawScore = Number(parsed.totalScore)
  const dimAvg =
    cleanDimensions.length > 0
      ? cleanDimensions.reduce((sum, d) => sum + d.score, 0) / cleanDimensions.length
      : null
  const dimBasedScore = dimAvg !== null ? (dimAvg / 100) * maxScore : null

  if (!Number.isFinite(rawScore)) {
    rawScore = dimBasedScore !== null ? dimBasedScore : maxScore * 0.6
  } else if (dimBasedScore !== null && Math.abs(rawScore - dimBasedScore) > maxScore * 0.25) {
    rawScore = rawScore * 0.65 + dimBasedScore * 0.35
  }

  if (wordCount < 15) {
    rawScore = 0
  } else {
    if (wordCount < wordRule.severeUnderMin) {
      rawScore = Math.min(rawScore, maxScore * 0.55)
    }
    if (topicRelevance === 'off_topic') {
      rawScore = Math.min(rawScore, maxScore * 0.35)
    } else if (topicRelevance === 'partially_off_topic') {
      rawScore = Math.min(rawScore, maxScore * 0.65)
    }
  }

  const calibrated = normalizeEssayScore(rawScore, examKey, essayType)

  return {
    ...parsed,
    topicRelevance,
    relevanceComment,
    taskPointChecklist,
    dimensions: cleanDimensions.length > 0 ? cleanDimensions : undefined,
    sentenceDiagnostics: cleanSentenceDiagnostics,
    sparkleUpgrades: cleanSparkleUpgrades,
    totalScore: calibrated.score,
    maxScore: calibrated.maxScore,
    tier: calibrated.tierLabel,
    polishedVersion: typeof parsed.polishedVersion === 'string' ? parsed.polishedVersion.trim() : '',
    translation: typeof parsed.translation === 'string' ? parsed.translation.trim() : '',
    flashcardsVocab: Array.isArray(parsed.flashcardsVocab) ? parsed.flashcardsVocab.slice(0, 12) : [],
  }
}

export async function runEssayGrading(params: {
  rawText: string
  examKey: EssayExamType
  essayType: 'big_essay' | 'small_essay'
  questionPrompt?: string
  visualDescription?: string
}): Promise<{ evaluation: Record<string, any>; modelUsed: string } | { errorReason: string }> {
  const { rawText, examKey, essayType, questionPrompt, visualDescription } = params
  const isBig = essayType === 'big_essay'
  const words = rawText.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []
  const wordCount = words.length
  const sentences = rawText.split(/[.?!]+/).map((s) => s.trim()).filter(Boolean)
  const avgWordsPerSentence = Number((wordCount / (sentences.length || 1)).toFixed(1))

  const wordRule = getEssayWordCountRule(examKey, essayType)
  const maxScore = getEssayMaxScore(examKey, essayType)
  const exampleScore = isBig ? (examKey === 'english_2' ? 11.5 : 15) : 7.5
  const exampleTier = getEssayTierForScore(exampleScore, examKey, essayType)

  const promptHeader = questionPrompt
    ? `【真题题目与指令（必须逐点比对审题）】：\n"""\n${questionPrompt}\n"""\n`
    : ''
  const visualBlock = visualDescription
    ? `【图画/图表核心要素与任务要点（必须逐条核查考生是否覆盖）】：\n"""\n${visualDescription}\n"""\n`
    : ''

  const dimensionSchemaPrompt = isBig
    ? `    { "dimension": "题旨切合与图画/图表要点阐述", "score": 82, "comment": "逐项核查描述、阐释、评论及图画/图表要点是否写全写准" },
    { "dimension": "词汇多样性与高级表达", "score": 80, "comment": "考评词汇丰富度、搭配地道性与高级词运用（明确指出具体优缺点）" },
    { "dimension": "语法复杂度与语言准确性", "score": 78, "comment": "考评从句丰富度及拼写/时态/主谓一致等错误对理解的影响" },
    { "dimension": "篇章结构与逻辑衔接", "score": 84, "comment": "考评段落层次与逻辑衔接手段" }`
    : `    { "dimension": "内容要点覆盖度", "score": 82, "comment": "逐项核查题目要求要点是否全覆盖、有无漏点或生硬照抄 Directions" },
    { "dimension": "文体格式与语体恰当性", "score": 85, "comment": "核查称呼、正文、落款格式及 Li Ming 署名要求与交际语体是否得体" },
    { "dimension": "语言准确性与语法规范", "score": 80, "comment": "逐句评估语法拼写准确度（A节重在表意准确自然）" },
    { "dimension": "篇章组织与连贯衔接", "score": 82, "comment": "评估书信/告示分段结构与衔接自然度" }`

  const gradingPrompt = `你是一位拥有二十年考研英语一与英语二全国统考阅卷经验的官方阅卷组大组长。
请严格依照《考试大纲》写作评分标准，先独立审题核对要点覆盖与偏题情况，再确定官方档次（第五档最高，第一档最低非零档，零档 0 分），给出 0.5 分粒度的客观得分。严禁老好人打分，也严禁无中生有。

【作文类型】：${examKey === 'english_2' ? '英语二' : '英语一'}${isBig ? ` B节大作文（满分 ${maxScore} 分，大纲词数要求：${wordRule.label}）` : ` A节小作文（应用文，满分 10 分，大纲词数要求：${wordRule.label}）`}
【考生实际词数】：${wordCount} 词（标点不计入；明显不足须按大纲扣分）

【官方写作评分标准】：
${formatRubricForPrompt(examKey, essayType)}
${promptHeader}${visualBlock}
【考生提交的作文全文】：
"""
${rawText}
"""

【严谨批改与 JSON 输出铁律】：
1. **必须先严格审题**：对照题干和要点列出 taskPointChecklist。如果考生作文与当前题目无关、写偏题或仅写套话未切题，必须将 topicRelevance 设为 "off_topic" 或 "partially_off_topic"，并在总分上严格降档（严重跑题必须落在第一或第二档以下）！
2. **禁止捏造幽灵原文**：sentenceDiagnostics 和 sparkleUpgrades 中的 "original" 必须**一字不差或完整连续摘自**【考生提交的作文全文】，绝对不能自行编造原文中不存在的错句来批改！
3. **抓虫要全要准**：原文中的所有拼写错误、主谓不一致、冠词/介词误用、中式英语、A节缺称呼或未用 Li Ming 署名，都应明确指出并给出地道改法。
4. **严格输出纯 JSON**：不得夹杂解释文字或 Markdown 围栏：
{
  "topicRelevance": "on_topic | partially_off_topic | off_topic",
  "relevanceComment": "用1-2句中文说明审题匹配与要点覆盖情况（偏题时明确指出偏在何处）",
  "taskPointChecklist": [
    { "point": "题目核心任务要点1", "covered": true, "note": "考生在原文中的体现或缺失原因" }
  ],
  "totalScore": ${exampleScore},
  "maxScore": ${maxScore},
  "tier": "${exampleTier.tier} (${exampleTier.range}分)",
  "wordCount": ${wordCount},
  "avgWordsPerSentence": ${avgWordsPerSentence},
  "dimensions": [
${dimensionSchemaPrompt}
  ],
  "sentenceDiagnostics": [
    {
      "original": "一字不差摘自考生原文的有问题句子或短语",
      "corrected": "修改后的规范表达",
      "errorType": "拼写错误 / 主谓不一致 / 时态误用 / 介词搭配不当 / 冠词缺失 / 格式或语体不妥",
      "explanation": "具体语法原因与大纲扣分点说明"
    }
  ],
  "sparkleUpgrades": [
    {
      "original": "一字不差摘自考生原文的较平淡句子或表达",
      "upgrade": "${isBig ? '替换为适合B节议论文的高分闪光表达（倒装/强调/分词/无灵主语等）' : '替换为适合A节应用文的自然得体高分表达（礼貌地道，切忌浮夸）'}",
      "reason": "升级原理解析与提分要点"
    }
  ],
  "polishedVersion": "严格保留考生合理立意并补齐全部题目要点的第五档高分示范全文（控制在大纲 ${wordRule.label} 范围内）",
  "translation": "示范范文对应的流畅中文译文",
  "flashcardsVocab": [
    { "word": "本主题高分核心词或搭配", "meaning": "中文释义" }
  ]
}`

  const targets = resolveGradingTargets()
  if (targets.length === 0) {
    return { errorReason: '尚未配置可用云端或桥接 AI 模型' }
  }

  let lastErrMsg = '模型暂未返回可解析的批改结果'

  for (const target of targets) {
    try {
      const res1 = await target.client.messages.create({
        model: target.model,
        max_tokens: 3800,
        timeoutMs: 65_000,
        system:
          '你是一位严谨客观的全国考研英语阅卷组长。只输出合法纯 JSON 对象，绝不编造考生原文中不存在的句子，绝不忽视跑题与拼写错误。',
        messages: [{ role: 'user', content: gradingPrompt }],
      })

      let rawTextOut = extractResponseText(res1.content)
      let parsed = extractJsonObjectFromModelOutput(rawTextOut)

      if (!parsed || (parsed.totalScore === undefined && !Array.isArray(parsed.dimensions))) {
        const repairRes = await target.client.messages.create({
          model: target.model,
          max_tokens: 3200,
          timeoutMs: 45_000,
          system: '请将上一步分析严格整理为一个合法纯 JSON 对象，不要输出任何额外文字或代码块。',
          messages: [
            {
              role: 'user',
              content: `请把以下作文批改结果转换为完整且合法的 JSON（必须包含 totalScore, topicRelevance, relevanceComment, taskPointChecklist, dimensions, sentenceDiagnostics, sparkleUpgrades, polishedVersion, translation, flashcardsVocab）：\n\n${rawTextOut.slice(0, 6000)}`,
            },
          ],
        })
        rawTextOut = extractResponseText(repairRes.content)
        parsed = extractJsonObjectFromModelOutput(rawTextOut)
      }

      if (parsed && (typeof parsed.totalScore === 'number' || Array.isArray(parsed.dimensions))) {
        const calibrated = sanitizeAndCalibrateEssayEvaluation(parsed, rawText, examKey, essayType)
        return {
          evaluation: {
            ...calibrated,
            extractedText: rawText,
            essayType,
            examType: examKey,
            wordCountRule: wordRule.label,
            gradingSource: 'ai',
            modelUsed: target.model,
            wordCount,
            avgWordsPerSentence,
          },
          modelUsed: target.model,
        }
      }

      lastErrMsg = `模型 ${target.model} 返回格式未能解析为 JSON`
    } catch (err: any) {
      lastErrMsg = err?.message || `模型 ${target.model} 调用失败`
      console.warn(`[Essay Grading] 通道 ${target.source} (${target.model}) 异常，尝试下一通道:`, lastErrMsg)
    }
  }

  return { errorReason: lastErrMsg }
}

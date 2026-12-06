import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { anthropic, config, getAiClientForModel, runtimeDataDir } from '../context.js'
import { writeFileAtomic } from '../utils/security.js'

const MAX_CACHE_ENTRIES = 6000
const BATCH_SIZE = 10

interface TranslationCacheFile {
  version: 1
  entries: Record<string, { zh: string; updatedAt: number }>
}

const memoryCache = new Map<string, { zh: string; updatedAt: number }>()
let cacheLoaded = false
const inFlightBatchMap = new Map<string, Promise<string[]>>()

function getCacheFilePath(): string {
  return path.join(runtimeDataDir, 'data', 'english-translations-cache.json')
}

function ensureCacheLoaded(): void {
  if (cacheLoaded) return
  cacheLoaded = true
  try {
    const file = getCacheFilePath()
    if (!fs.existsSync(file)) return
    const parsed = JSON.parse(fs.readFileSync(file, 'utf-8')) as TranslationCacheFile
    if (parsed && parsed.entries && typeof parsed.entries === 'object') {
      for (const [k, v] of Object.entries(parsed.entries)) {
        if (v && typeof v.zh === 'string' && v.zh.trim()) {
          memoryCache.set(k, { zh: v.zh.trim(), updatedAt: Number(v.updatedAt) || Date.now() })
        }
      }
    }
  } catch (err) {
    console.warn('[english-translator] 加载持久化译文缓存失败，将重建:', (err as Error)?.message)
  }
}

function persistCache(): void {
  try {
    const file = getCacheFilePath()
    fs.mkdirSync(path.dirname(file), { recursive: true })
    // 超过上限时按更新时间淘汰最旧的条目
    if (memoryCache.size > MAX_CACHE_ENTRIES) {
      const sorted = [...memoryCache.entries()].sort((a, b) => b[1].updatedAt - a[1].updatedAt)
      memoryCache.clear()
      for (const [k, v] of sorted.slice(0, MAX_CACHE_ENTRIES)) {
        memoryCache.set(k, v)
      }
    }
    const payload: TranslationCacheFile = {
      version: 1,
      entries: Object.fromEntries(memoryCache.entries()),
    }
    writeFileAtomic(file, JSON.stringify(payload))
  } catch (err) {
    console.warn('[english-translator] 写入译文缓存失败:', (err as Error)?.message)
  }
}

export function hashEnglishParagraph(rawText: string): string {
  const normalized = String(rawText || '').replace(/\s+/g, ' ').trim()
  return crypto.createHash('sha256').update(normalized, 'utf8').digest('hex').slice(0, 32)
}

/**
 * 解析模型返回的段落译文（兼容纯 JSON 对象/数组及 `[idx] 译文` 兜底格式）
 */
export function parseNumberedTranslations(rawText: string, expectedCount: number): string[] {
  const cleaned = String(rawText || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  const out = Array.from({ length: expectedCount }, () => '')

  const tryAssignParsed = (parsed: unknown): boolean => {
    if (Array.isArray(parsed)) {
      for (let i = 0; i < Math.min(parsed.length, expectedCount); i++) {
        if (typeof parsed[i] === 'string' && parsed[i].trim()) {
          out[i] = parsed[i].trim()
        }
      }
      return out.some(Boolean)
    }
    if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>
      for (let i = 0; i < expectedCount; i++) {
        const val = obj[String(i)] ?? obj[`[${i}]`]
        if (typeof val === 'string' && val.trim()) {
          out[i] = val.trim()
        }
      }
      return out.some(Boolean)
    }
    return false
  }

  // 1. 直接解析 JSON 或截取第一个 {...} / [...] 片段
  const jsonCandidates = [cleaned]
  const objMatch = cleaned.match(/\{[\s\S]*\}/)
  if (objMatch) jsonCandidates.push(objMatch[0])
  const arrMatch = cleaned.match(/\[[\s\S]*\]/)
  if (arrMatch) jsonCandidates.push(arrMatch[0])

  for (const cand of jsonCandidates) {
    try {
      const parsed = JSON.parse(cand)
      if (tryAssignParsed(parsed)) {
        return out
      }
    } catch {
      // continue to fallback regex
    }
  }

  // 2. 正则兜底解析 `[0] ...` 或 `0. ...` 编号分段
  const lines = cleaned.split(/\r?\n/)
  let activeIdx = -1
  const buffers: string[][] = Array.from({ length: expectedCount }, () => [])
  for (const line of lines) {
    const marker = line.match(/^\s*(?:\[(\d+)\]|(\d+)[.、:：])\s*(.*)$/)
    if (marker) {
      const idx = Number(marker[1] ?? marker[2])
      if (Number.isInteger(idx) && idx >= 0 && idx < expectedCount) {
        activeIdx = idx
        if (marker[3]?.trim()) buffers[idx].push(marker[3].trim())
        continue
      }
    }
    if (activeIdx >= 0 && line.trim()) {
      buffers[activeIdx].push(line.trim())
    }
  }
  for (let i = 0; i < expectedCount; i++) {
    if (buffers[i].length > 0) {
      out[i] = buffers[i].join('\n').trim()
    }
  }

  return out
}

async function translateMissingBatch(batchTexts: string[]): Promise<string[]> {
  const aiTarget = getAiClientForModel()
  const client = aiTarget?.client || anthropic
  if (!client) {
    const err = new Error('当前站点尚未配置云端 AI 翻译模型，请在设置中配置后重试') as Error & {
      code?: string
      status?: number
    }
    err.code = 'AI_NOT_CONFIGURED'
    err.status = 503
    throw err
  }

  const numberedInput = batchTexts
    .map((text, idx) => `"[${idx}]": ${JSON.stringify(text)}`)
    .join(',\n')

  const prompt = `请将下面 ${batchTexts.length} 段考研英语真题原文逐段精准翻译为地道流畅、贴合学术/外刊语境的简体中文。
严格要求：
1. 输入若包含完形空位编号 [1]、[2] 等，请结合上下文整体语义顺畅翻译，保留必要编号 [1] 或自然译出；若包含翻译划线编号 (46) 等请一并保留。
2. 必须严格返回合法纯 JSON 对象，键为字符串 "0" 到 "${batchTexts.length - 1}"，值为对应段落的中文译文，不要附加任何解释或 Markdown 代码块。

待翻译原文：
{
${numberedInput}
}`

  const aiRes: any = await client.messages.create({
    model: aiTarget?.model || config.ai?.model || 'claude-3-5-sonnet-20241022',
    max_tokens: 4096,
    reasoning_effort: 'low',
    timeoutMs: 45000,
    system: '你是考研英语命题与外刊翻译教研专家，只输出严格 JSON 对象 {"0":"..."}，禁止输出任何额外说明或代码块标记。',
    messages: [{ role: 'user', content: prompt }],
  })

  const rawText = Array.isArray(aiRes?.content)
    ? aiRes.content.map((b: any) => (b?.type === 'text' ? b.text : '')).join('')
    : String(aiRes?.content || '')

  return parseNumberedTranslations(rawText, batchTexts.length)
}

export async function translateEnglishParagraphs(rawParagraphs: string[]): Promise<{
  translations: string[]
  cachedCount: number
  translatedCount: number
}> {
  ensureCacheLoaded()

  const normalized = rawParagraphs.map((p) => String(p || '').trim())
  const hashes = normalized.map((p) => (p ? hashEnglishParagraph(p) : ''))
  const result = Array.from({ length: normalized.length }, () => '')

  const missingIndices: number[] = []
  let cachedCount = 0

  for (let i = 0; i < normalized.length; i++) {
    if (!normalized[i]) continue
    const hit = memoryCache.get(hashes[i])
    if (hit && hit.zh) {
      result[i] = hit.zh
      cachedCount++
    } else {
      missingIndices.push(i)
    }
  }

  if (missingIndices.length === 0) {
    return { translations: result, cachedCount, translatedCount: 0 }
  }

  let translatedCount = 0
  for (let offset = 0; offset < missingIndices.length; offset += BATCH_SIZE) {
    const chunkIndices = missingIndices.slice(offset, offset + BATCH_SIZE)
    const chunkTexts = chunkIndices.map((idx) => normalized[idx])
    const chunkHashes = chunkIndices.map((idx) => hashes[idx])
    const batchKey = chunkHashes.join('|')

    let promise = inFlightBatchMap.get(batchKey)
    if (!promise) {
      promise = translateMissingBatch(chunkTexts).finally(() => {
        inFlightBatchMap.delete(batchKey)
      })
      inFlightBatchMap.set(batchKey, promise)
    }

    const translatedBatch = await promise
    const now = Date.now()
    let updatedAny = false
    for (let j = 0; j < chunkIndices.length; j++) {
      const targetIdx = chunkIndices[j]
      const zh = (translatedBatch[j] || '').trim()
      if (zh) {
        result[targetIdx] = zh
        memoryCache.set(chunkHashes[j], { zh, updatedAt: now })
        translatedCount++
        updatedAny = true
      }
    }
    if (updatedAny) {
      persistCache()
    }
  }

  return { translations: result, cachedCount, translatedCount }
}

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { ProxyAgent, fetch as undiciFetch } from 'undici'
import multer from 'multer'
import chokidar, { type FSWatcher } from 'chokidar'
import type express from 'express'
import { scanVault, type VaultNote } from './vault-parser.js'
import {
  createAiClient,
  getAiProvider,
  setDefaultAiTimeoutMs,
  type AiClient,
  type AiConfig,
  type CloudEndpoint,
} from './ai-client.js'
import type { LocalAgentConfig, LocalAgentProvider } from './local-agent-bridge.js'
import { VaultScheduler } from './scheduler.js'
import { loadScheduleConfig } from './schedule-store.js'
import { database, setCustomBookMistakeIntervals } from './db/database.js'
import { setAutoUpdateWikiLogEnabled, setCustomAiNotesDir } from './services/customization-runtime.js'
import { writeFileAtomic } from './utils/security.js'


const __filename = fileURLToPath(import.meta.url)
export const __dirname = path.dirname(__filename)
export const runtimeDataDir = process.env.KNOWLEDGE_VIZ_DATA_DIR || path.join(__dirname, '..')

// Configuration paths
export const configPaths = [
  process.env.KNOWLEDGE_VIZ_CONFIG_PATH || '',
  path.join(__dirname, 'config.json'),                              // dev: next to server
  path.join(__dirname, '..', 'server', 'config.json'),              // bundled: dist-server/../server/
  typeof process !== 'undefined' && (process as any).resourcesPath
    ? path.join((process as any).resourcesPath, 'config.json')       // Electron packaged
    : '',
].filter(Boolean)

export interface DefaultBuiltinAiConfig {
  provider: LocalAgentProvider
  model: string
  thinkingEffort: 'medium' | 'high'
}

export function resolveDefaultBuiltinAiConfig(
  cfg: Pick<ServerConfig, 'localAgents'> = config
): DefaultBuiltinAiConfig {
  const la = cfg.localAgents || {}
  const allowedSet = new Set<LocalAgentProvider>([
    'antigravity',
    'claude-code',
    'codex',
    'web',
    'ollama',
    'lm-studio',
  ])
  const rawProv = typeof la.defaultProvider === 'string' ? la.defaultProvider.trim() : ''
  const provider: LocalAgentProvider = allowedSet.has(rawProv as LocalAgentProvider)
    ? (rawProv as LocalAgentProvider)
    : 'antigravity'

  let model = typeof la.defaultModel === 'string' ? la.defaultModel.trim() : ''
  if (!model) {
    if (provider === 'antigravity') model = 'gemini-4-hydrogen-medium'
    else if (provider === 'ollama') model = 'deepseek-r1:latest'
    else if (provider === 'lm-studio') model = 'local-model'
  }

  let thinkingEffort: 'medium' | 'high' =
    la.defaultThinkingEffort === 'high' ? 'high' : 'medium'
  if (
    la.defaultThinkingEffort !== 'medium' &&
    la.defaultThinkingEffort !== 'high' &&
    model.endsWith('-high')
  ) {
    thinkingEffort = 'high'
  }
  if (
    provider === 'antigravity' &&
    (model === 'gemini-4-hydrogen' || model.startsWith('gemini-4-hydrogen-'))
  ) {
    model = thinkingEffort === 'high' ? 'gemini-4-hydrogen-high' : 'gemini-4-hydrogen-medium'
  }

  return { provider, model, thinkingEffort }
}

export interface OpenSourceCustomizationConfig {
  vault?: {
    flashcardsDir?: string
    aiNotesDir?: string
    attachmentsDir?: string
    ignoredPatterns?: string[]
    autoWriteFrontmatter?: boolean
    autoUpdateWikiLog?: boolean
  }
  ai?: {
    requestTimeoutSec?: number
    globalSystemPrompt?: string
    rulesFilePath?: string
  }
  study?: {
    dailyNewCardLimit?: number
    dailyReviewLimit?: number
    initialEasinessFactor?: number
    mistakeReviewIntervals?: number[]
  }
  workspace?: {
    enabledModules?: Record<string, boolean>
    customCss?: string
  }
}

export interface ResolvedCustomizationConfig {
  vault: {
    flashcardsDir: string
    aiNotesDir: string
    attachmentsDir: string
    ignoredPatterns: string[]
    autoWriteFrontmatter: boolean
    autoUpdateWikiLog: boolean
  }
  ai: {
    requestTimeoutSec: number
    globalSystemPrompt: string
    rulesFilePath: string
  }
  study: {
    dailyNewCardLimit: number
    dailyReviewLimit: number
    initialEasinessFactor: number
    mistakeReviewIntervals: number[]
  }
  workspace: {
    enabledModules: Record<string, boolean>
    customCss: string
  }
}

export const DEFAULT_WORKSPACE_MODULES: Record<string, boolean> = {
  cs408: true,
  math: true,
  english: true,
  politics: true,
  vocabulary: true,
  graph: true,
  study: true,
  workflow: true,
  retest: true,
  pomodoro: true,
  music: true,
  pet: true,
}

export function sanitizeRelativeVaultSubdir(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback
  const normalized = raw.trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, '')
  if (!normalized) return fallback
  if (/^[a-zA-Z]:/.test(normalized) || normalized.startsWith('~')) return fallback
  const segments = normalized.split('/').filter(Boolean)
  if (segments.length === 0 || segments.some((seg) => seg === '.' || seg === '..' || /[<>:"|?*\0]/.test(seg))) {
    return fallback
  }
  return segments.join('/')
}

export function resolveCustomization(
  cfg: Pick<ServerConfig, 'customization'> = config
): ResolvedCustomizationConfig {
  const raw = cfg?.customization || {}
  const rawVault = raw.vault || {}
  const rawAi = raw.ai || {}
  const rawStudy = raw.study || {}
  const rawWs = raw.workspace || {}

  const timeoutNum = Number(rawAi.requestTimeoutSec)
  const requestTimeoutSec = Number.isFinite(timeoutNum)
    ? Math.max(15, Math.min(600, Math.round(timeoutNum)))
    : 120

  const efNum = Number(rawStudy.initialEasinessFactor)
  const initialEasinessFactor = Number.isFinite(efNum)
    ? Number(Math.max(1.3, Math.min(3.5, efNum)).toFixed(2))
    : 2.5

  const newCardNum = Number(rawStudy.dailyNewCardLimit)
  const dailyNewCardLimit = Number.isFinite(newCardNum)
    ? Math.max(1, Math.min(500, Math.round(newCardNum)))
    : 30

  const reviewNum = Number(rawStudy.dailyReviewLimit)
  const dailyReviewLimit = Number.isFinite(reviewNum)
    ? Math.max(10, Math.min(2000, Math.round(reviewNum)))
    : 120

  const parsedIntervals = Array.isArray(rawStudy.mistakeReviewIntervals)
    ? Array.from(
        new Set(
          rawStudy.mistakeReviewIntervals
            .map((v) => Math.round(Number(v)))
            .filter((v) => Number.isFinite(v) && v >= 1 && v <= 365)
        )
      ).sort((a, b) => a - b)
    : []

  const ignoredPatterns = Array.isArray(rawVault.ignoredPatterns)
    ? Array.from(
        new Set(
          rawVault.ignoredPatterns
            .map((p) => (typeof p === 'string' ? p.trim().replace(/\\/g, '/').replace(/^\/+/, '') : ''))
            .filter((p) => p.length > 0 && !p.includes('..'))
        )
      ).slice(0, 50)
    : []

  const enabledModules: Record<string, boolean> = { ...DEFAULT_WORKSPACE_MODULES }
  if (rawWs.enabledModules && typeof rawWs.enabledModules === 'object') {
    for (const key of Object.keys(DEFAULT_WORKSPACE_MODULES)) {
      if (typeof rawWs.enabledModules[key] === 'boolean') {
        enabledModules[key] = rawWs.enabledModules[key]
      }
    }
  }

  let rulesFilePath = typeof rawAi.rulesFilePath === 'string'
    ? rawAi.rulesFilePath.trim().replace(/\\/g, '/').replace(/^\/+/, '')
    : ''
  if (!rulesFilePath || /^[a-zA-Z]:/.test(rulesFilePath) || rulesFilePath.split('/').some((s) => s === '..')) {
    rulesFilePath = ''
  }

  return {
    vault: {
      flashcardsDir: sanitizeRelativeVaultSubdir(rawVault.flashcardsDir, 'wiki/03-记忆闪卡'),
      aiNotesDir: sanitizeRelativeVaultSubdir(rawVault.aiNotesDir, 'wiki/05-AI问答沉淀'),
      attachmentsDir: sanitizeRelativeVaultSubdir(rawVault.attachmentsDir, 'attachments'),
      ignoredPatterns,
      autoWriteFrontmatter: rawVault.autoWriteFrontmatter !== false,
      autoUpdateWikiLog: rawVault.autoUpdateWikiLog !== false,
    },
    ai: {
      requestTimeoutSec,
      globalSystemPrompt: typeof rawAi.globalSystemPrompt === 'string' ? rawAi.globalSystemPrompt.slice(0, 8000) : '',
      rulesFilePath,
    },
    study: {
      dailyNewCardLimit,
      dailyReviewLimit,
      initialEasinessFactor,
      mistakeReviewIntervals: parsedIntervals.length > 0 ? parsedIntervals : [1, 3, 7, 15],
    },
    workspace: {
      enabledModules,
      customCss: typeof rawWs.customCss === 'string' ? rawWs.customCss.slice(0, 32768) : '',
    },
  }
}

export function applyRuntimeCustomization(cfg: Pick<ServerConfig, 'customization'> = config): ResolvedCustomizationConfig {
  const resolved = resolveCustomization(cfg)
  setDefaultAiTimeoutMs(resolved.ai.requestTimeoutSec * 1000)
  setCustomBookMistakeIntervals(resolved.study.mistakeReviewIntervals)
  setAutoUpdateWikiLogEnabled(resolved.vault.autoUpdateWikiLog)
  setCustomAiNotesDir(resolved.vault.aiNotesDir)
  return resolved
}

export interface ServerConfig {
  vaultPath: string
  port: number
  host?: string
  allowedOrigins?: string[]
  proxy?: string
  ai?: AiConfig
  localAgents?: LocalAgentConfig
  customization?: OpenSourceCustomizationConfig
}

export let config: ServerConfig = {
  vaultPath: '',
  port: 3001,
}

export let loadedConfigPath = ''

// Load config from disk
for (const cp of configPaths) {
  try {
    if (fs.existsSync(cp)) {
      const raw = fs.readFileSync(cp, 'utf-8')
      config = { ...config, ...JSON.parse(raw) }
      loadedConfigPath = cp
      console.log(`Config loaded from: ${cp}`)
      break
    }
  } catch {
    // try next
  }
}

// 开源通用化适配：支持标准环境变量配置（仅在显式设置或配置文件缺失时生效，不破坏现有部署配置）
if (process.env.COREFORGE_PORT || process.env.PORT) {
  const envPort = Number(process.env.COREFORGE_PORT || process.env.PORT)
  if (Number.isFinite(envPort) && envPort > 0) config.port = envPort
}
if (process.env.COREFORGE_HOST || process.env.HOST) {
  config.host = process.env.COREFORGE_HOST || process.env.HOST
}
if (!config.vaultPath && (process.env.COREFORGE_VAULT_PATH || process.env.VAULT_PATH)) {
  config.vaultPath = process.env.COREFORGE_VAULT_PATH || process.env.VAULT_PATH || ''
}
if (!config.vaultPath) {
  // 新用户首次克隆项目零配置兜底：自动探测自带样例知识库 sample-vault
  const fallbackVaultCandidates = [
    path.join(runtimeDataDir, 'sample-vault'),
    path.join(runtimeDataDir, '..', 'sample-vault'),
  ]
  for (const candidate of fallbackVaultCandidates) {
    if (fs.existsSync(candidate)) {
      config.vaultPath = candidate
      console.log(`Using bundled sample vault: ${candidate}`)
      break
    }
  }
}
if (!config.ai?.apiKey && (process.env.COREFORGE_AI_API_KEY || process.env.AI_API_KEY)) {
  const envFormat = (process.env.COREFORGE_AI_FORMAT || process.env.AI_API_FORMAT || 'openai') as 'openai' | 'anthropic'
  config.ai = {
    ...config.ai,
    apiKey: process.env.COREFORGE_AI_API_KEY || process.env.AI_API_KEY || '',
    baseURL: process.env.COREFORGE_AI_BASE_URL || process.env.AI_BASE_URL || 'https://api.deepseek.com/v1',
    model: process.env.COREFORGE_AI_MODEL || process.env.AI_MODEL || 'deepseek-chat',
    apiFormat: envFormat,
    provider: envFormat === 'anthropic' ? 'anthropic' : 'openai-compatible',
  }
}

/**
 * 本地开源模式判定：
 * 1. 若显式设置 COREFORGE_AUTH_REQUIRED='true'，则开启严格登录鉴权与云端积分系统；
 * 2. 若显式设置 COREFORGE_DEPLOYMENT_MODE='cloud'，则标定为商业云端模式；
 * 3. 否则在本地、桌面端 Electron 或开源部署环境下，默认全面开启开源单机免登录模式（isLocalOpenSourceMode = true）。
 */
export function isLocalOpenSourceMode(): boolean {
  if (process.env.COREFORGE_AUTH_REQUIRED === 'true') return false
  if (process.env.COREFORGE_DEPLOYMENT_MODE === 'cloud') return false
  return true
}

// 初始化本地 SQLite 关系型数据库持久层
database.init(path.join(runtimeDataDir, 'data'))
export { database }
applyRuntimeCustomization(config)


// AI client instance
export let anthropic: AiClient | null = config.ai && config.ai.apiKey && config.ai.baseURL
  ? createAiClient(config.ai)
  : null

export function reinitAnthropic() {
  if (!config.ai) {
    anthropic = null
    return
  }

  // 如果配置了多接口 endpoints，且顶级配置为空，可由激活端点自动兜底顶层配置
  if (config.ai.endpoints && config.ai.endpoints.length > 0) {
    const activeEp = config.ai.endpoints.find(e => e.id === config.ai?.activeEndpointId) || config.ai.endpoints[0]
    if (activeEp && activeEp.apiKey && activeEp.baseURL) {
      if (!config.ai.apiKey) config.ai.apiKey = activeEp.apiKey
      if (!config.ai.baseURL) config.ai.baseURL = activeEp.baseURL
      if (!config.ai.apiFormat) config.ai.apiFormat = activeEp.apiFormat
      if (!config.ai.model) config.ai.model = activeEp.defaultModel || activeEp.models?.[0] || ''
    }
  }

  anthropic = config.ai && config.ai.apiKey && config.ai.baseURL
    ? createAiClient(config.ai)
    : null
}

export function getAiClientForModel(
  targetModel?: string,
  targetEndpointId?: string
): { client: AiClient; model: string; endpoint?: CloudEndpoint } | null {
  if (!config.ai) return null

  const endpoints = config.ai.endpoints || []
  if (endpoints.length > 0) {
    let matchedEndpoint: CloudEndpoint | undefined
    let cleanModel = targetModel ? targetModel.trim() : ''

    // 1. 如果明确指定了 targetEndpointId
    if (targetEndpointId) {
      matchedEndpoint = endpoints.find(ep => ep.id === targetEndpointId)
    }

    // 2. 如果 model 形如 "endpointId::modelName"
    if (!matchedEndpoint && cleanModel.includes('::')) {
      const idx = cleanModel.indexOf('::')
      const epId = cleanModel.slice(0, idx)
      matchedEndpoint = endpoints.find(ep => ep.id === epId)
      cleanModel = cleanModel.slice(idx + 2)
    }

    // 3. 如果仍未找到，在各个接口的 models 列表中匹配
    let matchedExplicitly = Boolean(matchedEndpoint)
    if (!matchedEndpoint && cleanModel) {
      matchedEndpoint = endpoints.find(ep => Array.isArray(ep.models) && ep.models.includes(cleanModel))
      if (matchedEndpoint) matchedExplicitly = true
    }

    // 4. 回退到 activeEndpointId 或第一个有效的 endpoint
    if (!matchedEndpoint) {
      if (config.ai?.activeEndpointId) {
        matchedEndpoint = endpoints.find(ep => ep.id === config.ai?.activeEndpointId)
      }
      if (!matchedEndpoint) {
        matchedEndpoint = endpoints.find(ep => Boolean(ep.apiKey && ep.baseURL)) || endpoints[0]
      }
    }

    if (matchedEndpoint && matchedEndpoint.apiKey && matchedEndpoint.baseURL) {
      const epClient = createAiClient({
        apiKey: matchedEndpoint.apiKey,
        baseURL: matchedEndpoint.baseURL,
        apiFormat: matchedEndpoint.apiFormat,
        provider: matchedEndpoint.apiFormat === 'openai' ? 'openai-compatible' : 'anthropic',
      })
      const endpointHasModels = Array.isArray(matchedEndpoint.models) && matchedEndpoint.models.length > 0
      const resolvedModel =
        cleanModel && (matchedExplicitly || !endpointHasModels || matchedEndpoint.models.includes(cleanModel))
          ? cleanModel
          : matchedEndpoint.defaultModel || matchedEndpoint.models?.[0] || cleanModel || 'deepseek-v4-pro'
      return { client: epClient, model: resolvedModel, endpoint: matchedEndpoint }
    }
  }

  if (anthropic) {
    return { client: anthropic, model: targetModel || config.ai.model || 'deepseek-v4-pro' }
  }

  return null
}

export function summarizeAiError(err: any) {
  const status = Number(err?.status || err?.statusCode || 0) || undefined
  let message = String(err?.message || 'AI 请求失败')
  if (message.includes('<!DOCTYPE') || message.includes('Just a moment') || message.includes('Cloudflare')) {
    message = '上游网关返回了网页防护页面，请检查 Base URL、代理或服务商访问限制'
  }
  if (message.length > 240) message = `${message.slice(0, 240)}…`
  return { status, message }
}

// Proxy-aware fetch helper (按 proxyUrl 缓存复用 ProxyAgent，防止每次请求泄漏连接池)
const proxyAgentCache = new Map<string, ProxyAgent>()

export function proxyFetch(
  url: string,
  options?: { signal?: AbortSignal; headers?: Record<string, string>; method?: string; body?: any }
): Promise<Response> {
  const proxyUrl = config.proxy || process.env.HTTPS_PROXY || process.env.HTTP_PROXY || ''
  if (proxyUrl) {
    let dispatcher = proxyAgentCache.get(proxyUrl)
    if (!dispatcher) {
      dispatcher = new ProxyAgent(proxyUrl)
      if (proxyAgentCache.size >= 8) {
        const firstKey = proxyAgentCache.keys().next().value
        if (firstKey) {
          const old = proxyAgentCache.get(firstKey)
          proxyAgentCache.delete(firstKey)
          old?.close().catch(() => {})
        }
      }
      proxyAgentCache.set(proxyUrl, dispatcher)
    }
    return undiciFetch(url, { ...options, dispatcher } as any) as unknown as Promise<Response>
  }
  return fetch(url, options)
}

// Ingest uploads directory
export const uploadDir = path.join(runtimeDataDir, 'uploads')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })
export const upload = multer({ dest: uploadDir, limits: { fileSize: 1024 * 1024 * 1024 } })

// ===== Multi-Tenant Vault Notes Cache =====
interface CacheEntry {
  notes: VaultNote[]
  time: number
}

const userNotesCache = new Map<string, CacheEntry>()
const CACHE_TTL = 10_000
const MAX_NOTES_CACHE_ENTRIES = 64

function normalizeUserCacheKey(userId: string): string {
  return userId.startsWith('usr_') ? userId : `usr_${userId}`
}

export function getUserNotes(userId?: string, vaultDir?: string): VaultNote[] {
  const targetDir = vaultDir || config.vaultPath
  const key = userId ? normalizeUserCacheKey(userId) : (targetDir || '__default__')
  const now = Date.now()

  const entry = userNotesCache.get(key)
  if (entry && now - entry.time < CACHE_TTL) {
    return entry.notes
  }

  if (!targetDir || !fs.existsSync(targetDir)) {
    return []
  }

  const notes = scanVault(targetDir)
  if (userNotesCache.size >= MAX_NOTES_CACHE_ENTRIES) {
    const oldestKey = userNotesCache.keys().next().value
    if (oldestKey) userNotesCache.delete(oldestKey)
  }
  userNotesCache.set(key, { notes, time: now })
  return notes
}

export function getNotes(vaultPath?: string): VaultNote[] {
  return getUserNotes(undefined, vaultPath || config.vaultPath)
}

export function invalidateCache(userId?: string) {
  if (userId) {
    userNotesCache.delete(normalizeUserCacheKey(userId))
    userNotesCache.delete(userId)
    return
  }
  // 未指定用户时全量清空内存级笔记缓存
  userNotesCache.clear()
}

// Track files written by our app to avoid echo loops
export const selfWriteTracker = new Set<string>()

export function markSelfWrite(relativePath: string) {
  selfWriteTracker.add(relativePath)
  setTimeout(() => selfWriteTracker.delete(relativePath), 5000)
}

export function isSelfWrite(relativePath: string): boolean {
  return selfWriteTracker.has(relativePath)
}

// SSE Clients for vault events
export const sseClients: Set<express.Response> = new Set()

export function broadcastVaultEvent(type: string, filePath: string) {
  const relative = path.relative(config.vaultPath, filePath).replace(/\\/g, '/')
  if (selfWriteTracker.has(relative)) return
  const payload = JSON.stringify({ type, path: relative, timestamp: new Date().toISOString() })
  for (const client of Array.from(sseClients)) {
    try {
      if (client.writableEnded || client.destroyed) {
        sseClients.delete(client)
        continue
      }
      client.write(`data: ${payload}\n\n`)
    } catch {
      sseClients.delete(client)
    }
  }
  invalidateCache()
}

// Vault watcher
let watcher: FSWatcher | null = null

export function startWatcher() {
  if (watcher) {
    watcher.close().catch(() => {})
    watcher = null
  }
  if (!config.vaultPath || !fs.existsSync(config.vaultPath)) return

  const customIgnored = resolveCustomization(config).vault.ignoredPatterns
  const customMatcher = (targetPath: string): boolean => {
    if (customIgnored.length === 0) return false
    const rel = path.relative(config.vaultPath, targetPath).replace(/\\/g, '/').toLowerCase()
    if (!rel || rel.startsWith('..')) return false
    return customIgnored.some((rawPat) => {
      const pat = rawPat.replace(/\/+$/, '').toLowerCase()
      if (!pat) return false
      return rel === pat || rel.startsWith(`${pat}/`) || rel.includes(`/${pat}/`) || rel.endsWith(`/${pat}`)
    })
  }

  watcher = chokidar.watch(config.vaultPath, {
    ignored: [
      /(^|[/\\])\./,  // hidden files/dirs (.obsidian, .git, etc.)
      /node_modules/,
      /dist/,
      /release/,
      ...(customIgnored.length > 0 ? [customMatcher] : []),
    ],
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 100 },
  })

  watcher
    .on('add', (fp: string) => broadcastVaultEvent('file-added', fp))
    .on('change', (fp: string) => broadcastVaultEvent('file-changed', fp))
    .on('unlink', (fp: string) => broadcastVaultEvent('file-deleted', fp))

  console.log(`Vault watcher started: ${config.vaultPath}`)
}

export function stopWatcher() {
  if (watcher) {
    watcher.close().catch(() => {})
    watcher = null
  }
}

// Scheduler instance
export const scheduler = new VaultScheduler(
  getNotes,
  () => config.vaultPath,
  invalidateCache
)

export function initScheduler() {
  if (loadScheduleConfig().enabled) {
    scheduler.start()
  }
}

// Save config helper
export function saveConfig(): string | null {
  const savePath = loadedConfigPath || configPaths[0]
  if (savePath) {
    writeFileAtomic(savePath, JSON.stringify(config, null, 2))
    console.log(`Settings saved to: ${savePath}`)
    return savePath
  }
  return null
}

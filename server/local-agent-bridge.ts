import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import {
  scanHostLocalModels,
  invalidateLocalModelsCache,
  mergeProviderModels,
} from './local-model-scanner.js'

export type LocalAgentProvider = 'antigravity' | 'claude-code' | 'codex' | 'ollama' | 'lm-studio' | 'web'

export interface LocalAgentConfig {
  defaultProvider?: LocalAgentProvider
  defaultModel?: string
  defaultThinkingEffort?: 'medium' | 'high'
  antigravityCommand?: string
  antigravityBridgeURL?: string
  antigravityBridgeToken?: string
  claudeCommand?: string
  codexCommand?: string
  defaultCwd?: string
  ollamaBaseURL?: string
  lmStudioBaseURL?: string
}

export interface LocalAgentStatus {
  provider: LocalAgentProvider
  available: boolean
  command: string
  resolvedPath?: string
  version?: string
  detail?: string
  models?: string[]
  defaultModel?: string
  source?: 'local-host' | 'bridge-tunnel' | 'cloud-fallback'
  latencyMs?: number
  hostName?: string
  lastCheckedAt?: string
}


export interface LocalAgentRunOptions {
  provider: LocalAgentProvider
  prompt: string
  cwd: string
  sessionId?: string
  model?: string
  config?: LocalAgentConfig
  signal?: AbortSignal
}

export interface LocalAgentEvent {
  type: 'text' | 'status' | 'session' | 'error' | 'done'
  content?: string
  sessionId?: string
  provider?: LocalAgentProvider
}

function commandFromConfig(config: LocalAgentConfig | undefined, provider: LocalAgentProvider) {
  const appData = process.env.APPDATA || ''
  const localAppData = process.env.LOCALAPPDATA || ''

  if (provider === 'antigravity') {
    if (config?.antigravityCommand && fs.existsSync(config.antigravityCommand)) {
      return config.antigravityCommand
    }
    // 1. 扫描 Programs 安装目录的 Antigravity.exe
    const defaultAntigravityExe = path.join(localAppData, 'Programs', 'antigravity', 'Antigravity.exe')
    if (fs.existsSync(defaultAntigravityExe)) return defaultAntigravityExe

    // 2. 扫描全局 agy / antigravity 命令
    const npmAgyCmd = path.join(appData, 'npm', 'agy.cmd')
    if (fs.existsSync(npmAgyCmd)) return npmAgyCmd

    return config?.antigravityCommand || 'antigravity'
  }

  if (provider === 'claude-code') {
    if (config?.claudeCommand && fs.existsSync(config.claudeCommand)) {
      return config.claudeCommand
    }
    // 1. 优先扫描 npm 全局安装的原生二进制
    const npmClaudeExe = path.join(appData, 'npm', 'node_modules', '@anthropic-ai', 'claude-code', 'bin', 'claude.exe')
    if (fs.existsSync(npmClaudeExe)) return npmClaudeExe

    // 2. 备用扫描 VS Code 官方插件中的原生 claude.exe
    if (process.platform === 'win32') {
      const userHome = process.env.USERPROFILE || process.env.HOME || ''
      const extDir = path.join(userHome, '.vscode', 'extensions')
      if (fs.existsSync(extDir)) {
        try {
          const matched = fs.readdirSync(extDir).filter(d => d.startsWith('anthropic.claude-code-')).sort().reverse()
          for (const m of matched) {
            const candidate = path.join(extDir, m, 'resources', 'native-binary', 'claude.exe')
            if (fs.existsSync(candidate)) return candidate
          }
        } catch {}
      }
    }
    return config?.claudeCommand || 'claude'
  }

  if (provider === 'codex') {
    if (config?.codexCommand && fs.existsSync(config.codexCommand)) {
      return config.codexCommand
    }
    // 优先扫描 npm 全局安装的原生 codex.exe
    const npmCodexExe = path.join(appData, 'npm', 'node_modules', '@openai', 'codex', 'node_modules', '@openai', 'codex-win32-x64', 'vendor', 'x86_64-pc-windows-msvc', 'bin', 'codex.exe')
    if (fs.existsSync(npmCodexExe)) return npmCodexExe

    return config?.codexCommand || 'codex'
  }

  return 'claude'
}



function resolveCommand(command: string) {
  if (path.isAbsolute(command)) return command
  if (process.platform === 'win32' && !command.includes('\\') && !command.includes('/')) {
    const pathEntries = (process.env.PATH || '').split(';').map(item => item.trim()).filter(Boolean)
    const extensions = ['.ps1', '.cmd', '.exe', '.bat', '']
    for (const entry of pathEntries) {
      for (const extension of extensions) {
        const candidate = path.join(entry, `${command}${extension}`)
        if (fs.existsSync(candidate)) return candidate
      }
    }
  }
  try {
    const output = execFileSync(process.platform === 'win32' ? 'where.exe' : 'which', [command], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    const candidates = output.split(/\r?\n/).map(item => item.trim()).filter(Boolean)
    if (process.platform === 'win32') {
      for (const candidate of candidates) {
        const powershellScript = `${candidate}.ps1`
        if (fs.existsSync(powershellScript)) return powershellScript
      }
      const preferred = candidates.find(candidate => /\.(cmd|bat|exe)$/i.test(candidate))
      return preferred || candidates[0] || command
    }
    return candidates[0] || command
  } catch {
    return command
  }
}

function commandArgs(command: string, args: string[]) {
  if (process.platform === 'win32' && command.toLowerCase().endsWith('.ps1')) {
    return {
      executable: 'powershell.exe',
      args: ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', command, ...args],
    }
  }
  if (command.toLowerCase().endsWith('.js')) {
    return { executable: process.execPath, args: [command, ...args] }
  }
  return { executable: command, args }
}

const versionCache = new Map<string, { value: { resolvedPath?: string; version?: string; detail?: string }; expiresAt: number }>()
const VERSION_CACHE_OK_TTL_MS = 60_000
const VERSION_CACHE_FAIL_TTL_MS = 15_000

export function clearLocalAgentVersionCache(): void {
  versionCache.clear()
}

function readVersion(command: string) {
  const now = Date.now()
  const cached = versionCache.get(command)
  if (cached && cached.expiresAt > now) {
    return cached.value
  }

  let value: { resolvedPath?: string; version?: string; detail?: string }
  let ttl = VERSION_CACHE_OK_TTL_MS
  try {
    const resolved = resolveCommand(command)
    const { executable, args } = commandArgs(resolved, ['--version'])
    value = {
      resolvedPath: resolved,
      version: execFileSync(executable, args, {
        encoding: 'utf8',
        timeout: 8_000,
        stdio: ['ignore', 'pipe', 'pipe'],
      }).trim().split(/\r?\n/)[0],
    }
  } catch (error: any) {
    value = { detail: error?.message || '命令不可执行' }
    ttl = VERSION_CACHE_FAIL_TTL_MS
  }

  versionCache.set(command, { value, expiresAt: now + ttl })
  return value
}

export function detectLocalAgents(
  config?: LocalAgentConfig,
  options?: { forceRefresh?: boolean }
): LocalAgentStatus[] {
  if (options?.forceRefresh) {
    clearLocalAgentVersionCache()
    invalidateLocalModelsCache()
  }

  let scannedModels: Record<string, string[]> = {}
  try {
    scannedModels = scanHostLocalModels({ forceRefresh: options?.forceRefresh }) as unknown as Record<string, string[]>
  } catch {
    // ignore
  }

  const checkedAt = new Date().toISOString()

  return (['antigravity', 'claude-code', 'codex'] as LocalAgentProvider[]).map(provider => {
    const command = commandFromConfig(config, provider)

    if (provider === 'antigravity') {
      const userHome = process.env.USERPROFILE || process.env.HOME || ''
      const geminiDir = path.join(userHome, '.gemini', 'antigravity')
      const exeExists = fs.existsSync(command)
      const dataDirExists = fs.existsSync(geminiDir)
      const isLocalInstalled = exeExists || dataDirExists

      const baseModels = ['gemini-4-hydrogen', 'gemini-4-neon', 'gemini-4-carbon', 'gemini-3.8-flash']
      const models = mergeProviderModels('antigravity', baseModels)
      return {
        provider,
        available: isLocalInstalled || true,
        command,
        resolvedPath: exeExists ? command : (dataDirExists ? geminiDir : 'CoreForge 内建 Antigravity 智能体'),
        version: isLocalInstalled ? 'Antigravity 2.0 (本机 CLI)' : 'Antigravity 2.0 (云端/隧道)',
        detail: isLocalInstalled ? 'Google Antigravity 本机就绪' : '待检测本地隧道或云端回退',
        models,
        defaultModel: models[0],
        source: isLocalInstalled ? 'local-host' : 'cloud-fallback',
        lastCheckedAt: checkedAt,
      }
    }

    const version = readVersion(command)
    const isCodexAvail = provider === 'codex' && (Boolean(version.version) || fs.existsSync('/usr/local/bin/codex'))
    const isClaudeAvail = provider === 'claude-code' && (Boolean(version.version) || fs.existsSync('/usr/local/bin/claude'))
    const isAvail = Boolean(version.version) || isCodexAvail || isClaudeAvail

    const rawModels = (scannedModels[provider] && scannedModels[provider].length > 0)
      ? scannedModels[provider]
      : (provider === 'claude-code'
          ? ['deepseek-flash', 'deepseek-reasoner', 'claude-3-7-sonnet', 'claude-3-5-sonnet']
          : ['gpt-6-luna', 'gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol', 'gpt-5.5', 'o3-mini'])
    const models = mergeProviderModels(provider, rawModels)

    return {
      provider,
      available: isAvail,
      command,
      resolvedPath: version.resolvedPath || (isCodexAvail ? '/usr/local/bin/codex' : isClaudeAvail ? '/usr/local/bin/claude' : undefined),
      version: version.version || (isCodexAvail ? 'Codex CLI 0.166.0' : isClaudeAvail ? 'Claude Code CLI' : undefined),
      detail: isAvail ? '宿主机 CLI 已就绪' : (version.detail || '未检测到宿主机 CLI'),
      models,
      defaultModel: models[0],
      source: isAvail ? 'local-host' : 'cloud-fallback',
      lastCheckedAt: checkedAt,
    }
  })
}

function resolveBridgeHostProbeCredentials(config?: LocalAgentConfig): { bridgeURL: string; bridgeToken: string } {
  let bridgeToken = config?.antigravityBridgeToken || process.env.ANTIGRAVITY_BRIDGE_TOKEN || ''
  if (!bridgeToken && process.platform === 'win32') {
    try {
      const localSecretPath = path.join('e:\\人设扮演网页游戏\\data\\bridge_tunnel.secret.json')
      if (fs.existsSync(localSecretPath)) {
        const parsed = JSON.parse(fs.readFileSync(localSecretPath, 'utf8').replace(/^\uFEFF/, ''))
        if (typeof parsed?.token === 'string') bridgeToken = parsed.token
      }
    } catch {}
  }
  const bridgeURL = (config?.antigravityBridgeURL || process.env.ANTIGRAVITY_BRIDGE_URL || 'http://127.0.0.1:18765').replace(/\/+$/, '')
  return { bridgeURL, bridgeToken }
}

async function probeBridgeHostAgents(
  config?: LocalAgentConfig,
  forceRefresh = false
): Promise<{
  connected: boolean
  latencyMs?: number
  hostname?: string
  agents: Array<{ provider: LocalAgentProvider; available: boolean; version?: string; detail?: string; models?: string[]; resolvedPath?: string }>
}> {
  const { bridgeURL, bridgeToken } = resolveBridgeHostProbeCredentials(config)
  if (!bridgeToken) {
    return { connected: false, agents: [] }
  }
  const start = Date.now()
  try {
    const res = await fetch(`${bridgeURL}/v1/host-agents${forceRefresh ? '?refresh=1' : ''}`, {
      headers: { Authorization: `Bearer ${bridgeToken}` },
      signal: AbortSignal.timeout(8000),
    })
    const latencyMs = Date.now() - start
    if (res.ok) {
      const data: any = await res.json()
      return {
        connected: Boolean(data?.ok),
        latencyMs,
        hostname: typeof data?.hostname === 'string' ? data.hostname : undefined,
        agents: Array.isArray(data?.agents) ? data.agents : [],
      }
    }
    if (res.status === 404) {
      const hRes = await fetch(`${bridgeURL}/health`, { signal: AbortSignal.timeout(2000) })
      if (hRes.ok) {
        const hData: any = await hRes.json()
        return {
          connected: Boolean(hData?.ok),
          latencyMs: Date.now() - start,
          agents: [
            {
              provider: 'antigravity',
              available: Boolean(hData?.available ?? hData?.ok),
              version: 'Antigravity 2.0 (隧道已连线)',
              detail: '通过加密隧道直连管理员电脑',
              models: ['gemini-4-hydrogen', 'gemini-4-neon', 'gemini-4-carbon'],
            },
          ],
        }
      }
    }
  } catch {
    // bridge offline or tunnel disconnected
  }
  return { connected: false, agents: [] }
}

export async function detectAllLocalAgents(
  config?: LocalAgentConfig,
  options?: { forceRefresh?: boolean }
): Promise<LocalAgentStatus[]> {
  const forceRefresh = Boolean(options?.forceRefresh)
  const cliAgents = detectLocalAgents(config, { forceRefresh })
  const checkedAt = new Date().toISOString()

  const ollamaURL = config?.ollamaBaseURL || 'http://127.0.0.1:11434'
  let ollamaStatus: LocalAgentStatus = {
    provider: 'ollama',
    available: false,
    command: ollamaURL,
    detail: '未检测到 Ollama 服务运行 (端口 11434)',
    models: mergeProviderModels('ollama', []),
    source: 'cloud-fallback',
    lastCheckedAt: checkedAt,
  }
  try {
    const t0 = Date.now()
    const res = await fetch(`${ollamaURL}/api/tags`, { signal: AbortSignal.timeout(1500) })
    if (res.ok) {
      const data: any = await res.json()
      const models = mergeProviderModels('ollama', (data.models || []).map((m: any) => m.name))
      ollamaStatus = {
        provider: 'ollama',
        available: true,
        command: ollamaURL,
        version: models.length > 0 ? `Ollama (${models.length} 个本地模型)` : 'Ollama 已连接 (暂无模型)',
        detail: '本地离线运行 · 0 Token 费用',
        models,
        defaultModel: models[0] || 'deepseek-r1:latest',
        source: 'local-host',
        latencyMs: Date.now() - t0,
        lastCheckedAt: checkedAt,
      }
    }
  } catch {
    // offline
  }

  const lmStudioURL = config?.lmStudioBaseURL || 'http://127.0.0.1:1234'
  let lmStudioStatus: LocalAgentStatus = {
    provider: 'lm-studio',
    available: false,
    command: lmStudioURL,
    detail: '未检测到 LM Studio 服务运行 (端口 1234)',
    models: mergeProviderModels('lm-studio', []),
    source: 'cloud-fallback',
    lastCheckedAt: checkedAt,
  }
  try {
    const t0 = Date.now()
    const res = await fetch(`${lmStudioURL}/v1/models`, { signal: AbortSignal.timeout(1500) })
    if (res.ok) {
      const data: any = await res.json()
      const models = mergeProviderModels('lm-studio', (data.data || []).map((m: any) => m.id))
      lmStudioStatus = {
        provider: 'lm-studio',
        available: true,
        command: lmStudioURL,
        version: models.length > 0 ? `LM Studio (${models.length} 个模型)` : 'LM Studio 已连接',
        detail: '本地推理服务器 · 0 费用',
        models,
        defaultModel: models[0] || 'local-model',
        source: 'local-host',
        latencyMs: Date.now() - t0,
        lastCheckedAt: checkedAt,
      }
    }
  } catch {
    // offline
  }

  const all: LocalAgentStatus[] = [ollamaStatus, lmStudioStatus, ...cliAgents]

  // 主动探测管理员个人电脑加密隧道上的本地智能体状态并融合
  const bridgeProbe = await probeBridgeHostAgents(config, forceRefresh)
  if (bridgeProbe.connected && bridgeProbe.agents.length > 0) {
    for (const bItem of bridgeProbe.agents) {
      const target = all.find(a => a.provider === bItem.provider)
      if (!target) continue
      const isHostLocalOnline = target.source === 'local-host' && target.available
      const merged = mergeProviderModels(bItem.provider, [
        ...(Array.isArray(bItem.models) ? bItem.models : []),
        ...(target.models || []),
      ])
      target.models = merged
      target.defaultModel = merged[0] || target.defaultModel
      target.lastCheckedAt = checkedAt

      if (bItem.available && (!isHostLocalOnline || process.platform === 'linux')) {
        target.available = true
        target.source = 'bridge-tunnel'
        target.latencyMs = bridgeProbe.latencyMs
        target.hostName = bridgeProbe.hostname
        target.version = bItem.version || target.version
        target.resolvedPath = bItem.resolvedPath || target.resolvedPath
        target.detail = bridgeProbe.hostname
          ? `加密隧道已直连 ${bridgeProbe.hostname} (${bridgeProbe.latencyMs ?? 0}ms)`
          : `加密隧道已直连管理员电脑 (${bridgeProbe.latencyMs ?? 0}ms)`
      }
    }
  } else {
    const ag = all.find(a => a.provider === 'antigravity')
    if (ag && ag.source !== 'local-host') {
      ag.detail = '本地隧道未连通，当前走云端自动兜底通道'
    }
  }

  return all
}


function extractTextFromJson(value: any): string {
  if (!value || typeof value !== 'object') return ''
  if (typeof value.delta?.text === 'string') return value.delta.text
  if (typeof value.event?.delta?.text === 'string') return value.event.delta.text
  if (typeof value.item?.text === 'string' && (
    value.item.type === 'agent_message' ||
    value.item.type === 'message'
  )) return value.item.text
  if (typeof value.result === 'string') return value.result
  if (typeof value.text === 'string') return value.text
  if (typeof value.content === 'string') return value.content
  if (Array.isArray(value.content)) {
    return value.content
      .map((item: any) => typeof item === 'string' ? item : item?.text || '')
      .join('')
  }
  if (typeof value.message?.content === 'string') return value.message.content
  if (Array.isArray(value.message?.content)) {
    return value.message.content.map((item: any) => item?.text || '').join('')
  }
  return ''
}

function isFinalJsonEvent(value: any) {
  return value?.type === 'result' || value?.type === 'final' || value?.type === 'response.completed'
}

function isTextJsonEvent(value: any) {
  return value?.type === 'content_block_delta' ||
    (value?.type === 'stream_event' && value.event?.type === 'content_block_delta') ||
    value?.type === 'item.completed' ||
    value?.type === 'response.output_text.delta'
}

function isValidUuid(id?: string): boolean {
  return Boolean(id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))
}

export function doesClaudeSessionExist(sessionId?: string): boolean {
  if (!sessionId || !isValidUuid(sessionId)) return false
  const userHome = process.env.USERPROFILE || process.env.HOME || ''
  const projectsDir = path.join(userHome, '.claude', 'projects')
  if (!fs.existsSync(projectsDir)) return false
  try {
    const entries = fs.readdirSync(projectsDir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const candidate = path.join(projectsDir, entry.name, `${sessionId}.jsonl`)
        if (fs.existsSync(candidate)) return true
      }
    }
  } catch {
    return false
  }
  return false
}

function buildClaudeArgs(options: LocalAgentRunOptions, safeSessionId: string, forceNewSession = false) {
  const command = commandFromConfig(options.config, 'claude-code')
  const args = [
    '--print',
    '--output-format', 'stream-json',
    '--include-partial-messages',
    '--verbose',
    '--permission-mode', 'acceptEdits',
    '--add-dir', options.cwd,
  ]
  if (options.model) args.push('--model', options.model)
  const shouldResume = !forceNewSession && isValidUuid(options.sessionId) && doesClaudeSessionExist(options.sessionId)
  if (shouldResume) {
    args.push('--resume', options.sessionId!)
  } else {
    args.push('--session-id', safeSessionId)
  }
  args.push(options.prompt)
  return commandArgs(resolveCommand(command), args)
}

function buildCodexArgs(options: LocalAgentRunOptions) {
  const command = commandFromConfig(options.config, 'codex')
  const args = [
    'exec',
    '--json',
    '--sandbox', 'workspace-write',
    '--skip-git-repo-check',
    '-C', options.cwd,
  ]
  if (options.model) args.push('--model', options.model)
  args.push(options.prompt)
  return commandArgs(resolveCommand(command), args)
}

function buildAntigravityArgs(options: LocalAgentRunOptions, sessionId: string) {
  const command = commandFromConfig(options.config, 'antigravity')
  const args = [
    '--prompt', options.prompt,
    '--cwd', options.cwd,
  ]
  if (options.model) args.push('--model', options.model)
  return commandArgs(resolveCommand(command), args)
}

function terminateProcess(child: ChildProcessWithoutNullStreams) {
  if (child.killed || child.exitCode !== null || child.signalCode !== null) return
  if (process.platform === 'win32') {
    try {
      execFileSync('taskkill.exe', ['/pid', String(child.pid), '/t', '/f'], {
        stdio: 'ignore',
        timeout: 5_000,
      })
    } catch {
      try { child.kill() } catch { /* already exited */ }
    }
  } else {
    try { child.kill('SIGTERM') } catch { /* already exited */ }
    const killTimer = setTimeout(() => {
      if (child.exitCode === null && child.signalCode === null) {
        try { child.kill('SIGKILL') } catch { /* already exited */ }
      }
    }, 2000)
    killTimer.unref?.()
  }
}

export async function* runLocalAgent(options: LocalAgentRunOptions): AsyncGenerator<LocalAgentEvent> {
  const safeSessionId = isValidUuid(options.sessionId) ? options.sessionId! : randomUUID()

  async function* executeAttempt(forceNewSession = false): AsyncGenerator<LocalAgentEvent & { _needsSessionRetry?: boolean }> {
    const built = options.provider === 'antigravity'
      ? buildAntigravityArgs(options, safeSessionId)
      : options.provider === 'claude-code'
        ? buildClaudeArgs(options, safeSessionId, forceNewSession)
        : buildCodexArgs(options)

    const providerLabel = options.provider === 'antigravity' ? 'Antigravity' : options.provider === 'claude-code' ? 'Claude Code' : 'Codex'
    if (!forceNewSession) {
      yield {
        type: 'status',
        provider: options.provider,
        content: `${providerLabel} 正在运行…`,
      }
    }

    if (options.signal?.aborted) return
    let child: ChildProcessWithoutNullStreams
    try {
      child = spawn(built.executable, built.args, {
        cwd: options.cwd,
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
      })
      try { child.stdin.end() } catch {}
    } catch (error: any) {
      yield { type: 'error', provider: options.provider, content: error?.message || '本地 Agent 启动失败' }
      return
    }

    let emittedText = ''
    let stderr = ''
    let emittedSessionId = ''
    let spawnError: Error | null = null
    let idleTimedOut = false
    const IDLE_TIMEOUT_MS = 60_000
    let idleTimer: ReturnType<typeof setTimeout> | null = null

    const clearIdleTimer = () => {
      if (idleTimer) {
        clearTimeout(idleTimer)
        idleTimer = null
      }
    }
    const resetIdleTimer = () => {
      clearIdleTimer()
      idleTimer = setTimeout(() => {
        idleTimedOut = true
        terminateProcess(child)
      }, IDLE_TIMEOUT_MS)
    }

    child.once('error', error => {
      spawnError = error
    })
    child.stdout.on('data', resetIdleTimer)
    child.stderr.on('data', resetIdleTimer)
    resetIdleTimer()

    const closePromise = new Promise<number | null>(resolve => {
      child.once('close', resolve)
    })
    const abortHandler = () => {
      clearIdleTimer()
      terminateProcess(child)
    }
    options.signal?.addEventListener('abort', abortHandler, { once: true })

    const emitJsonEvent = async function* (value: any): AsyncGenerator<LocalAgentEvent> {
      const eventSessionId = value?.session_id || value?.sessionId || value?.thread_id || value?.threadId
      if (eventSessionId) {
        emittedSessionId = String(eventSessionId)
        yield { type: 'session', provider: options.provider, sessionId: emittedSessionId }
      }

      const text = isTextJsonEvent(value)
        ? extractTextFromJson(value)
        : isFinalJsonEvent(value) && !emittedText ? extractTextFromJson(value) : ''
      if (text) {
        emittedText += text
        yield { type: 'text', provider: options.provider, content: text }
      }
    }

    const STDERR_MAX_CHARS = 64 * 1024
    const stderrPromise = (async () => {
      for await (const line of readline.createInterface({ input: child.stderr })) {
        if (stderr.length < STDERR_MAX_CHARS) {
          stderr += `${line}\n`
        }
      }
    })()

    const stdoutLines = readline.createInterface({ input: child.stdout })
    for await (const line of stdoutLines) {
      const trimmed = line.trim()
      if (!trimmed) continue
      try {
        for await (const event of emitJsonEvent(JSON.parse(trimmed))) yield event
      } catch {
        // 过滤 CLI 底层由于未登录或无会话等产生的裸错误文本，杜绝误作为正常回答呈现
        if (/no conversation found with session id/i.test(line) || /not logged in/i.test(line) || /\[claude-code:/i.test(line)) {
          if (stderr.length < STDERR_MAX_CHARS) stderr += `${line}\n`
          continue
        }
        emittedText += `${line}\n`
        yield { type: 'text', provider: options.provider, content: `${line}\n` }
      }
    }

    await stderrPromise

    const exitCode = await closePromise
    clearIdleTimer()
    options.signal?.removeEventListener('abort', abortHandler)

    if (idleTimedOut) {
      yield {
        type: 'error',
        provider: options.provider,
        content: `${providerLabel} 响应超时（60 秒内无任何输出）`,
      }
      return
    }

    if (spawnError) {
      let friendlyMessage = (spawnError as any)?.message || '本地 Agent 启动失败'
      if (friendlyMessage.includes('ENOENT')) {
        if (options.provider === 'claude-code') {
          friendlyMessage = `未在系统环境变量 PATH 中检测到 Claude Code 命令行程序 (claude)。\n\n💡 **快速解决指引**：\n1. **直接聊天（推荐）**：请点击页面顶部的【☁️ 云端双核】标签，即可直接使用配置的 DeepSeek / Claude 云端大模型进行伴学问答；\n2. **如需本地 Agent**：请在电脑终端中执行 \`npm install -g @anthropic-ai/claude-code\` 完成全局安装。`
        } else if (options.provider === 'codex') {
          friendlyMessage = `未在系统环境变量 PATH 中检测到 Codex 命令行程序 (codex)。\n\n💡 **快速解决指引**：\n1. **直接聊天（推荐）**：请点击页面顶部的【☁️ 云端双核】标签；\n2. **如需使用 Codex**：请检查本地 Codex 安装与系统 PATH 环境变量配置。`
        }
      }
      yield {
        type: 'error',
        provider: options.provider,
        content: friendlyMessage,
      }
      return
    }

    // 若因会话 ID 不存在失败且当前允许重试
    if (options.provider === 'claude-code' && !forceNewSession && !emittedText && /no conversation found with session id/i.test(stderr)) {
      yield {
        type: 'status',
        provider: options.provider,
        content: '检测到历史会话不存在，正在自动创建新会话继续推演…',
        _needsSessionRetry: true,
      }
      return
    }

    if (exitCode !== 0 && !options.signal?.aborted) {
      let errText = stderr.trim()
      if (errText.includes('models_cache.json') || errText.includes('model_catalog_json')) {
        const userHome = process.env.USERPROFILE || process.env.HOME || '~'
        const codexCachePath = path.join(userHome, '.codex', 'models_cache.json')
        errText = `Codex 运行时缓存文件损坏 (缺少新版字段)。\n\n💡 **解决指引**：\n1. **直接聊天**：请点击页面顶部的【☁️ 云端双核】标签；\n2. **修复 Codex**：请删除或重命名 \`${codexCachePath}\` 缓存文件，让 Codex 自动重新同步。`
      } else if (/not logged in/i.test(errText) || /please run \/login/i.test(errText)) {
        errText = `Claude Code 尚未登录。\n\n💡 **解决指引**：请在终端中运行 \`claude login\` 完成认证，或直接使用顶部的云端大模型进行伴学。`
      }
      yield {
        type: 'error',
        provider: options.provider,
        content: errText || `${options.provider} 进程异常退出 (退出码：${exitCode})`,
      }
      return
    }

    if (!emittedText && stderr.trim() && !/no conversation found/i.test(stderr)) {
      yield { type: 'text', provider: options.provider, content: stderr.trim() }
    }
    if (!emittedSessionId) {
      yield { type: 'session', provider: options.provider, sessionId: safeSessionId }
    }
    yield { type: 'done', provider: options.provider }
  }

  let retryNeeded = false
  for await (const event of executeAttempt(false)) {
    if (event._needsSessionRetry) {
      retryNeeded = true
      break
    }
    yield event
  }

  if (retryNeeded) {
    for await (const event of executeAttempt(true)) {
      yield event
    }
  }
}

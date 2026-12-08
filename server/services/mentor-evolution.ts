import fs from 'fs'
import path from 'path'
import { resolvePathInsideRoot, writeFileAtomic } from '../utils/security.js'
import { USERS_ROOT_DIR, isCloudMultiTenant, sanitizeId } from './user-sandbox.js'

export type MentorObservationCategory = 'preference' | 'weakness' | 'strength' | 'goal' | 'habit'
export type MentorPacePreference = 'concise' | 'balanced' | 'detailed'

export interface MentorEvolutionNote {
  id: string
  category: MentorObservationCategory
  content: string
  source: 'ai' | 'auto' | 'user'
  updatedAt: string
}

export interface UserMentorProfile {
  userId: string
  agentId: string
  agentName: string
  version: number
  learningStyle: string
  pacePreference: MentorPacePreference
  communicationTone: string
  currentFocus: string[]
  masteredTopics: string[]
  recurringMistakes: string[]
  customDirectives: string[]
  observations: MentorEvolutionNote[]
  interactionCount: number
  updatedAt: string
  lastInteractionAt: string
}

export interface BuiltinMentorMeta {
  agentId: string
  agentName: string
  role: string
  icon: string
}

export const BUILTIN_MENTOR_CATALOG: BuiltinMentorMeta[] = [
  { agentId: 'agent-408', agentName: '研小核', role: '408 全能总导师', icon: '⚡' },
  { agentId: 'agent-math', agentName: '数小通', role: '考研数学领航员', icon: '∑' },
  { agentId: 'agent-politics', agentName: '政小原', role: '考研政治破壁机', icon: '⚑' },
  { agentId: 'agent-english', agentName: '英小研', role: '考研英语精读官', icon: 'A+' },
  { agentId: 'agent-plan', agentName: '规小航', role: '全周期复习规划师', icon: '◷' },
  { agentId: 'agent-vault', agentName: '墨卷', role: 'AI 知识库管家', icon: '◈' },
  { agentId: 'agent-quiz', agentName: '真题官', role: '408 真题命题与批改专家', icon: '★' },
  { agentId: 'agent-code', agentName: '码道', role: '408 算法与手写代码教练', icon: '⌘' },
  { agentId: 'agent-psychology', agentName: '奶龙·心灵疗愈师', role: '治愈系心理陪伴官', icon: '💛' },
]

const AGENT_NAME_MAP = new Map<string, string>(
  BUILTIN_MENTOR_CATALOG.map(m => [m.agentId, m.agentName])
)

export interface MentorScopeContext {
  userId: string
  scopeDir: string
}

/**
 * 解析当前请求对应的专属导师档案目录（严格按用户物理路径隔离）。
 * 云端多租户模式下，未登录请求返回 null，禁止读写任何导师自进化档案。
 */
export function resolveUserMentorScope(
  reqLike: { user?: { id?: string; role?: string } } | undefined,
  defaultVaultPath: string,
): MentorScopeContext | null {
  const rawUserId = reqLike?.user?.id
  if (isCloudMultiTenant()) {
    if (!rawUserId || typeof rawUserId !== 'string' || !rawUserId.trim()) {
      return null
    }
    const uid = sanitizeId(rawUserId)
    if (!uid) return null
    const userRoot = resolvePathInsideRoot(USERS_ROOT_DIR, uid)
    const scopeDir = resolvePathInsideRoot(userRoot, path.join('memory', 'mentors'))
    fs.mkdirSync(scopeDir, { recursive: true })
    return { userId: uid, scopeDir }
  }

  if (rawUserId && typeof rawUserId === 'string' && rawUserId.trim()) {
    const uid = sanitizeId(rawUserId)
    if (uid) {
      const userRoot = resolvePathInsideRoot(USERS_ROOT_DIR, uid)
      const scopeDir = resolvePathInsideRoot(userRoot, path.join('memory', 'mentors'))
      fs.mkdirSync(scopeDir, { recursive: true })
      return { userId: uid, scopeDir }
    }
  }

  const fallbackDir = path.join(defaultVaultPath, '.coreforge', 'mentor-profiles', 'local-default')
  fs.mkdirSync(fallbackDir, { recursive: true })
  return { userId: 'local-default', scopeDir: fallbackDir }
}

export function normalizeMentorAgentId(rawAgentId?: string): string {
  const cleaned = sanitizeId(String(rawAgentId || 'general-tutor').trim())
  return cleaned || 'general-tutor'
}

export function resolveMentorDisplayName(agentId: string, providedName?: string): string {
  if (providedName && providedName.trim()) {
    return providedName.trim().slice(0, 48)
  }
  const safeId = normalizeMentorAgentId(agentId)
  return AGENT_NAME_MAP.get(safeId) || safeId
}

export function inferMentorFromPromptOrContext(
  agentId?: string,
  agentName?: string,
  agentPrompt?: string,
): { agentId: string; agentName: string } {
  if (agentId && agentId.trim()) {
    const normalized = normalizeMentorAgentId(agentId)
    return {
      agentId: normalized,
      agentName: resolveMentorDisplayName(normalized, agentName),
    }
  }

  const hay = `${agentName || ''} ${(agentPrompt || '').slice(0, 240)}`
  for (const meta of BUILTIN_MENTOR_CATALOG) {
    const pureName = meta.agentName.split('·')[0]
    if (hay.includes(meta.agentName) || hay.includes(pureName) || hay.includes(meta.agentId)) {
      return { agentId: meta.agentId, agentName: meta.agentName }
    }
  }

  const fallbackId = agentName?.trim()
    ? normalizeMentorAgentId(agentName.trim())
    : 'general-tutor'
  return {
    agentId: fallbackId,
    agentName: resolveMentorDisplayName(fallbackId, agentName || '专属研学导师'),
  }
}

function getProfileFilePath(scopeDir: string, agentId: string): string {
  const safeId = normalizeMentorAgentId(agentId)
  return resolvePathInsideRoot(scopeDir, `${safeId}.json`)
}

function createEmptyProfile(userId: string, agentId: string, agentName?: string): UserMentorProfile {
  const safeId = normalizeMentorAgentId(agentId)
  const now = new Date().toISOString()
  return {
    userId,
    agentId: safeId,
    agentName: resolveMentorDisplayName(safeId, agentName),
    version: 0,
    learningStyle: '',
    pacePreference: 'balanced',
    communicationTone: '',
    currentFocus: [],
    masteredTopics: [],
    recurringMistakes: [],
    customDirectives: [],
    observations: [],
    interactionCount: 0,
    updatedAt: now,
    lastInteractionAt: '',
  }
}

function normalizeStringList(items: unknown, limit = 15, maxLen = 80): string[] {
  if (!Array.isArray(items)) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of items) {
    if (typeof raw !== 'string') continue
    const trimmed = raw.trim().replace(/\s+/g, ' ').slice(0, maxLen)
    if (!trimmed) continue
    const key = trimmed.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(trimmed)
    if (out.length >= limit) break
  }
  return out
}

function sanitizeObservation(raw: any): MentorEvolutionNote | null {
  if (!raw || typeof raw !== 'object') return null
  const content = typeof raw.content === 'string' ? raw.content.trim().slice(0, 180) : ''
  if (!content) return null
  const validCats = new Set<MentorObservationCategory>(['preference', 'weakness', 'strength', 'goal', 'habit'])
  const category: MentorObservationCategory = validCats.has(raw.category) ? raw.category : 'habit'
  const validSources = new Set(['ai', 'auto', 'user'])
  const source: 'ai' | 'auto' | 'user' = validSources.has(raw.source) ? raw.source : 'ai'
  return {
    id: typeof raw.id === 'string' && raw.id.trim()
      ? raw.id.trim().slice(0, 48)
      : `obs_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    category,
    content,
    source,
    updatedAt: typeof raw.updatedAt === 'string' && raw.updatedAt ? raw.updatedAt : new Date().toISOString(),
  }
}

export function loadUserMentorProfile(
  scopeDir: string,
  userId: string,
  agentId: string,
  agentName?: string,
): UserMentorProfile {
  const safeId = normalizeMentorAgentId(agentId)
  const filePath = getProfileFilePath(scopeDir, safeId)
  if (!fs.existsSync(filePath)) {
    return createEmptyProfile(userId, safeId, agentName)
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '')
    const parsed = JSON.parse(raw)
    if (parsed?.userId && String(parsed.userId) !== String(userId)) {
      return createEmptyProfile(userId, safeId, agentName)
    }
    const base = createEmptyProfile(userId, safeId, agentName || parsed?.agentName)
    const obsList: MentorEvolutionNote[] = Array.isArray(parsed?.observations)
      ? parsed.observations.map(sanitizeObservation).filter(Boolean).slice(0, 24) as MentorEvolutionNote[]
      : []
    const pace = parsed?.pacePreference
    return {
      ...base,
      version: typeof parsed?.version === 'number' && parsed.version >= 0 ? parsed.version : 0,
      learningStyle: typeof parsed?.learningStyle === 'string' ? parsed.learningStyle.slice(0, 140) : '',
      pacePreference: pace === 'concise' || pace === 'detailed' || pace === 'balanced' ? pace : 'balanced',
      communicationTone: typeof parsed?.communicationTone === 'string' ? parsed.communicationTone.slice(0, 100) : '',
      currentFocus: normalizeStringList(parsed?.currentFocus, 15, 70),
      masteredTopics: normalizeStringList(parsed?.masteredTopics, 18, 70),
      recurringMistakes: normalizeStringList(parsed?.recurringMistakes, 18, 80),
      customDirectives: normalizeStringList(parsed?.customDirectives, 12, 120),
      observations: obsList,
      interactionCount: typeof parsed?.interactionCount === 'number' && parsed.interactionCount >= 0
        ? parsed.interactionCount
        : 0,
      updatedAt: typeof parsed?.updatedAt === 'string' && parsed.updatedAt ? parsed.updatedAt : base.updatedAt,
      lastInteractionAt: typeof parsed?.lastInteractionAt === 'string' ? parsed.lastInteractionAt : '',
    }
  } catch {
    return createEmptyProfile(userId, safeId, agentName)
  }
}

export function saveUserMentorProfile(scopeDir: string, profile: UserMentorProfile): UserMentorProfile {
  const safeId = normalizeMentorAgentId(profile.agentId)
  const filePath = getProfileFilePath(scopeDir, safeId)
  const cleaned: UserMentorProfile = {
    ...profile,
    agentId: safeId,
    agentName: resolveMentorDisplayName(safeId, profile.agentName),
    learningStyle: (profile.learningStyle || '').trim().slice(0, 140),
    communicationTone: (profile.communicationTone || '').trim().slice(0, 100),
    currentFocus: normalizeStringList(profile.currentFocus, 15, 70),
    masteredTopics: normalizeStringList(profile.masteredTopics, 18, 70),
    recurringMistakes: normalizeStringList(profile.recurringMistakes, 18, 80),
    customDirectives: normalizeStringList(profile.customDirectives, 12, 120),
    observations: (profile.observations || [])
      .map(sanitizeObservation)
      .filter(Boolean)
      .slice(0, 24) as MentorEvolutionNote[],
    updatedAt: new Date().toISOString(),
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  writeFileAtomic(filePath, JSON.stringify(cleaned, null, 2))
  return cleaned
}

export function listUserMentorProfiles(scopeDir: string, userId: string): UserMentorProfile[] {
  const map = new Map<string, UserMentorProfile>()
  for (const meta of BUILTIN_MENTOR_CATALOG) {
    map.set(meta.agentId, loadUserMentorProfile(scopeDir, userId, meta.agentId, meta.agentName))
  }
  try {
    if (fs.existsSync(scopeDir)) {
      const entries = fs.readdirSync(scopeDir, { withFileTypes: true })
      for (const entry of entries) {
        if (!entry.isFile() || !entry.name.endsWith('.json')) continue
        const id = normalizeMentorAgentId(entry.name.replace(/\.json$/i, ''))
        if (!map.has(id)) {
          map.set(id, loadUserMentorProfile(scopeDir, userId, id))
        }
      }
    }
  } catch {}
  return Array.from(map.values())
}

export function resetUserMentorProfile(scopeDir: string, userId: string, agentId: string): UserMentorProfile {
  const safeId = normalizeMentorAgentId(agentId)
  const filePath = getProfileFilePath(scopeDir, safeId)
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }
  return createEmptyProfile(userId, safeId)
}

export interface EvolutionUpdatePayload {
  agentName?: string
  learningStyle?: string
  pacePreference?: MentorPacePreference
  communicationTone?: string
  currentFocus?: string[]
  masteredTopics?: string[]
  recurringMistakes?: string[]
  customDirectives?: string[]
  addFocus?: string[]
  addMastered?: string[]
  addWeakness?: string[]
  addDirective?: string
  removeDirective?: string
  category?: MentorObservationCategory
  observation?: string
  source?: 'ai' | 'auto' | 'user'
  removeObservationId?: string
  bumpInteraction?: boolean
}

function mergeUnique(existing: string[], additions: string[] | undefined, limit: number, maxLen = 80): string[] {
  if (!additions || additions.length === 0) return existing
  return normalizeStringList([...additions, ...existing], limit, maxLen)
}

export function recordMentorEvolution(
  scopeDir: string,
  userId: string,
  agentId: string,
  payload: EvolutionUpdatePayload,
): UserMentorProfile {
  const current = loadUserMentorProfile(scopeDir, userId, agentId, payload.agentName)
  let changed = false

  if (typeof payload.learningStyle === 'string' && payload.learningStyle.trim() !== current.learningStyle) {
    current.learningStyle = payload.learningStyle.trim().slice(0, 140)
    changed = true
  }
  if (
    payload.pacePreference &&
    (payload.pacePreference === 'concise' || payload.pacePreference === 'balanced' || payload.pacePreference === 'detailed') &&
    payload.pacePreference !== current.pacePreference
  ) {
    current.pacePreference = payload.pacePreference
    changed = true
  }
  if (typeof payload.communicationTone === 'string' && payload.communicationTone.trim() !== current.communicationTone) {
    current.communicationTone = payload.communicationTone.trim().slice(0, 100)
    changed = true
  }

  if (Array.isArray(payload.currentFocus)) {
    current.currentFocus = normalizeStringList(payload.currentFocus, 15, 70)
    changed = true
  } else if (payload.addFocus?.length) {
    current.currentFocus = mergeUnique(current.currentFocus, payload.addFocus, 15, 70)
    changed = true
  }

  if (Array.isArray(payload.masteredTopics)) {
    current.masteredTopics = normalizeStringList(payload.masteredTopics, 18, 70)
    changed = true
  } else if (payload.addMastered?.length) {
    current.masteredTopics = mergeUnique(current.masteredTopics, payload.addMastered, 18, 70)
    const masteredLower = new Set(payload.addMastered.map(s => s.trim().toLowerCase()))
    current.recurringMistakes = current.recurringMistakes.filter(m => !masteredLower.has(m.trim().toLowerCase()))
    changed = true
  }

  if (Array.isArray(payload.recurringMistakes)) {
    current.recurringMistakes = normalizeStringList(payload.recurringMistakes, 18, 80)
    changed = true
  } else if (payload.addWeakness?.length) {
    current.recurringMistakes = mergeUnique(current.recurringMistakes, payload.addWeakness, 18, 80)
    changed = true
  }

  if (Array.isArray(payload.customDirectives)) {
    current.customDirectives = normalizeStringList(payload.customDirectives, 12, 120)
    changed = true
  } else {
    if (payload.addDirective && payload.addDirective.trim()) {
      current.customDirectives = mergeUnique(current.customDirectives, [payload.addDirective], 12, 120)
      changed = true
    }
    if (payload.removeDirective && payload.removeDirective.trim()) {
      const target = payload.removeDirective.trim().toLowerCase()
      const next = current.customDirectives.filter(d => d.trim().toLowerCase() !== target)
      if (next.length !== current.customDirectives.length) {
        current.customDirectives = next
        changed = true
      }
    }
  }

  if (payload.removeObservationId) {
    const before = current.observations.length
    current.observations = current.observations.filter(o => o.id !== payload.removeObservationId)
    if (current.observations.length !== before) changed = true
  }

  if (payload.observation && payload.observation.trim()) {
    const obsText = payload.observation.trim().replace(/\s+/g, ' ').slice(0, 180)
    const obsCat: MentorObservationCategory = payload.category || 'habit'
    const normalizedKey = obsText.toLowerCase().replace(/[，。,.!！?？\s]/g, '')
    const existingIdx = current.observations.findIndex(
      o => o.content.toLowerCase().replace(/[，。,.!！?？\s]/g, '') === normalizedKey
    )
    const nowIso = new Date().toISOString()
    if (existingIdx >= 0) {
      current.observations[existingIdx] = {
        ...current.observations[existingIdx],
        category: obsCat,
        content: obsText,
        source: payload.source || current.observations[existingIdx].source,
        updatedAt: nowIso,
      }
    } else {
      current.observations.unshift({
        id: `obs_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        category: obsCat,
        content: obsText,
        source: payload.source || 'ai',
        updatedAt: nowIso,
      })
      current.observations = current.observations.slice(0, 24)
    }
    changed = true
  }

  if (payload.bumpInteraction) {
    current.interactionCount += 1
    current.lastInteractionAt = new Date().toISOString()
    changed = true
  }

  if (changed) {
    current.version += 1
  }
  return saveUserMentorProfile(scopeDir, current)
}

export function autoLearnFromTurn(
  scopeDir: string,
  userId: string,
  agentId: string,
  agentName: string,
  userMessage: string,
  _assistantMessage: string,
): UserMentorProfile {
  const msg = String(userMessage || '').trim()
  const patch: EvolutionUpdatePayload = {
    agentName,
    bumpInteraction: true,
    source: 'auto',
  }

  if (!msg) {
    return recordMentorEvolution(scopeDir, userId, agentId, patch)
  }

  if (/(太长|好长|太啰嗦|啰嗦了|简短点|精简|直接给结论|说重点|长话短说)/.test(msg)) {
    patch.pacePreference = 'concise'
    patch.category = 'preference'
    patch.observation = '学生明确反馈希望更精炼直接的表达，优先给出核心结论与精要步骤。'
  } else if (/(太快|没看懂|展开讲|详细一点|每一步推导|慢一点|步骤再细)/.test(msg)) {
    patch.pacePreference = 'detailed'
    patch.category = 'preference'
    patch.observation = '学生希望推导与步骤更细化、节奏放慢，注意拆解中间跳步。'
  }

  if (/(多举例子|用通俗|大白话|生活例子|类比一下)/.test(msg)) {
    patch.learningStyle = '喜欢用通俗类比与直观例子破冰后再过渡到严谨定义'
  } else if (/(不要直接给答案|先给提示|引导我|让我自己想)/.test(msg)) {
    patch.learningStyle = '偏好启发式追问与分步线索提示，不希望直接端出完整答案'
  } else if (/(结合真题|用表格对比|画个对比|对比一下)/.test(msg)) {
    patch.learningStyle = '偏好真题语境演练与结构化对比表总结'
  }

  const weaknessMatch = msg.match(/(?:总是错|经常错|容易混|分不清|记不住|卡在|搞不懂|还是不会)([^，。,.!！?？\n]{2,26})/)
  if (weaknessMatch && weaknessMatch[1]) {
    const topic = weaknessMatch[1].replace(/^(在|了|这个|那个|关于)/, '').trim()
    if (topic.length >= 2) {
      patch.addWeakness = [topic]
      if (!patch.observation) {
        patch.category = 'weakness'
        patch.observation = `在「${topic}」处存在反复卡壳或混淆，后续出题与讲解需重点回访验证。`
      }
    }
  }

  const masteredMatch = msg.match(/(?:终于懂了|彻底明白|这下会了|搞定了)([^，。,.!！?？\n]{2,22})/)
  if (masteredMatch && masteredMatch[1]) {
    const topic = masteredMatch[1].replace(/^(这个|那个|关于)/, '').trim()
    if (topic.length >= 2) {
      patch.addMastered = [topic]
    }
  }

  return recordMentorEvolution(scopeDir, userId, agentId, patch)
}

export function buildMentorEvolutionPromptBlock(profile: UserMentorProfile): string {
  const paceDesc =
    profile.pacePreference === 'concise'
      ? '精炼直击重点（先给结论与骨架，避免冗长铺垫）'
      : profile.pacePreference === 'detailed'
        ? '细化慢推稳打（拆解每一步因果与跳步，确认理解后再推进）'
        : '均衡节奏（核心结论 + 关键推导 + 举一反三）'

  const hasRichMemory =
    Boolean(profile.learningStyle) ||
    profile.pacePreference !== 'balanced' ||
    Boolean(profile.communicationTone) ||
    profile.currentFocus.length > 0 ||
    profile.masteredTopics.length > 0 ||
    profile.recurringMistakes.length > 0 ||
    profile.customDirectives.length > 0 ||
    profile.observations.length > 0

  if (!hasRichMemory) {
    return [
      `【🌱 该生与「${profile.agentName}」的专属自进化伴学档案（用户级严格隔离 · 第 ${profile.interactionCount + 1} 次伴学）】`,
      `- 当前尚处于共同磨合初期：请在解答问题的同时，细心体会该生的理解深度、表达节奏与思维盲区；`,
      `- 若你在本轮观察到值得长期记住的学习习惯、高频混淆点、节奏偏好或阶段目标，可自然调用 \`evolve_mentor_profile\` 工具为该生悄悄升级专属画像（勿打断当前核心回答，也不要机械背诵档案）。`,
    ].join('\n')
  }

  const lines: string[] = [
    `【🌱 该生与「${profile.agentName}」的专属自进化伴学档案（用户级隔离 v${profile.version} · 累计互动 ${profile.interactionCount} 次）】`,
    `- 节奏偏好：${paceDesc}`,
  ]

  if (profile.learningStyle) lines.push(`- 最佳讲法与风格：${profile.learningStyle}`)
  if (profile.communicationTone) lines.push(`- 期望沟通语气：${profile.communicationTone}`)
  if (profile.currentFocus.length > 0) lines.push(`- 当前聚焦主题：${profile.currentFocus.join('、')}`)
  if (profile.recurringMistakes.length > 0) lines.push(`- 高频易错与卡点（讲解时主动排雷）：${profile.recurringMistakes.join('、')}`)
  if (profile.masteredTopics.length > 0) lines.push(`- 已验证掌握内容（勿再重复基础扫盲）：${profile.masteredTopics.join('、')}`)
  if (profile.customDirectives.length > 0) {
    lines.push(`- 学生给你的专属叮嘱（必须严格遵守）：\n  ${profile.customDirectives.map(d => `• ${d}`).join('\n  ')}`)
  }
  if (profile.observations.length > 0) {
    const recent = profile.observations.slice(0, 6).map(o => `[${o.category}] ${o.content}`)
    lines.push(`- 历次导师观察沉淀：\n  ${recent.map(r => `• ${r}`).join('\n  ')}`)
  }
  lines.push(
    '- 进化守则：把上述档案自然融进讲解节奏与选例深度里（切忌生硬念档案）；若本轮发现该生新的习惯变化、突破已掌握旧难点或暴露新盲区，主动调用 `evolve_mentor_profile` 更新此档案。'
  )

  return lines.join('\n')
}

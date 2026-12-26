import { Router, type Request, type Response } from 'express'
import type { CognitiveDomain, EpisodicMemoryKind, MemoryOutcome } from '../../shared/cognitive.js'
import { withAgent } from '../agent-core/http.js'
import {
  applyEvolutionProposal,
  dismissEvolutionProposal,
  evaluateLearningOutcome,
  getEvolutionOverview,
  normalizeCognitiveDomain,
  revertEvolutionProposal,
} from '../agent-core/evolution.js'
import {
  getFiveLayerMemoryOverview,
  recordCoachingEpisode,
  refreshLongTermProfile,
} from '../agent-core/memory.js'
import { MULTI_AGENT_ROSTER, runFullTeamBriefing } from '../agent-core/multi-agent.js'
import { getAiClientForModel, getUserNotes } from '../context.js'
import { requireAuth } from '../middleware/auth.js'
import { consolidateTemporalMemories } from '../services/memory-consolidation.js'
import { resolveUserMentorScope } from '../services/mentor-evolution.js'
import { getRequestAgentMemoryPath, getRequestVaultPath } from '../services/user-sandbox.js'
import { database } from '../db/database.js'

export const cognitiveRouter = Router()

const VALID_DOMAINS = new Set<CognitiveDomain>(['cs_408', 'math', 'english', 'politics'])
const VALID_KINDS = new Set<EpisodicMemoryKind>([
  'quiz_mistake',
  'quiz_recovery',
  'coaching_turn',
  'sm2_review',
  'plan_evolution',
])
const VALID_OUTCOMES = new Set<MemoryOutcome>(['positive', 'negative', 'neutral'])

function noStore(res: Response) {
  res.setHeader('Cache-Control', 'private, no-store')
}

function getMentorScopeDir(req: Request, vaultPath: string): string | undefined {
  return resolveUserMentorScope(req, vaultPath)?.scopeDir
}

// ===== 五层认知记忆接口 =====

cognitiveRouter.get('/cognitive/memory', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const vaultPath = getRequestVaultPath(req)
    const memoryPath = getRequestAgentMemoryPath(req)
    const mentorScopeDir = getMentorScopeDir(req, vaultPath)
    const sessionId = typeof req.query.sessionId === 'string' ? req.query.sessionId : undefined
    const query = typeof req.query.query === 'string' ? req.query.query.slice(0, 200) : ''
    const rawDomain = typeof req.query.domain === 'string' ? req.query.domain : undefined
    const domain = rawDomain && VALID_DOMAINS.has(rawDomain as CognitiveDomain)
      ? (rawDomain as CognitiveDomain)
      : undefined
    const notes = query ? getUserNotes(userId, vaultPath) : undefined

    const overview = getFiveLayerMemoryOverview({
      userId,
      sessionId,
      domain,
      query,
      vaultPath,
      memoryPath,
      mentorScopeDir,
      notes,
    })
    res.json({ success: true, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '获取五层记忆状态失败' })
  }
})

cognitiveRouter.post('/cognitive/memory/consolidate', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const vaultPath = getRequestVaultPath(req)
    const memoryPath = getRequestAgentMemoryPath(req)
    const mentorScopeDir = getMentorScopeDir(req, vaultPath)
    const consolidation = consolidateTemporalMemories(vaultPath)
    const profile = refreshLongTermProfile({
      userId,
      vaultPath,
      memoryPath,
      mentorScopeDir,
    })
    res.json({ success: true, consolidation, profile })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '记忆巩固失败' })
  }
})

cognitiveRouter.post('/cognitive/memory/episode', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const body = (req.body || {}) as Record<string, unknown>
    const summary = typeof body.summary === 'string' ? body.summary.trim() : ''
    if (!summary) {
      res.status(400).json({ error: '缺少情景描述 summary' })
      return
    }
    const domain = VALID_DOMAINS.has(body.domain as CognitiveDomain)
      ? (body.domain as CognitiveDomain)
      : normalizeCognitiveDomain(typeof body.subject === 'string' ? body.subject : summary)
    const subject = typeof body.subject === 'string' && body.subject.trim()
      ? body.subject.trim().slice(0, 60)
      : domain
    const topic = typeof body.topic === 'string' && body.topic.trim()
      ? body.topic.trim().slice(0, 80)
      : subject
    const outcome = VALID_OUTCOMES.has(body.outcome as MemoryOutcome)
      ? (body.outcome as MemoryOutcome)
      : 'neutral'
    const kind = VALID_KINDS.has(body.kind as EpisodicMemoryKind)
      ? (body.kind as EpisodicMemoryKind)
      : 'coaching_turn'

    const episode = recordCoachingEpisode({
      userId,
      domain,
      subject,
      topic,
      summary,
      outcome,
    })
    if (kind !== 'coaching_turn') {
      database.insertMemoryEpisode(userId, {
        ...episode,
        kind,
      })
    }
    const vaultPath = getRequestVaultPath(req)
    const profile = refreshLongTermProfile({
      userId,
      vaultPath,
      memoryPath: getRequestAgentMemoryPath(req),
      mentorScopeDir: getMentorScopeDir(req, vaultPath),
    })
    res.json({ success: true, episode: { ...episode, kind }, profile })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '记录情景记忆失败' })
  }
})

// ===== 六角色多智能体协同接口 =====

cognitiveRouter.get('/cognitive/team', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const interventions = database.getStrategyInterventions(userId, { limit: 30 })
    const briefingCount = interventions.filter(i => i.source === 'team_briefing').length
    const chatCount = interventions.filter(i => i.source === 'chat').length
    res.json({
      success: true,
      roster: MULTI_AGENT_ROSTER,
      stats: {
        briefingCount,
        chatCount,
        totalInterventions: interventions.length,
        evaluatedCount: interventions.filter(i => i.evaluated).length,
      },
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '获取智能体协作团队失败' })
  }
})

const aiCollaborateHandler = withAgent('tutor', async (req, res, run) => {
  noStore(res)
  run.stage('reasoning')
  const userId = req.user!.id
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.slice(0, 600) : ''
  const vaultPath = getRequestVaultPath(req)
  const target = getAiClientForModel()
  const report = await runFullTeamBriefing({
    userId,
    prompt,
    vaultPath,
    memoryPath: getRequestAgentMemoryPath(req),
    mentorScopeDir: getMentorScopeDir(req, vaultPath),
    useAi: true,
    client: target?.client || null,
    model: target?.endpoint?.defaultModel || target?.endpoint?.models?.[0] || target?.model,
    signal: run.signal,
  })
  if (run.signal.aborted) return
  run.observe('done')
  res.json({ success: true, report })
})

cognitiveRouter.post('/cognitive/collaborate', requireAuth, async (req, res) => {
  const useAi = Boolean(req.body?.useAi)
  if (useAi) {
    await aiCollaborateHandler(req, res)
    return
  }
  noStore(res)
  try {
    const userId = req.user!.id
    const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.slice(0, 600) : ''
    const vaultPath = getRequestVaultPath(req)
    const report = await runFullTeamBriefing({
      userId,
      prompt,
      vaultPath,
      memoryPath: getRequestAgentMemoryPath(req),
      mentorScopeDir: getMentorScopeDir(req, vaultPath),
      useAi: false,
    })
    res.json({ success: true, report })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '协同会诊执行失败' })
  }
})

// ===== 自我进化系统接口 =====

cognitiveRouter.get('/cognitive/evolution', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const overview = getEvolutionOverview(userId)
    res.json({ success: true, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '获取自我进化状态失败' })
  }
})

cognitiveRouter.post('/cognitive/evolution/evaluate', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const feedback = evaluateLearningOutcome(userId, { source: 'manual' })
    const overview = getEvolutionOverview(userId)
    res.json({ success: true, feedback, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '策略评估失败' })
  }
})

cognitiveRouter.post('/cognitive/evolution/proposals/:id/apply', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const result = applyEvolutionProposal(userId, String(req.params.id || ''))
    if (!result.ok) {
      res.status(result.status).json({ error: result.error })
      return
    }
    const overview = getEvolutionOverview(userId)
    res.json({ success: true, proposal: result.proposal, plan: result.plan, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '采纳进化提案失败' })
  }
})

cognitiveRouter.post('/cognitive/evolution/proposals/:id/revert', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const result = revertEvolutionProposal(userId, String(req.params.id || ''))
    if (!result.ok) {
      res.status(result.status).json({ error: result.error })
      return
    }
    const overview = getEvolutionOverview(userId)
    res.json({ success: true, proposal: result.proposal, plan: result.plan, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '撤销进化提案失败' })
  }
})

cognitiveRouter.post('/cognitive/evolution/proposals/:id/dismiss', requireAuth, (req, res) => {
  noStore(res)
  try {
    const userId = req.user!.id
    const result = dismissEvolutionProposal(userId, String(req.params.id || ''))
    if (!result.ok) {
      res.status(result.status).json({ error: result.error })
      return
    }
    const overview = getEvolutionOverview(userId)
    res.json({ success: true, proposal: result.proposal, overview })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '忽略进化提案失败' })
  }
})

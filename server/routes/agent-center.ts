import { Router, type Request, type Response } from 'express'
import { reminderKinds, type Inbox } from '../../shared/agent-center.js'
import { runtime } from '../agent-core/http.js'
import { centerDb, CenterBusy } from '../db/center.js'
import type { InboxChange } from '../agent-core/reminders.js'
import { requireAuth } from '../middleware/auth.js'

export const agentCenterRouter = Router()
const keyPattern = new RegExp('^[0-9]{4}-[0-9]{2}-[0-9]{2}:(' + reminderKinds.join('|') + ')$')
function parseChange(body: unknown): InboxChange | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null
  const size = Object.keys(body).length
  if (size === 1 && 'enabled' in body && typeof body.enabled === 'boolean') return { enabled: body.enabled }
  if (size === 2 && 'key' in body && 'action' in body && typeof body.key === 'string' && keyPattern.test(body.key)
    && (body.action === 'read' || body.action === 'later' || body.action === 'dismiss')) {
    return { key: body.key, action: body.action }
  }
  return null
}

// Only merge simultaneous reads, never cache after a write or across users.
const pending = new Map<string, Promise<Inbox>>()

function scoped(handle: (req: Request, res: Response, owner: string) => Promise<void>) {
  return async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'private, no-store')
    try {
      await handle(req, res, req.user!.id)
    } catch (error) {
      res.status(error instanceof CenterBusy ? 503 : 500).json({ error: '陪学中心暂时不可用，请稍后重试。' })
    }
  }
}

agentCenterRouter.get('/agent-center/inbox', requireAuth, scoped(async (_req, res, userId) => {
  let read = pending.get(userId)
  if (!read) {
    read = centerDb.run({ type: 'inbox', userId })
    pending.set(userId, read)
  }
  try { res.json(await read) }
  finally { if (pending.get(userId) === read) pending.delete(userId) }
}))

agentCenterRouter.post('/agent-center/inbox', requireAuth, scoped(async (req, res, userId) => {
  const change = parseChange(req.body)
  if (!change) {
    res.status(400).json({ error: '无效的提醒操作。' })
    return
  }
  const ok = await centerDb.run({ type: 'markCoach', userId, change })
  pending.delete(userId)
  if (!ok) res.status(409).json({ error: '提醒已过期，请刷新。' })
  else res.json({ ok: true })
}))

agentCenterRouter.get('/agent-center/runs', requireAuth, scoped(async (_req, res, userId) => {
  const recent = await centerDb.run({ type: 'recentRuns', userId })
  res.json({ active: runtime.list(userId), recent })
}))

agentCenterRouter.post('/agent-center/runs/:id/cancel', requireAuth, scoped(async (req, res, userId) => {
  if (!runtime.cancel(userId, String(req.params.id))) {
    res.status(404).json({ error: '未找到可停止的任务。' })
    return
  }
  res.json({ ok: true })
}))

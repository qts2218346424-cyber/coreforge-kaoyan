import type { Request, Response } from 'express'
import type { AgentKind } from '../../shared/agent-center.js'
import { centerDb } from '../db/center.js'
import { withChatCapacity } from '../middleware/ai-concurrency.js'
import { AgentRuntime, type AgentRun } from './runtime.js'

export const runtime = new AgentRuntime()
const deadline = Number(process.env.COREFORGE_AGENT_TIMEOUT_MS)
const timeoutMs = Number.isInteger(deadline) && deadline >= 1000 && deadline <= 1800000 ? deadline : 300000

export function withAgent(kind: AgentKind, handler: (req: Request, res: Response, run: AgentRun) => Promise<void>) {
  return withChatCapacity(async (req, res) => {
    const owner = req.user?.id
    await runtime.execute(owner, kind, timeoutMs, async run => {
      res.setHeader('X-Agent-Run-Id', run.summary.id)
      const disconnect = () => { if (!res.writableEnded) run.cancel() }
      const terminate = () => {
        if (res.destroyed || res.writableEnded || req.aborted) return
        const message = run.expired ? '任务超时，已停止。' : '任务已取消。'
        if (!res.headersSent) res.status(run.expired ? 504 : 409).json({ error: message })
        else if (String(res.getHeader('Content-Type')).includes('text/event-stream')) {
          res.end('data: ' + JSON.stringify({ type: 'error', content: message, message }) + '\n\n')
        } else res.end()
      }
      res.once('close', disconnect)
      req.once('aborted', disconnect)
      run.signal.addEventListener('abort', terminate, { once: true })
      try {
        if (req.aborted || res.destroyed) run.cancel()
        if (!run.signal.aborted) await handler(req, res, run)
        return res.statusCode < 400 && res.writableEnded
      } catch (error) {
        if (!run.signal.aborted) throw error
        return false
      } finally {
        res.off('close', disconnect)
        req.off('aborted', disconnect)
        run.signal.removeEventListener('abort', terminate)
      }
    }, summary => {
      if (!owner) return
      // Do not delay the response or retry user work on audit storage failure.
      void centerDb.run({ type: 'saveRun', userId: owner, summary }).catch(() => {
        console.warn('[agent] task history unavailable')
      })
    })
  })
}

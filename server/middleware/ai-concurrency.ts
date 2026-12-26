import type { Request, Response } from 'express'

type ChatHandler = (req: Request, res: Response) => Promise<void>

function positiveInt(value: string | undefined, fallback: number) {
  const n = Number(value)
  return Number.isSafeInteger(n) && n > 0 ? n : fallback
}

// A slot belongs to the upstream task, not the socket. A disconnected client
// may still be waiting for its model to abort and its billing to settle.
export function createChatGate(maxActive: number, maxPerUser: number) {
  let active = 0
  const byUser = new Map<string, number>()

  return (handle: ChatHandler): ChatHandler => async (req, res) => {
    const key = req.user?.id ? 'user:' + req.user.id : 'guest:' + (req.ip || 'local')
    const count = byUser.get(key) ?? 0
    const personal = count >= maxPerUser
    if (personal || active >= maxActive) {
      // Do not queue large prompts/images or open an SSE stream before admission.
      res.setHeader('Retry-After', '3')
      res.status(personal ? 429 : 503).json({
        code: personal ? 'AI_USER_BUSY' : 'AI_BUSY',
        error: personal ? '你有多条对话正在生成，请等其中一条结束后重试。' : 'AI 服务繁忙，请稍后重试。',
      })
      return
    }
    active++
    byUser.set(key, count + 1)
    try {
      await handle(req, res)
    } finally {
      active--
      const remaining = byUser.get(key)! - 1
      if (remaining === 0) byUser.delete(key)
      else byUser.set(key, remaining)
    }
  }
}

// Shared by the interactive chat routes in this process. Keep dual-tutor mode possible.
export const withChatCapacity = createChatGate(
  positiveInt(process.env.COREFORGE_CHAT_CONCURRENCY, 16),
  positiveInt(process.env.COREFORGE_CHAT_PER_USER, 3),
)

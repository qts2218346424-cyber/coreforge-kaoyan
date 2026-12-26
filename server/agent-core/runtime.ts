import { randomUUID } from 'node:crypto'
import type { AgentKind, RunStage, RunSummary } from '../../shared/agent-center.js'

// One budget shared by all model attempts in a turn. A provider switch cannot
// reset the budget; arbitrary tool names never reach an executor.
export class ToolBudget {
  private remaining = 24

  invoke<T>(name: string, allowed: ReadonlySet<string>, signal: AbortSignal | undefined, execute: () => T):
    { ok: true; value: T } | { ok: false; reason: string } {
    if (signal?.aborted) return { ok: false, reason: '任务已取消。' }
    if (!allowed.has(name)) return { ok: false, reason: '本轮未授权使用该工具，请直接回答用户问题。' }
    if (this.remaining <= 0) return { ok: false, reason: '本轮工具预算已用尽，请根据现有资料回答。' }
    this.remaining--
    return { ok: true, value: execute() }
  }
}

// One execution owns its upstream slot until its handler actually settles.
// Record only typed stages, never messages, arguments, files or model output.
export class AgentRun {
  readonly tools = new ToolBudget()
  readonly summary: RunSummary
  private readonly controller = new AbortController()
  private outcome?: 'failed' | 'completed' | 'timeout' | 'cancelled'
  readonly signal = this.controller.signal

  constructor(readonly owner: string | undefined, kind: AgentKind) {
    const started = Date.now()
    this.summary = {
      id: randomUUID(), kind, started, stage: 'starting', status: 'running',
      steps: [{ stage: 'starting', at: started }], toolCalls: 0,
    }
  }

  stage(stage: RunStage) {
    if (this.outcome || this.summary.stage === stage) return
    this.summary.stage = stage
    this.summary.steps.push({ stage, at: Date.now() })
    if (this.summary.steps.length > 16) this.summary.steps.splice(1, 1)
  }

  observe(type: string) {
    if (this.outcome) return
    switch (type) {
      case 'tool_call': case 'tool_start':
        this.summary.toolCalls++
        this.stage('tools')
        break
      case 'tool_end': case 'tool_result': case 'thinking': this.stage('reasoning'); break
      case 'text': case 'text_delta': this.stage('answering'); break
      case 'error': this.outcome = 'failed'; break
      case 'done': this.outcome = 'completed'; break
    }
  }

  get expired() { return this.outcome === 'timeout' }

  cancel(reason: 'cancelled' | 'timeout' = 'cancelled') {
    if (this.outcome) return false
    this.outcome = reason
    this.summary.status = 'stopping'
    this.controller.abort()
    return true
  }

  finish(ok: boolean): RunSummary {
    this.outcome ??= ok ? 'completed' : 'failed'
    this.summary.status = this.outcome
    this.summary.ended = Date.now()
    return this.summary
  }
}

export class AgentRuntime {
  private readonly live = new Map<string, AgentRun>()
  private drained?: Promise<void>
  private signalDrained?: () => void

  list(userId: string) {
    return [...this.live.values()].filter(run => run.owner === userId).map(run => run.summary)
  }

  cancel(userId: string, id: string) {
    const run = this.live.get(id)
    return !!run && run.owner === userId && run.cancel()
  }

  shutdown() {
    if (!this.drained) {
      this.drained = new Promise<void>(resolve => { this.signalDrained = resolve })
      for (const run of this.live.values()) run.cancel()
      if (!this.live.size) this.signalDrained?.()
    }
    return this.drained
  }

  async execute(owner: string | undefined, kind: AgentKind, timeoutMs: number,
    handle: (run: AgentRun) => Promise<boolean>, save: (summary: RunSummary) => void) {
    if (this.drained) throw new Error('Agent runtime is draining')
    const run = new AgentRun(owner, kind)
    this.live.set(run.summary.id, run)
    const deadline = setTimeout(() => run.cancel('timeout'), timeoutMs)
    deadline.unref()
    let ok = false
    try {
      ok = await handle(run)
    } finally {
      clearTimeout(deadline)
      this.live.delete(run.summary.id)
      try { save(run.finish(ok)) }
      finally { if (!this.live.size) this.signalDrained?.() }
    }
  }
}

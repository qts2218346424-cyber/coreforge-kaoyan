import { Worker } from 'node:worker_threads'
import path from 'node:path'
import { runtimeDataDir } from '../context.js'
import type { Inbox, RunSummary } from '../../shared/agent-center.js'
import type { InboxChange } from '../agent-core/reminders.js'

export type Task = { userId: string } & (
  | { type: 'inbox' | 'recentRuns' }
  | { type: 'markCoach'; change: InboxChange }
  | { type: 'saveRun'; summary: RunSummary }
)
type Results = { inbox: Inbox; recentRuns: RunSummary[]; markCoach: boolean; saveRun: void }
export class CenterBusy extends Error {}

// One lazy, bounded FIFO for the desktop process. Reads following a confirmed
// mark always observe it. Do not inherit the Electron entrypoint in a worker.
class CenterDb {
  private worker?: Worker
  private sequence = 0
  private closing = false
  private pending = new Map<number, { resolve: (result: any) => void; reject: (error: Error) => void }>()

  private start() {
    const workerData = { file: path.join(runtimeDataDir, 'data', 'coreforge.sqlite') }
    const source = new URL('./center-worker.ts', import.meta.url)
    const worker = import.meta.url.endsWith('.ts')
      ? new Worker(`
        const { source } = require('node:worker_threads').workerData
        require('tsx/esm/api').tsImport(source, source)
      `, {
        eval: true, workerData: { ...workerData, source: source.href }, execArgv: [],
      })
      : new Worker(new URL('./center-worker.mjs', import.meta.url), { workerData, execArgv: [] })
    worker.on('message', ({ id, result, error }) => {
      const job = this.pending.get(id)
      if (!job || worker !== this.worker) return
      this.pending.delete(id)
      if (error) job.reject(new Error('Agent center storage failed'))
      else job.resolve(result)
      if (!this.pending.size) {
        if (this.closing) worker.postMessage(null)
        else worker.unref()
      }
    })
    worker.on('error', err => console.warn('[agent-center] worker error:', err.message))
    worker.once('exit', () => {
      this.worker = undefined
      for (const job of this.pending.values()) job.reject(new Error('Agent center worker stopped'))
      this.pending.clear()
    })
    this.worker = worker
    return worker
  }

  async run<T extends Task>(task: T): Promise<Results[T['type']]> {
    if (this.closing || this.pending.size >= 64) throw new CenterBusy()
    const worker = this.worker ?? this.start()
    worker.ref()
    const id = ++this.sequence
    return new Promise((resolve, reject) => {
      worker.postMessage({ id, task })
      this.pending.set(id, { resolve, reject })
    })
  }

  async close() {
    this.closing = true
    const worker = this.worker
    if (!worker) return
    worker.ref()
    const stopped = new Promise<void>(resolve => worker.once('exit', () => resolve()))
    if (!this.pending.size) worker.postMessage(null)
    await stopped
  }
}

export const centerDb = new CenterDb()

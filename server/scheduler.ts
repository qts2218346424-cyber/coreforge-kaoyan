import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { loadScheduleConfig, saveScheduleConfig, type ScheduleConfig } from './schedule-store.js'
import { checkHealth } from './health-checker.js'
import { updateFile, type VaultNote } from './vault-parser.js'
import { appendWikiLog, ensureWikiIndex, isWikiSystemFile } from './services/llm-wiki-engine.js'
import { consolidateTemporalMemories } from './services/memory-consolidation.js'

export interface ScheduleStatus {
  running: boolean
  nextRun: string | null
  lastRun: string | null
}

export class VaultScheduler {
  private timer: ReturnType<typeof setInterval> | null = null
  private running = false
  private lastRunTime: string | null = null
  private getNotes: () => VaultNote[]
  private getVaultPath: () => string
  private onInvalidate: () => void
  private getExtraVaultPaths?: () => string[]
  private persistConfig: boolean

  constructor(
    getNotes: () => VaultNote[],
    getVaultPath: () => string,
    onInvalidate: () => void,
    options?: { getExtraVaultPaths?: () => string[]; persistConfig?: boolean },
  ) {
    this.getNotes = getNotes
    this.getVaultPath = getVaultPath
    this.onInvalidate = onInvalidate
    this.getExtraVaultPaths = options?.getExtraVaultPaths
    this.persistConfig = options?.persistConfig !== false
  }

  start() {
    this.stop()
    const config = loadScheduleConfig()
    if (!config.enabled) return

    const intervalMs = Math.max(config.intervalMinutes, 5) * 60 * 1000
    this.timer = setInterval(() => this.executeRun(), intervalMs)
    console.log(`[Scheduler] Started, interval: ${config.intervalMinutes}min, categories: ${config.safeCategories.join(', ')}`)
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  }

  async executeRun(): Promise<{ fixed: number; message: string }> {
    if (this.running) return { fixed: 0, message: 'Already running' }
    this.running = true
    let totalFixed = 0

    try {
      const config = loadScheduleConfig()
      const notes = this.getNotes()
      const vaultPath = this.getVaultPath()
      const health = checkHealth(notes, vaultPath)

      const today = new Date().toISOString().split('T')[0]

      for (const catName of config.safeCategories) {
        const cat = health.categories.find(c => c.name === catName)
        if (!cat || cat.issues.length === 0) continue

        if (catName === 'metadata_coverage' && config.autoApplySafe) {
          const requiredFields = ['title', 'tags', 'created', 'updated']
          const lowMeta = notes.filter(n =>
            !isWikiSystemFile(n.path) &&
            requiredFields.filter(f => n.frontmatter[f] !== undefined).length < 2
          )
          for (const note of lowMeta.slice(0, 20)) {
            try {
              const newFm = { ...note.frontmatter }
              if (!newFm.title) newFm.title = note.title
              if (!newFm.tags) newFm.tags = note.tags.length > 0 ? note.tags : ['untagged']
              if (!newFm.created) newFm.created = today
              if (!newFm.updated) newFm.updated = today
              updateFile(vaultPath, note.path, note.content, newFm)
              totalFixed++
            } catch {
              // skip unwritable file
            }
          }
        } else if (catName === 'tag_consistency' && config.autoApplySafe) {
          const contentNotes = notes.filter(n => !isWikiSystemFile(n.path))
          const allTags = contentNotes.flatMap(n => n.tags)
          const tagSet = [...new Set(allTags.map(t => t.toLowerCase()))]
          const merges: [string, string][] = []
          for (let i = 0; i < tagSet.length; i++) {
            for (let j = i + 1; j < tagSet.length; j++) {
              if (tagSet[i] + 's' === tagSet[j] || tagSet[j] + 's' === tagSet[i]) {
                merges.push([tagSet[i], tagSet[j]])
              }
            }
          }
          for (const [a, b] of merges.slice(0, 10)) {
            const [keep, remove] = a.length <= b.length ? [a, b] : [b, a]
            for (const note of contentNotes) {
              if (!note.tags.some(t => t.toLowerCase() === remove)) continue
              try {
                const absPath = path.resolve(vaultPath, note.path)
                const raw = fs.readFileSync(absPath, 'utf-8')
                const { data: fm, content } = matter(raw)
                if (Array.isArray(fm.tags)) {
                  fm.tags = [...new Set(fm.tags.map((t: string) => (String(t).toLowerCase() === remove ? keep : t)))]
                  updateFile(vaultPath, note.path, content, fm)
                  totalFixed++
                }
              } catch {
                // skip
              }
            }
          }
        }
      }

      const { totalIndexed } = ensureWikiIndex(vaultPath, { force: true })
      const memRes = consolidateTemporalMemories(vaultPath)
      appendWikiLog(vaultPath, {
        op: 'lint',
        title: '定时健康巡检与记忆巩固',
        detail: `完成知识库巡检与索引刷新（索引 ${totalIndexed} 篇，修复 ${totalFixed} 处）；时序记忆巩固：有效 ${memRes.activeCount} 条、合并 ${memRes.mergedCount} 条、衰减归档 ${memRes.archivedCount} 条`,
      })

      // 逐一独立维护各云端用户沙箱的索引与时序记忆，严禁跨用户混读混写
      if (this.getExtraVaultPaths) {
        const mainResolved = vaultPath ? path.resolve(vaultPath) : ''
        for (const extraPath of this.getExtraVaultPaths()) {
          try {
            if (!extraPath || !fs.existsSync(extraPath)) continue
            if (mainResolved && path.resolve(extraPath) === mainResolved) continue
            const extraIdx = ensureWikiIndex(extraPath, { force: true })
            const extraMem = consolidateTemporalMemories(extraPath)
            appendWikiLog(extraPath, {
              op: 'lint',
              title: '个人沙箱定时巡检与记忆巩固',
              detail: `索引 ${extraIdx.totalIndexed} 篇；时序记忆巩固：有效 ${extraMem.activeCount} 条、合并 ${extraMem.mergedCount} 条、归档 ${extraMem.archivedCount} 条`,
            })
          } catch {
            // 单个沙箱异常不影响其他用户
          }
        }
      }

      config.lastRun = new Date().toISOString()
      this.lastRunTime = config.lastRun
      if (this.persistConfig) {
        saveScheduleConfig(config)
      }
      this.onInvalidate()

      return { fixed: totalFixed, message: `Auto-fixed ${totalFixed} issues in ${config.safeCategories.length} categories` }
    } catch (err: any) {
      console.error('[Scheduler] Error:', err.message)
      return { fixed: 0, message: `Error: ${err.message}` }
    } finally {
      this.running = false
    }
  }

  getStatus(): ScheduleStatus {
    const config = loadScheduleConfig()
    return {
      running: this.running,
      nextRun: config.enabled && this.timer ? new Date(Date.now() + config.intervalMinutes * 60000).toISOString() : null,
      lastRun: this.lastRunTime || config.lastRun,
    }
  }

  updateConfig(patch: Partial<ScheduleConfig>) {
    const config = { ...loadScheduleConfig(), ...patch }
    saveScheduleConfig(config)
    if (config.enabled) this.start()
    else this.stop()
  }
}

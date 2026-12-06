/**
 * 开源版运行时自定义参数轻量注册表（零内部依赖叶子模块）
 * 用于避免 context.ts 与 scheduler / llm-wiki-engine / agent 之间的 ESM 循环依赖与 TDZ 问题。
 */

export const DEFAULT_BOOK_MISTAKE_INTERVALS = [1, 3, 7, 15] as const

let autoUpdateWikiLogEnabled = true
let customAiNotesDir = 'wiki/05-AI问答沉淀'

export function setAutoUpdateWikiLogEnabled(enabled: boolean): void {
  autoUpdateWikiLogEnabled = enabled !== false
}

export function isAutoUpdateWikiLogEnabled(): boolean {
  return autoUpdateWikiLogEnabled
}

export function setCustomAiNotesDir(dir: string): void {
  const clean = typeof dir === 'string' ? dir.trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, '') : ''
  if (clean && !clean.includes('..') && !/^[a-zA-Z]:/.test(clean)) {
    customAiNotesDir = clean
  } else {
    customAiNotesDir = 'wiki/05-AI问答沉淀'
  }
}

export function getCustomAiNotesDir(): string {
  return customAiNotesDir
}

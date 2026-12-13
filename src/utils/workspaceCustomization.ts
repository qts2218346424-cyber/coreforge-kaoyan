import { useEffect, useState } from 'react'

export type WorkspaceModuleKey =
  | 'cs408'
  | 'math'
  | 'english'
  | 'politics'
  | 'vocabulary'
  | 'graph'
  | 'study'
  | 'workflow'
  | 'retest'
  | 'pomodoro'
  | 'music'
  | 'pet'

export interface WorkspaceModuleMeta {
  key: WorkspaceModuleKey
  label: string
  desc: string
  category: 'subject' | 'tool'
}

export const WORKSPACE_MODULE_DEFS: WorkspaceModuleMeta[] = [
  { key: 'cs408', label: '408 计算机', desc: '数据结构 / 计组 / OS / 计网与算法沙盒', category: 'subject' },
  { key: 'math', label: '考研数学', desc: '数一/二/三历年真题与公式推导', category: 'subject' },
  { key: 'english', label: '考研英语', desc: '外刊精读、点词即查与作文精批', category: 'subject' },
  { key: 'politics', label: '考研政治', desc: '史纲时间轴地图、时政与千题冲刺', category: 'subject' },
  { key: 'vocabulary', label: '考研背词', desc: '词根色谱、拼写默写与随身巡航', category: 'subject' },
  { key: 'study', label: '研学中心', desc: '讲义浏览、闪卡复习与仿真课件', category: 'tool' },
  { key: 'graph', label: '知识图谱', desc: '掌握度热力拓扑与双链关系网', category: 'tool' },
  { key: 'workflow', label: '知识整理', desc: '质检、标签治理与自动重构流', category: 'tool' },
  { key: 'retest', label: '复试冲刺', desc: '英语口语自我介绍与导师模拟追问', category: 'tool' },
  { key: 'pomodoro', label: '番茄专注', desc: '沉浸心流计时器与专注时长记录', category: 'tool' },
  { key: 'music', label: '自习白噪音', desc: '双耳节拍与环境白噪音音景', category: 'tool' },
  { key: 'pet', label: '桌面伴学桌宠', desc: '浮动露露伴学小组件与快捷呼出', category: 'tool' },
]

export const DEFAULT_ENABLED_MODULES: Record<WorkspaceModuleKey, boolean> = {
  cs408: true,
  math: true,
  english: true,
  politics: true,
  vocabulary: true,
  graph: true,
  study: true,
  workflow: true,
  retest: true,
  pomodoro: true,
  music: true,
  pet: true,
}

export interface WorkspaceCustomizationState {
  enabledModules: Record<WorkspaceModuleKey, boolean>
  customCss: string
}

const STORAGE_KEY = 'coreforge_workspace_customization_v1'
const CUSTOMIZATION_EVENT = 'coreforge-customization-updated'
const CUSTOM_CSS_STYLE_ID = 'coreforge-user-custom-css'

function normalizeState(raw: any): WorkspaceCustomizationState {
  const enabledModules: Record<WorkspaceModuleKey, boolean> = { ...DEFAULT_ENABLED_MODULES }
  if (raw?.enabledModules && typeof raw.enabledModules === 'object') {
    for (const k of Object.keys(DEFAULT_ENABLED_MODULES) as WorkspaceModuleKey[]) {
      if (typeof raw.enabledModules[k] === 'boolean') {
        enabledModules[k] = raw.enabledModules[k]
      }
    }
  }
  const customCss = typeof raw?.customCss === 'string' ? raw.customCss.slice(0, 32768) : ''
  return { enabledModules, customCss }
}

export function applyCustomCssSnippet(css: string): void {
  if (typeof document === 'undefined') return
  const trimmed = (css || '').trim()
  let styleEl = document.getElementById(CUSTOM_CSS_STYLE_ID) as HTMLStyleElement | null
  if (!trimmed) {
    if (styleEl) styleEl.remove()
    return
  }
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = CUSTOM_CSS_STYLE_ID
    document.head.appendChild(styleEl)
  }
  if (styleEl.textContent !== trimmed) {
    styleEl.textContent = trimmed
  }
}

export function loadWorkspaceCustomization(): WorkspaceCustomizationState {
  try {
    const rawStr = localStorage.getItem(STORAGE_KEY)
    if (rawStr) {
      return normalizeState(JSON.parse(rawStr))
    }
  } catch {
    // 忽略损坏缓存
  }
  return normalizeState(null)
}

export function saveWorkspaceCustomization(next: Partial<WorkspaceCustomizationState>): WorkspaceCustomizationState {
  const current = loadWorkspaceCustomization()
  const merged = normalizeState({
    enabledModules: { ...current.enabledModules, ...(next.enabledModules || {}) },
    customCss: next.customCss !== undefined ? next.customCss : current.customCss,
  })
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  } catch {
    // 忽略存储配额限制
  }
  applyCustomCssSnippet(merged.customCss)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CUSTOMIZATION_EVENT, { detail: merged }))
  }
  return merged
}

export function isRouteModuleEnabled(
  routeTo: string,
  enabledModules: Record<WorkspaceModuleKey, boolean>
): boolean {
  const raw = routeTo.trim()
  if (raw === '/dashboard' || raw === '/editor' || raw === '/chat' || raw === '/settings' || raw === '/plan') {
    return true
  }
  if (raw === '/cs408' || raw.startsWith('/cs408?') || raw.startsWith('/quiz?domain=cs_408')) return enabledModules.cs408 !== false
  if (raw === '/math' || raw.startsWith('/math?') || raw.startsWith('/quiz?domain=math')) return enabledModules.math !== false
  if (raw === '/quiz' || raw.startsWith('/quiz?tab=errors')) {
    return enabledModules.cs408 !== false || enabledModules.math !== false
  }
  if (raw === '/english') return enabledModules.english !== false
  if (raw.startsWith('/english?tab=vocab') || raw === '/vocabulary') return enabledModules.vocabulary !== false
  if (raw === '/politics') return enabledModules.politics !== false
  if (raw === '/graph') return enabledModules.graph !== false
  if (raw === '/study') return enabledModules.study !== false
  if (raw === '/workflow') return enabledModules.workflow !== false
  if (raw === '/retest') return enabledModules.retest !== false
  if (raw === '/pomodoro') return enabledModules.pomodoro !== false
  if (raw === '/music') return enabledModules.music !== false
  return true
}

export function useWorkspaceCustomization(): WorkspaceCustomizationState {
  const [state, setState] = useState<WorkspaceCustomizationState>(() => loadWorkspaceCustomization())

  useEffect(() => {
    applyCustomCssSnippet(state.customCss)
    const onUpdate = (e: Event) => {
      const detail = (e as CustomEvent<WorkspaceCustomizationState>).detail
      if (detail) {
        setState(normalizeState(detail))
      } else {
        setState(loadWorkspaceCustomization())
      }
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const latest = loadWorkspaceCustomization()
        setState(latest)
        applyCustomCssSnippet(latest.customCss)
      }
    }
    window.addEventListener(CUSTOMIZATION_EVENT, onUpdate)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CUSTOMIZATION_EVENT, onUpdate)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return state
}

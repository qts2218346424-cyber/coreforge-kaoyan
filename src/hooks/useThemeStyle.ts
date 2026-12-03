import { useCallback, useSyncExternalStore } from 'react'

export type ThemeStyle = 'vibrant' | 'minimal' | 'eyecare' | 'dark'

export interface ThemeMeta {
  id: ThemeStyle
  name: string
  shortName: string
  icon: string
  description: string
  accentColor: string
}

export const THEME_CONFIGS: Record<ThemeStyle, ThemeMeta> = {
  vibrant: {
    id: 'vibrant',
    name: '鲜艳活力风',
    shortName: '鲜艳风',
    icon: '🎨',
    description: '408科技蓝、政治正气红、数学极光紫，告别黑白沉闷，记忆更高效',
    accentColor: '#4f46e5',
  },
  minimal: {
    id: 'minimal',
    name: '经典极简黑白',
    shortName: '极简风',
    icon: '♟️',
    description: '源自讲义级微哑光纸感灰白基调，低眩光极简沉浸，专注长文精读与清晰推导',
    accentColor: '#18181b',
  },
  eyecare: {
    id: 'eyecare',
    name: '温润纸质护眼',
    shortName: '护眼风',
    icon: '🍃',
    description: '温润豆沙宣纸天然微色温，漫射柔和护目，过滤高能蓝光，长时备考不酸胀',
    accentColor: '#2d6a4f',
  },
  dark: {
    id: 'dark',
    name: '暗夜余烬玻璃',
    shortName: '暗夜风',
    icon: '🌙',
    description: '纯黑炭影、四重玻璃高光与暖橙余烬微光，告别廉价蓝紫，深夜研学沉浸专注',
    accentColor: '#f27f24',
  },
}

export const THEME_CYCLE_ORDER: ThemeStyle[] = ['vibrant', 'minimal', 'eyecare', 'dark']

const STORAGE_KEY = 'coreforge_ui_style'
const LAST_LIGHT_STORAGE_KEY = 'coreforge_last_light_style'
const EVENT_KEY = 'coreforge_ui_style_change'

function getInitialStyle(): ThemeStyle {
  if (typeof window === 'undefined') return 'vibrant'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'minimal' || saved === 'vibrant' || saved === 'eyecare' || saved === 'dark') {
      return saved
    }
  } catch {}
  // 默认启用鲜艳活力风，赋予界面丰富多彩的研学色彩
  return 'vibrant'
}

function applyStyleToDOM(style: ThemeStyle) {
  if (typeof document === 'undefined') return
  try {
    const root = document.documentElement
    root.classList.remove('theme-vibrant', 'theme-minimal', 'theme-eyecare', 'theme-dark', 'dark')
    root.setAttribute('data-theme', style)

    if (style === 'vibrant') {
      root.classList.add('theme-vibrant')
    } else if (style === 'minimal') {
      root.classList.add('theme-minimal')
    } else if (style === 'eyecare') {
      root.classList.add('theme-eyecare')
    } else if (style === 'dark') {
      root.classList.add('dark', 'theme-dark')
    }

    // 更新原生滚动条与表单控件色彩体系
    if (style === 'dark') {
      root.style.colorScheme = 'dark'
    } else {
      root.style.colorScheme = 'light'
    }

    // 设置浏览器原生主题颜色元标签，增强移动端和浏览器顶栏沉浸度
    let metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta')
      metaThemeColor.setAttribute('name', 'theme-color')
      document.head.appendChild(metaThemeColor)
    }
    const colorMap: Record<ThemeStyle, string> = {
      vibrant: '#ffffff',
      minimal: '#f8fafc',
      eyecare: '#f5f6f2',
      dark: '#07080a',
    }
    metaThemeColor.setAttribute('content', colorMap[style] || '#ffffff')
  } catch {}
}

function isValidThemeStyle(value: unknown): value is ThemeStyle {
  return value === 'vibrant' || value === 'minimal' || value === 'eyecare' || value === 'dark'
}

// 模块级单例状态与订阅集合，避免多组件挂载产生重复监听器与重复 DOM 写入
let currentStyle: ThemeStyle = getInitialStyle()
const styleListeners = new Set<() => void>()
let globalListenersBound = false

function notifyStyleChange(nextStyle: ThemeStyle) {
  if (nextStyle === currentStyle) return
  currentStyle = nextStyle
  applyStyleToDOM(nextStyle)
  for (const listener of styleListeners) {
    listener()
  }
}

function ensureGlobalStyleListeners() {
  if (globalListenersBound || typeof window === 'undefined') return
  globalListenersBound = true
  try {
    applyStyleToDOM(currentStyle)
  } catch {}

  window.addEventListener(EVENT_KEY, (e: Event) => {
    const detail = (e as CustomEvent<ThemeStyle>).detail
    if (isValidThemeStyle(detail)) {
      notifyStyleChange(detail)
    }
  })

  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && isValidThemeStyle(e.newValue)) {
      notifyStyleChange(e.newValue)
    }
  })
}

ensureGlobalStyleListeners()

function subscribeThemeStyle(listener: () => void) {
  ensureGlobalStyleListeners()
  styleListeners.add(listener)
  return () => {
    styleListeners.delete(listener)
  }
}

function getThemeSnapshot(): ThemeStyle {
  return currentStyle
}

export function useThemeStyle() {
  const themeStyle = useSyncExternalStore(subscribeThemeStyle, getThemeSnapshot, () => 'vibrant' as ThemeStyle)

  const setThemeStyle = useCallback((newStyle: ThemeStyle) => {
    if (newStyle !== 'dark') {
      try {
        localStorage.setItem(LAST_LIGHT_STORAGE_KEY, newStyle)
      } catch {}
    }
    try {
      localStorage.setItem(STORAGE_KEY, newStyle)
    } catch {}
    notifyStyleChange(newStyle)
    try {
      window.dispatchEvent(new CustomEvent(EVENT_KEY, { detail: newStyle }))
    } catch {}
  }, [])

  const toggleThemeStyle = useCallback(() => {
    const currentIndex = THEME_CYCLE_ORDER.indexOf(currentStyle)
    const nextIndex = (currentIndex + 1) % THEME_CYCLE_ORDER.length
    setThemeStyle(THEME_CYCLE_ORDER[nextIndex])
  }, [setThemeStyle])

  const toggleDarkMode = useCallback(() => {
    if (currentStyle === 'dark') {
      let fallbackLight: ThemeStyle = 'vibrant'
      try {
        const lastLight = localStorage.getItem(LAST_LIGHT_STORAGE_KEY)
        if (lastLight === 'vibrant' || lastLight === 'minimal' || lastLight === 'eyecare') {
          fallbackLight = lastLight
        }
      } catch {}
      setThemeStyle(fallbackLight)
    } else {
      try {
        localStorage.setItem(LAST_LIGHT_STORAGE_KEY, currentStyle)
      } catch {}
      setThemeStyle('dark')
    }
  }, [setThemeStyle])

  return {
    themeStyle,
    isVibrant: themeStyle === 'vibrant',
    isMinimal: themeStyle === 'minimal',
    isEyecare: themeStyle === 'eyecare',
    isDark: themeStyle === 'dark',
    currentThemeMeta: THEME_CONFIGS[themeStyle] || THEME_CONFIGS.vibrant,
    themeConfigs: THEME_CONFIGS,
    setThemeStyle,
    toggleThemeStyle,
    toggleDarkMode,
  }
}

// ============================================================================
// 全局 UI 微动效开关 (60fps 纯 CSS GPU 合成层，默认开启，支持随时降级)
// ============================================================================
const MOTION_STORAGE_KEY = 'coreforge_ui_motion_enabled'
const MOTION_EVENT_KEY = 'coreforge_ui_motion_change'

function getInitialMotion(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return localStorage.getItem(MOTION_STORAGE_KEY) !== '0'
  } catch {
    return true
  }
}

function applyMotionToDOM(enabled: boolean) {
  if (typeof document === 'undefined') return
  try {
    document.documentElement.classList.toggle('motion-off', !enabled)
  } catch {}
}

let currentMotionEnabled: boolean = getInitialMotion()
const motionListeners = new Set<() => void>()
let globalMotionListenersBound = false

function notifyMotionChange(next: boolean) {
  if (next === currentMotionEnabled) return
  currentMotionEnabled = next
  applyMotionToDOM(next)
  for (const listener of motionListeners) {
    listener()
  }
}

function ensureGlobalMotionListeners() {
  if (globalMotionListenersBound || typeof window === 'undefined') return
  globalMotionListenersBound = true
  try {
    applyMotionToDOM(currentMotionEnabled)
  } catch {}

  window.addEventListener(MOTION_EVENT_KEY, (e: Event) => {
    const detail = (e as CustomEvent<boolean>).detail
    if (typeof detail === 'boolean') {
      notifyMotionChange(detail)
    }
  })

  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === MOTION_STORAGE_KEY) {
      notifyMotionChange(e.newValue !== '0')
    }
  })
}

ensureGlobalMotionListeners()

function subscribeMotion(listener: () => void) {
  ensureGlobalMotionListeners()
  motionListeners.add(listener)
  return () => {
    motionListeners.delete(listener)
  }
}

function getMotionSnapshot(): boolean {
  return currentMotionEnabled
}

export function useUiMotion() {
  const motionEnabled = useSyncExternalStore(subscribeMotion, getMotionSnapshot, () => true)

  const setMotionEnabled = useCallback((enabled: boolean) => {
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, enabled ? '1' : '0')
    } catch {}
    notifyMotionChange(enabled)
    try {
      window.dispatchEvent(new CustomEvent<boolean>(MOTION_EVENT_KEY, { detail: enabled }))
    } catch {}
  }, [])

  const toggleMotion = useCallback(() => {
    setMotionEnabled(!currentMotionEnabled)
  }, [setMotionEnabled])

  return { motionEnabled, setMotionEnabled, toggleMotion }
}

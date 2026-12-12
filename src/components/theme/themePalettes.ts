import type { ThemeStyle } from '../../hooks/useThemeStyle'

export interface ThemePreviewPalette {
  id: ThemeStyle
  badgeLabel: string
  tagline: string
  canvasBg: string
  sidebarBg: string
  cardBg: string
  borderColor: string
  accentBg: string
  userBubbleBg: string
  linePrimary: string
  lineMuted: string
  swatches: readonly [string, string, string]
}

export const THEME_PREVIEW_PALETTES: Record<ThemeStyle, ThemePreviewPalette> = {
  vibrant: {
    id: 'vibrant',
    badgeLabel: '极光多巴胺',
    tagline: '408 蓝 · 数学紫 · 轻透极光渐变',
    canvasBg: '#f6f8ff',
    sidebarBg: '#eef2ff',
    cardBg: '#ffffff',
    borderColor: '#d9e0ff',
    accentBg: '#4f46e5',
    userBubbleBg: '#4f46e5',
    linePrimary: '#1e293b',
    lineMuted: '#94a3b8',
    swatches: ['#4f46e5', '#0ea5e9', '#f43f5e'],
  },
  minimal: {
    id: 'minimal',
    badgeLabel: '瑞士讲义流',
    tagline: '低眩光冷灰纸感 · 1px 细线石墨黑',
    canvasBg: '#f7f8fa',
    sidebarBg: '#f1f2f4',
    cardBg: '#ffffff',
    borderColor: '#e4e4e7',
    accentBg: '#18181b',
    userBubbleBg: '#18181b',
    linePrimary: '#18181b',
    lineMuted: '#a1a1aa',
    swatches: ['#18181b', '#71717a', '#f4f4f5'],
  },
  eyecare: {
    id: 'eyecare',
    badgeLabel: '青瓷宣纸',
    tagline: '豆沙微绿滤蓝光 · 久刷不酸胀',
    canvasBg: '#f2f7f1',
    sidebarBg: '#e7f0e6',
    cardBg: '#fafbf8',
    borderColor: '#d3e2d0',
    accentBg: '#2d6a4f',
    userBubbleBg: '#2d6a4f',
    linePrimary: '#243329',
    lineMuted: '#738779',
    swatches: ['#2d6a4f', '#52b788', '#f2f7f1'],
  },
  dark: {
    id: 'dark',
    badgeLabel: '暗夜余烬',
    tagline: '纯炭黑四重玻璃 · 暖橙余烬微光',
    canvasBg: '#07080a',
    sidebarBg: '#0d0e12',
    cardBg: '#14161c',
    borderColor: 'rgba(255,255,255,0.12)',
    accentBg: '#f27f24',
    userBubbleBg: '#2b2119',
    linePrimary: '#f4f4f5',
    lineMuted: '#71717a',
    swatches: ['#07080a', '#f27f24', '#f9ae65'],
  },
}

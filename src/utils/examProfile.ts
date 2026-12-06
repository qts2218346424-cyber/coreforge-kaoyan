import type { ExamProfile, ExamProfilePresetId, MathTrack, EnglishTrack, PoliticsTrack, MajorTrack } from '../types/auth'

export interface ExamProfilePreset {
  id: ExamProfilePresetId
  label: string
  subtitle: string
  profile: Omit<ExamProfile, 'configured' | 'updatedAt'>
}

export const EXAM_PROFILE_PRESETS: ExamProfilePreset[] = [
  {
    id: 'cs_academic',
    label: '计算机学硕',
    subtitle: '政治 · 英一 · 数一 · 408',
    profile: {
      presetId: 'cs_academic',
      politics: 'politics',
      english: 'english_1',
      math: 'math_1',
      major: 'cs_408',
    },
  },
  {
    id: 'cs_pro',
    label: '计算机专硕',
    subtitle: '政治 · 英二 · 数二 · 408',
    profile: {
      presetId: 'cs_pro',
      politics: 'politics',
      english: 'english_2',
      math: 'math_2',
      major: 'cs_408',
    },
  },
  {
    id: 'engineering',
    label: '工科通用',
    subtitle: '政治 · 英一 · 数一 · 自命题',
    profile: {
      presetId: 'engineering',
      politics: 'politics',
      english: 'english_1',
      math: 'math_1',
      major: 'custom',
      customMajorSubjects: ['核心专业课'],
    },
  },
  {
    id: 'economics',
    label: '经管金融',
    subtitle: '政治 · 英二 · 数三 · 自命题',
    profile: {
      presetId: 'economics',
      politics: 'politics',
      english: 'english_2',
      math: 'math_3',
      major: 'custom',
      customMajorSubjects: ['经济学综合'],
    },
  },
  {
    id: 'humanities',
    label: '文史/法硕/不考数学',
    subtitle: '政治 · 英一 · 无数学 · 自命题',
    profile: {
      presetId: 'humanities',
      politics: 'politics',
      english: 'english_1',
      math: 'none',
      major: 'custom',
      customMajorSubjects: ['专业基础课'],
    },
  },
]

export const DEFAULT_NEW_USER_EXAM_PROFILE: ExamProfile = {
  presetId: 'cs_pro',
  politics: 'politics',
  english: 'english_2',
  math: 'math_2',
  major: 'cs_408',
  examYear: 2027,
  stage: 'foundation',
  configured: true,
}

export type DomainKey = 'cs_408' | 'math' | 'english' | 'politics' | 'general'

/**
 * 判断某学科域在当前用户学情画像下是否启用：
 * - 未配置画像的老用户/演示账号默认全部启用（平滑兼容）
 */
export function isDomainEnabled(profile: ExamProfile | null | undefined, domain: DomainKey): boolean {
  if (!profile || !profile.configured) return true
  switch (domain) {
    case 'cs_408':
      return profile.major === 'cs_408'
    case 'math':
      return profile.math !== 'none'
    case 'english':
      return profile.english !== 'none'
    case 'politics':
      return profile.politics === 'politics'
    case 'general':
      return profile.major === 'custom'
    default:
      return true
  }
}

export function getEnabledDomains(profile?: ExamProfile | null): DomainKey[] {
  const all: DomainKey[] = ['math', 'cs_408', 'english', 'politics', 'general']
  return all.filter(d => isDomainEnabled(profile, d))
}

/**
 * 判断数学具体子科目是否启用（数二自动排除概率论与数理统计）
 */
export function isMathSubSubjectEnabled(profile: ExamProfile | null | undefined, subSubject: string): boolean {
  if (!isDomainEnabled(profile, 'math')) return false
  if (!profile || !profile.configured) return true
  if (profile.math === 'math_2' && /概率|数理统计/.test(subSubject)) {
    return false
  }
  return true
}

/**
 * 根据画像推导数学默认卷种（供刷题中心默认选中）
 */
export function getPreferredMathCategory(profile?: ExamProfile | null): 'all' | '数一' | '数二' | '数三' {
  if (!profile || !profile.configured) return 'all'
  if (profile.math === 'math_1') return '数一'
  if (profile.math === 'math_2') return '数二'
  if (profile.math === 'math_3') return '数三'
  return 'all'
}

/**
 * 根据画像获取考纲骨架弹窗的默认勾选列表
 */
export function getDefaultScaffoldTracks(profile?: ExamProfile | null): {
  tracks: string[]
  customSubject: string
} {
  if (!profile || !profile.configured) {
    return { tracks: ['408', 'math1'], customSubject: '' }
  }
  const tracks: string[] = []
  if (profile.major === 'cs_408') tracks.push('408')
  if (profile.math === 'math_1') tracks.push('math1')
  else if (profile.math === 'math_2') tracks.push('math2')
  else if (profile.math === 'math_3') tracks.push('math3')
  if (profile.english === 'english_1') tracks.push('english1')
  else if (profile.english === 'english_2') tracks.push('english2')
  if (profile.politics === 'politics') tracks.push('politics')

  const customSubject = profile.major === 'custom'
    ? (profile.customMajorSubjects?.[0] || '')
    : ''

  return { tracks, customSubject }
}

/**
 * 生成人类可读的报考科目摘要
 */
export function formatExamProfileSummary(profile?: ExamProfile | null): string {
  if (!profile || !profile.configured) return '全科模式（未限定特定科目）'
  const items: string[] = []
  if (profile.politics === 'politics') items.push('政治')
  if (profile.english === 'english_1') items.push('英语一')
  else if (profile.english === 'english_2') items.push('英语二')
  if (profile.math === 'math_1') items.push('数学一')
  else if (profile.math === 'math_2') items.push('数学二')
  else if (profile.math === 'math_3') items.push('数学三')
  if (profile.major === 'cs_408') items.push('408 计算机')
  else if (profile.major === 'custom') {
    const names = (profile.customMajorSubjects || []).filter(Boolean)
    items.push(names.length > 0 ? `自命题（${names.join(' / ')}）` : '自命题专业课')
  }
  return items.join(' · ') || '自定义科目'
}

/**
 * 预览按该画像生成的初始知识库核心目录（供注册与设置页实时反馈）
 */
export function previewInitialFoldersForProfile(profile: {
  math: MathTrack
  english: EnglishTrack
  politics: PoliticsTrack
  major: MajorTrack
  customMajorSubjects?: string[]
}): string[] {
  const list: string[] = ['00-新手指南']
  if (profile.math !== 'none') {
    list.push(
      profile.math === 'math_2'
        ? 'wiki/01-考研数学（高数 / 线代）'
        : 'wiki/01-考研数学（高数 / 线代 / 概率）'
    )
  }
  if (profile.major === 'cs_408') {
    list.push('wiki/02-408计算机（数构 / 计组 / OS / 计网）')
  }
  if (profile.english !== 'none') {
    list.push(
      profile.english === 'english_2'
        ? 'wiki/03-考研英语（英二阅读 / 段落翻译 / 图表写作）'
        : 'wiki/03-考研英语（英一阅读 / 英译汉 / 图画写作）'
    )
  }
  if (profile.politics === 'politics') {
    list.push('wiki/04-考研政治（马原 / 史纲 / 习思想 / 思修）')
  }
  if (profile.major === 'custom') {
    const names = (profile.customMajorSubjects || []).filter(Boolean)
    list.push(`wiki/06-自命题专业课（${names.length > 0 ? names.join(' / ') : '核心专题'}）`)
  }
  list.push('wiki/07-真题与错题（仅含已选科目错题本）')
  return list
}

export const LANDING_PROFILE_STORAGE_KEY = 'coreforge_landing_exam_profile'

/**
 * 将官网选中的报考科目画像序列化为带状态的 /login 注册链接，并写入 sessionStorage 兜底。
 */
export function buildAuthUrlWithProfile(
  profile: ExamProfile,
  options?: {
    mode?: 'login' | 'register'
    next?: string
  }
): string {
  const mode = options?.mode || 'register'
  const params = new URLSearchParams()
  params.set('mode', mode)

  if (mode === 'register') {
    if (profile.presetId) params.set('preset', profile.presetId)
    params.set('math', profile.math)
    params.set('english', profile.english)
    params.set('politics', profile.politics)
    params.set('major', profile.major)
    if (profile.examYear) params.set('year', String(profile.examYear))
    if (profile.major === 'custom' && profile.customMajorSubjects?.length) {
      params.set('custom', profile.customMajorSubjects.join(','))
    }
    try {
      sessionStorage.setItem(LANDING_PROFILE_STORAGE_KEY, JSON.stringify(profile))
    } catch {
      // 忽略隐私模式配额限制
    }
  }

  if (options?.next && options.next.startsWith('/') && !options.next.startsWith('//')) {
    params.set('next', options.next)
  }

  return `/login?${params.toString()}`
}

/**
 * 从 URL 查询参数或 sessionStorage 还原官网传递的科目画像。
 */
export function parseExamProfileFromSearchParams(params: URLSearchParams): {
  profile: ExamProfile | null
  fromLanding: boolean
} {
  const presetParam = params.get('preset')
  const mathParam = params.get('math') as MathTrack | null
  const englishParam = params.get('english') as EnglishTrack | null
  const politicsParam = params.get('politics') as PoliticsTrack | null
  const majorParam = params.get('major') as MajorTrack | null
  const yearParam = params.get('year')
  const customParam = params.get('custom')

  const validMath: MathTrack[] = ['math_1', 'math_2', 'math_3', 'none']
  const validEnglish: EnglishTrack[] = ['english_1', 'english_2', 'none']
  const validPolitics: PoliticsTrack[] = ['politics', 'none']
  const validMajor: MajorTrack[] = ['cs_408', 'custom', 'none']

  if (presetParam || mathParam || englishParam || politicsParam || majorParam) {
    const matchedPreset = EXAM_PROFILE_PRESETS.find((p) => p.id === presetParam)
    const base: ExamProfile = matchedPreset
      ? {
          ...DEFAULT_NEW_USER_EXAM_PROFILE,
          ...matchedPreset.profile,
          configured: true,
        }
      : { ...DEFAULT_NEW_USER_EXAM_PROFILE }

    if (mathParam && validMath.includes(mathParam)) base.math = mathParam
    if (englishParam && validEnglish.includes(englishParam)) base.english = englishParam
    if (politicsParam && validPolitics.includes(politicsParam)) base.politics = politicsParam
    if (majorParam && validMajor.includes(majorParam)) base.major = majorParam
    if (yearParam) {
      const yr = Number(yearParam)
      if (yr >= 2026 && yr <= 2032) base.examYear = yr
    }
    if (customParam) {
      const list = customParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
      if (list.length > 0) base.customMajorSubjects = list
    }
    if (!matchedPreset && presetParam !== 'custom') {
      base.presetId = 'custom'
    }
    return { profile: base, fromLanding: true }
  }

  try {
    const raw = sessionStorage.getItem(LANDING_PROFILE_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as ExamProfile
      if (parsed && parsed.math && parsed.english && parsed.major) {
        return { profile: { ...DEFAULT_NEW_USER_EXAM_PROFILE, ...parsed, configured: true }, fromLanding: true }
      }
    }
  } catch {
    // 忽略异常
  }

  return { profile: null, fromLanding: false }
}

export const LOCAL_EXAM_PROFILE_KEY = 'coreforge_local_exam_profile_v1'

/**
 * 开源单机端本地读取报考科目组合（存储于 localStorage）
 */
export function getSavedLocalExamProfile(): ExamProfile | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(LOCAL_EXAM_PROFILE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ExamProfile
    if (parsed && parsed.math && parsed.english && parsed.major) {
      return { ...DEFAULT_NEW_USER_EXAM_PROFILE, ...parsed }
    }
  } catch {
    // 忽略异常
  }
  return null
}

/**
 * 开源单机端持久化保存报考科目组合，并派发全局联动事件
 */
export function saveLocalExamProfile(profile: ExamProfile): ExamProfile {
  const next: ExamProfile = {
    ...DEFAULT_NEW_USER_EXAM_PROFILE,
    ...profile,
    configured: true,
    updatedAt: new Date().toISOString(),
  }
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(LOCAL_EXAM_PROFILE_KEY, JSON.stringify(next))
      window.dispatchEvent(new CustomEvent('coreforge-exam-profile-updated', { detail: next }))
    } catch {
      // 忽略异常
    }
  }
  return next
}

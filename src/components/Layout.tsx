import AgentCenter from './layout/AgentCenter'
import { useEffect, useState, useRef, useCallback, lazy, Suspense, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  CalendarCheck2,
  CalendarClock,
  ClipboardList,
  Clock,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  GraduationCap,
  Home,
  Landmark,
  Languages,
  LayoutGrid,
  Library,
  Maximize2,
  Minimize2,
  Music,
  Network,
  NotebookPen,
  PenLine,
  Search,
  Settings,
  Timer,
  Workflow,
  X,
  Database,
  Smartphone,
  Sparkles,
  Palette,
  Bot,
  Headphones,
  Moon,
  Leaf,
  Cpu,
  Calculator,
  WifiOff,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react'
import { useVaultStats, useApiHealth } from '../hooks/useVaultData'
import { useThemeStyle } from '../hooks/useThemeStyle'
import { useIsMobile } from '../hooks/useIsMobile'
import { resolveImmersiveShellState } from './layout/responsiveShell'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { useExamCountdown } from '../utils/examDate'
import {
  addDailyStudySeconds,
  formatStudyDuration,
  getDailyStudySeconds,
  onDailyStudyUpdate,
} from '../utils/pomodoroSync'
import { useVaultEvents } from '../hooks/useVaultEvents'
import DesktopPet from './Pet/DesktopPet'
import { usePetEnabled } from './Pet/LuluAvatar'
import { useAuth } from '../contexts/AuthContext'
import { useAudioContext } from '../contexts/AudioContext'
import DangoAvatar, { DangoColorPicker } from './DangoAvatar'
import { Compass, KeyRound, History as HistoryIcon } from 'lucide-react'
import { LogOut, Users as UsersIcon, ShieldAlert as ShieldAlertIcon, ChevronLeft } from 'lucide-react'
import { prefetchRoute } from '../app/routes'
import {
  getLatestActiveQuizSession,
  QUIZ_SESSION_CHANGED_EVENT,
  type ActiveQuizSessionSummary,
} from '../features/quiz/utils/quizSessionPersistence'
import { useUIModalStore } from '../shared/store/useUIModalStore'
import { isRouteModuleEnabled, useWorkspaceCustomization } from '../utils/workspaceCustomization'
import { isDomainEnabled, type DomainKey } from '../utils/examProfile'
import RailSidebar from './layout/RailSidebar'
import CompanionDynamicPill, {
  DESKTOP_PET_FLOAT_EVENT,
  getSavedDesktopPetFreeFloat,
  usePillPlacement,
} from './layout/CompanionDynamicPill'

import SearchModal from './SearchModal'
// 低频弹窗改为按需加载 + 打开时才挂载，减少 Layout 首屏 JS 与常驻渲染开销
const UserManagementModal = lazy(() => import('./UserManagementModal'))
const UserGuideModal = lazy(() => import('./UserGuideModal'))
const ChangePasswordModal = lazy(() => import('./ChangePasswordModal'))
const InteractiveTourGuide = lazy(() => import('./InteractiveTourGuide'))
const AIAssistantModal = lazy(() => import('./AIAssistantModal'))
const ImportResourceModal = lazy(() => import('./ImportResourceModal'))
const MobileDeviceModal = lazy(() => import('./MobileDeviceModal'))
const QuickNoteDrawer = lazy(() => import('./QuickNoteDrawer'))

interface NavItem {
  to: string
  label: string
  shortLabel?: string
  icon: any
  iconBg?: string
  iconColor?: string
  badge?: string
  desc?: string
}

const subjectSpecialties: Array<{
  to: string
  domain: DomainKey
  label: string
  badge: string
  icon: any
  iconBg: string
  iconColor: string
  desc: string
}> = [
  { to: '/cs408', domain: 'cs_408', label: '408 计算机', badge: '统考四科', icon: Cpu, iconBg: 'bg-blue-50', iconColor: 'text-blue-600', desc: '数构 · 计组 · OS · 计网仿真' },
  { to: '/math', domain: 'math', label: '考研数学', badge: '数一/二/三', icon: Calculator, iconBg: 'bg-purple-50', iconColor: 'text-purple-600', desc: '近20年真题(2004–2026) · KaTeX分步推导' },
  { to: '/politics', domain: 'politics', label: '考研政治', badge: '1839–2026', icon: Landmark, iconBg: 'bg-rose-50', iconColor: 'text-rose-600', desc: '史纲中国地图 · 十五五时政 · 千题' },
  { to: '/english', domain: 'english', label: '考研英语', badge: '20分制精批', icon: Languages, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', desc: '整卷点词即查 · 四维批改 · 外刊' },
  { to: '/vocabulary', domain: 'english', label: '考研背词', badge: 'NEW 默写巡航', icon: Headphones, iconBg: 'bg-sky-50', iconColor: 'text-sky-600', desc: '拼写默写 · 随身巡航 · 5阶词根色谱' },
]

const primaryNavItems: NavItem[] = [
  { to: '/dashboard', label: '首页', shortLabel: '首页', icon: Home, iconBg: 'bg-slate-100', iconColor: 'text-slate-700', desc: '备考驾驶舱与每日计划' },
  { to: '/editor', label: '笔记编辑', shortLabel: '笔记', icon: NotebookPen, iconBg: 'bg-teal-50', iconColor: 'text-teal-600', badge: '双链核心', desc: '双模写作、Σ公式与Obsidian同步' },
  { to: '/quiz', label: '刷题中心', shortLabel: '刷题', icon: ClipboardList, iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600', badge: '真题+错题', desc: '历年整卷、演草白板与错题本' },
  { to: '/study', label: '研学中心', shortLabel: '研学', icon: Library, iconBg: 'bg-amber-50', iconColor: 'text-amber-600', desc: '讲义、PDF提取、闪卡与仿真课件' },
  { to: '/vocabulary', label: '考研背词', shortLabel: '单词', icon: Headphones, iconBg: 'bg-sky-50', iconColor: 'text-sky-600', badge: '默写巡航', desc: '拼写默写、随身连播与词根色谱' },
  { to: '/english', label: '考研英语', shortLabel: '英语', icon: Languages, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', badge: '20分精批', desc: '整卷点词精读与四维智能批改' },
  { to: '/politics', label: '考研政治', shortLabel: '政治', icon: Landmark, iconBg: 'bg-rose-50', iconColor: 'text-rose-600', badge: '1839–2026', desc: '史纲全景中国地图与千题精粹' },
  { to: '/graph', label: '知识图谱', shortLabel: '图谱', icon: Network, iconBg: 'bg-violet-50', iconColor: 'text-violet-600', desc: '红黄绿掌握热力图与急救舱' },
  { to: '/chat', label: 'AI 伴学', shortLabel: '伴学', icon: Bot, iconBg: 'bg-amber-50', iconColor: 'text-amber-600', desc: '思考流四师会诊与双宠伴学' },
]

const moreNavItems: NavItem[] = [
  { to: '/retest', label: '复试冲刺', shortLabel: '复试', icon: GraduationCap, iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600', badge: '4月护航', desc: '英语自我介绍与专业课模拟导师追问' },
  { to: '/plan', label: '学习计划', shortLabel: '计划', icon: CalendarCheck2, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', badge: 'AI优化', desc: '每日任务配比与AI智能调优' },
  { to: '/workflow', label: '知识整理', shortLabel: '整理', icon: Workflow, iconBg: 'bg-blue-50', iconColor: 'text-blue-600', desc: '质检、标签治理与结构优化' },
  { to: '/pomodoro', label: '番茄专注', shortLabel: '专注', icon: Timer, iconBg: 'bg-orange-50', iconColor: 'text-orange-600', desc: '心流计时与专注统计' },
  { to: '/music', label: '白噪音', shortLabel: '白噪音', icon: Music, iconBg: 'bg-purple-50', iconColor: 'text-purple-600', desc: '双耳节拍与沉浸自习音景' },
  { to: '/settings', label: '系统设置', shortLabel: '设置', icon: Settings, iconBg: 'bg-slate-100', iconColor: 'text-slate-600', desc: '知识库路径与模型配置' },
]

const allNavItems = [...primaryNavItems, ...moreNavItems]

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [petEnabled, setPetEnabled] = usePetEnabled()
  const [pillPlacement] = usePillPlacement()
  const { state: audioState, stop: stopAudio } = useAudioContext()
  const [featureClosedToast, setFeatureClosedToast] = useState<{
    title: string
    description: string
    settingsPath?: string
    undoEvent?: 'reopen-pet'
  } | null>(null)
  const featureClosedTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onFeatureClosed = (e: Event) => {
      const detail = (e as CustomEvent<{
        title?: string
        description?: string
        settingsPath?: string
        undoEvent?: 'reopen-pet'
      }>).detail
      if (!detail?.title) return
      setFeatureClosedToast({
        title: detail.title,
        description: detail.description || '可随时前往「系统设置」重新开启该功能。',
        settingsPath: detail.settingsPath || '/settings',
        undoEvent: detail.undoEvent,
      })
      if (featureClosedTimerRef.current) {
        window.clearTimeout(featureClosedTimerRef.current)
      }
      featureClosedTimerRef.current = window.setTimeout(() => {
        setFeatureClosedToast(null)
        featureClosedTimerRef.current = null
      }, 5500)
    }

    window.addEventListener('coreforge-feature-closed-toast', onFeatureClosed)
    return () => {
      window.removeEventListener('coreforge-feature-closed-toast', onFeatureClosed)
      if (featureClosedTimerRef.current) {
        window.clearTimeout(featureClosedTimerRef.current)
      }
    }
  }, [])
  const { user, examProfile, isAdmin, isStudent, logout, points, canCheckinToday, isLocalMode } = useAuth()
  const activeExamProfile = examProfile || user?.examProfile
  const { enabledModules } = useWorkspaceCustomization()
  const visibleSubjectSpecialties = subjectSpecialties.filter(
    s => isDomainEnabled(activeExamProfile, s.domain) && isRouteModuleEnabled(s.to, enabledModules)
  )
  const visiblePrimaryNavItems = primaryNavItems.filter(item => isRouteModuleEnabled(item.to, enabledModules))
  const visibleMoreNavItems = moreNavItems.filter(item => isRouteModuleEnabled(item.to, enabledModules))
  const {
    themeStyle,
    isVibrant,
    isMinimal,
    isEyecare,
    isDark,
    currentThemeMeta,
    themeConfigs,
    setThemeStyle,
  } = useThemeStyle()
  const { isPhone, isCompactViewport } = useIsMobile()
  const countdown = useExamCountdown()
  const [dailyStudySec, setDailyStudySec] = useState<number>(() => getDailyStudySeconds())

  useEffect(() => {
    setDailyStudySec(getDailyStudySeconds())
    const unsub = onDailyStudyUpdate(sec => setDailyStudySec(sec))
    const ticker = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        setDailyStudySec(addDailyStudySeconds(15))
      }
    }, 15000)
    return () => {
      unsub()
      window.clearInterval(ticker)
    }
  }, [])
  const location = useLocation()
  const navigate = useNavigate()
  const prevPetEnabledRef = useRef(petEnabled)

  useEffect(() => {
    if (prevPetEnabledRef.current && !petEnabled) {
      if (location.pathname !== '/music' && (audioState.currentTrack || audioState.isPlaying)) {
        stopAudio()
      }
    }
    prevPetEnabledRef.current = petEnabled
  }, [petEnabled, location.pathname, audioState.currentTrack, audioState.isPlaying, stopAudio])
  const navigationType = useNavigationType()
  const routeHistoryRef = useRef<string[]>([])
  const forwardHistoryRef = useRef<Array<{ path: string; viaRouterBack: boolean }>>([])
  const pendingNavActionRef = useRef<'back' | 'forward' | null>(null)
  const canGoBack = location.pathname !== '/dashboard'
  const [canGoForward, setCanGoForward] = useState(false)
  const [activeQuizSession, setActiveQuizSession] = useState<ActiveQuizSessionSummary | null>(() =>
    getLatestActiveQuizSession()
  )

  useEffect(() => {
    const refresh = () => setActiveQuizSession(getLatestActiveQuizSession())
    refresh()
    window.addEventListener(QUIZ_SESSION_CHANGED_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(QUIZ_SESSION_CHANGED_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [location.pathname])

  useEffect(() => {
    const fullPath = `${location.pathname}${location.search}`
    const action = pendingNavActionRef.current
    if (action) {
      pendingNavActionRef.current = null
      if (action === 'back') {
        const stack = routeHistoryRef.current
        if (stack[stack.length - 1] !== fullPath) {
          stack.push(fullPath)
          if (stack.length > 30) stack.shift()
        }
      }
      return
    }

    const stack = routeHistoryRef.current
    const fwd = forwardHistoryRef.current

    if (navigationType === 'POP') {
      if (stack.length >= 2 && stack[stack.length - 2] === fullPath) {
        const leftPath = stack.pop()!
        fwd.push({ path: leftPath, viaRouterBack: true })
        if (fwd.length > 30) fwd.shift()
        setCanGoForward(true)
        return
      }
      if (fwd.length >= 1 && fwd[fwd.length - 1].path === fullPath) {
        const recovered = fwd.pop()!
        stack.push(recovered.path)
        if (stack.length > 30) stack.shift()
        setCanGoForward(fwd.length > 0)
        return
      }
    }

    if (stack[stack.length - 1] !== fullPath) {
      if (navigationType === 'REPLACE' && stack.length > 0) {
        stack[stack.length - 1] = fullPath
      } else {
        stack.push(fullPath)
        if (stack.length > 30) stack.shift()
      }
      if (fwd.length > 0) {
        forwardHistoryRef.current = []
        setCanGoForward(false)
      }
    }
  }, [location.pathname, location.search, navigationType])

  const handleGoBack = useCallback(() => {
    if (!canGoBack) return
    const currentFullPath = `${location.pathname}${location.search}`
    const stack = routeHistoryRef.current
    if (stack.length > 1) {
      const popped = stack.pop() || currentFullPath
      forwardHistoryRef.current.push({ path: popped, viaRouterBack: true })
      if (forwardHistoryRef.current.length > 30) forwardHistoryRef.current.shift()
      setCanGoForward(true)
      pendingNavActionRef.current = 'back'
      navigate(-1)
    } else {
      forwardHistoryRef.current.push({ path: currentFullPath, viaRouterBack: false })
      if (forwardHistoryRef.current.length > 30) forwardHistoryRef.current.shift()
      routeHistoryRef.current = ['/dashboard']
      setCanGoForward(true)
      pendingNavActionRef.current = 'back'
      navigate('/dashboard')
    }
  }, [canGoBack, location.pathname, location.search, navigate])

  const handleGoForward = useCallback(() => {
    const fwd = forwardHistoryRef.current
    if (fwd.length === 0) return
    const target = fwd.pop()!
    setCanGoForward(fwd.length > 0)
    const stack = routeHistoryRef.current
    if (stack[stack.length - 1] !== target.path) {
      stack.push(target.path)
      if (stack.length > 30) stack.shift()
    }
    pendingNavActionRef.current = 'forward'
    if (target.viaRouterBack) {
      navigate(1)
    } else {
      navigate(target.path)
    }
  }, [navigate])

  useEffect(() => {
    const onAltHistoryNav = (e: KeyboardEvent) => {
      if (!e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowLeft' && canGoBack) {
        e.preventDefault()
        handleGoBack()
      } else if (e.key === 'ArrowRight' && canGoForward) {
        e.preventDefault()
        handleGoForward()
      }
    }
    window.addEventListener('keydown', onAltHistoryNav)
    return () => window.removeEventListener('keydown', onAltHistoryNav)
  }, [canGoBack, canGoForward, handleGoBack, handleGoForward])

  const historyNavBtnThemeClass = isEyecare
    ? 'bg-[#EBF0E7] border-[#c5d9c0] text-[#1b4332] hover:bg-[#dce8d8]'
    : isDark
    ? 'bg-white/[0.06] border-white/15 text-zinc-200 hover:bg-white/[0.12]'
    : isMinimal
    ? 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200/70'
    : 'bg-slate-100/90 border-slate-200/90 text-slate-700 hover:bg-slate-200/70'

  const currentPage = allNavItems.find(item => location.pathname === item.to)
  const isFullHeightPage = ['/chat', '/editor', '/graph'].includes(location.pathname)
  const [keyboardViewport, setKeyboardViewport] = useState<{ height: number; offsetTop: number } | null>(null)
  const [isSoftKeyboardLikelyOpen, setIsSoftKeyboardLikelyOpen] = useState(false)

  // 全站浏览器沉浸全屏状态（手机/平板进入全屏后自动隐去冗余壳层，仅保留极简唤醒微胶囊）
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false)
  const [immersiveChromeRevealed, setImmersiveChromeRevealed] = useState(false)

  const isStandalonePwa =
    typeof window !== 'undefined' &&
    Boolean(
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
        (window.navigator as any)?.standalone === true
    )

  const supportsFullscreen =
    typeof document !== 'undefined' &&
    Boolean(
      (document as any).fullscreenEnabled ||
        (document as any).webkitFullscreenEnabled ||
        typeof (document.documentElement as any)?.requestFullscreen === 'function' ||
        typeof (document.documentElement as any)?.webkitRequestFullscreen === 'function'
    )

  useEffect(() => {
    const syncFullscreen = () => {
      const fsEl =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
      setIsBrowserFullscreen(Boolean(fsEl))
      setImmersiveChromeRevealed(false)
    }
    syncFullscreen()
    document.addEventListener('fullscreenchange', syncFullscreen)
    document.addEventListener('webkitfullscreenchange', syncFullscreen)
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen)
      document.removeEventListener('webkitfullscreenchange', syncFullscreen)
    }
  }, [])

  const toggleBrowserFullscreen = useCallback(async () => {
    try {
      const fsEl =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
      if (!fsEl) {
        const rootEl = document.documentElement as any
        if (typeof rootEl.requestFullscreen === 'function') {
          await rootEl.requestFullscreen()
        } else if (typeof rootEl.webkitRequestFullscreen === 'function') {
          await rootEl.webkitRequestFullscreen()
        }
        setIsBrowserFullscreen(true)
      } else {
        const docAny = document as any
        if (typeof document.exitFullscreen === 'function') {
          await document.exitFullscreen()
        } else if (typeof docAny.webkitExitFullscreen === 'function') {
          await docAny.webkitExitFullscreen()
        }
        setIsBrowserFullscreen(false)
      }
    } catch {
      // 浏览器阻止全屏或设备不支持时静默忽略
    }
  }, [])

  useEffect(() => {
    setImmersiveChromeRevealed(false)
  }, [location.pathname])

  // 移动端/平板软键盘弹起时实时适配可视区高度，防止键盘遮挡输入舱与最新消息底端
  useEffect(() => {
    if (!isFullHeightPage) {
      setKeyboardViewport(null)
      setIsSoftKeyboardLikelyOpen(false)
      return
    }
    const syncViewport = () => {
      const vv = window.visualViewport
      const activeTag = document.activeElement?.tagName
      const isInputFocused = activeTag === 'TEXTAREA' || activeTag === 'INPUT'
      if (vv) {
        const heightDiff = window.innerHeight - vv.height
        if (heightDiff > 100) {
          const nextHeight = Math.round(vv.height)
          const nextOffsetTop = Math.max(0, Math.round(vv.offsetTop))
          setKeyboardViewport((prev) =>
            prev && prev.height === nextHeight && prev.offsetTop === nextOffsetTop
              ? prev
              : { height: nextHeight, offsetTop: nextOffsetTop }
          )
          setIsSoftKeyboardLikelyOpen(true)
          if (window.scrollY > 0) {
            window.scrollTo(0, 0)
          }
          return
        }
      }
      setKeyboardViewport((prev) => (prev === null ? prev : null))
      const isCoarsePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches
      const smallHeightWithFocus =
        isInputFocused &&
        (isCoarsePointer || window.innerWidth <= 1024) &&
        window.innerHeight < window.screen.height * 0.72
      setIsSoftKeyboardLikelyOpen(smallHeightWithFocus)
    }

    syncViewport()
    const vv = window.visualViewport
    vv?.addEventListener('resize', syncViewport)
    vv?.addEventListener('scroll', syncViewport)
    window.addEventListener('resize', syncViewport)
    window.addEventListener('focusin', syncViewport)
    window.addEventListener('focusout', syncViewport)
    return () => {
      vv?.removeEventListener('resize', syncViewport)
      vv?.removeEventListener('scroll', syncViewport)
      window.removeEventListener('resize', syncViewport)
      window.removeEventListener('focusin', syncViewport)
      window.removeEventListener('focusout', syncViewport)
    }
  }, [isFullHeightPage])
  const apiHealthy = useApiHealth()
  const { stats, reload: reloadStats } = useVaultStats()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  useBodyScrollLock(mobileNavOpen)
  const [mobileSubjectOpen, setMobileSubjectOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [desktopPetFreeFloat, setDesktopPetFreeFloat] = useState<boolean>(() => getSavedDesktopPetFreeFloat())
  const moreMenuRef = useRef<HTMLDivElement | null>(null)
  const userMenuRef = useRef<HTMLDivElement | null>(null)
  const themeMenuRef = useRef<HTMLDivElement | null>(null)
  const moreCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const userCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleFloatChange = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail
      setDesktopPetFreeFloat(typeof detail === 'boolean' ? detail : getSavedDesktopPetFreeFloat())
    }
    window.addEventListener(DESKTOP_PET_FLOAT_EVENT, handleFloatChange)
    return () => window.removeEventListener(DESKTOP_PET_FLOAT_EVENT, handleFloatChange)
  }, [])

  const clearMoreCloseTimer = () => {
    if (moreCloseTimerRef.current) {
      clearTimeout(moreCloseTimerRef.current)
      moreCloseTimerRef.current = null
    }
  }
  const scheduleMoreClose = () => {
    clearMoreCloseTimer()
    moreCloseTimerRef.current = setTimeout(() => {
      setMoreOpen(false)
    }, 160)
  }

  const clearUserCloseTimer = () => {
    if (userCloseTimerRef.current) {
      clearTimeout(userCloseTimerRef.current)
      userCloseTimerRef.current = null
    }
  }
  const scheduleUserClose = () => {
    clearUserCloseTimer()
    userCloseTimerRef.current = setTimeout(() => {
      setUserMenuOpen(false)
    }, 160)
  }
  const { activeModals, openModal, closeModal } = useUIModalStore()
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantLaunchState, setAssistantLaunchState] = useState<{
    contextPrompt?: string | null
    defaultInput?: string | null
    triggerKey?: number
  }>({})
  const [importModalOpen, setImportModalOpen] = useState(false)
  const [mobileModalOpen, setMobileModalOpen] = useState(false)
  const [syncNotice, setSyncNotice] = useState<string | null>(null)
  const [quickNoteOpen, setQuickNoteOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileUserMenuOpen, setMobileUserMenuOpen] = useState(false)
  const [userManagementOpen, setUserManagementOpen] = useState(false)
  const [changePasswordOpen, setChangePasswordOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [guideOptions, setGuideOptions] = useState<{
    tab?: 'tour' | 'doc'
    category?: string
    featureId?: string
  }>({})
  const [interactiveTourOpen, setInteractiveTourOpen] = useState(false)

  const noteCount = stats?.totalNotes ?? null
  const connected = apiHealthy === true
  const rawVaultName = stats?.vaultPath?.split(/[\\/]/).filter(Boolean).pop() || '研核知识库'
  const vaultName = /opt|coreforge|root|data|users/i.test(rawVaultName) ? '我的专属研学沙盒' : rawVaultName

  // 按需建立 SSE 长连接：仅非只读用户进入知识库/编辑工作区时监听外部笔记变动，大幅降低 Nginx/Node 连接池占用
  const shouldEnableVaultSse = Boolean(
    user &&
      !isStudent &&
      ['/dashboard', '/editor', '/graph', '/study', '/workflow'].includes(location.pathname)
  )

  const syncNoticeTimerRef = useRef<number | null>(null)
  const networkBannerTimerRef = useRef<number | null>(null)
  const [networkState, setNetworkState] = useState<'online' | 'reconnecting' | 'offline' | 'restored'>('online')

  const probeNetworkHealth = useCallback(async () => {
    try {
      const controller = new AbortController()
      const timer = window.setTimeout(() => controller.abort(), 3000)
      const res = await fetch('/api/health', { cache: 'no-store', signal: controller.signal })
      window.clearTimeout(timer)
      if (res.ok) {
        setNetworkState('online')
        return true
      }
    } catch {
      // ignore probe errors
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setNetworkState('offline')
    }
    return false
  }, [])

  useEffect(() => {
    const clearBannerTimer = () => {
      if (networkBannerTimerRef.current) {
        window.clearTimeout(networkBannerTimerRef.current)
        networkBannerTimerRef.current = null
      }
    }

    const showRestoredThenOnline = () => {
      clearBannerTimer()
      setNetworkState('restored')
      networkBannerTimerRef.current = window.setTimeout(() => {
        setNetworkState('online')
      }, 1800)
    }

    const handleOffline = () => {
      clearBannerTimer()
      // 仅浏览器报告离线时异步探活二次确认，避免假断网误报
      void probeNetworkHealth()
    }

    const handleOnline = () => {
      showRestoredThenOnline()
    }

    const handleNetworkStatus = (e: Event) => {
      const detail = (e as CustomEvent<{ state?: string }>).detail
      if (!detail?.state) return
      if (detail.state === 'reconnecting') {
        clearBannerTimer()
        setNetworkState('reconnecting')
      } else if (detail.state === 'online') {
        showRestoredThenOnline()
      } else if (detail.state === 'idle') {
        clearBannerTimer()
        setNetworkState(typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'online')
      }
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      void probeNetworkHealth()
    }

    window.addEventListener('offline', handleOffline)
    window.addEventListener('online', handleOnline)
    window.addEventListener('coreforge-network-status', handleNetworkStatus)

    return () => {
      if (syncNoticeTimerRef.current) window.clearTimeout(syncNoticeTimerRef.current)
      clearBannerTimer()
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('coreforge-network-status', handleNetworkStatus)
    }
  }, [probeNetworkHealth])

  useVaultEvents((event) => {
    const action = event.type === 'file-changed' ? '文件已更新' : event.type === 'file-added' ? '新笔记加入' : '文件已删除'
    setSyncNotice(`${action}：${event.path.split('/').pop()}`)
    if (syncNoticeTimerRef.current) window.clearTimeout(syncNoticeTimerRef.current)
    syncNoticeTimerRef.current = window.setTimeout(() => setSyncNotice(null), 3000)
    reloadStats()
  }, shouldEnableVaultSse)

  // 使用稳定 Ref 读取实时模态框状态，避免每次打开/关闭任意弹窗都解绑重绑 9 个全局 window 监听器并误重触发新手引导定时器
  const modalStateRef = useRef({ activeModals, assistantOpen })
  modalStateRef.current = { activeModals, assistantOpen }

  useEffect(() => {
    const onOpenQuickNote = () => openModal('quick-note')
    window.addEventListener('open-quick-note', onOpenQuickNote)
    const onOpenGuide = (e?: Event) => {
      const custom = e as CustomEvent<{ tab?: 'tour' | 'doc'; category?: string; featureId?: string }>
      if (custom?.detail) {
        setGuideOptions(custom.detail)
      } else {
        setGuideOptions({})
      }
      setGuideOpen(true)
      openModal('user-guide')
    }
    window.addEventListener('open-user-guide', onOpenGuide)
    const onStartTour = () => setInteractiveTourOpen(true)
    window.addEventListener('start-interactive-tour', onStartTour)
    const onOpenChangePassword = () => setChangePasswordOpen(true)
    window.addEventListener('open-change-password-modal', onOpenChangePassword)
    const onOpenMobile = () => {
      setMobileModalOpen(true)
      openModal('mobile-device')
    }
    window.addEventListener('open-mobile-modal', onOpenMobile)
    const onOpenAiAssistant = (e: Event) => {
      const custom = e as CustomEvent<{ contextPrompt?: string; defaultInput?: string }>
      if (custom?.detail) {
        setAssistantLaunchState({
          contextPrompt: custom.detail.contextPrompt ?? null,
          defaultInput: custom.detail.defaultInput ?? null,
          triggerKey: Date.now(),
        })
      }
      setAssistantOpen(true)
      openModal('ai-assistant')
    }
    window.addEventListener('open-ai-assistant', onOpenAiAssistant)
    const onNotesUpdated = () => {
      reloadStats()
    }
    window.addEventListener('vault-notes-updated', onNotesUpdated)
    window.addEventListener('vault-stats-updated', onNotesUpdated)

    const handler = (event: KeyboardEvent) => {
      const { activeModals: currModals, assistantOpen: currAssistantOpen } = modalStateRef.current
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(prev => !prev)
        if (currModals['search']) {
          closeModal('search')
        } else {
          openModal('search')
        }
      }
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault()
        if (currModals['ai-assistant'] || currAssistantOpen) {
          setAssistantOpen(false)
          closeModal('ai-assistant')
        } else {
          setAssistantOpen(true)
          openModal('ai-assistant')
        }
      }
      if (!event.defaultPrevented && (event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === 'j') {
        const isAssistantOpen = Boolean(currModals['ai-assistant'] || currAssistantOpen)
        if (!isAssistantOpen && ['/quiz', '/cs408', '/math'].includes(window.location.pathname)) {
          return
        }
        event.preventDefault()
        if (isAssistantOpen) {
          setAssistantOpen(false)
          closeModal('ai-assistant')
        } else {
          setAssistantOpen(true)
          openModal('ai-assistant')
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => {
      window.removeEventListener('keydown', handler)
      window.removeEventListener('open-quick-note', onOpenQuickNote)
      window.removeEventListener('open-user-guide', onOpenGuide)
      window.removeEventListener('start-interactive-tour', onStartTour)
      window.removeEventListener('open-change-password-modal', onOpenChangePassword)
      window.removeEventListener('open-mobile-modal', onOpenMobile)
      window.removeEventListener('open-ai-assistant', onOpenAiAssistant)
      window.removeEventListener('vault-notes-updated', onNotesUpdated)
      window.removeEventListener('vault-stats-updated', onNotesUpdated)
    }
  }, [openModal, closeModal, reloadStats])

  // 新用户首次注册或首次在全新终端登录时，自动弹出「实景导览」新手引导教程
  const onboardingCheckedRef = useRef(false)
  const onboardingTimerRef = useRef<number | null>(null)
  useEffect(() => {
    return () => {
      if (onboardingTimerRef.current !== null) {
        window.clearTimeout(onboardingTimerRef.current)
      }
    }
  }, [])

  const tourUserKey = user?.id
    ? String(user.id)
    : user?.username || (isLocalMode ? 'local' : 'default')

  useEffect(() => {
    if (onboardingCheckedRef.current) return
    if (!user && !isLocalMode) return
    try {
      const justRegRaw = localStorage.getItem('coreforge_just_registered_tour')
      let isJustRegistered = false
      if (justRegRaw) {
        try {
          const parsed = JSON.parse(justRegRaw)
          if (parsed && typeof parsed.at === 'number' && Date.now() - parsed.at < 30 * 60 * 1000) {
            isJustRegistered = true
          }
        } catch {}
        localStorage.removeItem('coreforge_just_registered_tour')
      }

      const tourDoneForUser = localStorage.getItem(`coreforge_interactive_tour_done:${tourUserKey}`)
      const legacyDismissed = localStorage.getItem('coreforge_onboarding_dismissed')

      onboardingCheckedRef.current = true
      if (isJustRegistered || (!tourDoneForUser && !legacyDismissed)) {
        if (isJustRegistered) {
          localStorage.removeItem('coreforge_tour_step')
          localStorage.removeItem('coreforge_tour_skipped')
        }
        onboardingTimerRef.current = window.setTimeout(() => {
          setInteractiveTourOpen(true)
        }, 700)
      }
    } catch {
      onboardingCheckedRef.current = true
    }
  }, [user, isLocalMode, tourUserKey])

  useEffect(() => {
    const ROUTE_PAGE_TITLES: Record<string, string> = {
      '/dashboard': '备考驾驶舱 · 研核 CoreForge',
      '/quiz': '做题中心 · 研核 CoreForge',
      '/cs408': '408 计算机特训 · 研核 CoreForge',
      '/math': '考研数学特训 · 研核 CoreForge',
      '/politics': '考研政治 · 研核 CoreForge',
      '/history': '考研政治 · 研核 CoreForge',
      '/english': '考研英语 · 研核 CoreForge',
      '/vocabulary': '考研英语 · 研核 CoreForge',
      '/study': '学习中心 · 研核 CoreForge',
      '/learn': '学习中心 · 研核 CoreForge',
      '/graph': '知识图谱 · 研核 CoreForge',
      '/editor': '笔记编辑 · 研核 CoreForge',
      '/chat': 'AI 伴学导师 · 研核 CoreForge',
      '/pomodoro': '专注番茄钟 · 研核 CoreForge',
      '/workflow': '知识库整理 · 研核 CoreForge',
      '/music': '声学专注氛围 · 研核 CoreForge',
      '/settings': '系统与账号设置 · 研核 CoreForge',
    }
    document.title = ROUTE_PAGE_TITLES[location.pathname] || (currentPage ? `${currentPage.label} · 研核 CoreForge` : '研核 CoreForge')
    setMobileNavOpen(false)
    setMobileSubjectOpen(false)
    setMoreOpen(false)
    setUserMenuOpen(false)
    setMobileUserMenuOpen(false)
    setThemeMenuOpen(false)

    // 核心研学空间后台闲时预取 (Idle Route Prefetching) + 弱网/省流自适应保护
    const conn = (navigator as any)?.connection
    const isSlowOrSaveData = Boolean(
      conn?.saveData || (typeof conn?.effectiveType === 'string' && /2g/.test(conn.effectiveType))
    )
    if (isSlowOrSaveData) return

    const ric = (window as any).requestIdleCallback as undefined | ((cb: (d: { timeRemaining: () => number }) => void, opts?: { timeout: number }) => number)
    const runPrefetch = (deadline?: { timeRemaining: () => number }) => {
      prefetchRoute('/study')
      if (!deadline || deadline.timeRemaining() > 12) {
        prefetchRoute('/editor')
      }
    }
    const idleId = ric ? ric(runPrefetch, { timeout: 2500 }) : null
    const timeoutId = ric ? null : setTimeout(() => runPrefetch(), 1200)

    return () => {
      if (idleId !== null) (window as any).cancelIdleCallback?.(idleId)
      if (timeoutId !== null) clearTimeout(timeoutId)
    }
  }, [currentPage?.label, vaultName, location.pathname])

  // 桌面端顶栏下拉菜单：点击外部任意区域或按下 Escape 立即无阻断收回（不使用全屏遮罩拦截指针与悬停事件）
  useEffect(() => {
    if (!moreOpen && !userMenuOpen && !themeMenuOpen) return

    const handleOutsidePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (moreOpen && moreMenuRef.current && !moreMenuRef.current.contains(target)) {
        setMoreOpen(false)
      }
      if (userMenuOpen && userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false)
      }
      if (themeMenuOpen && themeMenuRef.current && !themeMenuRef.current.contains(target)) {
        setThemeMenuOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false)
        setUserMenuOpen(false)
        setThemeMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [moreOpen, userMenuOpen, themeMenuOpen])

  useEffect(() => {
    return () => {
      clearMoreCloseTimer()
      clearUserCloseTimer()
    }
  }, [])

  const isSubjectActive =
    ['/politics', '/english', '/vocabulary'].includes(location.pathname) ||
    location.search.includes('domain=') ||
    location.search.includes('subject=')

  const mobileBottomTabs = [
    { to: '/dashboard', label: '首页', icon: Home },
    enabledModules.study !== false
      ? { to: '/study', label: '研学', icon: Library }
      : { to: '/editor', label: '笔记', icon: NotebookPen },
    { to: '/chat', label: 'AI伴学', icon: Bot, isCenter: true },
    ...(visibleSubjectSpecialties.length > 0
      ? [{ to: '__subject__', label: '专项', icon: BookOpen, isSubject: true }]
      : []),
    { to: '__tools__', label: '全部', icon: LayoutGrid, isAction: true },
  ]

  /** 桌面端与移动端顶栏头像菜单共用的个人账号操作卡片 */
  const renderUserMenuCard = (closeMenu: () => void) => {
    if (!user) return null
    return (
      <>
        <div className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-100 mb-1.5 space-y-2">
          <div className="flex items-center gap-2.5">
            <DangoAvatar seed={user.username || user.displayName} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-900 truncate">{user.displayName || user.username}</div>
              <div className="text-2xs text-slate-400 font-mono truncate">@{user.username}</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-2xs font-semibold px-2 py-0.5 rounded-full bg-white text-indigo-700 border border-slate-200/80 shadow-xs">
              👑 开源超级管理员
            </span>
            <span className="text-2xs font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/60">
              纯净单机 · 无限研学
            </span>
          </div>
          <div className="pt-1 border-t border-slate-200/60">
            <div className="text-[10px] font-semibold text-slate-400 mb-1.5">团子头像颜色</div>
            <DangoColorPicker seed={user.username || user.displayName} compact />
          </div>
        </div>

        <div className="px-2.5 pt-1.5 pb-0.5 text-2xs font-bold text-slate-400 uppercase tracking-wider">
          {isLocalMode ? '本地研学底座' : '账号与系统'}
        </div>
        <div className="space-y-0.5">
          <Link
            to="/settings"
            onClick={closeMenu}
            className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Settings className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium">全局系统设置</span>
          </Link>

          {!isLocalMode && (
            <button
              type="button"
              onClick={() => {
                closeMenu()
                setChangePasswordOpen(true)
              }}
              className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5 text-slate-500" />
              <span className="font-medium">修改登录密码</span>
            </button>
          )}

          {!isLocalMode && isAdmin && (
            <button
              type="button"
              onClick={() => {
                closeMenu()
                setUserManagementOpen(true)
              }}
              className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <UsersIcon className="h-3.5 w-3.5 text-indigo-600" />
              <span className="font-medium">用户权限管理</span>
            </button>
          )}

          {!isLocalMode && (
            <button
              type="button"
              onClick={() => {
                closeMenu()
                logout()
              }}
              className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>退出登录</span>
            </button>
          )}
        </div>
      </>
    )
  }

  const isKeyboardAdapted = isFullHeightPage && Boolean(keyboardViewport)
  const immersiveShell = resolveImmersiveShellState({
    isBrowserFullscreen,
    isCompactViewport,
    isPhone,
    immersiveChromeRevealed,
    isSoftKeyboardLikelyOpen,
  })
  const {
    isImmersiveFullscreen,
    hideGlobalHeader,
    hideMobileBottomNav,
    hideRailSidebar,
    hideFloatingCompanion,
    mobileBottomOffsetCss,
  } = immersiveShell

  return (
    <div
      data-immersive-fullscreen={isImmersiveFullscreen ? 'true' : 'false'}
      style={
        {
          '--cf-mobile-bottom-offset': mobileBottomOffsetCss,
          ...(isKeyboardAdapted && keyboardViewport
            ? {
                height: `${keyboardViewport.height}px`,
                transform: keyboardViewport.offsetTop > 0 ? `translateY(${keyboardViewport.offsetTop}px)` : undefined,
              }
            : {}),
        } as React.CSSProperties
      }
      className={`${
        isKeyboardAdapted ? 'flex flex-col overflow-hidden' : 'flex min-h-dvh'
      } aurora-mesh w-full max-w-full overflow-x-clip text-slate-900 selection:bg-accent-orange/20 selection:text-accent-orange font-sans antialiased relative`}
    >
      {/* ── 桌面/平板端第二层：可折叠窄轨侧边栏 (Rail Sidebar) ── */}
      {!isKeyboardAdapted && (
        <RailSidebar
          hiddenInImmersive={hideRailSidebar}
          onOpenSearch={() => {
            setSearchOpen(true)
            openModal('search')
          }}
          onOpenGuide={() => {
            setGuideOptions({ tab: 'tour' })
            setGuideOpen(true)
            openModal('user-guide')
          }}
          onStartCalibration={() => setInteractiveTourOpen(true)}
        />
      )}

      {/* ── 沉浸全屏模式下极简右上角悬浮唤醒 / 退出微胶囊 ── */}
      {isImmersiveFullscreen && !immersiveChromeRevealed && (
        <div
          className={`fixed top-[max(0.45rem,env(safe-area-inset-top,0px))] right-2.5 z-50 inline-flex items-center h-8 px-1.5 gap-1 rounded-full border backdrop-blur-xl shadow-md transition-all ${
            isDark
              ? 'bg-[#111318]/90 border-white/15 text-zinc-200'
              : isEyecare
              ? 'bg-[#f4f7f1]/92 border-emerald-300/80 text-[#1b4332]'
              : 'bg-white/90 border-slate-200/90 text-slate-700'
          }`}
        >
          <button
            type="button"
            onClick={() => setImmersiveChromeRevealed(true)}
            title="暂时展开顶部导航与工具栏"
            aria-label="展开导航栏"
            className="inline-flex items-center gap-1 h-6 px-2 rounded-full text-[11px] font-semibold hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5 -rotate-90" />
            <span>菜单</span>
          </button>
          <div className="w-px h-3.5 bg-current opacity-15" />
          <button
            type="button"
            onClick={toggleBrowserFullscreen}
            title="退出沉浸全屏模式"
            aria-label="退出沉浸全屏模式"
            className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
      {/* Top Global Header（沉浸全屏未主动展开时隐藏，释放屏幕阅读视野） */}
      {!hideGlobalHeader && (
      <header className={`${isKeyboardAdapted ? 'shrink-0' : 'sticky top-0'} z-40 bg-white/90 glass-header border-b border-slate-200/80 pt-[env(safe-area-inset-top,0px)]`}>
        {/* ── 📱 移动端专属精简 Header (最多 4-5 个核心控件，清爽零拥挤) ── */}
        <div className="flex md:hidden w-full h-11 items-center justify-between gap-2 px-2.5 max-w-full">
          {/* 左侧：返回/前进导航 + 品牌图标 + 简洁当前页标题 */}
          <div className="flex items-center gap-1.5 select-none min-w-0">
            {canGoBack && (
              <button
                type="button"
                onClick={handleGoBack}
                className={`inline-flex items-center justify-center w-7.5 h-7.5 rounded-lg border transition-all active:scale-95 shrink-0 cursor-pointer ${historyNavBtnThemeClass}`}
                title="返回上一界面 (Alt + ←)"
                aria-label="返回上一界面"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
            {canGoForward && (
              <button
                type="button"
                onClick={handleGoForward}
                className={`inline-flex items-center justify-center w-7.5 h-7.5 rounded-lg border transition-all active:scale-95 shrink-0 cursor-pointer ${historyNavBtnThemeClass}`}
                title="前进至下一界面 (Alt + →)"
                aria-label="前进至下一界面"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <Link to="/dashboard" className="flex items-center gap-1.5 min-w-0 active:scale-95 transition-transform">
              <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-md shadow-xs ring-1 ring-rose-200/70 shrink-0">
                <img src="/icon-192.png?v=dango" alt="研核" className="h-full w-full object-cover" />
              </div>
              <span className="text-[13px] font-extrabold tracking-tight text-slate-900 truncate max-w-[120px]">
                {currentPage && location.pathname !== '/dashboard' ? currentPage.label : '研核'}
              </span>
            </Link>
          </div>

          {/* 右侧：随手记图标 + 全屏切换 + 搜索 + 头像（网络异常时才浮现重连提示） */}
          <div className="flex items-center gap-1.5 shrink-0">
            {(networkState === 'offline' || networkState === 'reconnecting') && (
              <button
                type="button"
                onClick={() => void probeNetworkHealth()}
                aria-label={networkState === 'offline' ? '服务已离线，点击重试' : '服务重连中'}
                title={networkState === 'offline' ? '网络连接已断开 · 点击重连探测' : '正在自动重连服务…'}
                className={`w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer ${
                  networkState === 'offline'
                    ? 'border-rose-300 bg-rose-50 text-rose-600'
                    : 'border-amber-300 bg-amber-50 text-amber-600'
                }`}
              >
                {networkState === 'reconnecting' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setQuickNoteOpen(true)
                openModal('quick-note')
              }}
              aria-label="随手记"
              title="随手记笔记 · 极速入库"
              className={`w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg shadow-xs active:scale-95 transition-all shrink-0 cursor-pointer ${
                isEyecare
                  ? 'bg-emerald-700 text-white'
                  : isMinimal
                  ? 'bg-zinc-900 text-white'
                  : isDark
                  ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              data-tour="btn-mobile-search"
              onClick={() => {
                setSearchOpen(true)
                openModal('search')
              }}
              aria-label="搜索"
              title="全站搜索"
              className="w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 active:scale-95 cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {supportsFullscreen && !isStandalonePwa && (
              <button
                type="button"
                onClick={toggleBrowserFullscreen}
                aria-label={isBrowserFullscreen ? '退出全屏模式' : '开启全屏沉浸模式'}
                title={isBrowserFullscreen ? '退出沉浸全屏' : '开启沉浸全屏'}
                className={`w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg border transition-colors active:scale-95 cursor-pointer shrink-0 ${
                  isBrowserFullscreen
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                    : 'bg-slate-100 border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {isBrowserFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            {isImmersiveFullscreen && immersiveChromeRevealed && (
              <button
                type="button"
                onClick={() => setImmersiveChromeRevealed(false)}
                aria-label="收起导航栏"
                title="收起顶栏与底栏，回到全屏沉浸"
                className="w-7.5 h-7.5 inline-flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 active:scale-95 cursor-pointer shrink-0"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            )}

            {isPhone && (user || isLocalMode) && <AgentCenter key={user?.id ?? "local"} />}
            {user && (
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileUserMenuOpen(prev => !prev)}
                  aria-label="打开个人账号菜单"
                  title={`${user.displayName || user.username} · 个人账号与系统设置`}
                  className="flex h-7.5 w-7.5 items-center justify-center rounded-full shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  <DangoAvatar seed={user.username || user.displayName} size="md" />
                </button>
                {mobileUserMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMobileUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full z-50 mt-1.5 w-60 rounded-2xl border border-slate-200/90 bg-white/98 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-fade-in-up text-slate-800">
                      {renderUserMenuCard(() => setMobileUserMenuOpen(false))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── 💻 平板与桌面端极简三段式 Header（768px~1023px 紧凑收敛；宽屏按页面性质对齐宽度） ── */}
        <div className={`hidden md:grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] mx-auto h-12 lg:h-14 ${isFullHeightPage ? 'max-w-[1680px]' : 'max-w-[1440px]'} items-center gap-2 lg:gap-3 px-3 lg:px-5 2xl:px-6`}>
          {/* 1. 左侧区：后退前进组合 + 当前模块标题 + 考研倒计时微标 */}
          <div className="flex items-center gap-2 min-w-0 justify-self-start">
            {(canGoBack || canGoForward) && (
              <div className={`inline-flex items-center h-8 rounded-xl border overflow-hidden divide-x shrink-0 ${
                isDark ? 'border-white/[0.1] divide-white/[0.1] bg-[#101114]' : 'border-slate-200/85 divide-slate-200/80 bg-slate-50/80'
              }`}>
                {canGoBack && (
                  <button
                    type="button"
                    onClick={handleGoBack}
                    className={`inline-flex items-center justify-center gap-1 h-full px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isDark ? 'text-zinc-200 hover:bg-white/[0.06]' : 'text-slate-700 hover:bg-white'
                    }`}
                    title="返回上一界面 (Alt + ←)"
                    aria-label="返回上一界面"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden lg:inline">返回</span>
                  </button>
                )}
                {canGoForward && (
                  <button
                    type="button"
                    onClick={handleGoForward}
                    className={`inline-flex items-center justify-center gap-1 h-full px-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isDark ? 'text-zinc-300 hover:bg-white/[0.06]' : 'text-slate-600 hover:bg-white'
                    }`}
                    title="前进至下一界面 (Alt + →)"
                    aria-label="前进至下一界面"
                  >
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}
              </div>
            )}

            {currentPage && (
              <div className="hidden lg:inline-flex items-center gap-1.5 px-1.5 py-1 text-xs font-semibold text-slate-700 truncate max-w-[140px]">
                <currentPage.icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{currentPage.label}</span>
              </div>
            )}

            <div
              className={`inline-flex items-center gap-1.5 h-7 px-2 xl:px-2.5 rounded-full border text-[11px] font-semibold leading-none tabular-nums shrink-0 transition-colors ${
                isEyecare
                  ? 'bg-[#EBF0E7] border-[#c5d9c0] text-[#1b4332]'
                  : isDark
                  ? 'bg-white/[0.05] border-[#f27f24]/35 text-[#f9ae65]'
                  : isMinimal
                  ? 'bg-zinc-100 border-zinc-200 text-zinc-800'
                  : 'bg-amber-50/80 border-amber-200/75 text-amber-900'
              }`}
              title={`${countdown.targetLabel}（${countdown.displayDate}）· 距初试 ${countdown.days} 天`}
            >
              <CalendarClock
                className={`w-3 h-3 shrink-0 ${
                  isEyecare ? 'text-[#2D6A4F]' : isDark ? 'text-[#f27f24]' : isMinimal ? 'text-zinc-700' : 'text-amber-600'
                }`}
              />
              <span className="xl:hidden font-bold">{countdown.days}d</span>
              <span className="hidden xl:inline whitespace-nowrap">
                距初试 <strong className="font-extrabold">{countdown.days}</strong> 天
              </span>
            </div>

            {/* 今日已学习时长微胶囊（仅在宽屏顶栏左侧有空余空间时显示） */}
            <Link
              to="/pomodoro"
              className={`hidden xl:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full border text-[11px] font-semibold leading-none tabular-nums shrink-0 transition-colors whitespace-nowrap ${
                isEyecare
                  ? 'bg-[#E5EFE8] border-[#b7d3c0] text-[#1b4332] hover:bg-[#dbe9df]'
                  : isDark
                  ? 'bg-emerald-500/[0.08] border-emerald-400/25 text-emerald-300 hover:bg-emerald-500/[0.15]'
                  : isMinimal
                  ? 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200/70'
                  : 'bg-emerald-50/85 border-emerald-200/75 text-emerald-800 hover:bg-emerald-100/80'
              }`}
              title={`今日在站与专注累计学习 ${formatStudyDuration(dailyStudySec)}（点击进入番茄专注）`}
            >
              <Clock
                className={`w-3 h-3 shrink-0 ${
                  isEyecare
                    ? 'text-[#2D6A4F]'
                    : isDark
                    ? 'text-emerald-400'
                    : isMinimal
                    ? 'text-zinc-600'
                    : 'text-emerald-600'
                }`}
              />
              <span>
                今日已学 <strong className="font-extrabold">{formatStudyDuration(dailyStudySec)}</strong>
              </span>
            </Link>
          </div>

          {/* 2. 正中央区：伴学灵动岛（桌面宽屏置顶居中；窄平板仅网络异常时显示提示，避免挤压三栏） */}
          <div className="flex items-center justify-center min-w-0 px-1">
            {petEnabled && enabledModules.pet !== false && !isPhone && pillPlacement === 'header' ? (
              <CompanionDynamicPill
                placement="header"
                vaultSummary={`${vaultName} · ${connected ? `${noteCount ?? 0} 篇在线` : '离线模式'}`}
                networkState={networkState}
                onProbeNetwork={probeNetworkHealth}
                onOpenAiAssistant={() => {
                  setAssistantOpen(true)
                  openModal('ai-assistant')
                }}
              />
            ) : (
              <button
                type="button"
                onClick={() => void probeNetworkHealth()}
                role="status"
                aria-live="polite"
                title={
                  networkState === 'offline'
                    ? '当前离线，点击重试连接'
                    : networkState === 'reconnecting'
                    ? '服务正在瞬时重连'
                    : `${vaultName} · ${connected ? `共 ${noteCount ?? 0} 篇笔记在线` : '离线模式'}`
                }
                className={`${
                  networkState === 'offline' || networkState === 'reconnecting' ? 'inline-flex' : 'hidden lg:inline-flex'
                } items-center gap-1.5 h-7.5 px-3 rounded-full border text-[11px] font-medium transition-colors shrink-0 cursor-pointer ${
                  networkState === 'offline'
                    ? 'border-rose-300/80 bg-rose-50/90 text-rose-700'
                    : networkState === 'reconnecting'
                    ? 'border-amber-300/80 bg-amber-50/90 text-amber-800'
                    : isDark
                    ? 'border-white/[0.1] bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08]'
                    : 'border-slate-200/80 bg-slate-50/80 text-slate-600 hover:bg-white'
                }`}
              >
                {networkState === 'reconnecting' ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin shrink-0 text-amber-500" />
                    <span>同步重连中...</span>
                  </>
                ) : networkState === 'offline' ? (
                  <>
                    <WifiOff className="h-3 w-3 shrink-0 text-rose-500" />
                    <span>离线模式</span>
                  </>
                ) : networkState === 'restored' ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" />
                    <span>连接已恢复</span>
                  </>
                ) : (
                  <>
                    <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span className="truncate max-w-[180px]">
                      {vaultName} · {connected ? `${noteCount ?? 0} 篇在线` : '离线模式'}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* ── 3. 右侧收敛工具区：一体化微工具组(搜索+主题+全屏) + 手机互联 + 百宝箱 + 头像 ── */}
          <div className="flex items-center gap-1.5 xl:gap-2 shrink-0 justify-self-end">
            {/* 一体化工具胶囊组：搜索 ⌘K / 主题切换 / 沉浸全屏 */}
            <div className={`inline-flex items-center h-8 rounded-xl border divide-x shrink-0 ${
              isDark
                ? 'border-white/[0.1] divide-white/[0.08] bg-[#101114] text-zinc-300'
                : 'border-slate-200/85 divide-slate-200/75 bg-slate-50/80 text-slate-600'
            }`}>
              <button
                type="button"
                data-tour="btn-search"
                onClick={() => {
                  setSearchOpen(true)
                  openModal('search')
                }}
                aria-label="全局检索"
                title="全局搜索知识库与真题（快捷键 Ctrl+K / ⌘K）"
                className={`inline-flex items-center gap-1.5 h-full px-2.5 text-xs transition-colors cursor-pointer rounded-l-xl ${
                  isDark ? 'hover:bg-white/[0.06] hover:text-white' : 'hover:bg-white hover:text-slate-900'
                }`}
              >
                <Search className="h-3.5 w-3.5 opacity-70 shrink-0" />
                <kbd className={`hidden xl:inline-flex items-center text-[10px] font-mono rounded px-1 py-0.2 border ${
                  isDark ? 'bg-white/[0.06] border-white/10 text-zinc-400' : 'bg-white border-slate-200 text-slate-400'
                }`}>
                  ⌘K
                </kbd>
              </button>

              <div ref={themeMenuRef} className="relative h-full">
                <button
                  type="button"
                  data-tour="btn-theme"
                  onClick={() => setThemeMenuOpen(v => !v)}
                  aria-expanded={themeMenuOpen}
                  aria-label="切换视觉主题"
                  className={`inline-flex items-center gap-1 h-full px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    !supportsFullscreen || isStandalonePwa ? 'rounded-r-xl' : ''
                  } ${
                    isDark ? 'hover:bg-white/[0.06] text-zinc-200' : 'hover:bg-white hover:text-slate-900'
                  }`}
                  title={`当前风格：${currentThemeMeta.name}（点击选择 4 种研学主题）`}
                >
                  {isDark ? (
                    <Moon className="h-3.5 w-3.5 text-[#f27f24]" />
                  ) : isEyecare ? (
                    <Leaf className="h-3.5 w-3.5 text-emerald-600" />
                  ) : isVibrant ? (
                    <Palette className="h-3.5 w-3.5 text-indigo-600" />
                  ) : (
                    <Palette className="h-3.5 w-3.5 opacity-70" />
                  )}
                  <span className="hidden 2xl:inline">{currentThemeMeta.shortName}</span>
                </button>

                {themeMenuOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-48 rounded-2xl border border-slate-200/80 bg-white/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl z-50 animate-fade-in-up">
                    <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      选择研学视觉风格
                    </div>
                    <div className="space-y-0.5 mt-0.5">
                      {(['vibrant', 'minimal', 'eyecare', 'dark'] as const).map(styleKey => {
                        const meta = themeConfigs[styleKey]
                        const active = themeStyle === styleKey
                        return (
                          <button
                            key={styleKey}
                            type="button"
                            onClick={() => {
                              setThemeStyle(styleKey)
                              setThemeMenuOpen(false)
                            }}
                            className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-indigo-50 text-indigo-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100/90 font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{meta.icon}</span>
                              <span>{meta.name}</span>
                            </span>
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {supportsFullscreen && !isStandalonePwa && (
                <button
                  type="button"
                  onClick={toggleBrowserFullscreen}
                  aria-label={isBrowserFullscreen ? '退出全屏模式' : '开启全屏沉浸模式'}
                  title={isBrowserFullscreen ? '退出浏览器全屏模式 (ESC)' : '开启全屏沉浸模式（隐藏浏览器地址栏）'}
                  className={`inline-flex items-center justify-center h-full px-2.5 text-xs transition-colors cursor-pointer rounded-r-xl ${
                    isBrowserFullscreen
                      ? 'text-indigo-600 bg-indigo-50/70'
                      : isDark
                      ? 'hover:bg-white/[0.06] hover:text-white'
                      : 'hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {isBrowserFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5 opacity-70 shrink-0" />
                  )}
                </button>
              )}
            </div>

            {/* 2. 手机 / 平板跨端研学常驻胶囊 */}
            <button
              type="button"
              onClick={() => {
                setMobileModalOpen(true)
                openModal('mobile-device')
              }}
              className="inline-flex items-center gap-1 xl:gap-1.5 h-8 px-2 xl:px-2.5 rounded-xl border border-emerald-200/90 bg-gradient-to-r from-emerald-50/90 to-teal-50/70 hover:from-emerald-100 hover:to-teal-100 text-emerald-950 text-xs font-bold shadow-xs transition-all cursor-pointer active:scale-95 shrink-0"
              title="📱 手机 / 平板随时随地跨端研学：局域网秒连、自习室外网隧道与桌面 PWA 沉浸指引"
            >
              <Smartphone className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="hidden xl:inline">手机互联</span>
            </button>

            {/* 3. 更多功能下拉菜单集合 (研学快捷动作、导入、图谱、编辑器、工作流与新手指引) */}
            <div
              ref={moreMenuRef}
              className="relative shrink-0"
              onMouseEnter={clearMoreCloseTimer}
              onMouseLeave={scheduleMoreClose}
            >
              <button
                type="button"
                data-tour="btn-more"
                onClick={() => {
                  clearMoreCloseTimer()
                  setUserMenuOpen(false)
                  setMoreOpen(prev => !prev)
                }}
                className={`inline-flex items-center gap-1 xl:gap-1.5 h-8 px-2 xl:px-2.5 rounded-xl border text-xs font-medium shadow-xs transition-all cursor-pointer active:scale-95 shrink-0 ${
                  moreOpen
                    ? 'border-indigo-300 bg-indigo-50/90 text-indigo-700 shadow-indigo-500/10'
                    : 'border-slate-200/80 bg-slate-50/80 hover:bg-white hover:border-slate-300 text-slate-600 hover:text-slate-900'
                }`}
                title="更多功能与研学工具集"
                aria-expanded={moreOpen}
              >
                <Boxes className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                <span className="hidden xl:inline font-medium">研学百宝箱</span>
                <ChevronDown className={`h-3 w-3 shrink-0 text-slate-400 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div
                  onMouseEnter={clearMoreCloseTimer}
                  onMouseLeave={scheduleMoreClose}
                  className="absolute right-0 top-full z-50 pt-1.5 w-72"
                >
                  <div className="rounded-2xl border border-slate-200/90 bg-white/98 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-fade-in-up text-slate-800 max-h-[82dvh] overflow-y-auto modal-scroll-contain">
                    {/* 功能集合小标题 */}
                    <div className="px-2.5 py-1 text-2xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                      <span>研学百宝箱</span>
                      <span className="text-2xs text-indigo-600 font-medium px-1.5 py-0.2 rounded-full bg-indigo-50 border border-indigo-100">
                        常用工具与拓展
                      </span>
                    </div>

                    {/* 分组 1: 研学高频功能 */}
                    <div className="space-y-0.5 mt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMoreOpen(false)
                          setQuickNoteOpen(true)
                          openModal('quick-note')
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <PenLine className="h-3.5 w-3.5 text-indigo-600" />
                        <span className="font-medium">极速随手记</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMoreOpen(false)
                          setImportModalOpen(true)
                          openModal('import-resource')
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Database className="h-3.5 w-3.5 text-indigo-600" />
                        <span className="font-medium">导入资料与题库 (PDF/真题)</span>
                      </button>

                      {enabledModules.vocabulary !== false && (
                      <Link
                        to="/english?tab=vocab"
                        onClick={() => setMoreOpen(false)}
                        className="w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Headphones className="h-3.5 w-3.5 text-sky-600" />
                          <span className="font-medium">考研背单词</span>
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-sky-50 text-sky-700 border border-sky-200/70 font-medium">
                          默写巡航
                        </span>
                      </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setMoreOpen(false)
                          setMobileModalOpen(true)
                          openModal('mobile-device')
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-teal-800 bg-teal-50/70 hover:bg-teal-100/70 transition-colors cursor-pointer font-bold"
                      >
                        <Smartphone className="h-3.5 w-3.5 text-teal-600" />
                        <span>手机 / 平板跨端研学控制台</span>
                      </button>
                    </div>

                    {/* 分组 2: 效率与整理工具 */}
                    <div className="px-2.5 pt-2 pb-1 text-2xs font-bold text-slate-400 uppercase tracking-wider border-t border-slate-100 mt-1">
                      效率与整理工具
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {enabledModules.pomodoro !== false && (
                      <Link
                        to="/pomodoro"
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Timer className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                        <span className="font-medium truncate">番茄专注</span>
                      </Link>
                      )}
                      {enabledModules.music !== false && (
                      <Link
                        to="/music"
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Music className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        <span className="font-medium truncate">白噪音</span>
                      </Link>
                      )}
                      {enabledModules.workflow !== false && (
                      <Link
                        to="/workflow"
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Workflow className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                        <span className="font-medium truncate">知识整理</span>
                      </Link>
                      )}
                    </div>

                    {/* 分组 3: 全站全景面板 */}
                    <div className="px-2.5 pt-2 pb-0.5 text-2xs font-bold text-slate-400 uppercase tracking-wider border-t border-slate-100 mt-1">
                      全站全景
                    </div>
                    <div className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMoreOpen(false)
                          setMobileNavOpen(true)
                        }}
                        className="w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/80 transition-colors cursor-pointer font-semibold"
                      >
                        <span className="flex items-center gap-2">
                          <LayoutGrid className="h-3.5 w-3.5 text-indigo-600" />
                          <span>打开全站导航与工具箱面板</span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. 用户头像与个人账号菜单 (设置、改密、管理与退出) */}
            {isImmersiveFullscreen && immersiveChromeRevealed && (
              <button
                type="button"
                onClick={() => setImmersiveChromeRevealed(false)}
                title="收起顶栏与侧栏，回到全屏沉浸视野"
                aria-label="收起顶部导航栏"
                className={`inline-flex items-center gap-1 h-8 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 shrink-0 ${
                  isDark
                    ? 'border-white/15 bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12]'
                    : 'border-slate-200/80 bg-slate-50/90 text-slate-700 hover:bg-white'
                }`}
              >
                <ChevronUp className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">收起</span>
              </button>
            )}

            {!isPhone && (user || isLocalMode) && <AgentCenter key={user?.id ?? "local"} />}
            {user && (
              <div
                ref={userMenuRef}
                className="relative shrink-0"
                onMouseEnter={clearUserCloseTimer}
                onMouseLeave={scheduleUserClose}
              >
                <button
                  type="button"
                  onClick={() => {
                    clearUserCloseTimer()
                    setMoreOpen(false)
                    setUserMenuOpen(prev => !prev)
                  }}
                  className="flex items-center gap-1.5 rounded-full p-0.5 border border-slate-200/90 hover:ring-2 hover:ring-indigo-100 transition-all cursor-pointer active:scale-95"
                  title={`${user.displayName || user.username} (${user.role === 'admin' ? '👑 超级管理员' : '🎓 考研研学者'}) · 点击展开设置与个人中心`}
                >
                  <DangoAvatar seed={user.username || user.displayName} size="md" className="shadow-xs" />
                </button>

                {userMenuOpen && (
                  <div
                    onMouseEnter={clearUserCloseTimer}
                    onMouseLeave={scheduleUserClose}
                    className="absolute right-0 top-full z-50 pt-1.5 w-60"
                  >
                    <div className="rounded-2xl border border-slate-200/90 bg-white/98 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.1)] backdrop-blur-xl animate-fade-in-up text-slate-800">
                      {renderUserMenuCard(() => setUserMenuOpen(false))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
      )}
      <Suspense fallback={null}>
        {changePasswordOpen && (
          <ChangePasswordModal isOpen={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} />
        )}
        {Boolean(userManagementOpen || activeModals['user-management']) && (
          <UserManagementModal isOpen={Boolean(userManagementOpen || activeModals['user-management'])} onClose={() => { setUserManagementOpen(false); closeModal('user-management') }} />
        )}
        {Boolean(guideOpen || activeModals['user-guide']) && (
          <UserGuideModal
            isOpen={Boolean(guideOpen || activeModals['user-guide'])}
            onClose={() => {
              setGuideOpen(false)
              closeModal('user-guide')
              setGuideOptions({})
            }}
            initialTab={guideOptions.tab}
            initialCategory={guideOptions.category}
            initialFeatureId={guideOptions.featureId}
            onStartInteractiveTour={() => {
              setGuideOpen(false)
              closeModal('user-guide')
              setInteractiveTourOpen(true)
            }}
          />
        )}
        {interactiveTourOpen && (
          <InteractiveTourGuide
            isOpen={interactiveTourOpen}
            onClose={() => setInteractiveTourOpen(false)}
            userKey={tourUserKey}
          />
        )}
      </Suspense>

      {/* Full-Featured Site Navigation & Toolbox Panel (移动端底部抽屉 / 桌面端居中全景面板) */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center md:p-6 bg-slate-950/45 backdrop-blur-xs modal-backdrop-contain"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="w-full md:max-w-2xl bg-white rounded-t-3xl md:rounded-3xl shadow-xl md:shadow-2xl border-t md:border border-slate-200/80 max-h-[86dvh] flex flex-col animate-sheet-up overflow-hidden"
          >
            {/* Drag Handle (仅移动端显示) */}
            <div className="flex justify-center pt-2.5 pb-1 shrink-0 md:hidden">
              <div className="w-10 h-1 rounded-full bg-slate-300" />
            </div>

            {/* Sheet Header */}
            <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-extrabold text-slate-900">全站导航与工具箱</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-2xs font-medium text-slate-600">
                  <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  {noteCount !== null ? `${noteCount} 篇笔记` : '连接中'}
                </span>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="h-8 w-8 inline-flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 active:scale-95"
                aria-label="关闭菜单"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Sheet Content */}
            <div className="p-4 overflow-y-auto modal-scroll-contain space-y-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {/* Mobile Account Summary & Logout Card */}
              {user && (
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <DangoAvatar seed={user.username || user.displayName} size="lg" className="shadow-xs" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 truncate">{user.displayName || user.username}</span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white text-indigo-700 border border-slate-200/80 shrink-0">
                          开源全权
                        </span>
                      </div>
                      <div className="text-2xs text-slate-400 font-mono truncate">
                        💻 纯净单机开源 · 无限研学权限
                      </div>
                    </div>
                  </div>
                  {!isLocalMode && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileNavOpen(false)
                          setChangePasswordOpen(true)
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200/90 text-2xs font-semibold text-slate-700 active:scale-95 transition-transform cursor-pointer"
                      >
                        改密
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileNavOpen(false)
                          logout()
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200/80 text-2xs font-bold text-rose-600 active:scale-95 transition-transform cursor-pointer"
                      >
                        <LogOut className="h-3 w-3" />
                        <span>退出登录</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Actions Bar */}
              <div className={`grid ${isAdmin ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
                <button
                  onClick={() => {
                    setMobileNavOpen(false)
                    setQuickNoteOpen(true)
                  }}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-indigo-50/90 border border-indigo-200/70 p-3 text-indigo-700 active:scale-95 transition-transform"
                >
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span className="text-xs font-bold">随手速记</span>
                </button>
                <button
                  onClick={() => {
                    setMobileNavOpen(false)
                    setImportModalOpen(true)
                  }}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-blue-50/80 border border-blue-200/70 p-3 text-blue-700 active:scale-95 transition-transform"
                >
                  <Database className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-bold">导入资料</span>
                </button>
                {isAdmin && (
                  <button
                    onClick={() => {
                      setMobileNavOpen(false)
                      setMobileModalOpen(true)
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/70 p-3 text-emerald-700 active:scale-95 transition-transform"
                  >
                    <Smartphone className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-bold">多端扫码</span>
                  </button>
                )}
              </div>

              {/* 帮助与导览 */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false)
                    setGuideOptions({ tab: 'doc' })
                    setGuideOpen(true)
                    openModal('user-guide')
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 text-xs font-bold text-slate-700 active:scale-95 transition-transform cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
                  <span>使用手册</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false)
                    setInteractiveTourOpen(true)
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 border border-indigo-200/80 px-3 py-2 text-xs font-bold text-indigo-700 active:scale-95 transition-transform cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 text-indigo-600" />
                  <span>细致导览</span>
                </button>
              </div>
              {supportsFullscreen && !isStandalonePwa && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false)
                    toggleBrowserFullscreen()
                  }}
                  className={`w-full flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold active:scale-[0.98] transition-transform cursor-pointer ${
                    isBrowserFullscreen
                      ? 'bg-amber-50/90 border-amber-200 text-amber-800'
                      : 'bg-emerald-50/80 border-emerald-200/80 text-emerald-700'
                  }`}
                >
                  {isBrowserFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5 text-amber-600" />
                      <span>退出全屏模式</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>开启全屏沉浸（隐藏地址栏）</span>
                    </>
                  )}
                </button>
              )}

              {/* Core Modules */}
              <div>
                <div className="text-2xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">核心研学</div>
                <div className="grid grid-cols-2 gap-2">
                  {visiblePrimaryNavItems.map(item => {
                    const ItemIcon = item.icon
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onPointerEnter={() => prefetchRoute(item.to)}
                        onTouchStart={() => prefetchRoute(item.to)}
                        onClick={() => setMobileNavOpen(false)}
                        className={({ isActive }) => `flex items-center gap-2.5 rounded-xl border p-2.5 transition-all active:scale-[0.98] ${
                          isActive
                            ? 'border-indigo-500/40 bg-indigo-50/80 text-indigo-900 shadow-xs'
                            : 'border-slate-200/80 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className={`w-7.5 h-7.5 rounded-lg ${item.iconBg || 'bg-slate-100'} flex items-center justify-center shrink-0`}>
                          <ItemIcon className={`w-3.5 h-3.5 ${item.iconColor || 'text-slate-600'}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{item.label}</div>
                          {item.desc && <div className="text-2xs text-slate-400 truncate mt-0.5">{item.desc}</div>}
                        </div>
                      </NavLink>
                    )
                  })}
                </div>
              </div>

              {/* Utility Modules */}
              <div>
                <div className="text-2xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">效率工具</div>
                <div className="grid grid-cols-2 gap-2">
                  {visibleMoreNavItems.map(item => {
                    const ItemIcon = item.icon
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onPointerEnter={() => prefetchRoute(item.to)}
                        onTouchStart={() => prefetchRoute(item.to)}
                        onClick={() => setMobileNavOpen(false)}
                        className={({ isActive }) => `flex items-center gap-2.5 rounded-xl border p-2.5 transition-all active:scale-[0.98] ${
                          isActive
                            ? 'border-indigo-500/40 bg-indigo-50/80 text-indigo-900 shadow-xs'
                            : 'border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`w-7.5 h-7.5 rounded-lg ${item.iconBg || 'bg-slate-100'} flex items-center justify-center shrink-0`}>
                          <ItemIcon className={`w-3.5 h-3.5 ${item.iconColor || 'text-slate-600'}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{item.label}</div>
                          {item.desc && <div className="text-2xs text-slate-400 truncate mt-0.5">{item.desc}</div>}
                        </div>
                      </NavLink>
                    )
                  })}
                </div>
              </div>

              {/* Vault Info Footer */}
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200/70 px-3.5 py-2.5 text-2xs text-slate-500">
                <span className="flex items-center gap-1.5 truncate">
                  <BookOpen className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                  <span className="truncate">当前库：{vaultName}</span>
                </span>
                <span className="text-emerald-600 font-semibold shrink-0">实时同步中</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area（全高专业工作台延展至 1680px，常规阅读页面收拢至 1440px 保持扫视舒适） */}
      <main className={`mx-auto ${isFullHeightPage ? 'max-w-[1680px]' : 'max-w-[1440px]'} w-full min-w-0 max-w-full overflow-x-clip ${
        isKeyboardAdapted
          ? 'flex-1 min-h-0 overflow-hidden flex flex-col pb-0'
          : isFullHeightPage
            ? `${
                hideGlobalHeader
                  ? 'h-[100dvh]'
                  : 'h-[calc(100dvh-2.75rem-env(safe-area-inset-top,0px))] md:h-[calc(100dvh-3.5rem-env(safe-area-inset-top,0px))]'
              } overflow-hidden flex flex-col ${
                hideMobileBottomNav ? 'pb-0' : 'pb-[calc(3.75rem+env(safe-area-inset-bottom,0px))] md:pb-0'
              }`
            : `${hideGlobalHeader ? 'min-h-dvh' : 'min-h-[calc(100dvh-2.75rem)]'} ${
                hideMobileBottomNav ? 'pb-4 md:pb-10' : 'pb-[calc(5.2rem+env(safe-area-inset-bottom,0px))] md:pb-14'
              }`
      }`}>
        {syncNotice && (
          <div className={`fixed right-3 sm:right-5 ${hideGlobalHeader ? 'top-11' : 'top-[3.5rem] sm:top-[4rem]'} z-30 flex items-center gap-2 rounded-full border border-emerald-200 bg-white/95 px-3 py-1 sm:px-3.5 sm:py-1.5 text-2xs sm:text-xs font-medium text-emerald-700 shadow-xl backdrop-blur-xl animate-fade-in-up`}>
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate max-w-[200px] sm:max-w-[240px]">{syncNotice}</span>
          </div>
        )}
        <div className={`min-w-0 w-full max-w-full overflow-x-clip route-fade-enter ${
          isFullHeightPage
            ? 'flex-1 h-full min-h-0 p-0 sm:px-3 md:px-4 sm:py-2 overflow-hidden flex flex-col'
            : 'px-2.5 py-2.5 sm:px-5 sm:py-5 lg:px-8 lg:py-7'
        }`}>
          {children}
        </div>
      </main>

      {/* ── 📱 移动端跨页返回刷题浮条 ── */}
      {!hideMobileBottomNav &&
        activeQuizSession &&
        location.pathname !== activeQuizSession.workspaceRoute && (
          <div className="md:hidden fixed bottom-[var(--cf-mobile-bottom-offset,calc(3.6rem+env(safe-area-inset-bottom)))] left-3 right-3 z-40">
            <button
              type="button"
              onClick={() => navigate(`${activeQuizSession.workspaceRoute}?resume=1`)}
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-emerald-600/95 text-white shadow-lg shadow-emerald-950/20 border border-emerald-400/50 backdrop-blur-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse shrink-0" />
                <span className="text-xs font-bold truncate">
                  继续刷题 · {activeQuizSession.title}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold shrink-0 bg-white/20 px-2 py-0.5 rounded-full">
                <span>
                  {activeQuizSession.currentIndex + 1}/{activeQuizSession.totalQuestions}
                </span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        )}

      {/* ── 📱 移动端专属吸底 TabBar 导航 (精致微缩，软键盘弹起或全屏沉浸时自动隐去) ── */}
      {!hideMobileBottomNav && (
        <nav
          aria-label="移动端底部导航"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200/90 px-1 pt-0.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(15,23,42,0.05)] backdrop-blur-2xl pb-[max(0.35rem,env(safe-area-inset-bottom))]"
        >
        {mobileBottomTabs.map(tab => {
          if ((tab as any).isAction) {
            return (
              <button
                key={tab.label}
                type="button"
                data-tour="nav-mobile-all"
                onClick={() => setMobileNavOpen(true)}
                className="flex flex-col items-center justify-center flex-1 py-0.5 select-none group cursor-pointer"
                title="打开全站所有功能矩阵"
              >
                <div className="relative flex items-center justify-center w-9.5 h-6 rounded-lg bg-slate-100 text-slate-700 group-active:scale-95 transition-transform">
                  <tab.icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-2xs tracking-tight mt-0.5 text-slate-700 font-bold">
                  {tab.label}
                </span>
              </button>
            )
          }

          if ((tab as any).isSubject) {
            const active = isSubjectActive || mobileSubjectOpen
            return (
              <button
                key={tab.label}
                type="button"
                data-tour="nav-mobile-vocab"
                onClick={() => setMobileSubjectOpen(prev => !prev)}
                className="flex flex-col items-center justify-center flex-1 py-0.5 select-none group cursor-pointer"
                title="考研学科专攻：408、数学、政治、英语"
                aria-expanded={mobileSubjectOpen}
              >
                <div
                  className={`relative flex items-center justify-center w-9.5 h-6 rounded-lg transition-all duration-150 ${
                    active
                      ? isEyecare
                        ? 'bg-emerald-700 text-white shadow-xs scale-105'
                        : isMinimal
                        ? 'bg-zinc-900 text-white shadow-xs scale-105'
                        : isDark
                        ? 'bg-[#f27f24] text-[#07080a] shadow-xs scale-105'
                        : isVibrant
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs scale-105'
                        : 'bg-slate-900 text-white shadow-xs scale-105'
                      : 'text-slate-500 group-active:scale-95 hover:text-slate-700'
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5" />
                </div>
                <span
                  className={`relative inline-flex items-center justify-center text-2xs tracking-tight mt-0.5 transition-colors ${
                    active ? (isEyecare ? 'text-emerald-900 font-extrabold' : isDark ? 'text-[#f9ae65] font-extrabold' : 'text-slate-900 font-extrabold') : 'text-slate-500 font-medium'
                  }`}
                >
                  <span>{tab.label}</span>
                  <ChevronUp className={`absolute -right-2.5 top-1/2 -translate-y-1/2 w-2 h-2 transition-transform duration-200 ${mobileSubjectOpen ? 'rotate-180' : ''}`} />
                </span>
              </button>
            )
          }

          if ((tab as any).isCenter) {
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                onPointerEnter={() => prefetchRoute(tab.to)}
                onTouchStart={() => prefetchRoute(tab.to)}
                className="flex flex-col items-center justify-center flex-1 py-0.5 select-none group cursor-pointer relative -top-1.5"
                title="进入考研 AI 伴学导师"
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`relative flex items-center justify-center w-10.5 h-8.5 rounded-xl transition-all duration-200 shadow-sm ${
                        isActive
                          ? isEyecare
                            ? 'bg-gradient-to-tr from-emerald-600 via-teal-700 to-emerald-600 text-white ring-2 ring-emerald-400 scale-105'
                            : isMinimal
                            ? 'bg-zinc-900 text-white ring-2 ring-zinc-400 scale-105'
                            : isDark
                            ? 'bg-gradient-to-tr from-[#f27f24] via-[#f97316] to-[#f9ae65] text-[#07080a] ring-2 ring-[#f9ae65]/60 scale-105'
                            : 'bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white ring-2 ring-indigo-400 scale-105'
                          : isEyecare
                          ? 'bg-gradient-to-tr from-[#1b4332] to-[#2d6a4f] text-emerald-200 border border-emerald-500/40 group-active:scale-95'
                          : isMinimal
                          ? 'bg-zinc-900 text-zinc-200 border border-zinc-700 group-active:scale-95'
                          : isDark
                          ? 'bg-gradient-to-tr from-[#07080a] to-[#141519] text-[#f9ae65] border border-[#f27f24]/35 group-active:scale-95'
                          : 'bg-gradient-to-tr from-slate-900 to-indigo-950 text-amber-300 border border-indigo-400/40 group-active:scale-95'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isEyecare ? 'bg-emerald-400' : isMinimal ? 'bg-zinc-300' : isDark ? 'bg-[#f27f24]' : 'bg-amber-400'
                        }`} />
                        <span className={`relative inline-flex rounded-full h-2 w-2 ${
                          isEyecare ? 'bg-emerald-400' : isMinimal ? 'bg-zinc-300' : isDark ? 'bg-[#f27f24]' : 'bg-amber-400'
                        }`} />
                      </span>
                    </div>
                    <span
                      className={`text-2xs tracking-tight mt-0.5 transition-colors font-black ${
                        isActive
                          ? isEyecare
                            ? 'text-emerald-700'
                            : isMinimal
                            ? 'text-zinc-900'
                            : isDark
                            ? 'text-[#f9ae65]'
                            : 'text-indigo-600'
                          : isEyecare
                          ? 'text-[#243329]'
                          : isMinimal
                          ? 'text-zinc-800'
                          : isDark
                          ? 'text-zinc-300'
                          : 'text-slate-800'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </>
                )}
              </NavLink>
            )
          }

          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              data-tour={
                tab.to === '/dashboard'
                  ? 'nav-mobile-home'
                  : tab.to === '/quiz'
                    ? 'nav-mobile-quiz'
                    : tab.to === '/study'
                      ? 'nav-mobile-study'
                      : undefined
              }
              onPointerEnter={() => prefetchRoute(tab.to)}
              onTouchStart={() => prefetchRoute(tab.to)}
              className="flex flex-col items-center justify-center flex-1 py-0.5 select-none group cursor-pointer"
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`relative flex items-center justify-center w-9.5 h-6 rounded-lg transition-all duration-150 ${
                      isActive
                        ? isEyecare
                          ? 'bg-emerald-700 text-white shadow-xs scale-105'
                          : isMinimal
                          ? 'bg-zinc-900 text-white shadow-xs scale-105'
                          : isDark
                          ? 'ember-btn-primary shadow-xs scale-105'
                          : 'bg-slate-900 text-white shadow-xs scale-105'
                        : 'text-slate-500 group-active:scale-95'
                    }`}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                  </div>
                  <span
                    className={`text-2xs tracking-tight mt-0.5 transition-colors ${
                      isActive
                        ? isEyecare
                          ? 'text-emerald-900 font-extrabold'
                          : isDark
                          ? 'text-[#f9ae65] font-extrabold'
                          : 'text-slate-900 font-extrabold'
                        : 'text-slate-500 font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          )
        })}
        </nav>
      )}

      {/* ── 📱 移动端专属学科专攻上浮抽屉 (4大专项选择，与网页端学科专攻同步) ── */}
      {mobileSubjectOpen && typeof document !== 'undefined' && createPortal(
        <>
          <div
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setMobileSubjectOpen(false)}
          />
          <div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-white/95 border-t border-slate-200/90 p-4 pb-[max(1.2rem,env(safe-area-inset-bottom))] shadow-xl backdrop-blur-2xl animate-slide-up space-y-3"
            role="dialog"
            aria-modal="true"
            aria-label="选择考研学科专攻"
          >
            {/* 顶栏拖拽条与标题 */}
            <div className="flex flex-col items-center gap-1.5 pb-1">
              <div className="w-10 h-1 rounded-full bg-slate-300" />
              <div className="w-full flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">🎓</span>
                  <span className="text-sm font-extrabold text-slate-900">考研学科专攻</span>
                  <span className="text-2xs px-1.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 font-bold font-mono">
                    5 大专项
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSubjectOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 active:scale-95 cursor-pointer"
                  aria-label="关闭学科专攻选择"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 5 大学科卡片列表 */}
            <div className="grid grid-cols-1 gap-2">
              {visibleSubjectSpecialties.map(sub => {
                const isSubActive =
                  (sub.to === '/politics' && location.pathname === '/politics') ||
                  (sub.to === '/english' && location.pathname === '/english') ||
                  (sub.to === '/vocabulary' && location.pathname === '/vocabulary') ||
                  (sub.to === '/cs408' && (location.pathname === '/cs408' || (location.pathname === '/quiz' && location.search.includes('domain=cs_408')))) ||
                  (sub.to === '/math' && (location.pathname === '/math' || (location.pathname === '/quiz' && location.search.includes('domain=math')))) ||
                  (location.pathname === '/quiz' && sub.to.includes('?') && location.search.includes(sub.to.split('?')[1]))
                const SubIcon = sub.icon

                return (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    onClick={() => setMobileSubjectOpen(false)}
                    className={`flex items-center gap-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border transition-all active:scale-[0.98] cursor-pointer ${
                      isSubActive
                        ? isDark
                          ? 'bg-[#101114] border-[#f27f24]/45 text-[#f9ae65] shadow-sm'
                          : isEyecare
                          ? 'bg-emerald-100/70 border-emerald-300 text-emerald-950 shadow-sm shadow-emerald-500/10'
                          : isVibrant
                          ? 'bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-indigo-300 shadow-sm shadow-indigo-500/10'
                          : 'bg-indigo-50/80 border-indigo-200/90 text-indigo-950 font-bold'
                        : isDark
                          ? 'bg-[#101114] hover:bg-[#16181d] border-white/[0.08] text-zinc-200'
                          : isEyecare
                          ? 'bg-[#fafbf8] hover:bg-[#ebf1e8] border-[#e2e9df] text-[#243329]'
                          : 'bg-white hover:bg-slate-50 border-slate-200/80'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl ${sub.iconBg} flex items-center justify-center shrink-0 shadow-2xs`}>
                      <SubIcon className={`w-4 h-4 ${sub.iconColor}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className={`text-xs font-bold ${isSubActive ? 'text-indigo-900 font-extrabold' : 'text-slate-900'}`}>
                          {sub.label}
                        </span>
                        {sub.badge && (
                          <span className={`text-2xs px-1.5 py-0.2 rounded-md font-medium font-mono ${
                            isSubActive
                              ? 'bg-indigo-100 text-indigo-700 font-bold'
                              : 'bg-slate-100 text-slate-600 border border-slate-200/60'
                          }`}>
                            {sub.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-2xs text-slate-500 truncate mt-0.5">
                        {sub.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </Link>
                )
              })}
            </div>

            {/* 快捷取消按钮 */}
            <button
              type="button"
              onClick={() => setMobileSubjectOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold text-center active:scale-98 transition-all cursor-pointer"
            >
              取消
            </button>
          </div>
        </>,
        document.body
      )}

      {/* 第三层：伴学灵动岛（桌面端置顶；手机端及置底模式下悬浮，全屏沉浸下自动隐藏避免遮挡） */}
      {petEnabled && enabledModules.pet !== false && !hideFloatingCompanion && (isPhone || pillPlacement === 'floating') && (
        <CompanionDynamicPill
          placement="floating"
          vaultSummary={`${vaultName} · ${connected ? `${noteCount ?? 0} 篇在线` : '离线模式'}`}
          networkState={networkState}
          onProbeNetwork={probeNetworkHealth}
          onOpenAiAssistant={() => {
            setAssistantOpen(true)
            openModal('ai-assistant')
          }}
        />
      )}

      {/* Floating Desktop Companion Pet（全屏沉浸态下自动隐藏，避免小屏遮挡） */}
      {desktopPetFreeFloat && !hideFloatingCompanion && location.pathname !== '/chat' && petEnabled && enabledModules.pet !== false && <DesktopPet />}

      {/* 全局功能关闭提醒小弹窗（告知可去系统设置重新开启，支持一键撤销或直达设置） */}
      {featureClosedToast &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-5 left-1/2 -translate-x-1/2 z-[120] w-[min(92vw,420px)] animate-fade-in-up"
          >
            <div
              className={`rounded-2xl border backdrop-blur-xl px-4 py-3 shadow-[0_18px_42px_-12px_rgba(15,23,42,0.3)] flex items-start gap-3 ${
                isDark
                  ? 'bg-[#12151c]/95 border-white/[0.14] text-zinc-100'
                  : isEyecare
                  ? 'bg-[#f4f7f1]/96 border-emerald-300/80 text-[#1d2e22]'
                  : 'bg-white/95 border-slate-200/90 text-slate-800'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  isDark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                }`}
              >
                <Settings className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug">{featureClosedToast.title}</div>
                    <p
                      className={`text-[11px] leading-relaxed mt-0.5 ${
                        isDark ? 'text-zinc-400' : 'text-slate-500'
                      }`}
                    >
                      {featureClosedToast.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeatureClosedToast(null)}
                    aria-label="关闭提醒"
                    className={`p-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                      isDark ? 'text-zinc-400 hover:bg-white/10 hover:text-white' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = featureClosedToast.settingsPath || '/settings'
                      setFeatureClosedToast(null)
                      navigate(target)
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-indigo-500/25 hover:bg-indigo-500/35 text-indigo-200 border border-indigo-400/30'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    前往系统设置
                  </button>

                  {featureClosedToast.undoEvent === 'reopen-pet' && (
                    <button
                      type="button"
                      onClick={() => {
                        setPetEnabled(true)
                        setFeatureClosedToast(null)
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        isDark
                          ? 'border-white/15 text-zinc-200 hover:bg-white/10'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      撤销关闭
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      <Suspense fallback={null}>
        {(searchOpen || activeModals['search']) && <SearchModal isOpen={true} onClose={() => { setSearchOpen(false); closeModal('search') }} />}
        {(assistantOpen || activeModals['ai-assistant']) && (
          <AIAssistantModal
            isOpen={true}
            onClose={() => {
              setAssistantOpen(false)
              closeModal('ai-assistant')
            }}
            pagePath={location.pathname}
            initialContextPrompt={assistantLaunchState.contextPrompt}
            initialDefaultInput={assistantLaunchState.defaultInput}
            initialTriggerKey={assistantLaunchState.triggerKey}
          />
        )}
        {(importModalOpen || activeModals['import-resource']) && <ImportResourceModal isOpen={true} onClose={() => { setImportModalOpen(false); closeModal('import-resource') }} />}
        {(mobileModalOpen || activeModals['mobile-device']) && <MobileDeviceModal isOpen={true} onClose={() => { setMobileModalOpen(false); closeModal('mobile-device') }} />}
        {(quickNoteOpen || activeModals['quick-note']) && <QuickNoteDrawer isOpen={true} onClose={() => { setQuickNoteOpen(false); closeModal('quick-note') }} />}
      </Suspense>
      </div>
    </div>
  )
}

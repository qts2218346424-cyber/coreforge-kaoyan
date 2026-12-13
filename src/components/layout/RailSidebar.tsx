import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookText,
  Bot,
  Calculator,
  CalendarCheck2,
  CircleHelp,
  Cpu,
  FlaskConical,
  GraduationCap,
  Home,
  Landmark,
  Languages,
  Layers,
  Network,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import { isDomainEnabled, type DomainKey } from '../../utils/examProfile'
import { isRouteModuleEnabled, useWorkspaceCustomization } from '../../utils/workspaceCustomization'
import { prefetchRoute } from '../../app/routes'
import { shouldRailDefaultCollapse } from './responsiveShell'
import {
  getLatestActiveQuizSession,
  QUIZ_SESSION_CHANGED_EVENT,
  type ActiveQuizSessionSummary,
} from '../../features/quiz/utils/quizSessionPersistence'

const RAIL_STORAGE_KEY = 'coreforge_rail_collapsed'

interface RailNavItem {
  id: string
  label: string
  to?: string
  action?: 'search' | 'tour' | 'guide'
  icon: any
  domain?: DomainKey
  badge?: string
  dataTour?: string
  adminOrLocalOnly?: boolean
}

interface RailNavGroup {
  id: string
  title: string
  items: RailNavItem[]
}

const RAIL_GROUPS: RailNavGroup[] = [
  {
    id: 'command',
    title: '主控舱',
    items: [
      { id: 'overview', label: '备考总览', to: '/dashboard', icon: Home, dataTour: 'nav-dashboard' },
      { id: 'plan', label: '学习计划', to: '/plan', icon: CalendarCheck2 },
      { id: 'search', label: '快捷搜索', action: 'search', icon: Search, badge: '⌘K', dataTour: 'btn-search' },
    ],
  },
  {
    id: 'build',
    title: '输入与建构',
    items: [
      { id: 'editor', label: 'Obsidian 笔记', to: '/editor', icon: NotebookPen, dataTour: 'nav-editor' },
      { id: 'handouts', label: '核心讲义', to: '/study?tab=handouts', icon: BookText, dataTour: 'nav-handouts' },
      { id: 'graph', label: '3D 知识拓扑', to: '/study?tab=graph', icon: Network },
      { id: 'coursewares', label: '交互式课件库', to: '/study?tab=coursewares', icon: FlaskConical, dataTour: 'nav-study' },
    ],
  },
  {
    id: 'subjects',
    title: '四科特训场',
    items: [
      { id: 'sub-408', label: '408 统考', to: '/cs408', icon: Cpu, domain: 'cs_408' },
      { id: 'sub-math', label: '考研数学', to: '/math', icon: Calculator, domain: 'math' },
      { id: 'sub-english', label: '考研英语', to: '/english', icon: Languages, domain: 'english' },
      { id: 'sub-politics', label: '政治史纲', to: '/politics', icon: Landmark, domain: 'politics' },
    ],
  },
  {
    id: 'review',
    title: '巩固与复盘',
    items: [
      { id: 'flashcards', label: 'SM-2 闪卡', to: '/study?tab=flashcards', icon: Layers },
      { id: 'errors', label: '错题归因重测', to: '/quiz?tab=errors', icon: RotateCcw, dataTour: 'nav-quiz' },
      { id: 'chat', label: 'AI 导师答疑', to: '/chat', icon: Bot, dataTour: 'nav-chat' },
      { id: 'retest', label: '复试冲刺', to: '/retest', icon: GraduationCap },
    ],
  },
]

interface RailSidebarProps {
  hiddenInImmersive?: boolean
  onOpenSearch: () => void
  onOpenGuide: () => void
  onStartCalibration: () => void
}

export default function RailSidebar({
  hiddenInImmersive = false,
  onOpenSearch,
  onOpenGuide,
  onStartCalibration,
}: RailSidebarProps) {
  const { user, examProfile, isAdmin, isLocalMode } = useAuth()
  const { enabledModules } = useWorkspaceCustomization()
  const activeProfile = examProfile || user?.examProfile
  const { isDark, isEyecare, isMinimal } = useThemeStyle()
  const location = useLocation()
  const navigate = useNavigate()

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

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      const width = typeof window !== 'undefined' ? window.innerWidth : 1280
      return shouldRailDefaultCollapse(width, localStorage.getItem(RAIL_STORAGE_KEY))
    } catch {
      return typeof window !== 'undefined' ? window.innerWidth < 1280 : false
    }
  })

  useEffect(() => {
    const syncCompactCollapse = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true)
      }
    }
    window.addEventListener('resize', syncCompactCollapse)
    return () => window.removeEventListener('resize', syncCompactCollapse)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(RAIL_STORAGE_KEY, collapsed ? '1' : '0')
    } catch {
      // ignore
    }
  }, [collapsed])

  const isPathMatch = (to: string): boolean => {
    const [targetPath, targetQuery] = to.split('?')
    if (targetPath === '/cs408') {
      const params = new URLSearchParams(location.search)
      return location.pathname === '/cs408' || (location.pathname === '/quiz' && params.get('domain') === 'cs_408')
    }
    if (targetPath === '/math') {
      const params = new URLSearchParams(location.search)
      return location.pathname === '/math' || (location.pathname === '/quiz' && params.get('domain') === 'math')
    }
    if (location.pathname !== targetPath) return false
    if (!targetQuery) {
      if (targetPath === '/quiz') {
        const params = new URLSearchParams(location.search)
        return !params.get('domain') && params.get('tab') !== 'errors'
      }
      if (targetPath === '/study') {
        const params = new URLSearchParams(location.search)
        return !params.get('tab') || params.get('tab') === 'handouts'
      }
      return true
    }
    const targetParams = new URLSearchParams(targetQuery)
    const currentParams = new URLSearchParams(location.search)
    for (const [k, v] of targetParams.entries()) {
      if (k === 'tab' && targetPath === '/study' && v === 'handouts') {
        const curTab = currentParams.get('tab')
        if (!curTab || curTab === 'handouts') continue
        return false
      }
      if (currentParams.get(k) !== v) return false
    }
    return true
  }

  const sidebarSurface = isDark
    ? 'bg-[#0b0c0f]/95 border-white/[0.08] text-zinc-200'
    : isEyecare
    ? 'bg-[#f4f7f1]/95 border-[#dbe4d6] text-[#243329]'
    : isMinimal
    ? 'bg-zinc-50/95 border-zinc-200 text-zinc-800'
    : 'bg-white/90 border-slate-200/80 text-slate-800'

  const activeItemClass = isDark
    ? 'bg-[#f27f24] text-[#07080a] font-bold shadow-xs'
    : isEyecare
    ? 'bg-emerald-700 text-white font-semibold shadow-xs'
    : 'bg-slate-900 text-white font-semibold shadow-xs'

  const idleItemClass = isDark
    ? 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
    : isEyecare
    ? 'text-[#314537] hover:bg-[#e5ede0]'
    : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900'

  if (hiddenInImmersive) {
    return null
  }

  return (
    <aside
      aria-label="主控舱侧边导航"
      className={`hidden md:flex flex-col shrink-0 sticky top-0 h-dvh border-r z-30 transition-[width] duration-200 ease-out motion-reduce:transition-none ${sidebarSurface} ${
        collapsed ? 'w-[64px]' : 'w-[220px]'
      }`}
    >
      {/* 顶部品牌 + 折叠切换 */}
      <div className={`h-14 flex items-center border-b px-3 shrink-0 ${
        isDark ? 'border-white/[0.07]' : 'border-slate-200/70'
      } ${collapsed ? 'justify-center' : 'justify-between gap-2'}`}>
        {!collapsed && (
          <Link to="/dashboard" className="flex items-center gap-2 min-w-0 group">
            <div className="h-7 w-7 rounded-lg overflow-hidden ring-1 ring-rose-200/70 shadow-2xs shrink-0">
              <img src="/icon-192.png?v=dango" alt="研核图标" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight truncate">研核 CoreForge</div>
              <div className={`text-[10px] font-mono truncate ${isDark ? 'text-zinc-400' : 'text-slate-400'}`}>
                COMMAND HUB
              </div>
            </div>
          </Link>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(v => !v)}
          title={collapsed ? '展开侧边栏' : '折叠为窄轨模式'}
          aria-label={collapsed ? '展开侧边栏' : '折叠为窄轨模式'}
          className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark ? 'hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-100' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
          }`}
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* 4 大分组导航流 */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-4 modal-scroll-contain">
        {/* 正在刷题跨页快速返回入口 */}
        {activeQuizSession && location.pathname !== activeQuizSession.workspaceRoute && (
          collapsed ? (
            <button
              type="button"
              onClick={() => navigate(`${activeQuizSession.workspaceRoute}?resume=1`)}
              title={`返回正在进行的刷题：${activeQuizSession.title}（第 ${activeQuizSession.currentIndex + 1}/${activeQuizSession.totalQuestions} 题）`}
              className={`w-full h-9 rounded-xl flex items-center justify-center relative transition-all duration-150 cursor-pointer ${
                isDark
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(`${activeQuizSession.workspaceRoute}?resume=1`)}
              className={`w-full text-left rounded-xl p-2.5 border transition-all duration-150 active:scale-[0.98] cursor-pointer group ${
                isDark
                  ? 'bg-emerald-500/12 border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-100'
                  : 'bg-emerald-50/90 border-emerald-200/90 hover:bg-emerald-100/80 text-emerald-950 shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>继续刷题</span>
                </span>
                <span className="text-[10px] font-mono font-semibold opacity-75">
                  {activeQuizSession.currentIndex + 1}/{activeQuizSession.totalQuestions}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between gap-1">
                <span className="text-[11px] opacity-85 truncate">{activeQuizSession.title}</span>
                <ArrowRight className="w-3 h-3 shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          )
        )}

        {RAIL_GROUPS.map(group => {
          const visibleItems = group.items.filter(item => {
            if (item.domain && !isDomainEnabled(activeProfile, item.domain)) return false
            if (item.to && !isRouteModuleEnabled(item.to, enabledModules)) return false
            if (item.adminOrLocalOnly && !(isAdmin || isLocalMode)) return false
            return true
          })
          if (visibleItems.length === 0) return null

          return (
            <div key={group.id} className="space-y-1">
              {!collapsed && (
                <div className={`px-2.5 pb-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-zinc-500' : 'text-slate-400'
                }`}>
                  {group.title}
                </div>
              )}

              <div className="space-y-0.5">
                {visibleItems.map(item => {
                  const Icon = item.icon
                  const active = item.to ? isPathMatch(item.to) : false

                  if (item.action === 'search') {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-tour={item.dataTour}
                        onClick={onOpenSearch}
                        title={collapsed ? `${item.label} (${item.badge})` : '全局快速检索'}
                        className={`w-full group flex items-center rounded-xl transition-all duration-150 cursor-pointer ${
                          collapsed ? 'justify-center h-9 px-0' : 'justify-between px-2.5 py-2'
                        } ${idleItemClass}`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
                          {!collapsed && <span className="text-xs font-medium truncate">{item.label}</span>}
                        </span>
                        {!collapsed && item.badge && (
                          <kbd className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                            isDark ? 'bg-white/[0.05] border-white/10 text-zinc-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                          }`}>
                            {item.badge}
                          </kbd>
                        )}
                      </button>
                    )
                  }

                  return (
                    <Link
                      key={item.id}
                      to={item.to!}
                      data-tour={item.dataTour}
                      onPointerEnter={() => prefetchRoute(item.to!.split('?')[0])}
                      title={collapsed ? item.label : undefined}
                      className={`group flex items-center rounded-xl transition-all duration-150 ${
                        collapsed ? 'justify-center h-9 px-0' : 'justify-between px-2.5 py-2'
                      } ${active ? activeItemClass : idleItemClass}`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-opacity ${
                            active ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
                          }`}
                        />
                        {!collapsed && <span className="text-xs truncate">{item.label}</span>}
                      </span>
                      {!collapsed && item.id === 'chat' && (
                        <Sparkles
                          className={`w-3 h-3 shrink-0 transition-opacity ${
                            active ? 'opacity-90' : 'opacity-55 group-hover:opacity-85'
                          }`}
                        />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </nav>

      {/* 底部：定标重温 / 手册 / 系统设置 */}
      <div className={`border-t p-2 space-y-1 shrink-0 ${isDark ? 'border-white/[0.07]' : 'border-slate-200/70'}`}>
        <button
          type="button"
          onClick={onStartCalibration}
          title={collapsed ? '30 秒靶向定标舱' : '重新运行 30 秒靶向定标'}
          className={`group w-full flex items-center rounded-xl text-xs transition-colors cursor-pointer ${
            collapsed ? 'justify-center h-9 px-0' : 'gap-2.5 px-2.5 py-2'
          } ${idleItemClass}`}
        >
          <Target className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
          {!collapsed && <span className="truncate font-medium">30 秒靶向定标</span>}
        </button>

        <button
          type="button"
          data-tour="btn-guide"
          onClick={onOpenGuide}
          title={collapsed ? '使用手册' : undefined}
          className={`group w-full flex items-center rounded-xl text-xs transition-colors cursor-pointer ${
            collapsed ? 'justify-center h-9 px-0' : 'gap-2.5 px-2.5 py-2'
          } ${idleItemClass}`}
        >
          <CircleHelp className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
          {!collapsed && <span className="truncate font-medium">使用手册与指引</span>}
        </button>

        {(isAdmin || isLocalMode) && isRouteModuleEnabled('/workflow', enabledModules) && (
          <Link
            to="/workflow"
            title={collapsed ? '知识整理工作流' : undefined}
            className={`group w-full flex items-center rounded-xl text-xs transition-colors ${
              collapsed ? 'justify-center h-9 px-0' : 'gap-2.5 px-2.5 py-2'
            } ${isPathMatch('/workflow') ? activeItemClass : idleItemClass}`}
          >
            <Workflow
              className={`w-4 h-4 shrink-0 transition-opacity ${
                isPathMatch('/workflow') ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
              }`}
            />
            {!collapsed && <span className="truncate font-medium">知识整理</span>}
          </Link>
        )}

        <Link
          to="/settings"
          title={collapsed ? '系统设置' : undefined}
          className={`group w-full flex items-center rounded-xl text-xs transition-colors ${
            collapsed ? 'justify-center h-9 px-0' : 'gap-2.5 px-2.5 py-2'
          } ${isPathMatch('/settings') ? activeItemClass : idleItemClass}`}
        >
          <Settings
            className={`w-4 h-4 shrink-0 transition-opacity ${
              isPathMatch('/settings') ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
            }`}
          />
          {!collapsed && <span className="truncate font-medium">系统与账号设置</span>}
        </Link>
      </div>
    </aside>
  )
}

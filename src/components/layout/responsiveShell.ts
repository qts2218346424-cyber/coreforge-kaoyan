/**
 * 手机 / 平板 / 全屏沉浸模式响应式壳层纯函数工具
 * 统一视口分档与全屏沉浸减负判定，保持 Tailwind md(768px) 与 lg(1024px) 断点语义严格一致
 */

export interface ViewportMode {
  /** 历史兼容字段：宽度 < 768 或 (< 1024 且移动 UA)，不应用于隐藏桌面专属浮层判断 */
  isMobile: boolean
  /** 严格对应 Tailwind < md (< 768px) 手机视口 */
  isPhone: boolean
  /** 对应 Tailwind md ~ lg (768px ~ 1023px) 或高分触控平板视口 */
  isTablet: boolean
  /** 非手机且非窄平板的桌面宽屏 (>= 1024px) */
  isDesktop: boolean
  /** 触控主导终端（含 iPadOS 桌面 UA 识别） */
  isTouchPrimary: boolean
  /** 紧凑视口 (< 1024px)，全屏下自动触发沉浸减负 */
  isCompactViewport: boolean
  width: number
}

export function resolveViewportMode(options: {
  width: number
  breakpoint?: number
  isMobileUserAgent?: boolean
  isTouchDevice?: boolean
}): ViewportMode {
  const breakpoint = options.breakpoint ?? 768
  const width = Number.isFinite(options.width) ? options.width : 1200
  const mobileUa = Boolean(options.isMobileUserAgent)
  const isTouchPrimary = Boolean(options.isTouchDevice) || mobileUa

  const isPhone = width < breakpoint
  const isMobile = isPhone || (width < 1024 && mobileUa)
  const isTablet = (width >= breakpoint && width < 1024) || (isTouchPrimary && width >= breakpoint)
  const isDesktop = width >= 1024
  const isCompactViewport = width < 1024

  return {
    isMobile,
    isPhone,
    isTablet,
    isDesktop,
    isTouchPrimary,
    isCompactViewport,
    width,
  }
}

export interface ImmersiveShellInput {
  isBrowserFullscreen: boolean
  isCompactViewport: boolean
  isPhone: boolean
  immersiveChromeRevealed: boolean
  isSoftKeyboardLikelyOpen: boolean
}

export interface ImmersiveShellState {
  /** 手机或平板处于浏览器全屏模式 */
  isImmersiveFullscreen: boolean
  /** 全屏下暂未主动唤醒顶栏时，隐藏全局 Header 以释放垂直视野 */
  hideGlobalHeader: boolean
  /** 软键盘弹起或全屏沉浸未唤醒导航时，隐藏手机底部 TabBar */
  hideMobileBottomNav: boolean
  /** 平板/手机在全屏未唤醒导航时，隐藏左侧 RailSidebar */
  hideRailSidebar: boolean
  /** 全屏未唤醒控制时，隐藏悬浮灵动岛与桌宠避免遮挡正文 */
  hideFloatingCompanion: boolean
  /** 全高页面内容区 CSS Bottom 偏移量（供页面吸底操作条紧贴底边或 TabBar 上方） */
  mobileBottomOffsetCss: string
}

export function resolveImmersiveShellState(input: ImmersiveShellInput): ImmersiveShellState {
  const isImmersiveFullscreen = input.isBrowserFullscreen && input.isCompactViewport
  const hideChrome = isImmersiveFullscreen && !input.immersiveChromeRevealed
  const hideMobileBottomNav = input.isSoftKeyboardLikelyOpen || hideChrome
  const showMobileBottomBar = input.isPhone && !hideMobileBottomNav

  return {
    isImmersiveFullscreen,
    hideGlobalHeader: hideChrome,
    hideMobileBottomNav,
    hideRailSidebar: hideChrome,
    hideFloatingCompanion: isImmersiveFullscreen,
    mobileBottomOffsetCss: showMobileBottomBar
      ? 'calc(3.85rem + env(safe-area-inset-bottom, 0px))'
      : 'max(0.65rem, env(safe-area-inset-bottom, 0px))',
  }
}

export function shouldRailDefaultCollapse(width: number, savedCollapsed: string | null): boolean {
  if (savedCollapsed === '1') return true
  if (savedCollapsed === '0') return width < 1024
  // 首次访问在平板及紧凑视口 (< 1280px) 默认折叠为 64px 窄轨，不遮挡 1/3 屏幕
  return width < 1280
}

import { useState, useEffect } from 'react'

/**
 * 考研研学全站统一移动端/平板/电脑端设备与视口自适应 Hook
 * - isMobile: 屏幕宽度 < 768px 或小屏移动设备
 * - isTablet: 屏幕宽度在 768px ~ 1024px 之间，或 iPad/Android 平板设备
 * - isTouchPrimary: 手机与平板等以触控为主的终端（含 iPadOS 桌面模式检测与 pointer: coarse）
 * - isDesktop: 非触控大屏桌面端或 >= 1024px 宽屏工作台布局
 */
export function useIsMobile(breakpoint = 768): {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  isTouchPrimary: boolean
  width: number
} {
  const getWindowWidth = (): number => {
    if (typeof window === 'undefined') return 1200
    return window.innerWidth
  }

  const checkIsMobileUserAgent = (): boolean => {
    if (typeof navigator === 'undefined') return false
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }

  const checkIsTouchDevice = (): boolean => {
    if (typeof window === 'undefined') return false
    const coarsePointer =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches
    const touchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0
    const isIpadDesktopUa =
      typeof navigator !== 'undefined' &&
      /Macintosh/i.test(navigator.userAgent) &&
      touchPoints > 1
    return coarsePointer || checkIsMobileUserAgent() || isIpadDesktopUa
  }

  const [width, setWidth] = useState<number>(getWindowWidth)
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < breakpoint || (window.innerWidth < 1024 && checkIsMobileUserAgent())
  })
  const [isTouchPrimary, setIsTouchPrimary] = useState<boolean>(checkIsTouchDevice)

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth
      setWidth(w)
      const mobileUa = checkIsMobileUserAgent()
      setIsMobile(w < breakpoint || (w < 1024 && mobileUa))
      setIsTouchPrimary(checkIsTouchDevice())
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
    }
  }, [breakpoint])

  const isTabletDevice =
    (width >= breakpoint && width < 1024) ||
    (isTouchPrimary && width >= breakpoint)

  return {
    isMobile,
    isTablet: isTabletDevice,
    isDesktop: width >= 1024,
    isTouchPrimary,
    width,
  }
}

export default useIsMobile

import { useState, useEffect, useMemo } from 'react'
import { resolveViewportMode } from '../components/layout/responsiveShell'

/**
 * 考研研学全站统一移动端/平板/电脑端设备与视口自适应 Hook
 * - isPhone: 严格对应 < 768px 手机视口（与 Tailwind md 断点完全一致）
 * - isMobile: 兼容字段，屏幕宽度 < 768px 或 (< 1024px 且移动端 UA)
 * - isTablet: 屏幕宽度在 768px ~ 1024px 之间，或 iPad/Android 平板设备
 * - isCompactViewport: 宽度 < 1024px 的手机与平板视口
 * - isTouchPrimary: 手机与平板等以触控为主的终端（含 iPadOS 桌面模式检测与 pointer: coarse）
 * - isDesktop: >= 1024px 宽屏工作台布局
 */
export function useIsMobile(breakpoint = 768): {
  isMobile: boolean
  isPhone: boolean
  isTablet: boolean
  isDesktop: boolean
  isCompactViewport: boolean
  isTouchPrimary: boolean
  width: number
  viewportWidth: number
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
  const [mobileUa, setMobileUa] = useState<boolean>(checkIsMobileUserAgent)
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(checkIsTouchDevice)

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth)
      setMobileUa(checkIsMobileUserAgent())
      setIsTouchDevice(checkIsTouchDevice())
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
    }
  }, [breakpoint])

  return useMemo(() => {
    const resolved = resolveViewportMode({
      width,
      breakpoint,
      isMobileUserAgent: mobileUa,
      isTouchDevice,
    })
    return {
      isMobile: resolved.isMobile,
      isPhone: resolved.isPhone,
      isTablet: resolved.isTablet,
      isDesktop: resolved.isDesktop,
      isCompactViewport: resolved.isCompactViewport,
      isTouchPrimary: resolved.isTouchPrimary,
      width: resolved.width,
      viewportWidth: resolved.width,
    }
  }, [width, breakpoint, mobileUa, isTouchDevice])
}

export default useIsMobile

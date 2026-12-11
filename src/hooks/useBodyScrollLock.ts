import { useEffect } from 'react'

interface SavedBodyStyles {
  htmlOverflow: string
  htmlOverscrollBehavior: string
  htmlTouchAction: string
  bodyOverflow: string
  bodyOverscrollBehavior: string
  bodyTouchAction: string
  bodyPaddingRight: string
}

let lockCount = 0
let savedStyles: SavedBodyStyles | null = null
let lockedScrollX = 0
let lockedScrollY = 0
let touchStartX = 0
let touchStartY = 0
let listenersAttached = false

function isScrollableValue(value: string): boolean {
  return value === 'auto' || value === 'scroll' || value === 'overlay'
}

function findScrollableAncestors(target: EventTarget | null): {
  vertical: HTMLElement | null
  horizontal: HTMLElement | null
} {
  let el = target instanceof HTMLElement ? target : null
  let vertical: HTMLElement | null = null
  let horizontal: HTMLElement | null = null

  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el)
    if (!vertical && isScrollableValue(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
      vertical = el
    }
    if (!horizontal && isScrollableValue(style.overflowX) && el.scrollWidth > el.clientWidth + 1) {
      horizontal = el
    }
    if (vertical && horizontal) break
    el = el.parentElement
  }

  return { vertical, horizontal }
}

function handleTouchStart(e: TouchEvent) {
  if (e.touches.length === 1) {
    touchStartX = e.touches[0].clientX
    touchStartY = e.touches[0].clientY
  }
}

function handleTouchMove(e: TouchEvent) {
  // 明确锁死的绘图/控制区及双指手势，一律直接阻止传递给底层文档或浏览器
  if (e.target instanceof Element && e.target.closest('[data-touch-lock="true"]')) {
    if (e.cancelable) e.preventDefault()
    return
  }

  if (e.touches.length > 1) {
    if (e.cancelable) e.preventDefault()
    return
  }

  const touch = e.touches[0]
  if (!touch) return

  const deltaX = touch.clientX - touchStartX
  const deltaY = touch.clientY - touchStartY
  const { vertical, horizontal } = findScrollableAncestors(e.target)

  if (Math.abs(deltaX) > Math.abs(deltaY) && horizontal) {
    const atLeft = horizontal.scrollLeft <= 0 && deltaX > 0
    const atRight =
      horizontal.scrollLeft + horizontal.clientWidth >= horizontal.scrollWidth - 1 && deltaX < 0
    if (atLeft || atRight) {
      if (e.cancelable) e.preventDefault()
    }
    return
  }

  if (!vertical) {
    if (e.cancelable) e.preventDefault()
    return
  }

  const atTop = vertical.scrollTop <= 0 && deltaY > 0
  const atBottom = vertical.scrollTop + vertical.clientHeight >= vertical.scrollHeight - 1 && deltaY < 0
  if (atTop || atBottom) {
    if (e.cancelable) e.preventDefault()
  }
}

function handleWheel(e: WheelEvent) {
  if (e.defaultPrevented) return
  if (e.target instanceof Element && e.target.closest('[data-touch-lock="true"]')) {
    if (e.cancelable) e.preventDefault()
    return
  }

  const { vertical, horizontal } = findScrollableAncestors(e.target)
  const absX = Math.abs(e.deltaX)
  const absY = Math.abs(e.deltaY)

  if (absX > absY) {
    if (!horizontal) {
      if (e.cancelable) e.preventDefault()
      return
    }
    const atLeft = horizontal.scrollLeft <= 0 && e.deltaX < 0
    const atRight =
      horizontal.scrollLeft + horizontal.clientWidth >= horizontal.scrollWidth - 1 && e.deltaX > 0
    if (atLeft || atRight) {
      if (e.cancelable) e.preventDefault()
    }
    return
  }

  if (!vertical) {
    if (e.cancelable) e.preventDefault()
    return
  }

  const atTop = vertical.scrollTop <= 0 && e.deltaY < 0
  const atBottom =
    vertical.scrollTop + vertical.clientHeight >= vertical.scrollHeight - 1 && e.deltaY > 0
  if (atTop || atBottom) {
    if (e.cancelable) e.preventDefault()
  }
}

function handleGesture(e: Event) {
  if (e.cancelable) e.preventDefault()
}

function handleWindowScroll() {
  if (window.scrollX !== lockedScrollX || window.scrollY !== lockedScrollY) {
    window.scrollTo(lockedScrollX, lockedScrollY)
  }
}

function lockScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  if (lockCount === 0) {
    const html = document.documentElement
    const body = document.body

    lockedScrollX = window.scrollX || 0
    lockedScrollY = window.scrollY || 0

    savedStyles = {
      htmlOverflow: html.style.overflow,
      htmlOverscrollBehavior: html.style.overscrollBehavior,
      htmlTouchAction: html.style.touchAction,
      bodyOverflow: body.style.overflow,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
      bodyTouchAction: body.style.touchAction,
      bodyPaddingRight: body.style.paddingRight,
    }

    const scrollbarWidth = window.innerWidth - html.clientWidth
    if (scrollbarWidth > 0) {
      const computedPaddingRight = parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`
    }

    html.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    html.style.touchAction = 'none'
    body.style.overflow = 'hidden'
    body.style.overscrollBehavior = 'none'
    body.style.touchAction = 'none'
    html.dataset.modalScrollLocked = 'true'

    if (!listenersAttached) {
      document.addEventListener('touchstart', handleTouchStart, { passive: true })
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('wheel', handleWheel, { passive: false })
      document.addEventListener('gesturestart', handleGesture as EventListener, { passive: false })
      document.addEventListener('gesturechange', handleGesture as EventListener, { passive: false })
      window.addEventListener('scroll', handleWindowScroll, { passive: true })
      listenersAttached = true
    }
  }

  lockCount += 1
}

function unlockScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0 && savedStyles) {
    const html = document.documentElement
    const body = document.body

    html.style.overflow = savedStyles.htmlOverflow
    html.style.overscrollBehavior = savedStyles.htmlOverscrollBehavior
    html.style.touchAction = savedStyles.htmlTouchAction
    body.style.overflow = savedStyles.bodyOverflow
    body.style.overscrollBehavior = savedStyles.bodyOverscrollBehavior
    body.style.touchAction = savedStyles.bodyTouchAction
    body.style.paddingRight = savedStyles.bodyPaddingRight
    delete html.dataset.modalScrollLocked
    savedStyles = null

    if (listenersAttached) {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('wheel', handleWheel)
      document.removeEventListener('gesturestart', handleGesture as EventListener)
      document.removeEventListener('gesturechange', handleGesture as EventListener)
      window.removeEventListener('scroll', handleWindowScroll)
      listenersAttached = false
    }
  }
}

/**
 * 弹窗/抽屉打开时锁定底层页面滚动，并拦截移动端非滚动区与边界滑动穿透。
 * 采用引用计数支持多层弹窗嵌套，避免使用 body position:fixed 破坏平滑滚动与 sticky 布局。
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    lockScroll()
    return () => {
      unlockScroll()
    }
  }, [locked])
}

export default useBodyScrollLock

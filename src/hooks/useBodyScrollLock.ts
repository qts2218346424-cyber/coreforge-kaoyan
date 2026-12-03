import { useEffect } from 'react'

interface SavedBodyStyles {
  htmlOverflow: string
  htmlOverscrollBehavior: string
  bodyOverflow: string
  bodyOverscrollBehavior: string
  bodyPaddingRight: string
}

let lockCount = 0
let savedStyles: SavedBodyStyles | null = null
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
  if (e.touches.length > 1) return

  const touch = e.touches[0]
  if (!touch) return

  const deltaX = touch.clientX - touchStartX
  const deltaY = touch.clientY - touchStartY
  const { vertical, horizontal } = findScrollableAncestors(e.target)

  if (Math.abs(deltaX) > Math.abs(deltaY) && horizontal) {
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

function lockScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  if (lockCount === 0) {
    const html = document.documentElement
    const body = document.body

    savedStyles = {
      htmlOverflow: html.style.overflow,
      htmlOverscrollBehavior: html.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
      bodyPaddingRight: body.style.paddingRight,
    }

    const scrollbarWidth = window.innerWidth - html.clientWidth
    if (scrollbarWidth > 0) {
      const computedPaddingRight = parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`
    }

    html.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    body.style.overflow = 'hidden'
    body.style.overscrollBehavior = 'none'
    html.dataset.modalScrollLocked = 'true'

    if (!listenersAttached) {
      document.addEventListener('touchstart', handleTouchStart, { passive: true })
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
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
    body.style.overflow = savedStyles.bodyOverflow
    body.style.overscrollBehavior = savedStyles.bodyOverscrollBehavior
    body.style.paddingRight = savedStyles.bodyPaddingRight
    delete html.dataset.modalScrollLocked
    savedStyles = null

    if (listenersAttached) {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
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

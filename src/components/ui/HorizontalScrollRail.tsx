import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface HorizontalScrollRailProps {
  children: ReactNode
  /** 外层容器附加类名 */
  className?: string
  /** 内层横向轨道容器类名 */
  railClassName?: string
  /** 左滑按钮无障碍标签 */
  leftLabel?: string
  /** 右滑按钮无障碍标签 */
  rightLabel?: string
  /** 按钮尺寸：sm 紧凑 (28px)，md 标准 (32px) */
  buttonSize?: 'sm' | 'md'
}

/**
 * 通用横向滑动轨道容器：
 * - 内容横向溢出时自动显示左右滑动箭头按钮
 * - 支持鼠标纵向滚轮平滑转为横向滚动
 */
export default function HorizontalScrollRail({
  children,
  className = '',
  railClassName = 'flex items-center gap-2',
  leftLabel = '向左滑动查看更多',
  rightLabel = '向右滑动查看更多',
  buttonSize = 'md',
}: HorizontalScrollRailProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const syncScrollState = useCallback(() => {
    const el = railRef.current
    if (!el) {
      setCanScrollLeft(false)
      setCanScrollRight(false)
      return
    }
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    syncScrollState()

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncScrollState())
        : null
    observer?.observe(el)
    window.addEventListener('resize', syncScrollState)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', syncScrollState)
    }
  }, [syncScrollState, children])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = railRef.current
    if (!el) return
    const step = Math.max(220, Math.round(el.clientWidth * 0.65))
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' })
  }

  const hasOverflow = canScrollLeft || canScrollRight
  const sizeClass = buttonSize === 'sm' ? 'h-7 w-7' : 'h-8 w-8'

  return (
    <div className={`relative flex items-center gap-1.5 ${className}`}>
      {hasOverflow && (
        <button
          type="button"
          onClick={() => scrollByDirection('left')}
          disabled={!canScrollLeft}
          aria-label={leftLabel}
          title={leftLabel}
          className={`shrink-0 ${sizeClass} rounded-full border flex items-center justify-center transition-all ${
            canScrollLeft
              ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs cursor-pointer active:scale-95'
              : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-300 dark:text-slate-600 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      <div
        ref={railRef}
        onScroll={syncScrollState}
        className={`flex-1 min-w-0 overflow-x-auto no-scrollbar scroll-smooth ${railClassName}`}
      >
        {children}
      </div>

      {hasOverflow && (
        <button
          type="button"
          onClick={() => scrollByDirection('right')}
          disabled={!canScrollRight}
          aria-label={rightLabel}
          title={rightLabel}
          className={`shrink-0 ${sizeClass} rounded-full border flex items-center justify-center transition-all ${
            canScrollRight
              ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs cursor-pointer active:scale-95'
              : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-300 dark:text-slate-600 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

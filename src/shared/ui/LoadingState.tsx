import { useEffect, useState } from 'react'
import { Loader2, RefreshCw } from 'lucide-react'

interface LoadingStateProps {
  /** 加载中显示的文案 */
  label?: string
  /** 超过该毫秒数仍未完成时，提示加载较慢并给出重试入口 */
  slowAfterMs?: number
  /** 自定义重试；默认整页刷新 */
  onRetry?: () => void
  className?: string
}

/**
 * 统一的加载占位：轻量斜向扫光骨架屏 + 状态文案；超时后显示「加载较慢」与重试按钮。
 */
export default function LoadingState({
  label = '正在加载…',
  slowAfterMs = 12000,
  onRetry,
  className = '',
}: LoadingStateProps) {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setSlow(true), slowAfterMs)
    return () => window.clearTimeout(t)
  }, [slowAfterMs])

  return (
    <div
      className={`flex flex-col items-center justify-center h-full gap-4 px-4 text-slate-500 dark:text-slate-400 ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-sm space-y-2.5 p-4 rounded-2xl border border-slate-200/70 dark:border-white/[0.08] bg-white/60 dark:bg-[#101114]/70">
        <div className="h-3.5 w-2/5 rounded-full skeleton-shimmer" />
        <div className="h-3 w-full rounded-full skeleton-shimmer" />
        <div className="h-3 w-4/5 rounded-full skeleton-shimmer" />
      </div>
      <div className="inline-flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
        <span className="text-xs font-medium">{slow ? '加载时间比平时长' : label}</span>
      </div>
      {slow && (
        <button
          type="button"
          onClick={onRetry ?? (() => window.location.reload())}
          className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer ui-tactile"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          重新加载
        </button>
      )}
    </div>
  )
}

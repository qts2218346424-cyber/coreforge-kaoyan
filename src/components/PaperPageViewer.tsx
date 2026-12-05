import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Loader2, AlertTriangle, RefreshCw } from 'lucide-react'
import { usePaperPages } from '../hooks/usePaperPages'

/**
 * 考研真题原卷页图查看器（华为云 OBS 私有桶 + 服务端短时效签名 URL）
 *
 * - 先显示缩略图（~400px，体积小）占位，再懒加载全图（~1240px）覆盖
 * - 自动预取下一页的全图与缩略图
 * - 图片因签名过期返回 403 时自动重新签发一次
 *
 * 用法：<PaperPageViewer subject="cs408" year={2020} pageCount={12} />
 * subject 为 OBS 中的 ASCII 目录名（与 scripts/pdf-to-webp.py 输出一致）。
 */
interface PaperPageViewerProps {
  subject: string
  year: number
  /** 已知总页数时传入；未知时尝试读取 manifest（需桶配置 CORS），失败则不限制下一页 */
  pageCount?: number
  initialPage?: number
  className?: string
  onPageChange?: (page: number) => void
}

export default function PaperPageViewer({
  subject,
  year,
  pageCount: pageCountProp,
  initialPage = 1,
  className = '',
  onPageChange,
}: PaperPageViewerProps) {
  const [page, setPage] = useState(initialPage)
  const [pageCount, setPageCount] = useState<number | undefined>(pageCountProp)
  const [fullLoaded, setFullLoaded] = useState(false)
  const [retried, setRetried] = useState(false)
  const { current, next, manifestUrl, loading, error, unavailable, refresh } = usePaperPages(subject, year, page, {
    pageCount,
  })

  useEffect(() => setPageCount(pageCountProp), [pageCountProp])

  // 未传 pageCount 时尝试读取 manifest.json（跨域读取需 OBS 桶配置 CORS；失败静默忽略）
  useEffect(() => {
    if (pageCount || !manifestUrl) return
    let cancelled = false
    fetch(manifestUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (!cancelled && m && Number(m.pageCount) > 0) setPageCount(Number(m.pageCount))
      })
      .catch(() => { /* CORS 未配置或网络错误：忽略 */ })
    return () => {
      cancelled = true
    }
  }, [manifestUrl, pageCount])

  useEffect(() => {
    setFullLoaded(false)
    setRetried(false)
    onPageChange?.(page)
  }, [page, subject, year]) // eslint-disable-line react-hooks/exhaustive-deps

  // 预取下一页（全图 + 缩略图），翻页即显
  useEffect(() => {
    if (!next) return
    const img = new Image()
    img.decoding = 'async'
    img.src = next.url
    const thumb = new Image()
    thumb.src = next.thumbUrl
  }, [next?.url, next?.thumbUrl]) // eslint-disable-line react-hooks/exhaustive-deps

  const canPrev = page > 1
  const canNext = pageCount === undefined || page < pageCount

  const handleImgError = () => {
    // 签名过期（403）时重新签发一次，避免死循环
    if (!retried) {
      setRetried(true)
      refresh()
    }
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        {unavailable || (error && !current) ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-6 text-center text-sm text-slate-500">
            <AlertTriangle className="h-6 w-6 text-amber-500" />
            <p>{unavailable ? '原卷图片服务暂未开通（服务器未配置 OBS）' : error}</p>
            {!unavailable && (
              <button
                type="button"
                onClick={refresh}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" /> 重试
              </button>
            )}
          </div>
        ) : !current ? (
          <div className="flex min-h-[320px] items-center justify-center text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="relative w-full" style={{ aspectRatio: '1240 / 1754' }}>
            {/* 缩略图占位：体积小，先显示 */}
            <img
              key={`thumb-${current.thumbUrl}`}
              src={current.thumbUrl}
              alt=""
              aria-hidden="true"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                fullLoaded ? 'opacity-0' : 'opacity-100 blur-[1px]'
              }`}
            />
            {/* 全图：懒加载，加载完成后淡入覆盖缩略图 */}
            <img
              key={`full-${current.url}`}
              src={current.url}
              alt={`${year} 年 ${subject} 真题原卷 第 ${page} 页`}
              loading="lazy"
              decoding="async"
              onLoad={() => setFullLoaded(true)}
              onError={handleImgError}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                fullLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="h-4 w-4" /> 上一页
        </button>
        <span className="inline-flex items-center gap-2 tabular-nums">
          第 {page}
          {pageCount ? ` / ${pageCount}` : ''} 页
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-400" />}
        </span>
        <button
          type="button"
          disabled={!canNext}
          onClick={() => setPage((p) => p + 1)}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
        >
          下一页 <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

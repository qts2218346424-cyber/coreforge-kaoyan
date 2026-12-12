import { useCallback, useEffect, useMemo, useState, lazy, Suspense } from 'react'
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Download,
  FlaskConical,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react'
import { api, type BookMistakeItem } from '../../services/api'
import {
  REVIEW_STAGE_DAYS,
  getWorkbooksByDomain,
  getWorkbookDomainLabel,
  type WorkbookDomain,
} from '../../data/workbookCatalog'
import { findMatchingCoursewares } from '../../data/coursewareMapping'
import type { InteractiveCoursewareItem } from '../../data/interactiveCourseware'
import {
  enqueueOfflineMutation,
  loadBookMistakesCache,
  saveBookMistakesCache,
} from '../../utils/offlineStore'
import QuickBookMistakeModal from './QuickBookMistakeModal'

const CoursewareViewerModal = lazy(() => import('../CoursewareViewerModal'))

interface BookMistakeListPanelProps {
  compact?: boolean
  onChanged?: () => void
  domain?: 'all' | WorkbookDomain
}

export default function BookMistakeListPanel({
  compact = false,
  onChanged,
  domain = 'all',
}: BookMistakeListPanelProps) {
  const [items, setItems] = useState<BookMistakeItem[]>(() => {
    const cached = loadBookMistakesCache()
    return domain === 'all' ? cached : cached.filter((x) => x.domain === domain)
  })
  const [summary, setSummary] = useState({ activeCount: 0, dueCount: 0, masteredCount: 0 })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<'due' | 'active' | 'mastered'>('due')
  const [bookFilter, setBookFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const domainBooks = useMemo(() => getWorkbooksByDomain(domain), [domain])
  const domainMeta = useMemo(() => getWorkbookDomainLabel(domain), [domain])

  useEffect(() => {
    setBookFilter('all')
    setTypeFilter('all')
  }, [domain])
  const [quickModalOpen, setQuickModalOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null)
  const [activeCourseware, setActiveCourseware] = useState<InteractiveCoursewareItem | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3200)
  }

  const loadData = useCallback(async () => {
    setLoading(true)
    const effectiveDomain = domain !== 'all' ? domain : undefined
    try {
      const res = await api.getBookMistakes({
        status: statusFilter === 'mastered' ? 'mastered' : 'active',
        dueOnly: statusFilter === 'due',
        bookId: bookFilter !== 'all' ? bookFilter : undefined,
        domain: effectiveDomain,
      })
      setItems(res.items)
      setSummary(res.summary)
      if (statusFilter === 'active' && bookFilter === 'all' && domain === 'all') {
        saveBookMistakesCache(res.items)
      }
    } catch {
      const cached = loadBookMistakesCache()
      setItems(effectiveDomain ? cached.filter((x) => x.domain === effectiveDomain) : cached)
    } finally {
      setLoading(false)
    }
  }, [statusFilter, bookFilter, domain])

  useEffect(() => {
    loadData()
  }, [loadData])

  const mathTypes = useMemo(() => {
    const set = new Set<string>()
    for (const it of items) {
      if (it.questionType) set.add(it.questionType)
    }
    return Array.from(set)
  }, [items])

  const visibleItems = useMemo(() => {
    if (typeFilter === 'all') return items
    return items.filter((it) => it.questionType === typeFilter)
  }, [items, typeFilter])

  const handleReview = async (item: BookMistakeItem, result: 'correct' | 'wrong', masterNow = false) => {
    try {
      const res = await api.reviewBookMistake(item.id, result, masterNow)
      showToast(res.message)
      await loadData()
      onChanged?.()
    } catch {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        enqueueOfflineMutation({
          type: 'review_book_mistake',
          payload: { id: item.id, result, masterNow },
        })
        setItems((prev) => prev.filter((x) => x.id !== item.id))
        showToast('离线已记录重做结果，联网后自动同步')
      }
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await api.deleteBookMistake(id)
      showToast('已删除该错题记录')
      await loadData()
      onChanged?.()
    } catch {}
  }

  const handleExportMd = async () => {
    try {
      const res = await api.exportBookMistakesMd(domain !== 'all' ? domain : undefined)
      const blob = new Blob([res.markdown], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = res.filename
      a.click()
      URL.revokeObjectURL(url)
      showToast(`已导出 ${res.count} 条错题为 Obsidian Markdown`)
    } catch {
      showToast('导出失败，请稍后重试')
    }
  }

  return (
    <div className="space-y-4">
      {toast && (
        <div className="rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 px-3.5 py-2.5 text-xs font-bold shadow-md">
          {toast}
        </div>
      )}

      {/* 顶部操作与统计条 */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-100">
              {domain === 'all' ? '习题册错题秒录本' : `${domainMeta.title}错题秒录本`}
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 tabular-nums">
              今日待重做 {summary.dueCount}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-zinc-300 tabular-nums">
              在库 {summary.activeCount} · 已斩杀 {summary.masteredCount}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            只记书名 + 章节 + 题号 + 错因，自动在 1 / 3 / 7 / 15 天后提醒重做，做对即移出。
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!compact && (
            <button
              type="button"
              onClick={handleExportMd}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.04] text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出 .md</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickModalOpen(true)}
            className="min-h-[40px] px-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>3 步秒录错题</span>
          </button>
        </div>
      </div>

      {/* 筛选栏 */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'due', label: `今日到期重做 (${summary.dueCount})` },
            { id: 'active', label: `全部未掌握 (${summary.activeCount})` },
            { id: 'mastered', label: `已斩杀 (${summary.masteredCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-bold border transition-all ${
              statusFilter === tab.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                : 'bg-white dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300'
            }`}
          >
            {tab.label}
          </button>
        ))}

        <select
          value={bookFilter}
          onChange={(e) => setBookFilter(e.target.value)}
          className="min-h-[36px] rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#12141a] px-2.5 text-xs font-medium text-slate-700 dark:text-zinc-200"
        >
          <option value="all">{domain === 'all' ? '全部习题册' : `全部${domainMeta.title}`}</option>
          {domainBooks.map((b) => (
            <option key={b.id} value={b.id}>
              {b.shortName}
            </option>
          ))}
        </select>

        {domain !== 'cs_408' && mathTypes.length > 0 && (
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="min-h-[36px] rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#12141a] px-2.5 text-xs font-medium text-slate-700 dark:text-zinc-200"
          >
            <option value="all">按数学题型筛选</option>
            {mathTypes.map((tp) => (
              <option key={tp} value={tp}>
                {tp}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 列表 */}
      {loading ? (
        <div className="space-y-2.5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 rounded-2xl bg-slate-100 dark:bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-white/[0.02] p-8 text-center space-y-3">
          <BookOpen className="w-8 h-8 mx-auto text-slate-400" />
          <div className="text-sm font-bold text-slate-700 dark:text-zinc-200">
            {statusFilter === 'due' ? '今日到期重做错题已清空！' : '还没有录入习题册错题'}
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            {domain === 'cs_408'
              ? '刷王道数据结构 / 计组 / 操作系统 / 计网 / 天勤 / 408 真题遇到错题？点右上角「3 步秒录错题」，10 秒记下题号和错因。'
              : domain === 'math'
                ? '刷 660 / 880 / 1000 题 / 1800 / 武忠祥严选遇到错题？点右上角「3 步秒录错题」，10 秒记下题号和错因。'
                : '做 660 / 880 / 1000 题 / 1800 / 王道四本遇到错题？点右上角「3 步秒录错题」，10 秒记下题号和错因。'}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleItems.map((item) => {
            const matchedLabs =
              item.domain === 'cs_408'
                ? findMatchingCoursewares({
                    coursewareId: item.coursewareId,
                    syllabusId: item.syllabusId,
                    subject: item.subject,
                    chapter: item.chapterName,
                    note: item.note,
                  })
                : []
            const stageDay = REVIEW_STAGE_DAYS[Math.min(item.reviewStage, REVIEW_STAGE_DAYS.length - 1)]

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 space-y-3 transition-all hover:border-slate-300 dark:hover:border-white/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                        {item.bookName}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-zinc-100">
                        {item.chapterName} · 第 {item.questionNo} 题
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-500/12 text-rose-600 dark:text-rose-300">
                        {item.reason}
                      </span>
                      {item.questionType && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-sky-500/12 text-sky-700 dark:text-sky-300">
                          题型：{item.questionType}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400 flex-wrap">
                      <span className="inline-flex items-center gap-1">
                        <CalendarClock className="w-3.5 h-3.5" />
                        {item.status === 'mastered'
                          ? '已全部完成 1/3/7/15 天复盘'
                          : `第 ${item.reviewStage + 1}/4 轮（${stageDay}天间隔）· 提醒日 ${item.nextReviewAt}`}
                      </span>
                      <span>错 {item.wrongCount} 次</span>
                    </div>

                    {item.note && (
                      <p className="text-xs text-slate-600 dark:text-zinc-300 pt-0.5">{item.note}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 shrink-0"
                    aria-label="删除"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* 底部快捷动作 */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {item.status === 'active' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleReview(item, 'correct', false)}
                        className="min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-all active:scale-[0.98]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>重做对了（进阶/移出）</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReview(item, 'wrong', false)}
                        className="min-h-[38px] px-3 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/80 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>又做错了</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleReview(item, 'wrong', false)}
                      className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-600 dark:text-zinc-300 inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>放回重做队列</span>
                    </button>
                  )}

                  {matchedLabs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveCourseware(matchedLabs[0])}
                      className="min-h-[38px] px-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/90 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                      <span>打开 408 实验室</span>
                    </button>
                  )}

                  {item.photoData && (
                    <button
                      type="button"
                      onClick={() => setPreviewPhoto(item.photoData)}
                      className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-xs font-semibold text-slate-700 dark:text-zinc-200 inline-flex items-center gap-1.5"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>看原题照片</span>
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <QuickBookMistakeModal
        open={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        domain={domain}
        onSaved={(_item, msg) => {
          showToast(msg)
          loadData()
          onChanged?.()
        }}
      />

      {previewPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <img src={previewPhoto} alt="错题照片" className="max-w-full max-h-[85vh] rounded-xl" />
        </div>
      )}

      {activeCourseware && (
        <Suspense fallback={null}>
          <CoursewareViewerModal
            isOpen={true}
            item={activeCourseware}
            onClose={() => setActiveCourseware(null)}
          />
        </Suspense>
      )}
    </div>
  )
}

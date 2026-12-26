import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Grid3X3, Target } from 'lucide-react'
import type { TopologyLeafRecommendation } from '../study/MasteryNodeDetailPanel'

interface MasteryHeatmapMatrixProps {
  leaves: TopologyLeafRecommendation[]
  selectedSyllabusId: string | null
  statusCounts: {
    all: number
    weak: number
    consolidate: number
    untested: number
    mastered: number
  }
  onSelectNode: (syllabusId: string) => void
  onPickWeakest?: () => void
}

const CELL_STYLE: Record<TopologyLeafRecommendation['displayStatus'], string> = {
  mastered: 'bg-emerald-500 hover:bg-emerald-400 border-emerald-600/30',
  consolidate: 'bg-amber-400 hover:bg-amber-300 border-amber-500/40',
  weak: 'bg-rose-500 hover:bg-rose-400 border-rose-600/40',
  untested: 'bg-slate-200 dark:bg-zinc-700 hover:bg-slate-300 dark:hover:bg-zinc-600 border-slate-300/60 dark:border-white/10',
}

const STATUS_LABEL: Record<TopologyLeafRecommendation['displayStatus'], string> = {
  mastered: '已掌握',
  consolidate: '需巩固',
  weak: '薄弱错题',
  untested: '待检测',
}

export default function MasteryHeatmapMatrix({
  leaves,
  selectedSyllabusId,
  statusCounts,
  onSelectNode,
  onPickWeakest,
}: MasteryHeatmapMatrixProps) {
  const [expanded, setExpanded] = useState(true)
  const [previewLeaf, setPreviewLeaf] = useState<TopologyLeafRecommendation | null>(null)

  const groupedBySubject = useMemo(() => {
    const map = new Map<string, TopologyLeafRecommendation[]>()
    for (const leaf of leaves) {
      if (!map.has(leaf.subjectName)) map.set(leaf.subjectName, [])
      map.get(leaf.subjectName)!.push(leaf)
    }
    return Array.from(map.entries())
  }, [leaves])

  if (leaves.length === 0) return null

  const total = Math.max(1, statusCounts.all)
  const pct = (n: number) => Math.round((n / total) * 100)
  const activePreview =
    previewLeaf ||
    leaves.find(l => l.syllabusId === selectedSyllabusId) ||
    null

  return (
    <section
      aria-label="考纲全景掌握度热力矩阵"
      className="viz-contain-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-3.5 sm:p-4 shadow-xs space-y-3"
    >
      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
            <Grid3X3 className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-zinc-50">
                考纲全景热力色块阵
              </h3>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 tabular-nums">
                {statusCounts.all} 考点
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
              一屏鸟瞰全科红黄绿灰分布，点任意色块直达精学与刷题
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onPickWeakest && (statusCounts.weak > 0 || statusCounts.consolidate > 0) && (
            <button
              type="button"
              onClick={onPickWeakest}
              className="h-7 px-2.5 rounded-lg bg-rose-500/12 hover:bg-rose-600 text-rose-700 dark:text-rose-300 hover:text-white border border-rose-500/25 text-[11px] font-semibold inline-flex items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Target className="w-3 h-3" />
              <span>直达最薄弱红格</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded(v => !v)}
            className="h-7 px-2 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-zinc-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{expanded ? '收起' : '展开'}</span>
          </button>
        </div>
      </div>

      {/* 四态堆叠占比条 */}
      <div className="space-y-1.5">
        <div
          className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-white/10 gap-[2px]"
          role="img"
          aria-label={`考纲状态分布：已掌握 ${pct(statusCounts.mastered)}%，需巩固 ${pct(statusCounts.consolidate)}%，薄弱 ${pct(statusCounts.weak)}%，待检测 ${pct(statusCounts.untested)}%`}
        >
          {statusCounts.mastered > 0 && (
            <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${(statusCounts.mastered / total) * 100}%` }} />
          )}
          {statusCounts.consolidate > 0 && (
            <div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${(statusCounts.consolidate / total) * 100}%` }} />
          )}
          {statusCounts.weak > 0 && (
            <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${(statusCounts.weak / total) * 100}%` }} />
          )}
          {statusCounts.untested > 0 && (
            <div className="h-full bg-slate-300 dark:bg-zinc-600 transition-all duration-300" style={{ width: `${(statusCounts.untested / total) * 100}%` }} />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-zinc-300 tabular-nums">
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-500" />已掌握 {statusCounts.mastered} ({pct(statusCounts.mastered)}%)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[3px] bg-amber-400" />需巩固 {statusCounts.consolidate} ({pct(statusCounts.consolidate)}%)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[3px] bg-rose-500" />薄弱 {statusCounts.weak} ({pct(statusCounts.weak)}%)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[3px] bg-slate-300 dark:bg-zinc-600" />待检测 {statusCounts.untested} ({pct(statusCounts.untested)}%)</span>
        </div>
      </div>

      {expanded && (
        <>
          {/* 悬停/选中实时信息条（固定高度防止布局抖动） */}
          <div className="min-h-[34px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            {activePreview ? (
              <>
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-[3px] shrink-0 ${CELL_STYLE[activePreview.displayStatus]}`} />
                  <span className="text-slate-500 dark:text-zinc-400 truncate hidden sm:inline">
                    {activePreview.subjectName} · {activePreview.l1Name} ·
                  </span>
                  <span className="font-bold text-slate-900 dark:text-zinc-50 truncate">{activePreview.name}</span>
                </div>
                <span className="text-[11px] text-slate-600 dark:text-zinc-300 tabular-nums shrink-0">
                  {STATUS_LABEL[activePreview.displayStatus]} · 掌握 {activePreview.score} 分 · 练 {activePreview.attempted} 次
                </span>
              </>
            ) : (
              <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                悬停或聚焦任意色块查看考点详情，单击打开右侧精学与靶向做题面板
              </span>
            )}
          </div>

          {/* 分科色块阵 */}
          <div className="space-y-2.5">
            {groupedBySubject.map(([subjectName, items]) => (
              <div key={subjectName} className="flex flex-col sm:flex-row sm:items-start gap-2">
                <div className="sm:w-32 shrink-0 text-[11px] font-bold text-slate-700 dark:text-zinc-200 pt-0.5 flex items-center justify-between sm:justify-start gap-1.5">
                  <span className="truncate">{subjectName}</span>
                  <span className="text-[10px] font-medium text-slate-400 tabular-nums">({items.length})</span>
                </div>
                <div className="flex flex-wrap gap-1.5 flex-1">
                  {items.map(leaf => {
                    const isSelected = leaf.syllabusId === selectedSyllabusId
                    return (
                      <button
                        key={leaf.syllabusId}
                        type="button"
                        onClick={() => onSelectNode(leaf.syllabusId)}
                        onMouseEnter={() => setPreviewLeaf(leaf)}
                        onMouseLeave={() => setPreviewLeaf(null)}
                        onFocus={() => setPreviewLeaf(leaf)}
                        onBlur={() => setPreviewLeaf(null)}
                        aria-label={`${leaf.subjectName} ${leaf.name}，${STATUS_LABEL[leaf.displayStatus]}，掌握度 ${leaf.score} 分`}
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[4px] border transition-transform duration-150 hover:scale-125 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 motion-reduce:transform-none ${CELL_STYLE[leaf.displayStatus]} ${
                          isSelected ? 'ring-2 ring-indigo-600 dark:ring-indigo-400 scale-125' : ''
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

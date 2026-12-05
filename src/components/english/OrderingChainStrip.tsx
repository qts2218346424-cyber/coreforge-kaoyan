import type { OrderingInfo } from '../../data/englishPassageUtils'

/**
 * 排序题（七选五·段落排序）专用顺序链条：
 * 预给段固定展示并标注"已给出"，数字槽位可点击跳转到对应题号。
 * 不复用七选五的 [Blank N] 槽位逻辑。
 */
export default function OrderingChainStrip({
  ordering,
  onJumpToQuestion,
}: {
  ordering: OrderingInfo
  onJumpToQuestion?: (paperQuestionNumber: number) => void
}) {
  if (!ordering.isOrdering || ordering.orderChain.length === 0) return null
  const givenSet = new Set(ordering.givenParagraphs)
  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50/70 dark:border-violet-800 dark:bg-violet-950/30 px-4 py-3 space-y-2">
      <div className="text-xs font-bold text-violet-900 dark:text-violet-200">
        段落排序 · 预给段已固定（点击数字跳到对应题号）
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {ordering.orderChain.map((token, idx) => {
          const isGiven = typeof token === 'string' && givenSet.has(token)
          if (typeof token === 'number') {
            return (
              <span key={idx} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onJumpToQuestion?.(token)}
                  title={`跳到第 ${token} 题`}
                  className="min-w-8 h-8 px-1.5 rounded-lg bg-white dark:bg-slate-900 border border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-200 font-mono font-bold text-sm hover:bg-violet-100 dark:hover:bg-violet-900/60 cursor-pointer transition-colors"
                >
                  {token}
                </button>
                {idx < ordering.orderChain.length - 1 && (
                  <span className="text-violet-400 dark:text-violet-500 text-sm">→</span>
                )}
              </span>
            )
          }
          return (
            <span key={idx} className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 h-8 px-2.5 rounded-lg font-mono font-bold text-sm border ${
                  isGiven
                    ? 'bg-violet-600 border-violet-700 text-white'
                    : 'bg-white dark:bg-slate-900 border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-200'
                }`}
                title={isGiven ? '该段落已在原文中给出位置' : '待排序段落'}
              >
                {token}
                {isGiven && <span className="text-[10px] font-sans font-bold">已给出</span>}
              </span>
              {idx < ordering.orderChain.length - 1 && (
                <span className="text-violet-400 dark:text-violet-500 text-sm">→</span>
              )}
            </span>
          )
        })}
      </div>
      <div className="text-[11px] leading-relaxed text-violet-700/80 dark:text-violet-300/80">
        预给段 {ordering.givenParagraphs.join('、')} 已在原文中就位，不参与选择；请为 41–45
        题各选一段填入空位。
      </div>
    </div>
  )
}

import { useMemo } from 'react'
import { splitQuestionStem } from '../../data/englishPassageUtils'
import MarkdownRenderer from '../MarkdownRenderer'

/**
 * 题干三段分样式渲染（bug 8，与 bug 5 的 Directions 剥离合并）：
 * 启发式拆分 question 字段为 instruction（指令）/ stem（题干）/ material（待处理内容），
 * 指令小字号提示条、题干加粗并带“本题题干”标签、内容引用块卡片。
 * 仅渲染时拆分，不改入库数据结构；拆不出多段时与原先一致，只渲染题干。
 */
export default function QuestionStemBlock({ raw }: { raw: string }) {
  const split = useMemo(() => splitQuestionStem(raw), [raw])
  const hasInstruction = Boolean(split.instruction)
  const hasMaterial = Boolean(split.material)

  return (
    <div className="space-y-2.5">
      {hasInstruction && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 px-3 py-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          <span className="font-bold text-slate-600 dark:text-slate-300">作答指令：</span>
          <MarkdownRenderer content={split.instruction} />
        </div>
      )}

      {split.stem && (
        <div>
          <div className="mb-1">
            <span className="inline-block rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/70 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              本题题干
            </span>
          </div>
          <div className="font-serif text-[15.5px] sm:text-[16px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
            <MarkdownRenderer content={split.stem} />
          </div>
        </div>
      )}

      {hasMaterial && (
        <div className="rounded-xl border-l-4 border-indigo-300 dark:border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/25 px-4 py-3">
          <div className="mb-1 text-[11px] font-bold text-indigo-600/80 dark:text-indigo-400/80">
            待处理内容
          </div>
          <div className="font-serif text-[15px] sm:text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-200">
            <MarkdownRenderer content={split.material} />
          </div>
        </div>
      )}

      {!split.stem && !hasInstruction && !hasMaterial && (
        <div className="font-serif text-[15.5px] sm:text-[16px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
          <MarkdownRenderer content={raw} />
        </div>
      )}
    </div>
  )
}

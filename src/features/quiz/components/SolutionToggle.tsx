import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'

type SolutionTab = 'reference' | 'own'

interface SolutionToggleProps {
  /** 参考题解（原 explanation），始终存在 */
  explanation: string
  /** 自写解析（ownSolution）；缺省时只显示参考题解，不出切换控件 */
  ownSolution?: string
  /** 参考题解的分步推导，仅在参考题解页签下展示 */
  steps?: string[]
  /** 分步推导的标题（可折叠模式下不含“（N 步）”后缀，组件自动追加） */
  stepsLabel?: string
  /** 分步推导是否以可折叠形式展示；false 时直接展开列表 */
  stepsCollapsible?: boolean
  /** 解析正文的容器样式（不传则用默认排版） */
  contentClassName?: string
}

/**
 * 双题解切换：参考题解 / 自写解析。
 * 没有 ownSolution 的题目与原来完全一致（只渲染参考题解，不出切换控件）。
 * 父级须以 key={questionId} 挂载，切换题目时重置页签状态。
 */
export default function SolutionToggle({
  explanation,
  ownSolution,
  steps,
  stepsLabel = '展开分步严谨推导与定理引用',
  stepsCollapsible = true,
  contentClassName,
}: SolutionToggleProps) {
  const [tab, setTab] = useState<SolutionTab>('reference')
  const [showSteps, setShowSteps] = useState(false)
  const hasOwn = Boolean(ownSolution && ownSolution.trim().length > 0)
  const content = tab === 'own' && hasOwn ? (ownSolution as string) : explanation
  const showStepsBlock = tab === 'reference' && steps !== undefined && steps.length > 0

  const tabButtonClass = (active: boolean) =>
    `px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
      active
        ? 'bg-slate-900 text-white border-slate-900'
        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
    }`

  return (
    <div className="min-w-0">
      {hasOwn && (
        <div className="mb-2 flex items-center gap-1.5" role="tablist" aria-label="解析切换">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'reference'}
            onClick={() => setTab('reference')}
            className={tabButtonClass(tab === 'reference')}
          >
            参考题解
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'own'}
            onClick={() => setTab('own')}
            className={tabButtonClass(tab === 'own')}
          >
            自写解析
          </button>
        </div>
      )}
      <div className={contentClassName ?? 'min-w-0 max-w-full quiz-stem-scroll'}>
        <MarkdownRenderer content={content} />
      </div>
      {showStepsBlock && stepsCollapsible && (
        <div className="pt-3 border-t border-slate-200/80 min-w-0">
          <button
            onClick={() => setShowSteps(!showSteps)}
            className="flex items-center gap-1.5 text-xs font-bold text-accent-orange hover:opacity-85 transition-opacity"
          >
            {showSteps ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            <span>
              {stepsLabel} ({steps.length} 步)
            </span>
          </button>
          {showSteps && (
            <div className="mt-3 space-y-2 pl-2 border-l-2 border-accent-orange/40 min-w-0">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/90 rounded-xl p-3 border border-slate-100 text-xs text-slate-800 min-w-0 overflow-x-auto"
                >
                  <span className="font-bold text-accent-orange mr-1.5">步骤 {idx + 1}.</span>
                  <MarkdownRenderer content={step} inline />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {showStepsBlock && !stepsCollapsible && (
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="font-semibold text-slate-700">{stepsLabel}：</div>
          {steps.map((step, sIdx) => (
            <div key={sIdx} className="pl-2 border-l-2 border-indigo-200">
              <MarkdownRenderer content={step} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

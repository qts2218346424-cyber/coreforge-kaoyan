import { Fragment } from 'react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'
import type { ArrayFigure, Figure, LinkedFigure } from '../../../data/courses'

function ArrayView({ fig }: { fig: ArrayFigure }) {
  const hl = new Set(fig.highlight || [])
  return (
    <div className="overflow-x-auto no-scrollbar py-2">
      <div className="inline-flex" role="img" aria-label={`顺序存储：${fig.cells.join('，')}`}>
        {fig.cells.map((cell, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className={`h-12 min-w-12 px-3 flex items-center justify-center border text-[15px] font-mono -ml-px first:ml-0 ${
                hl.has(i)
                  ? 'bg-indigo-50 border-indigo-400 text-indigo-700 font-semibold relative z-10 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'bg-white border-slate-300 text-slate-800 dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100'
              } ${i === 0 ? 'rounded-l-lg' : ''} ${i === fig.cells.length - 1 ? 'rounded-r-lg' : ''}`}
            >
              {cell}
            </div>
            {fig.indexBase !== undefined && (
              <span className="mt-1 text-2xs font-mono text-slate-400">{i + fig.indexBase}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function LinkedView({ fig }: { fig: LinkedFigure }) {
  const hl = new Set(fig.highlight || [])
  const pointers = fig.pointers || {}
  const hasPointers = Object.keys(pointers).length > 0
  return (
    <div className="overflow-x-auto no-scrollbar py-2">
      <div className="inline-flex flex-col" role="img" aria-label={`链式存储：${fig.nodes.join(' → ')}`}>
        <div className="inline-flex items-end">
          {fig.nodes.map((node, i) => {
            const isHead = fig.headNode && i === 0
            return (
              <Fragment key={i}>
                <div className="flex flex-col items-center">
                  {hasPointers && (
                    <span className="h-5 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-300">
                      {pointers[i] ? `${pointers[i]} ↓` : ''}
                    </span>
                  )}
                  <div
                    className={`flex h-11 rounded-lg border text-[15px] font-mono overflow-hidden ${
                      isHead
                        ? 'border-dashed border-slate-400 text-slate-400 bg-slate-50 dark:bg-slate-800/60'
                        : hl.has(i)
                          ? 'border-indigo-400 bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-200'
                          : 'border-slate-300 bg-white text-slate-800 dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100'
                    }`}
                  >
                    {fig.doubly && <span className="w-4 border-r border-current opacity-40" aria-hidden />}
                    <span className="px-3 flex items-center">{node}</span>
                    <span className="w-4 border-l border-current opacity-40" aria-hidden />
                  </div>
                </div>
                {i < fig.nodes.length - 1 && (
                  <span className="h-11 px-1.5 flex items-center text-slate-400 text-sm select-none" aria-hidden>
                    {fig.doubly ? '⇄' : '→'}
                  </span>
                )}
              </Fragment>
            )
          })}
          {!fig.circular && (
            <span className="h-11 pl-1.5 flex items-center text-2xs font-mono text-slate-400 select-none">
              {fig.doubly ? '⇄ NULL' : '→ NULL'}
            </span>
          )}
        </div>
        {fig.circular && (
          <div className="relative mx-6 mt-1 h-4 border-b border-l border-r border-slate-400 rounded-b-lg" aria-hidden>
            <span className="absolute -left-[5px] -top-2 text-[10px] leading-none text-slate-400">▲</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function LessonFigure({ figure }: { figure: Figure }) {
  if (figure.type === 'array') return <ArrayView fig={figure} />
  if (figure.type === 'linked') return <LinkedView fig={figure} />
  return <MarkdownRenderer content={'```' + figure.lang + '\n' + figure.code + '\n```'} />
}

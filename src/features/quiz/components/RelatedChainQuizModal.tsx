import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Link2,
  Save,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'
import SolutionToggle from './SolutionToggle'
import type { ActiveQuizQuestion } from '../utils/questionTopics'

interface RelatedChainQuizModalProps {
  isOpen: boolean
  title: string
  questions: ActiveQuizQuestion[]
  initialIndex?: number
  onClose: () => void
  onSaveToErrorBook?: (q: ActiveQuizQuestion) => void | Promise<void>
  onAskAI?: (q: ActiveQuizQuestion) => void
}

function formatMathInline(raw?: string): string {
  const s = (raw || '').trim()
  if (!s) return ''
  if (s.includes('$')) return s
  if (
    /\\(?:frac|dfrac|tfrac|sqrt|int|iint|lim|sum|prod|pi|alpha|beta|gamma|theta|infty|ln|log|sin|cos|tan|cdot|times|le|ge|ne)/.test(
      s
    )
  ) {
    return `$${s}$`
  }
  return s
}

function normalizeLetters(raw?: string): string {
  const s = (raw || '').trim()
  if (!s) return ''
  if (!/^[A-Fa-f](?:[\s,，、/]*[A-Fa-f])*$/.test(s)) return ''
  return Array.from(new Set(s.toUpperCase().match(/[A-F]/g) || [])).sort().join('')
}

function isMultiChoice(q: ActiveQuizQuestion): boolean {
  if (q.type === 'multiple') return true
  if (q.options && Object.values(q.options).some(Boolean)) {
    return normalizeLetters(q.answer).length >= 2
  }
  return false
}

function checkChainCorrect(q: ActiveQuizQuestion, rawAns?: string): boolean {
  const userAns = (rawAns || '').trim()
  if (!userAns) return false
  if (userAns === 'mastered') return true
  if (userAns === 'unmastered' || userAns === 'partial') return false
  const std = (q.answer || '').trim()
  if (!std) return false
  if (isMultiChoice(q)) {
    const u = normalizeLetters(userAns)
    const s = normalizeLetters(std)
    if (u && s) return u === s
  }
  return (
    userAns.toUpperCase() === std.toUpperCase() ||
    userAns === std.replace(/[\$\s]/g, '')
  )
}

function extractOptionBadgeLabel(q: ActiveQuizQuestion, idx: number): string {
  const yrMatch =
    q.paperTitle?.match(/(19|20)\d{2}/) || q.id.match(/(19|20)\d{2}/)
  const yr = yrMatch ? yrMatch[0] : ''
  const scope = q.scope?.[0] || ''
  if (yr && scope) return `${idx + 1}. ${yr} ${scope}`
  if (yr) return `${idx + 1}. ${yr}`
  return `第 ${idx + 1} 题`
}

export default function RelatedChainQuizModal({
  isOpen,
  title,
  questions,
  initialIndex = 0,
  onClose,
  onSaveToErrorBook,
  onAskAI,
}: RelatedChainQuizModalProps) {
  const [currentIdx, setCurrentIdx] = useState(initialIndex)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [multiDrafts, setMultiDrafts] = useState<Record<string, string[]>>({})
  const [blankDrafts, setBlankDrafts] = useState<Record<string, string>>({})
  const [scratchpads, setScratchpads] = useState<Record<string, string>>({})
  const [showExp, setShowExp] = useState<Record<string, boolean>>({})
  const [savingId, setSavingId] = useState<string | null>(null)
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!isOpen) return
    setCurrentIdx(Math.min(Math.max(0, initialIndex), Math.max(0, questions.length - 1)))
    setAnswers({})
    setMultiDrafts({})
    setBlankDrafts({})
    setScratchpads({})
    setShowExp({})
    setSavedIds({})
  }, [isOpen, initialIndex, questions])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  const stats = useMemo(() => {
    let answered = 0
    let correct = 0
    for (const q of questions) {
      const a = answers[q.id]
      if (!a || !a.trim()) continue
      answered++
      if (checkChainCorrect(q, a)) correct++
    }
    return { answered, correct }
  }, [questions, answers])

  if (!isOpen || questions.length === 0 || typeof document === 'undefined') {
    return null
  }

  const activeQ = questions[currentIdx] || questions[0]
  const userAns = answers[activeQ.id] || ''
  const isAnswered = Boolean(userAns.trim())
  const isCorrect = isAnswered && checkChainCorrect(activeQ, userAns)
  const multi = isMultiChoice(activeQ)
  const hasOptions = Boolean(
    activeQ.options && Object.values(activeQ.options).some(Boolean)
  )
  const isExpVisible = Boolean(showExp[activeQ.id])
  const currentMultiDraft = multiDrafts[activeQ.id] || []

  const handlePickSingle = (optKey: string) => {
    if (isAnswered) return
    setAnswers((prev) => ({ ...prev, [activeQ.id]: optKey }))
    setShowExp((prev) => ({ ...prev, [activeQ.id]: true }))
  }

  const handleToggleMulti = (optKey: string) => {
    if (isAnswered) return
    setMultiDrafts((prev) => {
      const curr = prev[activeQ.id] || []
      const next = curr.includes(optKey)
        ? curr.filter((x) => x !== optKey)
        : [...curr, optKey].sort()
      return { ...prev, [activeQ.id]: next }
    })
  }

  const handleSubmitMulti = () => {
    if (currentMultiDraft.length === 0) return
    setAnswers((prev) => ({ ...prev, [activeQ.id]: currentMultiDraft.join('') }))
    setShowExp((prev) => ({ ...prev, [activeQ.id]: true }))
  }

  const handleSubmitBlank = () => {
    const val = (blankDrafts[activeQ.id] || '').trim()
    if (!val) return
    setAnswers((prev) => ({ ...prev, [activeQ.id]: val }))
    setShowExp((prev) => ({ ...prev, [activeQ.id]: true }))
  }

  const handleSaveError = async () => {
    if (!onSaveToErrorBook) return
    setSavingId(activeQ.id)
    try {
      await onSaveToErrorBook(activeQ)
      setSavedIds((prev) => ({ ...prev, [activeQ.id]: true }))
    } finally {
      setSavingId(null)
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="举一反三同源题弹窗连刷"
      className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden text-left font-sans animate-in zoom-in-95 duration-150">
        {/* 头部 */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-50/75 via-white to-amber-50/50 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-600 text-white text-[11px] font-extrabold shrink-0">
                <Link2 className="w-3 h-3" />
                <span>举一反三连刷</span>
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-900 truncate">
                {title}
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              不离开当前做题现场 · 原地连刷 {questions.length} 道同考点真题（已做 {stats.answered}/
              {questions.length}，做对 {stats.correct} 题）
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭举一反三连刷"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* 题号与年份快捷切换胶囊条 */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-100 bg-slate-50/70 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {questions.map((q, idx) => {
            const ans = answers[q.id]
            const done = Boolean(ans && ans.trim())
            const ok = done && checkChainCorrect(q, ans)
            const active = idx === currentIdx
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border whitespace-nowrap transition-all cursor-pointer shrink-0 tabular-nums ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : done
                    ? ok
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                      : 'bg-rose-50 text-rose-700 border-rose-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {extractOptionBadgeLabel(q, idx)}
                {done && !active ? (ok ? ' ✓' : ' ✕') : ''}
              </button>
            )
          })}
        </div>

        {/* 做题主滚动体 */}
        <div
          className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-4 flex-1"
          style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
        >
          {/* 题目元数据 */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono font-bold">
                {extractOptionBadgeLabel(activeQ, currentIdx)}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold">
                {activeQ.subject}
              </span>
              {activeQ.chapter && (
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                  {activeQ.chapter}
                </span>
              )}
              <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-semibold">
                {multi
                  ? '多选题'
                  : activeQ.type === 'choice'
                  ? '单选题'
                  : activeQ.type === 'blank'
                  ? '填空题'
                  : '解答题'}
              </span>
            </div>

            {isAnswered && activeQ.type !== 'analysis' && (
              <span
                className={`text-xs font-extrabold flex items-center gap-1 ${
                  isCorrect ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 size={14} /> 回答正确
                  </>
                ) : (
                  <>
                    <XCircle size={14} /> 回答错误
                  </>
                )}
              </span>
            )}
          </div>

          {/* 关联材料 */}
          {activeQ.passage && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed max-h-48 overflow-y-auto">
              <MarkdownRenderer content={activeQ.passage} />
            </div>
          )}

          {/* 题干 */}
          <div className="text-sm sm:text-[15.5px] font-medium text-slate-900 leading-[1.75] quiz-stem-scroll">
            <MarkdownRenderer content={activeQ.question} />
          </div>

          {/* 题型交互区 */}
          {hasOptions && activeQ.options ? (
            <div className="space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.entries(activeQ.options).map(([optKey, optVal]) => {
                  if (!optVal) return null
                  const stdLetters = normalizeLetters(activeQ.answer)
                  const isStd = multi
                    ? stdLetters.includes(optKey.toUpperCase())
                    : activeQ.answer?.trim().toUpperCase() === optKey.toUpperCase()
                  const isPicked = multi
                    ? isAnswered
                      ? normalizeLetters(userAns).includes(optKey.toUpperCase())
                      : currentMultiDraft.includes(optKey)
                    : userAns.toUpperCase() === optKey.toUpperCase()

                  let style =
                    'bg-slate-50/70 border-slate-200/80 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300'
                  if (isAnswered) {
                    if (isStd) {
                      style =
                        'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                    } else if (isPicked && !isStd) {
                      style = 'bg-rose-50 border-rose-400 text-rose-950 font-semibold'
                    }
                  } else if (isPicked) {
                    style =
                      'bg-indigo-50 border-indigo-500 text-indigo-950 font-semibold ring-2 ring-indigo-500/15'
                  }

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        multi ? handleToggleMulti(optKey) : handlePickSingle(optKey)
                      }
                      className={`text-left p-3 rounded-xl border text-xs sm:text-[13px] transition-all flex items-start gap-2.5 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                      } ${style}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 ${
                          isAnswered && isStd
                            ? 'bg-emerald-600 text-white'
                            : isAnswered && isPicked && !isStd
                            ? 'bg-rose-600 text-white'
                            : isPicked
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {optKey}
                      </span>
                      <span className="flex-1 min-w-0 leading-relaxed quiz-option-scroll">
                        <MarkdownRenderer content={String(optVal)} inline />
                      </span>
                    </button>
                  )
                })}
              </div>

              {multi && !isAnswered && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    disabled={currentMultiDraft.length === 0}
                    onClick={handleSubmitMulti}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                  >
                    确认多选 ({currentMultiDraft.join('') || '未选'})
                  </button>
                </div>
              )}
            </div>
          ) : activeQ.type === 'blank' ? (
            <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={blankDrafts[activeQ.id] || ''}
                  disabled={isAnswered}
                  onChange={(e) =>
                    setBlankDrafts((prev) => ({ ...prev, [activeQ.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isAnswered) {
                      e.preventDefault()
                      handleSubmitBlank()
                    }
                  }}
                  placeholder="在此输入计算结果..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono text-slate-900 outline-none focus:border-indigo-500"
                />
                {!isAnswered && (
                  <button
                    type="button"
                    onClick={handleSubmitBlank}
                    disabled={!(blankDrafts[activeQ.id] || '').trim()}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    提交核对
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
              <textarea
                rows={3}
                value={scratchpads[activeQ.id] || ''}
                onChange={(e) =>
                  setScratchpads((prev) => ({ ...prev, [activeQ.id]: e.target.value }))
                }
                placeholder="在此写下推导思路、核心步骤或关键方程..."
                className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs font-mono text-slate-900 outline-none focus:border-indigo-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [activeQ.id]: 'mastered' }))
                      setShowExp((prev) => ({ ...prev, [activeQ.id]: true }))
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                      userAns === 'mastered'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white border-slate-200 text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    ✓ 思路通畅(已掌握)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [activeQ.id]: 'unmastered' }))
                      setShowExp((prev) => ({ ...prev, [activeQ.id]: true }))
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                      userAns === 'unmastered'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white border-slate-200 text-rose-700 hover:bg-rose-50'
                    }`}
                  >
                    ✕ 卡壳(需巩固)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowExp((prev) => ({ ...prev, [activeQ.id]: !isExpVisible }))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>{isExpVisible ? '收起题解' : '查看参考题解'}</span>
                </button>
              </div>
            </div>
          )}

          {/* 即时题解区（含双题解切换） */}
          {(isExpVisible || isAnswered) && (
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 animate-in fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Sparkles size={14} className="text-amber-500" />
                  <span>标准答案与完整解析</span>
                </div>
                {activeQ.answer && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                    参考答案：<MarkdownRenderer content={formatMathInline(activeQ.answer)} inline />
                  </span>
                )}
              </div>

              <SolutionToggle
                key={activeQ.id}
                explanation={activeQ.explanation}
                ownSolution={activeQ.ownSolution}
                steps={activeQ.steps}
                contentClassName="text-xs sm:text-[13.5px] text-slate-800 leading-[1.75] quiz-stem-scroll"
              />

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70">
                {onSaveToErrorBook && (
                  <button
                    type="button"
                    disabled={savingId === activeQ.id || savedIds[activeQ.id]}
                    onClick={handleSaveError}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                  >
                    <Save size={13} />
                    <span>
                      {savedIds[activeQ.id]
                        ? '已存入错题本 ✓'
                        : savingId === activeQ.id
                        ? '保存中...'
                        : '存入错题本'}
                    </span>
                  </button>
                )}

                {onAskAI && (
                  <button
                    type="button"
                    onClick={() => onAskAI(activeQ)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold cursor-pointer"
                  >
                    <Sparkles size={13} />
                    <span>追问 AI</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 底部翻页脚 */}
        <div className="px-4 sm:px-6 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            disabled={currentIdx <= 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>上一题</span>
          </button>

          <span className="text-xs font-mono font-bold text-slate-500 tabular-nums">
            {currentIdx + 1} / {questions.length}
          </span>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer shadow-xs"
            >
              <span>下一题</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer shadow-xs"
            >
              <CheckCircle2 size={14} />
              <span>完成连刷并返回原题</span>
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

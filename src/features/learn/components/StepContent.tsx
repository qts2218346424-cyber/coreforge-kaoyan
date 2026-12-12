import { useState } from 'react'
import { Check, ChevronDown, ExternalLink, Lightbulb, TriangleAlert, X } from 'lucide-react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'
import type { ExampleStep, LessonStep, MultipleQuiz, ObjectivesStep, QuizStep, ResourcesStep, SummaryStep } from '../../../data/courses'
import LessonFigure from './LessonFigure'

const KIND_LABEL: Record<LessonStep['kind'], string> = {
  objectives: '学习目标',
  explain: '讲解',
  figure: '图示',
  example: '例题',
  quiz: '小测',
  summary: '小结',
  resources: '延伸资源',
}

export function stepKindLabel(step: LessonStep) {
  return KIND_LABEL[step.kind]
}

function Md({ text, className = '' }: { text: string; className?: string }) {
  return <MarkdownRenderer content={text} className={`text-[15px] leading-7 text-slate-700 dark:text-slate-200 ${className}`} />
}

function ExampleView({ step }: { step: ExampleStep }) {
  const [shown, setShown] = useState(0)
  const done = shown >= step.steps.length
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700 px-4 py-3">
        <Md text={step.problem} />
      </div>
      {shown > 0 && (
        <ol className="space-y-3">
          {step.steps.slice(0, shown).map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1 h-6 w-6 shrink-0 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200 text-xs font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              <Md text={s} className="flex-1 min-w-0" />
            </li>
          ))}
        </ol>
      )}
      {done ? (
        step.answer ? (
          <div className="rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-500/10 px-4 py-3">
            <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-200 mb-1">结论</div>
            <Md text={step.answer} />
          </div>
        ) : null
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShown(n => n + 1)}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:text-indigo-700 transition-colors cursor-pointer"
          >
            <ChevronDown className="h-4 w-4" />
            {shown === 0 ? '先想一想，再看第 1 步' : `看第 ${shown + 1} 步`}
          </button>
          <button
            type="button"
            onClick={() => setShown(step.steps.length)}
            className="h-9 px-3 rounded-lg text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            直接看完整解答
          </button>
        </div>
      )}
    </div>
  )
}

function normalizeFill(s: string) {
  return s.replace(/\s+/g, '').toLowerCase()
}

function QuizView({ step, onResult }: { step: Exclude<QuizStep, MultipleQuiz>; onResult: (correct: boolean) => void }) {
  const [choice, setChoice] = useState<number | null>(null)
  const [fill, setFill] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const correct =
    step.mode === 'choice'
      ? choice === step.answer
      : step.accept.some(a => normalizeFill(a) === normalizeFill(fill))

  const submit = () => {
    if (submitted) return
    if (step.mode === 'choice' ? choice === null : !fill.trim()) return
    setSubmitted(true)
    onResult(correct)
  }

  const retry = () => {
    setSubmitted(false)
    setChoice(null)
    setFill('')
  }

  return (
    <div className="space-y-4">
      <Md text={step.question} />

      {step.mode === 'choice' ? (
        <div className="grid gap-2" role="radiogroup" aria-label="选项">
          {step.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i)
            const picked = choice === i
            const showRight = submitted && i === step.answer
            const showWrong = submitted && picked && i !== step.answer
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={picked}
                disabled={submitted}
                onClick={() => setChoice(i)}
                className={`flex items-start gap-3 text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer disabled:cursor-default ${
                  showRight
                    ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                    : showWrong
                      ? 'border-rose-300 bg-rose-50 dark:bg-rose-500/10'
                      : picked
                        ? 'border-indigo-400 bg-indigo-50/70 dark:bg-indigo-500/10'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <span
                  className={`mt-0.5 h-6 w-6 shrink-0 rounded-full border text-xs font-semibold flex items-center justify-center ${
                    picked || showRight ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'border-slate-300 text-slate-500'
                  }`}
                >
                  {showRight ? <Check className="h-3.5 w-3.5" /> : showWrong ? <X className="h-3.5 w-3.5" /> : letter}
                </span>
                <Md text={opt} className="flex-1 min-w-0 [&_p]:my-0" />
              </button>
            )
          })}
        </div>
      ) : (
        <input
          type="text"
          value={fill}
          disabled={submitted}
          onChange={e => setFill(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') submit()
          }}
          placeholder={step.placeholder || '输入答案'}
          aria-label="填写答案"
          autoComplete="off"
          spellCheck={false}
          className="w-full sm:w-80 h-11 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 font-mono text-[15px] text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
      )}

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          disabled={step.mode === 'choice' ? choice === null : !fill.trim()}
          className="h-9 px-5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          提交
        </button>
      ) : (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 ${
            correct
              ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
              : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'
          }`}
        >
          <div className={`text-sm font-semibold mb-1 ${correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {correct
              ? '回答正确'
              : step.mode === 'choice'
                ? `正确答案是 ${String.fromCharCode(65 + step.answer)}`
                : `参考答案：${step.accept[0]}`}
          </div>
          <Md text={step.explanation} />
          {!correct && (
            <button type="button" onClick={retry} className="mt-2 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline underline-offset-4 cursor-pointer">
              再试一次
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function MultipleQuizView({ step, onResult }: { step: MultipleQuiz; onResult: (correct: boolean) => void }) {
  const [picked, setPicked] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  const correct = picked.length === step.answers.length && step.answers.every(answer => picked.includes(answer))

  const toggle = (index: number) => {
    if (submitted) return
    setPicked(prev => prev.includes(index) ? prev.filter(item => item !== index) : [...prev, index])
  }
  const submit = () => {
    if (submitted || picked.length === 0) return
    setSubmitted(true)
    onResult(correct)
  }
  const retry = () => {
    setSubmitted(false)
    setPicked([])
  }

  return (
    <div className="space-y-4">
      <Md text={step.question} />
      <div className="grid gap-2" role="group" aria-label="多选选项">
        {step.options.map((opt, i) => {
          const letter = String.fromCharCode(65 + i)
          const isPicked = picked.includes(i)
          const showRight = submitted && step.answers.includes(i)
          const showWrong = submitted && isPicked && !step.answers.includes(i)
          return (
            <button
              key={i}
              type="button"
              aria-pressed={isPicked}
              disabled={submitted}
              onClick={() => toggle(i)}
              className={`flex items-start gap-3 text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer disabled:cursor-default ${
                showRight
                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                  : showWrong
                    ? 'border-rose-300 bg-rose-50 dark:bg-rose-500/10'
                    : isPicked
                      ? 'border-indigo-400 bg-indigo-50/70 dark:bg-indigo-500/10'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <span className={`mt-0.5 h-6 w-6 shrink-0 rounded-md border text-xs font-semibold flex items-center justify-center ${
                isPicked || showRight ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'border-slate-300 text-slate-500'
              }`}>
                {showRight ? <Check className="h-3.5 w-3.5" /> : showWrong ? <X className="h-3.5 w-3.5" /> : letter}
              </span>
              <Md text={opt} className="flex-1 min-w-0 [&_p]:my-0" />
            </button>
          )
        })}
      </div>
      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          disabled={picked.length === 0}
          className="h-9 px-5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          提交
        </button>
      ) : (
        <div role="status" className={`rounded-xl border px-4 py-3 ${correct ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10' : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'}`}>
          <div className={`text-sm font-semibold mb-1 ${correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {correct ? '回答正确' : `正确答案是 ${step.answers.map(answer => String.fromCharCode(65 + answer)).join('、')}`}
          </div>
          <Md text={step.explanation} />
          {!correct && (
            <button type="button" onClick={retry} className="mt-2 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline underline-offset-4 cursor-pointer">
              再试一次
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function SummaryView({ step }: { step: SummaryStep }) {
  return (
    <div className="space-y-4">
      <ul className="space-y-2.5">
        {step.points.map((p, i) => (
          <li key={i} className="flex gap-3">
            <Check className="mt-1.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
            <Md text={p} className="flex-1 min-w-0 [&_p]:my-0" />
          </li>
        ))}
      </ul>
      {step.body && <Md text={step.body} />}
    </div>
  )
}

function ObjectivesView({ step }: { step: ObjectivesStep }) {
  return (
    <ul className="space-y-3">
      {step.points.map((point, i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-1.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
          <Md text={point} className="flex-1 min-w-0 [&_p]:my-0" />
        </li>
      ))}
    </ul>
  )
}

function ResourcesView({ step }: { step: ResourcesStep }) {
  if (step.resources.length === 0) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">延伸免费资源整理中（待更新）。</p>
  }
  return (
    <ul className="space-y-3">
      {step.resources.map(resource => (
        <li key={resource.id} className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 min-w-0">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-1.5 text-[15px] font-semibold text-indigo-700 dark:text-indigo-300 hover:underline break-words"
          >
            <span className="break-words">{resource.name}</span>
            <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0" />
          </a>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="text-2xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{resource.language}</span>
            <span className="text-2xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 break-words">{resource.license}</span>
          </div>
          {resource.note && <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 break-words">{resource.note}</p>}
        </li>
      ))}
    </ul>
  )
}

export default function StepContent({ step, onQuizResult }: { step: LessonStep; onQuizResult: (stepId: string, correct: boolean) => void }) {
  switch (step.kind) {
    case 'objectives':
      return <ObjectivesView step={step} />
    case 'explain':
      return (
        <div className="space-y-4">
          <Md text={step.body} />
          {step.callout && (
            <div
              className={`flex gap-3 rounded-xl px-4 py-3 border ${
                step.callout.tone === 'warn'
                  ? 'border-amber-200 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              {step.callout.tone === 'warn' ? (
                <TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-amber-600" />
              ) : (
                <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-slate-500" />
              )}
              <Md text={step.callout.text} className="flex-1 min-w-0 [&_p]:my-0" />
            </div>
          )}
        </div>
      )
    case 'figure':
      return (
        <div className="space-y-3">
          <LessonFigure figure={step.figure} />
          {step.caption && <Md text={step.caption} className="text-slate-500 dark:text-slate-400" />}
          {step.body && <Md text={step.body} />}
        </div>
      )
    case 'example':
      return <ExampleView step={step} />
    case 'quiz':
      return step.mode === 'multiple'
        ? <MultipleQuizView step={step} onResult={correct => onQuizResult(step.id, correct)} />
        : <QuizView step={step} onResult={correct => onQuizResult(step.id, correct)} />
    case 'summary':
      return <SummaryView step={step} />
    case 'resources':
      return <ResourcesView step={step} />
  }
}

/** 把步骤转成纯文本，作为「问老师」的上下文 */
export function stepToPlainText(step: LessonStep): string {
  switch (step.kind) {
    case 'objectives':
      return step.points.map(point => `- ${point}`).join('\n')
    case 'explain':
      return [step.body, step.callout?.text].filter((part): part is string => Boolean(part)).join('\n\n')
    case 'figure': {
      const fig =
        step.figure.type === 'code'
          ? '```' + step.figure.lang + '\n' + step.figure.code + '\n```'
          : step.figure.type === 'array'
            ? `顺序存储示意：${step.figure.cells.join(' | ')}`
            : `链表示意：${step.figure.nodes.join(step.figure.doubly ? ' ⇄ ' : ' → ')}${step.figure.circular ? '（循环）' : ''}`
      return [fig, step.caption, step.body].filter((part): part is string => Boolean(part)).join('\n\n')
    }
    case 'example':
      return [`题目：${step.problem}`, ...step.steps.map((s, i) => `第 ${i + 1} 步：${s}`), step.answer ? `结论：${step.answer}` : null].filter((part): part is string => Boolean(part)).join('\n\n')
    case 'quiz':
      if (step.mode === 'choice') {
        return [step.question, ...step.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`), `答案：${String.fromCharCode(65 + step.answer)}`, `解析：${step.explanation}`].join('\n')
      }
      if (step.mode === 'multiple') {
        return [step.question, ...step.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`), `答案：${step.answers.map(answer => String.fromCharCode(65 + answer)).join('、')}`, `解析：${step.explanation}`].join('\n')
      }
      return [step.question, `参考答案：${step.accept[0]}`, `解析：${step.explanation}`].join('\n')
    case 'summary':
      return [...step.points.map(p => `- ${p}`), step.body].filter(Boolean).join('\n')
    case 'resources':
      return step.resources.map(r => `${r.name}\n${r.url}\n语言：${r.language}\n许可：${r.license}\n备注：${r.note}`).join('\n\n')
  }
}

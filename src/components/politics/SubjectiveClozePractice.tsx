import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Eye, EyeOff, RotateCcw, Sparkles } from 'lucide-react'
import { POLITICS_SUBJECTIVE_QUESTIONS } from '../../data/politicsBoosterData'

interface ClozeToken {
  kind: 'text' | 'blank'
  text: string
  blankIdx?: number
  keyword?: string
  aliases?: string[]
  hint?: string
  weight?: number
}

function buildClozeTokens(
  segments: Array<{ label: string; text: string }>,
  scoringPoints: Array<{ keyword: string; aliases?: string[]; hint: string; weight: number }>
): { paragraphs: Array<{ label: string; tokens: ClozeToken[] }>; totalBlanks: number } {
  const usedKeywords = new Set<string>()
  let blankCounter = 0

  const paragraphs = segments.map((seg) => {
    let parts: ClozeToken[] = [{ kind: 'text', text: seg.text }]

    for (const pt of scoringPoints) {
      if (usedKeywords.has(pt.keyword)) continue
      const candidates = [pt.keyword, ...(pt.aliases || [])].filter((k) => k.length >= 2)
      let matched = false

      const nextParts: ClozeToken[] = []
      for (const piece of parts) {
        if (piece.kind !== 'text' || matched) {
          nextParts.push(piece)
          continue
        }
        const hit = candidates.find((c) => piece.text.includes(c))
        if (!hit) {
          nextParts.push(piece)
          continue
        }
        const pos = piece.text.indexOf(hit)
        const before = piece.text.slice(0, pos)
        const after = piece.text.slice(pos + hit.length)
        if (before) nextParts.push({ kind: 'text', text: before })
        nextParts.push({
          kind: 'blank',
          text: hit,
          blankIdx: blankCounter++,
          keyword: pt.keyword,
          aliases: pt.aliases,
          hint: pt.hint,
          weight: pt.weight,
        })
        if (after) nextParts.push({ kind: 'text', text: after })
        usedKeywords.add(pt.keyword)
        matched = true
      }
      parts = nextParts
    }

    return { label: seg.label, tokens: parts }
  })

  return { paragraphs, totalBlanks: blankCounter }
}

function parseRealSubjYear(id: string): number | null {
  const m = id.match(/^real-subj-(\d{4})-\d+/)
  return m ? Number(m[1]) : null
}

interface SubjectiveClozePracticeProps {
  externalQuestionId?: string
}

export default function SubjectiveClozePractice({
  externalQuestionId,
}: SubjectiveClozePracticeProps) {
  const realYears = useMemo(() => {
    const set = new Set<number>()
    POLITICS_SUBJECTIVE_QUESTIONS.forEach((q) => {
      const y = parseRealSubjYear(q.id)
      if (y) set.add(y)
    })
    return Array.from(set).sort((a, b) => b - a)
  }, [])

  const [sourceGroup, setSourceGroup] = useState<'templates' | number>('templates')
  const [questionId, setQuestionId] = useState(POLITICS_SUBJECTIVE_QUESTIONS[0].id)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!externalQuestionId) return
    const y = parseRealSubjYear(externalQuestionId)
    setSourceGroup(y ?? 'templates')
    setQuestionId(externalQuestionId)
    setAnswers({})
    setRevealed(false)
  }, [externalQuestionId])

  const scopedQuestions = useMemo(() => {
    if (sourceGroup === 'templates') {
      return POLITICS_SUBJECTIVE_QUESTIONS.filter((q) => !parseRealSubjYear(q.id))
    }
    return POLITICS_SUBJECTIVE_QUESTIONS.filter(
      (q) => parseRealSubjYear(q.id) === sourceGroup
    )
  }, [sourceGroup])

  const current = useMemo(() => {
    return (
      scopedQuestions.find((q) => q.id === questionId) ||
      scopedQuestions[0] ||
      POLITICS_SUBJECTIVE_QUESTIONS[0]
    )
  }, [scopedQuestions, questionId])

  const { paragraphs, totalBlanks } = useMemo(
    () => buildClozeTokens(current.segments, current.scoringPoints),
    [current]
  )

  const stats = useMemo(() => {
    let correct = 0
    for (const p of paragraphs) {
      for (const tk of p.tokens) {
        if (tk.kind !== 'blank' || tk.blankIdx === undefined) continue
        const val = (answers[tk.blankIdx] || '').trim()
        const validSet = [tk.text, tk.keyword || '', ...(tk.aliases || [])].filter(Boolean)
        if (
          val &&
          validSet.some(
            (v) =>
              v === val ||
              (val.length >= 2 &&
                v.includes(val) &&
                val.length >= Math.floor(v.length * 0.7))
          )
        ) {
          correct++
        }
      }
    }
    return {
      correct,
      total: totalBlanks,
      pct: totalBlanks > 0 ? Math.round((correct / totalBlanks) * 100) : 0,
    }
  }, [paragraphs, answers, totalBlanks])

  const handleSwitchQuestion = (id: string) => {
    setQuestionId(id)
    setAnswers({})
    setRevealed(false)
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span>主观大题「官方采分关键词」挖空速记</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            不死记整段废话，只填阅卷给分的核心词眼，支持模板与 2017–2026 真题大题快速切换。
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-rose-500/12 text-rose-600 dark:text-rose-300 tabular-nums">
            踩分命中 {stats.correct}/{stats.total} ({stats.pct}%)
          </span>
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{revealed ? '遮住答案' : '看标准词'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAnswers({})
              setRevealed(false)
            }}
            className="min-h-[36px] px-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重默</span>
          </button>
        </div>
      </div>

      {/* 套卷来源分段控制（不再把 65 题硬塞一行） */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setSourceGroup('templates')
            setAnswers({})
            setRevealed(false)
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
            sourceGroup === 'templates'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          冲刺必背模板 (15)
        </button>

        <select
          value={typeof sourceGroup === 'number' ? sourceGroup : ''}
          onChange={(e) => {
            const val = e.target.value
            if (!val) return
            setSourceGroup(Number(val))
            setAnswers({})
            setRevealed(false)
          }}
          className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
            typeof sourceGroup === 'number'
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          <option value="">切换 2017–2026 真题年份...</option>
          {realYears.map((y) => (
            <option key={y} value={y} className="text-slate-900 bg-white">
              {y} 年考研政治真题大题 (34–38)
            </option>
          ))}
        </select>
      </div>

      {/* 当前分组下的第 34-38 题简洁切换 */}
      <div className="flex flex-wrap gap-1.5">
        {scopedQuestions.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => handleSwitchQuestion(q.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              q.id === current.id
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300 hover:border-rose-300'
            }`}
          >
            {q.questionNo} · {q.topicBadge}
          </button>
        ))}
      </div>

      {/* 设问 */}
      <div className="rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 p-3 space-y-1">
        <div className="text-xs font-extrabold text-slate-900 dark:text-zinc-100">
          {current.title}
        </div>
        {current.subQuestions.map((sq, i) => (
          <div key={i} className="text-xs text-slate-600 dark:text-zinc-300">
            {sq}
          </div>
        ))}
      </div>

      {/* 挖空段落 */}
      <div className="space-y-3">
        {paragraphs.map((para, pIdx) => (
          <div
            key={pIdx}
            className="rounded-xl border border-slate-200/80 dark:border-white/10 p-3.5 space-y-2"
          >
            <div className="text-xs font-extrabold text-slate-700 dark:text-zinc-200">
              {para.label}
            </div>
            <div className="text-sm leading-8 text-slate-800 dark:text-zinc-200">
              {para.tokens.map((tk, tIdx) => {
                if (tk.kind === 'text') return <span key={tIdx}>{tk.text}</span>
                const bIdx = tk.blankIdx ?? 0
                const val = (answers[bIdx] || '').trim()
                const validSet = [tk.text, tk.keyword || '', ...(tk.aliases || [])].filter(
                  Boolean
                )
                const isOk = Boolean(
                  val &&
                    validSet.some(
                      (v) =>
                        v === val ||
                        (val.length >= 2 &&
                          v.includes(val) &&
                          val.length >= Math.floor(v.length * 0.7))
                    )
                )
                return (
                  <span key={tIdx} className="inline-flex items-center mx-1 align-baseline">
                    <input
                      type="text"
                      value={revealed ? tk.text : answers[bIdx] || ''}
                      readOnly={revealed}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [bIdx]: e.target.value }))
                      }
                      placeholder={`填关键词 (${tk.text.length}字)`}
                      style={{
                        width: `${Math.max(110, Math.min(240, tk.text.length * 16 + 28))}px`,
                      }}
                      className={`h-8 px-2 rounded-lg border text-xs font-bold text-center focus:outline-none transition-all ${
                        revealed
                          ? 'bg-amber-50 dark:bg-amber-500/20 border-amber-400 text-amber-800 dark:text-amber-200'
                          : isOk
                          ? 'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-50/50 dark:bg-white/[0.06] border-rose-300 dark:border-white/20 text-slate-900 dark:text-zinc-100'
                      }`}
                    />
                    {isOk && !revealed && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-1 shrink-0" />
                    )}
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
        阅卷组长提示：{current.examinerTip}
      </div>
    </div>
  )
}

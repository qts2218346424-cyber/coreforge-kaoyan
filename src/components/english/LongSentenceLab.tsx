import { useMemo, useState } from 'react'
import { BookOpen, CheckCircle2, Sparkles, Wand2, XCircle } from 'lucide-react'
import {
  ENGLISH_LONG_SENTENCES,
  ROLE_STYLE_MAP,
  analyzeLongSentenceLocally,
} from '../../data/englishLongSentences'

export default function LongSentenceLab() {
  const [selectedId, setSelectedId] = useState(ENGLISH_LONG_SENTENCES[0].id)
  const [showTranslation, setShowTranslation] = useState(true)
  const [quizChoice, setQuizChoice] = useState<number | null>(null)
  const [customInput, setCustomInput] = useState('')
  const [customResult, setCustomResult] = useState<ReturnType<typeof analyzeLongSentenceLocally> | null>(null)

  const current = useMemo(
    () => ENGLISH_LONG_SENTENCES.find((s) => s.id === selectedId) || ENGLISH_LONG_SENTENCES[0],
    [selectedId]
  )

  const handleSelectSentence = (id: string) => {
    setSelectedId(id)
    setQuizChoice(null)
  }

  const handleAnalyzeCustom = () => {
    setCustomResult(analyzeLongSentenceLocally(customInput))
  }

  return (
    <div className="space-y-5">
      {/* 1. 真题长难句库 */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>真题长难句拆解训练（主干 / 从句 / 修饰分层）</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              先切掉从句与介词修饰，3 秒锁定主谓宾主干，告别“单词都认识但句子看不懂”。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            className="self-start sm:self-auto px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-700 dark:text-zinc-200"
          >
            {showTranslation ? '隐藏参考译文' : '显示参考译文'}
          </button>
        </div>

        {/* 句库选择 */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ENGLISH_LONG_SENTENCES.map((item) => {
            const active = item.id === current.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSentence(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300'
                }`}
              >
                {item.exam} · {item.year}
              </button>
            )
          })}
        </div>

        {/* 图例 */}
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(ROLE_STYLE_MAP).map(([role, meta]) => (
            <span key={role} className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${meta.cls}`}>
              {meta.tag}
            </span>
          ))}
        </div>

        {/* 分块高亮展示 */}
        <div className="rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 p-4 space-y-3">
          <div className="flex flex-wrap gap-2 leading-relaxed">
            {current.chunks.map((chunk, idx) => {
              const st = ROLE_STYLE_MAP[chunk.role]
              return (
                <div key={idx} className={`rounded-xl border px-2.5 py-1.5 ${st.cls}`}>
                  <div className="text-[10px] font-bold opacity-80">{chunk.label}</div>
                  <div className="text-sm font-semibold">{chunk.text}</div>
                </div>
              )
            })}
          </div>

          <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 space-y-1.5">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
              核心主干：{current.backbone}
            </div>
            {showTranslation && (
              <div className="text-xs text-slate-600 dark:text-zinc-300">
                参考译文：{current.translation}
              </div>
            )}
            <ul className="text-xs text-slate-500 dark:text-zinc-400 list-disc pl-4 space-y-0.5">
              {current.grammarNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 找主干微测 */}
        <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/50 dark:bg-indigo-500/10 p-3.5 space-y-2.5">
          <div className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>快速自测：{current.quizPrompt}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {current.quizOptions.map((opt, idx) => {
              const picked = quizChoice === idx
              const isRight = idx === current.quizAnswerIdx
              const answered = quizChoice !== null
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuizChoice(idx)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all ${
                    !answered
                      ? 'bg-white dark:bg-[#161922] border-slate-200 dark:border-white/15 hover:border-indigo-300'
                      : isRight
                      ? 'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                      : picked
                      ? 'bg-rose-50 dark:bg-rose-500/20 border-rose-400 text-rose-800 dark:text-rose-200'
                      : 'bg-white/60 dark:bg-white/[0.02] border-slate-200/60 opacity-60'
                  }`}
                >
                  <span>{opt}</span>
                  {answered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {answered && picked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2. 自定义长难句粘贴即时拆解 */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 space-y-3">
        <div className="text-sm font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-amber-500" />
          <span>粘贴任意真题长难句 · 即时断句拆解（支持离线）</span>
        </div>
        <textarea
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          rows={3}
          placeholder="粘贴你在阅读中卡壳的长难句（例如：Although the policy has sparked heated debate...）"
          className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#161922] p-3 text-sm text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
        <button
          type="button"
          onClick={handleAnalyzeCustom}
          className="min-h-[40px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold"
        >
          立即断句拆解
        </button>

        {customResult && customResult.segments.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-xl px-3 py-2">
              {customResult.tip}
            </div>
            <div className="flex flex-wrap gap-2">
              {customResult.segments.map((seg, i) => (
                <div
                  key={i}
                  className={`rounded-xl border px-3 py-2 text-xs ${
                    seg.type === 'clause'
                      ? 'bg-violet-50 dark:bg-violet-500/15 border-violet-300 dark:border-violet-500/30 text-violet-900 dark:text-violet-200'
                      : seg.type === 'prep'
                      ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/30 text-amber-900 dark:text-amber-200'
                      : 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                  }`}
                >
                  <div className="text-[10px] font-bold opacity-75">{seg.note}</div>
                  <div className="font-semibold mt-0.5">{seg.text}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

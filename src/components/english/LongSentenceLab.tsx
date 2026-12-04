import { useMemo, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  Search,
  Shuffle,
  Sparkles,
  Wand2,
  XCircle,
} from 'lucide-react'
import {
  ENGLISH_LONG_SENTENCES,
  ROLE_STYLE_MAP,
  analyzeLongSentenceLocally,
} from '../../data/englishLongSentences'
import WordLookupPopover, { useEnglishWordLookup } from './WordLookupPopover'

type SourceFilter = 'all' | 'partC' | 'translation' | 'reading'

export default function LongSentenceLab() {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all')
  const [yearFilter, setYearFilter] = useState<string>('all')
  const [searchKw, setSearchKw] = useState('')
  const [selectedId, setSelectedId] = useState(ENGLISH_LONG_SENTENCES[0].id)
  const [showTranslation, setShowTranslation] = useState(false)
  const [userDraftZh, setUserDraftZh] = useState('')
  const [quizChoice, setQuizChoice] = useState<number | null>(null)
  const [customInput, setCustomInput] = useState('')
  const [customResult, setCustomResult] = useState<ReturnType<typeof analyzeLongSentenceLocally> | null>(null)

  const {
    lookupState,
    closeLookup,
    handleWordLookupClick,
    handleWordLookupDoubleClick,
  } = useEnglishWordLookup()

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(ENGLISH_LONG_SENTENCES.map((s) => s.yearNum)))
    return years.sort((a, b) => b - a)
  }, [])

  const sourceCounts = useMemo(() => {
    const counts = { all: ENGLISH_LONG_SENTENCES.length, partC: 0, translation: 0, reading: 0 }
    for (const item of ENGLISH_LONG_SENTENCES) {
      counts[item.sourceType]++
    }
    return counts
  }, [])

  const filteredSentences = useMemo(() => {
    const kw = searchKw.trim().toLowerCase()
    return ENGLISH_LONG_SENTENCES.filter((item) => {
      if (sourceFilter !== 'all' && item.sourceType !== sourceFilter) return false
      if (yearFilter === 'recent5' && item.yearNum < 2022) return false
      if (yearFilter !== 'all' && yearFilter !== 'recent5' && item.yearNum !== Number(yearFilter)) {
        return false
      }
      if (kw) {
        const hay = `${item.sourceLabel} ${item.sentence} ${item.translation} ${item.keyPoints.join(' ')} ${item.grammarNotes.join(' ')}`.toLowerCase()
        if (!hay.includes(kw)) return false
      }
      return true
    })
  }, [sourceFilter, yearFilter, searchKw])

  const currentIdx = useMemo(() => {
    if (filteredSentences.length === 0) return -1
    const idx = filteredSentences.findIndex((s) => s.id === selectedId)
    return idx >= 0 ? idx : 0
  }, [filteredSentences, selectedId])

  const current = useMemo(() => {
    if (filteredSentences.length === 0) return ENGLISH_LONG_SENTENCES[0]
    return filteredSentences[currentIdx >= 0 ? currentIdx : 0]
  }, [filteredSentences, currentIdx])

  const handleSelectSentence = (id: string) => {
    setSelectedId(id)
    setQuizChoice(null)
    setUserDraftZh('')
    setShowTranslation(false)
  }

  const handlePickRandom = () => {
    const pool = filteredSentences.length > 0 ? filteredSentences : ENGLISH_LONG_SENTENCES
    if (pool.length <= 1) return
    const next = pool[Math.floor(Math.random() * pool.length)]
    handleSelectSentence(next.id)
  }

  const handleStep = (delta: -1 | 1) => {
    if (filteredSentences.length === 0) return
    const nextIdx = (currentIdx + delta + filteredSentences.length) % filteredSentences.length
    handleSelectSentence(filteredSentences[nextIdx].id)
  }

  const handleAnalyzeCustom = () => {
    setCustomResult(analyzeLongSentenceLocally(customInput))
  }

  return (
    <div
      className="space-y-5"
      onClick={handleWordLookupClick}
      onDoubleClick={handleWordLookupDoubleClick}
    >
      <WordLookupPopover state={lookupState} onClose={closeLookup} />

      {/* 1. 20年真题长难句库与多维筛选 */}
      <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>20 年考研真题长难句精拆实验室（2007–2026）</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              已直连全部 {sourceCounts.all} 句真题长难句与英译汉精校解析（点击任意英文单词可即点即查）。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePickRandom}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>随机抽练</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
            >
              {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showTranslation ? '隐藏译文与解析' : '对照参考译文'}</span>
            </button>
          </div>
        </div>

        {/* 筛选控制条 */}
        <div className="p-3 rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-bold text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                <span>真题来源:</span>
              </span>
              {(
                [
                  { id: 'all', label: `全部真题 (${sourceCounts.all})` },
                  { id: 'partC', label: `英一 Part C 划线句 (${sourceCounts.partC})` },
                  { id: 'translation', label: `英二 翻译长段 (${sourceCounts.translation})` },
                  { id: 'reading', label: `阅读精析示范 (${sourceCounts.reading})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSourceFilter(tab.id)
                    setQuizChoice(null)
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    sourceFilter === tab.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white dark:bg-[#181b22] text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-white/10 hover:border-emerald-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={yearFilter}
                onChange={(e) => {
                  setYearFilter(e.target.value)
                  setQuizChoice(null)
                }}
                className="h-8 px-2.5 rounded-xl bg-white dark:bg-[#181b22] border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-700 dark:text-zinc-200 outline-none focus:border-emerald-500"
              >
                <option value="all">全部年份 (2007–2026)</option>
                <option value="recent5">近 5 年高频真题 (2022–2026)</option>
                {availableYears.map((y) => (
                  <option key={y} value={String(y)}>
                    {y} 年真题
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchKw}
                  onChange={(e) => setSearchKw(e.target.value)}
                  placeholder="搜语法/单词（如 定语从句）"
                  className="h-8 pl-8 pr-3 rounded-xl bg-white dark:bg-[#181b22] border border-slate-200 dark:border-white/15 text-xs text-slate-700 dark:text-zinc-200 outline-none focus:border-emerald-500 w-44 sm:w-52"
                />
              </div>
            </div>
          </div>

          {/* 命中句库快捷滚动列表 */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={filteredSentences.length <= 1}
              className="p-1.5 rounded-xl bg-white dark:bg-[#181b22] border border-slate-200 dark:border-white/15 text-slate-600 dark:text-zinc-300 disabled:opacity-40 cursor-pointer shrink-0"
              title="上一句"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1">
              {filteredSentences.slice(0, 40).map((item) => {
                const active = item.id === current.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSentence(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-white dark:bg-[#181b22] border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300 hover:border-emerald-300'
                    }`}
                  >
                    {item.exam} · {item.year}
                  </button>
                )
              })}
              {filteredSentences.length > 40 && (
                <span className="px-2.5 py-1.5 text-2xs text-slate-400 whitespace-nowrap self-center">
                  （筛选年份可精准定位其余 {filteredSentences.length - 40} 句）
                </span>
              )}
              {filteredSentences.length === 0 && (
                <span className="text-xs text-slate-400 px-2 py-1">
                  未找到符合条件的真题长难句，请放宽年份或搜索词。
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={filteredSentences.length <= 1}
              className="p-1.5 rounded-xl bg-white dark:bg-[#181b22] border border-slate-200 dark:border-white/15 text-slate-600 dark:text-zinc-300 disabled:opacity-40 cursor-pointer shrink-0"
              title="下一句"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 当前真题句元信息 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-black">
              {current.sourceLabel}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200/70 dark:border-amber-800 text-2xs font-bold text-amber-800 dark:text-amber-300">
              难度：{current.difficulty}
            </span>
            {current.keyPoints.slice(0, 4).map((kp) => (
              <span
                key={kp}
                className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-2xs font-semibold text-indigo-700 dark:text-indigo-300"
              >
                #{kp}
              </span>
            ))}
          </div>

          <span className="text-2xs font-mono text-slate-400">
            第 {currentIdx >= 0 ? currentIdx + 1 : 1} / {Math.max(filteredSentences.length, 1)} 句
          </span>
        </div>

        {/* 原句整句阅读框（即点即查） */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-white/15 font-serif text-base sm:text-[17px] leading-[1.9] text-slate-900 dark:text-zinc-100 select-text shadow-xs">
          {current.sentence}
        </div>

        {/* 图例与分块高亮拆解 */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(ROLE_STYLE_MAP).map(([role, meta]) => (
                <span key={role} className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${meta.cls}`}>
                  {meta.tag}
                </span>
              ))}
            </div>
            <span className="text-2xs text-slate-400">句法色块切分 · 先撇去紫/琥珀色从句修饰</span>
          </div>

          <div className="rounded-2xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 p-4 space-y-3">
            <div className="flex flex-wrap gap-2 leading-relaxed">
              {current.chunks.map((chunk, idx) => {
                const st = ROLE_STYLE_MAP[chunk.role]
                return (
                  <div key={idx} className={`rounded-xl border px-2.5 py-1.5 ${st.cls}`}>
                    <div className="text-[10px] font-bold opacity-80">{chunk.label}</div>
                    <div className="text-sm font-serif font-semibold">{chunk.text}</div>
                  </div>
                )
              })}
            </div>

            <div className="pt-2.5 border-t border-slate-200/70 dark:border-white/10 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              核心主干线索：{current.backbone}
            </div>
          </div>
        </div>

        {/* 考生手译自练 + 参考译文与名师解析对照 */}
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black text-slate-800 dark:text-zinc-200">
              ✍️ 先尝试自己口译或写出中文译文，再核对参考答案：
            </span>
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-all"
            >
              {showTranslation ? '收起答案解析' : '查看参考译文与拆解'}
            </button>
          </div>

          <textarea
            value={userDraftZh}
            onChange={(e) => setUserDraftZh(e.target.value)}
            rows={2}
            placeholder="在这里写下你的试译，锻炼真题英译汉输出能力..."
            className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#161922] p-3 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />

          {showTranslation && (
            <div className="space-y-3 pt-1 animate-fade-in">
              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
                <div className="font-black text-emerald-800 dark:text-emerald-300 mb-1">
                  ✅ 参考译文：
                </div>
                <p className="whitespace-pre-wrap">{current.translation}</p>
              </div>

              {current.explanation && (
                <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/60 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                  <div className="font-black mb-1">💡 考点与句式深度点拨：</div>
                  <p>{current.explanation}</p>
                </div>
              )}

              {current.grammarNotes.length > 0 && (
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#161922] border border-slate-200/80 dark:border-white/10">
                  <div className="text-xs font-bold text-slate-800 dark:text-zinc-200 mb-1.5">
                    🪜 逐块拆解步骤：
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-zinc-300 list-disc pl-4 space-y-1">
                    {current.grammarNotes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 可选找主干微测（阅读经典示范句自带） */}
        {current.quizPrompt && current.quizOptions && typeof current.quizAnswerIdx === 'number' && (
          <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/50 dark:bg-indigo-500/10 p-3.5 space-y-2.5">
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
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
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
        )}
      </div>

      {/* 2. 自定义长难句粘贴即时拆解 */}
      <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="text-sm font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-amber-500" />
          <span>粘贴任意真题/外刊长难句 · 即时断句拆解（支持离线）</span>
        </div>
        <textarea
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          rows={3}
          placeholder="粘贴你在阅读或模拟题中卡壳的长难句（例如：Although the policy has sparked heated debate...）"
          className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#161922] p-3 text-sm text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
        <button
          type="button"
          onClick={handleAnalyzeCustom}
          className="min-h-[40px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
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
                  <div className="font-serif font-semibold mt-0.5">{seg.text}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

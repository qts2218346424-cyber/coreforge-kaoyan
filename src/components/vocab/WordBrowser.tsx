import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  TrendingUp,
  BookOpen,
  Circle,
  Volume2,
  Loader2,
  ChevronDown,
  ChevronUp,
  Star,
  Calendar,
  BookMarked,
} from 'lucide-react'
import {
  api,
  type VocabBrowseData,
  type VocabBrowseItem,
  type VocabWordbookSummary,
} from '../../services/api'
import WarmButton from '../ui/WarmButton'
import { getWordExamCount } from '../../utils/vocabFrequency'
import WordbookAssignPopover from './WordbookAssignPopover'

type SortKey = 'examCount' | 'recentYear' | 'alpha' | 'unit' | 'reviews'
const sortLabels: Record<SortKey, string> = {
  examCount: '真题考频',
  recentYear: '真题年份(新→旧)',
  alpha: '字母 A-Z',
  unit: 'Unit 单元',
  reviews: '复习次数',
}

const freqColor: Record<string, string> = {
  高频: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800',
  中频: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800',
  低频: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
}

function StatusIcon({ item }: { item: VocabBrowseItem }) {
  const p = item.progress
  if (!p) return <Circle size={13} className="text-slate-300" />
  if (p.status === 'mastered' || p.status === 'ignored' || p.reviews >= 5) {
    return <Check size={13} className="text-emerald-600" />
  }
  if (p.reviews > 0) return <TrendingUp size={13} className="text-indigo-500" />
  return <BookOpen size={13} className="text-amber-500" />
}

function statusLabel(item: VocabBrowseItem) {
  const p = item.progress
  if (!p) return '未学'
  if (p.status === 'mastered' || p.status === 'ignored' || p.reviews >= 5) return '已掌握'
  if (p.reviews > 0) return '复习中'
  return '待复习'
}

export default function WordBrowser() {
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [unit, setUnit] = useState(0)
  const [year, setYear] = useState(0)
  const [sourceBook, setSourceBook] = useState('')
  const [bookId, setBookId] = useState('')
  const [wordbooks, setWordbooks] = useState<VocabWordbookSummary[]>([])
  const [assignTarget, setAssignTarget] = useState<VocabBrowseItem | null>(null)
  const [frequency, setFrequency] = useState('')
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState<SortKey>('examCount')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<VocabBrowseData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [addingBatch, setAddingBatch] = useState(false)
  const [addedWords, setAddedWords] = useState<Set<string>>(new Set())
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const size = 50

  useEffect(() => {
    debounceRef.current = setTimeout(() => setDebounced(search), 300)
    return () => {
      if (debounceRef.current !== null) clearTimeout(debounceRef.current)
    }
  }, [search])

  useEffect(() => {
    setPage(1)
  }, [debounced, unit, year, sourceBook, bookId, frequency, status, sort])

  const loadWordbooks = useCallback(async () => {
    try {
      const res = await api.getVocabWordbooks()
      setWordbooks(
        (res.wordbooks || []).map((b) => ({
          id: b.id,
          name: b.name,
          description: b.description,
          color: b.color,
          wordCount: b.wordCount,
          masteredCount: b.masteredCount,
          isDefault: b.isDefault,
        }))
      )
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    loadWordbooks()
  }, [loadWordbooks])

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await api.getAllVocab({
        page,
        size,
        sort,
        ...(unit && { unit }),
        ...(year && { year }),
        ...(sourceBook && { sourceBook }),
        ...(bookId && { bookId }),
        ...(frequency && { frequency }),
        ...(status && { status }),
        ...(debounced && { search: debounced }),
      })
      setData(result)
    } catch (e: any) {
      setError(e?.message || '加载失败')
    } finally {
      setLoading(false)
    }
  }, [page, debounced, unit, year, sourceBook, bookId, frequency, status, sort])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const speakWord = (word: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(word)
    u.lang = 'en-US'
    window.speechSynthesis.speak(u)
  }

  const addWord = async (item: VocabBrowseItem) => {
    try {
      await api.addVocabulary([
        { word: item.word, definition: item.definition, phonetic: item.phonetic, example: item.example },
      ])
      setAddedWords((prev) => new Set(prev).add(item.word))
      fetchData()
    } catch {
      /* silent */
    }
  }

  const batchAdd = async () => {
    if (!data?.words.length) return
    setAddingBatch(true)
    try {
      const items = data.words.map((w) => ({
        word: w.word,
        definition: w.definition,
        phonetic: w.phonetic,
        example: w.example,
      }))
      await api.addVocabulary(items)
      setAddedWords((prev) => {
        const next = new Set(prev)
        data.words.forEach((w) => next.add(w.word))
        return next
      })
      fetchData()
    } catch {
      /* silent */
    } finally {
      setAddingBatch(false)
    }
  }

  const totalPages = data ? Math.ceil(data.total / size) : 0
  const stats = data?.stats

  return (
    <div className="space-y-4 font-sans">
      <WordbookAssignPopover
        word={assignTarget?.word || null}
        initialBookIds={assignTarget?.bookIds || []}
        wordbooks={wordbooks}
        onClose={() => setAssignTarget(null)}
        onAssigned={() => {
          loadWordbooks()
          fetchData()
        }}
      />

      {/* 汇总状态胶囊 */}
      {stats && (
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
            词库总计 <b>{stats.total}</b> 词
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold">
            已掌握 <b>{stats.mastered}</b>
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
            复习中 <b>{stats.learning}</b>
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-semibold">
            待复习 <b>{stats.newWords}</b>
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            未学 <b>{stats.notAdded}</b>
          </span>
        </div>
      )}

      {/* 搜索框 */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索单词、释义、真题熟词僻义或真题年份（如 2024）..."
          className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      {/* 多维筛选条 */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter size={14} className="text-slate-400 shrink-0" />

        {/* 真题年份筛选 */}
        {data?.years && data.years.length > 0 && (
          <div className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800 rounded-lg text-xs">
            <Calendar size={12} className="text-amber-600 dark:text-amber-400 shrink-0" />
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="bg-transparent font-bold text-amber-900 dark:text-amber-200 outline-none cursor-pointer"
            >
              <option value={0}>全部真题年份</option>
              {data.years.map((y) => (
                <option key={y} value={y}>
                  {y} 年真题词
                </option>
              ))}
            </select>
          </div>
        )}

        {/* 词书来源筛选 */}
        {data?.sources && data.sources.length > 1 && (
          <select
            value={sourceBook}
            onChange={(e) => setSourceBook(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="">全部词书分册</option>
            {data.sources.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        )}

        {/* 我的单词本过滤 */}
        {wordbooks.length > 0 && (
          <select
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="">全部单词本（不限）</option>
            {wordbooks.map((wb) => (
              <option key={wb.id} value={wb.id}>
                📒 {wb.name} ({wb.wordCount})
              </option>
            ))}
          </select>
        )}

        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
          className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
        >
          <option value="">全部词频</option>
          <option value="高频">高频</option>
          <option value="中频">中频</option>
          <option value="低频">低频</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
        >
          <option value="">全部状态</option>
          <option value="mastered">已掌握</option>
          <option value="learning">复习中</option>
          <option value="new">待复习</option>
          <option value="notAdded">未学</option>
        </select>

        <select
          value={unit}
          onChange={(e) => setUnit(Number(e.target.value))}
          className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
        >
          <option value={0}>全部 Unit</option>
          {(data?.units || Array.from({ length: 40 }, (_, i) => i + 1)).map((u) => (
            <option key={u} value={u}>
              Unit {u}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
        >
          {Object.entries(sortLabels).map(([k, v]) => (
            <option key={k} value={k}>
              排序: {v}
            </option>
          ))}
        </select>

        <div className="ml-auto">
          <WarmButton
            variant="secondary"
            size="sm"
            onClick={batchAdd}
            disabled={addingBatch || !data?.words.length}
          >
            {addingBatch ? (
              <Loader2 size={14} className="animate-spin inline mr-1" />
            ) : (
              <Plus size={14} className="inline mr-1" />
            )}
            本页加入复习队列
          </WarmButton>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs">
          {error}
        </div>
      )}

      {/* 单词列表 */}
      <div className="space-y-2">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-indigo-500" />
          </div>
        ) : data?.words.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">没有找到匹配的单词</div>
        ) : (
          data?.words.map((item) => {
            const isExpanded = expanded === item.word
            const isAdded = addedWords.has(item.word) || item.progress !== null
            const examYears = item.examYears && item.examYears.length > 0 ? item.examYears : []
            const examCount = item.examCount || (examYears.length > 0 ? examYears.length : getWordExamCount(item as any))

            return (
              <div
                key={item.word}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl transition-all"
              >
                <div
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition-colors"
                  onClick={() => setExpanded(isExpanded ? null : item.word)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                        {item.word}
                      </span>
                      {item.partOfSpeech && (
                        <span className="text-[11px] font-mono text-slate-500">
                          {item.partOfSpeech}
                        </span>
                      )}
                      {item.phonetic && (
                        <span className="text-xs text-slate-400 font-mono">{item.phonetic}</span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          speakWord(item.word)
                        }}
                        className="text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                        title="发音"
                      >
                        <Volume2 size={13} />
                      </button>

                      {freqColor[item.frequency] && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${freqColor[item.frequency]}`}>
                          {item.frequency}
                        </span>
                      )}

                      {examYears.length > 0 ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800">
                          真题: {examYears.slice(0, 4).join(' / ')}
                          {examYears.length > 4 ? ` +${examYears.length - 4}` : ''}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
                          真题 {examCount} 次
                        </span>
                      )}

                      {item.sourceBook && item.sourceBook !== '内置大纲词库' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800">
                          {item.sourceBook}
                        </span>
                      )}

                      <StatusIcon item={item} />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {item.definition}
                      {item.examMeaning ? ` · 【考点义】${item.examMeaning}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setAssignTarget(item)
                      }}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        item.bookIds && item.bookIds.length > 0
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600'
                      }`}
                      title="收藏到指定单词本"
                    >
                      <BookMarked size={12} />
                      <span>
                        {item.bookIds && item.bookIds.length > 0 ? `${item.bookIds.length}本` : '存词本'}
                      </span>
                    </button>

                    {!isAdded ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          addWord(item)
                        }}
                        className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                        title="加入今日学习/复习队列"
                      >
                        <Plus size={15} />
                      </button>
                    ) : (
                      <Check size={15} className="text-emerald-600" />
                    )}
                    {isExpanded ? (
                      <ChevronUp size={16} className="text-slate-400" />
                    ) : (
                      <ChevronDown size={16} className="text-slate-400" />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                    <p className="text-sm text-slate-800 dark:text-slate-100 font-medium leading-relaxed">
                      {item.definition}
                    </p>
                    {item.examMeaning && (
                      <div className="p-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800 text-rose-800 dark:text-rose-200">
                        <span className="font-bold">⚡ 真题熟词僻义 / 考点义：</span>
                        <span>{item.examMeaning}</span>
                      </div>
                    )}
                    {examYears.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-slate-400">历年真题出现年份：</span>
                        {examYears.map((y) => (
                          <span
                            key={y}
                            className="px-2 py-0.5 rounded bg-amber-100/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-mono font-bold"
                          >
                            {y}
                          </span>
                        ))}
                      </div>
                    )}
                    {item.examAppearances && item.examAppearances.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-slate-400">真题篇章出处：</span>
                        {item.examAppearances.map((app) => (
                          <span
                            key={app}
                            className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    )}
                    {item.example && (
                      <div className="bg-slate-50 dark:bg-slate-800/70 rounded-lg p-3 space-y-1">
                        <p className="text-xs text-slate-800 dark:text-slate-200 font-serif italic">
                          {item.example}
                        </p>
                        {item.exampleCn && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">{item.exampleCn}</p>
                        )}
                      </div>
                    )}
                    {item.roots && (
                      <div className="flex items-start gap-2 text-xs">
                        <Star size={13} className="text-amber-500 mt-0.5 shrink-0" />
                        <div>
                          <span className="text-slate-400">词根：</span>
                          <span className="text-slate-700 dark:text-slate-200 font-mono">{item.roots}</span>
                        </div>
                      </div>
                    )}
                    {item.synonyms && (
                      <div className="flex items-start gap-2 text-xs">
                        <BookOpen size={13} className="text-emerald-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="text-slate-400">同义替换：</span>
                          <span className="text-slate-700 dark:text-slate-200 font-mono">{item.synonyms}</span>
                        </div>
                      </div>
                    )}
                    {item.progress && (
                      <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 pt-1">
                        <span>状态: {statusLabel(item)}</span>
                        <span>累计复习: {item.progress.reviews} 次</span>
                        {item.progress.nextReview && <span>下次复习: {item.progress.nextReview}</span>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <WarmButton
            variant="ghost"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft size={16} /> 上一页
          </WarmButton>
          <span className="text-xs text-slate-500 min-w-[80px] text-center font-mono">
            第 {page} / {totalPages} 页
          </span>
          <WarmButton
            variant="ghost"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            下一页 <ChevronRight size={16} />
          </WarmButton>
        </div>
      )}

      {data && (
        <p className="text-center text-[11px] text-slate-400">
          显示第 {data.total === 0 ? 0 : (page - 1) * size + 1}-{Math.min(page * size, data.total)} 条，共 {data.total} 条
        </p>
      )}
    </div>
  )
}

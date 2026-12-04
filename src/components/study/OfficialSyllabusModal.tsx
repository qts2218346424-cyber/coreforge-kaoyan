import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  Network,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { api, type OfficialSyllabus2027Response, type OfficialSyllabusDoc } from '../../services/api'
import { useThemeStyle } from '../../hooks/useThemeStyle'

interface OfficialSyllabusModalProps {
  open: boolean
  onClose: () => void
  defaultScope?: 'cs_408' | 'math_1'
}

export function OfficialSyllabusModal({
  open,
  onClose,
  defaultScope = 'cs_408',
}: OfficialSyllabusModalProps) {
  const { isDark, isEyecare, isMinimal } = useThemeStyle()
  const [activeScope, setActiveScope] = useState<'cs_408' | 'math_1'>(defaultScope)
  const [data, setData] = useState<OfficialSyllabus2027Response | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setActiveScope(defaultScope)
  }, [defaultScope, open])

  useEffect(() => {
    if (!open || data) return
    let cancelled = false
    setLoading(true)
    setError(null)
    api
      .getOfficialSyllabus2027()
      .then((res) => {
        if (cancelled) return
        setData(res)
      })
      .catch((err: unknown) => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : '加载 2027 官方考纲失败')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [open, data])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const currentDoc: OfficialSyllabusDoc | null = useMemo(() => {
    if (!data?.docs) return null
    return data.docs[activeScope] || null
  }, [data, activeScope])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredSubjects = useMemo(() => {
    if (!currentDoc) return []
    if (!normalizedQuery) return currentDoc.subjects
    return currentDoc.subjects
      .map((subj) => {
        const subjectMatch = subj.name.toLowerCase().includes(normalizedQuery)
        if (subjectMatch) return subj
        const matchedChapters = subj.chapters
          .map((ch) => {
            const titleMatch = ch.title.toLowerCase().includes(normalizedQuery)
            const matchedItems = ch.items.filter((it) => it.toLowerCase().includes(normalizedQuery))
            if (titleMatch) return ch
            if (matchedItems.length > 0) return { ...ch, items: matchedItems }
            return null
          })
          .filter((ch): ch is NonNullable<typeof ch> => ch !== null)
        if (matchedChapters.length === 0) return null
        return { ...subj, chapters: matchedChapters }
      })
      .filter((s): s is NonNullable<typeof s> => s !== null)
  }, [currentDoc, normalizedQuery])

  if (!open) return null

  const surfaceCls = isDark
    ? 'bg-slate-900 text-slate-100 border-slate-700/80'
    : isEyecare
      ? 'bg-[#f4f7f1] text-[#1e2e21] border-[#cde0cf]'
      : isMinimal
        ? 'bg-white text-neutral-900 border-neutral-200'
        : 'bg-[#fffdf9] text-[#2a2118] border-[#e6dcd0]'

  const cardCls = isDark
    ? 'bg-slate-800/80 border-slate-700/70'
    : isEyecare
      ? 'bg-[#eaf1e6] border-[#cde0cf]'
      : isMinimal
        ? 'bg-neutral-50 border-neutral-200'
        : 'bg-[#faf4ec] border-[#e8dccb]'

  const mutedCls = isDark
    ? 'text-slate-400'
    : isEyecare
      ? 'text-[#526c56]'
      : isMinimal
        ? 'text-neutral-500'
        : 'text-[#7c6a58]'

  const accentBtnActive = isDark
    ? 'bg-indigo-600 text-white border-indigo-500'
    : isEyecare
      ? 'bg-[#2f6f4e] text-white border-[#2f6f4e]'
      : isMinimal
        ? 'bg-neutral-900 text-white border-neutral-900'
        : 'bg-indigo-600 text-white border-indigo-600'

  const accentBtnIdle = isDark
    ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
    : isEyecare
      ? 'bg-white/80 text-[#35523a] border-[#cde0cf] hover:bg-white'
      : isMinimal
        ? 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
        : 'bg-white text-[#57493a] border-[#e5d9c8] hover:bg-[#f6efe5]'

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden ${surfaceCls}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部标题栏 */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-current/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                2027 考研官方考纲 · 内置标准参考库
              </h2>
              <p className={`text-xs ${mutedCls}`}>
                已同步至内置考点目录、刷题专题映射与知识图谱拓扑
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveScope('cs_408')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeScope === 'cs_408' ? accentBtnActive : accentBtnIdle
              }`}
            >
              408 计算机综合 (2027)
            </button>
            <button
              type="button"
              onClick={() => setActiveScope('math_1')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeScope === 'math_1' ? accentBtnActive : accentBtnIdle
              }`}
            >
              考研数学一 (2027)
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭考纲弹窗"
              className="p-1.5 rounded-xl hover:bg-current/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 搜索条 */}
        <div className="px-5 py-3 border-b border-current/10 shrink-0">
          <div className="relative">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${mutedCls}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索章节或考点关键字（例如：红黑树、PV操作、泰勒、斯托克斯、假设检验）..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs outline-none ${cardCls}`}
            />
          </div>
        </div>

        {/* 主体内容 */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {loading && (
            <div className={`py-12 text-center text-sm ${mutedCls}`}>
              正在加载 2027 官方考试大纲...
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-500 text-xs font-semibold">
              {error}
            </div>
          )}

          {!loading && !error && currentDoc && (
            <>
              {/* 考纲元信息与分值结构 */}
              <div className={`p-4 rounded-2xl border space-y-3 ${cardCls}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold">{currentDoc.title}</h3>
                    <p className={`text-xs mt-0.5 ${mutedCls}`}>
                      {currentDoc.version} · {currentDoc.publisher}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-500">
                      满分 {currentDoc.totalScore} 分 / {currentDoc.durationMinutes} 分钟
                    </span>
                    {data?.nodeCounts && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        内置 {activeScope === 'cs_408' ? data.nodeCounts.cs_408 : data.nodeCounts.math_1} 个标准考点
                      </span>
                    )}
                  </div>
                </div>

                <p className={`text-xs leading-relaxed ${mutedCls}`}>{currentDoc.examNature}</p>

                {/* 学科权重表 + 题型分值 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-current/10 p-3 space-y-1.5">
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-indigo-500" />
                      科目分值与权重占比
                    </div>
                    <div className="space-y-1">
                      {currentDoc.weights.map((w) => (
                        <div key={w.subject} className="flex items-center justify-between text-xs">
                          <span>{w.subject}</span>
                          <span className="font-bold">
                            {w.weight}（{w.score}）
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-current/10 p-3 space-y-1.5">
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-amber-500" />
                      试卷题型结构
                    </div>
                    <div className="space-y-1">
                      {currentDoc.questionTypes.map((qt) => (
                        <div key={qt.name} className="flex items-center justify-between text-xs gap-2">
                          <span className="truncate">
                            {qt.name}（{qt.detail}）
                          </span>
                          <span className="font-bold shrink-0">{qt.score} 分</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2027 vs 2026 变化提示 */}
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">2027 考纲变动核对：</span>
                    <span>{currentDoc.changeNote}</span>
                  </div>
                </div>
              </div>

              {/* 学科与章节树 */}
              <div className="space-y-3">
                {filteredSubjects.length === 0 ? (
                  <div className={`py-8 text-center text-xs ${mutedCls}`}>
                    未找到包含「{searchQuery}」的考纲章节或考点
                  </div>
                ) : (
                  filteredSubjects.map((subj) => {
                    const key = `${activeScope}:${subj.name}`
                    const isExpanded = normalizedQuery ? true : (expandedSubjects[key] ?? true)
                    return (
                      <div key={subj.name} className={`rounded-2xl border overflow-hidden ${cardCls}`}>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSubjects((prev) => ({
                              ...prev,
                              [key]: !isExpanded,
                            }))
                          }
                          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-current/5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 text-indigo-500" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-indigo-500" />
                            )}
                            <span className="text-sm font-extrabold">{subj.name}</span>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-md bg-current/5 ${mutedCls}`}>
                              {subj.scoreInfo}
                            </span>
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="px-4 pb-4 space-y-3 border-t border-current/10 pt-3">
                            {subj.objectives.length > 0 && (
                              <div className={`text-xs space-y-1 ${mutedCls}`}>
                                <div className="font-bold text-current">考查目标：</div>
                                {subj.objectives.map((obj, idx) => (
                                  <div key={idx}>• {obj}</div>
                                ))}
                              </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {subj.chapters.map((ch) => (
                                <div
                                  key={ch.title}
                                  className="rounded-xl border border-current/10 p-3 space-y-1.5 bg-current/[0.02]"
                                >
                                  <div className="text-xs font-bold">{ch.title}</div>
                                  <ul className={`text-xs space-y-0.5 ${mutedCls}`}>
                                    {ch.items.map((item, idx) => (
                                      <li key={idx} className="leading-relaxed">
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })
                )}
              </div>

              {/* 参考来源 */}
              {currentDoc.sources && currentDoc.sources.length > 0 && (
                <div className={`text-xs flex flex-wrap items-center gap-3 pt-1 ${mutedCls}`}>
                  <span>官方与权威参考来源：</span>
                  {currentDoc.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline hover:text-indigo-500"
                    >
                      {src.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* 底部快捷联动 */}
        <div className="px-5 py-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <Link
              to="/quiz"
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Target className="w-3.5 h-3.5" />
              按考纲专题刷题
            </Link>
            <Link
              to="/graph"
              onClick={onClose}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${accentBtnIdle}`}
            >
              <Network className="w-3.5 h-3.5" />
              打开知识图谱
            </Link>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${accentBtnIdle}`}
          >
            关闭
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

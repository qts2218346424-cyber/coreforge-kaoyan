import React, { useState, useMemo, useEffect } from 'react'
import {
  Star,
  Play,
  Trash2,
  Search,
  Sparkles,
  BookOpen,
  Edit3,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'
import type { ResourceDomain } from '../../../services/api'
import type { ActiveQuizQuestion } from '../utils/questionTopics'
import {
  filterBookmarkedQuestions,
  type BookmarkedQuestionRecord,
} from '../utils/bookmarkedQuestions'

export interface BookmarkedQuestionsHubViewProps {
  records: BookmarkedQuestionRecord<ActiveQuizQuestion>[]
  onStartPractice: (questions: ActiveQuizQuestion[], title: string) => void
  onRemove: (questionId: string) => void
  onUpdateNote: (questionId: string, note: string) => void
  onClearAll: () => void
  onAskAI?: (question: ActiveQuizQuestion) => void
  onGoPapers?: () => void
  workspaceDomain?: 'all' | 'cs_408' | 'math'
}

const DOMAIN_LABELS: { key: 'all' | ResourceDomain; label: string }[] = [
  { key: 'all', label: '全部学科' },
  { key: 'math', label: '考研数学' },
  { key: 'cs_408', label: '计算机 408' },
  { key: 'english', label: '考研英语' },
  { key: 'politics', label: '考研政治' },
]

const TYPE_LABELS: { key: 'all' | 'choice' | 'blank' | 'analysis'; label: string }[] = [
  { key: 'all', label: '全部题型' },
  { key: 'choice', label: '选择题' },
  { key: 'blank', label: '填空题' },
  { key: 'analysis', label: '解答/大题' },
]

function formatTypeTag(type: ActiveQuizQuestion['type']): string {
  if (type === 'multiple') return '多选题'
  if (type === 'choice') return '选择题'
  if (type === 'blank') return '填空题'
  return '解答大题'
}

export default function BookmarkedQuestionsHubView({
  records,
  onStartPractice,
  onRemove,
  onUpdateNote,
  onClearAll,
  onAskAI,
  onGoPapers,
  workspaceDomain = 'all',
}: BookmarkedQuestionsHubViewProps) {
  const [domainFilter, setDomainFilter] = useState<'all' | ResourceDomain>(() =>
    workspaceDomain === 'all' ? 'all' : workspaceDomain
  )

  useEffect(() => {
    setDomainFilter(workspaceDomain === 'all' ? 'all' : workspaceDomain)
  }, [workspaceDomain])
  const [typeFilter, setTypeFilter] = useState<'all' | 'choice' | 'blank' | 'analysis'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [noteDraft, setNoteDraft] = useState('')

  const domainCounts = useMemo(() => {
    const map: Record<string, number> = { all: records.length }
    for (const r of records) {
      map[r.question.domain] = (map[r.question.domain] || 0) + 1
    }
    return map
  }, [records])

  const filteredRecords = useMemo(
    () =>
      filterBookmarkedQuestions(records, {
        domain: domainFilter,
        type: typeFilter,
        search: searchQuery,
      }),
    [records, domainFilter, typeFilter, searchQuery]
  )

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const startEditNote = (rec: BookmarkedQuestionRecord) => {
    setEditingNoteId(rec.id)
    setNoteDraft(rec.note || '')
  }

  const commitNote = (id: string) => {
    onUpdateNote(id, noteDraft)
    setEditingNoteId(null)
  }

  const handleStartFilteredPractice = () => {
    if (filteredRecords.length === 0) return
    const list = filteredRecords.map((r) => r.question)
    const domainName = DOMAIN_LABELS.find((d) => d.key === domainFilter)?.label || '好题收藏'
    onStartPractice(list, `⭐ 好题收藏专练 · ${domainName} (${list.length}题)`)
  }

  const handleConfirmClearAll = () => {
    if (records.length === 0) return
    if (window.confirm(`确定要清空全部 ${records.length} 道好题收藏吗？此操作不可撤销。`)) {
      onClearAll()
    }
  }

  return (
    <div className="space-y-4">
      {/* 顶部控制卡片 */}
      <div className="rounded-2xl border border-amber-200/80 bg-white dark:bg-slate-900 dark:border-amber-500/30 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                <Star className="w-4 h-4 fill-amber-500" />
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                好题收藏夹
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200 text-xs font-mono font-bold">
                共 {records.length} 题
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              跨场次永久留存。与错题本互补，专门归档“蒙对好题、经典母题、妙解技巧与高频易错坑点”，支持随时筛选与专刷重练。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={filteredRecords.length === 0}
              onClick={handleStartFilteredPractice}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer active:scale-98"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>专刷收藏题 ({filteredRecords.length})</span>
            </button>

            {records.length > 0 && (
              <button
                type="button"
                onClick={handleConfirmClearAll}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50/60 dark:hover:bg-rose-950/30 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清空</span>
              </button>
            )}
          </div>
        </div>

        {/* 多维筛选栏 */}
        {records.length > 0 && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              {DOMAIN_LABELS.map((item) => {
                const count = domainCounts[item.key] || 0
                if (item.key !== 'all' && count === 0 && domainFilter !== item.key) return null
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setDomainFilter(item.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      domainFilter === item.key
                        ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70'
                    }`}
                  >
                    {item.label} ({count})
                  </button>
                )
              })}

              <span className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:inline-block" />

              {TYPE_LABELS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTypeFilter(t.key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    typeFilter === t.key
                      ? 'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-500/25 dark:text-amber-200 dark:border-amber-500/40'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜题干、科目、来源或备注..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-amber-400 focus:bg-white transition-colors"
              />
            </div>
          </div>
        )}
      </div>

      {/* 空状态 / 无筛选结果 / 收藏题卡片列表 */}
      {records.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/15 text-amber-500 mx-auto flex items-center justify-center">
            <Star className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              还没有收藏任何好题
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              在真题整卷、题型专项或自由组卷做题时，点击题目右上角的 <strong>⭐ 收藏</strong> 图标，即可将经典母题、巧妙解法或拿不准的题永久收入这里随时专刷复盘。
            </p>
          </div>
          {onGoPapers && (
            <button
              type="button"
              onClick={onGoPapers}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>去真题整卷库刷题</span>
            </button>
          )}
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            当前筛选条件下没有找到匹配的收藏题目。
          </p>
          <button
            type="button"
            onClick={() => {
              setDomainFilter('all')
              setTypeFilter('all')
              setSearchQuery('')
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>重置筛选条件</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRecords.map((rec, idx) => {
            const q = rec.question
            const isExpanded = expandedIds.has(rec.id)
            const isEditingNote = editingNoteId === rec.id
            const sourceText = rec.sourceLabel || q.paperTitle || q.chapter || q.subject
            const dateText = rec.bookmarkedAt.slice(0, 10)

            return (
              <div
                key={rec.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3 hover:border-amber-300/80 transition-colors"
              >
                {/* 卡片顶栏元数据与操作 */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className="font-mono font-bold text-slate-400">#{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200 font-semibold">
                      {q.subject}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-medium">
                      {formatTypeTag(q.type)}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 font-medium">
                      {q.difficulty}
                    </span>
                    {sourceText && (
                      <span className="text-2xs text-slate-400 truncate max-w-[240px]" title={sourceText}>
                        来源：{sourceText}
                      </span>
                    )}
                    <span className="text-2xs text-slate-400 font-mono">· {dateText}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onStartPractice([q], `⭐ 单题重练 · ${q.subject}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-xs font-semibold transition-colors cursor-pointer"
                      title="直接进入刷题界面单独重练此题"
                    >
                      <Play className="w-3 h-3" />
                      <span>单题重练</span>
                    </button>

                    {onAskAI && (
                      <button
                        type="button"
                        onClick={() => onAskAI(q)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-semibold transition-colors cursor-pointer"
                        title="唤起 AI 伴学导师深度剖析本题思路"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>问 AI</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onRemove(rec.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="移出收藏夹"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 题干与选项 */}
                <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  <MarkdownRenderer content={q.question} />
                </div>

                {q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs bg-slate-50/80 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
                    {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                      const optVal = q.options?.[optKey]
                      return optVal ? (
                        <div key={optKey} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-200">
                          <span className="font-mono font-bold text-slate-500 shrink-0">{optKey}.</span>
                          <div className="min-w-0 flex-1">
                            <MarkdownRenderer content={optVal} />
                          </div>
                        </div>
                      ) : null
                    })}
                  </div>
                )}

                {/* 一句话收藏备注 */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {isEditingNote ? (
                    <div className="flex items-center gap-1.5 w-full">
                      <input
                        type="text"
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitNote(rec.id)
                          if (e.key === 'Escape') setEditingNoteId(null)
                        }}
                        placeholder="写一句收藏原因或解题秒杀口诀..."
                        autoFocus
                        className="flex-1 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50/40 text-xs text-slate-800 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => commitNote(rec.id)}
                        className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
                        title="保存备注"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingNoteId(null)}
                        className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                        title="取消"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => startEditNote(rec)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-amber-700 cursor-pointer transition-colors"
                      >
                        <Edit3 className="w-3 h-3 text-amber-500 shrink-0" />
                        <span>
                          {rec.note ? (
                            <span className="text-amber-900 dark:text-amber-200 font-medium bg-amber-50 dark:bg-amber-500/15 px-2 py-0.5 rounded-md">
                              备注：{rec.note}
                            </span>
                          ) : (
                            '添加收藏备注（记录母题思路 / 易错点）'
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(rec.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer ml-auto"
                      >
                        <span>{isExpanded ? '收起答案解析' : '查看答案与解析'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </>
                  )}
                </div>

                {/* 展开参考答案与分步解析 */}
                {isExpanded && (
                  <div className="rounded-xl border border-indigo-100 dark:border-indigo-500/25 bg-indigo-50/35 dark:bg-indigo-950/25 p-3.5 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2 font-bold text-indigo-900 dark:text-indigo-200">
                      <span>参考答案：</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono">
                        {q.answer}
                      </span>
                    </div>
                    {q.explanation && (
                      <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        <MarkdownRenderer content={q.explanation} />
                      </div>
                    )}
                    {q.steps && q.steps.length > 0 && (
                      <div className="space-y-1 pt-1 border-t border-indigo-100/80 dark:border-indigo-500/20">
                        <div className="font-bold text-slate-700 dark:text-slate-300">分步推导：</div>
                        <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
                          {q.steps.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

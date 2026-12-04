import { useState, useEffect, useMemo, useCallback } from 'react'
import {
  BookMarked,
  Check,
  Edit3,
  FolderPlus,
  Loader2,
  Play,
  Plus,
  Search,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { api, type VocabWordbookDetail, type VocabWordbookSummary } from '../../services/api'
import WordbookAssignPopover from './WordbookAssignPopover'

interface WordbooksTabProps {
  onStudyWordbook?: (bookId: string) => void
  onGoToLibrary?: () => void
}

const COLOR_OPTIONS = [
  { id: 'amber', label: '琥珀金', dot: 'bg-amber-500' },
  { id: 'indigo', label: '深海蓝', dot: 'bg-indigo-500' },
  { id: 'emerald', label: '翠绿', dot: 'bg-emerald-500' },
  { id: 'rose', label: '珊瑚红', dot: 'bg-rose-500' },
  { id: 'sky', label: '晴空青', dot: 'bg-sky-500' },
  { id: 'violet', label: '紫罗兰', dot: 'bg-violet-500' },
]

function speakWord(word: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(word)
    u.lang = 'en-US'
    u.rate = 0.95
    window.speechSynthesis.speak(u)
  } catch {
    // ignore
  }
}

export default function WordbooksTab({ onStudyWordbook, onGoToLibrary }: WordbooksTabProps) {
  const [books, setBooks] = useState<VocabWordbookDetail[]>([])
  const [wordBookMap, setWordBookMap] = useState<Record<string, string[]>>({})
  const [selectedBookId, setSelectedBookId] = useState<string>('default')
  const [loading, setLoading] = useState(true)
  const [searchKw, setSearchKw] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  // 新建 / 编辑词本状态
  const [creating, setCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newColor, setNewColor] = useState('indigo')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')

  // 批量贴词入本
  const [quickAddInput, setQuickAddInput] = useState('')
  const [addingWords, setAddingWords] = useState(false)

  // 分配所属多个单词本弹窗
  const [assignTargetWord, setAssignTargetWord] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg)
    window.setTimeout(() => setToastMsg(''), 2400)
  }, [])

  const loadBooks = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.getVocabWordbooks()
      setBooks(res.wordbooks || [])
      setWordBookMap(res.wordBookMap || {})
      if (res.wordbooks?.length > 0 && !res.wordbooks.some((b) => b.id === selectedBookId)) {
        setSelectedBookId(res.wordbooks[0].id)
      }
    } catch (err: any) {
      showToast(err?.message || '加载单词本失败')
    } finally {
      setLoading(false)
    }
  }, [selectedBookId, showToast])

  useEffect(() => {
    loadBooks()
  }, [loadBooks])

  const activeBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) || books[0] || null,
    [books, selectedBookId]
  )

  const filteredItems = useMemo(() => {
    if (!activeBook) return []
    const kw = searchKw.trim().toLowerCase()
    if (!kw) return activeBook.items || []
    return (activeBook.items || []).filter(
      (item) =>
        item.word.toLowerCase().includes(kw) ||
        item.definition.toLowerCase().includes(kw) ||
        (item.examAppearances || []).some((a) => a.toLowerCase().includes(kw))
    )
  }, [activeBook, searchKw])

  const summariesForAssign = useMemo<VocabWordbookSummary[]>(
    () =>
      books.map((b) => ({
        id: b.id,
        name: b.name,
        description: b.description,
        color: b.color,
        wordCount: b.wordCount,
        masteredCount: b.masteredCount,
        isDefault: b.isDefault,
      })),
    [books]
  )

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    try {
      const res = await api.createVocabWordbook({
        name: newTitle.trim(),
        description: newDesc.trim(),
        color: newColor,
      })
      setNewTitle('')
      setNewDesc('')
      setCreating(false)
      setSelectedBookId(res.wordbook.id)
      showToast(`已创建单词本「${res.wordbook.name}」`)
      loadBooks()
    } catch (err: any) {
      showToast(err?.message || '创建失败')
    }
  }

  const handleSaveEdit = async (id: string) => {
    if (!editTitle.trim()) return
    try {
      await api.updateVocabWordbook(id, {
        name: editTitle.trim(),
        description: editDesc.trim(),
      })
      setEditingId(null)
      showToast('单词本信息已更新')
      loadBooks()
    } catch (err: any) {
      showToast(err?.message || '更新失败')
    }
  }

  const handleDeleteBook = async (id: string, name: string) => {
    if (id === 'default') return
    try {
      await api.deleteVocabWordbook(id)
      showToast(`已删除单词本「${name}」`)
      if (selectedBookId === id) setSelectedBookId('default')
      loadBooks()
    } catch (err: any) {
      showToast(err?.message || '删除失败')
    }
  }

  const handleRemoveWord = async (bookId: string, word: string) => {
    try {
      await api.updateWordbookWords(bookId, [word], 'remove')
      showToast(`已将「${word}」移出当前单词本`)
      loadBooks()
    } catch (err: any) {
      showToast(err?.message || '移除失败')
    }
  }

  const handleQuickAddWords = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeBook || !quickAddInput.trim() || addingWords) return
    const tokens = quickAddInput
      .split(/[\s,，;；\n]+/)
      .map((s) => s.trim())
      .filter((s) => /^[a-zA-Z-]{2,}$/.test(s))
    if (tokens.length === 0) {
      showToast('请输入有效的英文单词（可用空格或逗号分隔）')
      return
    }
    setAddingWords(true)
    try {
      await api.updateWordbookWords(activeBook.id, tokens, 'add')
      setQuickAddInput('')
      showToast(`已向「${activeBook.name}」收入 ${tokens.length} 个单词`)
      loadBooks()
    } catch (err: any) {
      showToast(err?.message || '添加失败')
    } finally {
      setAddingWords(false)
    }
  }

  if (loading && books.length === 0) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-xs text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
        <span>正在加载您的专属分类单词本...</span>
      </div>
    )
  }

  return (
    <div className="space-y-5 animate-fade-in font-sans">
      <WordbookAssignPopover
        word={assignTargetWord}
        initialBookIds={assignTargetWord ? wordBookMap[assignTargetWord.toLowerCase()] || [] : []}
        wordbooks={summariesForAssign}
        onClose={() => setAssignTargetWord(null)}
        onAssigned={(w) => {
          showToast(`已更新「${w}」所属单词本`)
          loadBooks()
        }}
      />

      {toastMsg && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* 顶部栏 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>我的分类单词本 ({books.length} 本)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            不同单词可按场景收藏到不同单词本（例如：阅读熟词生义本、作文升级词本、错题难词本），支持指定词本直接背诵。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreating((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-xs cursor-pointer"
        >
          <FolderPlus className="w-3.5 h-3.5" />
          <span>{creating ? '收起新建' : '新建单词本'}</span>
        </button>
      </div>

      {/* 新建单词本折叠面板 */}
      {creating && (
        <form
          onSubmit={handleCreateBook}
          className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 space-y-3 text-xs animate-fade-in"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                单词本名称 *
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="例如：近5年阅读高频难词"
                className="w-full h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                用途说明（可选）
              </label>
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="例如：记录 2022–2026 真题阅读熟词生义"
                className="w-full h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-semibold">色标：</span>
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setNewColor(c.id)}
                  className={`w-6 h-6 rounded-full ${c.dot} flex items-center justify-center cursor-pointer transition-transform ${
                    newColor === c.id ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white scale-110' : 'opacity-70'
                  }`}
                  title={c.label}
                >
                  {newColor === c.id && <Check className="w-3 h-3 text-white" />}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="px-3 py-1.5 rounded-lg text-slate-500 hover:bg-slate-200/60 cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={!newTitle.trim()}
                className="px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white font-bold disabled:opacity-45 cursor-pointer"
              >
                确认创建
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 主体左右两栏：左侧词本列表 + 右侧当前词本详情 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 左侧词本列表 (4列) */}
        <div className="lg:col-span-4 space-y-2.5">
          {books.map((book) => {
            const isSelected = activeBook?.id === book.id
            const dotCls =
              COLOR_OPTIONS.find((c) => c.id === book.color)?.dot || 'bg-indigo-500'
            const masteredPct =
              book.wordCount > 0 ? Math.round(((book.masteredCount || 0) / book.wordCount) * 100) : 0

            return (
              <div
                key={book.id}
                onClick={() => setSelectedBookId(book.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/40 shadow-xs'
                    : 'border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotCls}`} />
                    <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 truncate">
                      {book.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                    {book.wordCount} 词
                  </span>
                </div>

                {book.description && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {book.description}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-400">
                  <span>已掌握 {book.masteredCount || 0} ({masteredPct}%)</span>
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(book.id)
                        setEditTitle(book.name)
                        setEditDesc(book.description || '')
                      }}
                      className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 cursor-pointer"
                      title="重命名"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    {!book.isDefault && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(book.id, book.name)}
                        className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-950/60 text-slate-400 hover:text-rose-600 cursor-pointer"
                        title="删除此词本"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {editingId === book.id && (
                  <div
                    className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2 text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full h-8 px-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    />
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      placeholder="简介（可选）"
                      className="w-full h-8 px-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    />
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1 text-[11px] text-slate-500 cursor-pointer"
                      >
                        取消
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(book.id)}
                        className="px-2.5 py-1 rounded bg-indigo-600 text-white text-[11px] font-bold cursor-pointer"
                      >
                        保存
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* 右侧选中词本详情 (8列) */}
        <div className="lg:col-span-8 space-y-4">
          {activeBook && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-slate-100">
                    {activeBook.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    共 {activeBook.wordCount} 词 · 已掌握 {activeBook.masteredCount || 0} 词
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onGoToLibrary && (
                    <button
                      type="button"
                      onClick={onGoToLibrary}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-100"
                    >
                      去真题词库挑词加入
                    </button>
                  )}
                  {onStudyWordbook && (
                    <button
                      type="button"
                      disabled={activeBook.wordCount === 0}
                      onClick={() => onStudyWordbook(activeBook.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white text-xs font-bold shadow-xs cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>背诵本单词本 ({activeBook.wordCount})</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 搜索 + 快捷贴词加入 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchKw}
                    onChange={(e) => setSearchKw(e.target.value)}
                    placeholder="在本单词本内搜索词条..."
                    className="w-full h-9 pl-8 pr-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:border-indigo-500"
                  />
                </div>

                <form onSubmit={handleQuickAddWords} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={quickAddInput}
                    onChange={(e) => setQuickAddInput(e.target.value)}
                    placeholder="快速添词（如 paradox, obscure）"
                    className="flex-1 h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={!quickAddInput.trim() || addingWords}
                    className="h-9 px-3 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold disabled:opacity-45 cursor-pointer inline-flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>收入</span>
                  </button>
                </form>
              </div>

              {/* 词条清单 */}
              {filteredItems.length > 0 ? (
                <div className="space-y-2 max-h-[480px] overflow-y-auto no-scrollbar pr-1">
                  {filteredItems.map((item) => (
                    <div
                      key={item.word}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm font-serif text-slate-900 dark:text-slate-100">
                            {item.word}
                          </span>
                          {item.phonetic && (
                            <span className="text-xs font-mono text-slate-400">{item.phonetic}</span>
                          )}
                          <button
                            type="button"
                            onClick={() => speakWord(item.word)}
                            className="text-slate-400 hover:text-indigo-600 cursor-pointer"
                            title="发音"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          {item.examAppearances && item.examAppearances.length > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                              {item.examAppearances[0]}
                              {item.examAppearances.length > 1
                                ? ` 等${item.examAppearances.length}篇`
                                : ''}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.definition}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setAssignTargetWord(item.word)}
                          className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                          title="调换/多选其他单词本"
                        >
                          词本归属
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveWord(activeBook.id, item.word)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer"
                          title="从此单词本移除"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center text-xs text-slate-400 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                  当前单词本暂无词条；你可以在上方快速贴入单词，或在背词卡片 / 大纲词库中勾选收入此单词本。
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

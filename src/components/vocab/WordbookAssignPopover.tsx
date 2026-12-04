import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { BookMarked, Check, FolderPlus, Loader2, Plus, X } from 'lucide-react'
import { api, type VocabWordbookSummary } from '../../services/api'

interface WordbookAssignPopoverProps {
  word: string | null
  initialBookIds?: string[]
  wordbooks: VocabWordbookSummary[]
  onClose: () => void
  onAssigned: (word: string, nextBookIds: string[], updatedBooks?: VocabWordbookSummary[]) => void
}

const BOOK_DOT_COLORS: Record<string, string> = {
  amber: 'bg-amber-500',
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  rose: 'bg-rose-500',
  sky: 'bg-sky-500',
  violet: 'bg-violet-500',
}

export default function WordbookAssignPopover({
  word,
  initialBookIds = [],
  wordbooks,
  onClose,
  onAssigned,
}: WordbookAssignPopoverProps) {
  const [books, setBooks] = useState<VocabWordbookSummary[]>(wordbooks)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(initialBookIds))
  const [saving, setSaving] = useState(false)
  const [newName, setNewName] = useState('')
  const [creating, setCreating] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    setBooks(wordbooks)
  }, [wordbooks])

  useEffect(() => {
    setSelectedIds(new Set(initialBookIds))
    setErrorMsg('')
  }, [word, initialBookIds])

  if (!word || typeof document === 'undefined') return null

  const toggleBook = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = newName.trim()
    if (!clean || creating) return
    setCreating(true)
    setErrorMsg('')
    try {
      const res = await api.createVocabWordbook({ name: clean, color: 'indigo' })
      const created: VocabWordbookSummary = {
        id: res.wordbook.id,
        name: res.wordbook.name,
        description: res.wordbook.description,
        color: res.wordbook.color,
        wordCount: 0,
        isDefault: false,
      }
      setBooks((prev) => [...prev, created])
      setSelectedIds((prev) => new Set([...prev, created.id]))
      setNewName('')
    } catch (err: any) {
      setErrorMsg(err?.message || '新建单词本失败')
    } finally {
      setCreating(false)
    }
  }

  const handleConfirm = async () => {
    if (saving) return
    setSaving(true)
    setErrorMsg('')
    try {
      const ids = Array.from(selectedIds)
      const res = await api.assignWordToWordbooks(word, ids)
      onAssigned(word, res.bookIds, books)
      onClose()
    } catch (err: any) {
      setErrorMsg(err?.message || '保存单词本归属失败')
    } finally {
      setSaving(false)
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden font-sans">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <BookMarked className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 truncate">
                收藏「{word}」至单词本
              </h3>
              <p className="text-[11px] text-slate-400">可同时勾选多本，方便分场景精准复习</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[65dvh] overflow-y-auto text-xs">
          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 font-semibold">
              {errorMsg}
            </div>
          )}

          <div className="space-y-2">
            {books.map((b) => {
              const checked = selectedIds.has(b.id)
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => toggleBook(b.id)}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    checked
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-700'
                      : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        BOOK_DOT_COLORS[b.color || 'indigo'] || 'bg-indigo-500'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 dark:text-slate-100 truncate">
                        {b.name}
                      </div>
                      {b.description && (
                        <div className="text-[11px] text-slate-400 truncate">{b.description}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-mono text-slate-400">{b.wordCount} 词</span>
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                        checked
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* 快速新建单词本 */}
          <form onSubmit={handleCreateBook} className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1.5">
              <FolderPlus className="w-3.5 h-3.5 text-indigo-500" />
              <span>新建自定义单词本</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="例如：2026阅读生词 / 作文升级词..."
                className="flex-1 h-9 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={!newName.trim() || creating}
                className="h-9 px-3 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold disabled:opacity-45 cursor-pointer inline-flex items-center gap-1"
              >
                {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                <span>新建</span>
              </button>
            </div>
          </form>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
          >
            取消
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleConfirm}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60 inline-flex items-center gap-1.5"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>保存归属</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

import { useEffect, useMemo, useState, useRef } from 'react'
import { Camera, Check, CheckCircle2, Sparkles, X, Zap } from 'lucide-react'
import {
  BOOK_MISTAKE_REASONS,
  MATH_PROBLEM_TYPES,
  getWorkbooksByDomain,
  getWorkbookDomainLabel,
  inferMathProblemType,
  type WorkbookDomain,
} from '../../data/workbookCatalog'
import { findMatchingCoursewares } from '../../data/coursewareMapping'
import { api, type BookMistakeItem } from '../../services/api'
import { enqueueOfflineMutation } from '../../utils/offlineStore'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'

const LAST_BOOK_STORAGE_KEY = 'coreforge_last_workbook_id_v1'

interface QuickBookMistakeModalProps {
  open: boolean
  onClose: () => void
  onSaved?: (item: BookMistakeItem | null, message: string) => void
  defaultBookId?: string
  domain?: 'all' | WorkbookDomain
}

async function compressPhotoFile(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.readAsDataURL(file)
  })

  return await new Promise<string>((resolve) => {
    const img = new Image()
    img.onload = () => {
      const maxDim = 960
      let w = img.width
      let h = img.height
      if (w > maxDim || h > maxDim) {
        const ratio = Math.min(maxDim / w, maxDim / h)
        w = Math.round(w * ratio)
        h = Math.round(h * ratio)
      }
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve(dataUrl)
        return
      }
      ctx.drawImage(img, 0, 0, w, h)
      resolve(canvas.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}

export default function QuickBookMistakeModal({
  open,
  onClose,
  onSaved,
  defaultBookId,
  domain = 'all',
}: QuickBookMistakeModalProps) {
  useBodyScrollLock(open)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const availableBooks = useMemo(() => getWorkbooksByDomain(domain), [domain])
  const domainMeta = useMemo(() => getWorkbookDomainLabel(domain), [domain])
  const storageKey = domain === 'all' ? LAST_BOOK_STORAGE_KEY : `${LAST_BOOK_STORAGE_KEY}_${domain}`

  const [bookId, setBookId] = useState<string>(() => {
    if (defaultBookId && availableBooks.some((b) => b.id === defaultBookId)) return defaultBookId
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved && availableBooks.some((b) => b.id === saved)) return saved
    } catch {}
    return availableBooks[0].id
  })
  const selectedBook = useMemo(
    () => availableBooks.find((b) => b.id === bookId) || availableBooks[0],
    [availableBooks, bookId]
  )

  const [chapterId, setChapterId] = useState<string>(selectedBook.chapters[0].id)
  const selectedChapter = useMemo(
    () => selectedBook.chapters.find((c) => c.id === chapterId) || selectedBook.chapters[0],
    [selectedBook, chapterId]
  )

  const [questionNo, setQuestionNo] = useState<string>('')
  const [reason, setReason] = useState<string>('概念不清')
  const [questionType, setQuestionType] = useState<string>('')
  const [photoData, setPhotoData] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [justSavedHint, setJustSavedHint] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    if (defaultBookId && availableBooks.some((b) => b.id === defaultBookId)) {
      if (bookId !== defaultBookId) setBookId(defaultBookId)
      return
    }
    if (!availableBooks.some((b) => b.id === bookId)) {
      try {
        const saved = localStorage.getItem(storageKey)
        if (saved && availableBooks.some((b) => b.id === saved)) {
          setBookId(saved)
          return
        }
      } catch {}
      setBookId(availableBooks[0].id)
    }
  }, [open, defaultBookId, availableBooks, storageKey, bookId])

  useEffect(() => {
    if (!selectedBook.chapters.some((c) => c.id === chapterId)) {
      setChapterId(selectedBook.chapters[0].id)
    }
    try {
      localStorage.setItem(storageKey, selectedBook.id)
    } catch {}
  }, [selectedBook, chapterId, storageKey])

  useEffect(() => {
    if (selectedBook.domain === 'math') {
      setQuestionType(
        inferMathProblemType(selectedChapter.name, selectedChapter.defaultQuestionType)
      )
    } else {
      setQuestionType('')
    }
  }, [selectedBook.domain, selectedChapter])

  const matchedLabs = useMemo(() => {
    if (selectedBook.domain !== 'cs_408') return []
    return findMatchingCoursewares({
      subject: selectedChapter.subject,
      chapter: selectedChapter.name,
      note,
    })
  }, [selectedBook.domain, selectedChapter, note])

  if (!open) return null

  const quickNumbers = ['1', '2', '3', '5', '8', '10', '12', '15', '17', '20', '25', '30']

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const compressed = await compressPhotoFile(file)
      setPhotoData(compressed)
      setErrorMsg(null)
    } catch {
      setErrorMsg('照片处理失败，请重试')
    }
  }

  const handleSubmit = async (keepOpenForNext: boolean) => {
    const cleanNo = questionNo.trim()
    if (!cleanNo) {
      setErrorMsg('请点选或输入题号（如 17）')
      return
    }
    setSaving(true)
    setErrorMsg(null)

    const payload = {
      bookId: selectedBook.id,
      bookName: selectedBook.shortName,
      domain: selectedBook.domain,
      subject: selectedChapter.subject,
      chapterId: selectedChapter.id,
      chapterName: selectedChapter.name,
      questionNo: cleanNo,
      reason,
      questionType: selectedBook.domain === 'math' ? questionType : '',
      coursewareId: matchedLabs[0]?.id || '',
      photoData,
      note: note.trim(),
    }

    try {
      const res = await api.createBookMistake(payload)
      setJustSavedHint(res.message)
      onSaved?.(res.item, res.message)
      if (keepOpenForNext) {
        setQuestionNo('')
        setPhotoData('')
        setNote('')
      } else {
        onClose()
      }
    } catch (err: any) {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        enqueueOfflineMutation({ type: 'create_book_mistake', payload })
        const offMsg = `当前离线，已缓存「${payload.bookName} ${payload.chapterName} 第 ${cleanNo} 题」，联网后自动同步`
        setJustSavedHint(offMsg)
        onSaved?.(null, offMsg)
        if (keepOpenForNext) {
          setQuestionNo('')
          setPhotoData('')
          setNote('')
        } else {
          onClose()
        }
      } else {
        setErrorMsg(err?.message || '保存失败，请重试')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-white dark:bg-[#12141a] border border-slate-200/90 dark:border-white/10 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* 顶栏 */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-100 truncate">
                3 步秒录{domain === 'all' ? '习题册' : domainMeta.title}错题
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                不抄题干 · 选书 → 选章 → 题号+错因，自动排期 1/3/7/15 天重做
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="关闭"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 内容区 */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1">
          {justSavedHint && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{justSavedHint}</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Step 1: 选书 */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-700 dark:text-zinc-200 flex items-center justify-between">
              <span>第 1 步 · 选习题册</span>
              <span className="text-[11px] font-normal text-slate-400">{domainMeta.bookHint}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {availableBooks.map((book) => {
                const active = book.id === selectedBook.id
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setBookId(book.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-left transition-all active:scale-[0.98] ${
                      active
                        ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500 shadow-xs'
                        : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-zinc-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{book.shortName}</div>
                    <div className={`text-[10px] truncate ${active ? 'opacity-80' : 'text-slate-400'}`}>
                      {book.subject}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: 选章 */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-zinc-200">
              第 2 步 · 选章节
            </label>
            <select
              value={selectedChapter.id}
              onChange={(e) => setChapterId(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#191c24] px-3 text-sm font-medium text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            >
              {selectedBook.chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.name}
                </option>
              ))}
            </select>
          </div>

          {/* Step 3: 题号 + 错因 */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">
                第 3 步 · 填题号 &amp; 选错因
              </span>
              <span className="text-[11px] text-slate-400">支持快选或手输，如 17 / 2-5</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                inputMode="text"
                value={questionNo}
                onChange={(e) => setQuestionNo(e.target.value)}
                placeholder="输入题号（例如 17）"
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#191c24] px-3.5 text-sm font-bold text-slate-900 dark:text-zinc-100 placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-all ${
                  photoData
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/15 text-slate-600 dark:text-zinc-300 hover:bg-slate-100'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>{photoData ? '已附照片' : '拍一张'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {quickNumbers.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setQuestionNo(num)}
                  className={`min-w-[40px] h-9 px-2 rounded-lg text-xs font-bold tabular-nums border transition-all ${
                    questionNo === num
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-zinc-300 hover:border-slate-300'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {BOOK_MISTAKE_REASONS.map((r) => {
                const active = reason === r
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReason(r)}
                    className={`min-h-[44px] rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                      active
                        ? 'bg-rose-500 text-white border-rose-500 shadow-xs'
                        : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-zinc-200 hover:border-rose-300'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    <span>{r}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 数学按题型归类 / 408 可视化实验室联动提示 */}
          {selectedBook.domain === 'math' && (
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-500 dark:text-zinc-400">
                数学题型归类（考前按题型刷错题更快）
              </label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#191c24] px-3 text-xs font-medium text-slate-700 dark:text-zinc-200"
              >
                {MATH_PROBLEM_TYPES.map((tp) => (
                  <option key={tp} value={tp}>
                    {tp}
                  </option>
                ))}
              </select>
            </div>
          )}

          {selectedBook.domain === 'cs_408' && matchedLabs.length > 0 && (
            <div className="rounded-xl bg-indigo-50/90 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 px-3 py-2 text-xs text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span className="truncate">
                自动挂载 408 实验室：<strong>{matchedLabs[0].title}</strong>
              </span>
            </div>
          )}

          {photoData && (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-white/10">
              <img src={photoData} alt="错题照片" className="w-full max-h-36 object-contain bg-slate-900/5" />
              <button
                type="button"
                onClick={() => setPhotoData('')}
                className="absolute top-2 right-2 px-2 py-1 rounded-md bg-slate-900/75 text-white text-[11px]"
              >
                移除照片
              </button>
            </div>
          )}

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="可选一句话备忘（例如：忽略了 x→0+ 单侧极限条件）"
            className="w-full min-h-[40px] rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#191c24] px-3 text-xs text-slate-700 dark:text-zinc-200 placeholder:text-slate-400"
          />
        </div>

        {/* 底部动作条 */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSubmit(true)}
            className="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.06] text-xs sm:text-sm font-bold text-slate-800 dark:text-zinc-100 hover:bg-slate-100 disabled:opacity-50 transition-all"
          >
            {saving ? '保存中...' : '保存并连录下一题'}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSubmit(false)}
            className="flex-1 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-xs disabled:opacity-50 transition-all"
          >
            {saving ? '保存中...' : '完成记录'}
          </button>
        </div>
      </div>
    </div>
  )
}

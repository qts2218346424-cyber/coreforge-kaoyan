import { Fragment, useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react'
import { lazyWithRetry } from '../utils/lazyWithRetry'
import ChunkErrorBoundary from '../components/ChunkErrorBoundary'
import SuspenseTimeoutFallback from '../components/ui/SuspenseTimeoutFallback'
import { createPortal } from 'react-dom'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { BookOpen, Presentation, Code2, XCircle, Search, RefreshCw, Loader2, Sparkles, Edit3, Network, Flame, FileText, Target, Camera, BarChart3, Upload } from 'lucide-react'
import { api, type BookItem, type BookScope } from '../services/api'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { getAuthHeaders } from '../services/auth'
import { useAuth } from '../contexts/AuthContext'
import { isDomainEnabled, isMathSubSubjectEnabled } from '../utils/examProfile'
import { CURATED_HANDOUTS, type HandoutItem } from '../data/handoutsData'
import { INTERACTIVE_COURSEWARES, type InteractiveCoursewareItem } from '../data/interactiveCourseware'



// 重型弹窗与深层视图按需懒加载，将初始页面体积降低 70%+，实现点击秒开

const HandoutReaderModal = lazy(() => import('../components/HandoutReaderModal'))

const PdfViewerModal = lazy(() => import('../components/PdfViewerModal'))

const CoursewareViewerModal = lazy(() => import('../components/CoursewareViewerModal'))

const QuickPracticeModal = lazy(() => import('../components/QuickPracticeModal'))

const ImportResourceModal = lazy(() => import('../components/ImportResourceModal'))

const StepTutorModal = lazy(() => import('../components/study/StepTutorModal'))

const BookExtractModal = lazy(() => import('../components/study/BookExtractModal').then(m => ({ default: m.BookExtractModal })))

const MasteryTopologyView = lazy(() => import('../components/study/MasteryTopologyView'))

const FlashcardsTab = lazy(() => import('../components/study/FlashcardsTab'))

const ProgressDashboardTab = lazy(() => import('../components/study/ProgressDashboardTab'))

const loadKnowledgeGraph = () => import('./KnowledgeGraph')
const KnowledgeGraph = lazyWithRetry(loadKnowledgeGraph, 'knowledgeGraph')
import PdfShelfTab from '../features/study/components/PdfShelfTab'
import CoursewaresTab from '../features/study/components/CoursewaresTab'
import HandoutsTab from '../features/study/components/HandoutsTab'

// 内存级缓存，避免切页时出现空白等待

let cachedBooksList: BookItem[] | null = null



type Tab = 'handouts' | 'flashcards' | 'materials' | 'graph' | 'progress'
type LegacyOrTab = Tab | 'coursewares' | 'pdfs' | 'topology' | 'mastery'









// 格式化错题与题目文本（若选项与题干混在同一行，智能换行与规整排版，支持 A-D 与 (A)-(D)）

export default function Study() {

  const { user, examProfile: authExamProfile } = useAuth()
  const activeExamProfile = authExamProfile || user?.examProfile

  const navigate = useNavigate()

  const [searchParams, setSearchParams] = useSearchParams()

  const resolveTabGroup = (rawTab: string | null): Tab => {
    if (rawTab === 'coursewares' || rawTab === 'pdfs' || rawTab === 'materials') return 'materials'
    if (rawTab === 'topology' || rawTab === 'graph') return 'graph'
    if (rawTab === 'mastery' || rawTab === 'progress') return 'progress'
    if (rawTab === 'flashcards') return 'flashcards'
    return 'handouts'
  }

  const initialRawTab = searchParams.get('tab')

  const [tab, setTab] = useState<Tab>(() => resolveTabGroup(initialRawTab))
  const [materialsSubTab, setMaterialsSubTab] = useState<'coursewares' | 'pdfs'>(() =>
    initialRawTab === 'pdfs' ? 'pdfs' : 'coursewares'
  )
  const [graphSubTab, setGraphSubTab] = useState<'graph' | 'topology'>(() =>
    initialRawTab === 'topology' ? 'topology' : 'graph'
  )

  // 整合后学习模块只有一个主场 /learn；旧「系统课程」深链直接跳转对应讲次，
  // 学习中心内不再保留第二个竞争性的课程 tab。
  useEffect(() => {
    if (searchParams.get('tab') !== 'courses') return
    const courseId = searchParams.get('course')
    const lessonId = searchParams.get('lesson')
    navigate(courseId && lessonId ? `/learn/${courseId}/${lessonId}` : '/learn', { replace: true })
  }, [navigate, searchParams])

  const handleTabChange = useCallback((newTab: LegacyOrTab) => {
    const resolved = resolveTabGroup(newTab)
    setTab(resolved)
    if (newTab === 'pdfs') setMaterialsSubTab('pdfs')
    else if (newTab === 'coursewares') setMaterialsSubTab('coursewares')
    if (newTab === 'topology') setGraphSubTab('topology')
    else if (newTab === 'graph') setGraphSubTab('graph')

    const newParams = new URLSearchParams(searchParams)
    newParams.set('tab', resolved)
    if (resolved !== 'materials') {
      newParams.delete('cw')
      newParams.delete('courseware')
    }
    setSearchParams(newParams, { replace: true })
  }, [searchParams, setSearchParams])



  // Subject filtering

  const [subjectFilter, setSubjectFilter] = useState<string>('all')

  const [searchQuery, setSearchQuery] = useState('')



  // Backend books & materials (优先利用内存缓存即时渲染，消除白屏等待)

  const [books, setBooks] = useState<BookItem[]>(() => cachedBooksList || [])

  const [loadingBooks, setLoadingBooks] = useState(() => !cachedBooksList)



  // Modals state

  const [activeHandout, setActiveHandout] = useState<HandoutItem | null>(null)

  const [activePdf, setActivePdf] = useState<BookItem | null>(null)

  const [activeCourseware, setActiveCourseware] = useState<InteractiveCoursewareItem | null>(null)

  const [importModalOpen, setImportModalOpen] = useState(false)

  const [importModalDefaultTab, setImportModalDefaultTab] = useState<'books' | 'import_quiz' | 'analytics'>('books')

  const [customQuestionsCount, setCustomQuestionsCount] = useState<number>(0)

  const [extractingBook, setExtractingBook] = useState<BookItem | null>(null)

  const [batchExtracting, setBatchExtracting] = useState(false)

  const [batchResultMsg, setBatchResultMsg] = useState<string | null>(null)



  const handleBatchExtractAll = async () => {

    if (books.length === 0) return

    setBatchExtracting(true)

    setBatchResultMsg(null)

    try {

      const items = books.map(b => ({

        relativePath: b.relativePath,

        scope: b.scope,

        mode: (b.name.includes('题') || b.name.includes('880') || b.category === '历年真题') ? 'question' as const : 'concept' as const

      }))

      const res = await api.batchAutoExtractBooks(items)

      if (res.success) {

        setBatchResultMsg(
          res.queued
            ? `🎉 已将 ${res.count} 本教材/真题加入后台全卷队列扫描，结果将陆续沉淀至知识库与题库！`
            : `🎉 成功批量解析归类 ${res.count} 本教材/真题至知识库与题库！`
        )

        loadMaterials()

      }

    } catch (err: any) {

      setBatchResultMsg(`批量解析异常: ${err.message}`)

    } finally {

      setBatchExtracting(false)

    }

  }



  // Quick Practice Modal state

  const [practiceModalOpen, setPracticeModalOpen] = useState(false)

  const [practiceNote, setPracticeNote] = useState<{ title: string; content: string; path?: string }>({

    title: '', content: '', path: ''

  })



  // Load books list from server

  const loadMaterials = useCallback(async () => {

    if (!cachedBooksList) setLoadingBooks(true)

    try {

      const res = await api.getBooks()

      if (res.books) {

        setBooks(res.books)

        cachedBooksList = res.books

      }

    } catch (err) {

      console.warn('Failed to load books from server:', err)

    } finally {

      setLoadingBooks(false)

    }

    if (user) {

      api.getCustomQuestions()

        .then(res => setCustomQuestionsCount((res.questions || []).length))

        .catch(() => {})

    }

  }, [user])



  const handleDeleteBook = async (book: BookItem, e?: React.MouseEvent) => {

    e?.stopPropagation()

    const confirmDelete = window.confirm(`确定要永久删除参考资料《${book.name}》吗？\n删除后该文件将从归档库彻底移除。`)

    if (!confirmDelete) return



    try {

      const res = await fetch('/api/books/delete', {

        method: 'DELETE',

        headers: getAuthHeaders(),

        body: JSON.stringify({ relativePath: book.relativePath, scope: book.scope }),

      })

      const data = await res.json()

      if (data.success) {

        setBooks(prev => prev.filter(b => b.id !== book.id))

        cachedBooksList = null

        loadMaterials()

      } else {

        alert(data.error || '删除失败，请稍后重试')

      }

    } catch (err: any) {

      alert('删除异常: ' + (err.message || String(err)))

    }

  }



  // Rename book state & handlers

  const [renamingBook, setRenamingBook] = useState<BookItem | null>(null)

  useBodyScrollLock(Boolean(renamingBook))

  const [newBookName, setNewBookName] = useState<string>('')

  const [isRenaming, setIsRenaming] = useState(false)

  const [isSuggestingName, setIsSuggestingName] = useState(false)



  const handleOpenRename = (book: BookItem, e?: React.MouseEvent) => {

    e?.stopPropagation()

    setRenamingBook(book)

    setNewBookName(book.name)

  }



  const handleConfirmRename = async () => {

    if (!renamingBook || !newBookName.trim()) return

    setIsRenaming(true)

    try {

      const res = await fetch('/api/books/rename', {

        method: 'POST',

        headers: getAuthHeaders(),

        body: JSON.stringify({

          relativePath: renamingBook.relativePath,

          scope: renamingBook.scope,

          newName: newBookName.trim()

        })

      })

      const data = await res.json()

      if (data.success) {

        setRenamingBook(null)

        loadMaterials()

      } else {

        alert(data.error || '重命名失败')

      }

    } catch (err: any) {

      alert('重命名异常: ' + (err.message || String(err)))

    } finally {

      setIsRenaming(false)

    }

  }



  const handleSuggestName = async () => {

    if (!renamingBook) return

    setIsSuggestingName(true)

    try {

      const res = await fetch('/api/books/suggest-name', {

        method: 'POST',

        headers: getAuthHeaders(),

        body: JSON.stringify({ relativePath: renamingBook.relativePath, scope: renamingBook.scope })

      })

      const data = await res.json()

      if (data.success && data.suggestedName) {

        setNewBookName(data.suggestedName)

      } else {

        alert(data.error || '未能提炼出建议书名')

      }

    } catch (err: any) {

      alert('获取建议书名异常: ' + (err.message || String(err)))

    } finally {

      setIsSuggestingName(false)

    }

  }



  const handleQuickCleanName = () => {

    if (!newBookName) return

    const dotIdx = newBookName.lastIndexOf('.')

    const ext = dotIdx !== -1 ? newBookName.slice(dotIdx) : ''

    const base = dotIdx !== -1 ? newBookName.slice(0, dotIdx) : newBookName

    const cleaned = base

      .replace(/_\d+_\d+$/, '')

      .replace(/^[0-9a-f]{16,}_?/i, '')

      .replace(/^(\d{10,}_\w+)/, '')

      .replace(/^[0-9]+[_\s-]+/, '')

      .trim()

    setNewBookName(`${cleaned || base}${ext}`)

  }



  useEffect(() => {

    cachedBooksList = null

    loadMaterials()

  }, [loadMaterials, user?.id])



  // 支持通过 URL searchParams 直达指定 Tab 与指定仿真课件 (例如 /study?tab=materials&cw=cw-history-timeline)

  useEffect(() => {

    const tabParam = searchParams.get('tab')

    if (tabParam) {

      setTab(resolveTabGroup(tabParam))

      if (tabParam === 'pdfs') setMaterialsSubTab('pdfs')

      else if (tabParam === 'coursewares') setMaterialsSubTab('coursewares')

      if (tabParam === 'topology') setGraphSubTab('topology')

      else if (tabParam === 'graph') setGraphSubTab('graph')

    }

    const cwParam = searchParams.get('cw') || searchParams.get('courseware')

    if (cwParam) {

      const targetCw = INTERACTIVE_COURSEWARES.find(c => c.id === cwParam)

      if (targetCw) {

        setTab('materials')

        setMaterialsSubTab('coursewares')

        setActiveCourseware(targetCw)

      }

    }

    const handoutParam = searchParams.get('handout')

    if (handoutParam) {

      const targetHandout = CURATED_HANDOUTS.find(h => h.id === handoutParam)

      if (targetHandout) {

        setActiveHandout(targetHandout)

      }

    }

  }, [searchParams])



  // Separate PDF books

  const pdfBooks = useMemo(() => {

    return books.filter(b => b.ext === '.pdf' || b.isPdf)

  }, [books])



  // Custom user handouts from raw-sources/ or uploaded (.md, .markdown, .txt, .docx)

  const customHandouts = useMemo(() => {
    const allowedExts = new Set(['.md', '.markdown', '.txt', '.docx'])
    return books.filter(
      b => allowedExts.has((b.ext || '').toLowerCase()) && !b.isPdf && !b.isHtml
    )
  }, [books])



  // Combined handouts list

  const allHandouts = useMemo(() => {

    const list: HandoutItem[] = [...CURATED_HANDOUTS]

    // Add custom handouts from raw-sources if any

    customHandouts.forEach(b => {
      const scopedId = b.id || `${b.scope || 'shared'}:${b.relativePath}`

      if (!list.some(h => h.id === scopedId)) {

        list.push({

          id: scopedId,

          title: b.name.replace(/\.(md|markdown|txt|docx)$/i, ''),

          domain: b.domain,

          subject: b.domain === 'cs_408'
            ? '综合'
            : b.domain === 'english'
              ? '考研英语'
              : b.domain === 'politics'
                ? '考研政治'
                : b.domain === 'general'
                  ? '专业课综合'
                  : '高等数学',

          readTime: '15 分钟',

          difficulty: '核心考点',

          tags: [
            b.domain === 'cs_408'
              ? '408'
              : b.domain === 'english'
                ? '英语'
                : b.domain === 'politics'
                  ? '政治'
                  : b.domain === 'general'
                    ? '专业课'
                    : '数学',
            b.category,
            b.ext.replace('.', '').toUpperCase(),
          ],

          summary: `参考讲义：《${b.name}》，归档于 ${b.relativePath}`,

          keyTheorems: ['来自用户知识库自定义讲义', '支持即刻随堂测验与大模型精析'],

          content: '', // loaded on demand

        })

      }

    })

    return list

  }, [customHandouts])



  // Filtered Handouts

  const filteredHandouts = useMemo(() => {
    const activeProfile = activeExamProfile

    return allHandouts.filter(h => {
      const hDomain = (h.domain || 'general') as 'cs_408' | 'math' | 'english' | 'politics' | 'general'
      if (!isDomainEnabled(activeProfile, hDomain)) return false
      if (hDomain === 'math' && !isMathSubSubjectEnabled(activeProfile, h.subject)) return false

      // Subject filter

      if (subjectFilter !== 'all') {

        if (subjectFilter === 'cs_408' && h.domain !== 'cs_408') return false

        if (subjectFilter === 'math' && h.domain !== 'math') return false

        if (subjectFilter === 'politics' && h.domain !== 'politics') return false

        if (subjectFilter === 'english' && h.domain !== 'english') return false

        if (subjectFilter === 'general' && h.domain !== 'general') return false

        if (['数据结构', '计算机组成原理', '操作系统', '计算机网络', '高等数学', '线性代数', '概率论', '马克思主义基本原理', '马克思著作', '时事政治'].includes(subjectFilter)) {

          if (h.subject !== subjectFilter) return false

        }

      }

      // Search query

      if (searchQuery.trim()) {

        const q = searchQuery.toLowerCase()

        const titleMatch = h.title.toLowerCase().includes(q)

        const summaryMatch = h.summary.toLowerCase().includes(q)

        const tagsMatch = h.tags.some(t => t.toLowerCase().includes(q))

        if (!titleMatch && !summaryMatch && !tagsMatch) return false

      }

      return true

    })

  }, [allHandouts, subjectFilter, searchQuery, activeExamProfile])



  // Filtered PDFs

  const filteredPdfs = useMemo(() => {
    const activeProfile = activeExamProfile

    return pdfBooks.filter(b => {
      const bDomain = (b.domain || 'general') as 'cs_408' | 'math' | 'english' | 'politics' | 'general'
      if (!isDomainEnabled(activeProfile, bDomain)) return false

      if (subjectFilter !== 'all') {

        if (subjectFilter === 'cs_408' && b.domain !== 'cs_408') return false

        if (subjectFilter === 'math' && b.domain !== 'math') return false

        if (subjectFilter === 'english' && b.domain !== 'english') return false

        if (subjectFilter === 'politics' && b.domain !== 'politics') return false

        if (subjectFilter === 'general' && b.domain !== 'general') return false

      }

      if (searchQuery.trim()) {

        const q = searchQuery.toLowerCase()

        return b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)

      }

      return true

    })

  }, [pdfBooks, subjectFilter, searchQuery, activeExamProfile])



  // Filtered Coursewares

  const filteredCoursewares = useMemo(() => {
    const activeProfile = activeExamProfile

    return INTERACTIVE_COURSEWARES.filter(c => {
      const cDomain = (c.domain || 'general') as 'cs_408' | 'math' | 'english' | 'politics' | 'general'
      if (!isDomainEnabled(activeProfile, cDomain)) return false
      if (cDomain === 'math' && !isMathSubSubjectEnabled(activeProfile, c.subject)) return false

      if (subjectFilter !== 'all') {

        if (subjectFilter === 'cs_408' && c.domain !== 'cs_408') return false

        if (subjectFilter === 'math' && c.domain !== 'math') return false

        if (subjectFilter === 'politics' && c.domain !== 'politics') return false

        if (['数据结构', '计算机组成原理', '操作系统', '计算机网络', '高等数学', '线性代数', '概率论', '政治史纲', '马克思主义基本原理', '时事政治'].includes(subjectFilter)) {

          if (!c.subject.includes(subjectFilter)) return false

        }

      }

      if (searchQuery.trim()) {

        const q = searchQuery.toLowerCase()

        return c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)

      }

      return true

    })

  }, [subjectFilter, searchQuery, activeExamProfile])



  // Handle open Handout

  const handleOpenHandout = async (handout: HandoutItem) => {

    if (handout.content) {

      setActiveHandout(handout)

    } else {

      // Custom handout, resolve correct relativePath & scope (e.g. personal:raw-sources/...)
      const matchedBook = customHandouts.find(
        b => b.id === handout.id || b.relativePath === handout.id
      )
      let targetRelPath = matchedBook?.relativePath || handout.id
      let targetScope: BookScope | undefined = matchedBook?.scope

      if (!matchedBook) {
        const prefixMatch = handout.id.match(/^(personal|shared):(.+)$/)
        if (prefixMatch) {
          targetScope = prefixMatch[1] as BookScope
          targetRelPath = prefixMatch[2]
        }
      }

      try {

        const res = await api.readBook(targetRelPath, targetScope)

        setActiveHandout({

          ...handout,

          content: res.content || '未找到讲义正文内容'

        })

      } catch (err: any) {

        setBatchResultMsg('读取讲义失败: ' + (err.message || String(err)))

      }

    }

  }



  // Handle Quick Practice for a Handout

  const handleResetHandoutFilters = useCallback(() => {
    setSubjectFilter('all')
    setSearchQuery('')
  }, [])

  const handleOpenCourseware = (item: InteractiveCoursewareItem) => {
    setActiveCourseware(item)
    const newParams = new URLSearchParams(searchParams)
    newParams.set('tab', 'materials')
    newParams.set('cw', item.id)
    setSearchParams(newParams, { replace: true })
  }

  const handlePracticeHandout = (handout: HandoutItem) => {

    setActiveHandout(null)

    const cleanNotePath = handout.id.replace(/^(personal|shared):/, '')

    setPracticeNote({

      title: handout.title,

      content: handout.content || handout.summary,

      path: cleanNotePath

    })

    setPracticeModalOpen(true)

  }



  // Handle Ask AI about Handout

  const handleAskAI = (handout: HandoutItem) => {

    setActiveHandout(null)

    const prompt = `请深度剖析讲义《${handout.title}》的核心考点与真题常见命题陷阱，重点讲解：\n${handout.keyTheorems.join('\n')}`

    sessionStorage.setItem('prefilled_chat_prompt', prompt)

    navigate('/chat')

  }



  return (

    <div className="min-h-full xl:h-full flex flex-col gap-3 sm:gap-4 overflow-visible xl:overflow-hidden pb-4 xl:pb-0">

      {/* Top Banner / Hero - 集成智能资料与题库导入中心 */}

      <div className="bg-surface border border-slate-200/80 rounded-xl p-3 sm:p-5 shadow-xs shrink-0 flex flex-col gap-3">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4">

          <div className="min-w-0">

            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">

              <span className="px-2 py-0.5 rounded-md text-2xs sm:text-2xs font-bold bg-accent-orange/15 text-warm-800 border border-accent-orange/20 whitespace-nowrap leading-tight">

                研学中心

              </span>

              <span className="text-2xs sm:text-xs text-warm-400 whitespace-nowrap leading-tight">

                408 统考与考研数学教研

              </span>

            </div>

            <h1 className="text-sm sm:text-lg md:text-xl font-bold text-warm-800 mt-1 sm:mt-1.5 flex items-center gap-1.5 sm:gap-2 leading-snug">

              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-accent-orange shrink-0" />

              <span className="truncate">讲义与仿真课件工作台</span>

            </h1>

            <p className="text-xs text-warm-500 mt-1 max-w-2xl hidden sm:block">

              精选核心讲义、真题教材与交互式仿真课件，即学即练。

            </p>

          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 self-auto justify-end">

            <button
              type="button"
              onClick={() => navigate('/learn')}
              className="h-7 sm:h-8 px-2 sm:px-3 rounded-lg bg-indigo-600 text-white text-2xs sm:text-xs font-semibold cursor-pointer whitespace-nowrap flex items-center gap-1 leading-none shrink-0 hover:bg-indigo-500 transition-colors shadow-xs"
              title="课堂学习：讲解、例题、小测逐步进行"
            >
              <Presentation className="w-3.5 h-3.5 shrink-0" />
              <span>课堂学习</span>
            </button>
            <button

              type="button"

              onClick={() => window.dispatchEvent(new CustomEvent('open-quick-note'))}

              className="subframe-btn-secondary h-7 sm:h-8 px-2 sm:px-3 text-2xs sm:text-xs font-semibold cursor-pointer whitespace-nowrap flex items-center gap-1 leading-none shrink-0"

              title="一键呼出随手记，记录心得并归档"

            >

              <Edit3 className="w-3.5 h-3.5 text-slate-600 shrink-0" />

              <span className="hidden xs:inline">记批注</span>

              <span className="xs:hidden">批注</span>

            </button>

            <button

              type="button"

              onClick={loadMaterials}

              disabled={loadingBooks}

              className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg border border-slate-200/90 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer shadow-xs"

              title="刷新资料库"

            >

              <RefreshCw className={`w-3.5 h-3.5 ${loadingBooks ? 'animate-spin' : ''}`} />

            </button>

          </div>

        </div>

        {/* 智能资料与题库导入中心（取代原单按钮导入入口） */}

        <div className="rounded-xl border border-indigo-100/90 bg-gradient-to-r from-indigo-50/75 via-white to-blue-50/60 px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 shadow-2xs">

          <div className="flex items-center gap-3 min-w-0">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs shadow-indigo-500/20 shrink-0">

              <BookOpen className="h-4 w-4" />

            </div>

            <div className="min-w-0">

              <div className="flex items-center gap-2 flex-wrap">

                <span className="text-xs sm:text-sm font-bold text-slate-900">智能资料与题库导入中心</span>

                {customQuestionsCount > 0 && (

                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 whitespace-nowrap">

                    已入库 {customQuestionsCount} 道自定义真题

                  </span>

                )}

              </div>

              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 truncate sm:whitespace-normal">

                支持导入手头教材参考书（PDF/MD）、智能文本识别题库、学情画像诊断

              </p>

            </div>

          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">

            <button

              type="button"

              onClick={() => {

                setImportModalDefaultTab('import_quiz')

                setImportModalOpen(true)

              }}

              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-300 text-amber-800 text-xs font-bold shadow-2xs hover:bg-amber-50 transition-all cursor-pointer whitespace-nowrap"

              title="支持粘贴数学公式截图与 408 图表，AI 视觉自动识别转 LaTeX"

            >

              <Camera className="h-3.5 w-3.5 text-amber-600" />

              <span>📸 拍照/截图导错题</span>

            </button>

            <button

              type="button"

              onClick={() => {

                setImportModalDefaultTab('analytics')

                setImportModalOpen(true)

              }}

              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs hover:bg-slate-50 transition-all cursor-pointer whitespace-nowrap"

            >

              <BarChart3 className="h-3.5 w-3.5 text-indigo-600" />

              <span>学情画像</span>

            </button>

            <button

              type="button"

              onClick={() => {

                setImportModalDefaultTab('books')

                setImportModalOpen(true)

              }}

              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-xs shadow-indigo-500/20 hover:bg-indigo-500 transition-all cursor-pointer whitespace-nowrap"

            >

              <Upload className="h-3.5 w-3.5" />

              <span>题库与书架</span>

            </button>

          </div>

        </div>

      </div>



      {/* Subframe Navigation Tabs & Search Bar */}

      <div className="bento-card rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-2 sm:gap-3 shrink-0">

        {/* Navigation tabs - 精简 5 大核心模块 */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 scroll-smooth shrink-0">
          {[
            { key: 'handouts' as Tab, icon: BookOpen, label: '核心讲义', shortLabel: '讲义', count: filteredHandouts.length, tip: '高频必读 · 各科精编核心讲义与公式体系' },
            { key: 'flashcards' as Tab, icon: Sparkles, label: '记忆闪卡', shortLabel: '闪卡', count: null, tip: '每日必刷 · 艾宾浩斯间隔记忆抽认卡' },
            { key: 'materials' as Tab, icon: Code2, label: '仿真课件 & 资料', shortLabel: '课件资料', count: INTERACTIVE_COURSEWARES.length + filteredPdfs.length, dividerAfter: true, tip: '交互单步仿真演示与真题 PDF 教材书架' },
            { key: 'graph' as Tab, icon: Network, label: '全景图谱', shortLabel: '图谱', count: null, tip: '全局脉络 · 双链网络图谱、掌握热力与红黄绿急救舱' },
            { key: 'progress' as Tab, icon: Target, label: '研学进度', shortLabel: '进度', count: null, tip: '复盘诊断 · 各科学习进度追踪与每日备考目标' },
          ].map(t => {
            const TabIcon = t.icon
            return (
              <Fragment key={t.key}>
                <button
                  type="button"
                  title={t.tip}
                  onClick={() => handleTabChange(t.key)}
                  onMouseEnter={() => {
                    if (t.key === 'graph') loadKnowledgeGraph().catch(() => {})
                  }}
                  onFocus={() => {
                    if (t.key === 'graph') loadKnowledgeGraph().catch(() => {})
                  }}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-95 leading-normal ${
                    tab === t.key
                      ? 'bg-slate-900 text-white shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <TabIcon className={`w-3.5 h-3.5 shrink-0 ${tab === t.key ? 'text-white' : 'text-slate-400'}`} />
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="sm:hidden">{t.shortLabel}</span>
                  {t.count !== null && (
                    <span className={`text-2xs px-1.5 py-0.5 rounded-md font-mono leading-none inline-flex items-center justify-center shrink-0 ${
                      tab === t.key ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-500 border border-slate-200/60'
                    }`}>
                      {t.count}
                    </span>
                  )}
                </button>
                {t.dividerAfter && (
                  <span className="h-3.5 w-px bg-slate-200/80 mx-0.5 shrink-0 hidden sm:block" aria-hidden="true" />
                )}
              </Fragment>
            )
          })}

        </div>



        {/* Right Filter & Search */}

        <div className="flex items-center gap-1.5 sm:gap-2 w-full xl:w-auto pt-1 xl:pt-0 border-t xl:border-t-0 border-slate-200/60">

          {/* Search box */}

          <div className="relative flex-1 xl:w-44">

            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />

            <input

              type="text"

              placeholder="搜索资料/考点..."

              value={searchQuery}

              onChange={e => setSearchQuery(e.target.value)}

              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 outline-none transition-all"

            />

          </div>



          {/* Subject Selector */}

          <select

            value={subjectFilter}

            onChange={e => setSubjectFilter(e.target.value)}

            className="text-xs bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 outline-none shrink-0 transition-all cursor-pointer"

          >

            <option value="all">全部学科</option>

            {isDomainEnabled(activeExamProfile, 'cs_408') && (
              <>
                <option value="cs_408">408 计算机</option>
                <option value="数据结构">数据结构</option>
                <option value="计算机组成原理">计组与流水线</option>
                <option value="操作系统">操作系统</option>
                <option value="计算机网络">计算机网络</option>
              </>
            )}

            {isDomainEnabled(activeExamProfile, 'math') && (
              <>
                <option value="math">考研数学</option>
                <option value="高等数学">高等数学</option>
                <option value="线性代数">线性代数</option>
                {isMathSubSubjectEnabled(activeExamProfile, '概率论') && (
                  <option value="概率论">概率统计</option>
                )}
              </>
            )}

            {isDomainEnabled(activeExamProfile, 'politics') && (
              <>
                <option value="politics">考研政治</option>
                <option value="政治史纲">政治史纲</option>
                <option value="马克思主义基本原理">马克思主义基本原理</option>
                <option value="马克思著作">马克思经典著作</option>
                <option value="时事政治">时事政治</option>
              </>
            )}

            {isDomainEnabled(activeExamProfile, 'english') && (
              <option value="english">考研英语</option>
            )}

            <option value="general">其他考研资料</option>

          </select>

        </div>

      </div>



      {batchResultMsg && !(tab === 'materials' && materialsSubTab === 'pdfs') && (
        <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2 shrink-0">
          <span className="truncate">{batchResultMsg}</span>
          <button
            type="button"
            onClick={() => setBatchResultMsg(null)}
            className="text-amber-700 hover:text-amber-900 underline shrink-0 cursor-pointer"
          >
            关闭
          </button>
        </div>
      )}

      {/* Main Tab Content */}

      <div className="flex-1 overflow-visible xl:overflow-y-auto pr-0 sm:pr-1 min-h-0">

        <Suspense fallback={<div className="py-12 flex justify-center text-xs text-slate-400"><Loader2 className="w-4 h-4 animate-spin mr-2 text-indigo-500" />正在按需渲染视图...</div>}>

          {/* TAB: 全景图谱与掌握热力急救 */}
          {tab === 'graph' && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 px-3 py-2 shadow-2xs">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setGraphSubTab('graph')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      graphSubTab === 'graph'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <Network className="w-3.5 h-3.5 text-indigo-600" />
                    <span>全景图谱 & 热力分布</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGraphSubTab('topology')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      graphSubTab === 'topology'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-rose-500" />
                    <span>红黄绿考点急救舱</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-quick-note'))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 font-medium transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>针对考点批注</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange('handouts')}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors cursor-pointer"
                  >
                    返回讲义 →
                  </button>
                </div>
              </div>

              {graphSubTab === 'graph' ? (
                <div className="flex-1 w-full bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs relative min-h-[600px] h-[calc(100dvh-215px)] flex flex-col">
                  <div className="flex-1 min-h-0 flex flex-col relative w-full overflow-hidden p-2 sm:p-3">
                    <ChunkErrorBoundary title="知识图谱加载失败" className="h-full w-full">
                      <Suspense fallback={<SuspenseTimeoutFallback label="正在装载考研知识双链拓扑..." className="h-full" />}>
                        <KnowledgeGraph
                          embedded
                          externalSubjectFilter={subjectFilter}
                          externalSearchQuery={searchQuery}
                          onClearExternalFilters={() => {
                            setSubjectFilter('all')
                            setSearchQuery('')
                          }}
                        />
                      </Suspense>
                    </ChunkErrorBoundary>
                  </div>
                </div>
              ) : (
                <MasteryTopologyView
                  externalSubjectFilter={subjectFilter}
                  externalSearchQuery={searchQuery}
                />
              )}
            </div>
          )}

          {/* TAB: 408 / 全科易忘考点记忆闪卡 */}
          {tab === 'flashcards' && <FlashcardsTab />}

        </Suspense>

        {/* TAB: 核心讲义精读 */}
        {tab === 'handouts' && (
          <HandoutsTab filteredHandouts={filteredHandouts} onResetFilters={handleResetHandoutFilters} handleOpenHandout={handleOpenHandout} handlePracticeHandout={handlePracticeHandout} />
        )}

        {/* TAB: 仿真课件 & 真题教材资料合集 */}
        {tab === 'materials' && (
          <div className="space-y-3 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 px-3 py-2 shadow-2xs">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setMaterialsSubTab('coursewares')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    materialsSubTab === 'coursewares'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>交互仿真课件 ({filteredCoursewares.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMaterialsSubTab('pdfs')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    materialsSubTab === 'pdfs'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                  <span>真题教材 PDF ({filteredPdfs.length})</span>
                </button>
              </div>
              <span className="text-2xs text-slate-400">
                {materialsSubTab === 'coursewares' ? '数据结构算法与高数单步演示动画' : '原版电子教材与历年真题批注书架'}
              </span>
            </div>

            {materialsSubTab === 'coursewares' ? (
              <CoursewaresTab filteredCoursewares={filteredCoursewares} onOpenCourseware={handleOpenCourseware} />
            ) : (
              <PdfShelfTab books={books} filteredPdfs={filteredPdfs} batchExtracting={batchExtracting} batchResultMsg={batchResultMsg} handleBatchExtractAll={handleBatchExtractAll} handleDeleteBook={handleDeleteBook} handleOpenRename={handleOpenRename} setActivePdf={setActivePdf} setBatchResultMsg={setBatchResultMsg} setExtractingBook={setExtractingBook} setImportModalOpen={setImportModalOpen} />
            )}
          </div>
        )}

        {/* TAB: 科目研学进度诊断中心 */}
        {tab === 'progress' && (
          <div className="space-y-3 animate-fade-in">
            <Suspense fallback={<div className="py-12 flex justify-center text-xs text-slate-400"><Loader2 className="w-4 h-4 animate-spin mr-2 text-neutral-700" />正在装载研学进度诊断中心...</div>}>
              <ProgressDashboardTab onSwitchTab={handleTabChange} />
            </Suspense>
          </div>
        )}

      </div>



      {/* Modals 异步懒加载容器 */}

      <Suspense fallback={null}>

        <HandoutReaderModal

          isOpen={!!activeHandout}

          onClose={() => setActiveHandout(null)}

          handout={activeHandout}

          onPractice={handlePracticeHandout}

          onAskAI={handleAskAI}

        />



        <PdfViewerModal

          isOpen={!!activePdf}

          onClose={() => setActivePdf(null)}

          book={activePdf}

          onExtractAi={() => {

            const current = activePdf

            setActivePdf(null)

            if (current) setExtractingBook(current)

          }}

        />



        {extractingBook && (

          <BookExtractModal

            book={extractingBook}

            onClose={() => setExtractingBook(null)}

            onSuccess={() => {

              loadMaterials()

            }}

          />

        )}



        <CoursewareViewerModal

          isOpen={!!activeCourseware}

          onClose={() => {

            setActiveCourseware(null)

            if (searchParams.has('cw') || searchParams.has('courseware')) {

              const newParams = new URLSearchParams(searchParams)

              newParams.delete('cw')

              newParams.delete('courseware')

              setSearchParams(newParams, { replace: true })

            }

          }}

          item={activeCourseware}

          onPractice={(item) => {

            setActiveCourseware(null)

            if (searchParams.has('cw') || searchParams.has('courseware')) {

              const newParams = new URLSearchParams(searchParams)

              newParams.delete('cw')

              newParams.delete('courseware')

              setSearchParams(newParams, { replace: true })

            }

            setPracticeNote({

              title: item.title,

              content: item.summary + '\n' + item.learningPoints.join('\n'),

              path: item.id

            })

            setPracticeModalOpen(true)

          }}

        />



        <QuickPracticeModal

          isOpen={practiceModalOpen}

          onClose={() => setPracticeModalOpen(false)}

          noteTitle={practiceNote.title}

          noteContent={practiceNote.content}

          notePath={practiceNote.path}

        />



        <ImportResourceModal

          isOpen={importModalOpen}

          defaultTab={importModalDefaultTab}

          onClose={() => {

            setImportModalOpen(false)

            loadMaterials()

          }}

          onQuestionsUpdated={loadMaterials}

          onBooksUpdated={loadMaterials}

        />

      </Suspense>



      {/* 修改教材/资料名称弹窗 */}

      {renamingBook && createPortal(

        <div

          onClick={() => setRenamingBook(null)}

          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in modal-backdrop-contain"

        >

          <div

            onClick={e => e.stopPropagation()}

            className="bg-white rounded-2xl border border-cream-300 shadow-xl w-[90vw] sm:w-full max-w-sm max-h-[78dvh] overflow-y-auto modal-scroll-contain p-4 sm:p-5 animate-scale-up"

          >

            <div className="flex items-center justify-between border-b border-cream-200 pb-3 mb-4">

              <div className="flex items-center gap-2.5">

                <div className="p-2 bg-amber-50 rounded-xl text-amber-600 border border-amber-200">

                  <Edit3 className="w-4 h-4" />

                </div>

                <div>

                  <h3 className="text-sm font-bold text-warm-800">修改教材 / 资料名称</h3>

                  <p className="text-2xs text-warm-400">重命名后将同步更新磁盘文件名与知识库关联</p>

                </div>

              </div>

              <button

                type="button"

                onClick={() => setRenamingBook(null)}

                className="p-1 rounded-lg text-warm-400 hover:text-warm-700 hover:bg-cream-100 cursor-pointer"

              >

                <XCircle className="w-4 h-4" />

              </button>

            </div>



            <div className="space-y-4">

              <div>

                <label className="block text-xs font-semibold text-warm-600 mb-1.5">

                  原文件名

                </label>

                <div className="text-xs font-mono text-warm-500 bg-cream-100/80 p-2.5 rounded-xl border border-cream-200 break-all select-all">

                  {renamingBook.name}

                </div>

              </div>



              <div>

                <div className="flex items-center justify-between mb-1.5">

                  <label className="text-xs font-semibold text-warm-700">

                    新文件名

                  </label>

                  <div className="flex items-center gap-2">

                    <button

                      type="button"

                      onClick={handleQuickCleanName}

                      className="text-2xs text-amber-600 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-md transition-colors cursor-pointer"

                      title="快速去除随机长哈希与时间戳后缀"

                    >

                      🧹 一键去杂乱后缀

                    </button>

                    <button

                      type="button"

                      onClick={handleSuggestName}

                      disabled={isSuggestingName}

                      className="flex items-center gap-1 text-2xs text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-md transition-colors cursor-pointer disabled:opacity-50"

                      title="让 AI 读取前言目录提炼标准书名"

                    >

                      <Sparkles className="w-3 h-3 text-amber-500" />

                      <span>{isSuggestingName ? 'AI 识别中...' : 'AI 智能识名'}</span>

                    </button>

                  </div>

                </div>

                <input

                  type="text"

                  value={newBookName}

                  onChange={e => setNewBookName(e.target.value)}

                  onKeyDown={e => {

                    if (e.key === 'Enter') {
                      e.preventDefault()
                      if (e.nativeEvent.isComposing || (e as any).keyCode === 229) return
                      handleConfirmRename()
                    }

                    if (e.key === 'Escape') setRenamingBook(null)

                  }}

                  autoFocus

                  placeholder="请输入规范书名，例如：2026操作系统高分笔记.pdf"

                  className="w-full text-xs bg-cream-50 border border-cream-300 focus:border-accent-orange focus:ring-1 focus:ring-accent-orange rounded-xl p-2.5 outline-hidden text-warm-800"

                />

                <p className="text-2xs text-warm-400 mt-1">

                  提示：如未填写扩展名，系统将自动保持原扩展名（{renamingBook.ext}）

                </p>

              </div>



              <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-cream-200/60">

                <button

                  type="button"

                  onClick={() => setRenamingBook(null)}

                  disabled={isRenaming}

                  className="px-3.5 py-1.5 rounded-xl border border-cream-300 text-warm-600 hover:bg-cream-100 text-xs font-medium cursor-pointer"

                >

                  取消

                </button>

                <button

                  type="button"

                  onClick={handleConfirmRename}

                  disabled={isRenaming || !newBookName.trim() || newBookName.trim() === renamingBook.name}

                  className="px-4 py-1.5 rounded-xl bg-accent-orange hover:bg-accent-orange/90 text-white text-xs font-semibold shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5"

                >

                  {isRenaming && <Loader2 className="w-3.5 h-3.5 animate-spin" />}

                  <span>{isRenaming ? '保存中...' : '确认重命名'}</span>

                </button>

              </div>

            </div>

          </div>

        </div>,

        document.body

      )}

    </div>

  )

}

import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  Plus,
  Star,
  RotateCw,
  CheckCircle2,
  Flame,
  Brain,
  Trash2,
  Edit3,
  X,
  Search,
  Layers,
  HelpCircle,
  FolderDown,
  RefreshCw,
  Lightbulb,
  AlertTriangle,
  Smile,
  Frown,
  Gamepad2,
  FileText,
  Check
} from 'lucide-react'
import MarkdownRenderer from '../MarkdownRenderer'
import FlashcardGameModal from './FlashcardGameModal'
import { getAuthHeaders } from '../../services/auth'

export interface FlashcardItem {
  id: string
  title: string
  domain: 'cs_408' | 'math' | 'politics'
  subject: string
  chapter?: string
  front: string
  back: string
  mnemonic?: string
  pitfall?: string
  isForgotten: boolean
  difficulty: 'easy' | 'medium' | 'hard'
  tags: string[]
  repetition: number
  intervalDays: number
  easinessFactor: number
  reviewCount: number
  masteryLevel: number
  lastReviewedAt?: string
  nextReviewAt?: string
  createdAt: string
  updatedAt: string
  sourceNotePath?: string
  sourceLine?: number
  sourceSyntax?: 'qa' | 'cloze'
}

const CS408_SUBJECT_OPTIONS = ['数据结构', '计算机组成原理', '操作系统', '计算机网络']
const MATH_SUBJECT_OPTIONS = ['高等数学', '线性代数', '概率论与数理统计']
const POLITICS_SUBJECT_OPTIONS = ['马克思主义基本原理', '马克思著作', '毛中特', '史纲', '时事政治']

function inferDomainBySubject(subject: string): 'cs_408' | 'math' | 'politics' {
  if (MATH_SUBJECT_OPTIONS.includes(subject)) return 'math'
  if (POLITICS_SUBJECT_OPTIONS.includes(subject)) return 'politics'
  return 'cs_408'
}

export default function FlashcardsTab() {
  const navigate = useNavigate()
  const [cards, setCards] = useState<FlashcardItem[]>([])
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [domainFilter, setDomainFilter] = useState<'all' | 'cs_408' | 'math' | 'politics'>('all')
  const [subjectFilter, setSubjectFilter] = useState<string>('all')
  const [onlyForgotten, setOnlyForgotten] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // 翻转状态记录 { [cardId]: boolean }
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({})

  // 统一闪卡背诵闯关弹窗
  const [gameModalOpen, setGameModalOpen] = useState(false)

  // 新建/编辑卡片弹窗
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editingCard, setEditingCard] = useState<Partial<FlashcardItem> | null>(null)

  // AI 智能生成卡片弹窗
  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [aiConceptInput, setAiConceptInput] = useState('')
  const [aiSubject, setAiSubject] = useState('操作系统')
  const [isGeneratingAi, setIsGeneratingAi] = useState(false)

  // 指定保存闪卡到知识库弹窗 & 单卡快捷保存状态
  const [exportModalOpen, setExportModalOpen] = useState(false)
  const [selectedExportIds, setSelectedExportIds] = useState<Set<string>>(new Set())
  const [exportSearch, setExportSearch] = useState('')
  const [exportSubjectFilter, setExportSubjectFilter] = useState<string>('all')
  const [isExporting, setIsExporting] = useState(false)
  const [exportingSingleId, setExportingSingleId] = useState<string | null>(null)
  const [savedSingleIds, setSavedSingleIds] = useState<Set<string>>(new Set())

  // 加载卡片列表
  const loadCards = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const res = await fetch('/api/flashcards/list', {
        headers: getAuthHeaders(),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLoadError(data?.error || `加载个人闪卡失败 (HTTP ${res.status})`)
        return
      }
      if (Array.isArray(data.cards)) {
        setCards(data.cards)
      }
    } catch (err: any) {
      console.error('Failed to load flashcards:', err)
      setLoadError(err?.message || '网络连接异常，未能加载个人闪卡')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCards()
  }, [loadCards])

  // 切换单张卡片翻转
  const toggleFlip = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation()
    setFlippedMap(prev => ({ ...prev, [id]: !prev[id] }))
  }

  // 切换【容易遗忘 ⭐】标记
  const handleToggleForgotten = async (id: string, currentVal: boolean, e?: React.MouseEvent) => {
    e?.stopPropagation()
    try {
      const res = await fetch('/api/flashcards/toggle-forgotten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ id, isForgotten: !currentVal })
      })
      const data = await res.json()
      if (data.success && data.card) {
        setCards(prev => prev.map(c => c.id === id ? data.card : c))
      }
    } catch (err) {
      console.error('Toggle forgotten error:', err)
    }
  }

  // 提交复习评分（记住 / 遗忘）
  const handleReviewCard = async (id: string, remembered: boolean, e?: React.MouseEvent) => {
    e?.stopPropagation()
    try {
      const res = await fetch('/api/flashcards/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ id, remembered })
      })
      const data = await res.json()
      if (data.success && data.card) {
        setCards(prev => prev.map(c => c.id === id ? data.card : c))
      }
    } catch (err) {
      console.error('Review card error:', err)
    }
  }

  // 删除卡片
  const handleDeleteCard = async (id: string, title: string, e?: React.MouseEvent) => {
    e?.stopPropagation()
    if (!window.confirm(`确定要删除卡片《${title}》吗？`)) return
    try {
      const res = await fetch(`/api/flashcards/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      const data = await res.json()
      if (data.success) {
        setCards(prev => prev.filter(c => c.id !== id))
      } else if (data.error) {
        alert(data.error)
      }
    } catch (err) {
      console.error('Delete card error:', err)
    }
  }

  // 保存新建/编辑卡片
  const handleSaveCard = async () => {
    if (!editingCard?.title?.trim() || !editingCard?.front?.trim() || !editingCard?.back?.trim()) {
      alert('请完整填写标题、正面问题和背面解析')
      return
    }

    try {
      if (editingCard.id) {
        // 更新
        const res = await fetch(`/api/flashcards/${editingCard.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify(editingCard)
        })
        const data = await res.json()
        if (data.success) {
          setCards(prev => prev.map(c => c.id === editingCard.id ? data.card : c))
          setEditModalOpen(false)
        } else {
          alert(data.error || '更新卡片失败')
        }
      } else {
        // 新建
        const res = await fetch('/api/flashcards/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify(editingCard)
        })
        const data = await res.json()
        if (data.success) {
          setCards(prev => [data.card, ...prev])
          setEditModalOpen(false)
        } else {
          alert(data.error || '创建卡片失败')
        }
      }
    } catch (err: any) {
      alert('保存卡片失败: ' + err.message)
    }
  }

  // AI 智能提炼卡片
  const handleAiGenerate = async () => {
    if (!aiConceptInput.trim()) {
      alert('请输入要制作卡片的考点概念（例如：Cache直接映射计算、PV操作生产者消费者）')
      return
    }

    setIsGeneratingAi(true)
    try {
      const res = await fetch('/api/flashcards/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({
          concept: aiConceptInput.trim(),
          subject: aiSubject,
          domain: inferDomainBySubject(aiSubject)
        })
      })
      const data = await res.json()
      if (data.success && data.cardData) {
        setEditingCard({
          ...data.cardData,
          isForgotten: true,
          difficulty: 'medium'
        })
        setAiModalOpen(false)
        setEditModalOpen(true)
      } else {
        alert(data.error || 'AI 生成卡片失败')
      }
    } catch (err: any) {
      alert('AI 生成异常: ' + err.message)
    } finally {
      setIsGeneratingAi(false)
    }
  }

  // 打开选择保存闪卡到知识库弹窗（默认仅预选当前筛选结果或易忘卡片，避免无脑全量覆盖）
  const openExportModal = () => {
    const preselected = filteredCards.length > 0
      ? filteredCards.map(c => c.id)
      : cards.filter(c => c.isForgotten).map(c => c.id)
    setSelectedExportIds(new Set(preselected))
    setExportSearch('')
    setExportSubjectFilter(subjectFilter !== 'all' ? subjectFilter : 'all')
    setExportModalOpen(true)
  }

  // 导出指定闪卡到个人知识库 (wiki/03-记忆闪卡/)
  const handleExportObsidian = async (targetIds: string[], singleCardId?: string) => {
    if (!targetIds.length) {
      alert('请至少勾选 1 张要保存到知识库的闪卡！')
      return
    }
    if (singleCardId) {
      setExportingSingleId(singleCardId)
    } else {
      setIsExporting(true)
    }
    try {
      const res = await fetch('/api/flashcards/export-obsidian', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ cardIds: targetIds }),
      })
      const data = await res.json()
      if (data.success) {
        if (singleCardId) {
          setSavedSingleIds(prev => new Set(prev).add(singleCardId))
          setTimeout(() => {
            setSavedSingleIds(prev => {
              const next = new Set(prev)
              next.delete(singleCardId)
              return next
            })
          }, 2500)
        } else {
          setExportModalOpen(false)
          alert(data.message || `已成功将 ${data.exportedCount ?? targetIds.length} 张闪卡保存到知识库！`)
        }
      } else if (data.error) {
        alert(data.error)
      }
    } catch (err: any) {
      alert('保存至知识库异常: ' + err.message)
    } finally {
      setIsExporting(false)
      setExportingSingleId(null)
    }
  }

  // 切换一级领域时，重置不匹配的二级学科筛选
  const handleDomainChange = (nextDomain: 'all' | 'cs_408' | 'math' | 'politics') => {
    setDomainFilter(nextDomain)
    if (subjectFilter === 'all') return
    if (nextDomain === 'cs_408' && !CS408_SUBJECT_OPTIONS.includes(subjectFilter)) {
      setSubjectFilter('all')
    } else if (nextDomain === 'math' && !MATH_SUBJECT_OPTIONS.includes(subjectFilter)) {
      setSubjectFilter('all')
    } else if (nextDomain === 'politics' && !POLITICS_SUBJECT_OPTIONS.includes(subjectFilter)) {
      setSubjectFilter('all')
    }
  }

  // 全科各领域总览统计
  const domainOverview = useMemo(() => {
    const calc = (list: FlashcardItem[]) => ({
      total: list.length,
      forgotten: list.filter(c => c.isForgotten).length,
      mastered: list.filter(c => c.masteryLevel >= 3).length,
      due: list.filter(c => !c.nextReviewAt || new Date(c.nextReviewAt) <= new Date()).length,
    })
    return {
      all: calc(cards),
      cs_408: calc(cards.filter(c => c.domain === 'cs_408')),
      math: calc(cards.filter(c => c.domain === 'math')),
      politics: calc(cards.filter(c => c.domain === 'politics')),
    }
  }, [cards])

  // 当前所选领域 + 学科作用域内的统计数据（驱动顶部 4 张看板卡片）
  const scopedCards = useMemo(() => {
    return cards.filter(c => {
      if (domainFilter !== 'all' && c.domain !== domainFilter) return false
      if (subjectFilter !== 'all' && c.subject !== subjectFilter) return false
      return true
    })
  }, [cards, domainFilter, subjectFilter])

  const stats = useMemo(() => {
    const total = scopedCards.length
    const forgotten = scopedCards.filter(c => c.isForgotten).length
    const mastered = scopedCards.filter(c => c.masteryLevel >= 3).length
    const due = scopedCards.filter(c => !c.nextReviewAt || new Date(c.nextReviewAt) <= new Date()).length
    return { total, forgotten, mastered, due }
  }, [scopedCards])

  const scopeMeta = useMemo(() => {
    if (subjectFilter !== 'all') {
      return {
        title: `${subjectFilter} · 专项闪卡库`,
        desc: '当前已按二级学科精确过滤，点击顶部切换可回到全科视图',
      }
    }
    if (domainFilter === 'cs_408') {
      return {
        title: '408 计算机核心闪卡库',
        desc: '涵盖数据结构、计组、操作系统与计算机网络高频易忘点',
      }
    }
    if (domainFilter === 'math') {
      return {
        title: '考研数学公式与核心库',
        desc: '涵盖高数、线代、概率论必背公式、恒等式与证明套路',
      }
    }
    if (domainFilter === 'politics') {
      return {
        title: '考研政治（马原/时政）闪卡库',
        desc: '涵盖马原哲学/政经公式、经典著作、毛中特史纲与时政',
      }
    }
    return {
      title: '考研全科记忆闪卡库',
      desc: `408 ${domainOverview.cs_408.total} 张 · 数学 ${domainOverview.math.total} 张 · 政治/马原 ${domainOverview.politics.total} 张`,
    }
  }, [domainFilter, subjectFilter, domainOverview])

  // 过滤后的卡片列表
  const filteredCards = useMemo(() => {
    return scopedCards.filter(c => {
      if (onlyForgotten && !c.isForgotten) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = c.title.toLowerCase().includes(q)
        const matchFront = c.front.toLowerCase().includes(q)
        const matchBack = c.back.toLowerCase().includes(q)
        const matchMnemonic = (c.mnemonic || '').toLowerCase().includes(q)
        if (!matchTitle && !matchFront && !matchBack && !matchMnemonic) return false
      }
      return true
    })
  }, [scopedCards, onlyForgotten, searchQuery])

  return (
    <div className="space-y-5">
      {loadError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={loadCards}
            className="px-3 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-colors cursor-pointer shrink-0"
          >
            重新加载
          </button>
        </div>
      )}
      {/* 0. 一级学科领域切换栏（全科 / 408 / 考研数学 / 考研政治） */}
      <div className="bg-surface border border-cream-200 rounded-2xl p-3 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-xs font-semibold text-warm-500 mr-1">学科领域：</span>
          <button
            type="button"
            onClick={() => handleDomainChange('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              domainFilter === 'all'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'bg-cream-100 text-warm-700 hover:bg-cream-200'
            }`}
          >
            <span>🌐 全部学科</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${domainFilter === 'all' ? 'bg-white/20 text-white' : 'bg-white text-warm-600'}`}>
              {domainOverview.all.total}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDomainChange('cs_408')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              domainFilter === 'cs_408'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/60'
            }`}
          >
            <span>🖥️ 408 计算机</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${domainFilter === 'cs_408' ? 'bg-white/20 text-white' : 'bg-white/80 text-indigo-700'}`}>
              {domainOverview.cs_408.total}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDomainChange('math')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              domainFilter === 'math'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60'
            }`}
          >
            <span>📐 考研数学</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${domainFilter === 'math' ? 'bg-white/20 text-white' : 'bg-white/80 text-emerald-700'}`}>
              {domainOverview.math.total}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDomainChange('politics')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              domainFilter === 'politics'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/60'
            }`}
          >
            <span>🏛️ 考研政治 · 马原</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${domainFilter === 'politics' ? 'bg-white/20 text-white' : 'bg-white/80 text-rose-700'}`}>
              {domainOverview.politics.total}
            </span>
          </button>
        </div>

        <div className="text-[11px] text-warm-400 hidden sm:flex items-center gap-2">
          <span>易忘分布：408({domainOverview.cs_408.forgotten}) · 数学({domainOverview.math.forgotten}) · 政治({domainOverview.politics.forgotten})</span>
        </div>
      </div>

      {/* 1. 顶部数据看板与快捷行动栏 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-surface border border-cream-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-warm-500 mb-1">
            <span className="truncate font-medium">{scopeMeta.title}</span>
            <Layers className="w-4 h-4 text-warm-400 shrink-0" />
          </div>
          <div className="text-2xl font-bold text-warm-800">
            {stats.total} <span className="text-xs font-normal text-warm-400">张知识卡</span>
          </div>
          <div className="text-2xs text-warm-500 mt-1 truncate" title={scopeMeta.desc}>{scopeMeta.desc}</div>
        </div>

        <div className="bg-surface border border-amber-200/80 bg-amber-50/20 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-amber-700 font-semibold mb-1">
            <span>🔥 容易遗忘考点</span>
            <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>
          <div className="text-2xl font-bold text-amber-600">
            {stats.forgotten} <span className="text-xs font-normal text-amber-500/80">个高频易忘点</span>
          </div>
          <div className="text-2xs text-amber-600/80 mt-1">标记星标，支持高强度反复唤醒</div>
        </div>

        <div className="bg-surface border border-indigo-200/80 bg-indigo-50/20 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-indigo-700 font-semibold mb-1">
            <span>今日待强化复习</span>
            <Brain className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-indigo-600">
            {stats.due} <span className="text-xs font-normal text-indigo-500/80">张到期复习</span>
          </div>
          <div className="text-2xs text-indigo-600/80 mt-1">基于 SuperMemo-2 艾宾浩斯科学调度</div>
        </div>

        <div className="bg-surface border border-emerald-200/80 bg-emerald-50/20 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-emerald-700 font-semibold mb-1">
            <span>已牢固掌握</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">
            {stats.mastered} <span className="text-xs font-normal text-emerald-500/80">个核心要点</span>
          </div>
          <div className="text-2xs text-emerald-600/80 mt-1">连续 3 轮以上正确回忆</div>
        </div>
      </div>

      {/* 2. 行动操作区与筛选栏 */}
      <div className="bg-surface border border-cream-200 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* 左侧：统一开始背诵入口与新建 */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setGameModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-sm shadow-amber-500/20 hover:from-amber-600 hover:to-orange-600 transition-all cursor-pointer active:scale-[0.98]"
            title="一站式开启背诵或闯关：支持按科目、章节、易忘点与全库抽取，含速认翻卡与四选一速答"
          >
            <Gamepad2 className="w-4 h-4 text-amber-100" />
            <span>开始背诵 · 闪卡闯关 ({onlyForgotten ? stats.forgotten : stats.due})</span>
          </button>

          <button
            onClick={() => {
              const defaultSubject =
                domainFilter === 'math'
                  ? '高等数学'
                  : domainFilter === 'politics'
                  ? '马克思主义基本原理'
                  : '操作系统'
              setEditingCard({
                title: '',
                domain: inferDomainBySubject(defaultSubject),
                subject: defaultSubject,
                chapter: '核心考点',
                front: '',
                back: '',
                mnemonic: '',
                pitfall: '',
                isForgotten: true,
                difficulty: 'medium',
                tags: ['自定义考点']
              })
              setEditModalOpen(true)
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-cream-300 text-warm-700 text-xs font-semibold hover:bg-cream-100 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新建卡片</span>
          </button>

          <button
            onClick={() => {
              if (domainFilter === 'math') setAiSubject('高等数学')
              else if (domainFilter === 'politics') setAiSubject('马克思主义基本原理')
              else if (domainFilter === 'cs_408') setAiSubject('操作系统')
              setAiModalOpen(true)
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold shadow-xs hover:from-purple-500 hover:to-indigo-500 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI 智能提炼卡片</span>
          </button>

          <button
            onClick={openExportModal}
            disabled={cards.length === 0}
            className="flex items-center gap-1 px-2.5 py-2 rounded-xl border border-cream-200 text-warm-600 hover:text-warm-900 hover:bg-cream-100 disabled:opacity-40 transition-colors cursor-pointer text-xs font-semibold"
            title="自主勾选要保存到个人知识库 (wiki/03-记忆闪卡/) 的闪卡"
          >
            <FolderDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">存知识库</span>
          </button>
        </div>

        {/* 右侧：筛选与搜索 */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setOnlyForgotten(!onlyForgotten)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
              onlyForgotten
                ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                : 'bg-cream-100 text-warm-600 border-cream-200 hover:bg-cream-200'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyForgotten ? 'fill-white text-white' : 'text-amber-500'}`} />
            <span>仅看易忘点</span>
          </button>

          <select
            value={subjectFilter}
            onChange={e => setSubjectFilter(e.target.value)}
            className="text-xs rounded-xl border border-cream-300 px-2.5 py-1.5 bg-white text-warm-700 focus:outline-none focus:ring-1 focus:ring-accent-orange"
          >
            <option value="all">
              {domainFilter === 'all' ? '全学科卡片' : '当前领域全部学科'}
            </option>
            {(domainFilter === 'all' || domainFilter === 'cs_408') && (
              <optgroup label="408 计算机综合">
                {CS408_SUBJECT_OPTIONS.map(s => (
                  <option key={s} value={s}>408 · {s}</option>
                ))}
              </optgroup>
            )}
            {(domainFilter === 'all' || domainFilter === 'math') && (
              <optgroup label="考研数学">
                {MATH_SUBJECT_OPTIONS.map(s => (
                  <option key={s} value={s}>数学 · {s}</option>
                ))}
              </optgroup>
            )}
            {(domainFilter === 'all' || domainFilter === 'politics') && (
              <optgroup label="考研政治 · 马原">
                {POLITICS_SUBJECT_OPTIONS.map(s => (
                  <option key={s} value={s}>政治 · {s}</option>
                ))}
              </optgroup>
            )}
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-warm-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索卡片标题/口诀..."
              className="text-xs rounded-xl border border-cream-300 pl-8 pr-3 py-1.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-accent-orange w-40"
            />
          </div>
        </div>
      </div>

      {/* 3. 知识点卡片流网格 */}
      {loading ? (
        <div className="py-16 text-center text-xs text-warm-400 flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-accent-orange" />
          <span>正在加载记忆闪卡库...</span>
        </div>
      ) : filteredCards.length === 0 ? (
        <div className="py-16 text-center bg-surface border border-cream-200 rounded-2xl p-6">
          <Brain className="w-10 h-10 text-warm-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-warm-700">暂无符合条件的知识点卡片</h4>
          <p className="text-xs text-warm-400 mt-1">
            {onlyForgotten ? '太棒了！当前没有标记为易忘的考点，继续保持！' : '点击上方“新建卡片”或“AI 智能提炼卡片”添加新的考研核心记忆卡。'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map(card => {
            const isFlipped = Boolean(flippedMap[card.id])
            const isCs = card.domain === 'cs_408'

            return (
              <div
                key={card.id}
                className={`bg-surface border rounded-2xl transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-sm ${
                  card.isForgotten ? 'border-amber-300 ring-1 ring-amber-200/60 bg-amber-50/10' : 'border-cream-200 hover:border-cream-300'
                }`}
              >
                {/* 卡片头部 */}
                <div className="p-4 pb-2 border-b border-cream-100 flex items-center justify-between gap-2 bg-cream-50/40">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`px-2 py-0.5 rounded text-2xs font-bold shrink-0 ${
                      isCs ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/60' : card.domain === 'politics' ? 'bg-red-50 text-red-700 border border-red-200/60' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                    }`}>
                      {card.subject}
                    </span>
                    {card.chapter && (
                      <span className="text-2xs text-warm-400 truncate">
                        {card.chapter}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={e => {
                        e.stopPropagation()
                        void handleExportObsidian([card.id], card.id)
                      }}
                      disabled={exportingSingleId === card.id}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        savedSingleIds.has(card.id)
                          ? 'text-emerald-600 bg-emerald-50'
                          : 'text-warm-400 hover:text-indigo-600 hover:bg-indigo-50'
                      }`}
                      title={savedSingleIds.has(card.id) ? '已保存到知识库 (wiki/03-记忆闪卡/)' : '仅将此卡片保存到个人知识库'}
                    >
                      {exportingSingleId === card.id ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : savedSingleIds.has(card.id) ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <FolderDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={e => handleToggleForgotten(card.id, card.isForgotten, e)}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        card.isForgotten ? 'text-amber-500 hover:text-amber-600 bg-amber-50' : 'text-warm-300 hover:text-amber-500'
                      }`}
                      title={card.isForgotten ? '已标记为容易遗忘，点击取消' : '标记为容易遗忘（反复强化记忆）'}
                    >
                      <Star className={`w-4 h-4 ${card.isForgotten ? 'fill-amber-500' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingCard(card)
                        setEditModalOpen(true)
                      }}
                      className="p-1 rounded-md text-warm-400 hover:text-warm-700 hover:bg-cream-200 transition-colors cursor-pointer"
                      title="编辑卡片"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={e => handleDeleteCard(card.id, card.title, e)}
                      className="p-1 rounded-md text-warm-300 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                      title="删除卡片"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 卡片主体：正面提问 vs 背面答案 */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-warm-800 mb-2.5 leading-snug">
                      {card.title}
                    </h3>

                    {!isFlipped ? (
                      /* 正面记忆挑战 */
                      <div className="space-y-3">
                        <div className="text-xs text-warm-600 leading-relaxed bg-cream-100/60 p-3 rounded-xl border border-cream-200/70">
                          <div className="flex items-center gap-1.5 text-2xs font-bold text-amber-700 mb-1.5">
                            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>核心记忆挑战与设问：</span>
                          </div>
                          <MarkdownRenderer content={card.front} inline />
                        </div>

                        <button
                          onClick={e => toggleFlip(card.id, e)}
                          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-50/80 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200/60 transition-all cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>翻转查看考点答案与口诀</span>
                        </button>
                      </div>
                    ) : (
                      /* 背面答案与口诀 */
                      <div className="space-y-3 animate-in fade-in zoom-in-98 duration-150">
                        <div className="text-xs text-warm-700 bg-white p-3 rounded-xl border border-cream-200 max-h-60 overflow-y-auto">
                          <MarkdownRenderer content={card.back} />
                        </div>

                        {card.mnemonic && (
                          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-2xs leading-relaxed">
                            <span className="font-bold flex items-center gap-1 mb-0.5 text-amber-900">
                              <Lightbulb className="w-3 h-3 text-amber-600" /> 速记口诀：
                            </span>
                            <MarkdownRenderer content={card.mnemonic} inline />
                          </div>
                        )}

                        {card.pitfall && (
                          <div className="p-2.5 rounded-xl bg-red-50/80 border border-red-200 text-red-800 text-2xs leading-relaxed">
                            <span className="font-bold flex items-center gap-1 mb-0.5 text-red-900">
                              <AlertTriangle className="w-3 h-3 text-red-600" /> 命题陷阱：
                            </span>
                            <MarkdownRenderer content={card.pitfall} inline />
                          </div>
                        )}

                        <button
                          onClick={e => toggleFlip(card.id, e)}
                          className="w-full text-center py-1 text-2xs text-warm-400 hover:text-warm-600 transition-colors"
                        >
                          收起背面 / 翻回正面
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 卡片底部记忆状态与自评 */}
                  <div className="mt-4 pt-3 border-t border-cream-100 flex flex-wrap items-center justify-between gap-2 text-2xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-warm-400">
                        复习 {card.reviewCount} 次
                      </span>
                      {card.sourceNotePath && (
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation()
                            navigate(`/editor?file=${encodeURIComponent(card.sourceNotePath!)}&line=${card.sourceLine || 1}&mode=write`)
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/70 font-medium transition-colors cursor-pointer"
                          title={`跳回原笔记：${card.sourceNotePath}${card.sourceLine ? ` 第 ${card.sourceLine} 行` : ''}`}
                        >
                          <FileText className="w-3 h-3" />
                          <span>原笔记{card.sourceLine ? ` L${card.sourceLine}` : ''}</span>
                        </button>
                      )}
                      <span className={`px-1.5 py-0.5 rounded text-2xs font-bold ${
                        card.masteryLevel >= 3
                          ? 'bg-emerald-50 text-emerald-700'
                          : card.masteryLevel >= 1
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {card.masteryLevel >= 3 ? '已牢固' : card.masteryLevel >= 1 ? '掌握中' : '易忘/初学'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={e => handleReviewCard(card.id, false, e)}
                        className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold transition-colors cursor-pointer flex items-center gap-1"
                        title="标记为模糊，增加复习权重"
                      >
                        <Frown className="w-3 h-3" />
                        <span>模糊</span>
                      </button>
                      <button
                        onClick={e => handleReviewCard(card.id, true, e)}
                        className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold transition-colors cursor-pointer flex items-center gap-1"
                        title="已记住"
                      >
                        <Smile className="w-3 h-3" />
                        <span>记住</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* 4. 新建 / 编辑卡片弹窗 */}
      {editModalOpen && editingCard && createPortal(
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-cream-300 shadow-xl w-full max-w-lg p-5 sm:p-6 max-h-[88dvh] overflow-y-auto overscroll-contain animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-cream-200 pb-3 mb-4">
              <h3 className="text-sm font-bold text-warm-900">
                {editingCard.id ? '编辑知识点记忆卡片' : '新建考研知识点记忆闪卡'}
              </h3>
              <button
                onClick={() => setEditModalOpen(false)}
                className="p-1 rounded-lg text-warm-400 hover:text-warm-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-warm-700 mb-1">考点标题</label>
                <input
                  type="text"
                  value={editingCard.title || ''}
                  onChange={e => setEditingCard({ ...editingCard, title: e.target.value })}
                  placeholder="例如：Cache 直接映射 vs 组相联映射"
                  className="w-full rounded-xl border border-cream-300 p-2.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-accent-orange font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-warm-700 mb-1">所属学科</label>
                  <select
                    value={editingCard.subject || '操作系统'}
                    onChange={e =>
                      setEditingCard({
                        ...editingCard,
                        subject: e.target.value,
                        domain: inferDomainBySubject(e.target.value)
                      })
                    }
                    className="w-full rounded-xl border border-cream-300 p-2 bg-white text-warm-800"
                  >
                    <optgroup label="408 计算机综合">
                      {CS408_SUBJECT_OPTIONS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </optgroup>
                    <optgroup label="考研数学">
                      {MATH_SUBJECT_OPTIONS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </optgroup>
                    <optgroup label="考研政治 · 马原">
                      {POLITICS_SUBJECT_OPTIONS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-warm-700 mb-1">章节考点</label>
                  <input
                    type="text"
                    value={editingCard.chapter || ''}
                    onChange={e => setEditingCard({ ...editingCard, chapter: e.target.value })}
                    placeholder="例如：存储系统 / 进程管理"
                    className="w-full rounded-xl border border-cream-300 p-2 bg-white text-warm-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-warm-700 mb-1">正面记忆提问（输入设问或挑战）</label>
                <textarea
                  rows={2}
                  value={editingCard.front || ''}
                  onChange={e => setEditingCard({ ...editingCard, front: e.target.value })}
                  placeholder="设计一个直击考点本质的问题..."
                  className="w-full rounded-xl border border-cream-300 p-2.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-accent-orange"
                />
              </div>

              <div>
                <label className="block font-semibold text-warm-700 mb-1">背面考点解析与机理（支持 Markdown 与 LaTeX 公式）</label>
                <textarea
                  rows={4}
                  value={editingCard.back || ''}
                  onChange={e => setEditingCard({ ...editingCard, back: e.target.value })}
                  placeholder="输入精炼的推导与核心知识点..."
                  className="w-full rounded-xl border border-cream-300 p-2.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-accent-orange font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-warm-700 mb-1">💡 记忆口诀 / 助记技巧（选填）</label>
                <input
                  type="text"
                  value={editingCard.mnemonic || ''}
                  onChange={e => setEditingCard({ ...editingCard, mnemonic: e.target.value })}
                  placeholder="例如：组间直接组内全，超时断崖跌到一"
                  className="w-full rounded-xl border border-cream-300 p-2 bg-white text-warm-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-warm-700 mb-1">⚠️ 考研命题陷阱（选填）</label>
                <input
                  type="text"
                  value={editingCard.pitfall || ''}
                  onChange={e => setEditingCard({ ...editingCard, pitfall: e.target.value })}
                  placeholder="易错易混淆干扰项提示..."
                  className="w-full rounded-xl border border-cream-300 p-2 bg-white text-warm-800"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="forgottenCheck"
                  checked={Boolean(editingCard.isForgotten)}
                  onChange={e => setEditingCard({ ...editingCard, isForgotten: e.target.checked })}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="forgottenCheck" className="text-xs font-semibold text-amber-700 cursor-pointer">
                  🔥 标记为【容易遗忘知识点】（排入每日高频强化背诵池）
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-cream-200">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-3 py-1.5 rounded-xl border border-cream-300 text-warm-600 hover:bg-cream-100 cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={handleSaveCard}
                  className="px-4 py-1.5 rounded-xl bg-accent-orange hover:bg-orange-600 text-white font-bold shadow-xs cursor-pointer"
                >
                  保存卡片
                </button>
              </div>
            </div>
          </div>
        </div>
      , document.body)}

      {/* 6. AI 智能提炼卡片弹窗 */}
      {aiModalOpen && createPortal(
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-cream-300 shadow-xl w-full max-w-md p-5 sm:p-6 max-h-[88dvh] overflow-y-auto overscroll-contain animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-cream-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-50 rounded-xl text-purple-600 border border-purple-200">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-warm-900">AI 一键提炼记忆闪卡</h3>
                  <p className="text-2xs text-warm-400">输入考点名称，自动提炼设问、答案与速记口诀</p>
                </div>
              </div>
              <button
                onClick={() => setAiModalOpen(false)}
                className="p-1 rounded-lg text-warm-400 hover:text-warm-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-warm-700 mb-1">所属学科</label>
                <select
                  value={aiSubject}
                  onChange={e => setAiSubject(e.target.value)}
                  className="w-full rounded-xl border border-cream-300 p-2.5 bg-white text-warm-800"
                >
                  <optgroup label="408 计算机综合">
                    {CS408_SUBJECT_OPTIONS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </optgroup>
                  <optgroup label="考研数学">
                    {MATH_SUBJECT_OPTIONS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </optgroup>
                  <optgroup label="考研政治 · 马原">
                    {POLITICS_SUBJECT_OPTIONS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-warm-700 mb-1">考点概念或难点</label>
                <input
                  type="text"
                  value={aiConceptInput}
                  onChange={e => setAiConceptInput(e.target.value)}
                  placeholder="例如：泰勒公式、社会再生产公式、PV操作、Cache映射"
                  className="w-full rounded-xl border border-cream-300 p-2.5 bg-white text-warm-800 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
                />
              </div>

              <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-200/80 text-2xs text-purple-800 leading-relaxed">
                ✨ AI 将结合 408 / 考研数学 / 考研政治命题规律，自动构建正面考查设问、背面核心机理与公式推导、琅琅上口的记忆口诀以及防坑易错辨析！
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAiModalOpen(false)}
                  className="px-3 py-1.5 rounded-xl border border-cream-300 text-warm-600 hover:bg-cream-100"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={handleAiGenerate}
                  disabled={isGeneratingAi || !aiConceptInput.trim()}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                >
                  {isGeneratingAi ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>AI 正在提炼考点...</span>
                    </>
                  ) : (
                    <span>开始智能提炼</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      , document.body)}

      {/* 6. 统一闪卡背诵闯关弹窗 */}
      <FlashcardGameModal
        open={gameModalOpen}
        onClose={() => setGameModalOpen(false)}
        cards={cards}
        initialDomain={domainFilter}
        initialSubject={subjectFilter}
        initialStrategy={onlyForgotten ? 'forgotten' : 'priority'}
        onCardUpdated={updatedCard => {
          setCards(prev => prev.map(c => (c.id === updatedCard.id ? updatedCard : c)))
        }}
        onRefreshCards={loadCards}
      />

      {/* 7. 指定保存闪卡到知识库弹窗 */}
      {exportModalOpen && createPortal(
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => !isExporting && setExportModalOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl border border-cream-300 shadow-xl w-full max-w-2xl p-4 sm:p-6 max-h-[88dvh] flex flex-col animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-cream-200 pb-3 mb-3 shrink-0">
              <div>
                <h3 className="text-sm font-bold text-warm-900 flex items-center gap-1.5">
                  <FolderDown className="w-4 h-4 text-indigo-600" />
                  <span>选择要保存到知识库的闪卡</span>
                </h3>
                <p className="text-2xs text-warm-400 mt-0.5">
                  仅把勾选的卡片写入 <code className="px-1 py-0.5 rounded bg-cream-100 text-warm-700">wiki/03-记忆闪卡/</code>，未勾选的卡片不会写入
                </p>
              </div>
              <button
                type="button"
                onClick={() => !isExporting && setExportModalOpen(false)}
                className="p-1 text-warm-400 hover:text-warm-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 快捷预设勾选 + 筛选 */}
            <div className="space-y-2.5 mb-3 shrink-0">
              <div className="flex flex-wrap items-center gap-1.5 text-2xs">
                <span className="text-warm-400 font-medium mr-0.5">快捷勾选：</span>
                <button
                  type="button"
                  onClick={() => setSelectedExportIds(new Set(filteredCards.map(c => c.id)))}
                  className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold cursor-pointer"
                >
                  当前筛选 ({filteredCards.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedExportIds(new Set(cards.filter(c => c.isForgotten).map(c => c.id)))}
                  className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold cursor-pointer"
                >
                  仅易忘星标 ({cards.filter(c => c.isForgotten).length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedExportIds(new Set(cards.filter(c => c.masteryLevel < 3).map(c => c.id)))}
                  className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold cursor-pointer"
                >
                  未牢固掌握 ({cards.filter(c => c.masteryLevel < 3).length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedExportIds(new Set(cards.map(c => c.id)))}
                  className="px-2 py-1 rounded-lg bg-cream-100 hover:bg-cream-200 text-warm-700 font-semibold cursor-pointer"
                >
                  全选 ({cards.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedExportIds(new Set())}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold cursor-pointer"
                >
                  清空
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-warm-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={exportSearch}
                    onChange={e => setExportSearch(e.target.value)}
                    placeholder="按标题或章节搜索要保存的闪卡..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-cream-300 text-xs bg-white outline-none focus:border-indigo-500"
                  />
                </div>
                <select
                  value={exportSubjectFilter}
                  onChange={e => setExportSubjectFilter(e.target.value)}
                  className="rounded-xl border border-cream-300 px-2.5 py-1.5 text-xs bg-white text-warm-700 outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="all">全部学科</option>
                  {Array.from(new Set(cards.map(c => c.subject))).map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 可勾选卡片列表 */}
            <div className="flex-1 min-h-0 overflow-y-auto border border-cream-200 rounded-2xl divide-y divide-cream-100">
              {cards
                .filter(c => {
                  if (exportSubjectFilter !== 'all' && c.subject !== exportSubjectFilter) return false
                  const q = exportSearch.trim().toLowerCase()
                  if (!q) return true
                  return (
                    c.title.toLowerCase().includes(q) ||
                    c.subject.toLowerCase().includes(q) ||
                    (c.chapter || '').toLowerCase().includes(q)
                  )
                })
                .map(card => {
                  const checked = selectedExportIds.has(card.id)
                  return (
                    <label
                      key={card.id}
                      className={`flex items-center gap-2.5 px-3 py-2.5 cursor-pointer transition-colors text-xs ${
                        checked ? 'bg-indigo-50/60 hover:bg-indigo-50' : 'hover:bg-cream-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          setSelectedExportIds(prev => {
                            const next = new Set(prev)
                            if (next.has(card.id)) next.delete(card.id)
                            else next.add(card.id)
                            return next
                          })
                        }}
                        className="w-4 h-4 rounded border-cream-300 text-indigo-600 focus:ring-indigo-500 shrink-0 cursor-pointer"
                      />
                      <span className="px-1.5 py-0.5 rounded text-2xs font-bold bg-cream-100 text-warm-700 shrink-0">
                        {card.subject}
                      </span>
                      <span className="flex-1 min-w-0 truncate font-medium text-warm-800">
                        {card.title}
                      </span>
                      {card.isForgotten && (
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                      )}
                      <span className={`px-1.5 py-0.5 rounded text-2xs font-semibold shrink-0 ${
                        card.masteryLevel >= 3
                          ? 'bg-emerald-50 text-emerald-700'
                          : card.masteryLevel >= 1
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {card.masteryLevel >= 3 ? '已牢固' : card.masteryLevel >= 1 ? '掌握中' : '易忘'}
                      </span>
                    </label>
                  )
                })}
            </div>

            {/* 弹窗底部操作栏 */}
            <div className="flex items-center justify-between gap-3 pt-3 mt-3 border-t border-cream-200 shrink-0">
              <span className="text-xs text-warm-500">
                已选择 <strong className="text-indigo-700">{selectedExportIds.size}</strong> / {cards.length} 张闪卡
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => setExportModalOpen(false)}
                  className="px-3 py-1.5 rounded-xl border border-cream-300 text-xs font-medium text-warm-600 hover:bg-cream-100 cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  disabled={isExporting || selectedExportIds.size === 0}
                  onClick={() => void handleExportObsidian(Array.from(selectedExportIds))}
                  className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs disabled:opacity-45 cursor-pointer flex items-center gap-1.5"
                >
                  {isExporting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>正在保存...</span>
                    </>
                  ) : (
                    <>
                      <FolderDown className="w-3.5 h-3.5" />
                      <span>保存所选 {selectedExportIds.size} 张到知识库</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      , document.body)}
    </div>
  )
}

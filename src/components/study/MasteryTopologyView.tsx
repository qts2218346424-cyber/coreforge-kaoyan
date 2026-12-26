import { createPortal } from 'react-dom'
import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Search, ChevronRight, ChevronDown, Sparkles,
  RefreshCw, Loader2, X, Target, HelpCircle,
  ChevronsDownUp, ChevronsUpDown, Compass, Shuffle, BookOpen
} from 'lucide-react'
import { api } from '../../services/api'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import StepTutorModal from './StepTutorModal'
import { OfficialSyllabusModal } from './OfficialSyllabusModal'
import QuickPracticeModal from '../QuickPracticeModal'
import MasteryNodeDetailPanel, {
  StatusBadge,
  resolveDisplayStatus,
  type DisplayStatus,
  type NodeDetailPayload,
  type TopologyLeafRecommendation,
} from './MasteryNodeDetailPanel'
import MasteryHeatmapMatrix from '../viz/MasteryHeatmapMatrix'

interface HierarchyNode {
  name: string
  score: number
  status: 'red' | 'yellow' | 'green'
  attempted: number
  correct: number
  children?: HierarchyNode[]
  syllabusId?: string
}

interface DomainSummary {
  domain: string
  totalPoints: number
  masteredCount: number
  inProgressCount: number
  weakCount: number
  averageScore: number
  tree: HierarchyNode[]
}

export interface MasteryTopologyViewProps {
  externalSubjectFilter?: string
  externalSearchQuery?: string
}

type StatusFilter = 'all' | DisplayStatus

type MasteryDomain = 'cs_408' | 'math' | 'english' | 'politics'

const CS_408_SUBJECTS = new Set(['cs_408', '数据结构', '计算机组成原理', '操作系统', '计算机网络'])
const MATH_SUBJECTS = new Set(['math', '高等数学', '线性代数', '概率论', '概率论与数理统计'])
const ENGLISH_SUBJECTS = new Set([
  'english', '考研英语', '语言知识', '英语知识运用（完形填空）', '阅读理解 Part A',
  '阅读理解 Part B（新题型）', '阅读理解 Part C（英译汉）', '写作',
])
const POLITICS_SUBJECTS = new Set([
  'politics', '考研政治', '马克思主义基本原理', '毛泽东思想和中国特色社会主义理论体系概论',
  '习近平新时代中国特色社会主义思想概论', '中国近现代史纲要', '思想道德与法治', '形势与政策以及当代世界经济与政治',
])
const SPECIFIC_SUBJECT_FILTER_NAMES = new Set([
  '数据结构', '计算机组成原理', '操作系统', '计算机网络',
  '高等数学', '线性代数', '概率论', '概率论与数理统计',
  '语言知识', '英语知识运用（完形填空）', '阅读理解 Part A', '阅读理解 Part B（新题型）', '阅读理解 Part C（英译汉）', '写作',
  '马克思主义基本原理', '毛泽东思想和中国特色社会主义理论体系概论', '习近平新时代中国特色社会主义思想概论',
  '中国近现代史纲要', '思想道德与法治', '形势与政策以及当代世界经济与政治',
])
const GUIDE_STORAGE_KEY = 'coreforge_topology_guide_dismissed_v1'

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    setIsDesktop(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

function countSubjectLeaves(subjectNode: HierarchyNode): number {
  return (
    subjectNode.children?.reduce(
      (acc, l1) => acc + (l1.children?.reduce((a2, l2) => a2 + (l2.children?.length || 0), 0) || 0),
      0
    ) || 0
  )
}

function getLeafCardTone(displayStatus: DisplayStatus): string {
  switch (displayStatus) {
    case 'mastered':
      return 'bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/20'
    case 'consolidate':
      return 'bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/25'
    case 'weak':
      return 'bg-rose-500/5 hover:bg-rose-500/10 border-rose-500/25'
    case 'untested':
    default:
      return 'bg-cream-50 hover:bg-cream-100/80 border-cream-200'
  }
}

export default function MasteryTopologyView({
  externalSubjectFilter,
  externalSearchQuery,
}: MasteryTopologyViewProps = {}) {
  const isDesktop = useIsDesktop()

  const [activeDomain, setActiveDomain] = useState<MasteryDomain>('cs_408')
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false)
  const [selectedSubjectChip, setSelectedSubjectChip] = useState<string>('all')
  const [summaries, setSummaries] = useState<DomainSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(externalSearchQuery ?? '')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  // 新手 3 步引导条（可关闭并持久化）与页内帮助弹窗
  const [guideDismissed, setGuideDismissed] = useState(() => {
    try {
      return localStorage.getItem(GUIDE_STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })
  const [helpOpen, setHelpOpen] = useState(false)

  // 折叠状态：默认只展开第 1 科目的第 1 个一级章节，减少手机端超长滑动
  const [collapsedNodes, setCollapsedNodes] = useState<Set<string>>(new Set())
  const [recommendIndex, setRecommendIndex] = useState(0)

  // 当前选中的考点详情（桌面右侧常驻 / 移动端底部滑出抽屉）
  const [selectedSyllabusId, setSelectedSyllabusId] = useState<string | null>(null)
  const [nodeDetail, setNodeDetail] = useState<NodeDetailPayload | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [updatingStatus, setUpdatingStatus] = useState(false)

  // 启发式辅导弹窗
  const [tutorOpen, setTutorOpen] = useState(false)
  const [tutorQuestion, setTutorQuestion] = useState('')
  const [tutorSubject, setTutorSubject] = useState('')
  const [tutorSyllabusId, setTutorSyllabusId] = useState<string | undefined>(undefined)

  // 专项做题弹窗
  const [practiceOpen, setPracticeOpen] = useState(false)
  const [practiceData, setPracticeData] = useState<{ title: string; content: string }>({
    title: '',
    content: '',
  })

  useEffect(() => {
    if (!externalSubjectFilter) return
    if (MATH_SUBJECTS.has(externalSubjectFilter)) {
      setActiveDomain('math')
    } else if (ENGLISH_SUBJECTS.has(externalSubjectFilter)) {
      setActiveDomain('english')
    } else if (POLITICS_SUBJECTS.has(externalSubjectFilter)) {
      setActiveDomain('politics')
    } else if (CS_408_SUBJECTS.has(externalSubjectFilter)) {
      setActiveDomain('cs_408')
    }
    setSelectedSubjectChip('all')
  }, [externalSubjectFilter])

  useEffect(() => {
    if (externalSearchQuery !== undefined) {
      setSearchQuery(externalSearchQuery)
    }
  }, [externalSearchQuery])

  // 加载掌握度热力数据
  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.getMasteryHeatmap()
      if (res.summaries) {
        setSummaries(res.summaries)
      }
    } catch (err) {
      console.error('加载考点热力数据失败:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const currentSummary = useMemo(
    () => summaries.find((s) => s.domain === activeDomain) || null,
    [summaries, activeDomain]
  )

  // 外部学科过滤后的树
  const domainSubjects = useMemo(() => {
    if (!currentSummary) return []
    if (
      !externalSubjectFilter ||
      externalSubjectFilter === 'all' ||
      externalSubjectFilter === 'cs_408' ||
      externalSubjectFilter === 'math' ||
      externalSubjectFilter === 'english' ||
      externalSubjectFilter === 'politics'
    ) {
      return currentSummary.tree
    }
    if (SPECIFIC_SUBJECT_FILTER_NAMES.has(externalSubjectFilter)) {
      return currentSummary.tree.filter(
        (subjectNode) =>
          subjectNode.name.includes(externalSubjectFilter) ||
          (externalSubjectFilter === '概率论' && subjectNode.name.includes('概率'))
      )
    }
    return []
  }, [currentSummary, externalSubjectFilter])

  // 页面内科目胶囊过滤后的可见树
  const visibleTree = useMemo(() => {
    if (selectedSubjectChip === 'all') return domainSubjects
    return domainSubjects.filter((s) => s.name === selectedSubjectChip)
  }, [domainSubjects, selectedSubjectChip])

  // 当域或科目变化时，重置默认折叠（仅展开第 1 个大章）
  useEffect(() => {
    if (visibleTree.length === 0) {
      setCollapsedNodes(new Set())
      return
    }
    const nextCollapsed = new Set<string>()
    visibleTree.forEach((subjectNode, sIdx) => {
      subjectNode.children?.forEach((l1, l1Idx) => {
        if (!(sIdx === 0 && l1Idx === 0)) {
          nextCollapsed.add(`${subjectNode.name}-${l1.name}`)
        }
      })
    })
    setCollapsedNodes(nextCollapsed)
    setRecommendIndex(0)
  }, [activeDomain, selectedSubjectChip, visibleTree.length])

  // 汇总当前可见树的所有叶子节点（用于计数、状态区分和智能推荐）
  const allLeaves = useMemo<TopologyLeafRecommendation[]>(() => {
    const list: TopologyLeafRecommendation[] = []
    visibleTree.forEach((subjectNode) => {
      subjectNode.children?.forEach((l1) => {
        l1.children?.forEach((l2) => {
          l2.children?.forEach((leaf) => {
            if (!leaf.syllabusId) return
            list.push({
              syllabusId: leaf.syllabusId,
              subjectName: subjectNode.name,
              l1Name: l1.name,
              l2Name: l2.name,
              name: leaf.name,
              score: leaf.score,
              attempted: leaf.attempted,
              correct: leaf.correct,
              displayStatus: resolveDisplayStatus(leaf.status, leaf.attempted, leaf.score),
            })
          })
        })
      })
    })
    return list
  }, [visibleTree])

  const statusCounts = useMemo(() => {
    const counts = { all: allLeaves.length, weak: 0, consolidate: 0, untested: 0, mastered: 0 }
    for (const item of allLeaves) {
      counts[item.displayStatus] += 1
    }
    return counts
  }, [allLeaves])

  // 智能推荐列表：薄弱项 > 巩固项 > 待测项 > 已掌握复习
  const prioritizedRecommendations = useMemo(() => {
    const weight: Record<DisplayStatus, number> = {
      weak: 0,
      consolidate: 1,
      untested: 2,
      mastered: 3,
    }
    return [...allLeaves].sort((a, b) => {
      const diff = weight[a.displayStatus] - weight[b.displayStatus]
      if (diff !== 0) return diff
      if (a.displayStatus === 'weak' && b.displayStatus === 'weak') {
        if (a.score !== b.score) return a.score - b.score
        return b.attempted - a.attempted
      }
      if (a.displayStatus === 'consolidate' && b.displayStatus === 'consolidate') {
        return b.score - a.score
      }
      return 0
    })
  }, [allLeaves])

  const currentRecommendation =
    prioritizedRecommendations.length > 0
      ? prioritizedRecommendations[recommendIndex % prioritizedRecommendations.length]
      : null

  const allL1Keys = useMemo(() => {
    const keys: string[] = []
    visibleTree.forEach((subjectNode) => {
      subjectNode.children?.forEach((l1) => {
        keys.push(`${subjectNode.name}-${l1.name}`)
      })
    })
    return keys
  }, [visibleTree])

  const isAllCollapsed =
    allL1Keys.length > 0 && allL1Keys.every((k) => collapsedNodes.has(k))

  const toggleAllChapters = () => {
    if (isAllCollapsed) {
      setCollapsedNodes(new Set())
    } else {
      setCollapsedNodes(new Set(allL1Keys))
    }
  }

  const toggleCollapse = (nodeKey: string) => {
    setCollapsedNodes((prev) => {
      const next = new Set(prev)
      if (next.has(nodeKey)) next.delete(nodeKey)
      else next.add(nodeKey)
      return next
    })
  }

  const handleDismissGuide = () => {
    setGuideDismissed(true)
    try {
      localStorage.setItem(GUIDE_STORAGE_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleDomainSwitch = (domain: MasteryDomain) => {
    setActiveDomain(domain)
    setSelectedSubjectChip('all')
    setSelectedSyllabusId(null)
    setNodeDetail(null)
  }

  // 加载考点详情
  const handleSelectNode = async (syllabusId: string) => {
    setSelectedSyllabusId(syllabusId)
    setLoadingDetail(true)
    try {
      const res = await api.getMasteryNodeDetail(syllabusId)
      if (res.detail) {
        setNodeDetail(res.detail)
      }
    } catch (err) {
      console.error('加载考点详情失败:', err)
    } finally {
      setLoadingDetail(false)
    }
  }

  const handleCloseDetail = useCallback(() => {
    setSelectedSyllabusId(null)
    setNodeDetail(null)
  }, [])

  // 手动标记考点掌握度
  const handleUpdateStatus = async (status: 'red' | 'yellow' | 'green') => {
    if (!selectedSyllabusId) return
    setUpdatingStatus(true)
    try {
      await api.updateMasteryStatus({
        syllabusId: selectedSyllabusId,
        status,
      })
      await Promise.all([handleSelectNode(selectedSyllabusId), loadData()])
    } catch (err) {
      console.error('更新掌握度失败:', err)
    } finally {
      setUpdatingStatus(false)
    }
  }

  // 从当前选中详情启动 AI 分步带学
  const handleLaunchTutor = (questionText?: string) => {
    if (!nodeDetail) return
    const text =
      questionText ||
      `【考点自测求助】：关于 ${nodeDetail.node.subject}「${nodeDetail.node.level3}」的典型考查题型与第一步思路引导。`
    setTutorQuestion(text)
    setTutorSubject(nodeDetail.node.subject)
    setTutorSyllabusId(selectedSyllabusId || undefined)
    setTutorOpen(true)
  }

  // 从当前选中详情启动做题自测
  const handleLaunchPractice = () => {
    if (!nodeDetail) return
    setPracticeData({
      title: `${nodeDetail.node.subject} · ${nodeDetail.node.level3} 专项快练`,
      content: `本题考查核心知识点：${nodeDetail.node.level3}\n\n关键词：${(nodeDetail.node.keywords || []).join(', ')}\n请结合考纲要求进行演算作答。`,
    })
    setPracticeOpen(true)
  }

  // 从首屏推荐卡直接一键开练（无需先展开抽屉）
  const handleLaunchRecommendationTutor = (item: TopologyLeafRecommendation) => {
    setTutorQuestion(
      `【考点自测求助】：关于 ${item.subjectName}「${item.name}」的核心概念、常见考法与第一步破题思路引导。`
    )
    setTutorSubject(item.subjectName)
    setTutorSyllabusId(item.syllabusId)
    setTutorOpen(true)
  }

  const handleLaunchRecommendationPractice = (item: TopologyLeafRecommendation) => {
    setPracticeData({
      title: `${item.subjectName} · ${item.name} 专项快练`,
      content: `本题考查核心知识点：${item.name}（所属章节：${item.l1Name} - ${item.l2Name}）\n\n请结合考研大纲要求，通过典型例题检验掌握程度。`,
    })
    setPracticeOpen(true)
  }

  const isMobileSheetOpen = Boolean(selectedSyllabusId && !isDesktop)
  useBodyScrollLock(isMobileSheetOpen || helpOpen)

  // Escape 关闭移动端抽屉或使用指南弹窗
  useEffect(() => {
    if (!isMobileSheetOpen && !helpOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (helpOpen) setHelpOpen(false)
        else if (isMobileSheetOpen) handleCloseDetail()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobileSheetOpen, helpOpen, handleCloseDetail])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isFiltering = normalizedQuery.length > 0 || statusFilter !== 'all'

  return (
    <div className="space-y-4">
      {/* 1. 新手 3 步极简引导条（首次可见，可一键收起） */}
      {!guideDismissed && (
        <div className="p-3 sm:p-3.5 rounded-2xl border border-accent-orange/25 bg-accent-orange/5 flex items-start sm:items-center justify-between gap-2.5">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-warm-900">
              <Compass className="w-3.5 h-3.5 text-accent-orange shrink-0" />
              <span>3 步上手：选考点 → AI 带学 / 刷题 → 变绿通关</span>
            </div>
            <p className="text-[11px] text-warm-600 leading-snug">
              先点下方「今日优先攻克」直接开练，或点击地图中任意考点查看详情与错题。
            </p>
          </div>

          <button
            type="button"
            onClick={handleDismissGuide}
            className="shrink-0 min-h-[34px] px-2.5 py-1 rounded-xl bg-surface hover:bg-cream-100 border border-cream-200 text-[11px] font-semibold text-warm-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
          >
            知道了
          </button>
        </div>
      )}

      {/* 2. 首屏紧凑进度仪表盘：替代占满整屏的 5 张分散卡片，集切换、总进度、状态筛选于一体 */}
      <div className="p-3.5 sm:p-4 bg-surface border border-cream-200 rounded-2xl shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* 学科大类切换 */}
          <div className="grid grid-cols-2 sm:inline-flex p-1 bg-cream-100 rounded-xl border border-cream-200/70 gap-1">
            {[
              { key: 'cs_408' as MasteryDomain, label: '408 计算机', activeCls: 'bg-surface text-accent-orange shadow-xs', ringCls: 'focus-visible:ring-accent-orange/60' },
              { key: 'math' as MasteryDomain, label: '考研数学', activeCls: 'bg-surface text-purple-600 shadow-xs', ringCls: 'focus-visible:ring-purple-500/60' },
              { key: 'english' as MasteryDomain, label: '考研英语', activeCls: 'bg-surface text-sky-600 shadow-xs', ringCls: 'focus-visible:ring-sky-500/60' },
              { key: 'politics' as MasteryDomain, label: '考研政治', activeCls: 'bg-surface text-rose-600 shadow-xs', ringCls: 'focus-visible:ring-rose-500/60' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleDomainSwitch(tab.key)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${tab.ringCls} ${
                  activeDomain === tab.key
                    ? tab.activeCls
                    : 'text-warm-600 hover:text-warm-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 总体掌握度进度条 + 操作入口 */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <div className="flex-1 sm:flex-initial sm:min-w-[180px] space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-warm-500 font-medium">
                  全科总进度 ({currentSummary?.masteredCount || 0}/{currentSummary?.totalPoints || 0})
                </span>
                <span className="font-bold text-accent-orange tabular-nums">
                  {currentSummary?.averageScore || 0}%
                </span>
              </div>
              <div className="w-full bg-cream-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-accent-orange h-full rounded-full transition-all duration-500 motion-reduce:transition-none"
                  style={{ width: `${currentSummary?.averageScore || 0}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSyllabusModalOpen(true)}
                className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60"
                title="查阅 2027 考研 408 与数学一官方考纲"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">2027 考纲</span>
              </button>

              <button
                type="button"
                onClick={() => setHelpOpen(true)}
                className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-warm-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
                title="查看新手上手指南与状态色规则"
              >
                <HelpCircle className="w-4 h-4 text-accent-orange" />
                <span className="hidden sm:inline">使用指南</span>
              </button>

              <button
                type="button"
                onClick={loadData}
                aria-label="刷新考点掌握状态"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-cream-100 hover:bg-cream-200 text-warm-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
                title="刷新掌握状态"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* 状态筛选与统计合一药丸 */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {[
            { key: 'all' as StatusFilter, label: '全部考点', count: statusCounts.all, activeCls: 'bg-warm-900 text-white border-warm-900' },
            { key: 'weak' as StatusFilter, label: '🔴 薄弱错题', count: statusCounts.weak, activeCls: 'bg-rose-600 text-white border-rose-600' },
            { key: 'consolidate' as StatusFilter, label: '🟡 需巩固', count: statusCounts.consolidate, activeCls: 'bg-amber-600 text-white border-amber-600' },
            { key: 'untested' as StatusFilter, label: '⚪ 待检测', count: statusCounts.untested, activeCls: 'bg-warm-700 text-white border-warm-700' },
            { key: 'mastered' as StatusFilter, label: '🟢 已掌握', count: statusCounts.mastered, activeCls: 'bg-emerald-600 text-white border-emerald-600' },
          ].map((pill) => {
            const active = statusFilter === pill.key
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setStatusFilter(pill.key)}
                className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60 ${
                  active
                    ? pill.activeCls
                    : 'bg-cream-50 hover:bg-cream-100 text-warm-700 border-cream-200'
                }`}
              >
                <span>{pill.label}</span>
                <span className={`text-[11px] ${active ? 'opacity-90' : 'text-warm-500'}`}>
                  {pill.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. 首屏黄金推荐行动卡：把最重要的“AI带学 & 刷题自测”放到最上方，打开即用 */}
      {!loading && currentRecommendation && (
        <div className="p-4 sm:p-5 rounded-2xl border border-accent-orange/30 bg-surface shadow-xs space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-accent-orange/10 text-accent-orange">
                  <Sparkles className="w-3 h-3" />
                  今日优先攻克
                </span>
                <span className="text-xs text-warm-500 font-medium truncate">
                  {currentRecommendation.subjectName} · {currentRecommendation.l1Name}
                </span>
              </div>
              <h3 className="text-base font-bold text-warm-900 leading-snug">
                {currentRecommendation.name}
              </h3>
              <p className="text-xs text-warm-600 leading-relaxed">
                {currentRecommendation.displayStatus === 'weak' &&
                  `已作答 ${currentRecommendation.attempted} 次，正确率 ${Math.round((currentRecommendation.correct / Math.max(currentRecommendation.attempted, 1)) * 100)}% —— 建议先用 AI 梳理破题思路，再做题巩固`}
                {currentRecommendation.displayStatus === 'consolidate' &&
                  `当前掌握度 ${currentRecommendation.score} 分，临门一脚即可升为绿色熟练`}
                {currentRecommendation.displayStatus === 'untested' &&
                  `尚未检测过该考点，先花 2 分钟让 AI 串讲框架或做几道题摸底吧`}
                {currentRecommendation.displayStatus === 'mastered' &&
                  `当前已熟练掌握（${currentRecommendation.score} 分），定期抽测保持手感`}
              </p>
            </div>

            {prioritizedRecommendations.length > 1 && (
              <button
                type="button"
                onClick={() => setRecommendIndex((i) => i + 1)}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-warm-700 text-xs font-medium inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
                title="换一个推荐考点"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>换一个</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleLaunchRecommendationTutor(currentRecommendation)}
              className="min-h-[44px] px-3 sm:px-4 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange/90 active:scale-[0.99] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-xs transition-all motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange focus-visible:ring-offset-2"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>AI 分步带学</span>
            </button>

            <button
              type="button"
              onClick={() => handleLaunchRecommendationPractice(currentRecommendation)}
              className="min-h-[44px] px-3 sm:px-4 py-2.5 rounded-xl bg-cream-100 hover:bg-cream-200/80 active:scale-[0.99] border border-cream-200 text-warm-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
            >
              <Target className="w-4 h-4 shrink-0 text-accent-orange" />
              <span>做题测一测</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectNode(currentRecommendation.syllabusId)}
              className="col-span-2 sm:col-span-1 min-h-[40px] sm:min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-surface hover:bg-cream-50 border border-cream-200 text-warm-700 text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
            >
              <BookOpen className="w-4 h-4 shrink-0 text-warm-500" />
              <span>查看考点详情与错题</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. 科目快速聚焦 + 搜索 + 展开/收起控制栏 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 bg-surface border border-cream-200 rounded-2xl shadow-xs">
        {/* 科目胶囊列表（多科目时可一键只看单科） */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedSubjectChip('all')}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60 ${
              selectedSubjectChip === 'all'
                ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/30'
                : 'bg-cream-100/70 text-warm-600 hover:text-warm-900 border border-transparent'
            }`}
          >
            全部科目
          </button>
          {domainSubjects.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setSelectedSubjectChip(s.name)}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60 ${
                selectedSubjectChip === s.name
                  ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/30'
                  : 'bg-cream-100/70 text-warm-600 hover:text-warm-900 border border-transparent'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* 搜索框 + 全部展开/收起 */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-warm-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜考点名称或关键词..."
              className="w-full min-h-[38px] text-xs pl-8 pr-7 py-1.5 rounded-xl bg-cream-100/60 border border-cream-200 text-warm-800 placeholder-warm-400 focus:outline-none focus:ring-2 focus:ring-accent-orange/40 focus:border-accent-orange/60"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-warm-400 hover:text-warm-700 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {allL1Keys.length > 0 && (
            <button
              type="button"
              onClick={toggleAllChapters}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-warm-700 text-xs font-semibold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
            >
              {isAllCollapsed ? (
                <>
                  <ChevronsUpDown className="w-3.5 h-3.5" />
                  <span>展开全部</span>
                </>
              ) : (
                <>
                  <ChevronsDownUp className="w-3.5 h-3.5" />
                  <span>收起章节</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* 全景考纲热力色块矩阵 */}
      {!loading && allLeaves.length > 0 && (
        <MasteryHeatmapMatrix
          leaves={allLeaves}
          selectedSyllabusId={selectedSyllabusId}
          statusCounts={statusCounts}
          onSelectNode={handleSelectNode}
          onPickWeakest={
            prioritizedRecommendations[0]
              ? () => handleSelectNode(prioritizedRecommendations[0].syllabusId)
              : undefined
          }
        />
      )}

      {/* 5. 主体区域：左侧考纲地图 + 桌面端右侧常驻精学面板（移动端不再放到底部！） */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* 左侧考点地图 */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="py-20 bg-surface border border-cream-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-warm-500">
              <Loader2 className="w-6 h-6 animate-spin text-accent-orange" />
              <div className="text-xs">正在加载考纲知识地图…</div>
            </div>
          ) : !currentSummary || visibleTree.length === 0 ? (
            <div className="py-20 bg-surface border border-cream-200 rounded-2xl text-center text-warm-500 text-xs px-4">
              {externalSubjectFilter && externalSubjectFilter !== 'all'
                ? `当前「${externalSubjectFilter}」暂无对应考纲数据`
                : '暂无考纲考点数据'}
            </div>
          ) : (
            visibleTree.map((subjectNode) => {
              const totalInSubject = countSubjectLeaves(subjectNode)
              const hasAnyMatchInSubject =
                !isFiltering ||
                subjectNode.children?.some((l1) =>
                  l1.children?.some((l2) =>
                    l2.children?.some((leaf) => {
                      const ds = resolveDisplayStatus(leaf.status, leaf.attempted, leaf.score)
                      const matchText =
                        !normalizedQuery || leaf.name.toLowerCase().includes(normalizedQuery)
                      const matchStatus = statusFilter === 'all' || ds === statusFilter
                      return matchText && matchStatus
                    })
                  )
                )

              if (!hasAnyMatchInSubject) return null

              return (
                <div
                  key={subjectNode.name}
                  className="bg-surface border border-cream-200 rounded-2xl overflow-hidden shadow-xs"
                >
                  {/* 科目标题栏 */}
                  <div className="px-4 sm:px-5 py-3.5 bg-cream-50/70 border-b border-cream-200 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="text-sm sm:text-base font-bold text-warm-900 truncate">
                        {subjectNode.name}
                      </span>
                      <span className="text-xs text-warm-500 tabular-nums shrink-0">
                        {totalInSubject} 个考点
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-warm-500 hidden sm:inline">科目平均</span>
                      <StatusBadge
                        status={subjectNode.status}
                        score={subjectNode.score}
                        attempted={subjectNode.attempted}
                      />
                    </div>
                  </div>

                  {/* 一级章节与二级模块 */}
                  <div className="p-3 sm:p-4 space-y-2.5">
                    {subjectNode.children?.map((l1) => {
                      const l1Key = `${subjectNode.name}-${l1.name}`
                      // 搜索或筛选时自动展开命中章节，防止用户看到空盒子
                      const filteredL2s = (l1.children || [])
                        .map((l2) => ({
                          ...l2,
                          matchedLeaves: (l2.children || []).filter((leaf) => {
                            const ds = resolveDisplayStatus(leaf.status, leaf.attempted, leaf.score)
                            const matchText =
                              !normalizedQuery || leaf.name.toLowerCase().includes(normalizedQuery)
                            const matchStatus = statusFilter === 'all' || ds === statusFilter
                            return matchText && matchStatus
                          }),
                        }))
                        .filter((l2) => !isFiltering || l2.matchedLeaves.length > 0)

                      if (isFiltering && filteredL2s.length === 0) return null

                      const isL1Collapsed = isFiltering ? false : collapsedNodes.has(l1Key)
                      const l1LeafCount =
                        l1.children?.reduce((acc, c) => acc + (c.children?.length || 0), 0) || 0

                      return (
                        <div
                          key={l1.name}
                          className="border border-cream-200/80 rounded-xl overflow-hidden bg-cream-50/30"
                        >
                          {/* 一级大章行（语义化 button，满足无障碍和触控热区） */}
                          <button
                            type="button"
                            onClick={() => toggleCollapse(l1Key)}
                            aria-expanded={!isL1Collapsed}
                            className="w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-cream-100/60 cursor-pointer transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange/60"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {isL1Collapsed ? (
                                <ChevronRight className="w-4 h-4 text-warm-400 shrink-0" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-warm-400 shrink-0" />
                              )}
                              <span className="text-xs font-bold text-warm-800 truncate">
                                {l1.name}
                              </span>
                              <span className="text-[11px] text-warm-400 tabular-nums shrink-0">
                                ({l1LeafCount})
                              </span>
                            </div>
                            <StatusBadge
                              status={l1.status}
                              score={l1.score}
                              attempted={l1.attempted}
                            />
                          </button>

                          {/* 二级与三级考点 */}
                          {!isL1Collapsed && (
                            <div className="p-3 pt-1 space-y-3 border-t border-cream-200/60 bg-surface">
                              {filteredL2s.map((l2) => (
                                <div
                                  key={l2.name}
                                  className="pl-3 sm:pl-4 py-1.5 space-y-2 border-l-2 border-cream-200"
                                >
                                  <div className="text-2xs font-semibold text-warm-600 flex items-center justify-between gap-2">
                                    <span>{l2.name}</span>
                                    <span className="text-2xs text-warm-400 font-normal tabular-nums shrink-0">
                                      均分 {l2.score} 分
                                    </span>
                                  </div>

                                  {/* 三级叶子考点卡片网格 */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {l2.matchedLeaves.map((leaf) => {
                                      const isSelected = selectedSyllabusId === leaf.syllabusId
                                      const displayStatus = resolveDisplayStatus(
                                        leaf.status,
                                        leaf.attempted,
                                        leaf.score
                                      )
                                      const accuracy =
                                        leaf.attempted > 0
                                          ? Math.round((leaf.correct / leaf.attempted) * 100)
                                          : 0

                                      return (
                                        <button
                                          key={leaf.name}
                                          type="button"
                                          onClick={() =>
                                            leaf.syllabusId && handleSelectNode(leaf.syllabusId)
                                          }
                                          className={`w-full text-left p-3 rounded-xl border text-xs cursor-pointer transition-all motion-reduce:transition-none flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange group ${getLeafCardTone(
                                            displayStatus
                                          )} ${
                                            isSelected ? 'ring-2 ring-accent-orange shadow-xs' : ''
                                          }`}
                                        >
                                          <div className="flex items-start justify-between gap-2">
                                            <span className="font-semibold text-warm-900 line-clamp-2 leading-relaxed">
                                              {leaf.name}
                                            </span>
                                            <StatusBadge
                                              status={leaf.status}
                                              score={leaf.score}
                                              attempted={leaf.attempted}
                                            />
                                          </div>

                                          <div className="flex items-center justify-between pt-2 border-t border-black/5 text-2xs tabular-nums">
                                            <span className="text-warm-500">
                                              {leaf.attempted > 0
                                                ? `已练 ${leaf.attempted} 次 · 正确率 ${accuracy}%`
                                                : '尚未做题摸底'}
                                            </span>
                                            <span className="inline-flex items-center gap-0.5 font-semibold text-accent-orange group-hover:translate-x-0.5 transition-transform">
                                              点击学习
                                              <ChevronRight className="w-3 h-3" />
                                            </span>
                                          </div>
                                        </button>
                                      )
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* 桌面端右侧常驻精学抽屉（移动端隐藏，改为点开 Bottom Sheet） */}
        <div className="hidden lg:block">
          <div className="bg-surface border border-cream-200 rounded-2xl p-5 shadow-xs sticky top-4">
            <MasteryNodeDetailPanel
              loading={loadingDetail}
              nodeDetail={nodeDetail}
              topRecommendations={prioritizedRecommendations.slice(0, 3)}
              updatingStatus={updatingStatus}
              onClose={handleCloseDetail}
              onSelectNode={handleSelectNode}
              onUpdateStatus={handleUpdateStatus}
              onLaunchTutor={handleLaunchTutor}
              onLaunchPractice={handleLaunchPractice}
            />
          </div>
        </div>
      </div>

      {/* 移动端 / 窄屏：底部弹出精学抽屉 (Bottom Sheet)，重要内容立即可触达 */}
      {isMobileSheetOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] lg:hidden flex flex-col justify-end bg-warm-900/45 backdrop-blur-[2px]"
            onClick={handleCloseDetail}
            role="dialog"
            aria-modal="true"
            aria-label="考点精学与自测抽屉"
          >
            <div
              className="w-full max-h-[85vh] bg-surface rounded-t-3xl border-t border-cream-200 shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 顶部拖拽指示条 */}
              <div className="pt-2.5 pb-1 flex justify-center shrink-0">
                <div className="w-10 h-1 rounded-full bg-cream-300" />
              </div>

              <div className="px-5 pb-8 pt-2 overflow-y-auto">
                <MasteryNodeDetailPanel
                  loading={loadingDetail}
                  nodeDetail={nodeDetail}
                  topRecommendations={[]}
                  updatingStatus={updatingStatus}
                  onClose={handleCloseDetail}
                  onSelectNode={handleSelectNode}
                  onUpdateStatus={handleUpdateStatus}
                  onLaunchTutor={handleLaunchTutor}
                  onLaunchPractice={handleLaunchPractice}
                />
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 页内新手使用指南弹窗（不打断当前学习心流） */}
      {helpOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-warm-900/45 backdrop-blur-[2px]"
            onClick={() => setHelpOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="考纲知识地图使用指南"
          >
            <div
              className="w-full max-w-md bg-surface border border-cream-200 rounded-2xl p-5 shadow-xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-accent-orange" />
                  <h3 className="text-base font-bold text-warm-900">考纲知识地图怎么用？</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setHelpOpen(false)}
                  aria-label="关闭使用指南"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-warm-400 hover:text-warm-800 hover:bg-cream-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-warm-700 leading-relaxed">
                <div className="p-3 rounded-xl bg-cream-50 border border-cream-200/80 space-y-1">
                  <div className="font-bold text-warm-900">1. 不知道从哪开始？</div>
                  <p>直接点页面最上方的「今日优先攻克」推荐卡，系统已经帮你挑好了最值得提分的考点。</p>
                </div>
                <div className="p-3 rounded-xl bg-cream-50 border border-cream-200/80 space-y-1">
                  <div className="font-bold text-warm-900">2. 四个颜色分别代表什么？</div>
                  <ul className="space-y-1 pt-0.5">
                    <li>⚪ <strong>待检测</strong>：还没做过题的新考点，可以先做题摸底</li>
                    <li>🔴 <strong>薄弱项</strong>：做过题但正确率低于 50%，优先攻克</li>
                    <li>🟡 <strong>需巩固</strong>：掌握度 50% ~ 79%，再练几道就能稳住</li>
                    <li>🟢 <strong>已掌握</strong>：掌握度 ≥ 80%，考纲通关</li>
                  </ul>
                </div>
                <div className="p-3 rounded-xl bg-cream-50 border border-cream-200/80 space-y-1">
                  <div className="font-bold text-warm-900">3. 点击考点后能做什么？</div>
                  <p>可以启动「AI 手把手分步带学」（一步步提示思路不直接剧透）、做专项快练自测，或一键复盘历史错题。</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setHelpOpen(false)
                    window.dispatchEvent(
                      new CustomEvent('open-user-guide', {
                        detail: { tab: 'doc', category: 'spectrum_graph', featureId: 'mastery-spectrum' },
                      })
                    )
                  }}
                  className="text-xs font-semibold text-accent-orange hover:underline cursor-pointer"
                >
                  查看完整产品文档 →
                </button>
                <button
                  type="button"
                  onClick={() => setHelpOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-accent-orange hover:bg-accent-orange/90 text-white text-xs font-bold cursor-pointer"
                >
                  开始学习
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 启发式分步辅导弹窗 */}
      <StepTutorModal
        isOpen={tutorOpen}
        onClose={() => setTutorOpen(false)}
        initialQuestion={tutorQuestion}
        initialSubject={tutorSubject}
        syllabusId={tutorSyllabusId}
      />

      {/* 专项快练弹窗 */}
      <QuickPracticeModal
        isOpen={practiceOpen}
        onClose={() => setPracticeOpen(false)}
        noteTitle={practiceData.title}
        noteContent={practiceData.content}
        defaultDomain={activeDomain}
      />

      {/* 2027 官方考纲参考弹窗 */}
      <OfficialSyllabusModal
        open={syllabusModalOpen}
        onClose={() => setSyllabusModalOpen(false)}
        defaultScope={activeDomain === 'math' ? 'math_1' : 'cs_408'}
      />
    </div>
  )
}

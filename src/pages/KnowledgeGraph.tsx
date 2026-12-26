import { useEffect, useRef, useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as d3 from 'd3'
import { useVaultGraph, useVaultHealth, useVaultStats } from '../hooks/useVaultData'
import { graphNodes as mockNodes, graphLinks as mockLinks, groupColors, groupLabels } from '../data/mockData'
import { api, type FileDetail } from '../services/api'
import {
  RefreshCw, Loader2, Search, X, FileText, Maximize2, RotateCcw,
  ZoomIn, ZoomOut, Eye, Flame, Play, ShieldAlert, Sparkles, CheckCircle2, Activity,
  HelpCircle, BookOpen, Compass, ExternalLink, ArrowRight, Lightbulb, Network,
  Crosshair, ChevronRight, Layers
} from 'lucide-react'
import CoursewareViewerModal from '../components/CoursewareViewerModal'
import MasteryRescueModal from '../components/MasteryRescueModal'
import { OfficialSyllabusModal } from '../components/study/OfficialSyllabusModal'
import { INTERACTIVE_COURSEWARES, type InteractiveCoursewareItem } from '../data/interactiveCourseware'
import {
  filterCoursewaresBySubject,
  getCoursewareShortTitle,
  getNodeMastery,
  getStoredMasteryStats,
  type MasteryPoint
} from '../data/masteryData'
import { useThemeStyle } from '../hooks/useThemeStyle'
import { useAuth } from '../contexts/AuthContext'
import { isDomainEnabled, isMathSubSubjectEnabled } from '../utils/examProfile'

const allGroupColors: Record<string, string> = {
  ...groupColors,
  note: '#8B7355',
  orphan: '#f97316',
  project: '#7A9B6D',
  daily: '#E07A3A',
  reference: '#C4943D',
  area: '#7A9B6D',
  resource: '#D4856A',
  template: '#C48BA0',
}

const allGroupLabels: Record<string, string> = {
  ...groupLabels,
  note: '笔记',
  orphan: '孤立',
  project: '项目',
  daily: '日记',
  reference: '参考',
  area: '领域',
  resource: '资源',
  template: '模板',
}

interface SimNode extends d3.SimulationNodeDatum {
  id: string
  label: string
  group: string
  r: number
  path: string
  tags: string[]
  linkCount: number
}

function formatLabel(label: string): string {
  if (label.length > 18) {
    return label.slice(0, 16) + '…'
  }
  return label
}

function buildLinkArcPath(d: any): string {
  const sx = d.source?.x ?? 0
  const sy = d.source?.y ?? 0
  const tx = d.target?.x ?? 0
  const ty = d.target?.y ?? 0
  const dx = tx - sx
  const dy = ty - sy
  const dist = Math.hypot(dx, dy)
  if (dist < 1) return `M ${sx} ${sy} L ${tx} ${ty}`
  const bend = Math.min(26, dist * 0.14)
  const mx = (sx + tx) / 2 - (dy / dist) * bend
  const my = (sy + ty) / 2 + (dx / dist) * bend
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`
}

// 判定是否为系统内部架构/说明文档节点（普通考生默认不关心内部技术架构）
const INTERNAL_ARCH_REGEX = /(obsidian|wikilink|rag检索|vault健康|embedding|zettelkasten|\bpara\b|\blyt\b|\bmoc\b|文档摄取|知识库建设|\bmcp\b|claude\s*api|使用手册)/i

function isInternalArchNode(node: { label?: string; id?: string; path?: string }): boolean {
  const text = `${node.label || ''} ${node.id || ''} ${node.path || ''}`
  return INTERNAL_ARCH_REGEX.test(text)
}

// 科目下拉值 -> 图谱节点 group 集合映射（用于精准联动大纲分组与学科筛选）
const SUBJECT_GROUP_MAP: Record<string, string[]> = {
  cs_408: ['cs_ds', 'cs_co', 'cs_os', 'cs_net'],
  数据结构: ['cs_ds'],
  计算机组成原理: ['cs_co'],
  操作系统: ['cs_os'],
  计算机网络: ['cs_net'],
  math: ['math_gaoshu', 'math_xiandai', 'math_gailv'],
  高等数学: ['math_gaoshu'],
  线性代数: ['math_xiandai'],
  概率论: ['math_gailv'],
}

const KNOWN_SYLLABUS_GROUPS = new Set([
  'cs_ds', 'cs_co', 'cs_os', 'cs_net',
  'math_gaoshu', 'math_xiandai', 'math_gailv',
])

const SUBJECT_KEYWORD_MAP: Record<string, string[]> = {
  cs_408: ['408', '数据结构', '计组', '组成原理', '操作系统', '计算机网络'],
  数据结构: ['数据结构', '链表', '栈', '队列', '二叉树', '红黑树', '哈夫曼', '拓扑', '排序', '散列'],
  计算机组成原理: ['计组', '组成原理', 'ieee', 'cache', '流水线', '寻址', '中断', 'dma', '数据通路'],
  操作系统: ['操作系统', 'pv', '死锁', '银行家', '分页', 'tlb', '置换', 'inode', '磁盘'],
  计算机网络: ['计算机网络', 'tcp', '拥塞', '子网', 'cidr', '路由', 'ospf', 'csma', 'dns', 'https'],
  math: ['数学', '高数', '线代', '概率', '微积分'],
  高等数学: ['高数', '高等数学', '极限', '洛必达', '泰勒', '中值', '积分', '偏导', '微分方程'],
  线性代数: ['线代', '线性代数', '矩阵', '线性方程组', '向量组', '特征值', '二次型'],
  概率论: ['概率', '概率统计', '贝叶斯', '随机变量', '期望', '方差', '分布'],
  politics: ['政治', '马原', '史纲', '毛中特', '时政', '思修'],
  政治史纲: ['史纲', '近代史'],
  马克思主义基本原理: ['马原', '马克思主义', '辩证法', '唯物'],
  马克思著作: ['马克思著作', '资本论', '共产党宣言'],
  时事政治: ['时政', '时事'],
  english: ['英语', '词汇', '阅读', '完形', '写作', '长难句'],
  general: ['考研', '复试', '规划'],
}

function matchesSubjectFilter(node: SimNode, subject: string): boolean {
  if (!subject || subject === 'all') return true
  const mappedGroups = SUBJECT_GROUP_MAP[subject]
  // 若节点归属已明确的大纲学科分组，则严格以 group 映射为准，避免跨科关键词误匹配
  if (KNOWN_SYLLABUS_GROUPS.has(node.group)) {
    return Boolean(mappedGroups && mappedGroups.includes(node.group))
  }
  if (mappedGroups && mappedGroups.includes(node.group)) return true
  const haystack = `${node.label} ${node.path} ${node.tags.join(' ')} ${allGroupLabels[node.group] || ''}`.toLowerCase()
  const keywords = SUBJECT_KEYWORD_MAP[subject] || [subject]
  return keywords.some(kw => haystack.includes(kw.toLowerCase()))
}

export interface KnowledgeGraphProps {
  externalSubjectFilter?: string
  externalSearchQuery?: string
  onClearExternalFilters?: () => void
  embedded?: boolean
}

export default function KnowledgeGraph({
  externalSubjectFilter,
  externalSearchQuery,
  onClearExternalFilters,
  embedded = false,
}: KnowledgeGraphProps = {}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null)
  const simulationRef = useRef<d3.Simulation<SimNode, any> | null>(null)
  const currentTransformRef = useRef<d3.ZoomTransform>(d3.zoomIdentity)
  const fitViewRef = useRef<((animate?: boolean, targetIds?: Set<string>) => void) | null>(null)
  const updateLabelsRef = useRef<(() => void) | null>(null)

  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  navigateRef.current = navigate

  const { isDark } = useThemeStyle()
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark

  const [hoveredNode, setHoveredNode] = useState<SimNode | null>(null)
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(new Set())
  const [internalSubjectFilter, setInternalSubjectFilter] = useState<string>('all')
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'mastered' | 'moderate' | 'critical'>('all')
  const [searchQuery, setSearchQuery] = useState(externalSearchQuery ?? '')
  const [showAllLabels, setShowAllLabels] = useState(false)
  const [previewNode, setPreviewNode] = useState<FileDetail | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 900, height: 600 })
  const dimensionsRef = useRef(dimensions)
  dimensionsRef.current = dimensions

  const effectiveSubjectFilter = externalSubjectFilter !== undefined ? externalSubjectFilter : internalSubjectFilter

  // 同步外部学科筛选（如学习中心顶部下拉选择）到图谱分组集合
  useEffect(() => {
    if (externalSubjectFilter === undefined) return
    if (externalSubjectFilter === 'all') {
      setSelectedGroups(new Set())
      return
    }
    const mapped = SUBJECT_GROUP_MAP[externalSubjectFilter]
    setSelectedGroups(mapped ? new Set(mapped) : new Set())
  }, [externalSubjectFilter])

  // 同步外部搜索词（如学习中心顶部搜索框）
  useEffect(() => {
    if (externalSearchQuery === undefined) return
    setSearchQuery(externalSearchQuery)
  }, [externalSearchQuery])

  // 🚀 核心视图模式：'topology'（双链拓扑）与 'mastery'（考点掌握度热力图）
  const [viewMode, setViewMode] = useState<'topology' | 'mastery'>('mastery')
  const viewModeRef = useRef<'topology' | 'mastery'>('mastery')
  viewModeRef.current = viewMode

  // 🏥 考点诊断与提分急救舱状态
  const [activeMasteryPoint, setActiveMasteryPoint] = useState<MasteryPoint | null>(null)
  const [isRescueModalOpen, setIsRescueModalOpen] = useState(false)
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false)

  // 🔬 仿真课件查看器弹窗 & 全学科课件快速选择器状态
  const [activeCourseware, setActiveCourseware] = useState<InteractiveCoursewareItem | null>(null)
  const [isCoursewareOpen, setIsCoursewareOpen] = useState(false)
  const [isCoursewarePickerOpen, setIsCoursewarePickerOpen] = useState(false)
  const [pickerDomain, setPickerDomain] = useState<'all' | 'cs_408' | 'math' | 'politics'>('all')
  const [pickerSearch, setPickerSearch] = useState('')
  const [rescueIndex, setRescueIndex] = useState(0)
  const { user, examProfile: authExamProfile } = useAuth()
  const examProfile = authExamProfile || user?.examProfile

  // 📖 色谱图与知识图谱专用使用说明弹窗状态
  const [showGuideModal, setShowGuideModal] = useState(false)

  // Data hooks
  const { data, loading, error, reload } = useVaultGraph()
  const { report } = useVaultHealth()
  const { stats } = useVaultStats()

  // 仅当在管理员设置中主动开启才显示系统内部架构文档节点；默认只向考生展示考试知识点图谱
  const showArchInGraph = useMemo(() => {
    try {
      return localStorage.getItem('coreforge_graph_show_arch') === 'true'
    } catch {
      return false
    }
  }, [])

  const filteredVaultData = useMemo(() => {
    if (!data || !data.nodes) return null
    if (showArchInGraph) return data
    const examNodes = data.nodes.filter(n => !isInternalArchNode(n))
    const validIds = new Set(examNodes.map(n => n.id))
    const examLinks = (data.links || []).filter(l => {
      const s = typeof l.source === 'string' ? l.source : (l.source as any)?.id
      const t = typeof l.target === 'string' ? l.target : (l.target as any)?.id
      return validIds.has(s) && validIds.has(t)
    })
    return { nodes: examNodes, links: examLinks }
  }, [data, showArchInGraph])

  // 考研研学知识拓扑：若过滤内部架构文档后的考试笔记节点少于 4 个，无缝展示官方考研核心大纲考点拓扑
  const isUsingCuratedSyllabus = !filteredVaultData || !filteredVaultData.nodes || filteredVaultData.nodes.length < 4

  const { nodes: rawNodes, links: rawLinks, groups } = useMemo(() => {
    if (filteredVaultData && filteredVaultData.nodes && filteredVaultData.nodes.length >= 4) {
      const grps = [...new Set(filteredVaultData.nodes.map(n => n.group))]
      return { nodes: filteredVaultData.nodes, links: filteredVaultData.links, groups: grps }
    }
    // 计算官方大纲节点连线度数
    const nodes = mockNodes.map(n => ({
      id: n.id,
      label: n.label,
      group: n.group,
      size: n.r,
      path: n.id,
      tags: ['考研核心考点', '408/数学大纲'],
      linkCount: mockLinks.filter(l => l.source === n.id || l.target === n.id).length,
    }))
    const links = mockLinks.map(l => ({ source: l.source, target: l.target, value: 1 }))
    return { nodes, links, groups: [...new Set(mockNodes.map(n => n.group))] }
  }, [filteredVaultData])

  const simNodes: SimNode[] = useMemo(() =>
    rawNodes.map(d => ({
      id: d.id,
      label: d.label,
      group: d.group,
      r: Math.max(5, Math.min(22, (d.size || 6))),
      path: d.path || d.id,
      tags: d.tags || [],
      linkCount: d.linkCount || 0,
    })),
    [rawNodes]
  )

  // 先按科目/学科分组锁定当前作用域节点（用于顶部指标与画布筛选双联动）
  const subjectScopedNodes = useMemo(() => {
    const hasGroupFilter = selectedGroups.size > 0
    const hasSubjectFilter = effectiveSubjectFilter !== 'all'
    if (!hasGroupFilter && !hasSubjectFilter) return simNodes
    return simNodes.filter(n => {
      if (hasGroupFilter) {
        if (selectedGroups.has(n.group)) return true
        // 若真实笔记未使用大纲内置分组 ID，兜底按学科关键词匹配
        if (hasSubjectFilter && !KNOWN_SYLLABUS_GROUPS.has(n.group)) {
          return matchesSubjectFilter(n, effectiveSubjectFilter)
        }
        return false
      }
      return matchesSubjectFilter(n, effectiveSubjectFilter)
    })
  }, [simNodes, selectedGroups, effectiveSubjectFilter])

  // Active node IDs based on search + group/subject filter + mastery filter
  const activeNodeIds = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    const hasMasteryFilter = viewMode === 'mastery' && masteryFilter !== 'all'
    return new Set(
      subjectScopedNodes
        .filter(n => {
          if (hasMasteryFilter) {
            const mp = getNodeMastery(n.id, n.label, n.group, n.tags)
            if (mp.totalAttempts === 0) return false
            if (masteryFilter === 'critical' && mp.rate >= 50) return false
            if (masteryFilter === 'moderate' && (mp.rate < 50 || mp.rate >= 80)) return false
            if (masteryFilter === 'mastered' && mp.rate < 80) return false
          }
          if (q && !n.label.toLowerCase().includes(q) && !n.tags.some(t => t.toLowerCase().includes(q))) return false
          return true
        })
        .map(n => n.id)
    )
  }, [subjectScopedNodes, searchQuery, viewMode, masteryFilter])

  const hasFilter =
    searchQuery.trim().length > 0 ||
    selectedGroups.size > 0 ||
    effectiveSubjectFilter !== 'all' ||
    (viewMode === 'mastery' && masteryFilter !== 'all')

  // Keep refs in sync for D3 callbacks without forcing re-simulations
  const activeNodeIdsRef = useRef(activeNodeIds)
  activeNodeIdsRef.current = activeNodeIds

  const hasFilterRef = useRef(hasFilter)
  hasFilterRef.current = hasFilter

  const showAllLabelsRef = useRef(showAllLabels)
  showAllLabelsRef.current = showAllLabels

  const hoveredNodeRef = useRef<SimNode | null>(null)

  // ── Floating stats data ────────────────────────────────────────────────────
  const overallScore = report?.overallScore ?? 0
  const scoreColor = overallScore >= 80 ? 'text-accent-sage' : overallScore >= 60 ? 'text-accent-amber' : 'text-accent-rose'
  const orphanNotes = stats?.orphanNotes ?? 0

  // 掌握度统计概况 (跟随科目筛选联动，未练习节点单独统计)
  const masterySummary = useMemo(() => {
    let criticalCount = 0
    let moderateCount = 0
    let masteredCount = 0
    let unpracticedCount = 0
    subjectScopedNodes.forEach(node => {
      const mp = getNodeMastery(node.id, node.label, node.group, node.tags)
      if (mp.totalAttempts === 0) unpracticedCount++
      else if (mp.rate < 50) criticalCount++
      else if (mp.rate < 80) moderateCount++
      else masteredCount++
    })
    return { criticalCount, moderateCount, masteredCount, unpracticedCount, total: subjectScopedNodes.length }
  }, [subjectScopedNodes])

  // 当前学科/分组作用域匹配的仿真课件列表
  const scopedCoursewares = useMemo(() => {
    if (effectiveSubjectFilter !== 'all') {
      return filterCoursewaresBySubject(effectiveSubjectFilter)
    }
    if (selectedGroups.size === 1) {
      const [onlyGroup] = Array.from(selectedGroups)
      return filterCoursewaresBySubject(onlyGroup)
    }
    if (selectedGroups.size > 1) {
      const merged = new Map<string, InteractiveCoursewareItem>()
      selectedGroups.forEach(g => {
        filterCoursewaresBySubject(g).forEach(cw => merged.set(cw.id, cw))
      })
      if (merged.size > 0) return Array.from(merged.values())
    }
    return INTERACTIVE_COURSEWARES
  }, [effectiveSubjectFilter, selectedGroups])

  // 动态提分急救队列：按高危优先 -> 真实错题优先 -> 有专属仿真课件优先 -> 掌握率低优先 -> 拓扑度高优先
  const rescueQueue = useMemo(() => {
    const storedStats = getStoredMasteryStats()
    const pool = activeNodeIds.size > 0
      ? subjectScopedNodes.filter(n => activeNodeIds.has(n.id))
      : subjectScopedNodes

    return pool
      .map(node => {
        const mastery = getNodeMastery(node.id, node.label, node.group, node.tags)
        const hasRealStats = Boolean(storedStats[node.id] || storedStats[node.label])
        const hasDirectCw = mastery.coursewareMatchType === 'exact' || mastery.coursewareMatchType === 'keyword'
        const tierScore = mastery.rate < 50 ? 0 : mastery.rate < 80 ? 1 : 2
        return { node, mastery, hasRealStats, hasDirectCw, tierScore }
      })
      .sort((a, b) => {
        if (a.tierScore !== b.tierScore) return a.tierScore - b.tierScore
        if (a.hasRealStats !== b.hasRealStats) return a.hasRealStats ? -1 : 1
        if (a.hasDirectCw !== b.hasDirectCw) return a.hasDirectCw ? -1 : 1
        if (a.mastery.rate !== b.mastery.rate) return a.mastery.rate - b.mastery.rate
        return (b.node.linkCount || 0) - (a.node.linkCount || 0)
      })
  }, [subjectScopedNodes, activeNodeIds])

  useEffect(() => {
    setRescueIndex(0)
  }, [effectiveSubjectFilter, selectedGroups, searchQuery, masteryFilter])

  const currentRescueItem = rescueQueue.length > 0
    ? rescueQueue[rescueIndex % rescueQueue.length]
    : null

  const currentRescueCourseware = useMemo(() => {
    if (currentRescueItem?.mastery.coursewareId) {
      const found = INTERACTIVE_COURSEWARES.find(c => c.id === currentRescueItem.mastery.coursewareId)
      if (found) return found
    }
    if (scopedCoursewares.length > 0) {
      return scopedCoursewares[rescueIndex % scopedCoursewares.length]
    }
    return null
  }, [currentRescueItem, scopedCoursewares, rescueIndex])

  // Resize observer (挂载时立即同步首帧真实宽高，避免滞留在默认 900x600)
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const syncSize = () => {
      const rect = el.getBoundingClientRect()
      const w = Math.floor(rect.width)
      const h = Math.floor(rect.height)
      if (w > 0 && h > 0) {
        setDimensions(prev => (prev.width === w && prev.height === h ? prev : { width: w, height: h }))
      }
    }
    syncSize()
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const w = Math.floor(width)
      const h = Math.floor(height)
      if (w > 0 && h > 0) {
        setDimensions(prev => (prev.width === w && prev.height === h ? prev : { width: w, height: h }))
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // 获取节点视觉样式 (热力模式下：已练习点亮红/黄/绿；未练习保留学科星系色 + 虚线星环，拒绝死灰一团)
  const getNodeVisualStyle = (d: SimNode, currentViewMode: 'topology' | 'mastery') => {
    const groupColor = allGroupColors[d.group] || '#6366f1'
    if (currentViewMode === 'mastery') {
      const mp = getNodeMastery(d.id, d.label, d.group, d.tags)
      if (mp.totalAttempts === 0) {
        return {
          color: groupColor,
          isUnpracticed: true,
          isCritical: false,
          coreOpacity: 0.76,
          glowOpacity: 0.14,
          strokeColor: '#ffffff',
          strokeDasharray: '3 2',
        }
      }
      if (mp.rate >= 80) {
        return {
          color: '#10b981',
          isUnpracticed: false,
          isCritical: false,
          coreOpacity: 0.96,
          glowOpacity: 0.28,
          strokeColor: '#FFFBF5',
          strokeDasharray: 'none',
        }
      }
      if (mp.rate >= 50) {
        return {
          color: '#f59e0b',
          isUnpracticed: false,
          isCritical: false,
          coreOpacity: 0.96,
          glowOpacity: 0.28,
          strokeColor: '#FFFBF5',
          strokeDasharray: 'none',
        }
      }
      return {
        color: '#ef4444',
        isUnpracticed: false,
        isCritical: true,
        coreOpacity: 0.98,
        glowOpacity: 0.34,
        strokeColor: '#FFFBF5',
        strokeDasharray: 'none',
      }
    }
    return {
      color: groupColor,
      isUnpracticed: false,
      isCritical: false,
      coreOpacity: 0.95,
      glowOpacity: 0.22,
      strokeColor: '#FFFBF5',
      strokeDasharray: 'none',
    }
  }

  // D3 force simulation (仅在节点/连线数据变化时重建，切换视图或缩放窗口时平滑过渡不闪烁)
  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const { width: initW, height: initH } = dimensionsRef.current

    const nodes: SimNode[] = simNodes.map(d => ({ ...d }))
    const links = rawLinks.map(d => ({ ...d }))

    // Build fast lookup map for 1-hop connected neighbors
    const neighborMap = new Map<string, Set<string>>()
    links.forEach((l: any) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source
      const t = typeof l.target === 'object' ? l.target.id : l.target
      if (!neighborMap.has(s)) neighborMap.set(s, new Set())
      if (!neighborMap.has(t)) neighborMap.set(t, new Set())
      neighborMap.get(s)!.add(t)
      neighborMap.get(t)!.add(s)
    })

    // 考研学科图谱力学配置：紧凑有序、强向心约束，避免外围节点/红点飘散过远
    const radialPull = (d: SimNode) => ((d.linkCount || 0) === 0 ? 0.12 : 0.055)
    const simulation = d3.forceSimulation<SimNode>(nodes)
      .alphaDecay(0.032)
      .velocityDecay(0.42)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance((d: any) => {
        const linksSum = ((d.source as SimNode).linkCount || 1) + ((d.target as SimNode).linkCount || 1)
        return Math.max(68, 105 - Math.min(28, linksSum * 2.5))
      }).strength(0.55))
      .force('charge', d3.forceManyBody().strength((d: any) => {
        const count = (d as SimNode).linkCount || 0
        return -145 - Math.min(130, count * 10)
      }).distanceMax(400))
      .force('center', d3.forceCenter(initW / 2, initH / 2).strength(0.08))
      .force('x', d3.forceX<SimNode>(initW / 2).strength(radialPull))
      .force('y', d3.forceY<SimNode>(initH / 2).strength(radialPull))
      .force('collision', d3.forceCollide<SimNode>().radius(d => {
        const labelLen = Math.min(14, d.label ? d.label.length : 4)
        return Math.max(d.r + 14, Math.min(46, d.r + labelLen * 2.5))
      }).strength(0.75))

    simulationRef.current = simulation

    // 精致点阵画布底纹（随主题自适应明暗对比）
    const defs = svg.append('defs')
    const dotPattern = defs.append('pattern')
      .attr('id', 'graph-dot-grid')
      .attr('width', 24)
      .attr('height', 24)
      .attr('patternUnits', 'userSpaceOnUse')
    dotPattern.append('circle')
      .attr('class', 'graph-dot-circle')
      .attr('cx', 12)
      .attr('cy', 12)
      .attr('r', 1)
      .attr('fill', isDarkRef.current ? '#334155' : '#cbd5e1')
      .attr('opacity', isDarkRef.current ? 0.55 : 0.45)

    svg.append('rect')
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('fill', 'url(#graph-dot-grid)')
      .style('pointer-events', 'none')

    const g = svg.append('g')

    // Zoom setup
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        currentTransformRef.current = event.transform
        g.attr('transform', event.transform)
        updateLabels(event.transform.k)
      })

    svg.call(zoom)
    zoomRef.current = zoom

    const defaultLinkStroke = isDarkRef.current ? '#475569' : '#CBD5E1'

    // 学科星云柔光圆（位于连线之下，低透明度不干扰交互）
    const clusterHaloLayer = g.append('g').attr('class', 'cluster-halos').style('pointer-events', 'none')
    const updateClusterHalos = () => {
      const byGroup = new Map<string, SimNode[]>()
      for (const n of nodes) {
        if (n.x == null || n.y == null) continue
        if (!byGroup.has(n.group)) byGroup.set(n.group, [])
        byGroup.get(n.group)!.push(n)
      }
      const haloData = Array.from(byGroup.entries())
        .filter(([, arr]) => arr.length >= 2)
        .map(([group, arr]) => {
          const cx = arr.reduce((s, n) => s + (n.x ?? 0), 0) / arr.length
          const cy = arr.reduce((s, n) => s + (n.y ?? 0), 0) / arr.length
          const maxD = arr.reduce((m, n) => Math.max(m, Math.hypot((n.x ?? 0) - cx, (n.y ?? 0) - cy) + n.r), 0)
          return { group, cx, cy, r: Math.max(46, maxD + 30), color: allGroupColors[group] || '#6366f1' }
        })
      clusterHaloLayer
        .selectAll<SVGCircleElement, any>('circle')
        .data(haloData, (d: any) => d.group)
        .join('circle')
        .attr('cx', d => d.cx)
        .attr('cy', d => d.cy)
        .attr('r', d => d.r)
        .attr('fill', d => d.color)
        .attr('opacity', isDarkRef.current ? 0.085 : 0.065)
    }

    const link = g.append('g')
      .attr('class', 'links')
      .selectAll<SVGPathElement, any>('path.graph-link')
      .data(links)
      .enter().append('path')
      .attr('class', 'graph-link')
      .attr('fill', 'none')
      .attr('stroke', defaultLinkStroke)
      .attr('stroke-width', 1.5)
      .attr('stroke-opacity', isDarkRef.current ? 0.55 : 0.45)
      .attr('stroke-linecap', 'round')

    const node = g.append('g')
      .attr('class', 'nodes')
      .selectAll<SVGGElement, SimNode>('g')
      .data(nodes)
      .enter().append('g')
      .attr('class', 'node')
      .style('cursor', 'grab')
      .style('transition', 'opacity 120ms ease')
      .call(
        (() => {
          let isDraggingSim = false
          return d3.drag<SVGGElement, SimNode>()
            .clickDistance(5)
            .on('start', function (_event, d) {
              isDraggingSim = false
              d3.select(this).style('cursor', 'grabbing')
              d.fx = d.x
              d.fy = d.y
            })
            .on('drag', (event, d) => {
              // 注意：d3-drag 在 drag 回调期间 event.active === 1，不能用 !event.active 判断
              if (!isDraggingSim) {
                isDraggingSim = true
                simulation.alphaTarget(0.35).restart()
              }
              d.fx = event.x
              d.fy = event.y
            })
            .on('end', function (event, d) {
              d3.select(this).style('cursor', 'grab')
              if (isDraggingSim && !event.active) {
                simulation.alphaTarget(0)
              }
              isDraggingSim = false
              d.fx = null
              d.fy = null
            })
        })()
      )

    // 单击节点：若处于【考点掌握度热力图】模式，呼出【考点诊断与提分急救舱】；若在拓扑模式，呼出右侧笔记检查器
    node.on('click', (event, d) => {
      event.stopPropagation()
      if (viewModeRef.current === 'mastery') {
        const mp = getNodeMastery(d.id, d.label, d.group, d.tags)
        setActiveMasteryPoint(mp)
        setIsRescueModalOpen(true)
        return
      }

      // 拓扑模式：展示笔记详情
      if (d.path) {
        setPreviewLoading(true)
        api.getFile(d.path)
          .then(note => setPreviewNode(note))
          .catch(() => {})
          .finally(() => setPreviewLoading(false))
      }
    })

    // 双击节点：快速沉浸进入知识库编辑器进行编辑
    node.on('dblclick', (event, d) => {
      event.stopPropagation()
      if (d.path) {
        navigateRef.current(`/editor?path=${encodeURIComponent(d.path)}`)
      }
    })

    // 🔥 高危薄弱考点原位闪红光提示（固定位置不飘动，仅在掌握度热力图模式展示）
    node.each(function (d: SimNode) {
      const el = d3.select(this)
      const mp = getNodeMastery(d.id, d.label, d.group, d.tags)
      const isCritical = mp.totalAttempts > 0 && mp.rate < 50

      if (isCritical) {
        el.append('circle')
          .attr('r', d.r + 4.5)
          .attr('fill', 'rgba(239, 68, 68, 0.3)')
          .attr('stroke', '#ef4444')
          .attr('stroke-width', 2)
          .attr('class', 'critical-pulse')
          .style('pointer-events', 'none')
          .style('display', viewModeRef.current === 'mastery' ? 'inline' : 'none')
      }
    })

    // Node outer glow
    node.append('circle')
      .attr('r', (d: SimNode) => d.r + 3.5)
      .attr('fill', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).color)
      .attr('opacity', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).glowOpacity)
      .attr('class', 'node-glow')

    // Node core circle
    node.append('circle')
      .attr('r', (d: SimNode) => d.r)
      .attr('fill', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).color)
      .attr('stroke', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).strokeColor)
      .attr('stroke-width', 2.2)
      .attr('stroke-dasharray', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).strokeDasharray)
      .attr('opacity', (d: SimNode) => getNodeVisualStyle(d, viewModeRef.current).coreOpacity)
      .attr('class', 'node-circle')

    // 节点外圈掌握度进度弧（仅在热力模式且已有练习数据时点亮）
    node.each(function (d: SimNode) {
      const mp = getNodeMastery(d.id, d.label, d.group, d.tags)
      if (mp.totalAttempts <= 0) return
      const ringR = d.r + 4.5
      const ringC = 2 * Math.PI * ringR
      const ratio = Math.max(0.06, Math.min(1, mp.rate / 100))
      const ringColor = mp.rate >= 80 ? '#10b981' : mp.rate >= 50 ? '#f59e0b' : '#ef4444'
      d3.select(this)
        .append('circle')
        .attr('class', 'node-mastery-ring')
        .attr('r', ringR)
        .attr('fill', 'none')
        .attr('stroke', ringColor)
        .attr('stroke-width', 2.4)
        .attr('stroke-linecap', 'round')
        .attr('stroke-dasharray', `${(ringC * ratio).toFixed(1)} ${ringC.toFixed(1)}`)
        .attr('transform', 'rotate(-90)')
        .style('pointer-events', 'none')
        .style('display', viewModeRef.current === 'mastery' ? 'inline' : 'none')
    })

    // Node label with crisp halo (随明暗主题自适应高对比度描边)
    node.append('text')
      .attr('class', 'node-label select-none')
      .text((d: SimNode) => formatLabel(d.label))
      .attr('dy', (d: SimNode) => d.r + 14)
      .attr('text-anchor', 'middle')
      .attr('fill', isDarkRef.current ? '#f1f5f9' : '#0f172a')
      .attr('stroke', isDarkRef.current ? '#07080a' : '#ffffff')
      .attr('stroke-width', 4)
      .attr('stroke-linejoin', 'round')
      .attr('paint-order', 'stroke fill')
      .attr('font-size', '12px')
      .attr('font-weight', '600')
      .attr('font-family', 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial')
      .attr('pointer-events', 'none')

    // Dynamic Label Visibility (LOD) logic
    const updateLabels = (currentK?: number) => {
      const k = currentK ?? (currentTransformRef.current?.k || 1)
      const hNode = hoveredNodeRef.current
      const neighbors = hNode ? (neighborMap.get(hNode.id) || new Set()) : new Set()

      node.selectAll<SVGTextElement, SimNode>('text.node-label')
        .style('display', function (d) {
          // If hovered or direct neighbor of hovered node, always display
          if (hNode && (d.id === hNode.id || neighbors.has(d.id))) return 'inline'
          // If matching active search or group filter, always display
          if (hasFilterRef.current && activeNodeIdsRef.current.has(d.id)) return 'inline'
          // If user enabled 'show all labels', show all
          if (showAllLabelsRef.current) return 'inline'

          // Multi-level zoom LOD
          if (k >= 1.45) return 'inline'
          if (k >= 0.95) return (d.linkCount >= 1 || d.r >= 6) ? 'inline' : 'none'
          if (k >= 0.65) return (d.linkCount >= 2 || d.r >= 7) ? 'inline' : 'none'
          return (d.linkCount >= 3 || d.r >= 9) ? 'inline' : 'none'
        })
    }
    updateLabelsRef.current = updateLabels

    // Hover interactions: 1-hop neighbor highlighting & label activation (去除全图 D3 transition，保证高频滑过零掉帧)
    node.on('mouseenter', function (_event, d) {
      setHoveredNode(d)
      hoveredNodeRef.current = d
      const neighbors = neighborMap.get(d.id) || new Set<string>()
      const style = getNodeVisualStyle(d, viewModeRef.current)
      const baseStroke = isDarkRef.current ? '#475569' : '#CBD5E1'

      d3.select(this).select('.node-circle')
        .interrupt()
        .transition().duration(110)
        .attr('r', d.r + 3.5)
        .attr('opacity', 1)
      d3.select(this).select('.node-glow')
        .interrupt()
        .transition().duration(110)
        .attr('r', d.r + 7.5)
        .attr('opacity', 0.36)

      // Highlight active node & neighbors, dim non-neighbors (依靠 CSS opacity transition 合成层平滑过渡)
      node.style('opacity', n => (n.id === d.id || neighbors.has(n.id) ? 1 : 0.16))

      // Highlight connected links directly & enable subtle pulse flow
      link
        .classed('graph-link-flow', (l: any) => {
          const sId = l.source.id || l.source
          const tId = l.target.id || l.target
          return sId === d.id || tId === d.id
        })
        .attr('stroke-opacity', (l: any) => {
          const sId = l.source.id || l.source
          const tId = l.target.id || l.target
          return sId === d.id || tId === d.id ? 0.92 : 0.05
        })
        .attr('stroke-width', (l: any) => {
          const sId = l.source.id || l.source
          const tId = l.target.id || l.target
          return sId === d.id || tId === d.id ? 2.6 : 1.1
        })
        .attr('stroke', (l: any) => {
          const sId = l.source.id || l.source
          const tId = l.target.id || l.target
          return sId === d.id || tId === d.id ? style.color : baseStroke
        })

      updateLabels()
    }).on('mouseleave', function (_event, d) {
      setHoveredNode(null)
      hoveredNodeRef.current = null
      const style = getNodeVisualStyle(d, viewModeRef.current)
      const baseStroke = isDarkRef.current ? '#475569' : '#CBD5E1'
      const baseLinkOpacity = isDarkRef.current ? 0.55 : 0.45

      d3.select(this).select('.node-circle')
        .interrupt()
        .transition().duration(110)
        .attr('r', d.r)
        .attr('opacity', style.coreOpacity)
      d3.select(this).select('.node-glow')
        .interrupt()
        .transition().duration(110)
        .attr('r', d.r + 3.5)
        .attr('opacity', style.glowOpacity)

      // Restore opacity based on search/group/mastery filter
      node
        .style('opacity', n => {
          if (!hasFilterRef.current) return 1
          return activeNodeIdsRef.current.has(n.id) ? 1 : 0.05
        })
        .style('pointer-events', n => {
          if (!hasFilterRef.current) return 'auto'
          return activeNodeIdsRef.current.has(n.id) ? 'auto' : 'none'
        })

      link
        .classed('graph-link-flow', false)
        .attr('stroke-opacity', (l: any) => {
          if (!hasFilterRef.current) return baseLinkOpacity
          const sActive = activeNodeIdsRef.current.has(l.source.id || l.source)
          const tActive = activeNodeIdsRef.current.has(l.target.id || l.target)
          return (sActive && tActive) ? 0.78 : 0.025
        })
        .attr('stroke-width', (l: any) => {
          if (!hasFilterRef.current) return 1.5
          const sActive = activeNodeIdsRef.current.has(l.source.id || l.source)
          const tActive = activeNodeIdsRef.current.has(l.target.id || l.target)
          return (sActive && tActive) ? 2 : 1
        })
        .attr('stroke', baseStroke)

      updateLabels()
    })

    // Free 2D coordinate tick
    simulation.on('tick', () => {
      link.attr('d', buildLinkArcPath)
      node.attr('transform', (d: SimNode) => `translate(${d.x ?? 0},${d.y ?? 0})`)
      updateClusterHalos()
    })

    // True Fit View: calculates bounding box (including label halos) and centers graph within control-safe viewport
    const fitView = (animate = true, targetIds?: Set<string>) => {
      if (!svgRef.current || nodes.length === 0) return
      const targetNodes = targetIds && targetIds.size > 0
        ? nodes.filter(d => targetIds.has(d.id))
        : nodes
      if (targetNodes.length === 0) return

      const curW = containerRef.current?.clientWidth || dimensionsRef.current.width
      const curH = containerRef.current?.clientHeight || dimensionsRef.current.height
      if (curW <= 0 || curH <= 0) return

      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
      for (const d of targetNodes) {
        if (d.x == null || d.y == null || !isFinite(d.x) || !isFinite(d.y)) continue
        if (d.x - d.r - 36 < minX) minX = d.x - d.r - 36
        if (d.x + d.r + 36 > maxX) maxX = d.x + d.r + 36
        if (d.y - d.r - 14 < minY) minY = d.y - d.r - 14
        if (d.y + d.r + 24 > maxY) maxY = d.y + d.r + 24
      }
      if (!isFinite(minX) || !isFinite(maxX)) return

      const graphWidth = Math.max(220, maxX - minX)
      const graphHeight = Math.max(180, maxY - minY)
      const midX = (minX + maxX) / 2
      const midY = (minY + maxY) / 2

      // 非对称安全边距：避让顶部搜索与匹配徽章、底部悬浮图例栏、左侧纵向工具条
      const padTop = 52
      const padBottom = 64
      const padLeft = 60
      const padRight = 32
      const availW = Math.max(120, curW - padLeft - padRight)
      const availH = Math.max(120, curH - padTop - padBottom)

      const maxScale = targetIds && targetIds.size > 0 ? 1.45 : 1.25
      const scale = Math.max(0.15, Math.min(maxScale, Math.min(availW / graphWidth, availH / graphHeight)))
      const tx = padLeft + availW / 2 - scale * midX
      const ty = padTop + availH / 2 - scale * midY

      const t = d3.zoomIdentity.translate(tx, ty).scale(scale)
      currentTransformRef.current = t

      if (animate) {
        svg.transition().duration(500).ease(d3.easeCubicOut).call(zoom.transform, t)
      } else {
        svg.call(zoom.transform, t)
      }
      updateLabels(scale)
    }

    fitViewRef.current = fitView

    // 充分预热 180 步使节点一次性稳定收敛成型，初始静止不乱飘；拖拽或点击重排时仍由 d3.drag 随时 restart 联动
    simulation.alpha(1)
    for (let i = 0; i < 180; ++i) {
      simulation.tick()
    }
    link.attr('d', buildLinkArcPath)
    node.attr('transform', (d: SimNode) => `translate(${d.x ?? 0},${d.y ?? 0})`)
    updateClusterHalos()
    const initialTargetIds = hasFilterRef.current && activeNodeIdsRef.current.size > 0
      ? activeNodeIdsRef.current
      : undefined
    fitView(false, initialTargetIds)
    const rafId = window.requestAnimationFrame(() => {
      fitView(false, initialTargetIds)
    })
    updateLabels()

    // 能量清零保持页面初开稳固，保留 simulation 实例以便 d3.drag 的 alphaTarget(0.35).restart() 实时牵引
    simulation.alpha(0)

    return () => {
      window.cancelAnimationFrame(rafId)
      simulation.stop()
      simulationRef.current = null
      zoomRef.current = null
      fitViewRef.current = null
      updateLabelsRef.current = null
    }
  }, [simNodes, rawLinks])

  // 窗口/容器尺寸变化时温和调整力中心并自适应视图，不销毁重算节点坐标
  useEffect(() => {
    const sim = simulationRef.current
    if (!sim) return
    const { width, height } = dimensions
    const radialPull = (d: SimNode) => ((d.linkCount || 0) === 0 ? 0.12 : 0.055)
    sim.force('center', d3.forceCenter(width / 2, height / 2).strength(0.08))
    sim.force('x', d3.forceX<SimNode>(width / 2).strength(radialPull))
    sim.force('y', d3.forceY<SimNode>(height / 2).strength(radialPull))
    fitViewRef.current?.(false, hasFilterRef.current && activeNodeIdsRef.current.size > 0 ? activeNodeIdsRef.current : undefined)
  }, [dimensions])

  // 切换【热力图 / 拓扑图】时原地平滑过渡配色与脉冲光晕，不破坏当前力学位置与缩放
  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)

    svg.selectAll<SVGCircleElement, SimNode>('.node-circle')
      .transition().duration(260)
      .attr('fill', d => getNodeVisualStyle(d, viewMode).color)
      .attr('stroke', d => getNodeVisualStyle(d, viewMode).strokeColor)
      .attr('stroke-dasharray', d => getNodeVisualStyle(d, viewMode).strokeDasharray)
      .attr('opacity', d => getNodeVisualStyle(d, viewMode).coreOpacity)

    svg.selectAll<SVGCircleElement, SimNode>('.node-glow')
      .transition().duration(260)
      .attr('fill', d => getNodeVisualStyle(d, viewMode).color)
      .attr('opacity', d => getNodeVisualStyle(d, viewMode).glowOpacity)

    svg.selectAll<SVGCircleElement, SimNode>('.critical-pulse')
      .style('display', d => {
        if (viewMode !== 'mastery') return 'none'
        if (hasFilterRef.current && !activeNodeIdsRef.current.has(d.id)) return 'none'
        return 'inline'
      })

    svg.selectAll<SVGCircleElement, SimNode>('.node-mastery-ring')
      .style('display', d => {
        if (viewMode !== 'mastery') return 'none'
        if (hasFilterRef.current && !activeNodeIdsRef.current.has(d.id)) return 'none'
        return 'inline'
      })
  }, [viewMode])

  // 主题切换时原地更新画布点阵、连线与标签描边，不重建 D3 力模拟
  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('.graph-dot-circle')
      .attr('fill', isDark ? '#334155' : '#cbd5e1')
      .attr('opacity', isDark ? 0.55 : 0.45)
    svg.selectAll('g.links path.graph-link')
      .attr('stroke', isDark ? '#475569' : '#CBD5E1')
    svg.selectAll('g.cluster-halos circle')
      .attr('opacity', isDark ? 0.085 : 0.065)
    svg.selectAll('text.node-label')
      .attr('fill', isDark ? '#f1f5f9' : '#0f172a')
      .attr('stroke', isDark ? '#07080a' : '#ffffff')
  }, [isDark])

  const hadFilterRef = useRef(false)

  // Update node/link opacity, pointer-events, pulses and camera focus when search/group/mastery filter changes
  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)

    svg.selectAll<SVGGElement, SimNode>('.node')
      .style('pointer-events', d => {
        if (!hasFilter) return 'auto'
        return activeNodeIds.has(d.id) ? 'auto' : 'none'
      })
      .transition().duration(220)
      .style('opacity', d => {
        if (!hasFilter) return 1
        return activeNodeIds.has(d.id) ? 1 : 0.05
      })

    svg.selectAll<SVGCircleElement, SimNode>('.node-circle')
      .transition().duration(220)
      .attr('r', d => {
        if (!hasFilter) return d.r
        return activeNodeIds.has(d.id) ? d.r + 2 : Math.max(4, d.r * 0.85)
      })

    svg.selectAll<SVGCircleElement, SimNode>('.critical-pulse')
      .style('display', d => {
        if (viewMode !== 'mastery') return 'none'
        if (hasFilter && !activeNodeIds.has(d.id)) return 'none'
        return 'inline'
      })

    svg.selectAll<SVGCircleElement, SimNode>('.node-mastery-ring')
      .style('display', d => {
        if (viewMode !== 'mastery') return 'none'
        if (hasFilter && !activeNodeIds.has(d.id)) return 'none'
        return 'inline'
      })

    svg.selectAll<SVGPathElement, any>('g.links path.graph-link')
      .transition().duration(220)
      .attr('stroke-opacity', (l: any) => {
        if (!hasFilter) return 0.45
        const sActive = activeNodeIds.has(l.source.id || l.source)
        const tActive = activeNodeIds.has(l.target.id || l.target)
        return (sActive && tActive) ? 0.78 : 0.025
      })
      .attr('stroke-width', (l: any) => {
        if (!hasFilter) return 1.5
        const sActive = activeNodeIds.has(l.source.id || l.source)
        const tActive = activeNodeIds.has(l.target.id || l.target)
        return (sActive && tActive) ? 2 : 1
      })

    updateLabelsRef.current?.()

    if (hasFilter) {
      hadFilterRef.current = true
      if (activeNodeIds.size > 0 && !searchQuery.trim()) {
        fitViewRef.current?.(true, activeNodeIds)
      }
    } else if (hadFilterRef.current) {
      hadFilterRef.current = false
      fitViewRef.current?.(true)
    }
  }, [activeNodeIds, hasFilter, showAllLabels, viewMode, searchQuery])

  const toggleGroup = (group: string) => {
    setSelectedGroups(prev => {
      const next = new Set(prev)
      if (next.has(group)) next.delete(group)
      else next.add(group)
      return next
    })
  }

  const toggleMasteryFilter = (tier: 'all' | 'mastered' | 'moderate' | 'critical') => {
    setMasteryFilter(prev => (prev === tier ? 'all' : tier))
  }

  const totalNodes = rawNodes.length
  const isRealData = Boolean(data)

  const handleInternalSubjectChange = (nextSubject: string) => {
    setInternalSubjectFilter(nextSubject)
    if (nextSubject === 'all') {
      setSelectedGroups(new Set())
      return
    }
    const mapped = SUBJECT_GROUP_MAP[nextSubject]
    setSelectedGroups(mapped ? new Set(mapped) : new Set())
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedGroups(new Set())
    setInternalSubjectFilter('all')
    setMasteryFilter('all')
    onClearExternalFilters?.()
  }

  const resetView = () => {
    fitViewRef.current?.(true)
  }

  const reheatSimulation = () => {
    simulationRef.current?.alpha(0.65).restart()
  }

  // 在画布上定位并高亮聚焦指定考点节点
  const focusNodeOnGraph = (nodeId: string) => {
    fitViewRef.current?.(true, new Set([nodeId]))
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('.focus-ping-ring').remove()
    const targetGroup = svg.selectAll<SVGGElement, SimNode>('.node').filter(d => d.id === nodeId)
    if (!targetGroup.empty()) {
      const targetDatum = targetGroup.datum()
      const baseR = targetDatum?.r || 10
      targetGroup.select('text.node-label').style('display', 'inline')
      targetGroup
        .append('circle')
        .attr('class', 'focus-ping-ring')
        .attr('r', baseR + 4)
        .attr('fill', 'none')
        .attr('stroke', '#6366f1')
        .attr('stroke-width', 3)
        .attr('opacity', 0.95)
        .style('pointer-events', 'none')
        .transition()
        .duration(1500)
        .ease(d3.easeCubicOut)
        .attr('r', baseR + 26)
        .attr('opacity', 0)
        .remove()
    }
  }

  // 启动仿真课件处理函数（精确匹配，不再硬编码回退至 AVL 树）
  const handleOpenCourseware = (coursewareId?: string) => {
    const item = coursewareId ? INTERACTIVE_COURSEWARES.find(cw => cw.id === coursewareId) : undefined
    if (item) {
      setActiveCourseware(item)
      setIsCoursewareOpen(true)
    } else {
      setIsCoursewarePickerOpen(true)
    }
  }

  // 靶向刷 3 道题处理函数
  const handlePracticePoint = (point: MasteryPoint) => {
    setIsRescueModalOpen(false)
    navigate(`/quiz?subject=${encodeURIComponent(point.practiceSubject)}&keyword=${encodeURIComponent(point.practiceKeyword)}&quick3=true`)
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-0 md:gap-2">
      {/* 📱 移动端极简状态条 */}
      <div className="flex md:hidden items-center justify-between px-3 py-2 bg-white border-b border-slate-200/80 text-xs shrink-0">
        <div className="flex items-center gap-1.5 font-medium text-slate-600">
          <button
            onClick={() => setViewMode(prev => prev === 'mastery' ? 'topology' : 'mastery')}
            className={`px-2 py-0.5 rounded-full text-2xs font-bold flex items-center gap-1 ${
              viewMode === 'mastery'
                ? 'bg-rose-100 text-rose-700 border border-rose-200'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {viewMode === 'mastery' ? '🔥 热力图' : '🕸️ 拓扑图'}
          </button>
          <span className="text-slate-300">·</span>
          <span className="font-bold text-slate-900">{totalNodes} 考点</span>
          {viewMode === 'mastery' && (
            <>
              <span className="text-slate-300">·</span>
              <span className="text-rose-500 font-bold">{masterySummary.criticalCount} 薄弱</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSyllabusModalOpen(true)}
            className="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-2xs font-bold active:scale-95 inline-flex items-center gap-1"
            aria-label="查阅2027官方考纲"
            title="查阅 2027 考研官方考纲"
          >
            <BookOpen className="h-3 w-3" />
            2027考纲
          </button>
          <button
            onClick={() => setShowGuideModal(true)}
            className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700 active:scale-95"
            aria-label="色谱图与图谱说明"
            title="查看色谱图与图谱使用说明"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
          {hasFilter && (
            <button onClick={clearFilters} className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-2xs font-semibold">
              重置
            </button>
          )}
          <button onClick={reload} className="p-1.5 rounded-lg bg-slate-100 text-slate-600 active:scale-95" aria-label="刷新图谱">
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 🖥️ 桌面端顶部双轨胶囊与视图模式切换器 */}
      <div className="hidden md:flex items-center justify-between gap-3 pt-0 shrink-0">
        <div className="flex items-center gap-2">
          {/* 模式切换双联胶囊 */}
          <div className="flex items-center p-1 bg-white border border-slate-200/80 rounded-full shadow-xs">
            <button
              onClick={() => setViewMode('mastery')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'mastery'
                  ? 'bg-gradient-to-r from-rose-500 via-amber-500 to-orange-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>考点掌握度热力图 (Mastery Graph)</span>
              <span className="text-2xs bg-white/20 px-1.5 py-0.2 rounded-full">提分导航仪</span>
            </button>

            <button
              onClick={() => setViewMode('topology')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'topology'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>知识双链拓扑图</span>
            </button>
          </div>

          {/* 色谱图与图谱专用使用说明胶囊 */}
          <button
            type="button"
            onClick={() => setShowGuideModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-all shadow-2xs active:scale-95 cursor-pointer"
            title="查看色谱图与知识图谱的功能作用与使用说明"
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
            <span>色谱与图谱说明</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'mastery' ? (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>单击红色薄弱考点，立即进入【提分急救舱】</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-xs text-slate-600 font-medium">
              <span>双击节点：右侧属性检查器</span>
            </div>
          )}
        </div>
      </div>

      {/* 🖥️ 桌面端 Header */}
      <div className="hidden md:flex flex-col justify-between gap-2.5 shrink-0 lg:flex-row lg:items-center bg-white rounded-2xl border border-black/[0.08] px-3.5 py-2.5 shadow-xs">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-base lg:text-lg font-bold tracking-tight text-slate-900 flex items-center gap-2 shrink-0">
              {viewMode === 'mastery' ? (
                <>
                  <span className="text-rose-500">🔥</span>
                  <span>考研考点掌握度热力图</span>
                </>
              ) : (
                <span>考研全库拓扑知识图谱</span>
              )}
            </h1>
            {viewMode === 'mastery' ? (
              <span className="rounded-full bg-rose-100 border border-rose-200 px-2 py-0.5 text-2xs font-bold text-rose-800 flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                提分急救导航模式已激活
              </span>
            ) : isRealData && (
              <span className="rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-2xs font-mono font-medium text-slate-700 shrink-0">实时网络</span>
            )}
          </div>
          {!embedded && (
            <p
              className="mt-0.5 text-xs text-slate-500 truncate"
              title={
                viewMode === 'mastery'
                  ? '实时映射做题中心作答战况：绿色稳固攻克(>80%)、黄色中度掌握(50%~80%)、红色高危薄弱(<50%呼吸闪烁)。点击薄弱考点直通常规仿真课件与真题急救。'
                  : '从笔记双向链接构建拓扑知识网络。支持平移缩放、智能标签分级、单击跳至编辑、双击检查器透视。'
              }
            >
              {viewMode === 'mastery'
                ? '实时映射做题中心作答战况：绿色稳固攻克(>80%)、黄色中度掌握(50%~80%)、红色高危薄弱(<50%呼吸闪烁)。点击薄弱考点直通常规仿真课件与真题急救。'
                : '从笔记双向链接构建拓扑知识网络。支持平移缩放、智能标签分级、单击跳至编辑、双击检查器透视。'}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          <button
            onClick={resetView}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer shadow-xs transition-colors"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            适配全景
          </button>
          <button
            onClick={() => setShowAllLabels(prev => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shadow-xs cursor-pointer ${
              showAllLabels
                ? 'bg-slate-900 text-white font-semibold'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {showAllLabels ? '全部标签' : '智能标签'}
          </button>
          <button
            onClick={clearFilters}
            disabled={!hasFilter}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium transition-colors shadow-xs cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            清除筛选
          </button>
          <button
            onClick={reload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            重新构建
          </button>
        </div>
      </div>

      {/* 🖥️ 桌面端 Metrics Row (自适应拓扑与掌握度；点击可直接筛选对应考点等级) */}
      <div className="hidden md:grid grid-cols-4 gap-2.5 shrink-0">
        {viewMode === 'mastery' ? (
          <>
            <GraphMetric
              label="收录核心考点 (点击查看全部)"
              value={masterySummary.total}
              color="text-slate-900"
              active={masteryFilter === 'all'}
              activeRingClass="border-slate-900 ring-1 ring-slate-900/15 bg-slate-50/70"
              onClick={() => setMasteryFilter('all')}
            />
            <GraphMetric
              label="稳固攻克 (≥80% · 点击筛选)"
              value={masterySummary.masteredCount}
              color="text-emerald-600"
              active={masteryFilter === 'mastered'}
              activeRingClass="border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50/50"
              onClick={() => toggleMasteryFilter('mastered')}
            />
            <GraphMetric
              label="进阶巩固 (50~80% · 点击筛选)"
              value={masterySummary.moderateCount}
              color="text-amber-500"
              active={masteryFilter === 'moderate'}
              activeRingClass="border-amber-500 ring-2 ring-amber-500/20 bg-amber-50/50"
              onClick={() => toggleMasteryFilter('moderate')}
            />
            <GraphMetric
              label="薄弱高危 (<50% · 点击筛选)"
              value={masterySummary.criticalCount}
              color="text-rose-500"
              active={masteryFilter === 'critical'}
              activeRingClass="border-rose-500 ring-2 ring-rose-500/25 bg-rose-50/60"
              onClick={() => toggleMasteryFilter('critical')}
            />
          </>
        ) : (
          <>
            <GraphMetric label="节点总数" value={totalNodes} color="text-slate-900" />
            <GraphMetric label="双向连接" value={rawLinks.length} color="text-emerald-600" />
            <GraphMetric label="孤立笔记" value={orphanNotes} color="text-rose-500" />
            <GraphMetric label="健康度" value={overallScore || '—'} color={scoreColor} suffix={overallScore ? '/100' : undefined} />
          </>
        )}
      </div>

      {/* Main Workspace Row */}
      <div className="flex flex-1 min-h-0 gap-3">
        {/* Graph Canvas Area */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {loading && (
            <div className="flex items-center gap-2 text-xs text-warm-500 px-2 mb-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              加载图谱数据...
            </div>
          )}

          {viewMode === 'mastery' && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-rose-50/95 via-amber-50/85 to-indigo-50/80 dark:from-rose-950/60 dark:via-slate-900/95 dark:to-indigo-950/50 border border-rose-200/90 dark:border-rose-500/30 text-xs mb-1.5 shrink-0 shadow-2xs">
              {/* 左侧：动态薄弱考点雷达 + 定位 + 轮换 */}
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                {currentRescueItem ? (
                  <>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-extrabold shrink-0 ${
                        currentRescueItem.mastery.rate < 50
                          ? 'bg-rose-100 text-rose-800 border border-rose-200 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/30'
                          : currentRescueItem.mastery.rate < 80
                          ? 'bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          currentRescueItem.mastery.rate < 50
                            ? 'bg-rose-600 animate-pulse'
                            : currentRescueItem.mastery.rate < 80
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                      />
                      <span>
                        {currentRescueItem.mastery.rate < 50
                          ? '高危急救'
                          : currentRescueItem.mastery.rate < 80
                          ? '巩固突破'
                          : '精选精练'}
                      </span>
                      <span className="font-mono opacity-80">
                        {(rescueIndex % rescueQueue.length) + 1}/{rescueQueue.length}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveMasteryPoint(currentRescueItem.mastery)
                        setIsRescueModalOpen(true)
                      }}
                      title={`点击打开【${currentRescueItem.node.label}】提分急救诊断舱`}
                      className="min-w-0 flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-white/85 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold transition-colors cursor-pointer truncate"
                    >
                      <span className="truncate">{currentRescueItem.node.label}</span>
                      <span
                        className={`font-mono text-2xs shrink-0 ${
                          currentRescueItem.mastery.rate < 50
                            ? 'text-rose-600 dark:text-rose-400'
                            : currentRescueItem.mastery.rate < 80
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {currentRescueItem.mastery.rate}%
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => focusNodeOnGraph(currentRescueItem.node.id)}
                      title="在图谱中定位并高亮该考点"
                      className="p-1.5 rounded-lg bg-white/85 dark:bg-slate-800/90 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shrink-0 cursor-pointer"
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                    </button>

                    {rescueQueue.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRescueIndex(prev => (prev + 1) % rescueQueue.length)}
                        title="切换下一个薄弱考点"
                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-white/85 dark:bg-slate-800/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-2xs font-semibold transition-colors shrink-0 cursor-pointer"
                      >
                        <span className="hidden md:inline">换一个</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </>
                ) : (
                  <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    提分急救舱就绪 · 点击任意节点开始诊断
                  </span>
                )}
              </div>

              {/* 右侧：动态匹配的仿真课件 + 全学科课件库 + 靶向急救刷题 */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                {currentRescueCourseware && (
                  <button
                    type="button"
                    onClick={() => handleOpenCourseware(currentRescueCourseware.id)}
                    title={currentRescueCourseware.title}
                    className={`text-2xs font-bold px-2.5 py-1 rounded-lg border shadow-xs transition-colors flex items-center gap-1 cursor-pointer ${
                      currentRescueItem?.hasDirectCw
                        ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 border-indigo-300 dark:border-indigo-500/40'
                        : 'text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border-indigo-200 dark:border-slate-700'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current shrink-0" />
                    <span className="truncate max-w-[130px] sm:max-w-none">
                      {getCoursewareShortTitle(currentRescueCourseware)}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsCoursewarePickerOpen(true)}
                  title={`浏览全部 ${INTERACTIVE_COURSEWARES.length} 套 408 / 数学 / 政治交互仿真课件`}
                  className="text-2xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-700 dark:hover:text-indigo-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Layers className="w-3 h-3 shrink-0" />
                  <span>课件库 ({scopedCoursewares.length})</span>
                </button>

                {currentRescueItem ? (
                  <button
                    type="button"
                    onClick={() => handlePracticePoint(currentRescueItem.mastery)}
                    title={`针对【${currentRescueItem.node.label}】靶向刷 3 道题`}
                    className="text-2xs font-bold text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 px-2.5 py-1 rounded-lg shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Flame className="w-3 h-3 shrink-0" />
                    <span>靶向刷题 →</span>
                  </button>
                ) : (
                  <Link
                    to="/quiz"
                    className="text-2xs font-bold text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 px-2.5 py-1 rounded-lg shadow-xs transition-colors"
                  >
                    前往做题中心 →
                  </Link>
                )}
              </div>
            </div>
          )}

          {isUsingCuratedSyllabus && viewMode === 'topology' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-50/90 to-amber-50/80 border border-indigo-200/90 text-xs mb-1.5 shrink-0">
              <div className="flex items-center gap-2 text-slate-800">
                <span className="font-extrabold text-indigo-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  2027 考研双核官方考纲拓扑
                </span>
                <span className="text-slate-300 hidden sm:inline">|</span>
                <span className="text-slate-600 hidden sm:inline">
                  涵盖 408 计算机与考研数学高频考点。在笔记中使用 <code className="bg-white px-1.5 py-0.5 rounded border border-indigo-200 text-indigo-600 font-mono text-2xs">[[双链]]</code> 即可点亮个人知识网络。
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSyllabusModalOpen(true)}
                  className="text-2xs font-bold text-indigo-700 hover:text-indigo-900 bg-white px-2.5 py-1 rounded-lg border border-indigo-200 shadow-xs transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3 h-3" />
                  2027 考纲原文
                </button>
                <Link
                  to="/study"
                  className="text-2xs font-bold text-indigo-700 hover:text-indigo-900 bg-white px-2.5 py-1 rounded-lg border border-indigo-200 shadow-xs transition-colors"
                >
                  浏览考研讲义 →
                </Link>
                <Link
                  to="/editor"
                  className="text-2xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-2.5 py-1 rounded-lg shadow-xs transition-colors"
                >
                  + 新建考研笔记
                </Link>
              </div>
            </div>
          )}

          <div
            ref={containerRef}
            data-touch-lock="true"
            className="relative flex-1 min-h-[280px] md:min-h-0 overflow-hidden overscroll-none touch-none sm:rounded-xl sm:border sm:border-slate-200/80 bg-slate-50/50 shadow-xs select-none"
          >
            <svg ref={svgRef} width={dimensions.width} height={dimensions.height} className="block h-full w-full touch-none select-none" style={{ touchAction: 'none' }} />

            {/* Floating on-canvas controls (top-left) */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 rounded-lg border border-slate-200/80 bg-white/95 p-1 shadow-xs backdrop-blur-md">
              <button
                onClick={() => {
                  if (!svgRef.current || !zoomRef.current) return
                  d3.select(svgRef.current).transition().duration(250).call(zoomRef.current.scaleBy, 1.3)
                }}
                title="放大"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-600 hover:bg-cream-100 hover:text-warm-900 transition-colors"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  if (!svgRef.current || !zoomRef.current) return
                  d3.select(svgRef.current).transition().duration(250).call(zoomRef.current.scaleBy, 0.77)
                }}
                title="缩小"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-600 hover:bg-cream-100 hover:text-warm-900 transition-colors"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                onClick={resetView}
                title="适配全景"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-600 hover:bg-cream-100 hover:text-warm-900 transition-colors"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <button
                onClick={reheatSimulation}
                title="物理散开重排（拨动图谱星系）"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-600 hover:bg-cream-100 hover:text-indigo-600 transition-colors"
              >
                <Sparkles className="h-4 w-4" />
              </button>
              <div className="my-0.5 h-px bg-cream-200" />
              <button
                onClick={() => setShowAllLabels(prev => !prev)}
                title={showAllLabels ? '当前：全部标签（点击切回智能模式）' : '当前：智能标签（点击显示全部标签）'}
                className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                  showAllLabels ? 'bg-accent-orange/15 text-accent-orange font-bold' : 'text-warm-600 hover:bg-cream-100'
                }`}
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>

            {/* Search + Subject filter (top-right) */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              {externalSubjectFilter === undefined && (
                <select
                  value={internalSubjectFilter}
                  onChange={e => handleInternalSubjectChange(e.target.value)}
                  aria-label="筛选图谱学科"
                  className="py-1.5 px-2.5 bg-surface/90 backdrop-blur-md border border-cream-200 rounded-xl text-xs text-warm-700 outline-none focus:border-accent-orange transition-colors shadow-sm cursor-pointer"
                >
                  <option value="all">全部学科</option>
                  {isDomainEnabled(examProfile, 'cs_408') && (
                    <>
                      <option value="cs_408">408 计算机</option>
                      <option value="数据结构">数据结构</option>
                      <option value="计算机组成原理">计组与流水线</option>
                      <option value="操作系统">操作系统</option>
                      <option value="计算机网络">计算机网络</option>
                    </>
                  )}
                  {isDomainEnabled(examProfile, 'math') && (
                    <>
                      <option value="math">考研数学</option>
                      <option value="高等数学">高等数学</option>
                      <option value="线性代数">线性代数</option>
                      {isMathSubSubjectEnabled(examProfile, '概率论') && (
                        <option value="概率论">概率统计</option>
                      )}
                    </>
                  )}
                </select>
              )}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-warm-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="搜索考点或标签..."
                  className="w-44 sm:w-48 pl-8 pr-7 py-1.5 bg-surface/90 backdrop-blur-md border border-cream-200 rounded-xl text-xs text-warm-700 placeholder-warm-400 outline-none focus:border-accent-orange transition-colors shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-warm-400 hover:text-warm-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter Match Badge (top-center) */}
            {hasFilter && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md border border-cream-200 text-2xs text-warm-600 shadow-sm">
                匹配 <span className="font-semibold text-accent-orange">{activeNodeIds.size}</span> / {totalNodes} 考点
              </div>
            )}

            {/* Hover tooltip (floating bottom-right, glassmorphic + mini mastery ring) */}
            {hoveredNode && (
              <div className="absolute bottom-16 right-3 z-10 bg-white/95 dark:bg-zinc-900/95 border border-slate-200/90 dark:border-white/15 rounded-2xl px-4 py-3 backdrop-blur-md shadow-xl max-w-xs animate-fade-in">
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 dark:text-zinc-50 leading-snug">{hoveredNode.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1.5 tabular-nums">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: allGroupColors[hoveredNode.group] || '#6366f1' }} />
                      <span>{allGroupLabels[hoveredNode.group] || hoveredNode.group}</span>
                      <span>·</span>
                      <span>关联 {hoveredNode.linkCount}</span>
                    </div>
                  </div>
                  {viewMode === 'mastery' && (() => {
                    const mp = getNodeMastery(hoveredNode.id, hoveredNode.label, hoveredNode.group, hoveredNode.tags)
                    const isUnp = mp.totalAttempts === 0
                    const ringC = 2 * Math.PI * 15
                    const col = isUnp ? '#94a3b8' : mp.rate >= 80 ? '#10b981' : mp.rate >= 50 ? '#f59e0b' : '#ef4444'
                    const off = isUnp ? ringC : ringC * (1 - Math.max(0.05, mp.rate / 100))
                    return (
                      <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 38 38" className="w-full h-full -rotate-90" aria-hidden="true">
                          <circle cx="19" cy="19" r="15" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-200 dark:text-white/10" />
                          <circle cx="19" cy="19" r="15" fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeDasharray={ringC} strokeDashoffset={off} />
                        </svg>
                        <span className="absolute text-[10px] font-bold tabular-nums text-slate-900 dark:text-zinc-100">
                          {isUnp ? '新' : `${mp.rate}%`}
                        </span>
                      </div>
                    )
                  })()}
                </div>
                {viewMode === 'mastery' ? (
                  (() => {
                    const mp = getNodeMastery(hoveredNode.id, hoveredNode.label, hoveredNode.group, hoveredNode.tags)
                    const isUnpracticed = mp.totalAttempts === 0
                    const isCritical = !isUnpracticed && mp.rate < 50
                    return (
                      <div className="space-y-1.5">
                        <div className="text-[11px] text-slate-600 dark:text-zinc-300 tabular-nums">
                          {isUnpracticed
                            ? '待点亮考点 · 练习后自动更新圆弧进度'
                            : `已练 ${mp.totalAttempts} 次 · ${isCritical ? '薄弱高危' : mp.rate < 80 ? '进阶巩固' : '稳固攻克'}`}
                        </div>
                        <div className={`text-[11px] font-semibold pt-1.5 border-t border-slate-100 dark:border-white/10 flex items-center gap-1 ${isUnpracticed ? 'text-indigo-600 dark:text-indigo-300' : 'text-rose-600 dark:text-rose-300'}`}>
                          <Flame className="w-3 h-3" />
                          <span>{isUnpracticed ? '单击开启诊断 · 双击编辑笔记' : '单击呼出【提分急救舱】'}</span>
                        </div>
                      </div>
                    )
                  })()
                ) : (
                  <>
                    {hoveredNode.path && (
                      <div className="text-[11px] text-slate-400 dark:text-zinc-500 mt-1 font-mono truncate">{hoveredNode.path}</div>
                    )}
                    <div className="text-[11px] text-indigo-600 dark:text-indigo-300 mt-1.5 pt-1.5 border-t border-slate-100 dark:border-white/10 font-semibold">
                      单击右侧检查 · 双击沉浸编辑
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Bottom Floating Legend / Interactive Filters */}
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto z-10 flex items-center sm:flex-wrap gap-1.5 sm:max-w-[76%] overflow-x-auto no-scrollbar">
              {viewMode === 'mastery' ? (
                // 热力图可点击分级筛选栏
                <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-white/95 border border-slate-200/90 shadow-sm backdrop-blur-md text-xs font-medium text-slate-700 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setMasteryFilter('all')}
                    className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                      masteryFilter === 'all'
                        ? 'bg-slate-900 text-white font-bold shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    全部 ({masterySummary.total})
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMasteryFilter('mastered')}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all cursor-pointer ${
                      masteryFilter === 'mastered'
                        ? 'bg-emerald-600 text-white font-bold shadow-2xs'
                        : 'hover:bg-emerald-50 text-slate-700'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${masteryFilter === 'mastered' ? 'bg-white' : 'bg-emerald-500'}`} />
                    <span>稳固攻克 ({masterySummary.masteredCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMasteryFilter('moderate')}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all cursor-pointer ${
                      masteryFilter === 'moderate'
                        ? 'bg-amber-500 text-white font-bold shadow-2xs'
                        : 'hover:bg-amber-50 text-slate-700'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${masteryFilter === 'moderate' ? 'bg-white' : 'bg-amber-500'}`} />
                    <span>进阶普通 ({masterySummary.moderateCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMasteryFilter('critical')}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all cursor-pointer ${
                      masteryFilter === 'critical'
                        ? 'bg-rose-600 text-white font-bold shadow-2xs'
                        : 'hover:bg-rose-50 text-rose-600 font-bold'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${masteryFilter === 'critical' ? 'bg-white' : 'bg-rose-500 motion-safe:animate-pulse'}`} />
                    <span>危机高危 ({masterySummary.criticalCount})</span>
                  </button>
                </div>
              ) : (
                // 拓扑学科分组可点击筛选栏
                <div className="flex items-center sm:flex-wrap gap-1.5 px-2 py-1.5 rounded-xl bg-white/95 border border-slate-200/90 shadow-sm backdrop-blur-md">
                  {selectedGroups.size > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedGroups(new Set())}
                      className="px-2 py-0.5 rounded-lg bg-slate-900 text-white text-2xs font-bold shadow-2xs cursor-pointer"
                    >
                      全部
                    </button>
                  )}
                  {groups.map(key => {
                    const isExplicitSelected = selectedGroups.has(key)
                    const isActive = selectedGroups.size === 0 || isExplicitSelected
                    return (
                      <button
                        type="button"
                        key={key}
                        onClick={() => toggleGroup(key)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-2xs transition-all cursor-pointer ${
                          isExplicitSelected
                            ? 'bg-slate-900 text-white font-bold shadow-sm ring-1 ring-slate-900/20'
                            : isActive
                              ? 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 font-medium'
                              : 'bg-slate-100/60 text-slate-400 hover:text-slate-600 opacity-45'
                        }`}
                      >
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ background: allGroupColors[key] || '#8B7355' }} />
                        <span>{allGroupLabels[key] || key}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Node Inspector (拓扑模式下的右侧抽屉) */}
        {viewMode === 'topology' && (previewNode || previewLoading) && (
          <div className="fixed inset-x-3 bottom-16 top-24 z-40 md:static md:w-80 md:inset-auto md:z-auto shrink-0 h-auto md:h-full flex flex-col rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xl md:shadow-xs overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-2xs font-bold tracking-wider uppercase text-slate-400 font-mono">NODE INSPECTOR</span>
              </div>
              <button
                onClick={() => setPreviewNode(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {previewLoading && (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-slate-900 animate-spin" />
              </div>
            )}
            {previewNode && !previewLoading && (
              <div className="flex-1 flex flex-col min-h-0 space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 truncate">
                    {previewNode.title}
                  </h3>
                  <div className="text-2xs text-slate-400 font-mono mt-0.5 truncate">{previewNode.path}</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-200/80">
                    <div className="text-2xs text-slate-400 font-medium">双链拓扑度</div>
                    <div className="font-bold font-mono text-slate-900 mt-0.5">{previewNode.links.length} Degree</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-200/80">
                    <div className="text-2xs text-slate-400 font-medium">总词字数</div>
                    <div className="font-bold font-mono text-slate-900 mt-0.5">{previewNode.wordCount} 字</div>
                  </div>
                </div>

                {previewNode.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {previewNode.tags.map(tag => (
                      <span key={tag} className="text-2xs px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-medium">#{tag}</span>
                    ))}
                  </div>
                )}

                <div className="flex-1 overflow-y-auto text-xs text-slate-600 leading-relaxed whitespace-pre-wrap pr-1 border-t border-slate-100 pt-2 font-mono">
                  {previewNode.content.substring(0, 1500)}
                  {previewNode.content.length > 1500 && (
                    <div className="mt-2 text-slate-400 italic text-2xs">... (内容较长，点击下方按钮在完整编辑器中阅读)</div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      navigate(`/editor?path=${encodeURIComponent(previewNode.path)}`)
                      setPreviewNode(null)
                    }}
                    className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>在编辑器中打开沉浸研读</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🏥 考点诊断与提分急救舱 Modal */}
      <MasteryRescueModal
        isOpen={isRescueModalOpen}
        onClose={() => setIsRescueModalOpen(false)}
        point={activeMasteryPoint}
        onOpenCourseware={handleOpenCourseware}
        onOpenCoursewareLibrary={() => {
          setIsRescueModalOpen(false)
          setIsCoursewarePickerOpen(true)
        }}
        onPractice={handlePracticePoint}
      />

      {/* 🔬 交互仿真课件查看器 Modal */}
      <CoursewareViewerModal
        isOpen={isCoursewareOpen}
        onClose={() => setIsCoursewareOpen(false)}
        item={activeCourseware}
        onPractice={(cw) => {
          setIsCoursewareOpen(false)
          navigate(`/quiz?subject=${encodeURIComponent(cw.subject)}&keyword=${encodeURIComponent(cw.tags.find(t => !['408', '考研数学', '考研政治'].includes(t)) || cw.subject)}&quick3=true`)
        }}
      />

      {/* 📚 全学科交互仿真课件快速选择器 Modal */}
      {isCoursewarePickerOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-black/50 backdrop-blur-sm animate-fade-in font-sans"
          onClick={() => setIsCoursewarePickerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[86vh] text-slate-900 dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-5 py-3.5 bg-slate-50/90 dark:bg-slate-800/70 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-2xs">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">全学科交互仿真课件实验室 ({INTERACTIVE_COURSEWARES.length} 套)</h3>
                  <p className="text-2xs text-slate-500 dark:text-slate-400">
                    覆盖 408 数据结构/计组/操作系统/计网、考研数学、考研政治高频核心考点
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCoursewarePickerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                aria-label="关闭仿真课件选择器"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                {([
                  { key: 'all' as const, label: `全部 (${INTERACTIVE_COURSEWARES.filter(cw => isDomainEnabled(examProfile, (cw.domain || 'general') as any)).length})` },
                  ...(isDomainEnabled(examProfile, 'cs_408') ? [{ key: 'cs_408' as const, label: '408 计算机' }] : []),
                  ...(isDomainEnabled(examProfile, 'math') ? [{ key: 'math' as const, label: '考研数学' }] : []),
                  ...(isDomainEnabled(examProfile, 'politics') ? [{ key: 'politics' as const, label: '考研政治' }] : []),
                ]).map(tabItem => (
                  <button
                    key={tabItem.key}
                    type="button"
                    onClick={() => setPickerDomain(tabItem.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      pickerDomain === tabItem.key
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={e => setPickerSearch(e.target.value)}
                  placeholder="搜索课件名称、算法或考点标签..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTERACTIVE_COURSEWARES.filter(cw => {
                const cwDomain = (cw.domain || 'general') as 'cs_408' | 'math' | 'english' | 'politics' | 'general'
                if (!isDomainEnabled(examProfile, cwDomain)) return false
                if (cwDomain === 'math' && !isMathSubSubjectEnabled(examProfile, cw.subject)) return false
                if (pickerDomain !== 'all' && cw.domain !== pickerDomain) return false
                const q = pickerSearch.trim().toLowerCase()
                if (!q) return true
                return (
                  cw.title.toLowerCase().includes(q) ||
                  cw.subject.toLowerCase().includes(q) ||
                  cw.summary.toLowerCase().includes(q) ||
                  cw.tags.some(t => t.toLowerCase().includes(q))
                )
              }).map(cw => (
                <button
                  key={cw.id}
                  type="button"
                  onClick={() => {
                    setIsCoursewarePickerOpen(false)
                    setActiveCourseware(cw)
                    setIsCoursewareOpen(true)
                  }}
                  className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all flex flex-col justify-between gap-2 cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-2xs font-bold px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                        {cw.subject}
                      </span>
                      <span className="text-2xs text-slate-400 font-medium">{cw.difficulty}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 line-clamp-2">
                      {cw.title}
                    </div>
                    <p className="text-2xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {cw.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-700/60 text-2xs font-bold text-indigo-600 dark:text-indigo-400">
                    <span>点击启动单步仿真</span>
                    <Play className="w-3 h-3 fill-current" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 📖 色谱图与知识图谱专项使用说明 Modal */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-black/40 backdrop-blur-sm animate-fade-in font-sans"
          onClick={() => setShowGuideModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-neutral-900"
          >
            {/* 头部 */}
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3.5 bg-neutral-50/80 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-neutral-900 text-white shadow-2xs">
                  <Flame className="w-4 h-4 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900">
                    考点色谱图与知识图谱 · 核心作用与使用说明
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    一分钟掌握红黄绿三级提分色谱、双链星系与提分急救舱的交互秘籍
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 内容区 */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs text-neutral-700 leading-relaxed">
              {/* 板块 1: 考点掌握度热力色谱图 */}
              <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-rose-900 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-rose-600" />
                    <span>一、考点掌握度热力色谱图 (Mastery Spectrum)</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                    提分导航
                  </span>
                </div>
                <p className="text-neutral-600">
                  <b>核心作用</b>：打破静态死记大纲，根据您的全真做题战绩与闪卡自评，将 408 与考研数学考点动态渲染为红、黄、绿三级色谱，一目了然识别知识漏洞。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-white border border-emerald-200 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span>稳固攻克 (≥80%)</span>
                    </div>
                    <span className="text-[10.5px] text-neutral-500 mt-1">真题高正确率，已建立深层记忆，维持日常低频复盘即可。</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-amber-200 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-amber-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span>巩固掌握 (50%~80%)</span>
                    </div>
                    <span className="text-[10.5px] text-neutral-500 mt-1">概念基本理解，但真题演算易卡壳或粗心计算错误。</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-rose-200 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-rose-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 motion-safe:animate-pulse" />
                      <span>高危薄弱 (&lt;50%)</span>
                    </div>
                    <span className="text-[10.5px] text-neutral-500 mt-1">带<b>呼吸脉冲光晕</b>！错题集中区，提分最快的重点攻坚目标。</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-white border border-rose-100 text-[11px] text-neutral-600 space-y-1">
                  <div className="font-bold text-rose-800 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                    <span>提分急救舱实战操作技巧：</span>
                  </div>
                  <div>• <b>单击考点节点</b>：立刻呼出【考点诊断与提分急救舱】；</div>
                  <div>• <b>查看错题档案</b>：回溯曾在该考点因何种原因做错（概念混淆/计算疏漏）；</div>
                  <div>• <b>开启 5 题靶向速测</b>：急救舱直接为你抽取同考点变式题，做完立即出分并回写色谱；</div>
                  <div>• <b>算法仿真课件联动</b>：针对红黑树、LRU页面置换、TCP握手等抽象原理，直接一键打开交互动画单步演练。</div>
                </div>
              </div>

              {/* 板块 2: 全库双链知识拓扑图谱 */}
              <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-purple-900 flex items-center gap-1.5">
                    <Network className="w-4 h-4 text-purple-600" />
                    <span>二、全库双链知识拓扑图谱 (Knowledge Graph)</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                    D3拓扑星系
                  </span>
                </div>
                <p className="text-neutral-600">
                  <b>核心作用</b>：基于 D3 物理力导向引擎，将本地 Obsidian 笔记中通过 <code className="px-1 py-0.2 rounded bg-white font-mono text-purple-800 border border-purple-200">[[双链]]</code> 建立的网状关联全面可视化。
                </p>
                <div className="space-y-1.5 text-[11px] text-neutral-600 pl-1">
                  <div>• <b>节点半径大小</b>：节点越大，说明该笔记在知识库中的出入度引用频次越高，是跨章节的核心枢纽；</div>
                  <div>• <b>孤立节点排查 (Orphan Notes)</b>：带橙色警示边框的节点，代表尚未建立任何关联，二轮复习时应利用双链将其织入知识体系；</div>
                  <div>• <b>双击节点唤出抽屉</b>：双击任意考点，右侧滑出属性检查器，无需跳出即可浏览 Markdown 讲义正文与目录大纲；</div>
                  <div>• <b>画布漫游</b>：滚轮平滑缩放、拖拽平移，点击顶部「适配全景」一键智能居中。</div>
                </div>
              </div>
            </div>

            {/* 底部按钮栏 */}
            <div className="border-t border-neutral-100 px-5 py-3 bg-neutral-50/80 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowGuideModal(false)
                  window.dispatchEvent(
                    new CustomEvent('open-user-guide', {
                      detail: { tab: 'doc', category: 'spectrum_graph', featureId: 'mastery-spectrum' }
                    })
                  )
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>在系统手册中查阅全站完整功能说明字典 →</span>
              </button>

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="px-4 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}

      <OfficialSyllabusModal
        open={syllabusModalOpen}
        onClose={() => setSyllabusModalOpen(false)}
      />
    </div>
  )
}

function GraphMetric({
  label,
  value,
  color,
  suffix,
  onClick,
  active,
  activeRingClass,
}: {
  label: string
  value: number | string
  color: string
  suffix?: string
  onClick?: () => void
  active?: boolean
  activeRingClass?: string
}) {
  const interactiveCls = onClick
    ? 'cursor-pointer hover:border-slate-300 hover:shadow-sm active:scale-[0.99] transition-all text-left'
    : ''
  const ringCls = active && activeRingClass ? activeRingClass : 'border-black/[0.08] bg-white'
  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } } : undefined}
      className={`rounded-xl border px-3 py-2 shadow-xs flex items-center justify-between gap-2 ${ringCls} ${interactiveCls}`}
    >
      <div className="text-2xs font-medium text-slate-600 truncate" title={label}>{label}</div>
      <div className={`font-mono text-lg sm:text-xl font-bold tracking-tight shrink-0 ${color}`}>
        {value}
        {suffix && <span className="text-xs font-normal text-slate-400">{suffix}</span>}
      </div>
    </div>
  )
}

import { createPortal } from 'react-dom'
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import {
  X,
  BookOpen,
  Target,
  CheckCircle2,
  List,
  Sparkles,
  Edit3,
  Eye,
  EyeOff,
  Type,
  ChevronDown
} from 'lucide-react'
import MarkdownRenderer from './MarkdownRenderer'
import HandoutFloatingAiPanel from './HandoutFloatingAiPanel'
import { applySmartClozeToContainer, clearSmartClozeFromContainer } from '../utils/handoutCloze'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import type { HandoutItem } from '../data/handoutsData'

interface HandoutReaderModalProps {
  isOpen: boolean
  onClose: () => void
  handout: HandoutItem | null
  onPractice: (handout: HandoutItem) => void
  onAskAI?: (handout: HandoutItem) => void
}

interface TocItem {
  index: number
  level: number
  text: string
  id: string
}

type PaperThemeMode = 'auto' | 'light' | 'sepia' | 'dark'
type EffectivePaperSkin = 'light' | 'sepia' | 'dark'
type ReaderFontSize = 'xs' | 'compact' | 'comfortable' | 'large'

const FONT_SIZE_STORAGE_KEY = 'handout-reader-font-size'
const VALID_FONT_SIZES: ReaderFontSize[] = ['xs', 'compact', 'comfortable', 'large']

interface ParsedFrontmatter {
  cleanContent: string
  metaTags: string[]
  updated?: string
}

/**
 * 剥离顶部 YAML Frontmatter 并提取轻量元数据徽章，防止将 --- title/tags --- 渲染为杂乱分割线正文
 */
function stripAndParseFrontmatter(raw: string): ParsedFrontmatter {
  if (!raw) return { cleanContent: '', metaTags: [] }
  const normalized = raw.replace(/^\uFEFF/, '')
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) {
    return { cleanContent: normalized, metaTags: [] }
  }

  const yamlBlock = match[1]
  const cleanContent = normalized.slice(match[0].length).trimStart()
  const metaTags: string[] = []
  let updated: string | undefined

  const lines = yamlBlock.split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    const tagArrMatch = trimmed.match(/^tags\s*:\s*\[([^\]]*)\]/i)
    if (tagArrMatch) {
      tagArrMatch[1]
        .split(',')
        .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
        .forEach(t => metaTags.push(t))
      continue
    }
    const updatedMatch = trimmed.match(/^(?:updated|date|lastModified)\s*:\s*(.+)$/i)
    if (updatedMatch) {
      updated = updatedMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
  }

  return { cleanContent, metaTags, updated }
}

function detectGlobalSkin(): EffectivePaperSkin {
  if (typeof document === 'undefined') return 'light'
  const cls = document.documentElement.classList
  if (cls.contains('dark') || cls.contains('theme-dark')) return 'dark'
  if (cls.contains('theme-eyecare')) return 'sepia'
  return 'light'
}

export default function HandoutReaderModal({
  isOpen,
  onClose,
  handout,
  onPractice,
  onAskAI,
}: HandoutReaderModalProps) {
  useBodyScrollLock(isOpen)
  const [showToc, setShowToc] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024)
  const [isMastered, setIsMastered] = useState(false)
  const [activeHeadingId, setActiveHeadingId] = useState<string>('')

  // 阅读器纸张底色切换（默认 'auto' 跟随全局四大主题）与字号调节
  const [paperTheme, setPaperTheme] = useState<PaperThemeMode>('auto')
  const [globalSkin, setGlobalSkin] = useState<EffectivePaperSkin>(() => detectGlobalSkin())
  const [fontSize, setFontSize] = useState<ReaderFontSize>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(FONT_SIZE_STORAGE_KEY) as ReaderFontSize | null
        if (saved && VALID_FONT_SIZES.includes(saved)) {
          return saved
        }
      } catch {
        // 忽略存储读取异常
      }
      return window.innerWidth < 640 ? 'compact' : 'comfortable'
    }
    return 'comfortable'
  })
  const [showPrefs, setShowPrefs] = useState(false)
  const [summaryExpanded, setSummaryExpanded] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(FONT_SIZE_STORAGE_KEY, fontSize)
    } catch {
      // 忽略存储写入异常
    }
  }, [fontSize])

  // 语义化挖空背诵模式与悬浮 AI 伴学状态
  const [clozeMode, setClozeMode] = useState<boolean>(false)
  const [clozeStrategy, setClozeStrategy] = useState<'core' | 'with_formulas'>('with_formulas')
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(() => new Set())
  const revealedIndicesRef = useRef<Set<number>>(revealedIndices)
  revealedIndicesRef.current = revealedIndices
  const revealedCount = revealedIndices.size
  const [totalClozeCount, setTotalClozeCount] = useState<number>(0)
  const [aiPanelOpen, setAiPanelOpen] = useState<boolean>(false)
  const [aiPanelMode, setAiPanelMode] = useState<'docked' | 'floating'>('docked')
  const [selectedExcerpt, setSelectedExcerpt] = useState<string>('')

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const markdownBodyRef = useRef<HTMLDivElement>(null)
  const activeTocItemRef = useRef<HTMLDivElement>(null)

  // 实时监听全局主题切换（如顶栏切换白昼/护眼/暗黑四大主题时自动同步）
  useEffect(() => {
    if (typeof document === 'undefined') return
    setGlobalSkin(detectGlobalSkin())
    const observer = new MutationObserver(() => {
      setGlobalSkin(detectGlobalSkin())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  const effectiveSkin: EffectivePaperSkin = paperTheme === 'auto' ? globalSkin : paperTheme

  // 剥离 YAML Frontmatter 后的干净正文
  const { cleanContent, metaTags, updated } = useMemo(
    () => stripAndParseFrontmatter(handout?.content || ''),
    [handout?.content]
  )

  // 关闭弹窗时同步收起 AI 悬浮舱、清除划词片段并彻底退出挖空模式，杜绝下次打开沿用历史挖空态
  useEffect(() => {
    if (!isOpen) {
      setClozeMode(false)
      setRevealedIndices(new Set())
      setTotalClozeCount(0)
      setAiPanelOpen(false)
      setSelectedExcerpt('')
      if (markdownBodyRef.current) {
        clearSmartClozeFromContainer(markdownBodyRef.current)
      }
    }
  }, [isOpen])

  // 切换讲义/笔记时彻底退出挖空模式并清空历史翻面记录与划词选中，避免串篇保留挖空状态
  useEffect(() => {
    setClozeMode(false)
    setRevealedIndices(new Set())
    setTotalClozeCount(0)
    setSelectedExcerpt('')
    if (markdownBodyRef.current) {
      clearSmartClozeFromContainer(markdownBodyRef.current)
    }
  }, [handout?.id])

  // 切换挖空开关或挖空粒度时清空已显影索引集合
  useEffect(() => {
    setRevealedIndices(new Set())
  }, [clozeMode, clozeStrategy])

  // 同步 React 显影索引集合到 DOM 类名（彻底避免重渲染或点击其他块时历史翻面状态丢失）
  const syncRevealedDomClasses = useCallback((container: HTMLElement | null, setVal: Set<number>) => {
    if (!container) return
    const items = container.querySelectorAll<HTMLElement>('[data-cloze-idx]')
    items.forEach(el => {
      const idx = Number(el.dataset.clozeIdx)
      const isRevealed = !Number.isNaN(idx) && setVal.has(idx)
      el.classList.toggle('cloze-revealed', isRevealed)
      el.setAttribute('aria-pressed', isRevealed ? 'true' : 'false')
    })
  }, [])

  // 语义化智能挖空标记：避开结构引导标签，仅遮挡核心概念与可选行内公式
  useEffect(() => {
    const container = markdownBodyRef.current
    if (!isOpen || !handout || !clozeMode) {
      if (container) clearSmartClozeFromContainer(container)
      setTotalClozeCount(0)
      return
    }
    let cancelled = false
    const rafId = requestAnimationFrame(() => {
      if (cancelled || !markdownBodyRef.current) return
      const count = applySmartClozeToContainer(markdownBodyRef.current, {
        includeFormulas: clozeStrategy === 'with_formulas',
      })
      setTotalClozeCount(count)
      syncRevealedDomClasses(markdownBodyRef.current, revealedIndicesRef.current)
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [isOpen, handout?.id, cleanContent, clozeMode, clozeStrategy, syncRevealedDomClasses])

  // 当 revealedIndices 更新时即时将显影状态同步回 DOM
  useEffect(() => {
    if (!isOpen || !clozeMode) return
    syncRevealedDomClasses(markdownBodyRef.current, revealedIndices)
  }, [revealedIndices, clozeMode, isOpen, syncRevealedDomClasses])

  // Parse Table of Contents from cleaned markdown headings (安全过滤代码块与数学块)
  const toc = useMemo<TocItem[]>(() => {
    if (!cleanContent) return []
    const lines = cleanContent.split('\n')
    const items: TocItem[] = []
    let inCodeBlock = false
    let inMathBlock = false

    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('```')) {
        inCodeBlock = !inCodeBlock
        continue
      }
      if (inCodeBlock) continue

      if (trimmed.startsWith('$$')) {
        inMathBlock = !inMathBlock
        continue
      }
      if (inMathBlock) continue

      const match = line.match(/^(#{1,3})\s+(.+)$/)
      if (match) {
        const level = match[1].length
        const rawText = match[2].trim()
        const text = rawText.replace(/\*\*/g, '').replace(/`/g, '')
        const id = 'heading-' + encodeURIComponent(text)
        items.push({ index: items.length, level, text, id })
      }
    }
    return items
  }, [cleanContent])

  // 平滑跳转到对应小节（具备 ID 精确、文本包含、序号兜底三级稳健机制）
  const scrollToHeading = useCallback((item: TocItem) => {
    setActiveHeadingId(item.id)

    const container = scrollContainerRef.current
    if (!container) return

    let target: HTMLElement | null = null
    try {
      target = document.getElementById(item.id)
    } catch {
      target = null
    }

    if (!target && markdownBodyRef.current) {
      const headings = Array.from(
        markdownBodyRef.current.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6')
      )

      const cleanStr = (s: string) =>
        s.replace(/[\s\$\\\*\`\[\]\(\)（）\.,，。、:：!！?？\-_]/g, '').toLowerCase()

      const targetClean = cleanStr(item.text)

      target =
        headings.find(h => {
          const hClean = cleanStr(h.textContent || '')
          return hClean.includes(targetClean) || targetClean.includes(hClean)
        }) || null

      if (!target && headings[item.index]) {
        target = headings[item.index]
      }
    }

    if (target) {
      const containerRect = container.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const targetScrollTop = container.scrollTop + (targetRect.top - containerRect.top) - 24

      container.scrollTo({
        top: Math.max(0, targetScrollTop),
        behavior: 'smooth',
      })

      target.classList.remove('heading-target-pulse')
      void target.offsetWidth
      target.classList.add('heading-target-pulse')
      setTimeout(() => {
        target?.classList.remove('heading-target-pulse')
      }, 1800)
    }

    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setShowToc(false)
    }
  }, [])

  // 监听右侧正文滚动，自动联动高亮左侧大纲对应章节
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container || !markdownBodyRef.current || toc.length === 0) return

    const handleScroll = () => {
      const headings = Array.from(
        markdownBodyRef.current?.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6') || []
      )
      if (headings.length === 0) return

      const containerRect = container.getBoundingClientRect()
      let currentActiveId = ''

      for (let i = 0; i < headings.length; i++) {
        const h = headings[i]
        const hRect = h.getBoundingClientRect()
        if (hRect.top - containerRect.top <= 140) {
          const matchedItem = toc[i]
          if (matchedItem) {
            currentActiveId = matchedItem.id
          }
        } else {
          break
        }
      }

      if (currentActiveId) {
        setActiveHeadingId(currentActiveId)
      } else if (container.scrollTop < 60 && toc[0]) {
        setActiveHeadingId(toc[0].id)
      }
    }

    let rafId: number
    const onScrollThrottled = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(handleScroll)
    }

    container.addEventListener('scroll', onScrollThrottled, { passive: true })
    handleScroll()

    return () => {
      container.removeEventListener('scroll', onScrollThrottled)
      cancelAnimationFrame(rafId)
    }
  }, [toc])

  // 事件委托：挖空背诵模式下点击核心考点遮罩独立切换该项显影/遮盖（持久保持翻面，点击其他区域绝不翻回）
  const handleMarkdownBodyClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!clozeMode) return
      const target = e.target as HTMLElement | null
      const clozeEl = target?.closest<HTMLElement>('.handout-cloze-item')
      if (clozeEl && markdownBodyRef.current?.contains(clozeEl)) {
        e.preventDefault()
        e.stopPropagation()
        const rawIdx = clozeEl.dataset.clozeIdx
        const idx = rawIdx !== undefined ? Number(rawIdx) : Number.NaN
        if (!Number.isNaN(idx)) {
          const next = new Set(revealedIndicesRef.current)
          const shouldReveal = !next.has(idx)
          if (shouldReveal) {
            next.add(idx)
          } else {
            next.delete(idx)
          }
          revealedIndicesRef.current = next
          clozeEl.classList.toggle('cloze-revealed', shouldReveal)
          clozeEl.setAttribute('aria-pressed', shouldReveal ? 'true' : 'false')
          setRevealedIndices(next)
        } else {
          const nowRevealed = clozeEl.classList.toggle('cloze-revealed')
          clozeEl.setAttribute('aria-pressed', nowRevealed ? 'true' : 'false')
        }
      }
    },
    [clozeMode]
  )

  // 划词选中讲义片段，供 AI 伴学悬浮舱直接引用追问（忽略挖空遮罩内部纯点击）
  const handleMarkdownMouseUp = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined') return
    const target = e.target as HTMLElement | null
    if (clozeMode && target?.closest('.handout-cloze-item')) return
    const selection = window.getSelection()?.toString().trim() || ''
    if (selection.length >= 4 && selection.length <= 300) {
      setSelectedExcerpt(selection)
    }
  }, [clozeMode])

  const handleRevealAllCloze = () => {
    if (!markdownBodyRef.current) return
    const allItems = markdownBodyRef.current.querySelectorAll<HTMLElement>('[data-cloze-idx]')
    const next = new Set<number>()
    allItems.forEach(el => {
      const idx = Number(el.dataset.clozeIdx)
      if (!Number.isNaN(idx)) next.add(idx)
    })
    setRevealedIndices(next)
  }

  const handleResetAllCloze = () => {
    setRevealedIndices(new Set())
  }

  if (!isOpen || !handout) return null

  const isDark = effectiveSkin === 'dark'
  const isSepia = effectiveSkin === 'sepia'

  // 三大纸张皮肤样式映射
  const shellStyles = isDark
    ? 'dark cinema-dark-lock handout-dark-scope bg-[#0e121d] text-slate-100 border-white/10 ring-white/10'
    : isSepia
      ? 'bg-[#f3f7ef] text-[#223127] border-[#cfe0c8] ring-[#cfe0c8]/60'
      : 'bg-white text-slate-800 border-slate-200/90 ring-slate-200/60'

  const headerFooterStyles = isDark
    ? 'border-white/10 bg-white/[0.02]'
    : isSepia
      ? 'border-[#d6e4d0] bg-[#eaf1e4]/85'
      : 'border-slate-200/80 bg-slate-50/80'

  const sidebarStyles = isDark
    ? 'bg-[#121622] border-white/10'
    : isSepia
      ? 'bg-[#eaf2e5] border-[#d2e1cc]'
      : 'bg-slate-50/95 border-slate-200/85'

  const summaryCardStyles = isDark
    ? 'bg-white/[0.03] border-white/10 text-slate-300'
    : isSepia
      ? 'bg-[#e5efe0]/75 border-[#c7dac0] text-[#2e4033]'
      : 'bg-amber-50/55 border-amber-200/70 text-slate-700'

  const fontSizeStyles =
    fontSize === 'xs'
      ? 'text-[12px] leading-[1.6]'
      : fontSize === 'compact'
        ? 'text-[13px] leading-[1.65]'
        : fontSize === 'large'
          ? 'text-[16px] sm:text-[17px] leading-[1.85]'
          : 'text-[14px] sm:text-[15px] leading-[1.75]'

  const domainColor =
    handout.domain === 'cs_408'
      ? isDark
        ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
        : 'bg-blue-50 text-blue-700 border-blue-200'
      : handout.domain === 'politics'
        ? isDark
          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
          : 'bg-rose-50 text-rose-700 border-rose-200'
        : handout.domain === 'english'
          ? isDark
            ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
          : handout.domain === 'general'
            ? isDark
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              : 'bg-amber-50 text-amber-700 border-amber-200'
            : isDark
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'

  const displayTags = Array.from(new Set([...(handout.tags || []), ...metaTags])).slice(0, 6)

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs modal-backdrop-contain overscroll-none">
      {/* 定位高亮动效 + 核心词挖空背诵作用域毛玻璃样式 */}
      <style>{`
        @keyframes headingPulse {
          0% {
            background-color: rgba(249, 115, 22, 0.28);
            box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.25);
            border-radius: 8px;
          }
          50% {
            background-color: rgba(249, 115, 22, 0.16);
            box-shadow: 0 0 0 6px rgba(249, 115, 22, 0.12);
            border-radius: 8px;
          }
          100% {
            background-color: transparent;
            box-shadow: none;
          }
        }
        .heading-target-pulse {
          animation: headingPulse 1.6s ease-out forwards;
        }
        .handout-cloze-active .handout-cloze-item {
          position: relative;
          display: inline;
          border-radius: 5px;
          padding: 1px 6px;
          margin: 0 1px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }
        .handout-cloze-active .handout-cloze-item:not(.cloze-revealed) {
          color: transparent !important;
          background-color: rgba(99, 102, 241, 0.22) !important;
          border: 1.5px dashed rgba(99, 102, 241, 0.72) !important;
          user-select: none;
          box-shadow: inset 0 0 0 1px rgba(99, 102, 241, 0.08);
        }
        .handout-cloze-active .handout-cloze-item:not(.cloze-revealed) * {
          opacity: 0 !important;
          pointer-events: none !important;
        }
        .handout-cloze-active .handout-cloze-item.cloze-revealed {
          color: inherit !important;
          background-color: rgba(16, 185, 129, 0.16) !important;
          border: 1.5px solid rgba(16, 185, 129, 0.55) !important;
          user-select: text;
        }
        .handout-cloze-active .handout-cloze-item.cloze-revealed * {
          opacity: 1 !important;
          pointer-events: auto !important;
        }
        .handout-cloze-active td.handout-cloze-item {
          display: table-cell;
          border-radius: 0;
        }
        .handout-cloze-active .katex-display.handout-cloze-item {
          display: block;
          position: relative;
          padding: 6px 10px;
          margin: 0.5rem 0;
        }
        .handout-cloze-active .katex-display.handout-cloze-item:not(.cloze-revealed)::after {
          content: '📐 核心公式已遮挡 · 点击显影';
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          color: #4f46e5;
          letter-spacing: 0.02em;
          pointer-events: none;
        }
        .handout-dark-scope .handout-cloze-active .katex-display.handout-cloze-item:not(.cloze-revealed)::after {
          color: #a5b4fc;
        }
        /* 暗夜精读高对比锁色：免疫外部护眼/极简浅色主题的 !important 覆写，杜绝白底配浅字 */
        .handout-dark-scope .prose-math strong:not(.handout-cloze-item) {
          color: #fde68a !important;
          background-color: rgba(245, 158, 11, 0.2) !important;
          border: 1px solid rgba(251, 191, 36, 0.28);
        }
        .handout-dark-scope .handout-cloze-active strong.handout-cloze-item:not(.cloze-revealed),
        .handout-dark-scope .handout-cloze-active .handout-cloze-item:not(.cloze-revealed) {
          color: transparent !important;
          background-color: rgba(99, 102, 241, 0.26) !important;
          border: 1px dashed rgba(129, 140, 248, 0.72) !important;
        }
        .handout-dark-scope .handout-cloze-active .handout-cloze-item.cloze-revealed {
          color: #a7f3d0 !important;
          background-color: rgba(16, 185, 129, 0.2) !important;
          border: 1px solid rgba(52, 211, 153, 0.52) !important;
        }
        .handout-dark-scope .prose-math mark {
          background-color: rgba(234, 179, 8, 0.24) !important;
          color: #fef08a !important;
          padding: 0.08em 0.35em;
          border-radius: 4px;
        }
        .handout-dark-scope .prose-math code:not(pre code):not(.handout-cloze-item) {
          background-color: #1e293b !important;
          color: #fde68a !important;
          border-color: rgba(251, 191, 36, 0.28) !important;
        }
        .handout-dark-scope .prose-math .katex-display:not(.handout-cloze-item) {
          background: rgba(15, 23, 42, 0.88) !important;
          border-color: rgba(56, 189, 248, 0.28) !important;
          color: #f8fafc !important;
        }
        .handout-dark-scope .prose-math th {
          background-color: rgba(30, 41, 59, 0.92) !important;
          color: #f1f5f9 !important;
          border-bottom-color: #475569 !important;
        }
        .handout-dark-scope .prose-math td {
          color: #e2e8f0 !important;
          border-bottom-color: #334155 !important;
        }
        /* 高密度阅读模式样式覆盖（优先级高于 index.css 中的 .academic-body p） */
        .handout-reader-body.reader-size-xs,
        .handout-reader-body.reader-size-xs p,
        .handout-reader-body.reader-size-xs li {
          line-height: 1.6 !important;
        }
        .handout-reader-body.reader-size-compact,
        .handout-reader-body.reader-size-compact p,
        .handout-reader-body.reader-size-compact li {
          line-height: 1.65 !important;
        }
        .handout-reader-body.reader-size-comfortable,
        .handout-reader-body.reader-size-comfortable p,
        .handout-reader-body.reader-size-comfortable li {
          line-height: 1.75 !important;
        }
        .handout-reader-body.reader-size-xs p,
        .handout-reader-body.reader-size-compact p {
          margin: 0.3rem 0 !important;
        }
        .handout-reader-body.reader-size-xs h1,
        .handout-reader-body.reader-size-xs h2,
        .handout-reader-body.reader-size-xs h3,
        .handout-reader-body.reader-size-xs h4,
        .handout-reader-body.reader-size-compact h1,
        .handout-reader-body.reader-size-compact h2,
        .handout-reader-body.reader-size-compact h3,
        .handout-reader-body.reader-size-compact h4 {
          margin-top: 1em !important;
          margin-bottom: 0.4em !important;
          line-height: 1.35 !important;
        }
        .handout-reader-body.reader-size-xs h1,
        .handout-reader-body.reader-size-compact h1 {
          font-size: 1.3em !important;
        }
        .handout-reader-body.reader-size-xs h2,
        .handout-reader-body.reader-size-compact h2 {
          font-size: 1.15em !important;
        }
        .handout-reader-body.reader-size-xs h3,
        .handout-reader-body.reader-size-xs h4,
        .handout-reader-body.reader-size-compact h3,
        .handout-reader-body.reader-size-compact h4 {
          font-size: 1.05em !important;
        }
        .handout-reader-body.reader-size-xs ul,
        .handout-reader-body.reader-size-xs ol,
        .handout-reader-body.reader-size-compact ul,
        .handout-reader-body.reader-size-compact ol {
          margin: 0.35em 0 !important;
          padding-left: 1.2em !important;
        }
        .handout-reader-body.reader-size-xs li,
        .handout-reader-body.reader-size-compact li {
          margin: 0.1em 0 !important;
        }
        .handout-reader-body.reader-size-xs pre,
        .handout-reader-body.reader-size-xs table,
        .handout-reader-body.reader-size-xs blockquote,
        .handout-reader-body.reader-size-compact pre,
        .handout-reader-body.reader-size-compact table,
        .handout-reader-body.reader-size-compact blockquote {
          font-size: 0.92em !important;
          margin: 0.5em 0 !important;
        }
        .handout-reader-body h1:first-child,
        .handout-reader-body h2:first-child,
        .handout-reader-body h3:first-child,
        .handout-reader-body h4:first-child {
          margin-top: 0 !important;
        }
      `}</style>

      <div
        className={`${shellStyles} border-0 sm:border rounded-none sm:rounded-2xl w-full max-w-6xl h-dvh sm:h-[92dvh] flex flex-col shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden ring-1 transition-colors duration-200`}
      >
        {/* Header */}
        <div
          className={`px-2.5 py-1.5 pt-[max(0.4rem,env(safe-area-inset-top))] sm:px-6 sm:py-3.5 border-b ${headerFooterStyles} flex flex-col gap-1.5 sm:gap-2 shrink-0`}
        >
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div
                className={`hidden sm:block p-1.5 sm:p-2 rounded-xl border shrink-0 ${
                  isDark
                    ? 'bg-orange-500/15 text-orange-400 border-orange-500/25'
                    : isSepia
                      ? 'bg-[#dcead5] text-[#255c3c] border-[#bdd4b3]'
                      : 'bg-orange-50 text-orange-600 border-orange-200'
                }`}
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-nowrap sm:flex-wrap overflow-hidden">
                  <span className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-2xs leading-none sm:leading-normal font-semibold border ${domainColor} truncate max-w-[60vw] sm:max-w-none`}>
                    {handout.domain === 'cs_408'
                      ? '408'
                      : handout.domain === 'politics'
                        ? '政治'
                        : handout.domain === 'english'
                          ? '英语'
                          : handout.domain === 'general'
                            ? '专业课'
                            : '数学'}{' '}
                    · {handout.subject}
                  </span>
                  <span
                    className={`hidden sm:inline-block px-2 py-0.5 rounded text-2xs font-medium border ${
                      isDark
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {handout.difficulty}
                  </span>
                  {updated && (
                    <span className={`hidden md:inline text-2xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      更新于 {updated}
                    </span>
                  )}
                </div>
                <h2
                  title={handout.title}
                  className={`text-[13px] sm:text-base font-bold leading-tight mt-0.5 truncate ${isDark ? 'text-white' : isSepia ? 'text-[#1c2b21]' : 'text-slate-900'}`}
                >
                  {handout.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* 🙈 核心词挖空背诵模式开关 */}
              <button
                type="button"
                onClick={() => setClozeMode(prev => !prev)}
                aria-label={clozeMode ? '退出挖空' : '挖空背诵'}
                className={`flex items-center justify-center gap-1 h-8 w-8 sm:w-auto sm:h-auto p-0 sm:px-3 sm:py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                  clozeMode
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : isDark
                      ? 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/15'
                      : isSepia
                        ? 'bg-white/75 hover:bg-white text-[#254632] border-[#c4d8bc]'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
                title="开启后将智能识别并遮盖讲义核心考点（自动保留结构引导词），点击遮罩显影"
              >
                {clozeMode ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
                <span className="hidden sm:inline">{clozeMode ? '退出挖空' : '🙈 挖空背诵'}</span>
              </button>

              <button
                onClick={() => onPractice(handout)}
                className={`hidden sm:flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                  isDark
                    ? 'bg-orange-500/15 hover:bg-orange-500/25 text-orange-400 border-orange-500/30'
                    : 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200'
                }`}
                title="根据本讲义核心考点，立即生成随堂测验"
              >
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">随堂即练</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-quick-note'))
                }}
                className={`hidden sm:flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                  isDark
                    ? 'bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border-indigo-500/30'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                }`}
                title="为本篇讲义呼出侧边栏随手批注，心得将同步归档进知识库"
              >
                <Edit3 className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">随手批注</span>
              </button>

              <button
                type="button"
                onClick={() => setAiPanelOpen(prev => !prev)}
                aria-label="AI 伴学"
                className={`flex items-center justify-center gap-1 h-8 w-8 sm:w-auto sm:h-auto p-0 sm:px-3 sm:py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                  aiPanelOpen
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : isDark
                      ? 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border-purple-500/30'
                      : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200'
                }`}
                title="在讲义上呼出 AI 伴学悬浮问答舱"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline">AI 伴学</span>
              </button>

              {/* 手机端阅读设置折叠按钮 */}
              <button
                type="button"
                onClick={() => setShowPrefs(p => !p)}
                className={`sm:hidden h-8 w-8 flex items-center justify-center p-0 rounded-xl border text-xs transition-colors cursor-pointer ${
                  showPrefs
                    ? isDark
                      ? 'bg-white/15 text-white border-white/25'
                      : 'bg-slate-200/80 text-slate-900 border-slate-300'
                    : isDark
                      ? 'bg-transparent text-slate-400 border-white/10 hover:bg-white/5'
                      : 'bg-white/70 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="阅读底色与字号设置"
                aria-label="阅读设置"
              >
                <Type className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowToc(!showToc)}
                className={`h-8 w-8 sm:w-auto sm:h-auto flex items-center justify-center p-1.5 sm:p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                  showToc
                    ? isDark
                      ? 'bg-white/15 text-white border-white/25'
                      : 'bg-slate-200/80 text-slate-900 border-slate-300'
                    : isDark
                      ? 'bg-transparent text-slate-400 border-white/10 hover:bg-white/5'
                      : 'bg-white/70 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="展开/收起目录大纲"
                aria-label="目录"
              >
                <List className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className={`h-8 w-8 sm:w-auto sm:h-auto flex items-center justify-center p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/15'
                    : 'bg-slate-200/60 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
                aria-label="关闭讲义"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* 第二行轻量阅读偏好工具栏：三色护眼纸张切换胶囊 + 字号大小调节（手机端默认收起） */}
          <div className={`${showPrefs ? 'flex' : 'hidden'} sm:flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pt-1.5 border-t border-current/10 text-xs`}>
            {/* 纸张皮肤快捷胶囊 */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className={`text-[11px] mr-1 hidden sm:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                阅读底色:
              </span>
              {(
                [
                  { key: 'auto', short: '跟随', label: '🔄 跟随主题' },
                  { key: 'light', short: '白昼', label: '☀️ 白昼' },
                  { key: 'sepia', short: '护眼', label: '🌿 豆沙护眼' },
                  { key: 'dark', short: '暗夜', label: '🌙 暗夜' },
                ] as const
              ).map(opt => {
                const active = paperTheme === opt.key
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPaperTheme(opt.key)}
                    className={`px-2 py-0.5 text-[10.5px] sm:px-2.5 sm:py-1 sm:text-[11px] rounded-full font-semibold transition-all cursor-pointer shrink-0 border ${
                      active
                        ? isDark
                          ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 shadow-2xs'
                          : isSepia
                            ? 'bg-[#2d6a4f] text-white border-[#2d6a4f] shadow-2xs'
                            : 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : isDark
                          ? 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                          : 'bg-white/80 text-slate-600 border-slate-200/90 hover:bg-white'
                    }`}
                  >
                    <span className="sm:hidden">{opt.short}</span>
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {/* 字号大小调节 */}
              <div
                className={`inline-flex items-center rounded-full p-0.5 border ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
                }`}
              >
                <Type className={`w-3.5 h-3.5 ml-1.5 mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                {(
                  [
                    { key: 'xs', label: '极小' },
                    { key: 'compact', label: '紧凑' },
                    { key: 'comfortable', label: '舒适' },
                    { key: 'large', label: '大字' },
                  ] as const
                ).map(sz => (
                  <button
                    key={sz.key}
                    type="button"
                    onClick={() => setFontSize(sz.key)}
                    className={`px-2 py-0.5 rounded-full text-[10.5px] sm:text-[11px] font-medium transition-colors cursor-pointer ${
                      fontSize === sz.key
                        ? isDark
                          ? 'bg-white/20 text-white font-bold'
                          : isSepia
                            ? 'bg-[#2d6a4f] text-white font-bold'
                            : 'bg-slate-900 text-white font-bold'
                        : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 挖空背诵辅助快捷控制条：独立一行，确保手机端偏好收起时也可见 */}
          {clozeMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10.5px]">
              <span className={isDark ? 'text-indigo-200' : 'text-indigo-800'}>
                点击遮罩逐一显影 · 进度 {revealedCount} / {totalClozeCount}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setClozeStrategy(prev => (prev === 'core' ? 'with_formulas' : 'core'))}
                  className={`px-2 py-0.5 rounded-full border font-semibold transition-colors cursor-pointer ${
                    clozeStrategy === 'with_formulas'
                      ? 'bg-indigo-600 text-white border-indigo-500'
                      : isDark
                        ? 'bg-white/10 text-indigo-200 border-white/15 hover:bg-white/15'
                        : 'bg-white/80 text-indigo-700 border-indigo-200 hover:bg-white'
                  }`}
                >
                  {clozeStrategy === 'with_formulas' ? '核心+公式' : '仅遮文字'}
                </button>
                <button
                  type="button"
                  onClick={handleRevealAllCloze}
                  className="underline font-semibold text-indigo-500 hover:text-indigo-400 cursor-pointer"
                >
                  全显
                </button>
                <button
                  type="button"
                  onClick={handleResetAllCloze}
                  className="underline font-semibold text-amber-600 hover:text-amber-500 cursor-pointer"
                >
                  重遮
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Content Layout */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Table of Contents Sidebar */}
          {showToc && toc.length > 0 && (
            <>
              <div
                className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-xs"
                onClick={() => setShowToc(false)}
              />
              <div
                className={`fixed inset-y-0 left-0 z-30 w-72 border-r ${sidebarStyles} p-4 overflow-y-auto md:static md:w-64 md:z-auto shrink-0 space-y-1 shadow-xl md:shadow-none animate-in slide-in-from-left duration-200`}
              >
                <div className="flex items-center justify-between mb-2.5 px-2">
                  <span className={`text-2xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <List className="w-3.5 h-3.5 text-orange-500" />
                    讲义大纲索引
                  </span>
                  <button
                    onClick={() => setShowToc(false)}
                    className={`md:hidden text-xs px-2 py-0.5 rounded cursor-pointer ${
                      isDark ? 'text-slate-400 hover:text-white bg-white/10' : 'text-slate-600 bg-slate-200/70'
                    }`}
                  >
                    关闭
                  </button>
                </div>
                {toc.map(item => {
                  const isActive = activeHeadingId === item.id
                  return (
                    <div
                      key={item.index}
                      ref={isActive ? activeTocItemRef : undefined}
                      className={`text-xs py-2 px-2.5 rounded-lg cursor-pointer transition-all truncate active:scale-98 flex items-center gap-1.5 ${
                        isActive
                          ? isDark
                            ? 'bg-orange-500/20 text-orange-300 font-semibold border-l-2 border-orange-500 shadow-xs'
                            : isSepia
                              ? 'bg-[#cfe3c6] text-[#1b4332] font-bold border-l-2 border-[#2d6a4f]'
                              : 'bg-orange-50 text-orange-700 font-bold border-l-2 border-orange-500 shadow-2xs'
                          : item.level === 1
                            ? isDark
                              ? 'font-bold text-white hover:bg-white/10'
                              : 'font-bold text-slate-900 hover:bg-black/5'
                            : item.level === 2
                              ? isDark
                                ? 'pl-4 text-slate-300 hover:bg-white/10'
                                : 'pl-4 text-slate-700 hover:bg-black/5'
                              : isDark
                                ? 'pl-6 text-slate-400 hover:bg-white/10'
                                : 'pl-6 text-slate-500 hover:bg-black/5'
                      }`}
                      onClick={() => scrollToHeading(item)}
                      title={item.text}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 animate-pulse" />
                      )}
                      <span className="truncate">{item.text}</span>
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {/* Main Reading Text */}
          <div
            ref={scrollContainerRef}
            className={`flex-1 overflow-y-auto px-3 py-2.5 sm:px-8 sm:py-6 space-y-3 sm:space-y-5 ${aiPanelOpen ? 'pb-[54dvh] sm:pb-6' : 'pb-6 sm:pb-6'} scroll-smooth`}
          >
            {/* Quick summary & stripped frontmatter tags card */}
            <div className={`p-2.5 sm:p-4 rounded-xl border ${summaryCardStyles} space-y-1.5 sm:space-y-2`}>
              <div
                onClick={() => setSummaryExpanded(e => !e)}
                className="flex flex-wrap items-center justify-between gap-2 cursor-pointer sm:cursor-default select-none sm:select-auto"
              >
                <div className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-orange-400' : isSepia ? 'text-[#2d6a4f]' : 'text-orange-600'}`}>
                  <Sparkles className="w-3.5 h-3.5" /> 考点精要速览
                  <ChevronDown
                    className={`w-3.5 h-3.5 sm:hidden transition-transform duration-200 ${
                      summaryExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {displayTags.length > 0 && (
                  <div className={`${summaryExpanded ? 'flex' : 'hidden sm:flex'} flex-wrap items-center gap-1`}>
                    {displayTags.map(tag => (
                      <span
                        key={tag}
                        className={`px-2 py-0.2 rounded-full text-[10.5px] font-medium ${
                          isDark
                            ? 'bg-white/10 text-slate-300'
                            : isSepia
                              ? 'bg-[#d5e6cd] text-[#234731]'
                              : 'bg-white/90 text-slate-600 border border-amber-200/70'
                        }`}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <p className={`text-[11.5px] sm:text-xs leading-relaxed ${summaryExpanded ? '' : 'line-clamp-2 sm:line-clamp-none'}`}>
                {handout.summary}
              </p>
              {handout.keyTheorems && handout.keyTheorems.length > 0 && (
                <div
                  className={`pt-2 border-t ${summaryExpanded ? 'grid' : 'hidden sm:grid'} grid-cols-1 md:grid-cols-2 gap-1.5 sm:gap-2 mt-1.5 sm:mt-2 ${
                    isDark ? 'border-white/10' : 'border-current/10'
                  }`}
                >
                  {handout.keyTheorems.map((th, i) => (
                    <div key={i} className={`text-2xs flex items-start gap-1.5 ${isDark ? 'text-slate-400' : 'opacity-85'}`}>
                      <span className="text-orange-500 font-bold">•</span>
                      <span>{th}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Markdown rendered content (已自动剥离 YAML Frontmatter，支持挖空背诵与字号调节) */}
            <div
              ref={markdownBodyRef}
              onClick={handleMarkdownBodyClick}
              onMouseUp={handleMarkdownMouseUp}
              className={`prose max-w-none academic-body handout-reader-body reader-size-${fontSize} ${fontSizeStyles} ${
                clozeMode ? 'handout-cloze-active' : ''
              } ${
                isDark
                  ? 'prose-invert text-slate-100 prose-pre:bg-[#080b12] prose-pre:border prose-pre:border-white/10 prose-headings:text-white prose-a:text-indigo-400'
                  : isSepia
                    ? 'text-[#223127] prose-headings:text-[#16241b] prose-strong:text-[#183928] prose-pre:bg-[#e5efe0] prose-pre:text-[#1e2f23] prose-pre:border prose-pre:border-[#c8dcc0] prose-a:text-[#2d6a4f]'
                    : 'text-slate-800 prose-headings:text-slate-900 prose-strong:text-slate-900 prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-a:text-indigo-600'
              }`}
            >
              <MarkdownRenderer
                key={handout.id || handout.title}
                content={cleanContent}
                className={isDark ? 'text-slate-100' : isSepia ? 'text-[#223127]' : 'text-slate-800'}
              />
            </div>
          </div>

          {aiPanelMode === 'docked' && (
            <HandoutFloatingAiPanel
              isOpen={aiPanelOpen}
              onClose={() => setAiPanelOpen(false)}
              handout={handout}
              cleanContent={cleanContent}
              skin={effectiveSkin}
              mode="docked"
              onModeChange={setAiPanelMode}
              selectedExcerpt={selectedExcerpt}
              onClearExcerpt={() => setSelectedExcerpt('')}
              onOpenFullChat={onAskAI ? () => onAskAI(handout) : undefined}
            />
          )}
        </div>

        {/* Footer actions */}
        <div
          className={`px-3 sm:px-6 py-1.5 sm:py-3 pb-[max(0.375rem,env(safe-area-inset-bottom))] sm:pb-3 border-t ${headerFooterStyles} flex flex-nowrap items-center justify-between gap-2 text-xs`}
        >
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMastered(!isMastered)}
              className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs rounded-lg border transition-all cursor-pointer ${
                isMastered
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/40 font-semibold'
                  : isDark
                    ? 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
                    : 'bg-white/80 text-slate-600 border-slate-200 hover:bg-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isMastered ? '已标记为掌握' : '标记已掌握'}
            </button>
            <span className={`hidden sm:inline text-2xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
              支持 KaTeX 公式、三色护眼纸张与核心词挖空自测
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onPractice(handout)}
              className="px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <Target className="w-3.5 h-3.5" />
              <span className="sm:hidden">随堂测验</span>
              <span className="hidden sm:inline">开始本篇随堂测验</span>
            </button>
          </div>
        </div>
      </div>

      {aiPanelMode === 'floating' && (
        <HandoutFloatingAiPanel
          isOpen={aiPanelOpen}
          onClose={() => setAiPanelOpen(false)}
          handout={handout}
          cleanContent={cleanContent}
          skin={effectiveSkin}
          mode="floating"
          onModeChange={setAiPanelMode}
          selectedExcerpt={selectedExcerpt}
          onClearExcerpt={() => setSelectedExcerpt('')}
          onOpenFullChat={onAskAI ? () => onAskAI(handout) : undefined}
        />
      )}
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent
}

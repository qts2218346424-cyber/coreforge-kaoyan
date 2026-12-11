import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react'
import { createPortal } from 'react-dom'
import {
  PenTool,
  Eraser,
  RotateCcw,
  RotateCw,
  Trash2,
  Grid,
  Download,
  Maximize2,
  Minimize2,
  BookOpen,
  Hand,
  BoxSelect,
  ZoomIn,
  ZoomOut,
  Scan,
  ArrowDownToLine,
  GripHorizontal,
  Check,
  Lock,
  Unlock,
  X,
} from 'lucide-react'
import {
  MIN_ZOOM,
  MAX_ZOOM,
  clampZoom,
  screenToWorld,
  worldToScreen,
  zoomViewportAtPoint,
  computeStrokesBounds,
  computeFitViewport,
  scaleStrokes,
  translateStrokes,
  hitTestStroke,
  findStrokesInRect,
  serializeScratchpadDoc,
  parseScratchpadDoc,
  isPalmTouchEvent,
  shouldAcceptPinchZoom,
  computeWheelViewportUpdate,
  clientPointToCanvasLocal,
  computeSafeFullscreenViewportBox,
  rescaleQuestionStrokesForWidth,
  shouldPreventScrollEscape,
  type ScratchpadScrollZone,
  type Point,
  type ScratchpadStroke,
  type ScratchpadViewport,
  type ScratchpadBounds,
  type SafeFullscreenViewportBox,
} from '../utils/scratchpadGeometry'
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock'

export interface DoodleScratchpadCanvasProps {
  questionId: string
  questionIndex: number
  initialDataUrl?: string
  defaultHeight?: number
  questionPreview?: React.ReactNode
  defaultShowPreview?: boolean
  fillContainer?: boolean
  onClose?: () => void
  onChange?: (dataUrl: string) => void
  onClear?: () => void
  className?: string
}

type PenColor = '#0f172a' | '#2563eb' | '#dc2626' | 'rgba(234, 179, 8, 0.55)'
type ToolMode = 'pen' | 'eraser' | 'select' | 'pan'

interface HistoryEntry {
  strokes: ScratchpadStroke[]
  questionStrokes: ScratchpadStroke[]
  legacyImage?: string
}

const COLOR_OPTIONS: { color: PenColor; label: string; iconBg: string }[] = [
  { color: '#0f172a', label: '墨黑', iconBg: 'bg-slate-900' },
  { color: '#2563eb', label: '考研蓝', iconBg: 'bg-blue-600' },
  { color: '#dc2626', label: '纠错红', iconBg: 'bg-rose-600' },
  { color: 'rgba(234, 179, 8, 0.55)', label: '荧光笔', iconBg: 'bg-amber-400' },
]

const STROKE_WIDTHS = [
  { width: 2, label: '细' },
  { width: 4, label: '中' },
  { width: 8, label: '粗' },
]

function makeStrokeId(): string {
  return `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

/** 用二次贝塞尔中点插值绘制一条顺滑矢量笔画 */
function drawSmoothStroke(
  ctx: CanvasRenderingContext2D,
  stroke: ScratchpadStroke,
  zoom: number,
  highlight = false
) {
  const pts = stroke.points
  if (!pts || pts.length === 0) return

  const isHL = Boolean(stroke.isHighlighter || stroke.color.includes('rgba'))
  const baseWidth = isHL ? stroke.width * 2.4 : stroke.width
  const drawWidth = Math.max(0.75, baseWidth)

  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.globalAlpha = isHL ? 0.45 : 1
  ctx.strokeStyle = stroke.color
  ctx.fillStyle = stroke.color

  if (highlight) {
    ctx.shadowColor = 'rgba(37, 99, 235, 0.45)'
    ctx.shadowBlur = 4 / Math.max(0.5, zoom)
  }

  if (pts.length === 1) {
    ctx.beginPath()
    ctx.arc(pts[0].x, pts[0].y, drawWidth / 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    return
  }

  ctx.beginPath()
  ctx.lineWidth = drawWidth
  ctx.moveTo(pts[0].x, pts[0].y)

  if (pts.length === 2) {
    ctx.lineTo(pts[1].x, pts[1].y)
  } else {
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2
      const midY = (pts[i].y + pts[i + 1].y) / 2
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY)
    }
    const last = pts[pts.length - 1]
    ctx.lineTo(last.x, last.y)
  }
  ctx.stroke()
  ctx.restore()
}

export default function DoodleScratchpadCanvas({
  questionId,
  questionIndex,
  initialDataUrl,
  defaultHeight = 360,
  questionPreview,
  defaultShowPreview = false,
  fillContainer = false,
  onClose,
  onChange,
  onClear,
  className = '',
}: DoodleScratchpadCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const fullscreenOverlayRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const questionScrollRef = useRef<HTMLDivElement>(null)
  const questionInnerRef = useRef<HTMLDivElement>(null)
  const questionCanvasRef = useRef<HTMLCanvasElement>(null)

  // 核心绘图与工具状态
  const [toolMode, setToolMode] = useState<ToolMode>('pen')
  const [spacePressed, setSpacePressed] = useState(false)
  const [currentColor, setCurrentColor] = useState<PenColor>('#0f172a')
  const [strokeWidth, setStrokeWidth] = useState<number>(3)
  const [showGrid, setShowGrid] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showPreview, setShowPreview] = useState<boolean>(defaultShowPreview)
  const [previewHeight, setPreviewHeight] = useState<number>(240)
  const [previewExpanded, setPreviewExpanded] = useState<boolean>(false)
  const [questionAnnotateMode, setQuestionAnnotateMode] = useState<'draw' | 'scroll'>('draw')
  const [panelHeight, setPanelHeight] = useState<number>(defaultHeight)
  const [visualBox, setVisualBox] = useState<SafeFullscreenViewportBox | null>(null)
  // 防误缩放（默认锁定手势/滚轮缩放，杜绝动不动乱缩放）与防误触仅手写笔模式
  const [zoomLocked, setZoomLocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('coreforge_scratchpad_zoom_locked') !== 'false'
    } catch {
      return true
    }
  })
  const [palmRejectOnlyPen, setPalmRejectOnlyPen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('coreforge_scratchpad_palm_reject') === 'true'
    } catch {
      return false
    }
  })
  const [clearConfirmPending, setClearConfirmPending] = useState(false)
  const [lockedHint, setLockedHint] = useState<string | null>(null)

  // 无界矢量数据状态
  const [strokes, setStrokes] = useState<ScratchpadStroke[]>([])
  const [questionStrokes, setQuestionStrokes] = useState<ScratchpadStroke[]>([])
  const [viewport, setViewport] = useState<ScratchpadViewport>({ x: 0, y: 0, zoom: 1 })
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [undoStack, setUndoStack] = useState<HistoryEntry[]>([])
  const [redoStack, setRedoStack] = useState<HistoryEntry[]>([])
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 360,
    height: defaultHeight,
  })

  // 高频交互 Ref 镜像，保证 60-120fps 绘制不卡顿
  const strokesRef = useRef<ScratchpadStroke[]>([])
  const questionStrokesRef = useRef<ScratchpadStroke[]>([])
  const viewportRef = useRef<ScratchpadViewport>({ x: 0, y: 0, zoom: 1 })
  const legacyImageRef = useRef<string | undefined>(undefined)
  const legacyHtmlImgRef = useRef<HTMLImageElement | null>(null)
  const selectedIdsRef = useRef<Set<string>>(new Set())
  const activeStrokeRef = useRef<ScratchpadStroke | null>(null)
  const activeQuestionStrokeRef = useRef<ScratchpadStroke | null>(null)
  const lassoRectRef = useRef<ScratchpadBounds | null>(null)
  const toolModeRef = useRef<ToolMode>('pen')
  const spacePressedRef = useRef<boolean>(false)
  const showGridRef = useRef<boolean>(true)
  const zoomLockedRef = useRef<boolean>(zoomLocked)
  const palmRejectRef = useRef<boolean>(palmRejectOnlyPen)

  const lastEmittedRef = useRef<string | undefined>(undefined)
  const lastQuestionIdRef = useRef<string>('')
  const rafIdRef = useRef<number | null>(null)
  const questionRafIdRef = useRef<number | null>(null)
  const clearConfirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lockedHintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const questionPointersRef = useRef<
    Map<number, { pt: Point; pointerType: string; downAt: number; totalDist: number }>
  >(new Map())
  const questionActivePenIdRef = useRef<number | null>(null)
  const questionPointerModeRef = useRef<'none' | 'draw' | 'erase'>('none')
  const questionAnnotateModeRef = useRef<'draw' | 'scroll'>('draw')
  const questionBaseWidthRef = useRef<number>(0)

  // 全屏模式彻底锁定底层文档滚动
  useBodyScrollLock(isFullscreen)

  // 指针交互控制（单指绘写 / 框选 / 平移 / 橡皮 / 双指平移与可控缩放 / 掌压屏蔽）
  const activePointersRef = useRef<
    Map<number, { pt: Point; pointerType: string; downAt: number; totalDist: number }>
  >(new Map())
  const activePenPointerIdRef = useRef<number | null>(null)
  const pointerModeRef = useRef<
    'none' | 'draw' | 'erase' | 'pan' | 'lasso' | 'move_selection' | 'pinch'
  >('none')
  const panStartRef = useRef<{ screen: Point; vp: ScratchpadViewport } | null>(null)
  const selectionDragStartRef = useRef<{ world: Point; snapshotStrokes: ScratchpadStroke[] } | null>(null)
  const lassoStartWorldRef = useRef<Point | null>(null)
  const pinchStartRef = useRef<{
    dist: number
    mid: Point
    vp: ScratchpadViewport
    zoomUnlocked: boolean
  } | null>(null)
  const pinchWaitAllUpRef = useRef<boolean>(false)
  const pinchCooldownUntilRef = useRef<number>(0)
  const eraseChangedRef = useRef<boolean>(false)

  // 同步 state -> ref
  useEffect(() => {
    toolModeRef.current = toolMode
  }, [toolMode])
  useEffect(() => {
    spacePressedRef.current = spacePressed
  }, [spacePressed])
  useEffect(() => {
    showGridRef.current = showGrid
  }, [showGrid])
  useEffect(() => {
    questionAnnotateModeRef.current = questionAnnotateMode
  }, [questionAnnotateMode])
  useEffect(() => {
    zoomLockedRef.current = zoomLocked
    try {
      localStorage.setItem('coreforge_scratchpad_zoom_locked', String(zoomLocked))
    } catch {}
  }, [zoomLocked])
  useEffect(() => {
    palmRejectRef.current = palmRejectOnlyPen
    try {
      localStorage.setItem('coreforge_scratchpad_palm_reject', String(palmRejectOnlyPen))
    } catch {}
  }, [palmRejectOnlyPen])

  const showTemporaryHint = useCallback((msg: string) => {
    setLockedHint(msg)
    if (lockedHintTimerRef.current) clearTimeout(lockedHintTimerRef.current)
    lockedHintTimerRef.current = setTimeout(() => setLockedHint(null), 1800)
  }, [])

  // 默认高度 prop 变化时同步（未手动拖拽过情况下）
  useEffect(() => {
    setPanelHeight(defaultHeight)
  }, [defaultHeight])

  // 触发帧绘制
  const drawFrame = useCallback(() => {
    rafIdRef.current = null
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const viewW = canvas.width / dpr
    const viewH = canvas.height / dpr
    if (viewW <= 0 || viewH <= 0) return

    const vp = viewportRef.current
    const zoom = vp.zoom > 0 ? vp.zoom : 1

    // 1. 清空底色
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, viewW, viewH)
    ctx.fillStyle = showGridRef.current ? '#f8fafc' : '#ffffff'
    ctx.fillRect(0, 0, viewW, viewH)

    // 2. 绘制随世界坐标平滑缩放/平移的演草方格点阵
    if (showGridRef.current) {
      let worldStep = 24
      while (worldStep * zoom < 14) worldStep *= 2
      while (worldStep * zoom > 56) worldStep /= 2
      const screenStep = worldStep * zoom

      const mod = (val: number, step: number) => ((val % step) + step) % step
      const startX = mod(vp.x, screenStep)
      const startY = mod(vp.y, screenStep)

      ctx.fillStyle = '#cbd5e1'
      ctx.beginPath()
      const dotR = zoom >= 1 ? 1.1 : 0.9
      for (let gx = startX; gx < viewW; gx += screenStep) {
        for (let gy = startY; gy < viewH; gy += screenStep) {
          ctx.moveTo(gx + dotR, gy)
          ctx.arc(gx, gy, dotR, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    }

    // 3. 世界坐标变换上下文
    ctx.save()
    ctx.translate(vp.x, vp.y)
    ctx.scale(zoom, zoom)

    // 3a. 旧版 PNG 底图兼容层
    const legImg = legacyHtmlImgRef.current
    if (legImg && legImg.complete && legImg.naturalWidth > 0) {
      const renderW = Math.min(480, Math.max(300, legImg.naturalWidth / (window.devicePixelRatio || 1)))
      const renderH = (legImg.naturalHeight / legImg.naturalWidth) * renderW
      ctx.drawImage(legImg, 0, 0, renderW, renderH)
    }

    // 3b. 已保存矢量笔画
    const sel = selectedIdsRef.current
    for (const s of strokesRef.current) {
      drawSmoothStroke(ctx, s, zoom, sel.has(s.id))
    }

    // 3c. 当前实时正在绘制的笔画
    if (activeStrokeRef.current) {
      drawSmoothStroke(ctx, activeStrokeRef.current, zoom, false)
    }

    // 3d. 已选中笔画外接包围盒
    if (sel.size > 0) {
      const selectedList = strokesRef.current.filter((s) => sel.has(s.id))
      const bounds = computeStrokesBounds(selectedList, 8 / zoom)
      if (bounds) {
        ctx.save()
        ctx.strokeStyle = '#2563eb'
        ctx.fillStyle = 'rgba(37, 99, 235, 0.05)'
        ctx.lineWidth = 1.5 / zoom
        ctx.setLineDash([5 / zoom, 4 / zoom])
        ctx.fillRect(bounds.minX, bounds.minY, bounds.width, bounds.height)
        ctx.strokeRect(bounds.minX, bounds.minY, bounds.width, bounds.height)
        ctx.restore()
      }
    }

    // 3e. 实时拉框选区矩形
    if (lassoRectRef.current) {
      const r = lassoRectRef.current
      ctx.save()
      ctx.strokeStyle = '#3b82f6'
      ctx.fillStyle = 'rgba(59, 130, 246, 0.08)'
      ctx.lineWidth = 1.25 / zoom
      ctx.setLineDash([4 / zoom, 3 / zoom])
      ctx.fillRect(r.minX, r.minY, r.width, r.height)
      ctx.strokeRect(r.minX, r.minY, r.width, r.height)
      ctx.restore()
    }

    ctx.restore()
  }, [])

  const scheduleRedraw = useCallback(() => {
    if (rafIdRef.current !== null) return
    rafIdRef.current = requestAnimationFrame(drawFrame)
  }, [drawFrame])

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current)
      if (questionRafIdRef.current !== null) cancelAnimationFrame(questionRafIdRef.current)
    }
  }, [])

  // 原题批注画布重绘
  const drawQuestionFrame = useCallback(() => {
    questionRafIdRef.current = null
    const canvas = questionCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const viewW = canvas.width / dpr
    const viewH = canvas.height / dpr
    if (viewW <= 0 || viewH <= 0) return

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, viewW, viewH)

    for (const s of questionStrokesRef.current) {
      drawSmoothStroke(ctx, s, 1, false)
    }
    if (activeQuestionStrokeRef.current) {
      drawSmoothStroke(ctx, activeQuestionStrokeRef.current, 1, false)
    }
  }, [])

  const scheduleQuestionRedraw = useCallback(() => {
    if (questionRafIdRef.current !== null) return
    questionRafIdRef.current = requestAnimationFrame(drawQuestionFrame)
  }, [drawQuestionFrame])

  // 同步外部文档持久化输出
  const emitDocChange = useCallback(
    (
      nextStrokes: ScratchpadStroke[],
      nextVp: ScratchpadViewport,
      nextLegacy?: string,
      nextQuestionStrokes: ScratchpadStroke[] = questionStrokesRef.current,
    ) => {
      const serialized = serializeScratchpadDoc({
        version: 2,
        strokes: nextStrokes,
        questionStrokes: nextQuestionStrokes,
        ...(questionBaseWidthRef.current > 40 ? { questionBaseWidth: questionBaseWidthRef.current } : {}),
        viewport: nextVp,
        legacyImage: nextLegacy,
      })
      if (serialized !== lastEmittedRef.current) {
        lastEmittedRef.current = serialized
        onChange?.(serialized)
      }
    },
    [onChange]
  )

  // 提交编辑（入撤销栈并同步父组件）
  const commitEdit = useCallback(
    (
      nextStrokes: ScratchpadStroke[],
      nextLegacy: string | undefined = legacyImageRef.current,
      recordUndo = true
    ) => {
      if (recordUndo) {
        const snap: HistoryEntry = {
          strokes: strokesRef.current,
          questionStrokes: questionStrokesRef.current,
          legacyImage: legacyImageRef.current,
        }
        setUndoStack((prev) => {
          const next = [...prev, snap]
          if (next.length > 40) next.shift()
          return next
        })
        setRedoStack([])
      }

      strokesRef.current = nextStrokes
      legacyImageRef.current = nextLegacy
      setStrokes(nextStrokes)
      emitDocChange(nextStrokes, viewportRef.current, nextLegacy, questionStrokesRef.current)
      scheduleRedraw()
    },
    [emitDocChange, scheduleRedraw]
  )

  // 提交原题区批注编辑（共用同一撤销/重做历史与持久化文档）
  const commitQuestionEdit = useCallback(
    (nextQuestionStrokes: ScratchpadStroke[], recordUndo = true) => {
      if (recordUndo) {
        const snap: HistoryEntry = {
          strokes: strokesRef.current,
          questionStrokes: questionStrokesRef.current,
          legacyImage: legacyImageRef.current,
        }
        setUndoStack((prev) => {
          const next = [...prev, snap]
          if (next.length > 40) next.shift()
          return next
        })
        setRedoStack([])
      }

      questionStrokesRef.current = nextQuestionStrokes
      setQuestionStrokes(nextQuestionStrokes)
      emitDocChange(strokesRef.current, viewportRef.current, legacyImageRef.current, nextQuestionStrokes)
      scheduleQuestionRedraw()
    },
    [emitDocChange, scheduleQuestionRedraw]
  )

  // 更新视口（平移或缩放画面）
  const applyViewport = useCallback(
    (nextVp: ScratchpadViewport, persist = false) => {
      const clamped: ScratchpadViewport = {
        x: nextVp.x,
        y: nextVp.y,
        zoom: clampZoom(nextVp.zoom),
      }
      viewportRef.current = clamped
      setViewport(clamped)
      scheduleRedraw()
      if (
        persist &&
        (strokesRef.current.length > 0 ||
          questionStrokesRef.current.length > 0 ||
          legacyImageRef.current)
      ) {
        emitDocChange(strokesRef.current, clamped, legacyImageRef.current, questionStrokesRef.current)
      }
    },
    [emitDocChange, scheduleRedraw]
  )

  // 换题或外部初始数据变化时重载草稿
  useEffect(() => {
    if (
      questionId === lastQuestionIdRef.current &&
      initialDataUrl === lastEmittedRef.current
    ) {
      return
    }
    lastQuestionIdRef.current = questionId
    lastEmittedRef.current = initialDataUrl

    const doc = parseScratchpadDoc(initialDataUrl)
    strokesRef.current = doc.strokes
    questionStrokesRef.current = doc.questionStrokes || []
    questionBaseWidthRef.current = doc.questionBaseWidth || 0
    viewportRef.current = doc.viewport
    legacyImageRef.current = doc.legacyImage
    selectedIdsRef.current = new Set()
    activeStrokeRef.current = null
    activeQuestionStrokeRef.current = null
    lassoRectRef.current = null

    setStrokes(doc.strokes)
    setQuestionStrokes(doc.questionStrokes || [])
    setViewport(doc.viewport)
    setSelectedIds(new Set())
    setUndoStack([])
    setRedoStack([])

    if (doc.legacyImage) {
      const img = new Image()
      img.src = doc.legacyImage
      img.onload = () => {
        legacyHtmlImgRef.current = img
        scheduleRedraw()
      }
    } else {
      legacyHtmlImgRef.current = null
      scheduleRedraw()
    }
    scheduleQuestionRedraw()
  }, [questionId, initialDataUrl, scheduleRedraw, scheduleQuestionRedraw])

  // 监测舞台尺寸变化与 DPR 适配
  const syncCanvasResolution = useCallback(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return

    const rect = stage.getBoundingClientRect()
    const w = Math.floor(rect.width)
    const h = Math.floor(rect.height)
    if (w <= 0 || h <= 0) return

    const dpr = window.devicePixelRatio || 1
    const targetW = Math.floor(w * dpr)
    const targetH = Math.floor(h * dpr)

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      setStageSize({ width: w, height: h })
    }
    scheduleRedraw()
  }, [scheduleRedraw])

  useEffect(() => {
    syncCanvasResolution()
    const handleWinResize = () => syncCanvasResolution()
    window.addEventListener('resize', handleWinResize)

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      ro = new ResizeObserver(() => syncCanvasResolution())
      ro.observe(stageRef.current)
    }
    return () => {
      window.removeEventListener('resize', handleWinResize)
      if (ro) ro.disconnect()
    }
  }, [syncCanvasResolution, isFullscreen, showPreview, panelHeight, previewHeight, previewExpanded])

  // 原题区批注画布分辨率与高度同步（随原题内容和配图撑开自适应，并在宽度变化时等比校准批注坐标）
  const syncQuestionCanvasResolution = useCallback(() => {
    const inner = questionInnerRef.current
    const canvas = questionCanvasRef.current
    if (!inner || !canvas) return

    const w = Math.floor(inner.clientWidth)
    const h = Math.floor(Math.max(inner.scrollHeight, inner.clientHeight))
    if (w <= 0 || h <= 0) return

    if (w > 40) {
      const prevBaseW = questionBaseWidthRef.current
      if (prevBaseW > 40 && questionStrokesRef.current.length > 0 && Math.abs(w / prevBaseW - 1) > 0.02) {
        const rescaled = rescaleQuestionStrokesForWidth(questionStrokesRef.current, prevBaseW, w)
        if (rescaled !== questionStrokesRef.current) {
          questionStrokesRef.current = rescaled
          setQuestionStrokes(rescaled)
        }
      }
      questionBaseWidthRef.current = w
    }

    const dpr = window.devicePixelRatio || 1
    const targetW = Math.floor(w * dpr)
    const targetH = Math.floor(h * dpr)

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }
    scheduleQuestionRedraw()
  }, [scheduleQuestionRedraw])

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      syncCanvasResolution()
      syncQuestionCanvasResolution()
    })
    return () => cancelAnimationFrame(id)
  }, [isFullscreen, fillContainer, syncCanvasResolution, syncQuestionCanvasResolution])

  useEffect(() => {
    if (!showPreview || !questionPreview) return
    syncQuestionCanvasResolution()
    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined' && questionInnerRef.current) {
      ro = new ResizeObserver(() => syncQuestionCanvasResolution())
      ro.observe(questionInnerRef.current)
    }
    return () => {
      if (ro) ro.disconnect()
    }
  }, [showPreview, questionPreview, syncQuestionCanvasResolution, questionId, isFullscreen])

  // 全屏模式下锁定 visualViewport（仅页面确实双指放大时贴合偏移；未放大时永远 inset:0 杜绝定位偏移）
  useEffect(() => {
    if (!isFullscreen || typeof window === 'undefined') {
      setVisualBox(null)
      return
    }
    const syncVisual = () => {
      setVisualBox(
        computeSafeFullscreenViewportBox(
          window.visualViewport,
          window.innerWidth,
          window.innerHeight
        )
      )
    }
    syncVisual()
    window.visualViewport?.addEventListener('resize', syncVisual)
    window.visualViewport?.addEventListener('scroll', syncVisual)
    window.addEventListener('resize', syncVisual)
    return () => {
      window.visualViewport?.removeEventListener('resize', syncVisual)
      window.visualViewport?.removeEventListener('scroll', syncVisual)
      window.removeEventListener('resize', syncVisual)
    }
  }, [isFullscreen])

  // 键盘空格抓手与 Esc 退出全屏
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false)
        return
      }
      if (
        e.code === 'Space' &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName || '')
      ) {
        if (document.activeElement && containerRef.current?.contains(document.activeElement)) {
          e.preventDefault()
          setSpacePressed(true)
        }
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setSpacePressed(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [isFullscreen])

  // 原生滚轮交互（普通滚轮默认平滑移动演算纸，不再乱缩放；仅 Ctrl/Meta+滚轮且未锁缩放时执行缩放）
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onWheel = (e: WheelEvent) => {
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
      const rect = canvas.getBoundingClientRect()
      const anchorScreen: Point = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
      const res = computeWheelViewportUpdate(viewportRef.current, {
        deltaX: e.deltaX,
        deltaY: e.deltaY,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        shiftKey: e.shiftKey,
        anchorScreen,
        zoomLocked: zoomLockedRef.current,
      })
      if (res.action === 'ignored') {
        showTemporaryHint('已锁缩放：点上方锁图标解锁，或用 + / - 按钮调节')
        return
      }
      applyViewport(res.viewport, true)
    }

    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [applyViewport, showTemporaryHint, isFullscreen])

  // 整块草稿本原生防拖动穿透隔离墙：覆盖内嵌栏/抽屉/全屏Portal任意部位，彻底杜绝拖到底层题目页或浏览器整页
  useEffect(() => {
    const roots = [containerRef.current, fullscreenOverlayRef.current].filter(
      (n): n is HTMLDivElement => Boolean(n)
    )
    if (roots.length === 0) return

    let touchStartX = 0
    let touchStartY = 0

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX
        touchStartY = e.touches[0].clientY
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      const target = e.target as Element | null
      const qEl = questionScrollRef.current
      const hScrollEl = target?.closest('[data-scratchpad-hscroll="true"]') as HTMLElement | null

      let zone: ScratchpadScrollZone = 'chrome'
      if (
        activePointersRef.current.size > 0 ||
        (canvasRef.current && target && canvasRef.current.contains(target)) ||
        (stageRef.current && target && stageRef.current.contains(target))
      ) {
        zone = 'canvas'
      } else if (qEl && target && qEl.contains(target)) {
        zone =
          questionAnnotateModeRef.current === 'draw' && !palmRejectRef.current
            ? 'question_draw'
            : 'question_scroll'
      } else if (hScrollEl) {
        zone = 'hscroll_toolbar'
      }

      const touch = e.touches[0]
      const deltaX = touch ? touch.clientX - touchStartX : 0
      const deltaY = touch ? touch.clientY - touchStartY : 0

      const shouldStop = shouldPreventScrollEscape({
        zone,
        touchCount: e.touches.length,
        deltaX,
        deltaY,
        scrollTop: qEl?.scrollTop ?? 0,
        scrollHeight: qEl?.scrollHeight ?? 0,
        clientHeight: qEl?.clientHeight ?? 0,
        scrollLeft: hScrollEl?.scrollLeft ?? 0,
        scrollWidth: hScrollEl?.scrollWidth ?? 0,
        clientWidth: hScrollEl?.clientWidth ?? 0,
      })

      if (shouldStop) {
        if (e.cancelable) e.preventDefault()
        e.stopPropagation()
      }
    }

    const onWheelTrap = (e: WheelEvent) => {
      if (e.defaultPrevented) return
      const target = e.target as Element | null
      const qEl = questionScrollRef.current
      if (qEl && target && qEl.contains(target)) {
        const absX = Math.abs(e.deltaX)
        const absY = Math.abs(e.deltaY)
        if (absX > absY) {
          if (e.cancelable) e.preventDefault()
          e.stopPropagation()
          return
        }
        const noScrollNeeded = qEl.scrollHeight <= qEl.clientHeight + 1
        const atTop = qEl.scrollTop <= 0 && e.deltaY < 0
        const atBottom = qEl.scrollTop + qEl.clientHeight >= qEl.scrollHeight - 1 && e.deltaY > 0
        if (noScrollNeeded || atTop || atBottom) {
          if (e.cancelable) e.preventDefault()
          e.stopPropagation()
        }
        return
      }

      // 工具栏、状态栏、边框或全屏背景上的滚轮全部截断，绝不滚走底层题目
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
    }

    const onGestureTrap = (e: Event) => {
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
    }

    for (const root of roots) {
      root.addEventListener('touchstart', onTouchStart, { passive: true })
      root.addEventListener('touchmove', onTouchMove, { passive: false })
      root.addEventListener('wheel', onWheelTrap, { passive: false })
      root.addEventListener('gesturestart', onGestureTrap, { passive: false })
      root.addEventListener('gesturechange', onGestureTrap, { passive: false })
    }

    return () => {
      for (const root of roots) {
        root.removeEventListener('touchstart', onTouchStart)
        root.removeEventListener('touchmove', onTouchMove)
        root.removeEventListener('wheel', onWheelTrap)
        root.removeEventListener('gesturestart', onGestureTrap)
        root.removeEventListener('gesturechange', onGestureTrap)
      }
    }
  }, [isFullscreen, showPreview, questionId])

  // 获取相对于 Canvas 的精准逻辑坐标（消除缩放/CSS 像素偏差造成的落笔偏移）
  const getScreenPoint = (clientX: number, clientY: number): Point => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return clientPointToCanvasLocal(
      clientX,
      clientY,
      rect,
      canvas.clientWidth || rect.width,
      canvas.clientHeight || rect.height
    )
  }

  // 指针按下
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    // 0. 屏蔽大面积手掌压屏误触
    if (isPalmTouchEvent(e.pointerType, e.width, e.height)) {
      return
    }

    // 若检测到手写笔（Apple Pencil / 电磁笔），自动切入手写笔优先防误触模式
    if (e.pointerType === 'pen') {
      activePenPointerIdRef.current = e.pointerId
      if (!palmRejectRef.current) {
        palmRejectRef.current = true
        setPalmRejectOnlyPen(true)
        showTemporaryHint('已自动开启「仅笔书写」防掌压误触')
      }
    }

    // 手写笔正在书写时，忽略额外手指或手掌触摸，防止打断笔画触发缩放
    if (
      activePenPointerIdRef.current !== null &&
      activePenPointerIdRef.current !== e.pointerId &&
      e.pointerType === 'touch'
    ) {
      return
    }

    try {
      canvas.setPointerCapture(e.pointerId)
    } catch {}

    const screenPt = getScreenPoint(e.clientX, e.clientY)
    activePointersRef.current.set(e.pointerId, {
      pt: screenPt,
      pointerType: e.pointerType,
      downAt: Date.now(),
      totalDist: 0,
    })

    // 1. 双指触摸（默认平滑平移画布；仅未锁缩放且超越死区时才允许捏合缩放）
    const touchEntries = Array.from(activePointersRef.current.entries()).filter(
      ([, info]) => info.pointerType === 'touch'
    )
    if (touchEntries.length >= 2 && activePenPointerIdRef.current === null) {
      activeStrokeRef.current = null
      lassoRectRef.current = null
      panStartRef.current = null
      selectionDragStartRef.current = null
      const p1 = touchEntries[0][1].pt
      const p2 = touchEntries[1][1].pt
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
      pointerModeRef.current = 'pinch'
      pinchWaitAllUpRef.current = true
      pinchStartRef.current = {
        dist: Math.max(10, dist),
        mid,
        vp: { ...viewportRef.current },
        zoomUnlocked: false,
      }
      scheduleRedraw()
      return
    }

    // 双指松手冷却期：防止残余单指瞬间误触落笔
    if (e.pointerType === 'touch' && (pinchWaitAllUpRef.current || Date.now() < pinchCooldownUntilRef.current)) {
      return
    }

    const worldPt = screenToWorld(screenPt, viewportRef.current)
    const isPanGesture =
      toolModeRef.current === 'pan' ||
      spacePressedRef.current ||
      e.button === 1 ||
      e.button === 2

    if (isPanGesture) {
      pointerModeRef.current = 'pan'
      panStartRef.current = { screen: screenPt, vp: { ...viewportRef.current } }
      return
    }

    // 开启「仅笔书写」时：单指触摸绝不落墨/误擦，防止手碰草稿纸留下杂线（双指仍可平移）
    if (palmRejectRef.current && e.pointerType === 'touch') {
      pointerModeRef.current = 'none'
      return
    }

    if (toolModeRef.current === 'eraser') {
      pointerModeRef.current = 'erase'
      eraseChangedRef.current = false
      const hitRadius = 12 / Math.max(0.25, viewportRef.current.zoom)
      const remaining = strokesRef.current.filter((s) => !hitTestStroke(s, worldPt, hitRadius))
      if (remaining.length !== strokesRef.current.length) {
        eraseChangedRef.current = true
        commitEdit(remaining, legacyImageRef.current, true)
      }
      return
    }

    if (toolModeRef.current === 'select') {
      const sel = selectedIdsRef.current
      if (sel.size > 0) {
        const selectedList = strokesRef.current.filter((s) => sel.has(s.id))
        const bounds = computeStrokesBounds(selectedList, 10 / Math.max(0.25, viewportRef.current.zoom))
        if (
          bounds &&
          worldPt.x >= bounds.minX &&
          worldPt.x <= bounds.maxX &&
          worldPt.y >= bounds.minY &&
          worldPt.y <= bounds.maxY
        ) {
          pointerModeRef.current = 'move_selection'
          selectionDragStartRef.current = {
            world: worldPt,
            snapshotStrokes: strokesRef.current,
          }
          return
        }
      }

      // 开始新拉框选区
      selectedIdsRef.current = new Set()
      setSelectedIds(new Set())
      pointerModeRef.current = 'lasso'
      lassoStartWorldRef.current = worldPt
      lassoRectRef.current = { minX: worldPt.x, minY: worldPt.y, maxX: worldPt.x, maxY: worldPt.y, width: 0, height: 0 }
      scheduleRedraw()
      return
    }

    // 默认画笔模式：线宽随缩放自适应（缩小时自动写更精细的小字）
    if (selectedIdsRef.current.size > 0) {
      selectedIdsRef.current = new Set()
      setSelectedIds(new Set())
    }
    pointerModeRef.current = 'draw'
    const isHL = currentColor.includes('rgba')
    const zoom = viewportRef.current.zoom > 0 ? viewportRef.current.zoom : 1
    const worldStrokeWidth = Number((strokeWidth / zoom).toFixed(2))
    activeStrokeRef.current = {
      id: makeStrokeId(),
      color: currentColor,
      width: worldStrokeWidth,
      ...(isHL ? { isHighlighter: true } : {}),
      points: [worldPt],
    }
    scheduleRedraw()
  }

  // 指针移动
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const screenPt = getScreenPoint(e.clientX, e.clientY)
    const prevInfo = activePointersRef.current.get(e.pointerId)
    if (prevInfo) {
      const step = Math.hypot(screenPt.x - prevInfo.pt.x, screenPt.y - prevInfo.pt.y)
      activePointersRef.current.set(e.pointerId, {
        ...prevInfo,
        pt: screenPt,
        totalDist: prevInfo.totalDist + step,
      })
    }

    if (pointerModeRef.current === 'pinch' && pinchStartRef.current) {
      const touchEntries = Array.from(activePointersRef.current.values()).filter(
        (info) => info.pointerType === 'touch'
      )
      if (touchEntries.length < 2) return
      const p1 = touchEntries[0].pt
      const p2 = touchEntries[1].pt
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y))
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
      const { dist: initDist, mid: initMid, vp: initVp, zoomUnlocked } = pinchStartRef.current

      let nextZoomUnlocked = zoomUnlocked && !zoomLockedRef.current
      if (!nextZoomUnlocked && shouldAcceptPinchZoom(initDist, dist, zoomLockedRef.current)) {
        nextZoomUnlocked = true
        pinchStartRef.current.zoomUnlocked = true
      } else if (zoomLockedRef.current && shouldAcceptPinchZoom(initDist, dist, false)) {
        showTemporaryHint('已锁缩放：仅双指平移，点上方锁图标可解锁捏合缩放')
      }

      if (nextZoomUnlocked) {
        const targetZoom = clampZoom(initVp.zoom * (dist / initDist))
        const worldMidAtStart = screenToWorld(initMid, initVp)
        applyViewport({
          x: mid.x - worldMidAtStart.x * targetZoom,
          y: mid.y - worldMidAtStart.y * targetZoom,
          zoom: targetZoom,
        })
      } else {
        applyViewport({
          x: initVp.x + (mid.x - initMid.x),
          y: initVp.y + (mid.y - initMid.y),
          zoom: initVp.zoom,
        })
      }
      return
    }

    if (pointerModeRef.current === 'none') return

    if (pointerModeRef.current === 'pan' && panStartRef.current) {
      const { screen: startScreen, vp: startVp } = panStartRef.current
      applyViewport({
        ...startVp,
        x: startVp.x + (screenPt.x - startScreen.x),
        y: startVp.y + (screenPt.y - startScreen.y),
      })
      return
    }

    const worldPt = screenToWorld(screenPt, viewportRef.current)

    if (pointerModeRef.current === 'erase') {
      const hitRadius = 12 / Math.max(0.25, viewportRef.current.zoom)
      const remaining = strokesRef.current.filter((s) => !hitTestStroke(s, worldPt, hitRadius))
      if (remaining.length !== strokesRef.current.length) {
        if (!eraseChangedRef.current) {
          eraseChangedRef.current = true
          commitEdit(remaining, legacyImageRef.current, true)
        } else {
          strokesRef.current = remaining
          setStrokes(remaining)
          emitDocChange(remaining, viewportRef.current, legacyImageRef.current)
          scheduleRedraw()
        }
      }
      return
    }

    if (pointerModeRef.current === 'lasso' && lassoStartWorldRef.current) {
      const st = lassoStartWorldRef.current
      const minX = Math.min(st.x, worldPt.x)
      const minY = Math.min(st.y, worldPt.y)
      const maxX = Math.max(st.x, worldPt.x)
      const maxY = Math.max(st.y, worldPt.y)
      lassoRectRef.current = {
        minX,
        minY,
        maxX,
        maxY,
        width: maxX - minX,
        height: maxY - minY,
      }
      scheduleRedraw()
      return
    }

    if (pointerModeRef.current === 'move_selection' && selectionDragStartRef.current) {
      const { world: startW, snapshotStrokes } = selectionDragStartRef.current
      const dx = worldPt.x - startW.x
      const dy = worldPt.y - startW.y
      const moved = translateStrokes(snapshotStrokes, dx, dy, selectedIdsRef.current)
      strokesRef.current = moved
      setStrokes(moved)
      scheduleRedraw()
      return
    }

    if (pointerModeRef.current === 'draw' && activeStrokeRef.current) {
      const pts = activeStrokeRef.current.points
      const last = pts[pts.length - 1]
      const minStep = 1.2 / Math.max(0.5, viewportRef.current.zoom)
      if (!last || Math.hypot(worldPt.x - last.x, worldPt.y - last.y) >= minStep) {
        pts.push(worldPt)
        scheduleRedraw()
      }
    }
  }

  // 指针抬起或系统取消
  const handlePointerEnd = (e: React.PointerEvent<HTMLCanvasElement>, isCancel = false) => {
    const info = activePointersRef.current.get(e.pointerId)
    activePointersRef.current.delete(e.pointerId)
    if (activePenPointerIdRef.current === e.pointerId) {
      activePenPointerIdRef.current = null
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {}

    if (activePointersRef.current.size === 0 && pinchWaitAllUpRef.current) {
      pinchWaitAllUpRef.current = false
      pinchCooldownUntilRef.current = Date.now() + 140
    }

    if (pointerModeRef.current === 'pinch') {
      if (activePointersRef.current.size < 2) {
        pinchStartRef.current = null
        pointerModeRef.current = 'none'
        emitDocChange(strokesRef.current, viewportRef.current, legacyImageRef.current)
      }
      return
    }

    if (pointerModeRef.current === 'pan') {
      panStartRef.current = null
      pointerModeRef.current = 'none'
      emitDocChange(strokesRef.current, viewportRef.current, legacyImageRef.current)
      return
    }

    if (pointerModeRef.current === 'lasso') {
      if (!isCancel && lassoRectRef.current && (lassoRectRef.current.width > 4 || lassoRectRef.current.height > 4)) {
        const hitIds = findStrokesInRect(strokesRef.current, lassoRectRef.current)
        selectedIdsRef.current = hitIds
        setSelectedIds(hitIds)
      }
      lassoRectRef.current = null
      lassoStartWorldRef.current = null
      pointerModeRef.current = 'none'
      scheduleRedraw()
      return
    }

    if (pointerModeRef.current === 'move_selection' && selectionDragStartRef.current) {
      const { snapshotStrokes } = selectionDragStartRef.current
      if (!isCancel && strokesRef.current !== snapshotStrokes) {
        // 撤销快照用移动前笔画
        setUndoStack((prev) => {
          const next = [...prev, { strokes: snapshotStrokes, questionStrokes: questionStrokesRef.current, legacyImage: legacyImageRef.current }]
          if (next.length > 40) next.shift()
          return next
        })
        setRedoStack([])
        emitDocChange(strokesRef.current, viewportRef.current, legacyImageRef.current)
      }
      selectionDragStartRef.current = null
      pointerModeRef.current = 'none'
      scheduleRedraw()
      return
    }

    if (pointerModeRef.current === 'draw' && activeStrokeRef.current) {
      const finished = activeStrokeRef.current
      activeStrokeRef.current = null
      pointerModeRef.current = 'none'

      // 防极短轻触废点或系统掌压取消：触屏轻点 <90ms 且移动 <3px 直接丢弃
      const elapsed = info ? Date.now() - info.downAt : 999
      const totalDist = info ? info.totalDist : 999
      const isAccidentalTap =
        (isCancel && e.pointerType === 'touch') ||
        (e.pointerType === 'touch' && elapsed < 90 && totalDist < 3)
      if (isAccidentalTap) {
        scheduleRedraw()
        return
      }

      commitEdit([...strokesRef.current, finished], legacyImageRef.current, true)
      return
    }

    pointerModeRef.current = 'none'
  }

  // 撤销
  const handleUndo = () => {
    if (undoStack.length === 0) return
    const nextUndo = [...undoStack]
    const prevEntry = nextUndo.pop()!
    setRedoStack((r) => [
      ...r,
      {
        strokes: strokesRef.current,
        questionStrokes: questionStrokesRef.current,
        legacyImage: legacyImageRef.current,
      },
    ])
    setUndoStack(nextUndo)
    strokesRef.current = prevEntry.strokes
    questionStrokesRef.current = prevEntry.questionStrokes
    legacyImageRef.current = prevEntry.legacyImage
    selectedIdsRef.current = new Set()
    setStrokes(prevEntry.strokes)
    setQuestionStrokes(prevEntry.questionStrokes)
    setSelectedIds(new Set())
    emitDocChange(prevEntry.strokes, viewportRef.current, prevEntry.legacyImage, prevEntry.questionStrokes)
    scheduleRedraw()
    scheduleQuestionRedraw()
  }

  // 重做
  const handleRedo = () => {
    if (redoStack.length === 0) return
    const nextRedo = [...redoStack]
    const redoEntry = nextRedo.pop()!
    setUndoStack((u) => [
      ...u,
      {
        strokes: strokesRef.current,
        questionStrokes: questionStrokesRef.current,
        legacyImage: legacyImageRef.current,
      },
    ])
    setRedoStack(nextRedo)
    strokesRef.current = redoEntry.strokes
    questionStrokesRef.current = redoEntry.questionStrokes
    legacyImageRef.current = redoEntry.legacyImage
    selectedIdsRef.current = new Set()
    setStrokes(redoEntry.strokes)
    setQuestionStrokes(redoEntry.questionStrokes)
    setSelectedIds(new Set())
    emitDocChange(redoEntry.strokes, viewportRef.current, redoEntry.legacyImage, redoEntry.questionStrokes)
    scheduleRedraw()
    scheduleQuestionRedraw()
  }

  // 清空整张草稿纸（两段防误触确认，支持同时清空下白板与原题批注）
  const handleClear = () => {
    if (
      strokesRef.current.length === 0 &&
      questionStrokesRef.current.length === 0 &&
      !legacyImageRef.current
    ) {
      return
    }
    if (!clearConfirmPending) {
      setClearConfirmPending(true)
      if (clearConfirmTimerRef.current) clearTimeout(clearConfirmTimerRef.current)
      clearConfirmTimerRef.current = setTimeout(() => setClearConfirmPending(false), 3000)
      return
    }
    if (clearConfirmTimerRef.current) clearTimeout(clearConfirmTimerRef.current)
    setClearConfirmPending(false)
    selectedIdsRef.current = new Set()
    setSelectedIds(new Set())
    legacyHtmlImgRef.current = null
    questionStrokesRef.current = []
    setQuestionStrokes([])
    commitEdit([], undefined, true)
    applyViewport({ x: 0, y: 0, zoom: 1 }, true)
    scheduleQuestionRedraw()
    onClear?.()
  }

  const handleClearQuestionOnly = () => {
    if (questionStrokesRef.current.length === 0) return
    commitQuestionEdit([], true)
  }

  // 原题批注画布事件（与下方演算纸共享笔色、粗细、橡皮、防误触及手写笔优先）
  const getQuestionPt = (clientX: number, clientY: number): Point => {
    const canvas = questionCanvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const logicalW = canvas.clientWidth || rect.width
    if (logicalW > 40 && questionBaseWidthRef.current <= 0) {
      questionBaseWidthRef.current = logicalW
    }
    return clientPointToCanvasLocal(
      clientX,
      clientY,
      rect,
      logicalW,
      canvas.clientHeight || rect.height
    )
  }

  const handleQuestionPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (questionAnnotateMode !== 'draw') return
    if (isPalmTouchEvent(e.pointerType, e.width, e.height)) return
    if (e.pointerType === 'pen') {
      questionActivePenIdRef.current = e.pointerId
      if (!palmRejectRef.current) {
        palmRejectRef.current = true
        setPalmRejectOnlyPen(true)
        showTemporaryHint('已自动开启「仅笔书写」防掌压误触')
      }
    }
    if (
      questionActivePenIdRef.current !== null &&
      questionActivePenIdRef.current !== e.pointerId &&
      e.pointerType === 'touch'
    ) {
      return
    }
    if (palmRejectRef.current && e.pointerType === 'touch') {
      return
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
    const pt = getQuestionPt(e.clientX, e.clientY)
    questionPointersRef.current.set(e.pointerId, {
      pt,
      pointerType: e.pointerType,
      downAt: Date.now(),
      totalDist: 0,
    })

    if (toolModeRef.current === 'eraser') {
      questionPointerModeRef.current = 'erase'
      const remaining = questionStrokesRef.current.filter((s) => !hitTestStroke(s, pt, 12))
      if (remaining.length !== questionStrokesRef.current.length) {
        commitQuestionEdit(remaining, true)
      }
      return
    }

    questionPointerModeRef.current = 'draw'
    const isHL = currentColor.includes('rgba')
    activeQuestionStrokeRef.current = {
      id: makeStrokeId(),
      color: currentColor,
      width: strokeWidth,
      ...(isHL ? { isHighlighter: true } : {}),
      points: [pt],
    }
    scheduleQuestionRedraw()
  }

  const handleQuestionPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getQuestionPt(e.clientX, e.clientY)
    const info = questionPointersRef.current.get(e.pointerId)
    if (info) {
      const step = Math.hypot(pt.x - info.pt.x, pt.y - info.pt.y)
      questionPointersRef.current.set(e.pointerId, { ...info, pt, totalDist: info.totalDist + step })
    }
    if (questionPointerModeRef.current === 'erase') {
      const remaining = questionStrokesRef.current.filter((s) => !hitTestStroke(s, pt, 12))
      if (remaining.length !== questionStrokesRef.current.length) {
        commitQuestionEdit(remaining, false)
      }
      return
    }
    if (questionPointerModeRef.current === 'draw' && activeQuestionStrokeRef.current) {
      const pts = activeQuestionStrokeRef.current.points
      const last = pts[pts.length - 1]
      if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.2) {
        pts.push(pt)
        scheduleQuestionRedraw()
      }
    }
  }

  const handleQuestionPointerEnd = (e: React.PointerEvent<HTMLCanvasElement>, isCancel = false) => {
    const info = questionPointersRef.current.get(e.pointerId)
    questionPointersRef.current.delete(e.pointerId)
    if (questionActivePenIdRef.current === e.pointerId) {
      questionActivePenIdRef.current = null
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {}

    if (questionPointerModeRef.current === 'draw' && activeQuestionStrokeRef.current) {
      const finished = activeQuestionStrokeRef.current
      activeQuestionStrokeRef.current = null
      questionPointerModeRef.current = 'none'
      const elapsed = info ? Date.now() - info.downAt : 999
      const totalDist = info ? info.totalDist : 999
      if ((isCancel && e.pointerType === 'touch') || (e.pointerType === 'touch' && elapsed < 90 && totalDist < 3)) {
        scheduleQuestionRedraw()
        return
      }
      commitQuestionEdit([...questionStrokesRef.current, finished], true)
      return
    }
    questionPointerModeRef.current = 'none'
  }

  // 原题区底部拖拽调节高度
  const handlePreviewResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPalmTouchEvent(e.pointerType, e.width, e.height)) return
    e.preventDefault()
    const startY = e.clientY
    const startH = previewExpanded ? Math.max(previewHeight, 340) : previewHeight
    setPreviewExpanded(false)
    const onMove = (ev: PointerEvent) => {
      if (Math.abs(ev.clientY - startY) < 4) return
      const maxAllow = isFullscreen && visualBox ? Math.max(240, Math.round(visualBox.height * 0.68)) : 520
      const nextH = Math.max(110, Math.min(maxAllow, Math.round(startH + (ev.clientY - startY))))
      setPreviewHeight(nextH)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  // 画面缩放（相对当前视窗中心）
  const handleZoomCamera = (factor: number) => {
    const centerScreen: Point = {
      x: stageSize.width / 2,
      y: stageSize.height / 2,
    }
    const nextVp = zoomViewportAtPoint(
      viewportRef.current,
      viewportRef.current.zoom * factor,
      centerScreen
    )
    applyViewport(nextVp, true)
  }

  // 还原绝对画面 1:1（100% 原始物理比例）
  const handleAbsoluteReset = () => {
    const centerScreen: Point = {
      x: stageSize.width / 2,
      y: stageSize.height / 2,
    }
    if (Math.abs(viewportRef.current.zoom - 1) > 0.01) {
      const nextVp = zoomViewportAtPoint(viewportRef.current, 1, centerScreen)
      applyViewport(nextVp, true)
    } else {
      applyViewport({ x: 0, y: 0, zoom: 1 }, true)
    }
  }

  // 相对全景适配（把全部笔迹收进当前画幅展示）
  const handleFitView = () => {
    if (strokesRef.current.length === 0) {
      applyViewport({ x: 0, y: 0, zoom: 1 }, true)
      return
    }
    const fitVp = computeFitViewport(
      strokesRef.current,
      stageSize.width,
      stageSize.height,
      26
    )
    applyViewport(fitVp, true)
  }

  // 真实缩放已写字迹（优先缩放框选内容，若无选区则整体等比缩放全稿文字）
  const handleScaleContent = (factor: number) => {
    if (strokesRef.current.length === 0) return
    const targetIds = selectedIdsRef.current.size > 0 ? selectedIdsRef.current : undefined
    const nextStrokes = scaleStrokes(strokesRef.current, factor, targetIds)
    commitEdit(nextStrokes, legacyImageRef.current, true)
  }

  // 删除当前框选区域笔画
  const handleDeleteSelection = () => {
    if (selectedIdsRef.current.size === 0) return
    const remaining = strokesRef.current.filter((s) => !selectedIdsRef.current.has(s.id))
    selectedIdsRef.current = new Set()
    setSelectedIds(new Set())
    commitEdit(remaining, legacyImageRef.current, true)
  }

  // 向下延展空白草稿区（上移画幅 65%，立刻腾出下方演草纸）
  const handleExtendDown = () => {
    const vp = viewportRef.current
    const shift = Math.max(120, Math.round(stageSize.height * 0.65))
    applyViewport({ ...vp, y: vp.y - shift }, true)
  }

  // 底部拖拽高度调节（非全屏卡片高度 260px ~ 760px，屏蔽掌压及微小抖动）
  const handleHeightResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPalmTouchEvent(e.pointerType, e.width, e.height)) return
    e.preventDefault()
    const startY = e.clientY
    const startH = panelHeight
    const onMove = (ev: PointerEvent) => {
      if (Math.abs(ev.clientY - startY) < 6) return
      const nextH = Math.max(260, Math.min(760, Math.round(startH + (ev.clientY - startY))))
      setPanelHeight(nextH)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  // 导出高清完整手稿 PNG（自动包含全部笔迹边界）
  const handleDownload = () => {
    const allStrokes = strokesRef.current
    const legImg = legacyHtmlImgRef.current
    let bounds = computeStrokesBounds(allStrokes, 36)

    if (!bounds && legImg && legImg.naturalWidth > 0) {
      const w = Math.min(480, Math.max(300, legImg.naturalWidth))
      const h = (legImg.naturalHeight / legImg.naturalWidth) * w
      bounds = { minX: -20, minY: -20, maxX: w + 20, maxY: h + 20, width: w + 40, height: h + 40 }
    }
    if (!bounds) {
      bounds = { minX: 0, minY: 0, maxX: stageSize.width, maxY: stageSize.height, width: stageSize.width, height: stageSize.height }
    }

    const scale = Math.min(2, Math.max(1, 2200 / Math.max(bounds.width, bounds.height)))
    const exportCanvas = document.createElement('canvas')
    exportCanvas.width = Math.max(200, Math.round(bounds.width * scale))
    exportCanvas.height = Math.max(200, Math.round(bounds.height * scale))
    const ctx = exportCanvas.getContext('2d')
    if (!ctx) return

    ctx.scale(scale, scale)
    ctx.fillStyle = showGridRef.current ? '#f8fafc' : '#ffffff'
    ctx.fillRect(0, 0, bounds.width, bounds.height)

    ctx.save()
    ctx.translate(-bounds.minX, -bounds.minY)

    if (showGridRef.current) {
      const step = 24
      ctx.fillStyle = '#cbd5e1'
      ctx.beginPath()
      const sx = Math.floor(bounds.minX / step) * step
      const sy = Math.floor(bounds.minY / step) * step
      for (let gx = sx; gx <= bounds.maxX; gx += step) {
        for (let gy = sy; gy <= bounds.maxY; gy += step) {
          ctx.moveTo(gx + 1.1, gy)
          ctx.arc(gx, gy, 1.1, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    }

    if (legImg && legImg.complete && legImg.naturalWidth > 0) {
      const w = Math.min(480, Math.max(300, legImg.naturalWidth / (window.devicePixelRatio || 1)))
      const h = (legImg.naturalHeight / legImg.naturalWidth) * w
      ctx.drawImage(legImg, 0, 0, w, h)
    }

    for (const s of allStrokes) {
      drawSmoothStroke(ctx, s, 1, false)
    }
    ctx.restore()

    const link = document.createElement('a')
    link.download = `考研演算草稿_第${questionIndex + 1}题.png`
    link.href = exportCanvas.toDataURL('image/png')
    link.click()
  }

  // 计算选区悬浮操作栏在视口中的安全定位
  const selectionFloatingPos = useMemo(() => {
    if (selectedIds.size === 0) return null
    const selectedList = strokes.filter((s) => selectedIds.has(s.id))
    const bounds = computeStrokesBounds(selectedList, 8 / Math.max(0.25, viewport.zoom))
    if (!bounds) return null
    const topLeft = worldToScreen({ x: bounds.minX, y: bounds.minY }, viewport)
    const bottomRight = worldToScreen({ x: bounds.maxX, y: bounds.maxY }, viewport)
    const cx = (topLeft.x + bottomRight.x) / 2
    const safeLeft = Math.max(115, Math.min(stageSize.width - 115, cx))
    const safeTop = topLeft.y > 46 ? topLeft.y - 38 : Math.min(stageSize.height - 40, bottomRight.y + 8)
    return { left: safeLeft, top: Math.max(8, safeTop) }
  }, [selectedIds, strokes, viewport, stageSize])

  const zoomPercent = Math.round(viewport.zoom * 100)
  const effectiveCursor =
    spacePressed || toolMode === 'pan'
      ? 'cursor-grab active:cursor-grabbing'
      : toolMode === 'eraser'
        ? 'cursor-cell'
        : toolMode === 'select'
          ? 'cursor-default'
          : 'cursor-crosshair'

  const resolvedPreviewHeight = isFullscreen
    ? previewExpanded
      ? Math.max(260, Math.round((visualBox?.height || 760) * 0.62))
      : Math.min(previewHeight, Math.max(180, Math.round((visualBox?.height || 760) * 0.45)))
    : fillContainer
      ? previewExpanded
        ? Math.max(220, Math.round((stageSize.height || 380) * 0.56))
        : Math.min(previewHeight, 210)
      : previewExpanded
        ? 420
        : previewHeight

  const isExpandedFill = isFullscreen || fillContainer

  const boardContent = (
    <div
      ref={containerRef}
      tabIndex={-1}
      className={`relative flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden outline-none overscroll-none touch-none ${
        isExpandedFill ? 'w-full h-full min-h-0 min-w-0' : ''
      } ${isFullscreen ? 'shadow-2xl border-slate-300' : ''} ${className}`}
    >
      {/* 顶部第 1 排：左侧可横滑工具栏 + 右侧永远固定可见的操作组（永不因页面缩放挤出屏幕） */}
      <div className="shrink-0 flex items-center justify-between gap-1.5 px-2 py-1.5 bg-slate-50/95 border-b border-slate-200/80 text-xs select-none min-w-0 touch-none overscroll-none">
        <div
          data-scratchpad-hscroll="true"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1 overscroll-x-contain touch-pan-x"
        >
          <button
            type="button"
            onClick={() => setToolMode('pen')}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer shrink-0 ${
              toolMode === 'pen'
                ? 'bg-white border-indigo-300 shadow-xs text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            title="钢笔书写（线宽随画面缩放自适应）"
          >
            <PenTool className="w-3.5 h-3.5" />
          </button>

          {/* 4色笔 */}
          <div className="flex items-center gap-1 px-1 py-0.5 rounded-lg bg-white/90 border border-slate-200/70 shrink-0">
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c.color}
                type="button"
                onClick={() => {
                  setCurrentColor(c.color)
                  setToolMode('pen')
                }}
                className={`w-3.5 h-3.5 rounded-full transition-transform cursor-pointer ${c.iconBg} ${
                  toolMode === 'pen' && currentColor === c.color
                    ? 'ring-2 ring-indigo-500 ring-offset-1 scale-110'
                    : 'opacity-70 hover:opacity-100 hover:scale-105'
                }`}
                title={c.label}
              />
            ))}
          </div>

          {/* 笔触粗细 */}
          <div className="flex items-center gap-0.5 px-0.5 py-0.5 rounded-lg bg-white/90 border border-slate-200/70 shrink-0">
            {STROKE_WIDTHS.map((s) => (
              <button
                key={s.width}
                type="button"
                onClick={() => {
                  setStrokeWidth(s.width)
                  setToolMode('pen')
                }}
                className={`px-1.5 py-0.5 text-[10px] rounded font-medium transition-colors cursor-pointer ${
                  toolMode === 'pen' && strokeWidth === s.width
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setToolMode('eraser')}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer shrink-0 ${
              toolMode === 'eraser'
                ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-xs font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            title="矢量橡皮擦（按笔画精准擦除）"
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setToolMode('select')}
            className={`px-1.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
              toolMode === 'select'
                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            title="框选局部字迹：可自由拖动位置、单独缩小/放大或删除"
          >
            <BoxSelect className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">框选</span>
          </button>

          <button
            type="button"
            onClick={() => setToolMode('pan')}
            className={`px-1.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
              toolMode === 'pan' || spacePressed
                ? 'bg-amber-50 border-amber-300 text-amber-700 shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            title="抓手拖拽移动画布（快捷键：按住空格拖动或双指滑屏）"
          >
            <Hand className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">抓手</span>
          </button>
        </div>

        {/* 右侧编辑组：永远锁定可见（shrink-0），绝不被挤出屏幕 */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white transition-all cursor-pointer"
            title="撤销"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white transition-all cursor-pointer"
            title="重做"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            className={`rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
              clearConfirmPending
                ? 'px-2 py-1 bg-rose-600 border-rose-600 text-white text-[11px] font-bold shadow-xs'
                : 'p-1.5 text-rose-600 hover:bg-rose-50 border-transparent hover:border-rose-200'
            }`}
            title={clearConfirmPending ? '再次点击确认清空本题草稿' : '清空本题草稿'}
          >
            <Trash2 className="w-3.5 h-3.5" />
            {clearConfirmPending && <span>确认清空?</span>}
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className={`rounded-lg border transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
              isFullscreen
                ? 'px-2 py-1 bg-indigo-600 border-indigo-600 text-white shadow-xs'
                : 'p-1.5 border-transparent text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
            title={isFullscreen ? '退出全屏演草纸 (Esc)' : '全屏演草纸'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {isFullscreen && <span>收起</span>}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                if (isFullscreen) setIsFullscreen(false)
                onClose()
              }}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer shrink-0"
              title="关闭草稿面板"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 顶部第 2 排：双轨缩放控制栏（支持横向滑动防止小屏撑爆） */}
      <div className="shrink-0 flex items-center justify-between gap-1.5 px-2 py-1 bg-white border-b border-slate-200/75 text-[11px] select-none min-w-0 touch-none overscroll-none">
        <div
          data-scratchpad-hscroll="true"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1 overscroll-x-contain touch-pan-x"
        >
          {/* 画面视口缩放（支持绝对 1:1 与相对全稿适配） */}
          <div
            className="inline-flex items-center rounded-lg bg-slate-100/90 border border-slate-200/70 p-0.5"
            title="草稿纸画面放大缩小（点击中间百分比恢复绝对 1:1 原比例）"
          >
            <button
              type="button"
              onClick={() => handleZoomCamera(0.84)}
              disabled={viewport.zoom <= MIN_ZOOM + 0.01}
              className="p-1 rounded hover:bg-white text-slate-600 disabled:opacity-35 cursor-pointer"
              title="缩小草稿纸画面（相对视野变广）"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={handleAbsoluteReset}
              className={`px-1.5 py-0.5 rounded font-mono font-bold transition-colors cursor-pointer ${
                Math.abs(viewport.zoom - 1) <= 0.01
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-700 hover:bg-white'
              }`}
              title="点击切换到绝对 1:1 原始比例画面 (100%)"
            >
              {zoomPercent}%
            </button>
            <button
              type="button"
              onClick={() => handleZoomCamera(1.19)}
              disabled={viewport.zoom >= MAX_ZOOM - 0.01}
              className="p-1 rounded hover:bg-white text-slate-600 disabled:opacity-35 cursor-pointer"
              title="放大草稿纸画面（精写公式细节）"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={handleFitView}
              className="ml-0.5 px-1.5 py-0.5 rounded hover:bg-white text-slate-600 hover:text-indigo-700 font-semibold flex items-center gap-0.5 cursor-pointer"
              title="相对全景画面：将已写全部笔迹等比缩放到当前画幅居中展示"
            >
              <Scan className="w-3 h-3" />
              <span>全景</span>
            </button>
          </div>

          {/* 已写字迹大小缩放 */}
          <div className="inline-flex items-center rounded-lg bg-indigo-50/70 border border-indigo-200/70 p-0.5">
            <button
              type="button"
              onClick={() => handleScaleContent(0.85)}
              disabled={strokes.length === 0}
              className="px-1.5 py-0.5 rounded hover:bg-white text-indigo-700 font-bold disabled:opacity-35 cursor-pointer"
              title={
                selectedIds.size > 0
                  ? '把当前框选的字缩小 15%'
                  : '把草稿纸里写的字整体缩小 15%，腾出空白演算空间'
              }
            >
              字-
            </button>
            <button
              type="button"
              onClick={() => handleScaleContent(1.18)}
              disabled={strokes.length === 0}
              className="px-1.5 py-0.5 rounded hover:bg-white text-indigo-700 font-bold disabled:opacity-35 cursor-pointer"
              title={selectedIds.size > 0 ? '把当前框选的字放大 18%' : '把草稿纸里写的字整体放大 18%'}
            >
              字+
            </button>
          </div>

          {/* 锁缩放 & 防误触开关 */}
          <button
            type="button"
            onClick={() => setZoomLocked((v) => !v)}
            className={`px-1.5 py-0.5 rounded-lg border font-semibold flex items-center gap-0.5 transition-all cursor-pointer ${
              zoomLocked
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title={
              zoomLocked
                ? '已锁定手势/滚轮缩放（彻底防误缩放，仍可用 +/- 按钮或双指平移）；点击可解锁'
                : '手势缩放已解锁（支持 Ctrl+滚轮 或 双指明显捏合缩放）；点击可重新锁定'
            }
          >
            {zoomLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            <span>{zoomLocked ? '已锁缩放' : '可捏合'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPalmRejectOnlyPen((v) => !v)}
            className={`px-1.5 py-0.5 rounded-lg border font-semibold flex items-center gap-0.5 transition-all cursor-pointer ${
              palmRejectOnlyPen
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title={
              palmRejectOnlyPen
                ? '已开启仅笔书写（手指/手掌碰屏不落墨，仅双指可平移）；点击恢复指触书写'
                : '开启防误触：仅手写笔/鼠标落墨，手指碰屏不误画'
            }
          >
            <PenTool className="w-3 h-3" />
            <span>{palmRejectOnlyPen ? '仅笔防误触' : '指触可写'}</span>
          </button>

          {/* 向下延展空白演草区 */}
          <button
            type="button"
            onClick={handleExtendDown}
            className="px-1.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-slate-700 font-semibold flex items-center gap-0.5 cursor-pointer transition-colors"
            title="向下延展一张空白草稿纸继续演算"
          >
            <ArrowDownToLine className="w-3 h-3 text-emerald-600" />
            <span>下延</span>
          </button>
        </div>

        {/* 右侧原题与网格开关 */}
        <div className="flex items-center gap-1">
          {questionPreview && (
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className={`px-1.5 py-0.5 rounded-lg border font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                showPreview
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
              title={showPreview ? '收起原题对照' : '展开原题对照'}
            >
              <BookOpen className="w-3 h-3" />
              <span>{showPreview ? '隐藏原题' : '看原题'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`p-1 rounded-lg border transition-all cursor-pointer ${
              showGrid
                ? 'bg-white border-slate-300 text-indigo-600 shadow-2xs'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
            title={showGrid ? '关闭方格点阵' : '开启方格点阵'}
          >
            <Grid className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 清晰原题速览与直接在原题上涂画批注区 */}
      {questionPreview && showPreview && (
        <div className="shrink-0 flex flex-col border-b border-slate-200 bg-white">
          <div
            data-touch-lock="true"
            className="flex flex-wrap items-center justify-between gap-1.5 px-2.5 py-1 bg-indigo-50/60 border-b border-indigo-100 text-[11px] select-none touch-none overscroll-none"
          >
            <div className="flex items-center gap-1">
              <div className="inline-flex rounded-lg bg-white border border-indigo-200/80 p-0.5">
                <button
                  type="button"
                  onClick={() => setQuestionAnnotateMode('draw')}
                  className={`px-2 py-0.5 rounded font-semibold transition-all cursor-pointer ${
                    questionAnnotateMode === 'draw'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="直接在原题字面和配图上进行手写批注、画辅助线、圈重点"
                >
                  ✏️ 题面直接写
                </button>
                <button
                  type="button"
                  onClick={() => setQuestionAnnotateMode('scroll')}
                  className={`px-2 py-0.5 rounded font-semibold transition-all cursor-pointer ${
                    questionAnnotateMode === 'scroll'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="滚动长题或点击配图放大看细节（批注已安全保留）"
                >
                  📖 滚动/看图
                </button>
              </div>
              {questionStrokes.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearQuestionOnly}
                  className="px-2 py-0.5 rounded-lg border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 font-semibold cursor-pointer"
                  title="仅清除原题面上的标注，下方演草纸内容完整保留"
                >
                  清题面标注 ({questionStrokes.length})
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setPreviewExpanded((v) => !v)}
              className="px-2 py-0.5 rounded-lg border border-indigo-200/80 bg-white text-indigo-700 hover:bg-indigo-50 font-semibold cursor-pointer"
              title={previewExpanded ? '还原原题区域高度' : '展开原题高度，便于完整看图和读长题'}
            >
              {previewExpanded ? '收起题面' : '展开大题面'}
            </button>
          </div>

          <div
            ref={questionScrollRef}
            className="relative overflow-y-auto overscroll-contain text-slate-900 shadow-2xs"
            style={{
              height: `${resolvedPreviewHeight}px`,
              touchAction: questionAnnotateMode === 'draw' && !palmRejectOnlyPen ? 'none' : 'pan-y',
            }}
          >
            <div
              ref={questionInnerRef}
              onLoadCapture={() => syncQuestionCanvasResolution()}
              className="relative min-h-full px-3.5 py-2.5 select-text"
            >
              {questionPreview}
              <canvas
                ref={questionCanvasRef}
                onPointerDown={handleQuestionPointerDown}
                onPointerMove={handleQuestionPointerMove}
                onPointerUp={(e) => handleQuestionPointerEnd(e, false)}
                onPointerCancel={(e) => handleQuestionPointerEnd(e, true)}
                onContextMenu={(e) => e.preventDefault()}
                className={`absolute inset-0 z-10 ${
                  questionAnnotateMode === 'draw'
                    ? toolMode === 'eraser'
                      ? 'cursor-cell'
                      : 'cursor-crosshair'
                    : 'pointer-events-none'
                }`}
                style={{
                  touchAction:
                    questionAnnotateMode === 'scroll' || palmRejectOnlyPen ? 'pan-y' : 'none',
                }}
              />
            </div>
          </div>

          <div
            onPointerDown={handlePreviewResizeStart}
            className="h-3 bg-indigo-50/40 hover:bg-indigo-100/80 border-t border-indigo-100 flex items-center justify-center cursor-ns-resize transition-colors select-none touch-none"
            title="上下拖拽自由调节原题对照区高度"
          >
            <GripHorizontal className="w-4 h-3 text-indigo-400" />
          </div>
        </div>
      )}

      {/* 无界矢量演算视窗 */}
      <div
        ref={stageRef}
        data-touch-lock="true"
        className={`relative w-full overflow-hidden select-none touch-none overscroll-none ${
          isExpandedFill ? 'flex-1 min-h-[160px]' : ''
        }`}
        style={isExpandedFill ? undefined : { height: `${panelHeight}px` }}
      >
        <canvas
          ref={canvasRef}
          data-touch-lock="true"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => handlePointerEnd(e, false)}
          onPointerCancel={(e) => handlePointerEnd(e, true)}
          onContextMenu={(e) => e.preventDefault()}
          className={`absolute inset-0 touch-none overscroll-none ${effectiveCursor}`}
          style={{ touchAction: 'none' }}
        />

        {lockedHint && (
          <div className="absolute left-1/2 top-2 -translate-x-1/2 z-10 pointer-events-none px-2.5 py-1 rounded-full bg-slate-900/85 text-white text-[11px] font-medium shadow-md">
            {lockedHint}
          </div>
        )}

        {/* 框选局部悬浮操作条 */}
        {selectionFloatingPos && (
          <div
            className="absolute z-10 -translate-x-1/2 flex items-center gap-1 px-1.5 py-1 rounded-xl bg-slate-900/92 text-white text-[11px] font-semibold shadow-lg backdrop-blur-xs border border-white/15"
            style={{ left: selectionFloatingPos.left, top: selectionFloatingPos.top }}
          >
            <button
              type="button"
              onClick={() => handleScaleContent(0.82)}
              className="px-1.5 py-0.5 rounded hover:bg-white/15 cursor-pointer"
              title="将框选区域字迹缩小"
            >
              字缩小
            </button>
            <button
              type="button"
              onClick={() => handleScaleContent(1.2)}
              className="px-1.5 py-0.5 rounded hover:bg-white/15 cursor-pointer"
              title="将框选区域字迹放大"
            >
              字放大
            </button>
            <button
              type="button"
              onClick={handleDeleteSelection}
              className="px-1.5 py-0.5 rounded text-rose-300 hover:bg-rose-500/25 cursor-pointer"
              title="删除选区笔画"
            >
              删除
            </button>
            <button
              type="button"
              onClick={() => {
                selectedIdsRef.current = new Set()
                setSelectedIds(new Set())
                scheduleRedraw()
              }}
              className="p-0.5 rounded text-emerald-300 hover:bg-white/15 cursor-pointer"
              title="完成选区编辑"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* 右下角视口坐标与操作提示 */}
        <div className="absolute right-2.5 bottom-1.5 pointer-events-none text-[10px] text-slate-400 font-mono select-none bg-white/75 px-1.5 py-0.5 rounded border border-slate-200/60">
          {Math.abs(viewport.zoom - 1) <= 0.01 ? '1:1 绝对' : `${zoomPercent}% 相对`} ·{' '}
          {zoomLocked ? '已锁缩放·滚轮翻纸' : 'Ctrl+滚轮/双指缩放'}
          {palmRejectOnlyPen ? ' · 仅笔' : ''} · 第 {questionIndex + 1} 题
        </div>
      </div>

      {/* 独立/小卡片模式下可拖拽伸展视窗高度把手（全屏或填满抽屉时不展示，避免溢出容器） */}
      {!isExpandedFill && (
        <div
          onPointerDown={handleHeightResizeStart}
          className="h-3 bg-slate-50 hover:bg-indigo-50/70 border-t border-slate-200/70 flex items-center justify-center cursor-ns-resize transition-colors select-none touch-none"
          title="上下拖拽延长草稿纸高度"
        >
          <GripHorizontal className="w-4 h-3 text-slate-400" />
        </div>
      )}

      {/* 底部微型状态栏 */}
      <div
        data-touch-lock="true"
        className="px-2.5 py-1.5 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 select-none touch-none overscroll-none"
      >
        <span className="truncate">
          {toolMode === 'select'
            ? '拉框选中公式可移动或单独缩小 · 空白处按住空格可拖动延展'
            : `无界演算纸 (${strokes.length} 笔) · 支持写字后一键「字-」缩小腾空位`}
        </span>
        <button
          type="button"
          onClick={handleDownload}
          className="hover:text-slate-700 flex items-center gap-1 cursor-pointer shrink-0 ml-2 font-medium"
          title="导出高清完整演算手稿"
        >
          <Download className="w-3 h-3" />
          <span>保存手稿</span>
        </button>
      </div>
    </div>
  )

  if (isFullscreen && typeof document !== 'undefined') {
    return createPortal(
      <div
        ref={fullscreenOverlayRef}
        data-touch-lock="true"
        className="fixed z-[70] bg-slate-950/60 backdrop-blur-xs p-1.5 sm:p-3 overflow-hidden overscroll-none touch-none"
        style={
          visualBox && !visualBox.useInsetZero
            ? {
                top: `${visualBox.top}px`,
                left: `${visualBox.left}px`,
                width: `${visualBox.width}px`,
                height: `${visualBox.height}px`,
              }
            : { inset: 0, width: '100%', height: '100dvh' }
        }
      >
        {boardContent}
      </div>,
      document.body
    )
  }

  return boardContent
}

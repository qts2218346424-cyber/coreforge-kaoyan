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
  type Point,
  type ScratchpadStroke,
  type ScratchpadViewport,
  type ScratchpadBounds,
} from '../utils/scratchpadGeometry'

export interface DoodleScratchpadCanvasProps {
  questionId: string
  questionIndex: number
  initialDataUrl?: string
  defaultHeight?: number
  questionPreview?: React.ReactNode
  defaultShowPreview?: boolean
  onChange?: (dataUrl: string) => void
  onClear?: () => void
  className?: string
}

type PenColor = '#0f172a' | '#2563eb' | '#dc2626' | 'rgba(234, 179, 8, 0.55)'
type ToolMode = 'pen' | 'eraser' | 'select' | 'pan'

interface HistoryEntry {
  strokes: ScratchpadStroke[]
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
  onChange,
  onClear,
  className = '',
}: DoodleScratchpadCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // 核心绘图与工具状态
  const [toolMode, setToolMode] = useState<ToolMode>('pen')
  const [spacePressed, setSpacePressed] = useState(false)
  const [currentColor, setCurrentColor] = useState<PenColor>('#0f172a')
  const [strokeWidth, setStrokeWidth] = useState<number>(3)
  const [showGrid, setShowGrid] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showPreview, setShowPreview] = useState<boolean>(defaultShowPreview)
  const [panelHeight, setPanelHeight] = useState<number>(defaultHeight)

  // 无界矢量数据状态
  const [strokes, setStrokes] = useState<ScratchpadStroke[]>([])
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
  const viewportRef = useRef<ScratchpadViewport>({ x: 0, y: 0, zoom: 1 })
  const legacyImageRef = useRef<string | undefined>(undefined)
  const legacyHtmlImgRef = useRef<HTMLImageElement | null>(null)
  const selectedIdsRef = useRef<Set<string>>(new Set())
  const activeStrokeRef = useRef<ScratchpadStroke | null>(null)
  const lassoRectRef = useRef<ScratchpadBounds | null>(null)
  const toolModeRef = useRef<ToolMode>('pen')
  const spacePressedRef = useRef<boolean>(false)
  const showGridRef = useRef<boolean>(true)

  const lastEmittedRef = useRef<string | undefined>(undefined)
  const lastQuestionIdRef = useRef<string>('')
  const rafIdRef = useRef<number | null>(null)

  // 指针交互控制（单指绘写 / 框选 / 平移 / 橡皮 / 双指捏合）
  const activePointersRef = useRef<Map<number, Point>>(new Map())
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
  } | null>(null)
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
    }
  }, [])

  // 同步外部文档持久化输出
  const emitDocChange = useCallback(
    (
      nextStrokes: ScratchpadStroke[],
      nextVp: ScratchpadViewport,
      nextLegacy?: string
    ) => {
      const serialized = serializeScratchpadDoc({
        version: 2,
        strokes: nextStrokes,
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
      emitDocChange(nextStrokes, viewportRef.current, nextLegacy)
      scheduleRedraw()
    },
    [emitDocChange, scheduleRedraw]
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
      if (persist && (strokesRef.current.length > 0 || legacyImageRef.current)) {
        emitDocChange(strokesRef.current, clamped, legacyImageRef.current)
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
    viewportRef.current = doc.viewport
    legacyImageRef.current = doc.legacyImage
    selectedIdsRef.current = new Set()
    activeStrokeRef.current = null
    lassoRectRef.current = null

    setStrokes(doc.strokes)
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
  }, [questionId, initialDataUrl, scheduleRedraw])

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
  }, [syncCanvasResolution, isFullscreen, showPreview, panelHeight])

  // 键盘空格抓手快捷键
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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
  }, [])

  // 原生滚轮缩放（支持普通滚轮 / Ctrl+滚轮 / 触控板捏合，阻止外层页面滚动）
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const rect = canvas.getBoundingClientRect()
      const anchorScreen: Point = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }

      if (e.shiftKey && !e.ctrlKey && !e.metaKey) {
        // Shift + 滚轮横向延展画布
        const vp = viewportRef.current
        applyViewport({ ...vp, x: vp.x - e.deltaY * 0.8 }, true)
        return
      }

      // 缩放画布（锚定光标）
      const delta = e.deltaY
      const scaleFactor = delta < 0 ? 1.1 : 0.9
      const nextVp = zoomViewportAtPoint(
        viewportRef.current,
        viewportRef.current.zoom * scaleFactor,
        anchorScreen
      )
      applyViewport(nextVp, true)
    }

    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [applyViewport])

  // 获取相对于 Canvas 的屏幕坐标
  const getScreenPoint = (clientX: number, clientY: number): Point => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  // 指针按下
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      canvas.setPointerCapture(e.pointerId)
    } catch {}

    const screenPt = getScreenPoint(e.clientX, e.clientY)
    activePointersRef.current.set(e.pointerId, screenPt)

    // 1. 双指捏合缩放 + 双指平移（优先触发并中止误触单指笔画）
    if (activePointersRef.current.size >= 2) {
      activeStrokeRef.current = null
      lassoRectRef.current = null
      const pts = Array.from(activePointersRef.current.values())
      const p1 = pts[0]
      const p2 = pts[1]
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
      pointerModeRef.current = 'pinch'
      pinchStartRef.current = {
        dist: Math.max(10, dist),
        mid,
        vp: { ...viewportRef.current },
      }
      scheduleRedraw()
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
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, screenPt)
    }

    if (pointerModeRef.current === 'pinch' && activePointersRef.current.size >= 2 && pinchStartRef.current) {
      const pts = Array.from(activePointersRef.current.values())
      const p1 = pts[0]
      const p2 = pts[1]
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y))
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
      const { dist: initDist, mid: initMid, vp: initVp } = pinchStartRef.current

      const targetZoom = clampZoom(initVp.zoom * (dist / initDist))
      const worldMidAtStart = screenToWorld(initMid, initVp)
      applyViewport({
        x: mid.x - worldMidAtStart.x * targetZoom,
        y: mid.y - worldMidAtStart.y * targetZoom,
        zoom: targetZoom,
      })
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

  // 指针抬起
  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    activePointersRef.current.delete(e.pointerId)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {}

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
      if (lassoRectRef.current && (lassoRectRef.current.width > 4 || lassoRectRef.current.height > 4)) {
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
      if (strokesRef.current !== snapshotStrokes) {
        // 撤销快照用移动前笔画
        setUndoStack((prev) => {
          const next = [...prev, { strokes: snapshotStrokes, legacyImage: legacyImageRef.current }]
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
      { strokes: strokesRef.current, legacyImage: legacyImageRef.current },
    ])
    setUndoStack(nextUndo)
    strokesRef.current = prevEntry.strokes
    legacyImageRef.current = prevEntry.legacyImage
    selectedIdsRef.current = new Set()
    setStrokes(prevEntry.strokes)
    setSelectedIds(new Set())
    emitDocChange(prevEntry.strokes, viewportRef.current, prevEntry.legacyImage)
    scheduleRedraw()
  }

  // 重做
  const handleRedo = () => {
    if (redoStack.length === 0) return
    const nextRedo = [...redoStack]
    const redoEntry = nextRedo.pop()!
    setUndoStack((u) => [
      ...u,
      { strokes: strokesRef.current, legacyImage: legacyImageRef.current },
    ])
    setRedoStack(nextRedo)
    strokesRef.current = redoEntry.strokes
    legacyImageRef.current = redoEntry.legacyImage
    selectedIdsRef.current = new Set()
    setStrokes(redoEntry.strokes)
    setSelectedIds(new Set())
    emitDocChange(redoEntry.strokes, viewportRef.current, redoEntry.legacyImage)
    scheduleRedraw()
  }

  // 清空整张草稿纸
  const handleClear = () => {
    if (strokesRef.current.length === 0 && !legacyImageRef.current) return
    selectedIdsRef.current = new Set()
    setSelectedIds(new Set())
    legacyHtmlImgRef.current = null
    commitEdit([], undefined, true)
    applyViewport({ x: 0, y: 0, zoom: 1 }, true)
    onClear?.()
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

  // 底部拖拽高度调节（非全屏卡片高度 260px ~ 760px）
  const handleHeightResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    const startY = e.clientY
    const startH = panelHeight
    const onMove = (ev: PointerEvent) => {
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

  const stageHeightStyle = isFullscreen
    ? questionPreview && showPreview
      ? 'max(300px, calc(100vh - 375px))'
      : 'calc(100vh - 165px)'
    : `${panelHeight}px`

  const boardContent = (
    <div
      ref={containerRef}
      tabIndex={-1}
      className={`relative flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden outline-none ${
        isFullscreen ? 'fixed inset-2 sm:inset-4 z-[70] shadow-2xl border-slate-300' : ''
      } ${className}`}
    >
      {/* 顶部第 1 排：绘画工具、颜色、粗细、框选/抓手、撤销重做、全屏 */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 py-1.5 bg-slate-50/95 border-b border-slate-200/80 text-xs select-none">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setToolMode('pen')}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              toolMode === 'pen'
                ? 'bg-white border-indigo-300 shadow-xs text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            title="钢笔书写（线宽随画面缩放自适应）"
          >
            <PenTool className="w-3.5 h-3.5" />
          </button>

          {/* 4色笔 */}
          <div className="flex items-center gap-1 px-1 py-0.5 rounded-lg bg-white/90 border border-slate-200/70">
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
          <div className="flex items-center gap-0.5 px-0.5 py-0.5 rounded-lg bg-white/90 border border-slate-200/70">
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
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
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
            className={`px-1.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold ${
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
            className={`px-1.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold ${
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

        {/* 右侧编辑组：撤销、重做、清空、全屏 */}
        <div className="flex items-center gap-1">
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
            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all cursor-pointer"
            title="清空本题草稿"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white transition-all cursor-pointer"
            title={isFullscreen ? '退出全屏' : '全屏演草纸'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* 顶部第 2 排：双轨缩放控制栏（相对/绝对画面缩放 + 已写字迹缩放 + 向下延展） */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 py-1 bg-white border-b border-slate-200/75 text-[11px] select-none">
        <div className="flex flex-wrap items-center gap-1">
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

      {/* 清晰原题速览区 */}
      {questionPreview && showPreview && (
        <div
          className={`border-b border-slate-200 bg-white px-3.5 py-2.5 overflow-y-auto text-slate-900 select-text shadow-2xs ${
            isFullscreen ? 'max-h-[26vh]' : 'max-h-[24dvh]'
          }`}
        >
          {questionPreview}
        </div>
      )}

      {/* 无界矢量演算视窗 */}
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden select-none touch-none"
        style={{ height: stageHeightStyle }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onContextMenu={(e) => e.preventDefault()}
          className={`absolute inset-0 touch-none ${effectiveCursor}`}
          style={{ touchAction: 'none' }}
        />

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
          {Math.abs(viewport.zoom - 1) <= 0.01 ? '1:1 绝对' : `${zoomPercent}% 相对`} · 滚轮/双指缩放 · 第{' '}
          {questionIndex + 1} 题
        </div>
      </div>

      {/* 非全屏模式下可拖拽伸展视窗高度把手 */}
      {!isFullscreen && (
        <div
          onPointerDown={handleHeightResizeStart}
          className="h-3 bg-slate-50 hover:bg-indigo-50/70 border-t border-slate-200/70 flex items-center justify-center cursor-ns-resize transition-colors select-none touch-none"
          title="上下拖拽延长草稿纸高度"
        >
          <GripHorizontal className="w-4 h-3 text-slate-400" />
        </div>
      )}

      {/* 底部微型状态栏 */}
      <div className="px-2.5 py-1.5 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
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
      <div className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-xs">
        {boardContent}
      </div>,
      document.body
    )
  }

  return boardContent
}

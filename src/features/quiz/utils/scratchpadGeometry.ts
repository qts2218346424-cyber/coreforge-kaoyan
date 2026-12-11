/**
 * 刷题草稿本无界矢量坐标系、双轨缩放（画面/字迹）与序列化工具
 * 纯几何计算模块（无 DOM 依赖），支撑相对全景、绝对 1:1、框选局部缩放与矢量橡皮
 */

export interface Point {
  x: number
  y: number
}

export interface ScratchpadStroke {
  id: string
  points: Point[]
  color: string
  width: number
  isHighlighter?: boolean
}

export interface ScratchpadViewport {
  /** 世界原点在屏幕上的 X 偏移（screen.x = world.x * zoom + x） */
  x: number
  /** 世界原点在屏幕上的 Y 偏移（screen.y = world.y * zoom + y） */
  y: number
  /** 视口缩放倍率 */
  zoom: number
}

export interface ScratchpadBounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
  width: number
  height: number
}

export interface ScratchpadDocV2 {
  version: 2
  strokes: ScratchpadStroke[]
  /** 叠加在「原题对照区」上的直接书写/高亮批注笔画 */
  questionStrokes?: ScratchpadStroke[]
  /** 记录原题批注落笔时的容器逻辑宽度，用于横竖屏或全屏切换时等比坐标重映射 */
  questionBaseWidth?: number
  viewport: ScratchpadViewport
  legacyImage?: string
}

export const MIN_ZOOM = 0.25
export const MAX_ZOOM = 3.0
export const SCRATCHPAD_V2_PREFIX = 'v2::'
export const PALM_CONTACT_THRESHOLD_PX = 34
export const PINCH_MIN_INIT_DIST_PX = 36
export const PINCH_ZOOM_DEADZONE_PX = 18
export const PINCH_ZOOM_DEADZONE_RATIO = 0.12

/** 检测大面积掌压触摸误触（如 Apple Pencil 伴随手掌边缘压屏） */
export function isPalmTouchEvent(pointerType: string, width?: number, height?: number): boolean {
  if (pointerType !== 'touch') return false
  const contactMax = Math.max(Number(width) || 0, Number(height) || 0)
  return contactMax >= PALM_CONTACT_THRESHOLD_PX
}

/** 判定双指捏合手势是否已真正达到有意缩放阈值（防普通双指滑屏漂移引发误缩放） */
export function shouldAcceptPinchZoom(
  initDist: number,
  currentDist: number,
  zoomLocked: boolean
): boolean {
  if (zoomLocked) return false
  if (!Number.isFinite(initDist) || !Number.isFinite(currentDist) || initDist < PINCH_MIN_INIT_DIST_PX) {
    return false
  }
  const diff = Math.abs(currentDist - initDist)
  const ratioDiff = Math.abs(currentDist / initDist - 1)
  return diff >= PINCH_ZOOM_DEADZONE_PX && ratioDiff >= PINCH_ZOOM_DEADZONE_RATIO
}

/**
 * 统一处理滚轮与触控板事件：
 * - 普通滚轮默认执行平移翻阅（不再触发误缩放）；
 * - 仅 Ctrl/Meta + 滚轮（含触控板捏合）且未锁定缩放时执行阻尼平滑缩放。
 */
export function computeWheelViewportUpdate(
  vp: ScratchpadViewport,
  params: {
    deltaX: number
    deltaY: number
    ctrlKey: boolean
    metaKey: boolean
    shiftKey: boolean
    anchorScreen: Point
    zoomLocked: boolean
  }
): { viewport: ScratchpadViewport; action: 'pan' | 'zoom' | 'ignored' } {
  const { deltaX, deltaY, ctrlKey, metaKey, shiftKey, anchorScreen, zoomLocked } = params
  if (ctrlKey || metaKey) {
    if (zoomLocked) {
      return { viewport: vp, action: 'ignored' }
    }
    const clampedDelta = Math.max(-120, Math.min(120, deltaY))
    const factor = Math.exp(-clampedDelta * 0.0038)
    return {
      viewport: zoomViewportAtPoint(vp, vp.zoom * factor, anchorScreen),
      action: 'zoom',
    }
  }

  const dx = shiftKey && Math.abs(deltaX) < 0.01 ? deltaY * 0.9 : deltaX * 0.9
  const dy = shiftKey && Math.abs(deltaX) < 0.01 ? 0 : deltaY * 0.9
  return {
    viewport: {
      ...vp,
      x: vp.x - dx,
      y: vp.y - dy,
    },
    action: 'pan',
  }
}

const DEFAULT_VIEWPORT: ScratchpadViewport = { x: 0, y: 0, zoom: 1 }

/** 钳制画面缩放倍率到合法范围 [0.25, 3.0] */
export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) return 1
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(zoom.toFixed(4))))
}

/** 屏幕坐标转世界坐标 */
export function screenToWorld(pt: Point, vp: ScratchpadViewport): Point {
  const z = vp.zoom > 0 ? vp.zoom : 1
  return {
    x: (pt.x - vp.x) / z,
    y: (pt.y - vp.y) / z,
  }
}

/** 世界坐标转屏幕坐标 */
export function worldToScreen(pt: Point, vp: ScratchpadViewport): Point {
  const z = vp.zoom > 0 ? vp.zoom : 1
  return {
    x: pt.x * z + vp.x,
    y: pt.y * z + vp.y,
  }
}

/** 以 anchorScreen 为不动锚点缩放视口，保证锚点对应的世界坐标缩放前后零漂移 */
export function zoomViewportAtPoint(
  vp: ScratchpadViewport,
  targetZoom: number,
  anchorScreen: Point
): ScratchpadViewport {
  const nextZoom = clampZoom(targetZoom)
  const worldAnchor = screenToWorld(anchorScreen, vp)
  return {
    x: anchorScreen.x - worldAnchor.x * nextZoom,
    y: anchorScreen.y - worldAnchor.y * nextZoom,
    zoom: nextZoom,
  }
}

/** 计算给定笔画集合的包围盒，空集合返回 null */
export function computeStrokesBounds(
  strokes: ScratchpadStroke[],
  pad = 0
): ScratchpadBounds | null {
  if (!strokes || strokes.length === 0) return null
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  let hasPoint = false

  for (const stroke of strokes) {
    const halfW = Math.max(0.5, (stroke.width || 2) / 2)
    for (const pt of stroke.points) {
      hasPoint = true
      if (pt.x - halfW < minX) minX = pt.x - halfW
      if (pt.y - halfW < minY) minY = pt.y - halfW
      if (pt.x + halfW > maxX) maxX = pt.x + halfW
      if (pt.y + halfW > maxY) maxY = pt.y + halfW
    }
  }

  if (!hasPoint) return null
  const p = Math.max(0, pad)
  const bMinX = minX - p
  const bMinY = minY - p
  const bMaxX = maxX + p
  const bMaxY = maxY + p
  return {
    minX: bMinX,
    minY: bMinY,
    maxX: bMaxX,
    maxY: bMaxY,
    width: Math.max(1, bMaxX - bMinX),
    height: Math.max(1, bMaxY - bMinY),
  }
}

/** 计算将全稿内容等比缩放并居中显示在当前视口中的相对全景参数 */
export function computeFitViewport(
  strokes: ScratchpadStroke[],
  viewWidth: number,
  viewHeight: number,
  padding = 28
): ScratchpadViewport {
  const bounds = computeStrokesBounds(strokes, 0)
  if (!bounds || viewWidth <= 0 || viewHeight <= 0) {
    return { ...DEFAULT_VIEWPORT }
  }

  const availW = Math.max(40, viewWidth - padding * 2)
  const availH = Math.max(40, viewHeight - padding * 2)
  const rawScale = Math.min(availW / bounds.width, availH / bounds.height)
  const zoom = Math.max(MIN_ZOOM, Math.min(1.5, Number(rawScale.toFixed(4))))

  const centerX = (bounds.minX + bounds.maxX) / 2
  const centerY = (bounds.minY + bounds.maxY) / 2

  return {
    x: viewWidth / 2 - centerX * zoom,
    y: viewHeight / 2 - centerY * zoom,
    zoom,
  }
}

/** 将目标笔画（或全部笔画）围绕指定锚点（默认包围盒中心）等比缩放 */
export function scaleStrokes(
  strokes: ScratchpadStroke[],
  factor: number,
  targetIds?: Set<string>,
  anchor?: Point
): ScratchpadStroke[] {
  if (!Number.isFinite(factor) || factor <= 0 || strokes.length === 0) return strokes
  const targetList = targetIds
    ? strokes.filter((s) => targetIds.has(s.id))
    : strokes
  const bounds = computeStrokesBounds(targetList, 0)
  if (!bounds) return strokes

  const cx = anchor ? anchor.x : (bounds.minX + bounds.maxX) / 2
  const cy = anchor ? anchor.y : (bounds.minY + bounds.maxY) / 2

  return strokes.map((stroke) => {
    if (targetIds && !targetIds.has(stroke.id)) return stroke
    const nextWidth = Math.max(0.8, Math.min(32, Number((stroke.width * factor).toFixed(2))))
    return {
      ...stroke,
      width: nextWidth,
      points: stroke.points.map((pt) => ({
        x: cx + (pt.x - cx) * factor,
        y: cy + (pt.y - cy) * factor,
      })),
    }
  })
}

/** 平移目标笔画或全部笔画 */
export function translateStrokes(
  strokes: ScratchpadStroke[],
  dx: number,
  dy: number,
  targetIds?: Set<string>
): ScratchpadStroke[] {
  if ((dx === 0 && dy === 0) || strokes.length === 0) return strokes
  return strokes.map((stroke) => {
    if (targetIds && !targetIds.has(stroke.id)) return stroke
    return {
      ...stroke,
      points: stroke.points.map((pt) => ({
        x: pt.x + dx,
        y: pt.y + dy,
      })),
    }
  })
}

function pointToSegmentDistSq(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const lenSq = dx * dx + dy * dy
  if (lenSq === 0) {
    const ex = p.x - a.x
    const ey = p.y - a.y
    return ex * ex + ey * ey
  }
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq))
  const projX = a.x + t * dx
  const projY = a.y + t * dy
  const fx = p.x - projX
  const fy = p.y - projY
  return fx * fx + fy * fy
}

/** 判断点（世界坐标）是否命中指定笔画（含线宽补偿），供矢量橡皮使用 */
export function hitTestStroke(
  stroke: ScratchpadStroke,
  worldPt: Point,
  hitRadiusWorld: number
): boolean {
  const pts = stroke.points
  if (!pts || pts.length === 0) return false
  const effectiveRadius = Math.max(1, hitRadiusWorld + (stroke.width || 2) / 2)
  const rSq = effectiveRadius * effectiveRadius

  if (pts.length === 1) {
    const dx = worldPt.x - pts[0].x
    const dy = worldPt.y - pts[0].y
    return dx * dx + dy * dy <= rSq
  }

  for (let i = 0; i < pts.length - 1; i++) {
    if (pointToSegmentDistSq(worldPt, pts[i], pts[i + 1]) <= rSq) {
      return true
    }
  }
  return false
}

/** 找出任意节点落在矩形框（或包围盒相交）内的全部笔画 ID */
export function findStrokesInRect(
  strokes: ScratchpadStroke[],
  rect: ScratchpadBounds
): Set<string> {
  const matched = new Set<string>()
  const minX = Math.min(rect.minX, rect.maxX)
  const maxX = Math.max(rect.minX, rect.maxX)
  const minY = Math.min(rect.minY, rect.maxY)
  const maxY = Math.max(rect.minY, rect.maxY)

  for (const stroke of strokes) {
    let sMinX = Infinity
    let sMinY = Infinity
    let sMaxX = -Infinity
    let sMaxY = -Infinity
    let inside = false

    for (const pt of stroke.points) {
      if (pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY) {
        inside = true
        break
      }
      if (pt.x < sMinX) sMinX = pt.x
      if (pt.y < sMinY) sMinY = pt.y
      if (pt.x > sMaxX) sMaxX = pt.x
      if (pt.y > sMaxY) sMaxY = pt.y
    }

    if (
      inside ||
      (sMinX <= maxX && sMaxX >= minX && sMinY <= maxY && sMaxY >= minY)
    ) {
      matched.add(stroke.id)
    }
  }
  return matched
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

function compactStrokeList(list?: ScratchpadStroke[]): ScratchpadStroke[] {
  return (list || []).map((s) => ({
    id: s.id,
    color: s.color,
    width: Math.round(s.width * 100) / 100,
    ...(s.isHighlighter ? { isHighlighter: true } : {}),
    points: s.points.map((p) => ({ x: round1(p.x), y: round1(p.y) })),
  }))
}

function parseStrokeList(rawList: unknown): ScratchpadStroke[] {
  if (!Array.isArray(rawList)) return []
  return rawList
    .filter((s: any) => s && Array.isArray(s.points) && s.points.length > 0)
    .map((s: any, idx: number) => ({
      id: typeof s.id === 'string' && s.id ? s.id : `s_${idx}`,
      color: typeof s.color === 'string' ? s.color : '#0f172a',
      width: typeof s.width === 'number' && s.width > 0 ? s.width : 3,
      ...(s.isHighlighter ? { isHighlighter: true } : {}),
      points: s.points.map((p: any) => ({
        x: Number.isFinite(p.x) ? p.x : 0,
        y: Number.isFinite(p.y) ? p.y : 0,
      })),
    }))
}

/** 序列化矢量草稿为 v2:: 字符串（无内容且无旧底图时返回空串） */
export function serializeScratchpadDoc(doc: ScratchpadDocV2): string {
  const hasStrokes = Array.isArray(doc.strokes) && doc.strokes.length > 0
  const hasQuestionStrokes = Array.isArray(doc.questionStrokes) && doc.questionStrokes.length > 0
  const hasLegacy = Boolean(doc.legacyImage && doc.legacyImage.startsWith('data:image'))
  if (!hasStrokes && !hasQuestionStrokes && !hasLegacy) return ''

  const hasValidBaseW =
    hasQuestionStrokes && typeof doc.questionBaseWidth === 'number' && Number.isFinite(doc.questionBaseWidth) && doc.questionBaseWidth > 40

  const compact: ScratchpadDocV2 = {
    version: 2,
    strokes: compactStrokeList(doc.strokes),
    ...(hasQuestionStrokes ? { questionStrokes: compactStrokeList(doc.questionStrokes) } : {}),
    ...(hasValidBaseW ? { questionBaseWidth: Math.round(doc.questionBaseWidth!) } : {}),
    viewport: {
      x: round1(doc.viewport?.x || 0),
      y: round1(doc.viewport?.y || 0),
      zoom: clampZoom(doc.viewport?.zoom ?? 1),
    },
    ...(hasLegacy ? { legacyImage: doc.legacyImage } : {}),
  }

  return `${SCRATCHPAD_V2_PREFIX}${JSON.stringify(compact)}`
}

/** 解析草稿字符串（兼容 v2:: 矢量文档、旧版 PNG base64 与空字符串） */
export function parseScratchpadDoc(raw?: string): ScratchpadDocV2 {
  if (!raw || typeof raw !== 'string') {
    return { version: 2, strokes: [], questionStrokes: [], viewport: { ...DEFAULT_VIEWPORT } }
  }

  if (raw.startsWith(SCRATCHPAD_V2_PREFIX)) {
    try {
      const parsed = JSON.parse(raw.slice(SCRATCHPAD_V2_PREFIX.length)) as Partial<ScratchpadDocV2>
      if (parsed && parsed.version === 2 && (Array.isArray(parsed.strokes) || Array.isArray(parsed.questionStrokes))) {
        const baseW =
          typeof parsed.questionBaseWidth === 'number' && Number.isFinite(parsed.questionBaseWidth) && parsed.questionBaseWidth > 40
            ? Math.round(parsed.questionBaseWidth)
            : undefined
        return {
          version: 2,
          strokes: parseStrokeList(parsed.strokes),
          questionStrokes: parseStrokeList(parsed.questionStrokes),
          ...(baseW !== undefined ? { questionBaseWidth: baseW } : {}),
          viewport: {
            x: Number.isFinite(parsed.viewport?.x) ? Number(parsed.viewport?.x) : 0,
            y: Number.isFinite(parsed.viewport?.y) ? Number(parsed.viewport?.y) : 0,
            zoom: clampZoom(parsed.viewport?.zoom ?? 1),
          },
          ...(typeof parsed.legacyImage === 'string' && parsed.legacyImage.startsWith('data:image')
            ? { legacyImage: parsed.legacyImage }
            : {}),
        }
      }
    } catch {
      // 解析异常则降级返回空文档
    }
    return { version: 2, strokes: [], questionStrokes: [], viewport: { ...DEFAULT_VIEWPORT } }
  }

  if (raw.startsWith('data:image')) {
    return {
      version: 2,
      strokes: [],
      questionStrokes: [],
      viewport: { ...DEFAULT_VIEWPORT },
      legacyImage: raw,
    }
  }

  return { version: 2, strokes: [], questionStrokes: [], viewport: { ...DEFAULT_VIEWPORT } }
}

/**
 * 将客户端 Pointer 坐标精确换算为 Canvas 逻辑坐标系坐标，
 * 消除 CSS 缩放、移动端布局变化或亚像素尺寸差异导致的落笔定位偏差。
 */
export function clientPointToCanvasLocal(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  logicalWidth: number,
  logicalHeight: number
): Point {
  const safeW = rect.width > 0 ? rect.width : logicalWidth || 1
  const safeH = rect.height > 0 ? rect.height : logicalHeight || 1
  const targetW = logicalWidth > 0 ? logicalWidth : safeW
  const targetH = logicalHeight > 0 ? logicalHeight : safeH
  return {
    x: ((clientX - rect.left) / safeW) * targetW,
    y: ((clientY - rect.top) / safeH) * targetH,
  }
}

export interface SafeFullscreenViewportBox {
  useInsetZero: boolean
  top: number
  left: number
  width: number
  height: number
}

/**
 * 计算全屏模式下的安全定位盒子：
 * - 页面未处于双指放大状态（scale <= 1.02）时，固定使用 inset: 0（useInsetZero=true），
 *   彻底避免 fixed 元素叠加 visualViewport.offsetTop 引起的移动端地址栏/滚动定位偏移。
 * - 页面已往外双指放大时，紧贴 visualViewport，确保操作栏与关闭按钮永不溢出视野。
 */
export function computeSafeFullscreenViewportBox(
  vv: { offsetTop: number; offsetLeft: number; width: number; height: number; scale?: number } | null | undefined,
  innerWidth: number,
  innerHeight: number
): SafeFullscreenViewportBox {
  const safeW = Math.max(240, Math.round(vv?.width || innerWidth || 375))
  const safeH = Math.max(240, Math.round(vv?.height || innerHeight || 667))
  const scale = typeof vv?.scale === 'number' && Number.isFinite(vv.scale) ? vv.scale : 1

  if (!vv || Math.abs(scale - 1) <= 0.02) {
    return {
      useInsetZero: true,
      top: 0,
      left: 0,
      width: safeW,
      height: safeH,
    }
  }

  return {
    useInsetZero: false,
    top: Math.max(0, Math.round(vv.offsetTop)),
    left: Math.max(0, Math.round(vv.offsetLeft)),
    width: safeW,
    height: safeH,
  }
}

/**
 * 当原题对照区宽度在全屏/小屏切换发生明显变化（>2%）时，等比缩放原题批注坐标以保持相对位置稳定
 */
export function rescaleQuestionStrokesForWidth(
  strokes: ScratchpadStroke[],
  fromWidth: number,
  toWidth: number
): ScratchpadStroke[] {
  if (!Array.isArray(strokes) || strokes.length === 0) return strokes
  if (!Number.isFinite(fromWidth) || !Number.isFinite(toWidth) || fromWidth <= 20 || toWidth <= 20) {
    return strokes
  }
  const ratio = toWidth / fromWidth
  if (Math.abs(ratio - 1) <= 0.02) {
    return strokes
  }
  return strokes.map((s) => ({
    ...s,
    width: Math.max(0.75, Math.round(s.width * ratio * 100) / 100),
    points: s.points.map((p) => ({
      x: round1(p.x * ratio),
      y: round1(p.y * ratio),
    })),
  }))
}

export type ScratchpadScrollZone =
  | 'canvas'
  | 'question_draw'
  | 'question_scroll'
  | 'hscroll_toolbar'
  | 'chrome'

export interface ScrollEscapeCheckInput {
  zone: ScratchpadScrollZone
  touchCount: number
  deltaX: number
  deltaY: number
  scrollTop?: number
  scrollHeight?: number
  clientHeight?: number
  scrollLeft?: number
  scrollWidth?: number
  clientWidth?: number
}

/**
 * 判定在草稿本交互区域内的触摸滑动是否可能穿透到底层题目页或触发浏览器翻页/缩放，
 * 返回 true 表示必须立即 preventDefault 拦截。
 */
export function shouldPreventScrollEscape(input: ScrollEscapeCheckInput): boolean {
  const {
    zone,
    touchCount,
    deltaX,
    deltaY,
    scrollTop = 0,
    scrollHeight = 0,
    clientHeight = 0,
    scrollLeft = 0,
    scrollWidth = 0,
    clientWidth = 0,
  } = input

  if (zone === 'canvas' || zone === 'question_draw' || zone === 'chrome') {
    return true
  }

  if (touchCount >= 2) {
    return true
  }

  if (zone === 'question_scroll') {
    if (Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      return true
    }
    if (scrollHeight <= clientHeight + 1) {
      return true
    }
    const atTop = scrollTop <= 0 && deltaY > 0
    const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && deltaY < 0
    return atTop || atBottom
  }

  if (zone === 'hscroll_toolbar') {
    if (Math.abs(deltaY) >= Math.abs(deltaX)) {
      return true
    }
    if (scrollWidth <= clientWidth + 1) {
      return true
    }
    const atLeft = scrollLeft <= 0 && deltaX > 0
    const atRight = scrollLeft + clientWidth >= scrollWidth - 1 && deltaX < 0
    return atLeft || atRight
  }

  return true
}

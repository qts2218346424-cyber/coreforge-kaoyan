/**
 * 全站交互式仿真课件光学实验台主题与防穿透增强引擎：
 * 1. 支持 4 套精工实验室主题变体（studio-light / landing / studio-eyecare / studio-dark），
 *    彻底告别沉闷发灰的默认暗灰背景；仅在真正的 Canvas/SVG 示波器窗口内保留高对比夜幕；
 * 2. 注入 iframe 内部触摸、指针捕获与滚轮边界防穿透脚本，防止拖动滑块或画布时带跑下层主页面；
 * 3. 注入全平台响应式布局与 ResizeObserver 自适应重绘脚本。
 */
export type CoursewareThemeVariant = 'studio-light' | 'studio-eyecare' | 'studio-dark' | 'landing'

interface VariantPalette {
  colorScheme: 'light' | 'dark'
  canvasBg: string
  canvasGrid: string
  panelBg: string
  panelBorder: string
  panelShadow: string
  subtleBg: string
  textPrimary: string
  textSecondary: string
  textMuted: string
  headerBorder: string
  accent: string
  accentSolid: string
  accentGradient: string
  accentGlow: string
  btnBg: string
  btnHoverBg: string
  btnBorder: string
  btnHoverBorder: string
  btnText: string
  inputBg: string
  inputBorder: string
  codeBg: string
  tipsBg: string
  tipsBorder: string
  tipsText: string
  tipsStrong: string
  badgeBg: string
  badgeBorder: string
  badgeText: string
  scopeBg: string
  scopeGlow: string
  scopeBorder: string
  thumbBg: string
  thumbHoverBg: string
}

const VARIANT_PALETTES: Record<CoursewareThemeVariant, VariantPalette> = {
  'studio-light': {
    colorScheme: 'light',
    canvasBg: '#f8fafc',
    canvasGrid: 'rgba(15, 23, 42, 0.045)',
    panelBg: '#ffffff',
    panelBorder: 'rgba(15, 23, 42, 0.08)',
    panelShadow: '0 4px 18px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)',
    subtleBg: '#f1f5f9',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#64748b',
    headerBorder: 'rgba(15, 23, 42, 0.08)',
    accent: '#4f46e5',
    accentSolid: '#4f46e5',
    accentGradient: 'linear-gradient(180deg, #6366f1 0%, #4f46e5 100%)',
    accentGlow: 'rgba(79, 70, 229, 0.22)',
    btnBg: '#ffffff',
    btnHoverBg: '#f1f5f9',
    btnBorder: 'rgba(15, 23, 42, 0.12)',
    btnHoverBorder: 'rgba(79, 70, 229, 0.42)',
    btnText: '#1e293b',
    inputBg: '#ffffff',
    inputBorder: 'rgba(15, 23, 42, 0.14)',
    codeBg: '#0f172a',
    tipsBg: 'rgba(79, 70, 229, 0.06)',
    tipsBorder: 'rgba(99, 102, 241, 0.22)',
    tipsText: '#312e81',
    tipsStrong: '#1e1b4b',
    badgeBg: 'rgba(79, 70, 229, 0.09)',
    badgeBorder: 'rgba(99, 102, 241, 0.24)',
    badgeText: '#4338ca',
    scopeBg: '#0b1222',
    scopeGlow: 'radial-gradient(60% 45% at 50% 0%, rgba(56, 189, 248, 0.12) 0%, transparent 72%)',
    scopeBorder: 'rgba(15, 23, 42, 0.16)',
    thumbBg: 'rgba(15, 23, 42, 0.18)',
    thumbHoverBg: 'rgba(79, 70, 229, 0.45)',
  },
  landing: {
    colorScheme: 'light',
    canvasBg: '#f6f9f4',
    canvasGrid: 'rgba(33, 86, 65, 0.055)',
    panelBg: '#ffffff',
    panelBorder: '#d9e3d9',
    panelShadow: '0 6px 22px -6px rgba(24, 44, 34, 0.08), 0 1px 2px rgba(24, 44, 34, 0.03)',
    subtleBg: '#edf3ec',
    textPrimary: '#182c22',
    textSecondary: '#4d6156',
    textMuted: '#64796d',
    headerBorder: '#d9e3d9',
    accent: '#215641',
    accentSolid: '#215641',
    accentGradient: 'linear-gradient(180deg, #27684f 0%, #215641 100%)',
    accentGlow: 'rgba(33, 86, 65, 0.22)',
    btnBg: '#ffffff',
    btnHoverBg: '#edf5ee',
    btnBorder: '#cddbcb',
    btnHoverBorder: '#75a282',
    btnText: '#182c22',
    inputBg: '#ffffff',
    inputBorder: '#c6d6c6',
    codeBg: '#13241d',
    tipsBg: '#edf5ee',
    tipsBorder: '#bfd6c3',
    tipsText: '#1e4635',
    tipsStrong: '#132c21',
    badgeBg: 'rgba(33, 86, 65, 0.10)',
    badgeBorder: 'rgba(33, 86, 65, 0.24)',
    badgeText: '#1b4735',
    scopeBg: '#0d1822',
    scopeGlow: 'radial-gradient(60% 45% at 50% 0%, rgba(52, 211, 153, 0.11) 0%, transparent 72%)',
    scopeBorder: 'rgba(33, 86, 65, 0.24)',
    thumbBg: 'rgba(24, 44, 34, 0.18)',
    thumbHoverBg: 'rgba(33, 86, 65, 0.45)',
  },
  'studio-eyecare': {
    colorScheme: 'light',
    canvasBg: '#f4f7f2',
    canvasGrid: 'rgba(45, 106, 79, 0.05)',
    panelBg: '#fafbf8',
    panelBorder: '#d7e4d4',
    panelShadow: '0 4px 16px -4px rgba(45, 106, 79, 0.07)',
    subtleBg: '#ebf0e7',
    textPrimary: '#243329',
    textSecondary: '#4a5d50',
    textMuted: '#6f8476',
    headerBorder: '#dbe6d7',
    accent: '#2d6a4f',
    accentSolid: '#2d6a4f',
    accentGradient: 'linear-gradient(180deg, #3a7d5e 0%, #2d6a4f 100%)',
    accentGlow: 'rgba(45, 106, 79, 0.22)',
    btnBg: '#fafbf8',
    btnHoverBg: '#e7f0e6',
    btnBorder: '#cbdaca',
    btnHoverBorder: '#74a585',
    btnText: '#243329',
    inputBg: '#ffffff',
    inputBorder: '#c5d6c3',
    codeBg: '#16241d',
    tipsBg: '#e7f1e8',
    tipsBorder: '#bdd6c2',
    tipsText: '#1b4332',
    tipsStrong: '#133024',
    badgeBg: 'rgba(45, 106, 79, 0.10)',
    badgeBorder: 'rgba(45, 106, 79, 0.24)',
    badgeText: '#1b4332',
    scopeBg: '#0d1816',
    scopeGlow: 'radial-gradient(60% 45% at 50% 0%, rgba(82, 183, 136, 0.11) 0%, transparent 72%)',
    scopeBorder: 'rgba(45, 106, 79, 0.24)',
    thumbBg: 'rgba(36, 51, 41, 0.18)',
    thumbHoverBg: 'rgba(45, 106, 79, 0.45)',
  },
  'studio-dark': {
    colorScheme: 'dark',
    canvasBg: '#07080a',
    canvasGrid: 'rgba(255, 255, 255, 0.045)',
    panelBg: '#111216',
    panelBorder: 'rgba(255, 255, 255, 0.09)',
    panelShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 12px 30px rgba(0, 0, 0, 0.45)',
    subtleBg: '#171920',
    textPrimary: '#f4f4f5',
    textSecondary: '#a1a1aa',
    textMuted: '#71717a',
    headerBorder: 'rgba(255, 255, 255, 0.08)',
    accent: '#f27f24',
    accentSolid: '#f27f24',
    accentGradient: 'linear-gradient(180deg, #f59644 0%, #f27f24 100%)',
    accentGlow: 'rgba(242, 127, 36, 0.26)',
    btnBg: 'rgba(255, 255, 255, 0.05)',
    btnHoverBg: 'rgba(255, 255, 255, 0.095)',
    btnBorder: 'rgba(255, 255, 255, 0.1)',
    btnHoverBorder: 'rgba(242, 127, 36, 0.42)',
    btnText: '#e4e4e7',
    inputBg: '#0b0c10',
    inputBorder: 'rgba(255, 255, 255, 0.12)',
    codeBg: '#09090b',
    tipsBg: 'rgba(242, 127, 36, 0.08)',
    tipsBorder: 'rgba(242, 127, 36, 0.24)',
    tipsText: '#fde68a',
    tipsStrong: '#fffbeb',
    badgeBg: 'rgba(242, 127, 36, 0.14)',
    badgeBorder: 'rgba(242, 127, 36, 0.3)',
    badgeText: '#fdba74',
    scopeBg: '#0b0c10',
    scopeGlow: 'radial-gradient(60% 45% at 50% 0%, rgba(242, 127, 36, 0.09) 0%, transparent 72%)',
    scopeBorder: 'rgba(255, 255, 255, 0.09)',
    thumbBg: 'rgba(255, 255, 255, 0.16)',
    thumbHoverBg: 'rgba(242, 127, 36, 0.45)',
  },
}

export function enhanceCoursewareHtml(
  rawHtml: string,
  options?: { variant?: CoursewareThemeVariant }
): string {
  const variant: CoursewareThemeVariant = options?.variant || 'studio-light'
  const p = VARIANT_PALETTES[variant] || VARIANT_PALETTES['studio-light']
  const isLight = p.colorScheme === 'light'

  const hasViewport = /name=["']viewport["']/i.test(rawHtml)
  const viewportMeta = hasViewport
    ? ''
    : '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">'

  const themeAndResponsiveCss = `
<style id="coreforge-cw-linear-theme" data-variant="${variant}">
  :root {
    color-scheme: ${p.colorScheme};
    --bg-dark: ${p.canvasBg} !important;
    --bg-color: ${p.canvasBg} !important;
    --card-bg: ${p.panelBg} !important;
    --surface-subtle: ${p.subtleBg} !important;
    --border-color: ${p.panelBorder} !important;
    --border-hover: ${p.btnHoverBorder} !important;
    --text-primary: ${p.textPrimary} !important;
    --text-secondary: ${p.textSecondary} !important;
    --text-muted: ${p.textMuted} !important;
    --accent: ${p.accent} !important;
    --accent-solid: ${p.accentSolid} !important;
    --accent-glow: ${p.accentGlow} !important;
    --danger: #e11d48 !important;
    --warning: #d97706 !important;
    --success: #059669 !important;
  }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
    overscroll-behavior: contain !important;
    background-color: ${p.canvasBg} !important;
  }

  body {
    overscroll-behavior: contain !important;
    background-color: ${p.canvasBg} !important;
    background-image: radial-gradient(${p.canvasGrid} 1px, transparent 1px) !important;
    background-size: 20px 20px !important;
    color: ${p.textPrimary} !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif !important;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
    -webkit-font-smoothing: antialiased;
    letter-spacing: -0.01em;
  }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${p.thumbBg}; border-radius: 999px; }
  ::-webkit-scrollbar-thumb:hover { background: ${p.thumbHoverBg}; }

  /* 顶部标题栏精致化 */
  header {
    border-bottom: 1px solid ${p.headerBorder} !important;
  }
  header h1 {
    font-size: 16px !important;
    font-weight: 700 !important;
    letter-spacing: -0.02em !important;
    color: ${p.textPrimary} !important;
  }
  header p, header .subtitle, header span.desc {
    color: ${p.textSecondary} !important;
  }

  /* 60-30-10 控制面板与信息卡片：告别低级死灰，建立明快分明层级 */
  .panel,
  .card,
  .control-panel,
  .controls-card {
    background: ${p.panelBg} !important;
    border: 1px solid ${p.panelBorder} !important;
    border-radius: 14px !important;
    box-shadow: ${p.panelShadow} !important;
    color: ${p.textPrimary} !important;
  }

  .panel label,
  .panel .label,
  .card label,
  .label {
    font-size: 11px !important;
    font-weight: 600 !important;
    letter-spacing: 0.04em !important;
    color: ${p.textSecondary} !important;
  }

  /* 独立光学示波器 / 仿真画布视窗：保持深海高对比与内微光，保证荧光轨迹清晰 */
  .canvas-panel,
  .sim-panel {
    background-color: ${p.scopeBg} !important;
    background-image:
      ${p.scopeGlow},
      radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px) !important;
    background-size: 100% 100%, 22px 22px !important;
    border: 1px solid ${p.scopeBorder} !important;
    border-radius: 16px !important;
    box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.07), 0 10px 26px -12px rgba(15, 23, 42, 0.25) !important;
    color: #e2e8f0 !important;
    touch-action: none !important;
    overscroll-behavior: contain !important;
    user-select: none !important;
    -webkit-user-select: none !important;
  }

  .canvas-panel *,
  .sim-panel * {
    touch-action: none;
  }

  .canvas-panel .label,
  .sim-panel .label,
  .canvas-panel .hud,
  .sim-panel .hud {
    color: #cbd5e1 !important;
  }

  canvas,
  svg {
    touch-action: none !important;
    overscroll-behavior: contain !important;
    user-select: none !important;
    -webkit-user-select: none !important;
  }

  input[type="range"] {
    touch-action: none !important;
    accent-color: ${p.accentSolid} !important;
    cursor: pointer;
  }

  /* 标签与状态胶囊 */
  .badge {
    background: ${p.badgeBg} !important;
    border: 1px solid ${p.badgeBorder} !important;
    color: ${p.badgeText} !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    border-radius: 999px !important;
  }
  .stat-pill,
  .stat {
    background: ${p.subtleBg} !important;
    border: 1px solid ${p.panelBorder} !important;
    color: ${p.textSecondary} !important;
    border-radius: 8px !important;
    font-variant-numeric: tabular-nums !important;
  }
  .stat-pill b,
  .stat-pill strong,
  .stat b,
  .stat strong {
    color: ${p.textPrimary} !important;
    font-variant-numeric: tabular-nums !important;
  }

  /* 按钮体系：精致描边与明确主次对比 */
  button {
    background: ${p.btnBg} !important;
    border: 1px solid ${p.btnBorder} !important;
    color: ${p.btnText} !important;
    border-radius: 9px !important;
    font-family: inherit !important;
    font-weight: 600 !important;
    letter-spacing: -0.01em !important;
    transition: background 0.16s ease, border-color 0.16s ease, transform 0.12s ease, box-shadow 0.16s ease !important;
  }
  button:hover:not(:disabled) {
    background: ${p.btnHoverBg} !important;
    border-color: ${p.btnHoverBorder} !important;
    color: ${p.textPrimary} !important;
  }
  button:active:not(:disabled) {
    transform: scale(0.98);
  }
  button:focus-visible {
    outline: none !important;
    box-shadow: 0 0 0 2px ${p.accentGlow} !important;
  }
  button.primary,
  button.btn-primary,
  button.active,
  .tab.active {
    background: ${p.accentGradient} !important;
    border-color: ${p.accentSolid} !important;
    color: #ffffff !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 4px 12px ${p.accentGlow} !important;
  }
  .canvas-panel button,
  .sim-panel button {
    background: rgba(15, 23, 42, 0.72) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #f1f5f9 !important;
  }
  .canvas-panel button:hover:not(:disabled),
  .sim-panel button:hover:not(:disabled) {
    background: rgba(30, 41, 59, 0.9) !important;
    border-color: rgba(255, 255, 255, 0.32) !important;
    color: #ffffff !important;
  }
  button.danger {
    background: ${isLight ? 'rgba(225, 29, 72, 0.08)' : 'rgba(244, 63, 94, 0.12)'} !important;
    border-color: ${isLight ? 'rgba(225, 29, 72, 0.25)' : 'rgba(244, 63, 94, 0.3)'} !important;
    color: ${isLight ? '#be123c' : '#fda4af'} !important;
  }
  button.danger:hover:not(:disabled) {
    background: ${isLight ? 'rgba(225, 29, 72, 0.14)' : 'rgba(244, 63, 94, 0.2)'} !important;
    border-color: ${isLight ? 'rgba(225, 29, 72, 0.42)' : 'rgba(244, 63, 94, 0.48)'} !important;
  }

  /* 输入框、下拉框与代码块 */
  input[type="text"],
  input[type="number"],
  select,
  textarea {
    background: ${p.inputBg} !important;
    border: 1px solid ${p.inputBorder} !important;
    color: ${p.textPrimary} !important;
    border-radius: 8px !important;
    font-family: inherit !important;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none !important;
    border-color: ${p.accentSolid} !important;
    box-shadow: 0 0 0 2px ${p.accentGlow} !important;
  }
  .code-viewer,
  .log-box,
  .backoff-box,
  .formula-box,
  pre {
    background: ${p.codeBg} !important;
    color: #e2e8f0 !important;
    border: 1px solid ${isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.08)'} !important;
    border-radius: 10px !important;
    font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, monospace !important;
  }

  /* 提示卡与推导说明卡 */
  .tips-card {
    background: ${p.tipsBg} !important;
    border: 1px solid ${p.tipsBorder} !important;
    color: ${p.tipsText} !important;
    border-radius: 10px !important;
    line-height: 1.65 !important;
  }
  .tips-card b,
  .tips-card strong {
    color: ${p.tipsStrong} !important;
  }

  /* 表格干净细线 */
  table th {
    background: ${p.subtleBg} !important;
    color: ${p.textSecondary} !important;
    border-color: ${p.panelBorder} !important;
  }
  table td {
    border-color: ${p.panelBorder} !important;
    color: ${p.textPrimary} !important;
    font-variant-numeric: tabular-nums !important;
  }

  .canvas-panel canvas,
  .sim-panel canvas,
  .canvas-panel svg,
  .sim-panel svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }

  /* 中等屏幕适度收窄左侧控制面板，释放更多画布视野 */
  @media (max-width: 1060px) and (min-width: 781px) {
    body { padding: 12px !important; }
    .layout {
      grid-template-columns: 264px minmax(0, 1fr) !important;
      gap: 10px !important;
    }
  }

  /* 手机与平板竖屏：上下流式排布，仿真画布置顶首屏呈现，控制栏紧随其下 */
  @media (max-width: 780px) {
    html, body {
      height: auto !important;
      min-height: 100dvh !important;
      overflow-x: hidden !important;
      overflow-y: auto !important;
      padding: 10px !important;
      -webkit-overflow-scrolling: touch;
    }
    header {
      flex-wrap: wrap !important;
      gap: 6px !important;
      padding-bottom: 8px !important;
      margin-bottom: 10px !important;
    }
    header h1 {
      font-size: 14px !important;
      line-height: 1.35 !important;
    }
    .layout {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      flex: none !important;
      height: auto !important;
      min-height: 0 !important;
    }
    .layout > .canvas-panel {
      order: -1 !important;
      width: 100% !important;
      height: 320px !important;
      min-height: 320px !important;
      flex: none !important;
    }
    .layout > .sim-panel {
      order: -1 !important;
      width: 100% !important;
      min-height: 290px !important;
      max-height: none !important;
      height: auto !important;
      flex: none !important;
      padding: 12px !important;
      overflow-x: auto !important;
    }
    .layout > .sim-panel canvas {
      height: 270px !important;
      min-height: 270px !important;
    }
    .layout > .panel:first-child {
      width: 100% !important;
      max-height: none !important;
      overflow: visible !important;
      padding: 12px !important;
    }
    button {
      min-height: 36px;
      touch-action: manipulation;
    }
    input[type="text"],
    input[type="number"],
    select {
      font-size: 14px !important;
    }
    table {
      font-size: 11px !important;
    }
  }
</style>`

  const patchScript = `
<script id="coreforge-cw-interaction-guard">
(function() {
  function fireResize() {
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }
  window.addEventListener('load', function() {
    setTimeout(fireResize, 40);
    setTimeout(fireResize, 180);
    setTimeout(fireResize, 450);
  });
  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(function() { fireResize(); });
    document.addEventListener('DOMContentLoaded', function() {
      var targets = document.querySelectorAll('.canvas-panel, .sim-panel, .layout');
      targets.forEach(function(el) { ro.observe(el); });
    });
  }

  // 防拖动与防滚动穿透护栏：严禁画布、滑块或边界滚轮带跑外层主页面
  var INTERACTIVE_SURFACE_SELECTOR = 'canvas, svg, .canvas-panel, .sim-panel, input[type="range"]';

  function findScrollContainer(target) {
    var el = target && target.nodeType === 1 ? target : null;
    while (el && el !== document.documentElement) {
      var st = window.getComputedStyle(el);
      var canScrollY = (st.overflowY === 'auto' || st.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1;
      var canScrollX = (st.overflowX === 'auto' || st.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1;
      if (canScrollY || canScrollX) return { el: el, y: canScrollY, x: canScrollX };
      el = el.parentElement;
    }
    var docCanScroll = document.documentElement.scrollHeight > window.innerHeight + 1;
    return docCanScroll ? { el: document.scrollingElement || document.documentElement, y: true, x: false } : null;
  }

  document.addEventListener('pointerdown', function(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var hitSurface = target.closest(INTERACTIVE_SURFACE_SELECTOR);
    if (!hitSurface) return;
    if (!target.closest('button, a, select, input[type="text"], input[type="number"], textarea')) {
      try {
        if (window.getSelection) {
          var sel = window.getSelection();
          if (sel && sel.rangeCount > 0) sel.removeAllRanges();
        }
      } catch (err) {}
    }
    if (hitSurface.setPointerCapture && !target.closest('button, a, select')) {
      try { hitSurface.setPointerCapture(e.pointerId); } catch (err) {}
    }
  }, { passive: true });

  document.addEventListener('touchmove', function(e) {
    var target = e.target;
    if (target && target.closest && target.closest(INTERACTIVE_SURFACE_SELECTOR)) {
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('wheel', function(e) {
    var target = e.target;
    if (target && target.closest && target.closest('.canvas-panel, .sim-panel, canvas, svg')) {
      if (e.cancelable) e.preventDefault();
      return;
    }
    var sc = findScrollContainer(target);
    if (!sc) {
      if (e.cancelable) e.preventDefault();
      return;
    }
    var node = sc.el;
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
      var atTop = node.scrollTop <= 0 && e.deltaY < 0;
      var atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && e.deltaY > 0;
      if (atTop || atBottom) {
        if (e.cancelable) e.preventDefault();
      }
    }
  }, { passive: false });
})();
</script>`

  let out = rawHtml
  if (out.includes('</head>')) {
    out = out.replace('</head>', `${viewportMeta}\n${themeAndResponsiveCss}\n</head>`)
  } else {
    out = `${viewportMeta}\n${themeAndResponsiveCss}\n${out}`
  }

  if (out.includes('</body>')) {
    out = out.replace('</body>', `${patchScript}\n</body>`)
  } else {
    out = `${out}\n${patchScript}`
  }
  return out
}

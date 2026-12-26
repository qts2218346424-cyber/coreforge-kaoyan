import { useMemo, useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  Cpu,
  Flame,
  Landmark,
  Loader2,
  ScanSearch,
  Sigma,
  Sparkles,
  Table as TableIcon,
} from 'lucide-react'
import type {
  EvolutionOverview,
  MemoryOverview,
  RoleCatalogItem,
} from '../../services/api'
import type { CognitiveDomain } from '../../../shared/cognitive'

const DOMAIN_META: Record<
  CognitiveDomain,
  { label: string; short: string; color: string; bgCls: string; textCls: string }
> = {
  cs_408: {
    label: '408 计算机',
    short: '408',
    color: '#3b82f6',
    bgCls: 'bg-blue-500',
    textCls: 'text-blue-700 dark:text-blue-300',
  },
  math: {
    label: '考研数学',
    short: '数学',
    color: '#6366f1',
    bgCls: 'bg-indigo-500',
    textCls: 'text-indigo-700 dark:text-indigo-300',
  },
  english: {
    label: '考研英语',
    short: '英语',
    color: '#8b5cf6',
    bgCls: 'bg-violet-500',
    textCls: 'text-violet-700 dark:text-violet-300',
  },
  politics: {
    label: '考研政治',
    short: '政治',
    color: '#f43f5e',
    bgCls: 'bg-rose-500',
    textCls: 'text-rose-700 dark:text-rose-300',
  },
}

const LAYER_ORDER = ['working', 'session', 'episodic', 'semantic', 'profile'] as const

const LAYER_GUIDES: Record<string, string> = {
  working: '实时装载当前提问意图、学科路由与关联笔记，决定本轮回答用哪位导师与教学策略。',
  session: '压缩保留多轮对话关键结论与未解疑问，防止长对话遗忘前面推导过的步骤。',
  episodic: '精确记录每次刷题出错、改错转正与 SM-2 复习结果，支撑靶向复盘与策略结算。',
  semantic: '沉淀稳定双时序事实与薄弱考纲节点，区分“曾经不会”和“已攻克”状态跃迁。',
  profile: '聚合四科长期正确率、留存率与错因偏好，持续校准复习时间配比与讲解深度。',
}

function renderSmallRoleIcon(icon: string, className = 'w-4 h-4') {
  switch (icon) {
    case 'Sigma':
      return <Sigma className={className} />
    case 'Cpu':
      return <Cpu className={className} />
    case 'BookOpen':
      return <BookOpen className={className} />
    case 'Landmark':
      return <Landmark className={className} />
    case 'ScanSearch':
      return <ScanSearch className={className} />
    default:
      return <Compass className={className} />
  }
}

/* ───────────────────────── 1. 五层记忆架构流向图 ───────────────────────── */

interface MemoryArchitectureFlowProps {
  layers: MemoryOverview['layers']
  activeLayerId: string | null
  onSelectLayer: (layerId: string) => void
  onConsolidate: () => void
  busy: boolean
}

export function MemoryArchitectureFlow({
  layers,
  activeLayerId,
  onSelectLayer,
  onConsolidate,
  busy,
}: MemoryArchitectureFlowProps) {
  const orderedLayers = useMemo(() => {
    const map = new Map(layers.map(l => [l.id, l]))
    return LAYER_ORDER.map(id => map.get(id)).filter((x): x is MemoryOverview['layers'][number] => Boolean(x))
  }, [layers])

  const maxCount = Math.max(1, ...orderedLayers.map(l => l.count))
  const selectedLayer = orderedLayers.find(l => l.id === activeLayerId) || null

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50 flex items-center gap-2">
            <span className="w-1.5 h-4 rounded-full bg-indigo-500" />
            <span>五层认知记忆流水线（点击任意层聚焦明细）</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            瞬时任务感知 → 会话压缩 → 情景沉淀 → 双时序语义 → 长期学习画像，按身份隔离存储。
          </p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={onConsolidate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 cursor-pointer active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 motion-reduce:transform-none"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>巩固语义并刷新画像</span>
        </button>
      </div>

      {/* 五节点流向图：桌面横向流光连接，移动端纵向紧凑栅格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-stretch relative">
        {orderedLayers.map((layer, idx) => {
          const isSelected = activeLayerId === layer.id
          const ratio = layer.count > 0 ? Math.max(0.18, Math.min(1, layer.count / maxCount)) : 0.08
          const ringR = 16
          const ringC = 2 * Math.PI * ringR
          const dashOffset = ringC * (1 - ratio)
          const strokeColor =
            layer.status === 'active' ? '#10b981' : layer.status === 'ready' ? '#6366f1' : '#94a3b8'
          const badgeMeta =
            layer.status === 'active'
              ? { label: '活跃', cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25' }
              : layer.status === 'ready'
                ? { label: '就绪', cls: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25' }
                : { label: '待积累', cls: 'bg-slate-500/10 text-slate-600 dark:text-zinc-400 border-slate-400/25' }

          return (
            <div key={layer.id} className="relative flex flex-col">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectLayer(layer.id)}
                className={`group flex-1 text-left rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-all duration-200 cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 motion-reduce:transform-none ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-800 border-indigo-500/70 shadow-[0_8px_24px_-10px_rgba(99,102,241,0.35)] ring-1 ring-indigo-500/30'
                    : 'bg-white/90 dark:bg-zinc-900/90 border-slate-200/80 dark:border-white/10 hover:border-indigo-400/60 hover:bg-white dark:hover:bg-zinc-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold font-mono text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded-md bg-indigo-500/10">
                    L{idx + 1}
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-semibold ${badgeMeta.cls}`}>
                    {badgeMeta.label}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-zinc-100 truncate">{layer.name}</div>
                    <div className="text-2xl font-extrabold tabular-nums tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5">
                      {layer.count}
                    </div>
                  </div>
                  <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0 -rotate-90" aria-hidden="true">
                    <circle
                      cx="20"
                      cy="20"
                      r={ringR}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      className="text-slate-200/80 dark:text-white/10"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r={ringR}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={ringC}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-500 motion-reduce:transition-none"
                    />
                  </svg>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-snug line-clamp-2">
                  {layer.subtitle}
                </p>

                <div
                  className={`h-0.5 rounded-full transition-all duration-200 ${
                    isSelected ? 'bg-indigo-500 w-full' : 'bg-slate-200/60 dark:bg-white/10 w-1/3 group-hover:w-2/3'
                  }`}
                />
              </button>

              {idx < orderedLayers.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <line
                      x1="0"
                      y1="8"
                      x2="12"
                      y2="8"
                      stroke="#6366f1"
                      strokeWidth="1.6"
                      className="graph-link-flow"
                      opacity="0.7"
                    />
                    <path d="M9 4.5L13 8L9 11.5" fill="none" stroke="#6366f1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 选中层对 AI 辅导的实际作用提示条 */}
      <div className="rounded-xl border border-indigo-200/70 dark:border-indigo-500/25 bg-indigo-50/55 dark:bg-indigo-950/25 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded-md bg-indigo-600/12 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] shrink-0">
            {selectedLayer ? `${selectedLayer.name}` : '全局视图'}
          </span>
          <span className="text-slate-700 dark:text-zinc-200 leading-relaxed">
            {selectedLayer
              ? LAYER_GUIDES[selectedLayer.id] || selectedLayer.subtitle
              : '点击上方任意一层卡片，即可筛选聚焦该层证据，并查看它在 AI 辅导中的实际作用。'}
          </span>
        </div>
        {selectedLayer && (
          <button
            type="button"
            onClick={() => onSelectLayer('all')}
            className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer shrink-0"
          >
            恢复全层视图
          </button>
        )}
      </div>
    </section>
  )
}

/* ───────────────────────── 2. L5 四科能力雷达与留存仪表 ───────────────────────── */

interface SubjectCapabilityRadarProps {
  profile: MemoryOverview['profile']
  onNavigateDomain: (domain: CognitiveDomain) => void
}

export function SubjectCapabilityRadar({ profile, onNavigateDomain }: SubjectCapabilityRadarProps) {
  const [hoveredDomain, setHoveredDomain] = useState<CognitiveDomain | null>(null)

  const domainEntries = useMemo(() => {
    const order: CognitiveDomain[] = ['cs_408', 'math', 'english', 'politics']
    return order.map(domain => {
      const st = profile.subjectStats[domain]
      return {
        domain,
        meta: DOMAIN_META[domain],
        attempted: st?.attempted ?? 0,
        accuracy: st?.accuracy ?? null,
        activeErrors: st?.activeErrors ?? 0,
        value: st?.accuracy ?? 0,
      }
    })
  }, [profile])

  const hasAnyAttempt = domainEntries.some(d => d.attempted > 0)
  const weakest = useMemo(() => {
    const practiced = domainEntries.filter(d => d.attempted > 0 && d.accuracy !== null)
    if (practiced.length === 0) return domainEntries[0]
    return [...practiced].sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))[0]
  }, [domainEntries])

  const cx = 135
  const cy = 122
  const maxR = 78
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI] // 上:408 右:数学 下:英语 左:政治

  const polygonPoints = (vals: number[]) =>
    vals
      .map((v, i) => {
        const r = (Math.max(hasAnyAttempt ? 8 : 0, Math.min(100, v)) / 100) * maxR
        const x = cx + Math.cos(angles[i]) * r
        const y = cy + Math.sin(angles[i]) * r
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')

  const retentionPct = profile.retentionRate !== null ? Math.round(profile.retentionRate * 100) : null
  const arcLen = Math.PI * 52 // 半圆半径 52
  const retentionOffset = retentionPct !== null ? arcLen * (1 - retentionPct / 100) : arcLen
  const maxErrCount = Math.max(1, ...profile.dominantErrorTypes.map(x => x.count))
  const totalErrCount = profile.dominantErrorTypes.reduce((sum, x) => sum + x.count, 0)
  const hoveredItem = hoveredDomain ? domainEntries.find(d => d.domain === hoveredDomain) : null

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50 flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>L5 长期学习画像（v{profile.version}）</span>
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-2xs text-slate-500 dark:text-zinc-400 tabular-nums">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold">
            <Flame className="w-3 h-3" />
            近 7 天活跃 {profile.studyDays7d} 天
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-zinc-300 font-semibold">
            节奏：{profile.pacePreference === 'concise' ? '精炼' : profile.pacePreference === 'detailed' ? '细化' : '均衡'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* 左：可点击四科能力雷达 */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02] p-3.5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-zinc-400 mb-1">
            <span>点击雷达顶点直达该科强化</span>
            {hoveredItem ? (
              <span className="font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                {hoveredItem.meta.short}：{hoveredItem.accuracy !== null ? `${hoveredItem.accuracy}%` : '待测'}（{hoveredItem.attempted} 题）
              </span>
            ) : (
              <span>{hasAnyAttempt ? '当前正确率轮廓' : '待首次刷题点亮'}</span>
            )}
          </div>

          <svg viewBox="0 0 270 244" className="w-full max-w-[270px] h-52 overflow-visible" role="img" aria-label="四科学习能力雷达图">
            <defs>
              <linearGradient id="cogRadarFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.22" />
              </linearGradient>
            </defs>

            {/* 三层蛛网参考框 */}
            {[33, 66, 100].map(lvl => (
              <polygon
                key={lvl}
                points={polygonPoints([lvl, lvl, lvl, lvl])}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray={lvl === 100 ? undefined : '3 3'}
                className="text-slate-300/80 dark:text-white/15"
              />
            ))}

            {/* 坐标轴线 */}
            {angles.map((ang, i) => (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(ang) * maxR}
                y2={cy + Math.sin(ang) * maxR}
                stroke="currentColor"
                strokeWidth="1"
                className="text-slate-300/70 dark:text-white/15"
              />
            ))}

            {/* 基线虚影或实际多边形 */}
            <polygon
              points={polygonPoints(hasAnyAttempt ? domainEntries.map(d => d.value) : [45, 45, 45, 45])}
              fill={hasAnyAttempt ? 'url(#cogRadarFill)' : 'rgba(148,163,184,0.12)'}
              stroke={hasAnyAttempt ? '#6366f1' : '#94a3b8'}
              strokeWidth="2"
              strokeDasharray={hasAnyAttempt ? undefined : '4 4'}
              className="transition-all duration-300"
            />

            {/* 可点击四科顶点 */}
            {domainEntries.map((item, i) => {
              const r = (Math.max(hasAnyAttempt ? 8 : 45, Math.min(100, hasAnyAttempt ? item.value : 45)) / 100) * maxR
              const x = cx + Math.cos(angles[i]) * r
              const y = cy + Math.sin(angles[i]) * r
              const lx = cx + Math.cos(angles[i]) * (maxR + 28)
              const ly = cy + Math.sin(angles[i]) * (maxR + 22)
              const isHov = hoveredDomain === item.domain
              return (
                <g
                  key={item.domain}
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.meta.label}，正确率 ${item.accuracy !== null ? `${item.accuracy}%` : '待测'}，点击前往强化`}
                  onClick={() => onNavigateDomain(item.domain)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onNavigateDomain(item.domain)
                    }
                  }}
                  onMouseEnter={() => setHoveredDomain(item.domain)}
                  onMouseLeave={() => setHoveredDomain(null)}
                  onFocus={() => setHoveredDomain(item.domain)}
                  onBlur={() => setHoveredDomain(null)}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle cx={x} cy={y} r={isHov ? 11 : 8} fill={item.meta.color} fillOpacity={isHov ? 0.25 : 0.14} />
                  <circle cx={x} cy={y} r={isHov ? 5.5 : 4.2} fill={item.meta.color} stroke="#ffffff" strokeWidth="1.5" />
                  <text
                    x={lx}
                    y={ly - 2}
                    textAnchor="middle"
                    className="fill-slate-800 dark:fill-zinc-100 text-[11px] font-bold"
                  >
                    {item.meta.short}
                  </text>
                  <text
                    x={lx}
                    y={ly + 11}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-zinc-400 text-[10px] font-semibold tabular-nums"
                  >
                    {item.accuracy !== null ? `${item.accuracy}%` : '待测'}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* 语义化数值与最弱学科快捷行动 */}
          <dl className="sr-only">
            {domainEntries.map(d => (
              <div key={d.domain}>
                <dt>{d.meta.label}</dt>
                <dd>{d.accuracy !== null ? `${d.accuracy}%` : '待测'}，已练 {d.attempted} 题，待改 {d.activeErrors} 错</dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={() => onNavigateDomain(weakest.domain)}
            className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600/10 hover:bg-indigo-600 text-indigo-700 dark:text-indigo-300 hover:text-white text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>
              {hasAnyAttempt
                ? `优先攻克最弱项：${weakest.meta.label}${weakest.accuracy !== null ? ` (${weakest.accuracy}%)` : ''}`
                : `去完成首组${weakest.meta.label}测验点亮雷达`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 右：SM-2 留存率半圆仪表 + 四科卡片 + 高频错因占比 */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02] p-3.5 flex items-center gap-4">
            <div className="relative w-32 h-[74px] shrink-0">
              <svg viewBox="0 0 130 74" className="w-full h-full overflow-visible" role="img" aria-label="SM-2 记忆留存率仪表">
                <defs>
                  <linearGradient id="sm2ArcGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                <path
                  d="M 13 64 A 52 52 0 0 1 117 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="text-slate-200 dark:text-white/10"
                />
                <path
                  d="M 13 64 A 52 52 0 0 1 117 64"
                  fill="none"
                  stroke="url(#sm2ArcGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={arcLen}
                  strokeDashoffset={retentionOffset}
                  className="transition-all duration-500 motion-reduce:transition-none"
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 text-center">
                <div className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-white leading-none">
                  {retentionPct !== null ? `${retentionPct}%` : '待积累'}
                </div>
              </div>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-zinc-100">SM-2 长期记忆留存率</div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                {retentionPct !== null
                  ? retentionPct >= 75
                    ? '当前间隔复习效果稳健，可逐步提升综合题比重。'
                    : '建议优先清空到期易忘闪卡，稳固记忆提取链路。'
                  : '完成闪卡复习评分后自动计算长期留存曲线。'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {domainEntries.map(item => (
              <button
                key={item.domain}
                type="button"
                onClick={() => onNavigateDomain(item.domain)}
                className="text-left rounded-xl border border-slate-200/70 dark:border-white/10 bg-white dark:bg-zinc-800/50 hover:border-indigo-400/70 p-3 space-y-1 transition-all cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-200 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${item.meta.bgCls}`} />
                    {item.meta.label}
                  </span>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                </div>
                <div className={`text-lg font-extrabold tabular-nums ${item.meta.textCls}`}>
                  {item.accuracy !== null ? `${item.accuracy}%` : '待测'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
                  已练 {item.attempted} 题 · 待改 {item.activeErrors} 错
                </div>
              </button>
            ))}
          </div>

          {profile.dominantErrorTypes.length > 0 && (
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-3 space-y-2">
              <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">高频错因占比</div>
              <div className="space-y-1.5">
                {profile.dominantErrorTypes.slice(0, 4).map(err => {
                  const pct = totalErrCount > 0 ? Math.round((err.count / totalErrCount) * 100) : 0
                  const w = Math.max(10, Math.round((err.count / maxErrCount) * 100))
                  return (
                    <div key={err.type} className="space-y-0.5">
                      <div className="flex items-center justify-between text-[11px] tabular-nums">
                        <span className="font-medium text-slate-700 dark:text-zinc-200">{err.type}</span>
                        <span className="text-slate-500 dark:text-zinc-400">{err.count} 道 · {pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-rose-500/12 overflow-hidden">
                        <div className="h-full rounded-full bg-rose-500 transition-all duration-300" style={{ width: `${w}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 3. 六角色星轨协同拓扑图 ───────────────────────── */

interface MultiAgentConstellationProps {
  roster: RoleCatalogItem[]
  selectedRoleId: string | null
  activeContributionRoles?: string[]
  contributionModes?: Record<string, 'llm' | 'rule'>
  onSelectRole: (role: RoleCatalogItem) => void
}

const SATELLITE_POSITIONS = [
  { x: 180, y: 42 },  // 正上
  { x: 306, y: 112 }, // 右上
  { x: 264, y: 238 }, // 右下
  { x: 96, y: 238 },  // 左下
  { x: 54, y: 112 },  // 左上
]

const ROLE_COLORS: Record<string, string> = {
  head_coach: '#6366f1',
  math_tutor: '#4f46e5',
  cs408_tutor: '#0284c7',
  english_tutor: '#7c3aed',
  politics_tutor: '#e11d48',
  review_analyst: '#059669',
}

export function MultiAgentConstellation({
  roster,
  selectedRoleId,
  activeContributionRoles = [],
  contributionModes = {},
  onSelectRole,
}: MultiAgentConstellationProps) {
  const centerRole = roster.find(r => r.id === 'head_coach') || roster[0]
  const satellites = roster.filter(r => r.id !== centerRole?.id).slice(0, 5)
  const activeSet = new Set(activeContributionRoles)
  const focusedRole = roster.find(r => r.id === selectedRoleId) || centerRole

  const cx = 180
  const cy = 152

  if (!centerRole) return null

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-900/70 p-4 sm:p-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* 左：SVG 星轨协同拓扑 */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-zinc-400 mb-1">
            <span className="font-semibold text-slate-700 dark:text-zinc-200">点击任意导师节点切换专属会诊模板</span>
            {activeSet.size > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                本次会诊已协同 {activeSet.size} 位导师
              </span>
            ) : (
              <span>待发起会诊点亮协同连线</span>
            )}
          </div>

          <svg viewBox="0 0 360 288" className="w-full max-w-[360px] h-60 sm:h-64 overflow-visible" role="img" aria-label="六角色多智能体星轨协同拓扑图">
            {/* 星轨参考圆 */}
            <circle cx={cx} cy={cy} r="108" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 5" className="text-slate-300/80 dark:text-white/15" />
            <circle cx={cx} cy={cy} r="62" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" className="text-indigo-300 dark:text-indigo-500/30" />

            {/* 曲线连接与协同信号流光 */}
            {satellites.map((role, idx) => {
              const pos = SATELLITE_POSITIONS[idx]
              const mx = (cx + pos.x) / 2 + (pos.y - cy) * 0.08
              const my = (cy + pos.y) / 2 - (pos.x - cx) * 0.08
              const isLit = activeSet.has(role.id) || selectedRoleId === role.id
              const color = ROLE_COLORS[role.id] || '#6366f1'
              return (
                <g key={`link-${role.id}`}>
                  <path
                    d={`M ${cx} ${cy} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${pos.x} ${pos.y}`}
                    fill="none"
                    stroke={isLit ? color : 'currentColor'}
                    strokeWidth={isLit ? 2.2 : 1.4}
                    strokeOpacity={isLit ? 0.78 : 0.28}
                    className={isLit ? 'graph-link-flow' : 'text-slate-400 dark:text-zinc-500'}
                  />
                </g>
              )
            })}

            {/* 中央总教练节点 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`${centerRole.name}，${centerRole.title}`}
              onClick={() => onSelectRole(centerRole)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectRole(centerRole)
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {(selectedRoleId === centerRole.id || activeSet.has(centerRole.id)) && (
                <circle cx={cx} cy={cy} r="36" fill="none" stroke="#6366f1" strokeWidth="2" className="viz-pulse-ring" />
              )}
              <circle
                cx={cx}
                cy={cy}
                r="29"
                fill="#4f46e5"
                stroke="#ffffff"
                strokeWidth="2.5"
                className="transition-transform duration-200 hover:scale-105 motion-reduce:transform-none"
              />
              <text x={cx} y={cy + 2} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                总教练
              </text>
              <text x={cx} y={cy + 44} textAnchor="middle" className="fill-slate-600 dark:fill-zinc-300 text-[10px] font-semibold">
                {centerRole.title}
              </text>
            </g>

            {/* 5 个卫星导师节点 */}
            {satellites.map((role, idx) => {
              const pos = SATELLITE_POSITIONS[idx]
              const isSel = selectedRoleId === role.id
              const isLit = activeSet.has(role.id)
              const mode = contributionModes[role.id]
              const color = ROLE_COLORS[role.id] || '#6366f1'
              const shortLabel = role.name.replace('导师', '').replace('分析师', '复盘')
              return (
                <g
                  key={role.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${role.name}，${role.title}`}
                  onClick={() => onSelectRole(role)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelectRole(role)
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {(isSel || isLit) && (
                    <circle cx={pos.x} cy={pos.y} r="28" fill="none" stroke={color} strokeWidth="1.8" className={isSel ? 'viz-pulse-ring' : undefined} strokeOpacity="0.65" />
                  )}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="21"
                    fill={isSel || isLit ? color : '#ffffff'}
                    stroke={color}
                    strokeWidth={isSel ? 2.8 : 2}
                    className="dark:fill-zinc-800 transition-all duration-200"
                  />
                  {mode && (
                    <circle
                      cx={pos.x + 15}
                      cy={pos.y - 14}
                      r="5"
                      fill={mode === 'llm' ? '#10b981' : '#f59e0b'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  )}
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fill={isSel || isLit ? '#ffffff' : color}
                    fontSize="11"
                    fontWeight="700"
                    className={isSel || isLit ? '' : 'dark:fill-zinc-100'}
                  >
                    {shortLabel}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 34}
                    textAnchor="middle"
                    className="fill-slate-700 dark:fill-zinc-300 text-[10px] font-semibold"
                  >
                    {role.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* 右：当前聚焦导师专长卡片 */}
        <div className="lg:col-span-5 space-y-3">
          {focusedRole && (
            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-800/70 p-4 space-y-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: ROLE_COLORS[focusedRole.id] || '#4f46e5' }}
                >
                  {renderSmallRoleIcon(focusedRole.icon, 'w-5 h-5')}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-zinc-50 truncate">{focusedRole.name}</div>
                  <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">{focusedRole.title}</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">{focusedRole.focus}</p>
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-zinc-300 font-medium">
                  负责域：{focusedRole.domain}
                </span>
                {contributionModes[focusedRole.id] && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold">
                    {contributionModes[focusedRole.id] === 'llm' ? '模型深度协同' : '离线规则诊断'}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-indigo-700 dark:text-indigo-300 bg-indigo-500/8 rounded-lg px-2.5 py-2 leading-snug">
                已为你切换下方诊断问题为该导师高频实战场景，点击「极速规则会诊」或「AI 深度协同会诊」即可启动。
              </p>
            </div>
          )}

          {/* 快捷角色切换条 */}
          <div className="flex flex-wrap gap-1.5">
            {roster.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRole(r)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  selectedRoleId === r.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-zinc-800/60 border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 hover:border-indigo-400'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 4. 进化提案时间配比堆叠条 ───────────────────────── */

interface TimeAllocationDiffBarProps {
  minutes: Record<CognitiveDomain, number>
  dailyHours: number
}

export function TimeAllocationDiffBar({ minutes, dailyHours }: TimeAllocationDiffBarProps) {
  const order: CognitiveDomain[] = ['cs_408', 'math', 'english', 'politics']
  const totalMin = Math.max(1, order.reduce((s, k) => s + Math.max(0, minutes[k] || 0), 0))

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
        <span className="font-semibold text-slate-700 dark:text-zinc-200">建议每日复习时间分配</span>
        <span>总计 {dailyHours} 小时（{totalMin} 分钟）</span>
      </div>
      <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-200/70 dark:bg-white/10 p-0.5 gap-0.5" role="img" aria-label="每日各科建议复习时间堆叠条">
        {order.map(dom => {
          const m = Math.max(0, minutes[dom] || 0)
          const pct = (m / totalMin) * 100
          if (pct <= 0) return null
          return (
            <div
              key={dom}
              style={{ width: `${pct}%`, backgroundColor: DOMAIN_META[dom].color }}
              title={`${DOMAIN_META[dom].label}：${m} 分钟（${Math.round(pct)}%）`}
              className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-300"
            />
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] tabular-nums">
        {order.map(dom => {
          const m = Math.max(0, minutes[dom] || 0)
          const pct = Math.round((m / totalMin) * 100)
          return (
            <span key={dom} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-zinc-300">
              <span className={`w-2 h-2 rounded-full ${DOMAIN_META[dom].bgCls}`} />
              <span>{DOMAIN_META[dom].short}</span>
              <strong className="text-slate-900 dark:text-white">{m}m</strong>
              <span className="text-slate-400">({pct}%)</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

/* ───────────────────────── 5. 教学策略效果可视化排行 ───────────────────────── */

interface StrategyEffectivenessChartProps {
  stats: EvolutionOverview['stats']
  strategyNameMap: Map<string, string>
}

export function StrategyEffectivenessChart({ stats, strategyNameMap }: StrategyEffectivenessChartProps) {
  const [showTable, setShowTable] = useState(false)

  const sortedStats = useMemo(
    () => [...stats].sort((a, b) => b.effectivenessScore - a.effectivenessScore),
    [stats]
  )

  if (sortedStats.length === 0) {
    return (
      <p className="text-xs text-slate-500 dark:text-zinc-400 py-6 text-center">
        暂无已结算策略样本。随 AI 辅导 + 后续刷题交卷自动沉淀量化分数。
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500 dark:text-zinc-400">
          按贝叶斯平滑效果分降序排列，分数越高代表该策略提分转正越稳健
        </span>
        <button
          type="button"
          onClick={() => setShowTable(v => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-[11px] font-semibold text-slate-600 dark:text-zinc-300 hover:border-indigo-400 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {showTable ? <BarChart3 className="w-3.5 h-3.5" /> : <TableIcon className="w-3.5 h-3.5" />}
          <span>{showTable ? '查看排行条' : '切换明细表'}</span>
        </button>
      </div>

      {showTable ? (
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-left text-slate-500 dark:text-zinc-400">
                <th className="py-2 pr-3 font-semibold">学科</th>
                <th className="py-2 pr-3 font-semibold">策略</th>
                <th className="py-2 pr-3 font-semibold text-right">样本</th>
                <th className="py-2 pr-3 font-semibold text-right">转正率</th>
                <th className="py-2 pr-3 font-semibold text-right">效果分</th>
                <th className="py-2 font-semibold text-right">置信度</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 tabular-nums">
              {sortedStats.map(row => (
                <tr key={`${row.domain}-${row.strategy}`}>
                  <td className="py-2 pr-3 font-medium">{DOMAIN_META[row.domain]?.label || row.domain}</td>
                  <td className="py-2 pr-3">{strategyNameMap.get(row.strategy) || row.strategy}</td>
                  <td className="py-2 pr-3 text-right">{row.successes}/{row.trials}</td>
                  <td className="py-2 pr-3 text-right">{Math.round(row.recoveryRate * 100)}%</td>
                  <td className="py-2 pr-3 text-right font-bold text-indigo-700 dark:text-indigo-300">{row.effectivenessScore}</td>
                  <td className="py-2 text-right">{Math.round(row.confidence * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-2.5">
          {sortedStats.map((row, idx) => {
            const meta = DOMAIN_META[row.domain] || DOMAIN_META.math
            const scorePct = Math.max(8, Math.min(100, row.effectivenessScore))
            const confPct = Math.round(row.confidence * 100)
            const recPct = Math.round(row.recoveryRate * 100)
            return (
              <div
                key={`${row.domain}-${row.strategy}`}
                className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02] p-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-slate-200/80 dark:bg-white/10 text-[10px] font-bold flex items-center justify-center tabular-nums shrink-0">
                      {idx + 1}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: meta.color }}>
                      {meta.short}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-zinc-100 truncate">
                      {strategyNameMap.get(row.strategy) || row.strategy}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px] tabular-nums shrink-0">
                    <span className="text-slate-500 dark:text-zinc-400">
                      转正 {row.successes}/{row.trials}（{recPct}%）
                    </span>
                    <span className="font-extrabold text-sm text-indigo-700 dark:text-indigo-300">
                      {row.effectivenessScore}
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${scorePct}%`, backgroundColor: meta.color }}
                  />
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-zinc-400 tabular-nums">
                  <span>统计置信度</span>
                  <div className="w-24 h-1 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${confPct}%` }} />
                  </div>
                  <span>{confPct}%</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

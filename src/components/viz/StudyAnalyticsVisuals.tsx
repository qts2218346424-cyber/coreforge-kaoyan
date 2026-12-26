import { useMemo } from 'react'
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowRight, Flame, Sparkles, Target } from 'lucide-react'
import type { StudyProgressOverview } from '../../services/api'

/* ───────────────────────── 1. 综合备考就绪度 240° 仪表 ───────────────────────── */

interface ReadinessHeroGaugeProps {
  weeklyPct: number
  errorMasteryPct: number
  syllabusPct: number
  overallAccuracy: number
  totalAttempted: number
  streakDays: number
  onPrimaryAction: () => void
}

export function ReadinessHeroGauge({
  weeklyPct,
  errorMasteryPct,
  syllabusPct,
  overallAccuracy,
  totalAttempted,
  streakDays,
  onPrimaryAction,
}: ReadinessHeroGaugeProps) {
  const isActivated = totalAttempted > 0
  const readinessScore = isActivated
    ? Math.round(weeklyPct * 0.25 + errorMasteryPct * 0.25 + syllabusPct * 0.25 + overallAccuracy * 0.25)
    : 0

  // 找到当前最拖后腿的一项给出精准建议
  const weakestMetric = useMemo(() => {
    const items = [
      { key: 'weekly', label: '本周刷题量', pct: weeklyPct },
      { key: 'errors', label: '错题消灭率', pct: errorMasteryPct },
      { key: 'syllabus', label: '考纲绿灯率', pct: syllabusPct },
      { key: 'accuracy', label: '综合正确率', pct: overallAccuracy },
    ]
    return items.sort((a, b) => a.pct - b.pct)[0]
  }, [weeklyPct, errorMasteryPct, syllabusPct, overallAccuracy])

  // 240° 圆弧路径计算（cx=86, cy=84, r=64, -210° -> +30°）
  const r = 60
  const cx = 84
  const cy = 78
  const startDeg = -210
  const sweepDeg = 240
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const arcPath = (endRatio: number) => {
    const endDeg = startDeg + sweepDeg * Math.max(0.01, Math.min(1, endRatio))
    const x1 = cx + r * Math.cos(toRad(startDeg))
    const y1 = cy + r * Math.sin(toRad(startDeg))
    const x2 = cx + r * Math.cos(toRad(endDeg))
    const y2 = cy + r * Math.sin(toRad(endDeg))
    const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
  }

  return (
    <div className="viz-contain-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-5 shadow-xs flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">备考综合就绪指数</h3>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 tabular-nums">
          <Flame className="w-3 h-3" />
          连续 {streakDays} 天
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-[168px] h-[132px] shrink-0">
          <svg viewBox="0 0 168 138" className="w-full h-full overflow-visible" role="img" aria-label={isActivated ? `备考综合就绪指数 ${readinessScore} 分` : '备考就绪指数待激活'}>
            <defs>
              <linearGradient id="readinessGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="55%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <path
              d={arcPath(1)}
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-slate-100 dark:text-white/10"
            />
            {isActivated && (
              <path
                d={arcPath(readinessScore / 100)}
                fill="none"
                stroke="url(#readinessGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                className="transition-all duration-700 motion-reduce:transition-none"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
            {isActivated ? (
              <>
                <span className="text-3xl font-extrabold tabular-nums tracking-tight text-slate-900 dark:text-white leading-none">
                  {readinessScore}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 mt-1">
                  综合指数 / 100
                </span>
              </>
            ) : (
              <>
                <span className="text-base font-bold text-slate-700 dark:text-zinc-200">待激活</span>
                <span className="text-[10px] text-slate-400 mt-0.5">需完成首组练习</span>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {[
            { label: '本周刷题', pct: weeklyPct, color: 'bg-blue-500' },
            { label: '错题消灭', pct: errorMasteryPct, color: 'bg-emerald-500' },
            { label: '考纲点亮', pct: syllabusPct, color: 'bg-amber-500' },
          ].map(item => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-slate-600 dark:text-zinc-300 font-medium">{item.label}</span>
                <span className="font-bold text-slate-900 dark:text-white">{item.pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${item.color} transition-all duration-500`} style={{ width: `${Math.min(100, item.pct)}%` }} />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={onPrimaryAction}
            className="w-full mt-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-black dark:hover:bg-indigo-700 text-white text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Target className="w-3.5 h-3.5" />
            <span>{isActivated ? `聚焦短板：${weakestMetric.label}` : '立即刷一组题激活指数'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── 2. 近 7 日刷题量 + 正确率复合双轴图 ───────────────────────── */

interface WeeklyComboTrendChartProps {
  weeklyTrend: StudyProgressOverview['weeklyTrend']
  onGoQuiz: () => void
}

export function WeeklyComboTrendChart({ weeklyTrend, onGoQuiz }: WeeklyComboTrendChartProps) {
  const hasWeeklyPractice = weeklyTrend.some(d => d.attempted > 0)

  return (
    <div className="viz-contain-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">近 7 天刷题量与正确率双轴趋势</h3>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">
            柱状看训练强度，折线看真实准确率曲线
          </p>
        </div>
        <span className="text-[11px] text-slate-400 dark:text-zinc-500">来自真实交卷记录</span>
      </div>

      {hasWeeklyPractice ? (
        <div className="h-[248px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={weeklyTrend} margin={{ top: 8, right: 6, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="barAttemptedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.55" />
                </linearGradient>
                <linearGradient id="barCorrectGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.22)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" allowDecimals={false} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} unit="%" tick={{ fill: '#10b981', fontSize: 11 }} axisLine={false} tickLine={false} width={38} />
              <Tooltip
                cursor={{ fill: 'rgba(99,102,241,0.06)' }}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null
                  const row = payload[0].payload as StudyProgressOverview['weeklyTrend'][number]
                  return (
                    <div className="rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-3 py-2 shadow-lg text-xs tabular-nums space-y-1">
                      <div className="font-bold text-slate-900 dark:text-zinc-50">{label}</div>
                      <div className="text-indigo-600 dark:text-indigo-300">做题总数：{row.attempted} 题</div>
                      <div className="text-emerald-600 dark:text-emerald-300">答对题数：{row.correct} 题</div>
                      <div className="text-amber-600 dark:text-amber-300">正确率：{row.accuracy}%</div>
                      <div className="text-slate-500 dark:text-zinc-400">完成场次：{row.sessions} 场</div>
                    </div>
                  )
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar yAxisId="left" dataKey="attempted" name="做题总数" fill="url(#barAttemptedGrad)" radius={[6, 6, 0, 0]} maxBarSize={26} />
              <Bar yAxisId="left" dataKey="correct" name="答对题数" fill="url(#barCorrectGrad)" radius={[6, 6, 0, 0]} maxBarSize={26} />
              <Line yAxisId="right" type="monotone" dataKey="accuracy" name="正确率(%)" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3.5, fill: '#f59e0b', strokeWidth: 1.5, stroke: '#ffffff' }} activeDot={{ r: 5.5 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-[248px] flex flex-col items-center justify-center text-center bg-slate-50/70 dark:bg-white/[0.02] rounded-xl border border-dashed border-slate-200 dark:border-white/15 px-4 space-y-2.5">
          <div className="flex items-end gap-1.5 h-10 opacity-35" aria-hidden="true">
            {[16, 26, 20, 34, 24, 38, 30].map((h, i) => (
              <div key={i} className="w-3 rounded-t-md bg-indigo-400" style={{ height: `${h}px` }} />
            ))}
          </div>
          <div className="text-xs font-semibold text-slate-700 dark:text-zinc-200">近 7 天暂无提交的做题记录</div>
          <div className="text-[11px] text-slate-500 dark:text-zinc-400 max-w-sm">
            完成一次练习交卷后，这里会自动点亮每日刷题柱状图与正确率折线。
          </div>
          <button
            type="button"
            onClick={onGoQuiz}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            立即去做一组题 →
          </button>
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── 3. 四科推进与正确率平衡雷达 ───────────────────────── */

interface SubjectBalanceRadarProps {
  subjects: StudyProgressOverview['subjects']
  onNavigateSubject: (route: string) => void
}

const STAGE_PCT_MAP: Record<string, number> = {
  not_started: 8,
  foundation: 35,
  reinforcement: 65,
  sprint: 85,
  mock: 95,
}

const SUBJECT_ROUTE_MAP: Record<string, string> = {
  cs_408: '/quiz?domain=cs_408',
  math: '/quiz?domain=math',
  english: '/english',
  politics: '/politics',
}

export function SubjectBalanceRadar({ subjects, onNavigateSubject }: SubjectBalanceRadarProps) {
  const radarData = useMemo(
    () =>
      subjects.map(s => {
        const masteryPct = s.mastery && s.mastery.total > 0 ? Math.round((s.mastery.green / s.mastery.total) * 100) : 0
        const realScore = s.accuracy ?? masteryPct
        return {
          key: s.key,
          subject: s.name.replace('考研', ''),
          stagePct: STAGE_PCT_MAP[s.stage] ?? 10,
          realScore,
          attempted: s.attemptedQuestions,
        }
      }),
    [subjects]
  )

  const weakestSubj = useMemo(() => {
    if (radarData.length === 0) return null
    return [...radarData].sort((a, b) => (a.realScore + a.stagePct * 0.3) - (b.realScore + b.stagePct * 0.3))[0]
  }, [radarData])

  return (
    <div className="viz-contain-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-5 shadow-xs flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">四科均衡雷达图</h3>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">对比计划阶段推进度与真实战绩</p>
        </div>
      </div>

      <div className="h-[196px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="68%">
            <PolarGrid stroke="rgba(148,163,184,0.3)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="阶段推进" dataKey="stagePct" stroke="#6366f1" fill="#6366f1" fillOpacity={0.22} strokeWidth={2} />
            <Radar name="真实掌握" dataKey="realScore" stroke="#10b981" fill="#10b981" fillOpacity={0.28} strokeWidth={2} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const row = payload[0].payload
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 px-3 py-2 shadow-lg text-xs tabular-nums space-y-0.5">
                    <div className="font-bold text-slate-900 dark:text-white">{row.subject}</div>
                    <div className="text-indigo-600 dark:text-indigo-300">阶段推进：{row.stagePct}%</div>
                    <div className="text-emerald-600 dark:text-emerald-300">真实掌握/正确率：{row.realScore}%</div>
                    <div className="text-slate-500 dark:text-zinc-400">已刷：{row.attempted} 题</div>
                  </div>
                )
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <dl className="sr-only">
        {radarData.map(r => (
          <div key={r.key}>
            <dt>{r.subject}</dt>
            <dd>阶段推进 {r.stagePct}%，真实掌握 {r.realScore}%</dd>
          </div>
        ))}
      </dl>

      {weakestSubj && (
        <button
          type="button"
          onClick={() => onNavigateSubject(SUBJECT_ROUTE_MAP[weakestSubj.key] || '/quiz')}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-slate-200/70 dark:border-white/10 text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span className="text-slate-600 dark:text-zinc-300">
            当前短板科目：<strong className="text-slate-900 dark:text-white">{weakestSubj.subject}</strong>（掌握 {weakestSubj.realScore}%）
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-indigo-600 dark:text-indigo-300 shrink-0">
            去补强 <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      )}
    </div>
  )
}

/* ───────────────────────── 4. 错因环形分布与可点击归因条 ───────────────────────── */

const ERROR_COLORS = ['#f43f5e', '#f59e0b', '#6366f1', '#0ea5e9', '#8b5cf6', '#64748b']

interface ErrorCauseDonutChartProps {
  distribution: StudyProgressOverview['errorTypeDistribution']
  totalErrors: number
  onOpenErrors: () => void
}

export function ErrorCauseDonutChart({ distribution, totalErrors, onOpenErrors }: ErrorCauseDonutChartProps) {
  const sorted = useMemo(
    () => [...distribution].sort((a, b) => b.count - a.count),
    [distribution]
  )
  const nonZero = sorted.filter(item => item.count > 0)
  const sumCount = nonZero.reduce((acc, item) => acc + item.count, 0)
  const maxCnt = Math.max(1, ...sorted.map(d => d.count))

  return (
    <div className="viz-contain-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">高频错因环形分布</h3>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">点击任意错因直达错题攻克中心</p>
        </div>
        <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 tabular-nums">总计 {totalErrors} 道</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 relative h-[168px]">
          {nonZero.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nonZero}
                  dataKey="count"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={70}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {nonZero.map((entry, idx) => (
                    <Cell key={entry.name} fill={ERROR_COLORS[idx % ERROR_COLORS.length]} className="cursor-pointer" onClick={onOpenErrors} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const row = payload[0].payload
                    const pct = sumCount > 0 ? Math.round((row.count / sumCount) * 100) : 0
                    return (
                      <div className="rounded-lg border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 px-2.5 py-1.5 shadow-md text-xs tabular-nums">
                        <span className="font-bold">{row.name}</span>：{row.count} 题（{pct}%）
                      </div>
                    )
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border-[12px] border-slate-100 dark:border-white/10" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white leading-none">{totalErrors}</span>
            <span className="text-[10px] text-slate-400 mt-1">累计错题</span>
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2">
          {sorted.map((item, idx) => {
            const pct = sumCount > 0 ? Math.round((item.count / sumCount) * 100) : 0
            const barW = item.count > 0 ? Math.max(8, Math.round((item.count / maxCnt) * 100)) : 0
            const color = ERROR_COLORS[idx % ERROR_COLORS.length]
            return (
              <button
                key={item.name}
                type="button"
                onClick={onOpenErrors}
                className="w-full text-left group rounded-lg px-2 py-1 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="font-medium text-slate-700 dark:text-zinc-200 flex items-center gap-1.5 truncate">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0 ml-2">
                    {item.count} 题{sumCount > 0 ? ` · ${pct}%` : ''}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${barW}%`, backgroundColor: color }} />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

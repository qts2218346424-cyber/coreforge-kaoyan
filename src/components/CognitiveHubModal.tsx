import { createPortal } from 'react-dom'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  Layers,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import {
  cognitiveApi,
  type CollaborationReport,
  type EvolutionOverview,
  type MemoryOverview,
  type RoleCatalogItem,
} from '../services/api'
import {
  MemoryArchitectureFlow,
  MultiAgentConstellation,
  StrategyEffectivenessChart,
  SubjectCapabilityRadar,
  TimeAllocationDiffBar,
} from './viz/CognitiveVisuals'
import { MarkdownRenderer } from './MarkdownRenderer'

function cleanTruncatedMath(input?: string): string {
  const s = String(input || '').replace(/\s+/g, ' ').trim()
  if (!s) return ''
  // 统计非转义单 $ 位置，跳过 $$ 块分隔符
  const singleDollarPositions: number[] = []
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue }
    if (s[i] === '$') {
      if (s[i + 1] === '$') { i++; continue }
      singleDollarPositions.push(i)
    }
  }
  if (singleDollarPositions.length % 2 === 1) {
    const lastOpen = singleDollarPositions[singleDollarPositions.length - 1]
    return `${s.slice(0, lastOpen).replace(/[，,；;、：:\s]+$/, '')}…`
  }
  return s
}

export type CognitiveHubTab = 'memory' | 'team' | 'evolution'

interface CognitiveHubModalProps {
  isOpen: boolean
  onClose: () => void
  initialTab?: CognitiveHubTab
  sessionId?: string
}

const DOMAIN_NAMES: Record<string, string> = {
  cs_408: '408 计算机',
  math: '考研数学',
  english: '考研英语',
  politics: '考研政治',
  general: '综合',
}

const OUTCOME_BADGES: Record<string, { label: string; cls: string }> = {
  positive: { label: '正向', cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25' },
  negative: { label: '需复盘', cls: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25' },
  neutral: { label: '记录', cls: 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-400/25' },
}

const PROPOSAL_STATUS_META: Record<string, { label: string; cls: string }> = {
  pending: { label: '待确认', cls: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25' },
  applied: { label: '已采纳', cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25' },
  reverted: { label: '已撤销', cls: 'bg-slate-500/12 text-slate-600 dark:text-slate-300 border-slate-400/25' },
  dismissed: { label: '已忽略', cls: 'bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-400/20' },
}

const QUICK_SCENARIOS = [
  '全科近七天协同复盘，给出今日最优时间侧重',
  '数学 + 408 联合冲刺诊断与提分策略',
  '针对近期反复出错题目开展深度复盘会诊',
]

const ROLE_QUICK_PROMPTS: Record<string, string> = {
  head_coach: '全科近七天协同复盘，给出今日最优时间侧重',
  math_tutor: '数学高数/线代近阶段高频失分点诊断与破局训练计划',
  cs408_tutor: '408 数据结构/操作系统/计组/计网重点联动串讲与刷题路线',
  english_tutor: '英语阅读长难句与词汇留存弱项突破方案',
  politics_tutor: '政治马原辩证法与史纲选择题易混淆点速查',
  review_analyst: '针对近期反复出错题目开展深度错因归因与变式复盘会诊',
}

const DOMAIN_ROUTES: Record<string, string> = {
  cs_408: '/quiz?domain=cs_408',
  math: '/quiz?domain=math',
  english: '/english',
  politics: '/politics',
}

export default function CognitiveHubModal({
  isOpen,
  onClose,
  initialTab = 'memory',
  sessionId,
}: CognitiveHubModalProps) {
  const navigate = useNavigate()
  const [tab, setTab] = useState<CognitiveHubTab>(initialTab)
  const [memory, setMemory] = useState<MemoryOverview | null>(null)
  const [selectedMemoryLayer, setSelectedMemoryLayer] = useState<string>('all')
  const [roster, setRoster] = useState<RoleCatalogItem[]>([])
  const [selectedRoleId, setSelectedRoleId] = useState<string>('head_coach')
  const [teamStats, setTeamStats] = useState<{ briefingCount: number; chatCount: number; totalInterventions: number; evaluatedCount: number } | null>(null)
  const [report, setReport] = useState<CollaborationReport | null>(null)
  const [evolution, setEvolution] = useState<EvolutionOverview | null>(null)
  const [teamPrompt, setTeamPrompt] = useState(QUICK_SCENARIOS[0])
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) setTab(initialTab)
  }, [isOpen, initialTab])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const loadTab = useCallback(async (target: CognitiveHubTab) => {
    setLoading(true)
    setError(null)
    try {
      if (target === 'memory') {
        const res = await cognitiveApi.getMemory({ sessionId })
        setMemory(res.overview)
      } else if (target === 'team') {
        const res = await cognitiveApi.getTeam()
        setRoster(res.roster)
        setTeamStats(res.stats)
      } else {
        const res = await cognitiveApi.getEvolution()
        setEvolution(res.overview)
      }
    } catch (err: any) {
      setError(err?.message || '数据加载失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }, [sessionId])

  useEffect(() => {
    if (!isOpen) return
    void loadTab(tab)
  }, [isOpen, tab, loadTab])

  const flash = (msg: string) => {
    setFeedback(msg)
    window.setTimeout(() => setFeedback(prev => (prev === msg ? null : prev)), 3200)
  }

  const handleConsolidate = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const res = await cognitiveApi.consolidateMemory()
      flash(`已完成巩固：活跃事实 ${res.consolidation.activeCount} 条，合并 ${res.consolidation.mergedCount} 条，画像已升至 v${res.profile.version}`)
      await loadTab('memory')
    } catch (err: any) {
      setError(err?.message || '记忆巩固失败')
    } finally {
      setBusy(false)
    }
  }

  const handleCollaborate = async (useAi: boolean) => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const res = await cognitiveApi.collaborate({ prompt: teamPrompt, useAi })
      setReport(res.report)
      flash(useAi ? 'AI 深度协同会诊已完成' : '已生成六角色离线极速协同诊断')
    } catch (err: any) {
      setError(err?.message || '会诊执行失败')
    } finally {
      setBusy(false)
    }
  }

  const handleEvaluate = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const res = await cognitiveApi.evaluateEvolution()
      setEvolution(res.overview)
      flash(res.feedback.summary || '已完成教学策略评估')
    } catch (err: any) {
      setError(err?.message || '策略评估失败')
    } finally {
      setBusy(false)
    }
  }

  const handleProposalAction = async (id: string, action: 'apply' | 'revert' | 'dismiss') => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      if (action === 'apply') {
        const res = await cognitiveApi.applyProposal(id)
        setEvolution(res.overview)
        window.dispatchEvent(new CustomEvent('study-plan-updated'))
        flash('已采纳进化提案并同步更新每日学习计划')
      } else if (action === 'revert') {
        const res = await cognitiveApi.revertProposal(id)
        setEvolution(res.overview)
        window.dispatchEvent(new CustomEvent('study-plan-updated'))
        flash('已撤销提案并无损恢复原有学习计划')
      } else {
        const res = await cognitiveApi.dismissProposal(id)
        setEvolution(res.overview)
        flash('已忽略该提案')
      }
    } catch (err: any) {
      setError(err?.message || '操作失败，请刷新重试')
    } finally {
      setBusy(false)
    }
  }

  if (!isOpen) return null

  const strategyNameMap = new Map(
    (evolution?.strategies || []).map(s => [s.id, s.name])
  )

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="研核认知架构中枢"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="w-full max-w-5xl max-h-[90dvh] rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 shadow-2xl flex flex-col overflow-hidden">
        {/* 顶栏 */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-900/90 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/12 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold tracking-tight truncate">
                研核认知架构中枢
              </h2>
              <p className="text-2xs sm:text-xs text-slate-500 dark:text-zinc-400 truncate">
                五层记忆 · 六角色协同 · 自我进化闭环
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void loadTab(tab)}
              disabled={loading || busy}
              className="h-8 w-8 rounded-lg border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer disabled:opacity-50 transition-all"
              title="刷新"
              aria-label="刷新"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-8 w-8 rounded-lg border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer transition-all"
              title="关闭"
              aria-label="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 分段式 Tab */}
        <div className="px-4 sm:px-6 pt-3 pb-2 border-b border-slate-200/70 dark:border-white/10 bg-white dark:bg-zinc-900 shrink-0">
          <div className="inline-flex w-full sm:w-auto gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
            {([
              { id: 'memory', label: '五层记忆', icon: Layers },
              { id: 'team', label: '六师协同', icon: Users },
              { id: 'evolution', label: '自我进化', icon: TrendingUp },
            ] as const).map(item => {
              const Icon = item.icon
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(item.id)}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200/70 dark:border-white/10'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
          {(feedback || error) && (
            <div
              role="status"
              className={`mt-2.5 px-3 py-2 rounded-xl text-xs font-medium border flex items-center gap-2 ${
                error
                  ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300'
                  : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{error || feedback}</span>
            </div>
          )}
        </div>

        {/* 内容滚动区 */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {loading && !((tab === 'memory' && memory) || (tab === 'team' && roster.length) || (tab === 'evolution' && evolution)) ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-xl bg-slate-100 dark:bg-white/5 animate-pulse" />
                ))}
              </div>
              <div className="h-52 rounded-2xl bg-slate-100 dark:bg-white/5 animate-pulse" />
            </div>
          ) : tab === 'memory' && memory ? (
            <>
              <MemoryArchitectureFlow
                layers={memory.layers}
                activeLayerId={selectedMemoryLayer === 'all' ? null : selectedMemoryLayer}
                onSelectLayer={id => setSelectedMemoryLayer(prev => (prev === id ? 'all' : id))}
                onConsolidate={() => void handleConsolidate()}
                busy={busy}
              />

              {/* L1 瞬时工作记忆摘要（仅在全层或选中 L1 时显示） */}
              {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'working') && (
                <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/60 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <h3 className="font-bold flex items-center gap-2 text-slate-900 dark:text-zinc-50">
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-mono text-[10px]">L1</span>
                      <span>工作记忆快照</span>
                    </h3>
                    <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                      主学科：{DOMAIN_NAMES[memory.working.primaryDomain] || memory.working.primaryDomain} · 意图：{memory.working.intent}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {memory.working.task ? (
                      <MarkdownRenderer inline content={cleanTruncatedMath(memory.working.task)} />
                    ) : (
                      '当前暂无活跃任务，在对话或做题中自动装载上下文关键词与导师角色。'
                    )}
                  </div>
                  {memory.working.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {memory.working.keywords.slice(0, 8).map(kw => (
                        <span key={kw} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-zinc-300">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* L5 长期学习画像（四科能力雷达 + SM-2 留存仪表） */}
              {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'profile') && (
                <SubjectCapabilityRadar
                  profile={memory.profile}
                  onNavigateDomain={domain => {
                    onClose()
                    navigate(DOMAIN_ROUTES[domain] || '/quiz')
                  }}
                />
              )}

              {/* L3 情景记忆与 L2 会话 / L4 语义 */}
              {(selectedMemoryLayer === 'all' ||
                selectedMemoryLayer === 'episodic' ||
                selectedMemoryLayer === 'session' ||
                selectedMemoryLayer === 'semantic') && (
                <div className={`grid grid-cols-1 gap-4 ${selectedMemoryLayer === 'all' ? 'lg:grid-cols-2' : ''}`}>
                  {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'episodic') && (
                    <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 space-y-3">
                      <h3 className="text-sm font-bold flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">L3</span>
                        <span>近期情景事件</span>
                      </h3>
                      {memory.episodes.length === 0 ? (
                        <p className="text-xs text-slate-500 dark:text-zinc-400 py-6 text-center">
                          暂无情景记忆，完成一次刷题交卷或 AI 辅导后自动记录。
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                          {memory.episodes.slice(0, 12).map(ep => {
                            const badge = OUTCOME_BADGES[ep.outcome] || OUTCOME_BADGES.neutral
                            return (
                              <div key={ep.id} className="rounded-xl border border-slate-200/70 dark:border-white/10 p-3 space-y-1">
                                <div className="flex items-center justify-between gap-2 text-2xs">
                                  <span className="font-bold text-slate-800 dark:text-zinc-100 truncate">
                                    {ep.subject} · {ep.topic}
                                  </span>
                                  <span className={`px-1.5 py-0.5 rounded-full border font-semibold shrink-0 ${badge.cls}`}>
                                    {badge.label}
                                  </span>
                                </div>
                                <div className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
                                  <MarkdownRenderer inline content={cleanTruncatedMath(ep.summary)} />
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </section>
                  )}

                  {(selectedMemoryLayer === 'all' ||
                    selectedMemoryLayer === 'session' ||
                    selectedMemoryLayer === 'semantic') && (
                    <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 space-y-3">
                      <h3 className="text-sm font-bold flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/12 text-amber-700 dark:text-amber-300 font-mono text-[10px]">
                          {selectedMemoryLayer === 'session' ? 'L2' : selectedMemoryLayer === 'semantic' ? 'L4' : 'L2/L4'}
                        </span>
                        <span>
                          {selectedMemoryLayer === 'session'
                            ? '会话记忆压缩摘要'
                            : selectedMemoryLayer === 'semantic'
                              ? '双时序语义事实与薄弱节点'
                              : '会话记忆与语义事实'}
                        </span>
                      </h3>
                      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'session') &&
                          memory.sessions.slice(0, 6).map(s => (
                            <div key={s.sessionId} className="rounded-xl border border-slate-200/70 dark:border-white/10 p-3 space-y-1">
                              <div className="flex items-center justify-between gap-2 text-2xs">
                                <span className="font-bold text-indigo-700 dark:text-indigo-300">会话记忆 · {s.turnCount} 轮</span>
                                <span className="text-slate-400 font-mono">{s.topics.slice(0, 3).join(' / ') || '通用'}</span>
                              </div>
                              <div className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed line-clamp-2">
                                <MarkdownRenderer inline content={cleanTruncatedMath(s.summary)} />
                              </div>
                            </div>
                          ))}
                        {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'semantic') &&
                          memory.semantic.activeFacts.slice(0, 6).map(f => (
                            <div key={f.id} className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 space-y-0.5">
                              <div className="text-2xs font-bold text-amber-700 dark:text-amber-300">
                                语义事实 · {f.subject}（自 {f.validFrom}）
                              </div>
                              <div className="text-xs text-slate-700 dark:text-zinc-200 leading-relaxed">
                                <MarkdownRenderer inline content={cleanTruncatedMath(f.statement)} />
                              </div>
                            </div>
                          ))}
                        {(selectedMemoryLayer === 'all' || selectedMemoryLayer === 'semantic') &&
                          memory.semantic.weakMasteryNodes.slice(0, 4).map(n => (
                            <div key={n.syllabusId} className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 flex items-center justify-between gap-2 text-xs">
                              <span className="font-semibold truncate">{n.subject} · {n.topic}</span>
                              <span className="tabular-nums text-rose-700 dark:text-rose-300 font-bold shrink-0">{n.score} 分</span>
                            </div>
                          ))}
                        {memory.sessions.length === 0 &&
                          memory.semantic.activeFacts.length === 0 &&
                          memory.semantic.weakMasteryNodes.length === 0 && (
                            <p className="text-xs text-slate-500 dark:text-zinc-400 py-6 text-center">
                              尚无压缩会话或双时序语义事实，随对话与错题演进自动沉淀。
                            </p>
                          )}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </>
          ) : tab === 'team' ? (
            <>
              <MultiAgentConstellation
                roster={roster}
                selectedRoleId={selectedRoleId}
                activeContributionRoles={report?.contributions.map(c => c.role)}
                contributionModes={
                  report
                    ? Object.fromEntries(report.contributions.map(c => [c.role, c.mode]))
                    : undefined
                }
                onSelectRole={role => {
                  setSelectedRoleId(role.id)
                  const nextPrompt = ROLE_QUICK_PROMPTS[role.id]
                  if (nextPrompt) setTeamPrompt(nextPrompt)
                }}
              />

              {teamStats && (
                <div className="flex flex-wrap items-center gap-3 text-2xs text-slate-500 dark:text-zinc-400 px-1">
                  <span>累计会诊 <strong className="tabular-nums text-slate-800 dark:text-zinc-100">{teamStats.briefingCount}</strong> 次</span>
                  <span>·</span>
                  <span>对话协同 <strong className="tabular-nums text-slate-800 dark:text-zinc-100">{teamStats.chatCount}</strong> 次</span>
                  <span>·</span>
                  <span>已闭环评估 <strong className="tabular-nums text-slate-800 dark:text-zinc-100">{teamStats.evaluatedCount}</strong> / {teamStats.totalInterventions}</span>
                </div>
              )}

              {/* 发起协同会诊控制台 */}
              <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SCENARIOS.map(q => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setTeamPrompt(q)}
                      className="px-2.5 py-1 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-2xs font-medium hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <textarea
                  value={teamPrompt}
                  onChange={e => setTeamPrompt(e.target.value)}
                  rows={2}
                  placeholder="输入想让六位导师协同会诊的问题，例如：数学和 408 本周如何分配时间？"
                  className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
                <div className="flex flex-wrap items-center gap-2 justify-end">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleCollaborate(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-zinc-800 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-zinc-700 disabled:opacity-50 cursor-pointer active:scale-[0.98] transition-all"
                  >
                    {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Compass className="w-3.5 h-3.5" />}
                    <span>极速规则会诊（离线可用）</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleCollaborate(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 cursor-pointer active:scale-[0.98] transition-all"
                  >
                    {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    <span>AI 深度协同会诊</span>
                  </button>
                </div>
              </section>

              {/* 会诊报告 */}
              {report && (
                <section className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-950/20 p-5 space-y-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-indigo-800 dark:text-indigo-200">
                        总教练统筹报告
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-600/12 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                        当前策略：{report.plan.strategyLabel}
                      </span>
                    </div>
                    <div className="text-xs text-slate-700 dark:text-zinc-200 leading-relaxed">
                      <MarkdownRenderer inline content={cleanTruncatedMath(report.synthesis)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {report.contributions.map(item => (
                      <article
                        key={item.role}
                        className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-900 p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold">{item.name} · <span className="font-normal text-slate-500 dark:text-zinc-400">{item.title}</span></span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400">
                            {item.mode === 'llm' ? '模型协同' : '规则诊断'}
                          </span>
                        </div>
                        <div className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">
                          <MarkdownRenderer inline content={cleanTruncatedMath(item.content)} />
                        </div>
                        {item.checkpoints && item.checkpoints.length > 0 && (
                          <ul className="pt-1 space-y-1 text-2xs text-slate-500 dark:text-zinc-400 list-disc list-inside">
                            {item.checkpoints.map((cp, i) => (
                              <li key={i}>
                                <MarkdownRenderer inline content={cleanTruncatedMath(cp)} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>

                  {report.nextActions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {report.nextActions.map(act => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => { onClose(); navigate(act.route) }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-slate-200 dark:border-white/10 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer transition-colors"
                        >
                          <span>{act.label}</span>
                          {act.minutes ? <span className="text-slate-400 tabular-nums">· {act.minutes}分钟</span> : null}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </>
          ) : evolution ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-600 dark:text-zinc-400">
                  已累计评估 <strong className="tabular-nums text-slate-900 dark:text-white">{evolution.summary.totalEvaluated}</strong> 次策略样本 · 待确认提案 <strong className="tabular-nums text-amber-600 dark:text-amber-400">{evolution.summary.activePendingCount}</strong> 份
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleEvaluate()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 cursor-pointer active:scale-[0.98] transition-all"
                >
                  {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <TrendingUp className="w-3.5 h-3.5" />}
                  <span>立即评估并生成计划提案</span>
                </button>
              </div>

              {/* 进化提案 */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold">复习计划进化提案（采纳后可随时撤销）</h3>
                {evolution.proposals.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 dark:border-white/15 p-6 text-center text-xs text-slate-500 dark:text-zinc-400">
                    暂无进化提案。完成练习交卷后，或点击右上角「立即评估并生成计划提案」。
                  </div>
                ) : (
                  <div className="space-y-3">
                    {evolution.proposals.map(prop => {
                      const statusMeta = PROPOSAL_STATUS_META[prop.status] || PROPOSAL_STATUS_META.pending
                      return (
                        <article
                          key={prop.id}
                          className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-zinc-800/40 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${statusMeta.cls}`}>
                                  {statusMeta.label}
                                </span>
                                <span className="text-xs font-bold">{prop.triggerReason}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {prop.status === 'pending' && (
                                <>
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => void handleProposalAction(prop.id, 'apply')}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50 cursor-pointer active:scale-[0.98]"
                                  >
                                    一键采纳
                                  </button>
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => void handleProposalAction(prop.id, 'dismiss')}
                                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-xs text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                                  >
                                    忽略
                                  </button>
                                </>
                              )}
                              {prop.status === 'applied' && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void handleProposalAction(prop.id, 'revert')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/20 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>撤销恢复</span>
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] p-3">
                            <TimeAllocationDiffBar
                              minutes={prop.recommendedSubjectMinutes}
                              dailyHours={prop.recommendedDailyHours}
                            />
                          </div>
                          {prop.taskDiffs.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                              {prop.taskDiffs.map(td => (
                                <div key={td.id} className="rounded-xl border border-slate-200/70 dark:border-white/10 p-3 bg-slate-50/70 dark:bg-white/[0.03] space-y-1">
                                  <div className="flex items-center justify-between gap-1 text-[10px]">
                                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">{td.badge}</span>
                                    <span className="text-slate-400 tabular-nums">{td.estimatedMinutes} 分钟</span>
                                  </div>
                                  <div className="text-xs font-semibold leading-snug">{td.title}</div>
                                  <div className="text-2xs text-slate-500 dark:text-zinc-400">{td.reason}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </article>
                      )
                    })}
                  </div>
                )}
              </section>

              {/* 策略效果评估可视化排行 */}
              <section className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 space-y-3">
                <h3 className="text-sm font-bold">教学策略效果矩阵（贝叶斯平滑评分）</h3>
                <StrategyEffectivenessChart
                  stats={evolution.stats}
                  strategyNameMap={strategyNameMap}
                />
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  )
}

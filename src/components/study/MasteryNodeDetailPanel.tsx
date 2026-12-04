import {
  Network, Sparkles, Target, ArrowRight, X, Loader2,
  CheckCircle2, AlertTriangle, Flame, CircleDashed, Compass
} from 'lucide-react'

export type DisplayStatus = 'untested' | 'weak' | 'consolidate' | 'mastered'

export interface TopologyLeafRecommendation {
  syllabusId: string
  subjectName: string
  l1Name: string
  l2Name: string
  name: string
  score: number
  attempted: number
  correct: number
  displayStatus: DisplayStatus
}

export interface NodeDetailPayload {
  node: {
    subject: string
    level1: string
    level2?: string
    level3: string
    keywords?: string[]
  }
  record: {
    status: 'red' | 'yellow' | 'green'
    masteryScore: number
    totalAttempted: number
    correctCount: number
  }
  errorQuestions: Array<{
    id?: string
    question: string
    errorType?: string
  }>
  realExamInsight?: {
    syllabusId: string
    totalCount: number
    recent5YearsCount: number
    years: number[]
    heatLevel: '必考高频' | '常考重点' | '低频轮考'
    topAngles: string[]
    sampleQuestions: Array<{
      id: string
      year: number
      category: string
      questionNumber?: number
      type: string
      brief: string
    }>
  } | null
}

/** 根据后端节点状态与作答情况，区分「未测评」与「真实薄弱项」，避免未做题时满屏红色焦虑 */
export function resolveDisplayStatus(
  status: 'red' | 'yellow' | 'green',
  attempted: number,
  score: number
): DisplayStatus {
  if (status === 'green') return 'mastered'
  if (status === 'yellow') return 'consolidate'
  if (attempted === 0 && score === 0) return 'untested'
  return 'weak'
}

export function StatusBadge({
  status,
  score,
  attempted = 0,
  compact = false,
}: {
  status: 'red' | 'yellow' | 'green'
  score: number
  attempted?: number
  compact?: boolean
}) {
  const display = resolveDisplayStatus(status, attempted, score)

  if (display === 'mastered') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 tabular-nums shrink-0">
        <CheckCircle2 className="w-3 h-3 shrink-0" />
        <span>熟练{compact ? '' : ` · ${score}分`}</span>
      </span>
    )
  }

  if (display === 'consolidate') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold bg-amber-500/10 text-amber-700 border border-amber-500/20 tabular-nums shrink-0">
        <AlertTriangle className="w-3 h-3 shrink-0" />
        <span>巩固{compact ? '' : ` · ${score}分`}</span>
      </span>
    )
  }

  if (display === 'untested') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-semibold bg-cream-200/70 text-warm-600 border border-cream-300/80 tabular-nums shrink-0">
        <CircleDashed className="w-3 h-3 shrink-0 text-warm-500" />
        <span>待检测</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold bg-rose-500/10 text-rose-700 border border-rose-500/25 tabular-nums shrink-0">
      <Flame className="w-3 h-3 shrink-0" />
      <span>薄弱{compact ? '' : ` · ${score}分`}</span>
    </span>
  )
}

interface MasteryNodeDetailPanelProps {
  loading: boolean
  nodeDetail: NodeDetailPayload | null
  topRecommendations: TopologyLeafRecommendation[]
  updatingStatus?: boolean
  onClose: () => void
  onSelectNode: (syllabusId: string) => void
  onUpdateStatus: (status: 'red' | 'yellow' | 'green') => void
  onLaunchTutor: (questionText?: string) => void
  onLaunchPractice: () => void
}

export default function MasteryNodeDetailPanel({
  loading,
  nodeDetail,
  topRecommendations,
  updatingStatus = false,
  onClose,
  onSelectNode,
  onUpdateStatus,
  onLaunchTutor,
  onLaunchPractice,
}: MasteryNodeDetailPanelProps) {
  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-warm-500 text-xs">
        <Loader2 className="w-5 h-5 animate-spin text-accent-orange" />
        <span>正在加载考点详情与关联错题…</span>
      </div>
    )
  }

  // 桌面端未选择任何考点时，提供有价值的“快速上手 + 优先攻克清单”，避免空白占位
  if (!nodeDetail) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-warm-900">点选左侧考点，立刻开始精学</h3>
            <p className="text-xs text-warm-500 mt-1 leading-relaxed">
              点击地图中的任意考点，这里会立刻展开 AI 分步引导、专项出题自测与历史错题复盘。
            </p>
          </div>
        </div>

        {topRecommendations.length > 0 && (
          <div className="pt-3 border-t border-cream-200 space-y-2">
            <div className="text-xs font-bold text-warm-700 flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-accent-orange" />
              <span>推荐先看这 {topRecommendations.length} 个考点</span>
            </div>
            <div className="space-y-2">
              {topRecommendations.map((item) => (
                <button
                  key={item.syllabusId}
                  type="button"
                  onClick={() => onSelectNode(item.syllabusId)}
                  className="w-full text-left p-3 rounded-xl border border-cream-200 bg-cream-50/60 hover:bg-cream-100/80 hover:border-accent-orange/40 transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xs font-medium text-warm-500 truncate">
                      {item.subjectName} · {item.l1Name}
                    </span>
                    <StatusBadge
                      status={
                        item.displayStatus === 'mastered'
                          ? 'green'
                          : item.displayStatus === 'consolidate'
                          ? 'yellow'
                          : 'red'
                      }
                      score={item.score}
                      attempted={item.attempted}
                      compact
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-warm-900 line-clamp-1">
                      {item.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-warm-400 group-hover:text-accent-orange group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  const accuracy =
    nodeDetail.record.totalAttempted > 0
      ? Math.round((nodeDetail.record.correctCount / nodeDetail.record.totalAttempted) * 100)
      : 0

  return (
    <div className="space-y-4">
      {/* 考点头部 */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-2xs text-accent-orange font-semibold truncate">
            {nodeDetail.node.subject} · {nodeDetail.node.level1}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭考点详情"
            className="min-h-[36px] min-w-[36px] -mr-1.5 flex items-center justify-center rounded-lg text-warm-400 hover:text-warm-800 hover:bg-cream-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h4 className="text-base font-bold text-warm-900 mt-1 leading-snug">
          {nodeDetail.node.level3}
        </h4>

        {(nodeDetail.node.keywords?.length ?? 0) > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {nodeDetail.node.keywords!.map((kw) => (
              <span
                key={kw}
                className="px-2 py-0.5 rounded-md text-2xs bg-cream-100 border border-cream-200 text-warm-600 font-medium"
              >
                #{kw}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 核心行动按钮：放在数据与手动标签之前，确保首要操作一眼可见 */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => onLaunchTutor()}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange/90 active:scale-[0.99] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange focus-visible:ring-offset-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>AI 手把手分步带学</span>
        </button>

        <button
          type="button"
          onClick={onLaunchPractice}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-cream-100 hover:bg-cream-200/80 active:scale-[0.99] border border-cream-200 text-warm-800 text-xs font-semibold flex items-center justify-center gap-2 transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange/60 cursor-pointer"
        >
          <Target className="w-4 h-4 shrink-0 text-accent-orange" />
          <span>做几道题测一测</span>
        </button>
        <p className="text-[11px] text-warm-500 text-center">
          带学只引导思路不直接剧透答案；做题正确率达标后自动点亮绿色
        </p>
      </div>

      {/* 掌握度状态与统计 */}
      <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200/80 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-warm-600 font-medium">当前掌握情况</span>
          <StatusBadge
            status={nodeDetail.record.status}
            score={nodeDetail.record.masteryScore}
            attempted={nodeDetail.record.totalAttempted}
          />
        </div>
        <div className="grid grid-cols-3 gap-2 text-center pt-2.5 border-t border-cream-200/70 text-xs tabular-nums">
          <div>
            <div className="text-2xs text-warm-500">已作答</div>
            <div className="font-bold text-warm-900 mt-0.5">{nodeDetail.record.totalAttempted} 次</div>
          </div>
          <div>
            <div className="text-2xs text-warm-500">正确率</div>
            <div className="font-bold text-emerald-700 mt-0.5">{accuracy}%</div>
          </div>
          <div>
            <div className="text-2xs text-warm-500">掌握评分</div>
            <div className="font-bold text-accent-orange mt-0.5">{nodeDetail.record.masteryScore} 分</div>
          </div>
        </div>
      </div>

      {/* 历年真题考情档案（内化近 20 年真题考频与命题角度） */}
      {nodeDetail.realExamInsight && nodeDetail.realExamInsight.totalCount > 0 && (
        <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200/80 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-warm-800">历年真题考情档案</span>
            <span
              className={`px-2 py-0.5 rounded-full text-2xs font-bold border ${
                nodeDetail.realExamInsight.heatLevel === '必考高频'
                  ? 'bg-rose-500/10 text-rose-700 border-rose-500/25'
                  : nodeDetail.realExamInsight.heatLevel === '常考重点'
                  ? 'bg-amber-500/10 text-amber-700 border-amber-500/25'
                  : 'bg-cream-200/70 text-warm-600 border-cream-300/80'
              }`}
            >
              {nodeDetail.realExamInsight.heatLevel}
            </span>
          </div>

          <div className="flex items-center gap-3 text-2xs text-warm-600 tabular-nums">
            <span>
              近 20 年考次：<strong className="text-warm-900">{nodeDetail.realExamInsight.totalCount} 次</strong>
            </span>
            <span>
              近 5 年：<strong className="text-warm-900">{nodeDetail.realExamInsight.recent5YearsCount} 次</strong>
            </span>
          </div>

          {nodeDetail.realExamInsight.years.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {nodeDetail.realExamInsight.years.slice(0, 8).map((yr) => (
                <span
                  key={yr}
                  className="px-1.5 py-0.5 rounded bg-white border border-cream-200 text-2xs font-mono text-warm-700"
                >
                  {yr}
                </span>
              ))}
              {nodeDetail.realExamInsight.years.length > 8 && (
                <span className="px-1.5 py-0.5 text-2xs text-warm-500">
                  +{nodeDetail.realExamInsight.years.length - 8}年
                </span>
              )}
            </div>
          )}

          {nodeDetail.realExamInsight.topAngles.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1 border-t border-cream-200/70">
              {nodeDetail.realExamInsight.topAngles.map((angle) => (
                <span
                  key={angle}
                  className="px-2 py-0.5 rounded-md bg-accent-orange/10 text-accent-orange text-2xs font-medium"
                >
                  {angle}
                </span>
              ))}
            </div>
          )}

          {nodeDetail.realExamInsight.sampleQuestions.length > 0 && (
            <div className="space-y-1.5 pt-1 border-t border-cream-200/70">
              {nodeDetail.realExamInsight.sampleQuestions.slice(0, 3).map((sq) => (
                <div
                  key={sq.id}
                  className="text-2xs text-warm-700 bg-white/80 border border-cream-200/80 rounded-lg px-2.5 py-1.5 leading-relaxed"
                >
                  <span className="font-mono font-bold text-warm-900 mr-1.5">
                    [{sq.year} {sq.category}{sq.questionNumber ? ` #${sq.questionNumber}` : ''}]
                  </span>
                  <span>{sq.brief}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 手动调整熟练度胶囊 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-2xs font-semibold text-warm-600">手动修正掌握程度：</span>
          {updatingStatus && <span className="text-[11px] text-warm-400">更新中…</span>}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            disabled={updatingStatus}
            onClick={() => onUpdateStatus('green')}
            className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer disabled:opacity-60 ${
              nodeDetail.record.status === 'green'
                ? 'bg-emerald-500/15 text-emerald-800 border-emerald-500/40 ring-1 ring-emerald-500/30'
                : 'bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-700 border-emerald-500/20'
            }`}
          >
            🟢 已掌握
          </button>
          <button
            type="button"
            disabled={updatingStatus}
            onClick={() => onUpdateStatus('yellow')}
            className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer disabled:opacity-60 ${
              nodeDetail.record.status === 'yellow'
                ? 'bg-amber-500/15 text-amber-800 border-amber-500/40 ring-1 ring-amber-500/30'
                : 'bg-amber-500/5 hover:bg-amber-500/15 text-amber-700 border-amber-500/20'
            }`}
          >
            🟡 需巩固
          </button>
          <button
            type="button"
            disabled={updatingStatus}
            onClick={() => onUpdateStatus('red')}
            className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 cursor-pointer disabled:opacity-60 ${
              nodeDetail.record.status === 'red' && nodeDetail.record.totalAttempted > 0
                ? 'bg-rose-500/15 text-rose-800 border-rose-500/40 ring-1 ring-rose-500/30'
                : 'bg-rose-500/5 hover:bg-rose-500/15 text-rose-700 border-rose-500/20'
            }`}
          >
            🔴 重点薄弱
          </button>
        </div>
      </div>

      {/* 关联错题本复盘 */}
      <div className="space-y-2 pt-3 border-t border-cream-200">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-warm-800">关联错题复盘</span>
          <span className="text-2xs text-warm-500 tabular-nums">
            {nodeDetail.errorQuestions.length} 道
          </span>
        </div>

        {nodeDetail.errorQuestions.length === 0 ? (
          <div className="p-3 bg-cream-50 rounded-xl text-center text-2xs text-warm-500 border border-cream-200/60">
            该考点暂无收录错题，点击上方“做几道题测一测”即可检验掌握度
          </div>
        ) : (
          <div className="space-y-2 max-h-52 overflow-y-auto pr-0.5">
            {nodeDetail.errorQuestions.map((eq, idx) => (
              <button
                key={eq.id || idx}
                type="button"
                onClick={() => onLaunchTutor(eq.question)}
                className="w-full text-left p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 cursor-pointer text-xs space-y-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                title="点击让 AI 手把手带你重做这道错题"
              >
                <div className="font-medium text-warm-900 line-clamp-2 leading-relaxed">
                  {eq.question}
                </div>
                <div className="flex items-center justify-between text-2xs text-rose-700 font-medium">
                  <span>薄弱原因: {eq.errorType || '概念模糊'}</span>
                  <span className="inline-flex items-center gap-0.5">
                    AI 带练这题 <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

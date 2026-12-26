import { randomUUID } from 'node:crypto'
import type {
  CognitiveDomain,
  EvolutionOverview,
  EvolutionProposal,
  EvolutionStrategyShift,
  EvolutionTaskDiff,
  MemoryOutcome,
  QuizEvolutionFeedback,
  StrategyDefinition,
  StrategyEffectivenessRow,
  TeachingStrategyId,
} from '../../shared/cognitive.js'
import { database, type StudyDailyTask, type StudyPlanUndoSnapshot } from '../db/database.js'
import { studyDay } from './reminders.js'

export const COGNITIVE_DOMAINS: CognitiveDomain[] = ['cs_408', 'math', 'english', 'politics']

export const DOMAIN_LABELS: Record<CognitiveDomain, string> = {
  cs_408: '408 计算机',
  math: '考研数学',
  english: '考研英语',
  politics: '考研政治',
}

export const TEACHING_STRATEGIES: StrategyDefinition[] = [
  {
    id: 'step_breakdown',
    name: '拆步引导',
    summary: '拆分关键前提与推导步骤，定位首个卡点后再逐步推进。',
    bestFor: '新错题、综合题没思路、跨步跳跃导致的卡壳',
    promptRule: '先拆出已知条件与第一步依据，刻意留出关键转折让考生补全，不直接堆出完整答案。',
  },
  {
    id: 'contrast_matrix',
    name: '易混对比',
    summary: '把易混淆概念、边界条件与错选干扰项并排列表格对比。',
    bestFor: '概念模糊、反复答错、二选一总选反',
    promptRule: '用简洁对比表区分正确条件与易混条件，明确点出误选背后的判别盲区。',
  },
  {
    id: 'variant_transfer',
    name: '变式迁移',
    summary: '在原题答对后改变关键条件做变式验证，区分真懂与背答案。',
    bestFor: '曾经做错但近期已答对、需要巩固迁移能力',
    promptRule: '简述核心不变规律，然后改动一个条件或边界，给出 1 道变式自检题。',
  },
  {
    id: 'error_forensics',
    name: '错因溯源',
    summary: '逐项排查审题遗漏、符号/计算误差与定理适用前提。',
    bestFor: '计算失误、审题疏忽、粗心重复丢分',
    promptRule: '像排错清单一样逐条核查前提条件、符号正负、边界值与单位，形成防错核对项。',
  },
  {
    id: 'feynman_check',
    name: '费曼反问',
    summary: '要求考生用一句话复述核心原理并用反例压力测试理解。',
    bestFor: '看解析觉得懂了但合上书不会讲的假性掌握',
    promptRule: '要求学生先用自己的话讲出核心因果，再抛出 1 个反例追问检验边界理解。',
  },
  {
    id: 'timed_sprint',
    name: '限时冲刺',
    summary: '以考场配速训练快速破题、排除干扰与取舍策略。',
    bestFor: '做题耗时过长、考前 30 天内强化应试节奏',
    promptRule: '直接给出题眼识别信号、标准耗时上限与考场优先取舍路径，强调准确与速度平衡。',
  },
]

const STRATEGY_MAP = new Map<TeachingStrategyId, StrategyDefinition>(
  TEACHING_STRATEGIES.map(s => [s.id, s])
)

export const VALID_STRATEGY_IDS = new Set<TeachingStrategyId>(
  TEACHING_STRATEGIES.map(s => s.id)
)

export function getStrategyDefinition(id?: string): StrategyDefinition {
  if (id && VALID_STRATEGY_IDS.has(id as TeachingStrategyId)) {
    return STRATEGY_MAP.get(id as TeachingStrategyId)!
  }
  return TEACHING_STRATEGIES[0]
}

export function normalizeCognitiveDomain(hint?: string): CognitiveDomain {
  const s = String(hint || '').toLowerCase()
  if (/math|数学|高数|高等数学|线代|线性代数|概率|微积分/.test(s)) return 'math'
  if (/english|英语|阅读|翻译|作文|完形|词汇|单词|长难句/.test(s)) return 'english'
  if (/politics|政治|马原|毛中特|史纲|思修|新思想|肖四|肖八/.test(s)) return 'politics'
  return 'cs_408'
}

export function detectAllCognitiveDomains(text?: string): CognitiveDomain[] {
  const s = String(text || '').toLowerCase()
  const out: CognitiveDomain[] = []
  if (/408|数据结构|计组|组成原理|操作系统|计算机网络|计网|cache|tlb|tcp|avl|pv\s*操作|流水线|进程|线程|死锁|分页|快排/.test(s)) {
    out.push('cs_408')
  }
  if (/数学|高数|高等数学|微积分|线代|线性代数|概率|矩阵|特征值|泰勒|极限|积分|中值定理|级数|随机变量|方差/.test(s)) {
    out.push('math')
  }
  if (/英语|外刊|长难句|阅读理解|完形|翻译|作文|词汇|单词|英一|英二/.test(s)) {
    out.push('english')
  }
  if (/政治|马原|毛中特|史纲|思修|新思想|肖四|肖八|辩证法|唯物|剩余价值/.test(s)) {
    out.push('politics')
  }
  return out
}

function getDaysToExam(now = Date.now()): number {
  const d = new Date(now + 8 * 3600000)
  const year = d.getUTCMonth() === 11 && d.getUTCDate() > 25 ? d.getUTCFullYear() + 1 : d.getUTCFullYear()
  const examMs = Date.parse(`${year}-12-20T08:30:00+08:00`)
  return Math.max(0, Math.ceil((examMs - now) / 86400000))
}

function pickAlternateStrategy(current: TeachingStrategyId, errorType?: string): TeachingStrategyId {
  if (errorType && /计算|审题|粗心|漏/.test(errorType)) {
    return current === 'error_forensics' ? 'step_breakdown' : 'error_forensics'
  }
  if (current === 'step_breakdown') return 'contrast_matrix'
  if (current === 'contrast_matrix') return 'error_forensics'
  if (current === 'error_forensics') return 'feynman_check'
  return 'step_breakdown'
}

export interface StrategySelectionContext {
  errorType?: string
  recentMistakes?: number
  recovered?: boolean
  lastStrategy?: TeachingStrategyId
  lastOutcome?: MemoryOutcome
  daysToExam?: number
  preferTimed?: boolean
}

export interface StrategySelectionResult {
  strategy: TeachingStrategyId
  label: string
  reason: string
  switchedFrom?: TeachingStrategyId
}

/**
 * 结合个人历史策略效果分（Beta 平滑）、近期重做状态与错因类型选择当前最优教学策略。
 */
export function selectOptimalStrategy(
  userId: string,
  domain: CognitiveDomain,
  context: StrategySelectionContext = {}
): StrategySelectionResult {
  const stats = database.getStrategyStats(userId, domain) as StrategyEffectivenessRow[]

  // 1. 已答对恢复的旧错题优先变式迁移，验证真懂而非背答案
  if (context.recovered) {
    const def = getStrategyDefinition('variant_transfer')
    return {
      strategy: def.id,
      label: def.name,
      reason: '这道题此前曾答错、近期已答对。切换为变式迁移，改变关键条件验证是否真正掌握。',
      switchedFrom: context.lastStrategy && context.lastStrategy !== def.id ? context.lastStrategy : undefined,
    }
  }

  // 2. 连续使用同一策略仍答错 → 强制切换替代策略
  if (
    context.lastStrategy &&
    VALID_STRATEGY_IDS.has(context.lastStrategy) &&
    context.lastOutcome === 'negative' &&
    (context.recentMistakes ?? 0) >= 2
  ) {
    const nextId = pickAlternateStrategy(context.lastStrategy, context.errorType)
    const nextDef = getStrategyDefinition(nextId)
    const prevDef = getStrategyDefinition(context.lastStrategy)
    return {
      strategy: nextDef.id,
      label: nextDef.name,
      reason: `上次采用「${prevDef.name}」后仍未转正（累计出错 ${context.recentMistakes} 次），主动切换为「${nextDef.name}」。`,
      switchedFrom: prevDef.id,
    }
  }

  // 3. 数据驱动择优：至少两种策略各有 >= 2 次评估样本，且最高与次高综合分差 >= 12
  const mature = stats
    .filter(row => row.trials >= 2 && VALID_STRATEGY_IDS.has(row.strategy as TeachingStrategyId))
    .sort((a, b) => b.effectivenessScore - a.effectivenessScore)
  if (mature.length >= 2 && mature[0].effectivenessScore - mature[1].effectivenessScore >= 12) {
    const top = mature[0]
    const runner = mature[1]
    const topDef = getStrategyDefinition(top.strategy)
    const runnerDef = getStrategyDefinition(runner.strategy)
    return {
      strategy: topDef.id,
      label: topDef.name,
      reason: `${DOMAIN_LABELS[domain]}近期「${topDef.name}」效果分 ${top.effectivenessScore}（${top.successes}/${top.trials} 转正，置信度 ${Math.round(top.confidence * 100)}%），高于「${runnerDef.name}」(${runner.effectivenessScore})。`,
    }
  }

  // 4. 错因先验与考期规则兜底
  const daysLeft = context.daysToExam ?? getDaysToExam()
  if (context.preferTimed || (daysLeft <= 30 && (context.recentMistakes ?? 0) === 0)) {
    const def = getStrategyDefinition('timed_sprint')
    return {
      strategy: def.id,
      label: def.name,
      reason: context.preferTimed
        ? '当前以速度和应试节奏训练为主，采用限时冲刺策略。'
        : `距初试仅剩 ${daysLeft} 天，常规题型优先采用限时冲刺节奏。`,
    }
  }
  if ((context.recentMistakes ?? 0) >= 2 || (context.errorType && /概念|混淆|模糊|定义/.test(context.errorType))) {
    const def = getStrategyDefinition('contrast_matrix')
    return {
      strategy: def.id,
      label: def.name,
      reason: (context.recentMistakes ?? 0) >= 2
        ? `近期出现 ${context.recentMistakes} 次同类错误，先用易混对比锁定边界差别。`
        : `历史错因指向「${context.errorType}」，优先用易混对比辨析概念前提。`,
    }
  }
  if (context.errorType && /计算|审题|粗心|漏|符号/.test(context.errorType)) {
    const def = getStrategyDefinition('error_forensics')
    return {
      strategy: def.id,
      label: def.name,
      reason: `历史错因指向「${context.errorType}」，采用错因溯源核对每步前提与细节。`,
    }
  }

  const def = getStrategyDefinition('step_breakdown')
  return {
    strategy: def.id,
    label: def.name,
    reason: '当前处于新题或样本积累阶段，先采用拆步引导找到第一处卡点。',
  }
}

/**
 * 记录一次教学策略干预埋点（同用户同科 5 分钟内不重复刷写同一策略）。
 */
export function recordStrategyIntervention(params: {
  userId: string
  domain: CognitiveDomain
  subject: string
  topic?: string
  questionIds?: string[]
  strategy: TeachingStrategyId
  source: 'chat' | 'quiz_coach' | 'team_briefing' | 'sm2'
  force?: boolean
  createdAt?: string
}): string | null {
  const { userId, domain, subject, topic = '', questionIds = [], strategy, source, force = false } = params
  if (!userId || !VALID_STRATEGY_IDS.has(strategy)) return null
  if (!force) {
    const recent = database.getStrategyInterventions(userId, { evaluated: false, domain, limit: 3 })
    const now = Date.now()
    const duplicate = recent.find(r => {
      const ts = Date.parse(r.createdAt)
      return r.strategy === strategy && Number.isFinite(ts) && now - ts < 5 * 60 * 1000
    })
    if (duplicate) return duplicate.id
  }
  const id = `int-${Date.now()}-${randomUUID().slice(0, 8)}`
  database.insertStrategyIntervention(userId, {
    id,
    domain,
    subject: subject || DOMAIN_LABELS[domain],
    topic: topic || subject || DOMAIN_LABELS[domain],
    questionIds,
    strategy,
    source,
    createdAt: params.createdAt,
  })
  return id
}

function computeBetaEffectiveness(params: {
  trials: number
  successes: number
  avgScoreDelta: number
  retentionRate: number
}) {
  const smoothedSuccess = (params.successes + 1.0) / (params.trials + 2.0)
  const accuracySignal = Math.max(0, Math.min(1, 0.5 + params.avgScoreDelta / 40))
  const retention = Math.max(0, Math.min(1, params.retentionRate))
  const effectivenessScore = Math.round((smoothedSuccess * 0.55 + accuracySignal * 0.25 + retention * 0.20) * 100)
  const confidence = Number((1 - Math.exp(-params.trials / 4)).toFixed(2))
  const weight = Number((0.6 + (effectivenessScore / 100) * 0.8).toFixed(2))
  return { effectivenessScore, confidence, weight }
}

function updateStrategyStatAggregate(
  userId: string,
  domain: CognitiveDomain,
  strategy: TeachingStrategyId,
  success: boolean,
  scoreDelta: number,
  retentionHint?: number
) {
  const existing = database
    .getStrategyStats(userId, domain)
    .find(r => r.strategy === strategy)
  const trials = (existing?.trials ?? 0) + 1
  const successes = (existing?.successes ?? 0) + (success ? 1 : 0)
  const recoveryRate = Number((successes / trials).toFixed(3))
  const avgScoreDelta = Number(
    (((existing?.avgScoreDelta ?? 0) * (trials - 1) + scoreDelta) / trials).toFixed(2)
  )
  const prevRetention = existing?.retentionRate ?? 0.5
  const retentionRate =
    retentionHint !== undefined
      ? Number((prevRetention * 0.65 + retentionHint * 0.35).toFixed(3))
      : Number((prevRetention * 0.85 + (success ? 0.15 : 0)).toFixed(3))
  const { effectivenessScore, confidence, weight } = computeBetaEffectiveness({
    trials,
    successes,
    avgScoreDelta,
    retentionRate,
  })
  database.upsertStrategyStat(userId, {
    domain,
    strategy,
    trials,
    successes,
    recoveryRate,
    avgScoreDelta,
    retentionRate,
    effectivenessScore,
    confidence,
    weight,
  })
  return { trials, successes, effectivenessScore, confidence, weight }
}

function getDomainTopStrategy(userId: string, domain: CognitiveDomain): StrategyEffectivenessRow | null {
  const rows = database.getStrategyStats(userId, domain) as StrategyEffectivenessRow[]
  if (!rows.length) return null
  return [...rows].sort((a, b) => b.effectivenessScore - a.effectivenessScore)[0]
}

export interface LearningOutcomeEvent {
  source: 'quiz_submit' | 'sm2_grade' | 'manual'
  domain?: CognitiveDomain
  subject?: string
  accuracy?: number // 0..1
  scoreDelta?: number // -100..100
  questionIds?: string[]
  repeatedMistake?: boolean
  coachStrategy?: TeachingStrategyId
  sm2Grade?: number // 0..5
}

/**
 * 自我进化闭环：依据真实学习结果评估未结算的教学策略干预，更新效果分，必要时自动生成计划调整提案。
 */
export function evaluateLearningOutcome(
  userId: string,
  event: LearningOutcomeEvent
): QuizEvolutionFeedback {
  const domain = event.domain ?? normalizeCognitiveDomain(event.subject)
  const nowMs = Date.now()
  const cutoffMs = nowMs - 14 * 86400000

  const prevTop = getDomainTopStrategy(userId, domain)
  let evaluatedCount = 0
  const switchedDomains = new Set<CognitiveDomain>()

  if (event.source === 'manual') {
    const agg = database.getUserLearningAggregates(userId)
    const pendingList = database.getStrategyInterventions(userId, { evaluated: false, limit: 20 })
    // 手动触发时，按近期答卷表现结算可对应的干预
    for (const item of pendingList.slice(0, 6)) {
      const dom = normalizeCognitiveDomain(item.domain || item.subject)
      const domainQuizzes = agg.quizRecords.filter(q => {
        const qMs = Date.parse(q.createdAt)
        const intMs = Date.parse(item.createdAt)
        return (
          normalizeCognitiveDomain(q.domain) === dom &&
          Number.isFinite(qMs) &&
          Number.isFinite(intMs) &&
          qMs >= intMs
        )
      })
      if (!domainQuizzes.length) continue
      const totalGraded = domainQuizzes.reduce((s, q) => s + q.correctCount + q.wrongCount, 0)
      const totalCorrect = domainQuizzes.reduce((s, q) => s + q.correctCount, 0)
      if (totalGraded <= 0) continue
      const acc = totalCorrect / totalGraded
      const ok = acc >= 0.65
      const delta = Math.round((acc - 0.5) * 40)
      const outcome: MemoryOutcome = ok ? 'positive' : acc < 0.5 ? 'negative' : 'neutral'
      if (database.markStrategyInterventionEvaluated(item.id, userId, outcome, delta)) {
        updateStrategyStatAggregate(userId, dom, getStrategyDefinition(item.strategy).id, ok, delta, agg.retentionRate ?? undefined)
        evaluatedCount++
      }
    }
    const proposal = generateEvolutionProposal(
      userId,
      evaluatedCount > 0 ? `已评估 ${evaluatedCount} 条教学策略记录并更新复习建议` : '基于近 30 天真实学情生成的策略与计划复盘提案'
    )
    return {
      evaluatedCount,
      switchedDomains: [...switchedDomains],
      summary: proposal.triggerReason,
      pendingProposal: {
        id: proposal.id,
        triggerReason: proposal.triggerReason,
        recommendedDailyHours: proposal.recommendedDailyHours,
        taskCount: proposal.taskDiffs.length,
      },
    }
  }

  // 自动评估：匹配同科最近 14 天未评估的干预；若显式携带 coachStrategy 且无匹配则新建并立即结算
  const isSuccess =
    event.source === 'sm2_grade'
      ? (event.sm2Grade ?? 0) >= 3
      : (event.accuracy ?? 0) >= 0.65
  const scoreDelta =
    event.scoreDelta !== undefined
      ? Math.max(-50, Math.min(50, Math.round(event.scoreDelta)))
      : event.source === 'sm2_grade'
        ? Math.round((((event.sm2Grade ?? 0) - 2.5) / 2.5) * 20)
        : Math.round(((event.accuracy ?? 0.5) - 0.5) * 40)
  const retentionHint =
    event.source === 'sm2_grade'
      ? Math.max(0, Math.min(1, (event.sm2Grade ?? 0) / 5))
      : undefined
  const outcome: MemoryOutcome = isSuccess ? 'positive' : scoreDelta <= -5 ? 'negative' : 'neutral'

  const qSet = new Set(event.questionIds || [])
  const candidates = database
    .getStrategyInterventions(userId, { evaluated: false, domain, limit: 15 })
    .filter(item => {
      const ts = Date.parse(item.createdAt)
      return !Number.isFinite(ts) || ts >= cutoffMs
    })
    .sort((a, b) => {
      const aHit = a.questionIds.some(id => qSet.has(id)) ? 1 : 0
      const bHit = b.questionIds.some(id => qSet.has(id)) ? 1 : 0
      return bHit - aHit || Date.parse(b.createdAt) - Date.parse(a.createdAt)
    })
    .slice(0, 3)

  for (const item of candidates) {
    if (database.markStrategyInterventionEvaluated(item.id, userId, outcome, scoreDelta)) {
      updateStrategyStatAggregate(userId, domain, getStrategyDefinition(item.strategy).id, isSuccess, scoreDelta, retentionHint)
      evaluatedCount++
    }
  }

  if (event.coachStrategy && VALID_STRATEGY_IDS.has(event.coachStrategy) && evaluatedCount === 0) {
    const intId = recordStrategyIntervention({
      userId,
      domain,
      subject: event.subject || DOMAIN_LABELS[domain],
      topic: event.subject || DOMAIN_LABELS[domain],
      questionIds: event.questionIds,
      strategy: event.coachStrategy,
      source: event.source === 'sm2_grade' ? 'sm2' : 'quiz_coach',
      force: true,
    })
    if (intId && database.markStrategyInterventionEvaluated(intId, userId, outcome, scoreDelta)) {
      updateStrategyStatAggregate(userId, domain, event.coachStrategy, isSuccess, scoreDelta, retentionHint)
      evaluatedCount++
    }
  }

  const nextTop = getDomainTopStrategy(userId, domain)
  if (prevTop && nextTop && prevTop.strategy !== nextTop.strategy) {
    switchedDomains.add(domain)
  }

  const shouldPropose =
    switchedDomains.size > 0 ||
    Boolean(event.repeatedMistake) ||
    (event.source === 'quiz_submit' && (event.accuracy ?? 1) < 0.6)

  let pendingProposal: QuizEvolutionFeedback['pendingProposal'] = null
  if (shouldPropose) {
    const reasonParts: string[] = []
    if (switchedDomains.size > 0) {
      reasonParts.push(`${DOMAIN_LABELS[domain]}最优策略已切换为「${getStrategyDefinition(nextTop?.strategy).name}」`)
    }
    if (event.repeatedMistake) {
      reasonParts.push(`${DOMAIN_LABELS[domain]}检测到同题反复出错`)
    } else if (event.source === 'quiz_submit' && (event.accuracy ?? 1) < 0.6) {
      reasonParts.push(`本次${DOMAIN_LABELS[domain]}正确率 ${Math.round((event.accuracy ?? 0) * 100)}% 低于 60%`)
    }
    const proposal = generateEvolutionProposal(userId, reasonParts.join('；') || '学情反馈触发计划微调提案')
    pendingProposal = {
      id: proposal.id,
      triggerReason: proposal.triggerReason,
      recommendedDailyHours: proposal.recommendedDailyHours,
      taskCount: proposal.taskDiffs.length,
    }
  }

  const summary =
    evaluatedCount > 0
      ? `已评估 ${evaluatedCount} 条${DOMAIN_LABELS[domain]}策略反馈（${isSuccess ? '正向巩固' : '待优化切换'}）${switchedDomains.size > 0 ? '，并更新最优教学策略' : ''}。`
      : shouldPropose
        ? `检测到${DOMAIN_LABELS[domain]}需强化复习，已生成新的进化调整提案。`
        : '本次结果已记入情景记忆，暂无待切换策略。'

  return {
    evaluatedCount,
    switchedDomains: [...switchedDomains],
    summary,
    pendingProposal,
  }
}

function hydrateProposal(row: {
  id: string
  status: string
  triggerReason: string
  payload: any
  createdAt: string
  appliedAt?: string
  revertedAt?: string
}): EvolutionProposal {
  const payload = row.payload || {}
  return {
    id: row.id,
    status: (['pending', 'applied', 'dismissed', 'reverted'].includes(row.status)
      ? row.status
      : 'pending') as EvolutionProposal['status'],
    triggerReason: row.triggerReason || String(payload.triggerReason || ''),
    strategyShifts: Array.isArray(payload.strategyShifts) ? payload.strategyShifts : [],
    recommendedDailyHours: Number(payload.recommendedDailyHours || 4),
    recommendedQuestionGoal: Number(payload.recommendedQuestionGoal || 20),
    recommendedVocabGoal: Number(payload.recommendedVocabGoal || 30),
    recommendedSubjectMinutes: {
      cs_408: Number(payload.recommendedSubjectMinutes?.cs_408 ?? 85),
      math: Number(payload.recommendedSubjectMinutes?.math ?? 80),
      english: Number(payload.recommendedSubjectMinutes?.english ?? 45),
      politics: Number(payload.recommendedSubjectMinutes?.politics ?? 30),
    },
    taskDiffs: Array.isArray(payload.taskDiffs) ? payload.taskDiffs : [],
    createdAt: row.createdAt,
    appliedAt: row.appliedAt || undefined,
    revertedAt: row.revertedAt || undefined,
  }
}

/**
 * 保持四科总分钟数严格守恒地计算优化配比，生成每日待确认计划提案。
 */
export function generateEvolutionProposal(userId: string, triggerReason?: string): EvolutionProposal {
  const today = studyDay(Date.now())
  const goal = database.getStudyGoal(userId)
  const agg = database.getUserLearningAggregates(userId)
  const allStats = database.getStrategyStats(userId) as StrategyEffectivenessRow[]

  const currentMinutes: Record<CognitiveDomain, number> = {
    cs_408: Math.max(15, Number(goal.subjectMinutes?.cs_408 ?? 85)),
    math: Math.max(15, Number(goal.subjectMinutes?.math ?? 80)),
    english: Math.max(15, Number(goal.subjectMinutes?.english ?? 45)),
    politics: Math.max(15, Number(goal.subjectMinutes?.politics ?? 30)),
  }
  const totalBudget = Math.max(
    90,
    currentMinutes.cs_408 + currentMinutes.math + currentMinutes.english + currentMinutes.politics
  )

  const domainMetrics: Record<CognitiveDomain, { attempted: number; accuracy: number | null; activeErrors: number }> = {
    cs_408: { attempted: 0, accuracy: null, activeErrors: 0 },
    math: { attempted: 0, accuracy: null, activeErrors: 0 },
    english: { attempted: 0, accuracy: null, activeErrors: 0 },
    politics: { attempted: 0, accuracy: null, activeErrors: 0 },
  }
  const domainCorrect: Record<CognitiveDomain, number> = { cs_408: 0, math: 0, english: 0, politics: 0 }

  for (const q of agg.quizRecords) {
    const dom = normalizeCognitiveDomain(q.domain)
    const graded = q.correctCount + q.wrongCount
    domainMetrics[dom].attempted += graded
    domainCorrect[dom] += q.correctCount
  }
  for (const dom of COGNITIVE_DOMAINS) {
    if (domainMetrics[dom].attempted > 0) {
      domainMetrics[dom].accuracy = domainCorrect[dom] / domainMetrics[dom].attempted
    }
  }
  for (const e of agg.activeErrors) {
    const dom = normalizeCognitiveDomain(`${e.domain} ${e.subject}`)
    domainMetrics[dom].activeErrors += 1
  }

  // 根据薄弱程度微调权重，但保持总预算守恒
  const weights: Record<CognitiveDomain, number> = { ...currentMinutes }
  const strategyShifts: EvolutionStrategyShift[] = []
  const taskDiffs: EvolutionTaskDiff[] = []

  for (const dom of COGNITIVE_DOMAINS) {
    const m = domainMetrics[dom]
    if (m.activeErrors >= 2 || (m.accuracy !== null && m.accuracy < 0.65)) {
      weights[dom] += 20
    } else if (m.accuracy !== null && m.accuracy >= 0.85 && m.activeErrors === 0) {
      weights[dom] = Math.max(15, weights[dom] - 10)
    }

    const domStats = allStats.filter(s => s.domain === dom).sort((a, b) => b.effectivenessScore - a.effectivenessScore)
    const selection = selectOptimalStrategy(userId, dom, {
      recentMistakes: m.activeErrors >= 2 ? 2 : 0,
      lastOutcome: m.accuracy !== null && m.accuracy < 0.6 ? 'negative' : undefined,
      lastStrategy: domStats[0]?.strategy as TeachingStrategyId | undefined,
    })

    if (m.activeErrors > 0 || (m.accuracy !== null && m.accuracy < 0.7) || domStats.length > 0) {
      strategyShifts.push({
        domain: dom,
        from: domStats.length >= 2 ? domStats[domStats.length - 1].strategy : undefined,
        to: selection.strategy,
        reason: selection.reason,
      })
    }

    if (m.activeErrors > 0 || (m.accuracy !== null && m.accuracy < 0.65)) {
      const def = getStrategyDefinition(selection.strategy)
      const route =
        m.activeErrors > 0
          ? '/quiz?tab=errors'
          : `/chat?prompt=${encodeURIComponent(`请按「${def.name}」策略帮我复盘${DOMAIN_LABELS[dom]}薄弱点`)}`
      taskDiffs.push({
        id: `evo-${today}-${dom}-${selection.strategy}`,
        type: 'add',
        badge: def.name,
        title: `${DOMAIN_LABELS[dom]} · 用「${def.name}」复盘 ${Math.min(5, Math.max(1, m.activeErrors))} 道核心错题`,
        domain: dom,
        estimatedMinutes: Math.min(35, Math.max(15, m.activeErrors * 8)),
        strategy: selection.strategy,
        reason: m.activeErrors > 0
          ? `当前待攻克错题 ${m.activeErrors} 道${m.accuracy !== null ? `，近 30 天正确率 ${Math.round(m.accuracy * 100)}%` : ''}`
          : `近 30 天正确率 ${Math.round((m.accuracy ?? 0) * 100)}%，建议针对性强化`,
        route,
        actionLabel: m.activeErrors > 0 ? '清错题' : '去复盘',
      })
    }
  }

  // 若暂无错题或低正确率记录，给出冷启动/巩固任务
  if (taskDiffs.length === 0) {
    taskDiffs.push({
      id: `evo-${today}-baseline`,
      type: 'add',
      badge: '拆步引导',
      title: '完成 10 道混合自测题，激活四科策略效果评估',
      domain: 'general',
      estimatedMinutes: 20,
      strategy: 'step_breakdown',
      reason: '当前待复盘错题较少，补充新样本可提升策略推荐置信度',
      route: '/quiz?mode=practice&count=10',
      actionLabel: '去练习',
    })
  }

  // 归一化回总预算（按 5 分钟步长且严格守恒 totalBudget）
  const weightSum = COGNITIVE_DOMAINS.reduce((s, d) => s + weights[d], 0)
  const recMinutes: Record<CognitiveDomain, number> = {
    cs_408: 15,
    math: 15,
    english: 15,
    politics: 15,
  }
  let assigned = 0
  for (const dom of COGNITIVE_DOMAINS) {
    const raw = (weights[dom] / weightSum) * totalBudget
    const rounded = Math.max(15, Math.round(raw / 5) * 5)
    recMinutes[dom] = rounded
    assigned += rounded
  }
  // 将舍入差额补偿至权重最高的学科（不低于 15 分钟），确保严格守恒
  let diff = totalBudget - assigned
  const adjustOrder = [...COGNITIVE_DOMAINS].sort((a, b) => weights[b] - weights[a])
  for (const dom of adjustOrder) {
    if (diff === 0) break
    const candidate = recMinutes[dom] + diff
    if (candidate >= 15) {
      recMinutes[dom] = candidate
      diff = 0
    } else if (diff < 0) {
      const canSub = recMinutes[dom] - 15
      recMinutes[dom] = 15
      diff += canSub
    }
  }

  const finalTotal = COGNITIVE_DOMAINS.reduce((s, d) => s + recMinutes[d], 0)
  const finalDailyHours = Number((finalTotal / 60).toFixed(2))
  const finalReason =
    triggerReason ||
    '基于近期答题正确率、活跃错题与教学策略效果分生成的每日复习调整提案'

  // 当天若已有 pending 提案则更新复用，避免重复堆积
  const existingToday = database
    .getEvolutionProposals(userId, 10)
    .find(p => p.day === today && p.status === 'pending')
  const proposalId = existingToday?.id || `prop-${today}-${randomUUID().slice(0, 6)}`
  const payload = {
    triggerReason: finalReason,
    strategyShifts: strategyShifts.slice(0, 4),
    recommendedDailyHours: finalDailyHours,
    recommendedQuestionGoal: goal.dailyQuestionGoal,
    recommendedVocabGoal: goal.dailyVocabGoal,
    recommendedSubjectMinutes: recMinutes,
    taskDiffs: taskDiffs.slice(0, 3),
  }

  database.upsertEvolutionProposal(userId, {
    id: proposalId,
    day: today,
    status: 'pending',
    triggerReason: finalReason,
    payloadJson: JSON.stringify(payload),
    createdAt: existingToday?.createdAt || new Date().toISOString(),
  })

  return hydrateProposal({
    id: proposalId,
    status: 'pending',
    triggerReason: finalReason,
    payload,
    createdAt: existingToday?.createdAt || new Date().toISOString(),
  })
}

export function applyEvolutionProposal(
  userId: string,
  proposalId: string
): { ok: true; proposal: EvolutionProposal; plan: ReturnType<typeof database.getStudyGoal> } | { ok: false; status: number; error: string } {
  const row = database.getEvolutionProposalById(userId, proposalId)
  if (!row) return { ok: false, status: 404, error: '未找到对应的进化提案' }
  if (row.status !== 'pending') return { ok: false, status: 409, error: '该提案已处理，无法重复采纳' }

  const proposal = hydrateProposal(row)
  const current = database.getStudyGoal(userId)
  const beforeSnapshot: StudyPlanUndoSnapshot = {
    savedAt: new Date().toISOString(),
    dailyHours: current.dailyHours,
    dailyQuestionGoal: current.dailyQuestionGoal,
    dailyVocabGoal: current.dailyVocabGoal,
    presetId: current.presetId,
    subjectMinutes: { ...current.subjectMinutes },
    dailyTasks: current.dailyTasks.map(t => ({ ...t })),
  }

  const today = studyDay(Date.now())
  const nextTasks: StudyDailyTask[] = [...current.dailyTasks]
  for (const diff of [...proposal.taskDiffs].reverse()) {
    const exists = nextTasks.some(t => t.id === diff.id || t.title === diff.title)
    if (!exists) {
      nextTasks.unshift({
        id: diff.id,
        title: diff.title,
        domain: diff.domain,
        done: false,
        date: today,
        source: 'ai',
        estimatedMinutes: diff.estimatedMinutes,
        recurring: false,
        route: diff.route,
        actionLabel: diff.actionLabel,
        reason: diff.reason,
      })
    }
  }

  const updatedPlan = database.upsertStudyGoal(userId, {
    presetId: 'custom',
    dailyHours: proposal.recommendedDailyHours,
    subjectMinutes: proposal.recommendedSubjectMinutes,
    dailyQuestionGoal: proposal.recommendedQuestionGoal,
    dailyVocabGoal: proposal.recommendedVocabGoal,
    dailyTasks: nextTasks.slice(0, 24),
    aiUndoSnapshot: beforeSnapshot,
  })

  const appliedAt = new Date().toISOString()
  database.updateEvolutionProposalStatus(userId, proposalId, {
    status: 'applied',
    beforeSnapshotJson: JSON.stringify(beforeSnapshot),
    appliedAt,
  })

  database.insertMemoryEpisode(userId, {
    id: `ep-evo-${proposalId}`,
    domain: proposal.taskDiffs[0]?.domain === 'general' ? 'cs_408' : (proposal.taskDiffs[0]?.domain || 'cs_408'),
    subject: '学习计划进化',
    topic: '策略提案采纳',
    kind: 'plan_evolution',
    summary: `已采纳进化提案：${proposal.triggerReason}，新增 ${proposal.taskDiffs.length} 条策略任务。`,
    outcome: 'positive',
    strategy: proposal.taskDiffs[0]?.strategy,
    createdAt: appliedAt,
  })

  return {
    ok: true,
    proposal: { ...proposal, status: 'applied', appliedAt },
    plan: updatedPlan,
  }
}

export function revertEvolutionProposal(
  userId: string,
  proposalId: string
): { ok: true; proposal: EvolutionProposal; plan: ReturnType<typeof database.getStudyGoal> } | { ok: false; status: number; error: string } {
  const row = database.getEvolutionProposalById(userId, proposalId)
  if (!row) return { ok: false, status: 404, error: '未找到对应的进化提案' }
  if (row.status !== 'applied') return { ok: false, status: 409, error: '仅已采纳的提案支持撤销回滚' }
  if (!row.beforeSnapshotJson) return { ok: false, status: 409, error: '缺少采纳前的计划快照，无法自动恢复' }

  let snap: StudyPlanUndoSnapshot
  try {
    snap = JSON.parse(row.beforeSnapshotJson) as StudyPlanUndoSnapshot
  } catch {
    return { ok: false, status: 500, error: '计划快照已损坏，无法恢复' }
  }

  const restored = database.upsertStudyGoal(userId, {
    dailyHours: snap.dailyHours,
    dailyQuestionGoal: snap.dailyQuestionGoal,
    dailyVocabGoal: snap.dailyVocabGoal,
    presetId: snap.presetId,
    subjectMinutes: snap.subjectMinutes,
    dailyTasks: snap.dailyTasks,
    aiUndoSnapshot: null,
  })

  const revertedAt = new Date().toISOString()
  database.updateEvolutionProposalStatus(userId, proposalId, {
    status: 'reverted',
    revertedAt,
  })

  const proposal = hydrateProposal(row)
  database.insertMemoryEpisode(userId, {
    id: `ep-evo-revert-${proposalId}`,
    domain: 'cs_408',
    subject: '学习计划进化',
    topic: '策略提案撤销',
    kind: 'plan_evolution',
    summary: `已撤销进化提案并恢复原有计划（${snap.dailyHours} 小时/天）。`,
    outcome: 'neutral',
    createdAt: revertedAt,
  })

  return {
    ok: true,
    proposal: { ...proposal, status: 'reverted', revertedAt },
    plan: restored,
  }
}

export function dismissEvolutionProposal(
  userId: string,
  proposalId: string
): { ok: true; proposal: EvolutionProposal } | { ok: false; status: number; error: string } {
  const row = database.getEvolutionProposalById(userId, proposalId)
  if (!row) return { ok: false, status: 404, error: '未找到对应的进化提案' }
  if (row.status !== 'pending') return { ok: false, status: 409, error: '仅待确认的提案支持忽略' }
  database.updateEvolutionProposalStatus(userId, proposalId, { status: 'dismissed' })
  return { ok: true, proposal: { ...hydrateProposal(row), status: 'dismissed' } }
}

export function getEvolutionOverview(userId: string): EvolutionOverview {
  const stats = database.getStrategyStats(userId) as StrategyEffectivenessRow[]
  const interventions = database.getStrategyInterventions(userId, { limit: 20 }).map(item => ({
    id: item.id,
    domain: normalizeCognitiveDomain(item.domain),
    subject: item.subject,
    topic: item.topic,
    strategy: getStrategyDefinition(item.strategy).id,
    source: item.source,
    evaluated: item.evaluated,
    outcome: item.outcome ? (item.outcome as MemoryOutcome) : undefined,
    scoreDelta: item.scoreDelta,
    createdAt: item.createdAt,
  }))
  const proposals = database.getEvolutionProposals(userId, 12).map(hydrateProposal)

  const topStrategyByDomain: EvolutionOverview['summary']['topStrategyByDomain'] = {}
  for (const dom of COGNITIVE_DOMAINS) {
    const top = stats.filter(s => s.domain === dom).sort((a, b) => b.effectivenessScore - a.effectivenessScore)[0]
    if (top) {
      topStrategyByDomain[dom] = {
        strategy: getStrategyDefinition(top.strategy).id,
        score: top.effectivenessScore,
        confidence: top.confidence,
      }
    }
  }

  return {
    strategies: TEACHING_STRATEGIES,
    stats: stats.map(s => ({
      ...s,
      domain: normalizeCognitiveDomain(s.domain),
      strategy: getStrategyDefinition(s.strategy).id,
    })),
    recentInterventions: interventions,
    proposals,
    summary: {
      totalEvaluated: stats.reduce((s, r) => s + r.trials, 0),
      activePendingCount: proposals.filter(p => p.status === 'pending').length,
      topStrategyByDomain,
    },
  }
}

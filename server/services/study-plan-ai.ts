import type { AiClient } from '../ai-client.js'
import type {
  DbStudyGoal,
  StudyDailyTask,
  StudySubjectMinutes,
} from '../db/database.js'
import { repairJsonLatexAndControlChars } from '../utils/json-rescue.js'

export interface StudyLiveMetrics {
  today: string
  daysToExam: number
  todayQuestionsDone: number
  todayVocabDone: number
  vocabDueToday: number
  vocabMastered: number
  vocabPoolTotal: number
  flashcardsDue: number
  flashcardsForgotten: number
  errorPending: number
  errorMastered: number
  weeklyQuestionsDone: number
  subjectAccuracies: Record<'cs_408' | 'math' | 'english' | 'politics', { attempted: number; accuracy: number | null }>
  domainErrorPending: Record<'cs_408' | 'math' | 'english' | 'politics', number>
  weakestNodes: Array<{
    syllabusId: string
    domain: string
    subject: string
    topic: string
    score: number
    wrongCount: number
  }>
}

export interface StudyPlanAiDiffItem {
  id: string
  type: 'add' | 'adjust' | 'replace'
  badge: string
  title: string
  domain: 'cs_408' | 'math' | 'english' | 'politics' | 'general'
  estimatedMinutes: number
  reason: string
  route?: string
  actionLabel?: string
  targetTaskId?: string
  newDailyQuestionGoal?: number
  newDailyVocabGoal?: number
}

export interface StudyPlanAiInsight {
  title: string
  detail: string
  tone: 'urgent' | 'info' | 'tip'
}

export interface StudyPlanAiRecommendation {
  mode: 'ai' | 'rule'
  generatedAt: string
  summary: string
  insights: StudyPlanAiInsight[]
  recommendedDailyHours: number
  recommendedQuestionGoal: number
  recommendedVocabGoal: number
  recommendedSubjectMinutes: StudySubjectMinutes
  diffItems: StudyPlanAiDiffItem[]
}

const VALID_DOMAINS = ['cs_408', 'math', 'english', 'politics', 'general'] as const

/**
 * 将实时学情进度自动注入到 source==='auto' 的任务中，
 * 但绝不覆盖用户手动已勾选的 completed 状态（除非自动达标）。
 */
export function enrichTasksWithLiveMetrics(
  tasks: StudyDailyTask[],
  metrics: StudyLiveMetrics,
  goal: DbStudyGoal
): StudyDailyTask[] {
  return tasks.map(task => {
    if (task.source !== 'auto') return task

    const route = task.route || ''
    const title = task.title || ''

    // 1. 刷题类自动核销
    if (route.startsWith('/quiz') && !route.includes('tab=errors') && (task.progressUnit === '题' || /真题|刷题|自测/.test(title))) {
      const target = Math.max(5, task.progressTarget || goal.dailyQuestionGoal || 20)
      const current = Math.min(target, metrics.todayQuestionsDone)
      const autoDone = current >= target
      return {
        ...task,
        progressTarget: target,
        progressCurrent: task.done ? target : current,
        progressUnit: task.progressUnit || '题',
        done: task.done || autoDone,
      }
    }

    // 2. 背词类自动核销
    if (route.startsWith('/vocabulary') || task.domain === 'english' && /词|背诵|默写/.test(title)) {
      const target = Math.max(5, task.progressTarget || goal.dailyVocabGoal || 30)
      const current = Math.min(target, metrics.todayVocabDone)
      const autoDone = current >= target
      return {
        ...task,
        progressTarget: target,
        progressCurrent: task.done ? target : current,
        progressUnit: task.progressUnit || '词',
        done: task.done || autoDone,
      }
    }

    // 3. 闪卡与错题复盘自动核销
    if (route.includes('tab=flashcards') || /闪卡/.test(title)) {
      const due = metrics.flashcardsDue
      if (due === 0) {
        return {
          ...task,
          progressTarget: 1,
          progressCurrent: 1,
          progressUnit: '次',
          done: true,
        }
      }
      return {
        ...task,
        progressTarget: due,
        progressCurrent: task.done ? due : 0,
        progressUnit: '张',
      }
    }

    return task
  })
}

/**
 * 确定性学情规则引擎：无 AI 配置或 AI 调用异常时的 100% 可靠兜底，完全基于真实学情计算
 */
export function buildRuleBasedPlanOptimization(
  goal: DbStudyGoal,
  metrics: StudyLiveMetrics
): StudyPlanAiRecommendation {
  const totalMinutes = Math.max(
    90,
    goal.subjectMinutes.cs_408 +
      goal.subjectMinutes.math +
      goal.subjectMinutes.english +
      goal.subjectMinutes.politics
  )

  const weights: Record<'cs_408' | 'math' | 'english' | 'politics', number> = {
    cs_408: Math.max(15, goal.subjectMinutes.cs_408),
    math: Math.max(15, goal.subjectMinutes.math),
    english: Math.max(15, goal.subjectMinutes.english),
    politics: Math.max(15, goal.subjectMinutes.politics),
  }

  const insights: StudyPlanAiInsight[] = []
  const diffItems: StudyPlanAiDiffItem[] = []

  // 1. 识别待复盘错题最多的学科
  const domainErrors = Object.entries(metrics.domainErrorPending)
    .sort((a, b) => b[1] - a[1])
  const topErrDomain = domainErrors[0]
  if (topErrDomain && topErrDomain[1] >= 3) {
    const domKey = topErrDomain[0] as 'cs_408' | 'math' | 'english' | 'politics'
    const domLabel = domKey === 'cs_408' ? '408 统考' : domKey === 'math' ? '考研数学' : domKey === 'english' ? '考研英语' : '考研政治'
    weights[domKey] += 20
    insights.push({
      title: `${domLabel} 错题待清零（${topErrDomain[1]} 道）`,
      detail: `${domLabel} 当前有 ${topErrDomain[1]} 道待复盘错题，建议每日增拨 20 分钟优先清零旧错题。`,
      tone: 'urgent',
    })
    diffItems.push({
      id: `rule-err-${domKey}`,
      type: 'add',
      badge: '错题闭环',
      title: `重做 ${domLabel} 错题本中最近 ${Math.min(8, topErrDomain[1])} 道高危错题`,
      domain: domKey,
      estimatedMinutes: 25,
      reason: `当前待复盘错题 ${topErrDomain[1]} 道，趁记忆未退化前重做收益最高`,
      route: '/quiz?tab=errors',
      actionLabel: '清错题',
    })
  }

  // 2. 识别最薄弱考纲红点
  if (metrics.weakestNodes.length > 0) {
    const topWeak = metrics.weakestNodes[0]
    const domKey = (topWeak.domain === 'math' ? 'math' : 'cs_408') as 'cs_408' | 'math'
    weights[domKey] += 15
    insights.push({
      title: `薄弱考点预警：${topWeak.topic}`,
      detail: `${topWeak.subject} 该节点当前掌握度仅 ${topWeak.score} 分（累计错 ${topWeak.wrongCount} 次），建议靶向特训。`,
      tone: 'urgent',
    })
    diffItems.push({
      id: `rule-weak-${topWeak.syllabusId}`,
      type: 'add',
      badge: '靶向急救',
      title: `攻坚「${topWeak.topic}」5 题靶向变式训练`,
      domain: domKey,
      estimatedMinutes: 25,
      reason: `${topWeak.subject} 掌握度 ${topWeak.score} 分，先让 AI 串讲错因再刷变式题`,
      route: `/chat?prompt=${encodeURIComponent(`我在「${topWeak.topic}」（${topWeak.subject}）掌握度仅 ${topWeak.score} 分，请帮我梳理核心原理并出 3 道靶向训练题。`)}`,
      actionLabel: 'AI 急救',
    })
  }

  // 3. 考前冲刺窗口政治提权 + 词汇减负判断
  let recommendedVocabGoal = goal.dailyVocabGoal
  const vocabMasteryRate =
    metrics.vocabPoolTotal > 0 ? metrics.vocabMastered / metrics.vocabPoolTotal : 0
  if (metrics.daysToExam <= 35 && goal.subjectMinutes.politics < 50) {
    weights.politics += 15
    insights.push({
      title: `考前 ${metrics.daysToExam} 天政治提速窗口`,
      detail: `当前距离初试仅剩 ${metrics.daysToExam} 天，建议把政治每日投入提高至 50 分钟以上，主攻史纲与千题排雷。`,
      tone: 'info',
    })
    diffItems.push({
      id: 'rule-politics-sprint',
      type: 'add',
      badge: '考前增效',
      title: '每日政治史纲全景图 + 20 题高频排雷速刷',
      domain: 'politics',
      estimatedMinutes: 25,
      reason: `距初试 ${metrics.daysToExam} 天，政治短期提分性价比最高`,
      route: '/politics',
      actionLabel: '去刷政治',
    })
  } else if (vocabMasteryRate >= 0.7 && goal.dailyVocabGoal > 20) {
    recommendedVocabGoal = 20
    weights.english = Math.max(25, weights.english - 15)
    insights.push({
      title: '英语词汇边际收益已达高区',
      detail: `你已掌握 ${metrics.vocabMastered} 个核心词，建议将每日新词目标下调至 20 词，把时间让渡给专业课与数学。`,
      tone: 'tip',
    })
    diffItems.push({
      id: 'rule-vocab-trim',
      type: 'adjust',
      badge: '压缩冗余',
      title: `将每日英语背词目标从 ${goal.dailyVocabGoal} 词调优为 20 词`,
      domain: 'english',
      estimatedMinutes: 20,
      reason: '词汇保持语感即可，避免在已熟练内容上过度耗时',
      newDailyVocabGoal: 20,
    })
  }

  // 4. 若闪卡到期较多，补充闪卡建议
  if (metrics.flashcardsDue >= 5 && diffItems.length < 4) {
    diffItems.push({
      id: 'rule-sm2-due',
      type: 'add',
      badge: '防遗忘',
      title: `清理今日 ${metrics.flashcardsDue} 张 SM-2 到期记忆闪卡`,
      domain: 'general',
      estimatedMinutes: 20,
      reason: metrics.flashcardsForgotten > 0 ? `含 ${metrics.flashcardsForgotten} 张高遗忘风险核心卡片` : '及时按 SM-2 曲线复习可提升长期留存率',
      route: '/study?tab=flashcards',
      actionLabel: '去复盘',
    })
  }

  // 若用户是全新账号尚无做题数据，补充冷启动摸底建议
  if (insights.length === 0) {
    insights.push({
      title: '建议先完成 1 组摸底真题诊断',
      detail: '目前尚未积累足够的错题与考纲数据，完成 10 道摸底测试即可点亮精准薄弱点推荐。',
      tone: 'info',
    })
  }
  while (insights.length < 3) {
    if (insights.length === 1) {
      insights.push({
        title: `保持每天 ${goal.dailyHours} 小时稳健节奏`,
        detail: `四科按 408 (${Math.round((weights.cs_408 / totalMinutes) * 100)}%) 与数学 (${Math.round((weights.math / totalMinutes) * 100)}%) 为主轴推进最为稳妥。`,
        tone: 'tip',
      })
    } else {
      insights.push({
        title: '建议开启每日循环闭环',
        detail: '将高频练习与错题重做设为每日循环，提交真题或单词打卡时首页引导会自动核销进度。',
        tone: 'tip',
      })
    }
  }
  if (diffItems.length === 0) {
    diffItems.push({
      id: 'rule-baseline-quiz',
      type: 'add',
      badge: '摸底诊断',
      title: '完成 10 道 408 / 数学混合摸底题激活薄弱点雷达',
      domain: 'cs_408',
      estimatedMinutes: 25,
      reason: '建立个人学情基线，让后续 AI 推荐更精准',
      route: '/quiz?mode=practice&count=10',
      actionLabel: '抽10题速测',
    })
  }

  // 按新权重归一化回总时长（5分钟粒度）
  const weightSum = weights.cs_408 + weights.math + weights.english + weights.politics
  const recommendedSubjectMinutes: StudySubjectMinutes = {
    cs_408: Math.max(15, Math.round(((weights.cs_408 / weightSum) * totalMinutes) / 5) * 5),
    math: Math.max(15, Math.round(((weights.math / weightSum) * totalMinutes) / 5) * 5),
    english: Math.max(15, Math.round(((weights.english / weightSum) * totalMinutes) / 5) * 5),
    politics: Math.max(15, Math.round(((weights.politics / weightSum) * totalMinutes) / 5) * 5),
  }
  const finalTotalMin =
    recommendedSubjectMinutes.cs_408 +
    recommendedSubjectMinutes.math +
    recommendedSubjectMinutes.english +
    recommendedSubjectMinutes.politics

  return {
    mode: 'rule',
    generatedAt: new Date().toISOString(),
    summary: `已结合你近 7 天学情、${metrics.errorPending} 道待清错题与距初试 ${metrics.daysToExam} 天窗口生成优化方案。`,
    insights: insights.slice(0, 3),
    recommendedDailyHours: Number((finalTotalMin / 60).toFixed(1)),
    recommendedQuestionGoal: goal.dailyQuestionGoal,
    recommendedVocabGoal,
    recommendedSubjectMinutes,
    diffItems: diffItems.slice(0, 4),
  }
}

/**
 * 调用大模型进行深度学情诊断与学习计划优化；无可用模型或超时则无缝回退规则引擎
 */
export async function generateAiPlanOptimization(
  goal: DbStudyGoal,
  metrics: StudyLiveMetrics,
  anthropicClient: AiClient | null,
  modelName?: string
): Promise<StudyPlanAiRecommendation> {
  if (!anthropicClient) {
    return buildRuleBasedPlanOptimization(goal, metrics)
  }

  const promptPayload = {
    daysToExam: metrics.daysToExam,
    targetSchool: goal.targetSchool,
    targetTotalScore: goal.targetTotalScore,
    currentPlan: {
      dailyHours: goal.dailyHours,
      dailyQuestionGoal: goal.dailyQuestionGoal,
      dailyVocabGoal: goal.dailyVocabGoal,
      subjectMinutes: goal.subjectMinutes,
      tasks: goal.dailyTasks.map(t => ({ title: t.title, domain: t.domain, done: t.done, estimatedMinutes: t.estimatedMinutes })),
    },
    liveMetrics: {
      todayQuestionsDone: metrics.todayQuestionsDone,
      weeklyQuestionsDone: metrics.weeklyQuestionsDone,
      errorPending: metrics.errorPending,
      domainErrorPending: metrics.domainErrorPending,
      flashcardsDue: metrics.flashcardsDue,
      vocabMastered: metrics.vocabMastered,
      vocabPoolTotal: metrics.vocabPoolTotal,
      subjectAccuracies: metrics.subjectAccuracies,
      weakestNodes: metrics.weakestNodes.slice(0, 4),
    },
  }

  const systemPrompt = `你是「研核 CoreForge」考研规划 AI 教练。请根据用户的目标、当前每日计划与真实学情数据，返回严格 JSON 格式的每日学习计划优化方案。
严禁输出 Markdown 代码块标记以外的废话，只返回合法 JSON 对象，字段如下：
{
  "summary": "一句总结优化方向（30字以内）",
  "insights": [
    {"title": "短标题", "detail": "结合数据的诊断建议（45字以内）", "tone": "urgent|info|tip"}
  ],
  "recommendedQuestionGoal": 整数(5-100),
  "recommendedVocabGoal": 整数(10-200),
  "recommendedSubjectMinutes": {"cs_408": 整数, "math": 整数, "english": 整数, "politics": 整数},
  "diffItems": [
    {
      "id": "唯一英文短id",
      "type": "add|adjust|replace",
      "badge": "4字标签如靶向急救/错题闭环/压缩冗余",
      "title": "可执行任务标题（30字以内）",
      "domain": "cs_408|math|english|politics|general",
      "estimatedMinutes": 整数(10-90),
      "reason": "结合数据的简短理由（35字以内）",
      "route": "/quiz?domain=cs_408 或 /quiz?tab=errors 或 /vocabulary 或 /politics 或 /study?tab=flashcards",
      "actionLabel": "4字按钮如去刷题/清错题/去背词"
    }
  ]
}
要求：insights 固定 3 条，diffItems 2~4 条，四科分钟数总和接近用户当前总时长（${Math.round(goal.dailyHours * 60)} 分钟）。`

  try {
    const aiRes = await anthropicClient.messages.create({
      model: modelName || 'deepseek-v4-pro',
      max_tokens: 1400,
      timeoutMs: 25000,
      system: systemPrompt,
      messages: [{ role: 'user', content: JSON.stringify(promptPayload) }],
    })

    const rawText = aiRes.content
      .filter(b => b.type === 'text')
      .map(b => (b as { type: 'text'; text: string }).text)
      .join('')
      .trim()

    const match = rawText.match(/\{[\s\S]*\}/)
    if (!match) return buildRuleBasedPlanOptimization(goal, metrics)

    const repaired = repairJsonLatexAndControlChars(match[0])
    const parsed = JSON.parse(repaired)

    const recMin: StudySubjectMinutes = {
      cs_408: Math.min(360, Math.max(15, Number(parsed?.recommendedSubjectMinutes?.cs_408) || goal.subjectMinutes.cs_408)),
      math: Math.min(360, Math.max(15, Number(parsed?.recommendedSubjectMinutes?.math) || goal.subjectMinutes.math)),
      english: Math.min(240, Math.max(15, Number(parsed?.recommendedSubjectMinutes?.english) || goal.subjectMinutes.english)),
      politics: Math.min(240, Math.max(15, Number(parsed?.recommendedSubjectMinutes?.politics) || goal.subjectMinutes.politics)),
    }
    const totalMin = recMin.cs_408 + recMin.math + recMin.english + recMin.politics

    const insights: StudyPlanAiInsight[] = Array.isArray(parsed?.insights)
      ? parsed.insights.slice(0, 3).map((ins: any) => ({
          title: String(ins?.title || '学情洞察').slice(0, 40),
          detail: String(ins?.detail || '').slice(0, 120),
          tone: ['urgent', 'info', 'tip'].includes(ins?.tone) ? ins.tone : 'info',
        }))
      : []

    const diffItems: StudyPlanAiDiffItem[] = Array.isArray(parsed?.diffItems)
      ? parsed.diffItems.slice(0, 4).map((d: any, idx: number) => ({
          id: String(d?.id || `ai-diff-${idx + 1}`).slice(0, 40),
          type: ['add', 'adjust', 'replace'].includes(d?.type) ? d.type : 'add',
          badge: String(d?.badge || 'AI推荐').slice(0, 16),
          title: String(d?.title || 'AI 推荐训练任务').slice(0, 90),
          domain: VALID_DOMAINS.includes(d?.domain) ? d.domain : 'cs_408',
          estimatedMinutes: Math.min(180, Math.max(10, Number(d?.estimatedMinutes) || 25)),
          reason: String(d?.reason || '结合近期学情薄弱点推荐').slice(0, 120),
          route: typeof d?.route === 'string' && d.route.startsWith('/') ? d.route.slice(0, 120) : '/quiz',
          actionLabel: String(d?.actionLabel || '去执行').slice(0, 16),
        }))
      : []

    if (insights.length === 0 || diffItems.length === 0) {
      return buildRuleBasedPlanOptimization(goal, metrics)
    }

    return {
      mode: 'ai',
      generatedAt: new Date().toISOString(),
      summary: String(parsed?.summary || 'AI 已基于你的实时学情生成个性化调优建议。').slice(0, 100),
      insights,
      recommendedDailyHours: Number((totalMin / 60).toFixed(1)),
      recommendedQuestionGoal: Math.min(120, Math.max(5, Number(parsed?.recommendedQuestionGoal) || goal.dailyQuestionGoal)),
      recommendedVocabGoal: Math.min(200, Math.max(10, Number(parsed?.recommendedVocabGoal) || goal.dailyVocabGoal)),
      recommendedSubjectMinutes: recMin,
      diffItems,
    }
  } catch (err: any) {
    console.warn('[StudyPlanAI] 模型调用降级为规则引擎:', err?.message || String(err))
    return buildRuleBasedPlanOptimization(goal, metrics)
  }
}

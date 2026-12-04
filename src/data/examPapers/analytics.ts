import type { ExamPaper } from './types'

export interface ExamTopicStat {
  name: string
  totalCount: number
  recent5YearsCount: number
}

export interface ExamSubjectStat {
  subject: string
  count: number
  percentage: number
}

export interface ExamPaperAnalytics {
  paperCount: number
  questionCount: number
  minYear: number | null
  maxYear: number | null
  typeBreakdown: {
    choice: number
    blank: number
    analysis: number
  }
  subjectBreakdown: ExamSubjectStat[]
  topKnowledgePoints: ExamTopicStat[]
}

const MAX_RECENT_WINDOW = 5

/**
 * 统计当前试卷集合的年份跨度、题型分布、学科分布与近 20 年高频考点 Top 12
 */
export function computeExamPaperAnalytics(papers: ExamPaper[]): ExamPaperAnalytics {
  if (!papers.length) {
    return {
      paperCount: 0,
      questionCount: 0,
      minYear: null,
      maxYear: null,
      typeBreakdown: { choice: 0, blank: 0, analysis: 0 },
      subjectBreakdown: [],
      topKnowledgePoints: [],
    }
  }

  let minYear = Infinity
  let maxYear = -Infinity
  let questionCount = 0
  const typeBreakdown = { choice: 0, blank: 0, analysis: 0 }
  const subjectCounts = new Map<string, number>()

  for (const p of papers) {
    if (p.year < minYear) minYear = p.year
    if (p.year > maxYear) maxYear = p.year
  }

  const recentThreshold = maxYear - MAX_RECENT_WINDOW + 1
  const topicStats = new Map<string, { total: number; recent: number }>()

  for (const paper of papers) {
    const isRecent = paper.year >= recentThreshold
    for (const q of paper.questions) {
      questionCount++
      if (q.type === 'choice') typeBreakdown.choice++
      else if (q.type === 'blank') typeBreakdown.blank++
      else typeBreakdown.analysis++

      const subjectName = (q.subject || paper.category || '综合').trim()
      subjectCounts.set(subjectName, (subjectCounts.get(subjectName) || 0) + 1)

      const seenInQuestion = new Set<string>()
      const rawTopics: string[] = []
      if (Array.isArray(q.keyPoints)) {
        for (const kp of q.keyPoints) {
          if (typeof kp === 'string' && kp.trim()) rawTopics.push(kp.trim())
        }
      }
      if (rawTopics.length === 0 && typeof q.chapter === 'string' && q.chapter.trim()) {
        rawTopics.push(q.chapter.trim())
      }

      for (const raw of rawTopics) {
        // 去除括号后缀与过长说明，统一归一化
        const normalized = raw.replace(/[（(][^）)]*[）)]/g, '').trim()
        if (normalized.length < 2 || normalized.length > 24 || seenInQuestion.has(normalized)) {
          continue
        }
        seenInQuestion.add(normalized)
        const prev = topicStats.get(normalized) || { total: 0, recent: 0 }
        prev.total++
        if (isRecent) prev.recent++
        topicStats.set(normalized, prev)
      }
    }
  }

  const subjectBreakdown: ExamSubjectStat[] = Array.from(subjectCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([subject, count]) => ({
      subject,
      count,
      percentage: questionCount > 0 ? Math.round((count / questionCount) * 100) : 0,
    }))

  const topKnowledgePoints: ExamTopicStat[] = Array.from(topicStats.entries())
    .sort((a, b) => b[1].total - a[1].total || b[1].recent - a[1].recent)
    .slice(0, 12)
    .map(([name, stat]) => ({
      name,
      totalCount: stat.total,
      recent5YearsCount: stat.recent,
    }))

  return {
    paperCount: papers.length,
    questionCount,
    minYear: Number.isFinite(minYear) ? minYear : null,
    maxYear: Number.isFinite(maxYear) ? maxYear : null,
    typeBreakdown,
    subjectBreakdown,
    topKnowledgePoints,
  }
}

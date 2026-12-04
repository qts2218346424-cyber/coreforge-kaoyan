import type { UnifiedQuestion, SubjectDomain, MathCategory } from '../../types/subject'

export type PaperCategory = '数一' | '数二' | '408' | '英语一' | '英语二'
export type PaperType = 'real' | 'mock'
export type PaperFilterSection = 'all' | 'choice' | 'analysis' | 'blank'

export interface ExamPaperQuestion extends UnifiedQuestion {
  /** 试卷真实题号：如 1, 2, ..., 10, 11, ..., 22 */
  paperQuestionNumber: number
  /** 该题卷面分值（如选择题 5分，408选择题 2分，大题 10~15分） */
  score: number
  /** 所属试卷部分名称，如 "一、单项选择题" | "二、填空题" | "三、解答题" */
  sectionName: string
  /** 英语等共用篇章的题目：引用所属试卷 passages 中的篇章 id */
  passageId?: string
  /** 原题含图，题干中以【图】文字描述代替 */
  hasFigure?: boolean
  /** 答案置信度：多来源一致为 high（省略），来源分歧时为 medium / low */
  confidence?: 'high' | 'medium' | 'low'
  /** 来源分歧或原卷勘误说明 */
  answerNote?: string
}

export interface ExamPassage {
  id: string
  section?: string
  title?: string
  text: string
}

export interface ExamPaper {
  id: string
  year: number
  domain: SubjectDomain
  category: PaperCategory
  title: string
  subtitle?: string
  /** 试卷性质：历年真题或模拟冲刺卷 */
  paperType?: PaperType
  /** 卡片左上角徽标自定义文案（如 "2026 冲刺模拟"） */
  badgeLabel?: string
  totalScore: number
  durationMinutes: number
  description: string
  /** 是否为考后回忆版 */
  isRecalled?: boolean
  /** 收录时核对过的来源 */
  sources?: string[]
  /** 共用篇章（英语完形、阅读、新题型、翻译等） */
  passages?: ExamPassage[]
  /** 试卷内包含的真题序列 */
  questions: ExamPaperQuestion[]
}

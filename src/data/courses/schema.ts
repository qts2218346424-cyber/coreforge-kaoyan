/**
 * 学习模块（/learn）课程数据结构
 *
 * 课程 Course → 章节 Chapter → 课时 Lesson → 步骤 Step。
 * 一节课像上课一样逐步播放：讲解 → 图示/代码 → 例题（分步揭晓）→ 即时小测 → 小结。
 * 详细说明与新增课程方法见同目录 README.md。
 */

/** 文本字段均支持 Markdown + KaTeX（$行内$、$$块级$$）与 ```代码块```，由 MarkdownRenderer 渲染 */
export type RichText = string

export type CourseDomain = 'cs_408' | 'math'

/** 讲解：一段讲义文字，可带一个提示框 */
export interface ExplainStep {
  kind: 'explain'
  id: string
  title: string
  body: RichText
  /** 可选提示框：tip=要点 / warn=易错 */
  callout?: { tone: 'tip' | 'warn'; text: RichText }
}

/** 顺序存储示意：一排格子，可高亮若干格 */
export interface ArrayFigure {
  type: 'array'
  cells: string[]
  /** 需要高亮的格子下标（从 0 开始） */
  highlight?: number[]
  /** 格子下方的标号起点：1 表示位序，0 表示数组下标；不填则不显示标号 */
  indexBase?: 0 | 1
}

/** 链式存储示意：结点 + 箭头 */
export interface LinkedFigure {
  type: 'linked'
  nodes: string[]
  /** 第一个结点画成头结点（虚线框，不存数据） */
  headNode?: boolean
  /** 双向箭头 */
  doubly?: boolean
  /** 尾结点指回第一个结点 */
  circular?: boolean
  highlight?: number[]
  /** 结点上方的指针标签，如 { 1: 'p' } */
  pointers?: Record<number, string>
}

/** 代码图示：等价于一个 Markdown 代码块，单独成一页更醒目 */
export interface CodeFigure {
  type: 'code'
  lang: string
  code: string
}

export type Figure = ArrayFigure | LinkedFigure | CodeFigure

/** 图示：一张示意图或一段代码，配一句说明 */
export interface FigureStep {
  kind: 'figure'
  id: string
  title: string
  figure: Figure
  caption?: RichText
  body?: RichText
}

/** 例题：题干 + 分步揭晓的解题过程 + 结论 */
export interface ExampleStep {
  kind: 'example'
  id: string
  title: string
  problem: RichText
  /** 每一步点击「下一步提示」才揭晓 */
  steps: RichText[]
  answer: RichText
}

/** 即时小测：单选 */
export interface ChoiceQuiz {
  kind: 'quiz'
  mode: 'choice'
  id: string
  title: string
  question: RichText
  options: RichText[]
  /** 正确选项下标（从 0 开始） */
  answer: number
  explanation: RichText
}

/** 即时小测：填空（比对时忽略空白与大小写） */
export interface FillQuiz {
  kind: 'quiz'
  mode: 'fill'
  id: string
  title: string
  question: RichText
  /** 可接受的答案写法 */
  accept: string[]
  placeholder?: string
  explanation: RichText
}

export type QuizStep = ChoiceQuiz | FillQuiz

/** 小结：若干要点，可附一段补充 */
export interface SummaryStep {
  kind: 'summary'
  id: string
  title: string
  points: RichText[]
  body?: RichText
}

export type LessonStep = ExplainStep | FigureStep | ExampleStep | QuizStep | SummaryStep

/**
 * 相关真题匹配规则：按真题的 subject 与 chapter（知识点标签）筛选。
 * chapter 必须包含 chapterAll 的每一项，且（若给出）至少包含 chapterAny 的一项。
 */
export interface ExamLink {
  domain: CourseDomain
  subject: string
  chapterAll?: string[]
  chapterAny?: string[]
  /** 刷题中心关键词（跳转 /quiz?subject=&keyword=） */
  quizKeyword?: string
}

export interface Lesson {
  id: string
  title: string
  /** 预计时长（分钟） */
  minutes: number
  /** 一句话说明本课学什么 */
  goal: string
  /**
   * 本课讲的大纲考点 id（见 syllabus.ts），至少一个。
   * 课程只讲大纲内容：超纲内容不要写进课里，`npm run check:courses` 会报出来。
   */
  syllabus: string[]
  examLink?: ExamLink
  steps: LessonStep[]
}

export interface Chapter {
  id: string
  title: string
  /** soon = 仅占位，课时未上线 */
  status: 'ready' | 'soon'
  lessons: Lesson[]
}

export interface Course {
  id: string
  title: string
  subject: string
  domain: CourseDomain
  description: string
  chapters: Chapter[]
}

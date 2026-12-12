/**
 * 课堂学习（/learn）结构化讲次源数据模型。
 *
 * 设计原则：纯数据驱动。新增科目 = 在本目录新增一个数据文件（如
 * operatingSystem.ts）导出 Course 对象，再到 index.ts 的 COURSES 数组里
 * 注册一行，播放器适配层自动转换，UI 无需改动。
 *
 * 内容状态约定（status）：
 * - 'ready'       讲次内容已充实，可正常学习；
 * - 'placeholder' 讲次位已预留、正文为简短占位，UI 会明确标注「内容占位」，
 *                 不得把占位内容当作已完成课程宣传；
 * - 'coming_soon' 尚未开课，UI 标注「待更新」，不可进入学习、不可标记学完。
 *
 * 所有 Markdown 字段（contentMd / problem / solutionMd / stem / explanation /
 * summary）均由现有 MarkdownRenderer 渲染，支持 GFM 表格、代码块与
 * KaTeX 公式（行内 $...$、块级 $$...$$）。
 */

/** 课程 / 章节 / 讲次共用的内容状态。 */
export type CourseContentStatus = 'ready' | 'placeholder' | 'coming_soon'

/** 与讲义 handoutsData 保持一致的学科域划分。 */
export type CourseDomain = 'cs_408' | 'math' | 'english' | 'politics' | 'general'

/** 例题精讲：一道例题 = 题面 + 分步解析（均为 Markdown）。 */
export interface CourseExample {
  title: string
  /** 题面 Markdown，可含公式 / 代码。 */
  problem: string
  /** 解析 Markdown，建议分步书写。 */
  solutionMd: string
}

/** 随堂练习：单选题，点选后即时判对错并展示解析。 */
export interface CourseExercise {
  /** 可选稳定 id；缺省时 UI 用讲次内序号作 key。 */
  id?: string
  /** 题干 Markdown。 */
  stem: string
  /** 选项文本（Markdown），通常 4 个，UI 自动标 A/B/C/D… */
  options: string[]
  /** 正确选项在 options 中的下标（0 起）；多选题填第一个正确项并另填 answerIndices。 */
  answerIndex: number
  /** 多选题正确选项下标集合；存在时按多选判分。 */
  answerIndices?: number[]
  /** 解析 Markdown，答题后展示。 */
  explanation: string
}

/** 一讲：学习目标 → 讲义正文 → 例题精讲 → 随堂练习 → 小结/易错点 → 延伸资源。 */
export interface CourseLesson {
  /** 全局唯一 id，如 'ds-1-1'。进度存储以此为键，发布后不要改名。 */
  id: string
  /** 讲次标题，如 '1.1 数据结构的基本概念'。 */
  title: string
  status: CourseContentStatus
  /** 学习目标列表（纯文本，逐条展示）。 */
  objectives: string[]
  /** 讲义正文 Markdown。placeholder 状态下只放简短占位并注明待充实。 */
  contentMd: string
  examples: CourseExample[]
  exercises: CourseExercise[]
  /** 本讲小结 Markdown；空字符串表示待更新，UI 显示占位提示。 */
  summary: string
  /** 易错点列表（纯文本，逐条展示）。 */
  pitfalls: string[]
  /**
   * 延伸免费资源 id 列表，对应 resources.ts 中 CourseResource.id。
   * 此外 UI 还会自动合并 resources.ts 里 subject 相同且 chapters 包含
   * 本章 id 的资源，两条挂载路径任选其一（也可并用，自动去重）。
   */
  resourceIds: string[]
  /** 预计学习时长（分钟），可选。 */
  estimatedMinutes?: number
}

/** 一章：按考试大纲划分，内含若干讲次。 */
export interface CourseChapter {
  /** 全局唯一 id，如 'ds-ch1'。resources.ts 的 chapters 字段引用此 id。 */
  id: string
  /** 章标题，如 '绪论'（UI 自动加「第 N 章」前缀，不要写进标题）。 */
  title: string
  status: CourseContentStatus
  /** 章节简介，可选。 */
  description?: string
  /** coming_soon 章节 lessons 为空数组，UI 显示「本章讲次待更新」。 */
  lessons: CourseLesson[]
}

/** 一门课程（一个科目）。 */
export interface Course {
  /** 全局唯一 id，如 'data-structure'，也用作 URL 参数 ?course=。 */
  id: string
  /** 科目名，如 '数据结构'。resources.ts 的 subject 字段与此对应。 */
  subject: string
  domain: CourseDomain
  /** 课程名，如 '数据结构 · 系统课程'。 */
  title: string
  /** 一句话介绍，展示在课程卡片上。 */
  description: string
  status: CourseContentStatus
  chapters: CourseChapter[]
}

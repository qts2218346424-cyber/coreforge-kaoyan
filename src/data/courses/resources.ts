/**
 * 延伸免费资源清单（公开免费讲义 / 习题 / 课程的外链目录）。
 *
 * 挂载方式（整合任务填写真实数据时二选一或并用，UI 自动合并去重）：
 * 1. 在本文件 COURSE_RESOURCES 中新增条目，subject 填科目名（与
 *    Course.subject 一致，如 '数据结构'），chapters 填章节 id 数组
 *    （如 ['ds-ch1', 'ds-ch2']，见各课程数据文件中的 chapter.id）；
 *    chapters 为空数组表示适用于该科目全部章节。
 *    讲次页会自动展示 subject 匹配且 chapters 命中本章（或为空）的资源。
 * 2. 把资源 id 写进具体讲次的 resourceIds 字段（精确到讲）。
 *
 * 注意：这里只放链接与元信息，不复制他人讲义正文；license 字段必须如实
 * 填写（如 'CC BY-NC-SA 4.0'、'公开免费访问'），note 写清使用边界
 * （如「仅供个人学习」「需注册」）。
 */
export interface CourseResource {
  /** 全局唯一 id，如 'res-ds-ocw-1'，讲次 resourceIds 引用此 id。 */
  id: string
  name: string
  url: string
  /** 科目名，与 Course.subject 一致，如 '数据结构'。 */
  subject: string
  /** 适用章节 id 数组；空数组 = 该科目全部章节。 */
  chapters: string[]
  /** 语言，如 '中文' / '英文' / '中英双语'。 */
  language: string
  /** 许可 / 授权说明，如 'CC BY 4.0' / '公开免费访问'。 */
  license: string
  /** 备注：资源类型、适用阶段、使用边界等。 */
  note: string
}

/**
 * v1 框架阶段先留空：真实免费资源由后续整合任务核实链接与许可后挂载。
 * 为空时讲次页「延伸免费资源」区块显示「整理中（待更新）」，不放假链接。
 */
export const COURSE_RESOURCES: CourseResource[] = []

import type { Chapter, Course, Lesson } from './schema'
import { DS_LINEAR_LIST_CHAPTER } from './dsLinearList'
import { DS_STACK_QUEUE_CHAPTER } from './dsStackQueue'
import { allPointIds } from './syllabus'

export * from './schema'
export * from './syllabus'

/** 占位章节：只有标题，页面显示「即将上线」 */
function soon(id: string, title: string): Chapter {
  return { id, title, status: 'soon', lessons: [] }
}

export const COURSES: Course[] = [
  {
    id: 'ds',
    title: '数据结构',
    subject: '数据结构',
    domain: 'cs_408',
    description: '408 第一科，从线性表开始，一节课一个知识点。',
    chapters: [
      soon('basics', '绪论：基本概念与复杂度'),
      DS_LINEAR_LIST_CHAPTER,
      DS_STACK_QUEUE_CHAPTER,
      soon('string', '串的模式匹配（KMP）'),
      soon('tree', '树与二叉树'),
      soon('graph', '图'),
      soon('search', '查找'),
      soon('sort', '排序'),
    ],
  },
  {
    id: 'calculus',
    title: '高等数学',
    subject: '高等数学',
    domain: 'math',
    description: '数一 / 数二 / 数三共同基础。',
    chapters: [
      soon('limit', '函数、极限与连续'),
      soon('derivative', '一元函数微分学'),
      soon('integral', '一元函数积分学'),
    ],
  },
]

export interface LessonRef {
  course: Course
  chapter: Chapter
  lesson: Lesson
  /** 在整门课所有已上线课时中的顺序 */
  order: number
}

/** 一门课全部已上线课时，按章节顺序展开 */
export function flattenLessons(course: Course): LessonRef[] {
  const out: LessonRef[] = []
  for (const chapter of course.chapters) {
    if (chapter.status !== 'ready') continue
    for (const lesson of chapter.lessons) {
      out.push({ course, chapter, lesson, order: out.length })
    }
  }
  return out
}

export function findLesson(courseId?: string, lessonId?: string): LessonRef | undefined {
  const course = COURSES.find(c => c.id === courseId)
  if (!course) return undefined
  return flattenLessons(course).find(r => r.lesson.id === lessonId)
}

/** 一门课已上线课时覆盖的大纲考点数 / 大纲考点总数 */
export function syllabusCoverage(course: Course): { covered: number; total: number } {
  const ids = new Set(flattenLessons(course).flatMap(r => r.lesson.syllabus))
  const all = allPointIds(course.subject)
  return { covered: all.filter(id => ids.has(id)).length, total: all.length }
}

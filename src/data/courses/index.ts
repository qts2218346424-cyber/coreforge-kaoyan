import type { Chapter, Course, Lesson } from './schema'
import { DS_LINEAR_LIST_CHAPTER } from './dsLinearList'
import { DS_STACK_QUEUE_CHAPTER } from './dsStackQueue'
import { DS_BASICS_CHAPTER } from './dsBasics'
import { DS_TREE_CHAPTER } from './dsTree'
import { DS_GRAPH_CHAPTER } from './dsGraph'
import { DS_STRING_CHAPTER } from './dsString'
import { DS_SEARCH_CHAPTER } from './dsSearch'
import { DS_SORT_CHAPTER } from './dsSort'
import { CALC_LIMIT_CHAPTER } from './calcLimit'
import { CALC_DERIVATIVE_CHAPTER } from './calcDerivative'
import { CALC_INTEGRAL_CHAPTER } from './calcIntegral'
import { allPointIds } from './syllabus'

export * from './schema'
export * from './syllabus'

/** 占位章节：只有标题，页面显示「即将上线」 */
export function soon(id: string, title: string): Chapter {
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
      DS_BASICS_CHAPTER,
      DS_LINEAR_LIST_CHAPTER,
      DS_STACK_QUEUE_CHAPTER,
      DS_STRING_CHAPTER,
      DS_TREE_CHAPTER,
      DS_GRAPH_CHAPTER,
      DS_SEARCH_CHAPTER,
      DS_SORT_CHAPTER,
    ],
  },
  {
    id: 'calculus',
    title: '高等数学',
    subject: '高等数学',
    domain: 'math',
    description: '数一 / 数二 / 数三共同基础。',
    chapters: [
      CALC_LIMIT_CHAPTER,
      CALC_DERIVATIVE_CHAPTER,
      CALC_INTEGRAL_CHAPTER,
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

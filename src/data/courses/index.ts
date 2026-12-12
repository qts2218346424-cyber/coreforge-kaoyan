import type { Chapter, Course, Lesson } from './schema'
import { DS_LINEAR_LIST_CHAPTER } from './dsLinearList'

export * from './schema'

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
      DS_LINEAR_LIST_CHAPTER,
      soon('stack-queue', '栈、队列和数组'),
      soon('string', '串与 KMP'),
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

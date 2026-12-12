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
import { CALC_VECTOR_CHAPTER } from './calcVector'
import { CALC_MULTI_DERIVATIVE_CHAPTER } from './calcMultiDerivative'
import { CALC_MULTI_INTEGRAL_CHAPTER } from './calcMultiIntegral'
import { CALC_SERIES_CHAPTER } from './calcSeries'
import { CALC_ODE_CHAPTER } from './calcOde'
import { LA_DETERMINANT_CHAPTER } from './laDeterminant'
import { LA_MATRIX_CHAPTER } from './laMatrix'
import { LA_VECTOR_CHAPTER } from './laVector'
import { LA_LINEAR_SYSTEM_CHAPTER } from './laLinearSystem'
import { LA_EIGEN_CHAPTER } from './laEigen'
import { LA_QUADRATIC_CHAPTER } from './laQuadratic'
import { PR_EVENT_CHAPTER } from './prEvent'
import { PR_RANDOM_VAR_CHAPTER } from './prRandomVar'
import { PR_MULTI_VAR_CHAPTER } from './prMultiVar'
import { PR_MOMENT_CHAPTER } from './prMoment'
import { PR_LIMIT_THEOREM_CHAPTER } from './prLimitTheorem'
import { PR_STATISTICS_CHAPTER } from './prStatistics'
import { PR_ESTIMATION_CHAPTER } from './prEstimation'
import { PR_HYPOTHESIS_CHAPTER } from './prHypothesis'
import { CO_OVERVIEW_CHAPTER } from './coOverview'
import { CO_DATA_CHAPTER } from './coData'
import { CO_MEMORY_CHAPTER } from './coMemory'
import { CO_ISA_CHAPTER } from './coIsa'
import { CO_CPU_CHAPTER } from './coCpu'
import { CO_BUS_IO_CHAPTER } from './coBusIo'
import { OS_OVERVIEW_CHAPTER } from './osOverview'
import { OS_PROCESS_CHAPTER } from './osProcess'
import { OS_MEMORY_CHAPTER } from './osMemory'
import { OS_FILE_CHAPTER } from './osFile'
import { OS_IO_CHAPTER } from './osIo'
import { CN_ARCH_CHAPTER } from './cnArch'
import { CN_PHYSICAL_CHAPTER } from './cnPhysical'
import { CN_LINK_CHAPTER } from './cnLink'
import { CN_NETWORK_CHAPTER } from './cnNetwork'
import { CN_TRANSPORT_CHAPTER } from './cnTransport'
import { CN_APPLICATION_CHAPTER } from './cnApplication'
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
      CALC_VECTOR_CHAPTER,
      CALC_MULTI_DERIVATIVE_CHAPTER,
      CALC_MULTI_INTEGRAL_CHAPTER,
      CALC_SERIES_CHAPTER,
      CALC_ODE_CHAPTER,
    ],
  },
  {
    id: 'linalg',
    title: '线性代数',
    subject: '线性代数',
    domain: 'math',
    description: '数一 / 数二 / 数三共同内容。',
    chapters: [
      LA_DETERMINANT_CHAPTER,
      LA_MATRIX_CHAPTER,
      LA_VECTOR_CHAPTER,
      LA_LINEAR_SYSTEM_CHAPTER,
      LA_EIGEN_CHAPTER,
      LA_QUADRATIC_CHAPTER,
    ],
  },
  {
    id: 'prob',
    title: '概率论与数理统计',
    subject: '概率论与数理统计',
    domain: 'math',
    description: '数一、数三考，数二不考。',
    chapters: [
      PR_EVENT_CHAPTER,
      PR_RANDOM_VAR_CHAPTER,
      PR_MULTI_VAR_CHAPTER,
      PR_MOMENT_CHAPTER,
      PR_LIMIT_THEOREM_CHAPTER,
      PR_STATISTICS_CHAPTER,
      PR_ESTIMATION_CHAPTER,
      PR_HYPOTHESIS_CHAPTER,
    ],
  },
  {
    id: 'co',
    title: '计算机组成原理',
    subject: '计算机组成原理',
    domain: 'cs_408',
    description: '408 第二科。',
    chapters: [
      CO_OVERVIEW_CHAPTER,
      CO_DATA_CHAPTER,
      CO_MEMORY_CHAPTER,
      CO_ISA_CHAPTER,
      CO_CPU_CHAPTER,
      CO_BUS_IO_CHAPTER,
    ],
  },
  {
    id: 'os',
    title: '操作系统',
    subject: '操作系统',
    domain: 'cs_408',
    description: '408 第三科。',
    chapters: [
      OS_OVERVIEW_CHAPTER,
      OS_PROCESS_CHAPTER,
      OS_MEMORY_CHAPTER,
      OS_FILE_CHAPTER,
      OS_IO_CHAPTER,
    ],
  },
  {
    id: 'cn',
    title: '计算机网络',
    subject: '计算机网络',
    domain: 'cs_408',
    description: '408 第四科。',
    chapters: [
      CN_ARCH_CHAPTER,
      CN_PHYSICAL_CHAPTER,
      CN_LINK_CHAPTER,
      CN_NETWORK_CHAPTER,
      CN_TRANSPORT_CHAPTER,
      CN_APPLICATION_CHAPTER,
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

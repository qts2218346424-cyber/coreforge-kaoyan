import type { Course, CourseChapter, CourseLesson } from './types'
import { DATA_STRUCTURE_COURSE } from './dataStructure'
import { COURSE_RESOURCES, type CourseResource } from './resources'

export type {
  Course,
  CourseChapter,
  CourseLesson,
  CourseExample,
  CourseExercise,
  CourseContentStatus,
  CourseDomain,
} from './types'
export { COURSE_RESOURCES, type CourseResource } from './resources'
export { DATA_STRUCTURE_COURSE } from './dataStructure'

/**
 * 尚未开课的科目骨架：先建课程卡片并标注「待更新」。
 * 后续整合任务为某科目开课时，把它抽成独立数据文件（如
 * operatingSystem.ts），填入 chapters 后在此替换对应条目即可。
 */
const COMING_SOON_COURSES: Course[] = [
  {
    id: 'computer-organization',
    subject: '计算机组成原理',
    domain: 'cs_408',
    title: '计算机组成原理 · 系统课程',
    description: '数据表示、运算器、存储系统、指令系统、CPU 与总线 I/O，按 408 大纲系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
  {
    id: 'operating-system',
    subject: '操作系统',
    domain: 'cs_408',
    title: '操作系统 · 系统课程',
    description: '进程与线程、内存管理、文件系统、I/O 管理，按 408 大纲系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
  {
    id: 'computer-network',
    subject: '计算机网络',
    domain: 'cs_408',
    title: '计算机网络 · 系统课程',
    description: '体系结构、物理层到应用层逐层精讲，按 408 大纲系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
  {
    id: 'math-1',
    subject: '数学一',
    domain: 'math',
    title: '数学一 · 系统课程',
    description: '高等数学、线性代数、概率论与数理统计，按数学一大纲系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
  {
    id: 'english',
    subject: '考研英语',
    domain: 'english',
    title: '考研英语 · 系统课程',
    description: '词汇、语法长难句、阅读、翻译与写作分题型系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
  {
    id: 'politics',
    subject: '考研政治',
    domain: 'politics',
    title: '考研政治 · 系统课程',
    description: '马原、毛中特、史纲、思修与时事政治，按大纲系统推进。',
    status: 'coming_soon',
    chapters: [],
  },
]

/** 全部系统课程（课程列表页按此顺序展示）。新增科目在此注册。 */
export const COURSES: Course[] = [DATA_STRUCTURE_COURSE, ...COMING_SOON_COURSES]

export function getCourseById(courseId: string): Course | undefined {
  return COURSES.find(c => c.id === courseId)
}

export interface LessonLocation {
  course: Course
  chapter: CourseChapter
  chapterIndex: number
  lesson: CourseLesson
}

export function findLesson(courseId: string, lessonId: string): LessonLocation | undefined {
  const course = getCourseById(courseId)
  if (!course) return undefined
  for (let chapterIndex = 0; chapterIndex < course.chapters.length; chapterIndex++) {
    const chapter = course.chapters[chapterIndex]
    const lesson = chapter.lessons.find(l => l.id === lessonId)
    if (lesson) return { course, chapter, chapterIndex, lesson }
  }
  return undefined
}

/** 课程内全部讲次（按章节顺序拍平），用于上一讲 / 下一讲导航。 */
export function flattenLessons(course: Course): LessonLocation[] {
  const out: LessonLocation[] = []
  course.chapters.forEach((chapter, chapterIndex) => {
    chapter.lessons.forEach(lesson => out.push({ course, chapter, chapterIndex, lesson }))
  })
  return out
}

/**
 * 计入进度的讲次：status 为 coming_soon 的讲次不可学、不计入分母；
 * placeholder 与 ready 讲次计入（占位讲次充实为 ready 后 id 不变，
 * 已标记的进度自动延续）。
 */
export function countableLessons(course: Course): CourseLesson[] {
  return flattenLessons(course)
    .map(loc => loc.lesson)
    .filter(lesson => lesson.status !== 'coming_soon')
}

/**
 * 某讲的延伸资源：讲次 resourceIds 精确挂载 ∪ resources.ts 中
 * subject 匹配且 chapters 命中本章（或为空 = 全章适用）的资源，去重。
 */
export function resourcesForLesson(
  course: Course,
  chapter: CourseChapter,
  lesson: CourseLesson,
): CourseResource[] {
  const byId = new Map(COURSE_RESOURCES.map(r => [r.id, r]))
  const picked = new Map<string, CourseResource>()
  lesson.resourceIds.forEach(id => {
    const resource = byId.get(id)
    if (resource) picked.set(resource.id, resource)
  })
  COURSE_RESOURCES.forEach(resource => {
    if (resource.subject !== course.subject) return
    if (resource.chapters.length === 0 || resource.chapters.includes(chapter.id)) {
      picked.set(resource.id, resource)
    }
  })
  return [...picked.values()]
}

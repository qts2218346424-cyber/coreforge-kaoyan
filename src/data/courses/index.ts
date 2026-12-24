import type { Course, CourseChapter, CourseLesson } from './types'
import { DATA_STRUCTURE_COURSE } from './dataStructure'
import { COMPUTER_ORGANIZATION_COURSE } from './computerOrganization'
import { OPERATING_SYSTEM_COURSE } from './operatingSystem'
import { COMPUTER_NETWORK_COURSE } from './computerNetwork'
import { MATH_COURSE } from './math'
import { ENGLISH_COURSE } from './english'
import { POLITICS_COURSE } from './politics'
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
export { COMPUTER_ORGANIZATION_COURSE } from './computerOrganization'
export { OPERATING_SYSTEM_COURSE } from './operatingSystem'
export { COMPUTER_NETWORK_COURSE } from './computerNetwork'
export { MATH_COURSE } from './math'
export { ENGLISH_COURSE } from './english'
export { POLITICS_COURSE } from './politics'

/** 全部系统课程（课程列表页按此顺序展示）。新增科目在此注册。 */
export const COURSES: Course[] = [
  DATA_STRUCTURE_COURSE,
  COMPUTER_ORGANIZATION_COURSE,
  OPERATING_SYSTEM_COURSE,
  COMPUTER_NETWORK_COURSE,
  MATH_COURSE,
  ENGLISH_COURSE,
  POLITICS_COURSE,
]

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

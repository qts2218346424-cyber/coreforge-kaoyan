import type {
  Chapter,
  Course,
  ExamLink,
  Lesson,
  LessonStep,
} from './schema'
import type {
  Course as SourceCourse,
  CourseChapter as SourceChapter,
  CourseLesson as SourceLesson,
} from './types'
import { DATA_STRUCTURE_COURSE } from './dataStructure'
import { COMPUTER_ORGANIZATION_COURSE } from './computerOrganization'
import { OPERATING_SYSTEM_COURSE } from './operatingSystem'
import { COMPUTER_NETWORK_COURSE } from './computerNetwork'
import { MATH_COURSE } from './math'
import { ENGLISH_COURSE } from './english'
import { POLITICS_COURSE } from './politics'
import { COURSE_RESOURCES, type CourseResource } from './resources'
import { DS_LINEAR_LIST_CHAPTER } from './dsLinearList'

export * from './schema'
export { COURSE_RESOURCES, type CourseResource } from './resources'
export type {
  Course as SourceCourse,
  CourseChapter as SourceChapter,
  CourseLesson as SourceLesson,
  CourseExample,
  CourseExercise,
  CourseContentStatus,
} from './types'

const SOURCE_COURSES: SourceCourse[] = [
  DATA_STRUCTURE_COURSE,
  COMPUTER_ORGANIZATION_COURSE,
  OPERATING_SYSTEM_COURSE,
  COMPUTER_NETWORK_COURSE,
  MATH_COURSE,
  ENGLISH_COURSE,
  POLITICS_COURSE,
]

/**
 * 整合后的唯一课程注册表。
 *
 * 内容源文件保留 #24 的结构化讲次（目标 / 讲义 / 例题 / 练习 / 小结 /
 * 资源），本文件只在运行时把它们重组为 #23 课堂播放器的步骤，不改写
 * 讲义、例题和练习原文。这样考纲核查修正仍能直接落在内容源文件上，
 * 页面层也只有一个 /learn 模块、一个进度存储。
 */

function resourcesForLesson(
  course: SourceCourse,
  chapter: SourceChapter,
  lesson: SourceLesson,
): CourseResource[] {
  const byId = new Map(COURSE_RESOURCES.map(resource => [resource.id, resource]))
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

/** 按 Markdown 二级标题拆讲解步骤；标题成为步骤标题，正文文字不改写。 */
function splitLectureMarkdown(markdown: string): Array<{ title: string; body: string }> {
  const lines = markdown.trim().split('\n')
  const sections: Array<{ title: string; body: string }> = []
  let title = '讲义讲解'
  let bodyLines: string[] = []
  let inFence = false

  const flush = () => {
    const body = bodyLines.join('\n').trim()
    if (body) sections.push({ title, body })
    bodyLines = []
  }

  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence
    const heading = !inFence ? line.match(/^##\s+(.+?)\s*$/) : null
    if (heading) {
      flush()
      title = heading[1]
    } else {
      bodyLines.push(line)
    }
  }
  flush()

  return sections.length > 0 ? sections : [{ title: '讲义讲解', body: markdown.trim() }]
}

/**
 * 例题解析按段落分步揭晓。代码块、块级公式和表格不从中间拆开；
 * 拼接回去仍是原解析，只改变播放节奏。
 */
function splitSolutionMarkdown(markdown: string): string[] {
  const blocks: string[] = []
  let current: string[] = []
  let inFence = false
  let inMath = false

  const flush = () => {
    const block = current.join('\n').trim()
    if (block) blocks.push(block)
    current = []
  }

  for (const line of markdown.trim().split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence
    if (/^\s*\$\$\s*$/.test(line)) inMath = !inMath
    if (!line.trim() && !inFence && !inMath) {
      flush()
    } else {
      current.push(line)
    }
  }
  flush()

  return blocks.length > 0 ? blocks : [markdown.trim()]
}

const EXAM_LINKS: Record<string, ExamLink> = {
  'ds-1-1': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAny: ['基本概念', '逻辑结构', '存储结构'],
    quizKeyword: '线性表',
  },
  'ds-1-2': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAny: ['复杂度', '算法分析', '时间复杂度'],
    quizKeyword: '顺序表',
  },
  'ds-2-1': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAll: ['线性表'],
    chapterAny: ['顺序', '数组'],
    quizKeyword: '顺序表',
  },
  'ds-2-2': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAll: ['线性表'],
    chapterAny: ['单链表', '-链表', '（链表）', '链式存储', '链表算法'],
    quizKeyword: '单链表',
  },
  'ds-2-3': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAll: ['线性表'],
    chapterAny: ['双向链表', '循环链表', '静态链表'],
    quizKeyword: '双链表',
  },
  'ds-2-4': {
    domain: 'cs_408',
    subject: '数据结构',
    chapterAll: ['线性表'],
    quizKeyword: '线性表',
  },
  'math-gs-1-1': {
    domain: 'math',
    subject: '高等数学',
    chapterAny: ['函数的概念', '函数、极限', '函数极限'],
    quizKeyword: '函数极限',
  },
  'math-gs-1-2': {
    domain: 'math',
    subject: '高等数学',
    chapterAny: ['极限', '无穷小', '等价无穷小'],
    quizKeyword: '等价无穷小',
  },
  'math-gs-1-3': {
    domain: 'math',
    subject: '高等数学',
    chapterAny: ['连续', '间断点'],
    quizKeyword: '间断点分类',
  },
  'math-gs-2-1': {
    domain: 'math',
    subject: '高等数学',
    chapterAny: ['导数', '一元函数微分学'],
    quizKeyword: '导数定义',
  },
  'math-gs-2-2': {
    domain: 'math',
    subject: '高等数学',
    chapterAny: ['隐函数', '参数方程', '高阶导数', '导数与微分'],
    quizKeyword: '隐函数求导',
  },
  'eng-reading-1': {
    domain: 'english',
    subject: '阅读理解',
    chapterAny: ['细节', '推断', '主旨', '例证', '态度', '词义'],
    quizKeyword: '阅读理解',
  },
  'eng-reading-2': {
    domain: 'english',
    subject: '阅读理解',
    chapterAny: ['细节', '推断', '主旨', '例证', '态度', '词义'],
    quizKeyword: '阅读理解',
  },
  'eng-syntax-1': {
    domain: 'english',
    subject: '英译汉',
    chapterAny: ['长难句', '划线句'],
    quizKeyword: '长难句',
  },
  'eng-syntax-2': {
    domain: 'english',
    subject: '英译汉',
    chapterAny: ['长难句', '划线句'],
    quizKeyword: '长难句翻译',
  },
}

function pilotFigureSteps(lessonId: string): LessonStep[] {
  const byPilotLesson: Record<string, string[]> = {
    'ds-2-1': ['picture', 'adt', 'struct', 'insert-pic', 'insert-code'],
    'ds-2-2': ['def', 'head'],
    'ds-2-3': ['dlist', 'dinsert', 'clist'],
  }
  const wanted = new Set(byPilotLesson[lessonId] || [])
  if (wanted.size === 0) return []

  return DS_LINEAR_LIST_CHAPTER.lessons
    .flatMap(lesson => lesson.steps)
    .filter(step => step.kind === 'figure' && wanted.has(step.id))
    .map(step => ({ ...step, id: `pilot-figure-${step.id}` }))
}

function convertLesson(
  course: SourceCourse,
  chapter: SourceChapter,
  lesson: SourceLesson,
): Lesson {
  const steps: LessonStep[] = []

  if (lesson.objectives.length > 0) {
    steps.push({
      kind: 'objectives',
      id: 'objectives',
      title: '本讲学习目标',
      points: lesson.objectives,
    })
  }

  const lectureSections = splitLectureMarkdown(lesson.contentMd)
  lectureSections.forEach((section, index) => {
    steps.push({
      kind: 'explain',
      id: `lecture-${index + 1}`,
      title: section.title,
      body: section.body,
    })
    // 线性表只保留一套讲次：#24 讲义为正文，#23 的图示/代码步骤
    // 插入对应讲解之后，不再并存第二套定义、例题和小测。
    if (index === 0) steps.push(...pilotFigureSteps(lesson.id))
  })

  lesson.examples.forEach((example, index) => {
    steps.push({
      kind: 'example',
      id: `example-${index + 1}`,
      title: example.title,
      problem: example.problem,
      steps: splitSolutionMarkdown(example.solutionMd),
    })
  })

  lesson.exercises.forEach((exercise, index) => {
    if (exercise.answerIndices && exercise.answerIndices.length > 1) {
      steps.push({
        kind: 'quiz',
        mode: 'multiple',
        id: exercise.id || `exercise-${index + 1}`,
        title: `随堂练习 ${index + 1}（多选）`,
        question: exercise.stem,
        options: exercise.options,
        answers: exercise.answerIndices,
        explanation: exercise.explanation,
      })
    } else {
      steps.push({
        kind: 'quiz',
        mode: 'choice',
        id: exercise.id || `exercise-${index + 1}`,
        title: `随堂练习 ${index + 1}`,
        question: exercise.stem,
        options: exercise.options,
        answer: exercise.answerIndex,
        explanation: exercise.explanation,
      })
    }
  })

  if (lesson.summary || lesson.pitfalls.length > 0) {
    steps.push({
      kind: 'summary',
      id: 'summary',
      title: '本讲小结与易错点',
      points: lesson.pitfalls,
      body: lesson.summary || undefined,
    })
  }

  steps.push({
    kind: 'resources',
    id: 'resources',
    title: '延伸免费资源',
    resources: resourcesForLesson(course, chapter, lesson),
  })

  return {
    id: lesson.id,
    title: lesson.title,
    status: lesson.status,
    minutes: lesson.estimatedMinutes || 20,
    goal: lesson.objectives[0] || course.description,
    examLink: EXAM_LINKS[lesson.id],
    steps,
  }
}

function convertCourse(course: SourceCourse): Course {
  return {
    id: course.id,
    title: course.title.replace(/ · 系统课程$/, ''),
    subject: course.subject,
    domain: course.domain,
    description: course.description,
    status: course.status,
    chapters: course.chapters.map((chapter): Chapter => {
      const lessons = chapter.lessons
        .filter(lesson => lesson.status !== 'coming_soon')
        .map(lesson => convertLesson(course, chapter, lesson))
      return {
        id: chapter.id,
        title: chapter.title,
        description: chapter.description,
        status: lessons.length > 0 ? 'ready' : 'soon',
        sourceStatus: chapter.status,
        lessons,
      }
    }),
  }
}

export const COURSES: Course[] = SOURCE_COURSES.map(convertCourse)

export interface LessonRef {
  course: Course
  chapter: Chapter
  lesson: Lesson
  /** 在整门课全部已上线课时中的顺序 */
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

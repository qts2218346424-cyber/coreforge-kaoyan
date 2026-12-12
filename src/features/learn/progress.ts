import { useCallback, useEffect, useState } from 'react'

/**
 * 学习进度只存本地（localStorage）。
 * 服务端目前没有通用的「课时进度」接口，故不做云端同步。
 */
const STORAGE_KEY = 'coreforge_learn_progress_v1'
const LEGACY_COURSE_PROGRESS_KEY = 'coreforge_course_progress_v1'
const EVENT = 'coreforge-learn-progress'

export interface LessonProgress {
  /** 上次停留的步骤下标 */
  step: number
  /** 曾到达过的最远步骤 */
  maxStep: number
  completed: boolean
  /** 小测结果：stepId → 是否答对（首次作答） */
  quiz: Record<string, boolean>
  updatedAt: number
}

export interface LearnProgressState {
  lessons: Record<string, LessonProgress>
  last?: { courseId: string; lessonId: string }
}

export function lessonKey(courseId: string, lessonId: string) {
  return `${courseId}/${lessonId}`
}

const LEGACY_LESSON_COURSE: Record<string, string> = {
  ds: 'data-structure',
  math: 'math-1',
  eng: 'english',
  pol: 'politics',
}

const LEGACY_PILOT_LESSONS: Record<string, string> = {
  'ds/definition': 'data-structure/ds-2-1',
  'ds/sequential': 'data-structure/ds-2-1',
  'ds/singly-linked': 'data-structure/ds-2-2',
  'ds/variants': 'data-structure/ds-2-3',
}

function emptyLesson(): LessonProgress {
  return { step: 0, maxStep: 0, completed: false, quiz: {}, updatedAt: 0 }
}

function mergeLesson(state: LearnProgressState, key: string, patch: Partial<LessonProgress>) {
  const prev = state.lessons[key] || emptyLesson()
  state.lessons[key] = {
    step: Math.max(prev.step, patch.step ?? 0),
    maxStep: Math.max(prev.maxStep, patch.maxStep ?? 0),
    completed: prev.completed || Boolean(patch.completed),
    quiz: { ...patch.quiz, ...prev.quiz },
    updatedAt: Math.max(prev.updatedAt, patch.updatedAt ?? 0),
  }
}

/**
 * 整合前两个实现各自写过本地进度。统一 key 仍用课堂播放器的
 * coreforge_learn_progress_v1；读取时把 #23 线性表试点课时与 #24
 * 系统课程的已完成讲次并入，避免合并后用户进度看起来丢失。
 * 旧 key 只读迁移、不删除；云端同步仍为后续工作。
 */
function migrateLegacyProgress(state: LearnProgressState): LearnProgressState {
  for (const [legacyKey, integratedKey] of Object.entries(LEGACY_PILOT_LESSONS)) {
    const legacy = state.lessons[legacyKey]
    if (legacy) mergeLesson(state, integratedKey, legacy)
  }

  try {
    const raw = localStorage.getItem(LEGACY_COURSE_PROGRESS_KEY)
    if (!raw) return state
    const parsed = JSON.parse(raw)
    const completed: unknown[] = Array.isArray(parsed?.completedLessonIds) ? parsed.completedLessonIds : []
    for (const lessonId of completed) {
      if (typeof lessonId !== 'string') continue
      const prefix = lessonId.split('-')[0]
      const courseId = LEGACY_LESSON_COURSE[prefix]
      if (!courseId) continue
      mergeLesson(state, lessonKey(courseId, lessonId), {
        completed: true,
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
      })
    }
  } catch {
    // 旧进度损坏时忽略，不影响统一进度
  }
  return state
}

function read(): LearnProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return migrateLegacyProgress({ lessons: {} })
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && parsed.lessons && typeof parsed.lessons === 'object') {
      return migrateLegacyProgress(parsed as LearnProgressState)
    }
  } catch {
    // 损坏或无权限时从空进度开始
  }
  return migrateLegacyProgress({ lessons: {} })
}

function write(state: LearnProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // 隐私模式等写入失败时静默
  }
  window.dispatchEvent(new CustomEvent(EVENT))
}

export function updateLessonProgress(
  courseId: string,
  lessonId: string,
  patch: (prev: LessonProgress) => LessonProgress
) {
  const state = read()
  const key = lessonKey(courseId, lessonId)
  const prev: LessonProgress = state.lessons[key] || { step: 0, maxStep: 0, completed: false, quiz: {}, updatedAt: 0 }
  state.lessons[key] = { ...patch(prev), updatedAt: Date.now() }
  state.last = { courseId, lessonId }
  write(state)
}

/** 订阅全部学习进度（跨组件、跨标签页同步） */
export function useLearnProgress(): LearnProgressState {
  const [state, setState] = useState<LearnProgressState>(() => read())
  useEffect(() => {
    const sync = () => setState(read())
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync()
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  return state
}

export function useLessonProgress(courseId: string, lessonId: string) {
  const all = useLearnProgress()
  const progress = all.lessons[lessonKey(courseId, lessonId)]
  const update = useCallback(
    (patch: (prev: LessonProgress) => LessonProgress) => updateLessonProgress(courseId, lessonId, patch),
    [courseId, lessonId]
  )
  return { progress, update }
}

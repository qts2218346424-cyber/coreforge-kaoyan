import { useCallback, useEffect, useState } from 'react'

/**
 * 学习进度只存本地（localStorage）。
 * 服务端目前没有通用的「课时进度」接口，故不做云端同步。
 */
const STORAGE_KEY = 'coreforge_learn_progress_v1'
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

function read(): LearnProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { lessons: {} }
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && parsed.lessons && typeof parsed.lessons === 'object') {
      return parsed as LearnProgressState
    }
  } catch {
    // 损坏或无权限时从空进度开始
  }
  return { lessons: {} }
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

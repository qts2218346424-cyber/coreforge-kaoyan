import type { BookMistakeItem, TodayChecklistResponse } from '../services/api'

const CACHE_CHECKLIST_KEY = 'coreforge_offline_checklist_v1'
const CACHE_BOOK_MISTAKES_KEY = 'coreforge_offline_book_mistakes_v1'
const OFFLINE_QUEUE_KEY = 'coreforge_offline_mutation_queue_v1'

export type OfflineMutation =
  | {
      id: string
      type: 'create_book_mistake'
      createdAt: string
      payload: {
        bookId: string
        bookName: string
        domain: string
        subject: string
        chapterId: string
        chapterName: string
        questionNo: string
        reason: string
        questionType?: string
        photoData?: string
        note?: string
      }
    }
  | {
      id: string
      type: 'review_book_mistake'
      createdAt: string
      payload: {
        id: string
        result: 'correct' | 'wrong'
        masterNow?: boolean
      }
    }

export function saveChecklistCache(data: TodayChecklistResponse) {
  try {
    localStorage.setItem(CACHE_CHECKLIST_KEY, JSON.stringify({ savedAt: Date.now(), data }))
  } catch {}
}

export function loadChecklistCache(): TodayChecklistResponse | null {
  try {
    const raw = localStorage.getItem(CACHE_CHECKLIST_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.data || null
  } catch {
    return null
  }
}

export function saveBookMistakesCache(items: BookMistakeItem[]) {
  try {
    localStorage.setItem(CACHE_BOOK_MISTAKES_KEY, JSON.stringify({ savedAt: Date.now(), items }))
  } catch {}
}

export function loadBookMistakesCache(): BookMistakeItem[] {
  try {
    const raw = localStorage.getItem(CACHE_BOOK_MISTAKES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed?.items) ? parsed.items : []
  } catch {
    return []
  }
}

export function getOfflineQueue(): OfflineMutation[] {
  try {
    const raw = localStorage.getItem(OFFLINE_QUEUE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function setOfflineQueue(queue: OfflineMutation[]) {
  try {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue))
  } catch {}
}

export function enqueueOfflineMutation(mutation: Omit<OfflineMutation, 'id' | 'createdAt'>) {
  const queue = getOfflineQueue()
  queue.push({
    ...mutation,
    id: `off_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  } as OfflineMutation)
  setOfflineQueue(queue)
}

export async function flushOfflineMutations(handlers: {
  createBookMistake: (payload: any) => Promise<any>
  reviewBookMistake: (id: string, result: 'correct' | 'wrong', masterNow?: boolean) => Promise<any>
}): Promise<number> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return 0
  const queue = getOfflineQueue()
  if (queue.length === 0) return 0

  const remaining: OfflineMutation[] = []
  let flushed = 0
  for (const item of queue) {
    try {
      if (item.type === 'create_book_mistake') {
        await handlers.createBookMistake(item.payload)
      } else if (item.type === 'review_book_mistake') {
        await handlers.reviewBookMistake(item.payload.id, item.payload.result, item.payload.masterNow)
      }
      flushed++
    } catch {
      remaining.push(item)
    }
  }
  setOfflineQueue(remaining)
  return flushed
}

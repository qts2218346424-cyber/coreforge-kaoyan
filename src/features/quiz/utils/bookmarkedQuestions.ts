/**
 * 刷题中心「⭐ 好题收藏夹」持久化存储、去重更新与多维筛选纯工具模块
 * 按用户 ID 隔离 localStorage 存储，跨真题整卷、题型专项与自由组卷长期留存
 */

export interface BookmarkedQuestionLike {
  id: string
  domain: string
  subject: string
  chapter?: string
  type: string
  difficulty: string
  passage?: string
  question: string
  options?: Record<string, string | undefined>
  answer: string
  explanation: string
  ownSolution?: string
  steps?: string[]
  keyPoints?: string[]
  tags: string[]
  paperTitle?: string
  paperQuestionNumber?: number
  score?: number
  sectionName?: string
}

export interface BookmarkedQuestionRecord<T extends BookmarkedQuestionLike = BookmarkedQuestionLike> {
  id: string
  question: T
  bookmarkedAt: string
  sourceLabel?: string
  note?: string
}

export interface BookmarkFilterOptions {
  domain?: string
  type?: 'all' | 'choice' | 'multiple' | 'blank' | 'analysis'
  search?: string
}

/** 按用户 ID 隔离本地收藏夹键名 */
export function getBookmarkStorageKey(userId?: string): string {
  return userId ? `coreforge_quiz_bookmarks_${userId}` : 'coreforge_quiz_bookmarks_guest'
}

/** 安全加载全部好题收藏记录（倒序排列，损坏 JSON 自动容错返回空数组） */
export function loadBookmarkedQuestions<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  storage?: Pick<Storage, 'getItem'> | null,
  userId?: string
): BookmarkedQuestionRecord<T>[] {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null
  if (!store) return []

  try {
    const raw = store.getItem(getBookmarkStorageKey(userId))
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const valid = parsed.filter(
      (item): item is BookmarkedQuestionRecord<T> =>
        Boolean(
          item &&
            typeof item.id === 'string' &&
            item.id &&
            item.question &&
            typeof item.question.question === 'string' &&
            typeof item.bookmarkedAt === 'string'
        )
    )

    return valid.sort((a, b) => b.bookmarkedAt.localeCompare(a.bookmarkedAt))
  } catch {
    return []
  }
}

/** 保存收藏记录列表到本地存储 */
export function saveBookmarkedQuestions<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  records: BookmarkedQuestionRecord<T>[],
  storage?: Pick<Storage, 'setItem'> | null,
  userId?: string
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null
  if (!store) return

  try {
    store.setItem(getBookmarkStorageKey(userId), JSON.stringify(records))
  } catch (err) {
    console.warn('[Bookmarks] 保存好题收藏失败:', err)
  }
}

/** 新增或更新置顶一条收藏记录（已存在时保留原有 note 备注并更新题面与时间） */
export function upsertBookmarkedQuestion<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  records: BookmarkedQuestionRecord<T>[],
  question: T,
  sourceLabel?: string
): BookmarkedQuestionRecord<T>[] {
  const existing = records.find((r) => r.id === question.id)
  const nowIso = new Date().toISOString()
  const nextRecord: BookmarkedQuestionRecord<T> = {
    id: question.id,
    question,
    bookmarkedAt: nowIso,
    sourceLabel: sourceLabel || existing?.sourceLabel || question.paperTitle || question.subject,
    ...(existing?.note ? { note: existing.note } : {}),
  }
  const rest = records.filter((r) => r.id !== question.id)
  return [nextRecord, ...rest]
}

/** 取消收藏指定题目 */
export function removeBookmarkedQuestion<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  records: BookmarkedQuestionRecord<T>[],
  questionId: string
): BookmarkedQuestionRecord<T>[] {
  return records.filter((r) => r.id !== questionId)
}

/** 更新单题收藏备注 */
export function updateBookmarkNote<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  records: BookmarkedQuestionRecord<T>[],
  questionId: string,
  note: string
): BookmarkedQuestionRecord<T>[] {
  const trimmed = note.trim()
  return records.map((r) => {
    if (r.id !== questionId) return r
    const next = { ...r }
    if (trimmed) {
      next.note = trimmed
    } else {
      delete next.note
    }
    return next
  })
}

/** 按学科领域、题型与关键词筛选收藏题目 */
export function filterBookmarkedQuestions<T extends BookmarkedQuestionLike = BookmarkedQuestionLike>(
  records: BookmarkedQuestionRecord<T>[],
  opts: BookmarkFilterOptions
): BookmarkedQuestionRecord<T>[] {
  const domainFilter = opts.domain || 'all'
  const typeFilter = opts.type || 'all'
  const kw = (opts.search || '').trim().toLowerCase()

  return records.filter((r) => {
    const q = r.question
    if (domainFilter !== 'all' && q.domain !== domainFilter) return false
    if (typeFilter !== 'all') {
      if (typeFilter === 'choice') {
        if (q.type !== 'choice' && q.type !== 'multiple') return false
      } else if (q.type !== typeFilter) {
        return false
      }
    }

    if (kw) {
      const hay = [
        q.question,
        q.subject,
        q.chapter || '',
        q.paperTitle || '',
        r.sourceLabel || '',
        r.note || '',
        ...(q.tags || []),
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(kw)) return false
    }
    return true
  })
}

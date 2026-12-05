import { useCallback, useEffect, useRef, useState } from 'react'
import { getAuthTokenHeaders } from '../services/auth'

/**
 * 考研真题原卷页图：向服务端索取华为云 OBS 私有桶的短时效签名 URL
 * GET /api/paper-pages/:subject/:year?pages=a-b
 *
 * - 按 subject/year 缓存签名结果，到期前 60s 视为失效并自动重新签发
 * - 一次批量签发当前页起的若干页（默认 5 页），翻页时通常无需再次请求
 */

export interface SignedPaperPage {
  page: number
  url: string
  thumbUrl: string
}

interface PaperPagesResponse {
  subject: string
  year: number
  expiresAt: string
  ttlSeconds: number
  manifestUrl: string
  pages: SignedPaperPage[]
}

interface CacheEntry {
  pages: Map<number, SignedPaperPage>
  expiresAtMs: number
  manifestUrl?: string
}

const EXPIRY_SAFETY_MS = 60_000
const cache = new Map<string, CacheEntry>()

function cacheKey(subject: string, year: number | string) {
  return `${subject}/${year}`
}

function getValid(subject: string, year: number | string): CacheEntry | undefined {
  const entry = cache.get(cacheKey(subject, year))
  if (!entry) return undefined
  if (Date.now() > entry.expiresAtMs - EXPIRY_SAFETY_MS) {
    cache.delete(cacheKey(subject, year))
    return undefined
  }
  return entry
}

export async function fetchSignedPaperPages(
  subject: string,
  year: number | string,
  from: number,
  to: number,
  signal?: AbortSignal
): Promise<PaperPagesResponse> {
  const pages = from === to ? String(from) : `${from}-${to}`
  const res = await fetch(
    `/api/paper-pages/${encodeURIComponent(subject)}/${encodeURIComponent(String(year))}?pages=${pages}`,
    { headers: getAuthTokenHeaders(), signal }
  )
  if (!res.ok) {
    if (res.status === 401) window.dispatchEvent(new CustomEvent('auth-unauthorized'))
    let message = `HTTP ${res.status}`
    let code: string | undefined
    try {
      const body = await res.json()
      if (body?.error) message = body.error
      if (typeof body?.code === 'string') code = body.code
    } catch { /* not JSON */ }
    const err = new Error(message) as Error & { status?: number; code?: string }
    err.status = res.status
    err.code = code
    throw err
  }
  const data = (await res.json()) as PaperPagesResponse
  const key = cacheKey(subject, year)
  const expiresAtMs = Date.parse(data.expiresAt) || Date.now() + data.ttlSeconds * 1000
  const prev = getValid(subject, year)
  // 合并批次时以最早过期时间为准，整组到期后一起重新签发，避免混用已失效 URL
  const entry: CacheEntry = prev
    ? { pages: prev.pages, expiresAtMs: Math.min(prev.expiresAtMs, expiresAtMs), manifestUrl: data.manifestUrl }
    : { pages: new Map(), expiresAtMs, manifestUrl: data.manifestUrl }
  for (const p of data.pages) entry.pages.set(p.page, p)
  cache.set(key, entry)
  return data
}

export interface UsePaperPagesOptions {
  /** 总页数（已知时传入，避免签发越界页） */
  pageCount?: number
  /** 每次批量签发的页数，默认 5 */
  batchSize?: number
}

export function usePaperPages(
  subject: string,
  year: number | string,
  page: number,
  options: UsePaperPagesOptions = {}
) {
  const { pageCount, batchSize = 5 } = options
  const [, forceRender] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const inFlight = useRef<AbortController | null>(null)

  const lastPage = pageCount && pageCount > 0 ? pageCount : undefined
  const nextPage = lastPage === undefined || page + 1 <= lastPage ? page + 1 : undefined

  const ensure = useCallback(async () => {
    const entry = getValid(subject, year)
    const needCurrent = !entry?.pages.has(page)
    const needNext = nextPage !== undefined && !entry?.pages.has(nextPage)
    if (!needCurrent && !needNext) return
    const from = needCurrent ? page : nextPage!
    const to = lastPage ? Math.min(lastPage, from + batchSize - 1) : from + batchSize - 1

    inFlight.current?.abort()
    const controller = new AbortController()
    inFlight.current = controller
    setLoading(true)
    setError(null)
    try {
      await fetchSignedPaperPages(subject, year, from, to, controller.signal)
      setUnavailable(false)
      forceRender((n) => n + 1)
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      // 仅当服务端明确返回 OBS_NOT_CONFIGURED 时视为「未开通」；网关 503（重启中）按普通错误处理可重试
      setUnavailable((err as { code?: string }).code === 'OBS_NOT_CONFIGURED')
      setError((err as Error).message || '原卷页图加载失败')
    } finally {
      if (inFlight.current === controller) {
        inFlight.current = null
        setLoading(false)
      }
    }
  }, [subject, year, page, nextPage, lastPage, batchSize])

  useEffect(() => {
    void ensure()
  }, [ensure])

  useEffect(() => () => inFlight.current?.abort(), [])

  const entry = getValid(subject, year)
  return {
    current: entry?.pages.get(page),
    next: nextPage !== undefined ? entry?.pages.get(nextPage) : undefined,
    manifestUrl: entry?.manifestUrl,
    loading,
    error,
    /** 服务端未配置 OBS（503 + OBS_NOT_CONFIGURED） */
    unavailable,
    /** 签名过期或图片 403 时调用，强制重新签发 */
    refresh: () => {
      cache.delete(cacheKey(subject, year))
      void ensure()
    },
  }
}

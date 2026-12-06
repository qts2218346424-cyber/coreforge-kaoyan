import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { authService } from '../services/auth'

const LOCAL_TRANS_CACHE_KEY = 'cf_english_passage_trans_v1'
const MAX_LOCAL_CACHE_ITEMS = 400

function hashSegment(text: string): string {
  const s = text.replace(/\s+/g, ' ').trim()
  let h1 = 0x811c9dc5
  let h2 = 0x01000193
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i)
    h1 ^= ch
    h1 = Math.imul(h1, 0x01000193)
    h2 ^= ch
    h2 = Math.imul(h2, 0x85ebca6b)
  }
  return `${(h1 >>> 0).toString(36)}_${(h2 >>> 0).toString(36)}_${s.length}`
}

function readLocalCache(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(LOCAL_TRANS_CACHE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeLocalCacheEntries(updates: Record<string, string>): void {
  if (typeof window === 'undefined') return
  try {
    const prev = readLocalCache()
    const merged = { ...prev, ...updates }
    const keys = Object.keys(merged)
    if (keys.length > MAX_LOCAL_CACHE_ITEMS) {
      for (const dropKey of keys.slice(0, keys.length - MAX_LOCAL_CACHE_ITEMS)) {
        delete merged[dropKey]
      }
    }
    window.localStorage.setItem(LOCAL_TRANS_CACHE_KEY, JSON.stringify(merged))
  } catch {
    // 忽略隐私模式或配额异常
  }
}

export interface UseEnglishPassageTranslationOptions {
  /** 待翻译英文段落/句子数组 */
  segments: string[]
  /** 静态预设中文译文（非空位跳过 API 请求） */
  presetTranslations?: string[]
  /** 仅当用户打开译文对照开关时才发起翻译请求 */
  enabled: boolean
}

export function useEnglishPassageTranslation({
  segments,
  presetTranslations,
  enabled,
}: UseEnglishPassageTranslationOptions) {
  const hashes = useMemo(
    () => segments.map((seg) => (seg.trim() ? hashSegment(seg) : '')),
    [segments]
  )

  const [dynamicMap, setDynamicMap] = useState<Record<string, string>>(() => readLocalCache())
  const [isTranslating, setIsTranslating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retryToken, setRetryToken] = useState(0)
  const lastRequestedSigRef = useRef<string>('')

  const translations = useMemo(() => {
    return segments.map((seg, idx) => {
      const preset = (presetTranslations?.[idx] || '').trim()
      if (preset) return preset
      const h = hashes[idx]
      if (!h || !seg.trim()) return ''
      return (dynamicMap[h] || '').trim()
    })
  }, [segments, presetTranslations, hashes, dynamicMap])

  const missingEntries = useMemo(() => {
    const list: Array<{ idx: number; text: string; hash: string }> = []
    for (let i = 0; i < segments.length; i++) {
      const text = segments[i].trim()
      if (!text) continue
      if (translations[i]) continue
      list.push({ idx: i, text, hash: hashes[i] })
    }
    return list
  }, [segments, translations, hashes])

  useEffect(() => {
    if (!enabled || missingEntries.length === 0) return

    const reqSig = `${retryToken}::${missingEntries.map((m) => m.hash).join(',')}`
    if (lastRequestedSigRef.current === reqSig) return
    lastRequestedSigRef.current = reqSig

    const controller = new AbortController()
    setIsTranslating(true)
    setError(null)

    fetch('/api/english/translate-passage', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: JSON.stringify({
        paragraphs: missingEntries.map((m) => m.text),
      }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 401) {
            window.dispatchEvent(new CustomEvent('auth-unauthorized'))
            throw new Error('请先登录后使用智能全文译文功能')
          }
          const body = await res.json().catch(() => ({} as any))
          throw new Error(body?.error || `译文生成失败 (${res.status})`)
        }
        return res.json() as Promise<{ translations?: string[] }>
      })
      .then((data) => {
        if (controller.signal.aborted) return
        const list = Array.isArray(data?.translations) ? data.translations : []
        const updates: Record<string, string> = {}
        missingEntries.forEach((m, i) => {
          const zh = String(list[i] || '').trim()
          if (zh) updates[m.hash] = zh
        })
        if (Object.keys(updates).length > 0) {
          writeLocalCacheEntries(updates)
          setDynamicMap((prev) => ({ ...prev, ...updates }))
        } else {
          setError('译文生成结果为空，请点击重试')
        }
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        lastRequestedSigRef.current = ''
        setError((err as Error)?.message || '译文加载失败，请稍后重试')
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsTranslating(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [enabled, missingEntries, retryToken])

  const retry = useCallback(() => {
    lastRequestedSigRef.current = ''
    setRetryToken((t) => t + 1)
  }, [])

  return {
    translations,
    isTranslating,
    error,
    retry,
    hasMissing: missingEntries.length > 0,
  }
}

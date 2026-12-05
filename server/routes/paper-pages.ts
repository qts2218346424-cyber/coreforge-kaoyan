/**
 * 考研真题原卷页图：从华为云 OBS 私有桶签发短时效 GET 临时 URL
 *
 * GET /api/paper-pages/:subject/:year?pages=1-3
 *   - 需要登录（requireAuth）
 *   - 按用户限流
 *   - 返回每页的 全图 / 缩略图 临时 URL（默认 10 分钟有效）以及 manifest.json 的临时 URL
 *
 * 对象键布局（由 scripts/pdf-to-webp.py 生成）：
 *   papers/{subject}/{year}/p{NNN}.webp
 *   papers/{subject}/{year}/thumb/p{NNN}.webp
 *   papers/{subject}/{year}/manifest.json
 *
 * 环境变量：OBS_AK / OBS_SK / OBS_ENDPOINT（必需），OBS_BUCKET（默认 kaoyan），
 *          OBS_REGION（可选，默认从 endpoint 推断），OBS_SIGNATURE_VERSION（v2 | v4，默认 v2），
 *          OBS_URL_TTL_SECONDS（可选，默认 600，范围 60~3600）
 */
import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import { createMemoryRateLimiter } from '../utils/security.js'
import { presignGet, readObsConfigFromEnv } from '../utils/obs-signer.js'

export const paperPagesRouter = Router()

/** 单次请求最多签发的页数 */
export const MAX_PAGES_PER_REQUEST = 30
const MAX_PAGE_NUMBER = 999

/** 科目目录名：仅允许 ASCII slug（如 cs408 / math1 / math2 / english1 / politics） */
export function isValidPaperSubject(subject: string): boolean {
  return /^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/.test(subject)
}

export function isValidPaperYear(year: string): boolean {
  return /^(19|20)\d{2}$/.test(year)
}

/**
 * 解析页码参数：支持 "3"、"1-3"、"1,4,6-8"；缺省返回 [1]
 * 非法、越界或超过单次上限时返回 null
 */
export function parsePageRange(raw: unknown): number[] | null {
  if (raw === undefined || raw === null || raw === '') return [1]
  if (typeof raw !== 'string') return null
  const pages = new Set<number>()
  for (const part of raw.split(',')) {
    const seg = part.trim()
    if (!seg) continue
    const m = seg.match(/^(\d{1,3})(?:-(\d{1,3}))?$/)
    if (!m) return null
    const start = Number(m[1])
    const end = m[2] ? Number(m[2]) : start
    if (start < 1 || end < start || end > MAX_PAGE_NUMBER) return null
    if (end - start + 1 > MAX_PAGES_PER_REQUEST) return null
    for (let p = start; p <= end; p++) {
      pages.add(p)
      if (pages.size > MAX_PAGES_PER_REQUEST) return null
    }
  }
  if (pages.size === 0) return null
  return [...pages].sort((a, b) => a - b)
}

function resolveTtlSeconds(): number {
  const raw = Number(process.env.OBS_URL_TTL_SECONDS)
  if (!Number.isFinite(raw) || raw <= 0) return 600
  return Math.min(3600, Math.max(60, Math.floor(raw)))
}

const pad3 = (n: number) => String(n).padStart(3, '0')

const paperPagesRateLimiter = createMemoryRateLimiter({
  windowMs: 60 * 1000,
  max: 60,
  keyPrefix: 'paper-pages',
  message: '原卷页图请求过于频繁，请稍后再试',
  keyGenerator: (req) => req.user?.id,
})

paperPagesRouter.get(
  '/paper-pages/:subject/:year',
  requireAuth,
  paperPagesRateLimiter,
  (req, res) => {
    const { config: obs, missing } = readObsConfigFromEnv()
    if (!obs) {
      res.status(503).json({
        error: `原卷图片存储（华为云 OBS）尚未配置：缺少环境变量 ${missing.join(', ')}`,
        code: 'OBS_NOT_CONFIGURED',
      })
      return
    }

    const subject = String(req.params.subject || '')
    const year = String(req.params.year || '')
    if (!isValidPaperSubject(subject) || !isValidPaperYear(year)) {
      res.status(400).json({ error: '科目或年份参数不合法', code: 'BAD_REQUEST' })
      return
    }

    const pages = parsePageRange(req.query.pages)
    if (!pages) {
      res.status(400).json({
        error: `页码参数不合法（示例：1-3 或 1,4,6-8；单次最多 ${MAX_PAGES_PER_REQUEST} 页）`,
        code: 'BAD_REQUEST',
      })
      return
    }

    const ttl = resolveTtlSeconds()
    const now = new Date()
    const prefix = `papers/${subject}/${year}`
    try {
      const items = pages.map((page) => ({
        page,
        url: presignGet(obs, `${prefix}/p${pad3(page)}.webp`, ttl, now),
        thumbUrl: presignGet(obs, `${prefix}/thumb/p${pad3(page)}.webp`, ttl, now),
      }))
      // 签名 URL 本身是短时效凭据，禁止任何中间层缓存该 JSON
      res.setHeader('Cache-Control', 'private, no-store')
      res.json({
        subject,
        year: Number(year),
        expiresAt: new Date(now.getTime() + ttl * 1000).toISOString(),
        ttlSeconds: ttl,
        manifestUrl: presignGet(obs, `${prefix}/manifest.json`, ttl, now),
        pages: items,
      })
    } catch (err) {
      console.error('[paper-pages] 签名失败:', err instanceof Error ? err.message : err)
      res.status(500).json({ error: '签名生成失败', code: 'SIGN_FAILED' })
    }
  }
)

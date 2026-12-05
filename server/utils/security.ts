import fs from 'fs'
import path from 'path'
import dns from 'dns'
import net from 'net'
import type { Request, Response, NextFunction } from 'express'

/**
 * 解析并校验目标路径必须严格位于根目录内（防御 ../、绝对路径、兄弟目录前缀碰撞、空字节与软链接逃逸）
 */
export function resolvePathInsideRoot(rootDir: string, targetPath: string): string {
  if (!rootDir || typeof targetPath !== 'string' || targetPath.includes('\0')) {
    throw new Error('Path traversal detected: invalid path')
  }
  const trimmed = targetPath.trim()
  if (!trimmed) {
    throw new Error('Path traversal detected: empty path')
  }

  const resolvedRoot = path.resolve(rootDir)
  const resolvedTarget = path.resolve(resolvedRoot, trimmed)
  const rel = path.relative(resolvedRoot, resolvedTarget)

  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error('Path traversal detected: file must be inside root')
  }

  // 若根目录与目标（或其最近已存在父目录）存在于磁盘，进一步校验 realpath 防止符号链接逃逸
  if (fs.existsSync(resolvedRoot)) {
    const realRoot = fs.realpathSync(resolvedRoot)
    let probe = resolvedTarget
    while (probe && !fs.existsSync(probe)) {
      const parent = path.dirname(probe)
      if (parent === probe) break
      probe = parent
    }
    if (probe && fs.existsSync(probe)) {
      const realProbe = fs.realpathSync(probe)
      const realRel = path.relative(realRoot, realProbe)
      if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
        throw new Error('Path traversal detected: symlink escape')
      }
    }
  }

  return resolvedTarget
}

/**
 * 清洗单段文件名，剥离路径分隔符与非法字符，防止目录穿越
 */
export function sanitizeFilename(rawName: string, fallback = 'file'): string {
  const base = path.basename(String(rawName || '').replace(/\0/g, '').trim())
  const cleaned = base
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/^\.+$/, '')
    .trim()
  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return fallback
  }
  return cleaned
}

/**
 * 对敏感密钥进行统一打码脱敏
 */
export function maskSecret(secret?: string | null): string {
  if (!secret || typeof secret !== 'string') return ''
  const s = secret.trim()
  if (!s) return ''
  if (s.length <= 12) return '***'
  return `${s.slice(0, 6)}...${s.slice(-4)}`
}

/**
 * 判断 IPv4 / IPv6 字符串是否属于内网、回环或链路本地保留地址
 */
export function isPrivateOrLoopbackIp(ip: string): boolean {
  const cleanIp = ip.replace(/^\[|\]$/g, '').split('%')[0].toLowerCase()
  if (!cleanIp) return true

  // 处理 IPv4-mapped IPv6 (如 ::ffff:127.0.0.1)
  if (cleanIp.startsWith('::ffff:')) {
    const v4Part = cleanIp.slice(7)
    if (net.isIPv4(v4Part)) return isPrivateOrLoopbackIp(v4Part)
  }

  if (net.isIPv4(cleanIp)) {
    const parts = cleanIp.split('.').map(Number)
    if (parts.length !== 4 || parts.some(n => Number.isNaN(n))) return true
    const [a, b] = parts
    if (a === 0 || a === 10 || a === 127) return true
    if (a === 169 && b === 254) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 100 && b >= 64 && b <= 127) return true // CGNAT
    return false
  }

  if (net.isIPv6(cleanIp)) {
    if (cleanIp === '::' || cleanIp === '::1') return true
    if (cleanIp.startsWith('fc') || cleanIp.startsWith('fd')) return true // ULA
    if (cleanIp.startsWith('fe80')) return true // Link-local
    return false
  }

  return false
}

/**
 * 判断主机名是否属于本地或保留内网域名/IP
 */
export function isPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase().trim()
  if (!host) return true

  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    return true
  }

  // 拦截纯十进制/十六进制/八进制数字形式 IP 绕过
  if (/^(0x[0-9a-f]+|\d+|0[0-7]+)$/i.test(host)) {
    return true
  }

  if (net.isIP(host)) {
    return isPrivateOrLoopbackIp(host)
  }

  return false
}

/**
 * 同步校验外部 URL 安全性（防 file:// / javascript: 与内网 SSRF）
 */
export function assertSafeExternalUrl(
  rawUrl: string,
  options?: { allowLocal?: boolean; allowedProtocols?: string[] }
): URL {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new Error('无效的 URL 格式')
  }

  const allowedProtocols = options?.allowedProtocols || ['http:', 'https:']
  if (!allowedProtocols.includes(parsed.protocol)) {
    throw new Error(`不允许的 URL 协议: ${parsed.protocol}`)
  }

  if (!options?.allowLocal && isPrivateOrLoopbackHost(parsed.hostname)) {
    throw new Error('安全拦截：禁止访问本地或内网保留地址')
  }

  return parsed
}

/**
 * 异步校验外部 URL（含 DNS 解析检查，防止 DNS 重绑定到内网 / 云元数据地址）
 */
export async function assertSafeExternalUrlWithDns(
  rawUrl: string,
  options?: { allowLocal?: boolean; allowedProtocols?: string[] }
): Promise<URL> {
  const parsed = assertSafeExternalUrl(rawUrl, options)
  if (options?.allowLocal) return parsed

  const hostname = parsed.hostname.replace(/^\[|\]$/g, '')
  if (!net.isIP(hostname)) {
    try {
      const records = await dns.promises.lookup(hostname, { all: true })
      for (const rec of records) {
        if (isPrivateOrLoopbackIp(rec.address)) {
          throw new Error('安全拦截：目标域名解析到内网或保留 IP 地址')
        }
      }
    } catch (err: any) {
      if (err?.message?.includes('安全拦截')) throw err
      // DNS 解析失败时交由后续 fetch 报错，但若是显式内网已拦截
    }
  }

  return parsed
}

/**
 * 原子化文件写入：先写临时文件再 rename 替换，避免崩溃截断
 */
export function writeFileAtomic(filePath: string, data: string | Buffer): void {
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  const tmpPath = `${filePath}.tmp.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}`
  try {
    if (typeof data === 'string') {
      fs.writeFileSync(tmpPath, data, 'utf-8')
    } else {
      fs.writeFileSync(tmpPath, data)
    }
    fs.renameSync(tmpPath, filePath)
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath)
    } catch {}
    // Windows 偶发文件锁占用时保底直写
    if (typeof data === 'string') {
      fs.writeFileSync(filePath, data, 'utf-8')
    } else {
      fs.writeFileSync(filePath, data)
    }
  }
}

/**
 * 零依赖内存速率限制中间件（带定期清理，防止 Map 无限增长）
 */
export function createMemoryRateLimiter(options: {
  windowMs: number
  max: number
  keyPrefix?: string
  message?: string
  /** 自定义限流维度（例如按登录用户 ID）；返回空值时回退为客户端 IP */
  keyGenerator?: (req: Request) => string | undefined | null
}) {
  const buckets = new Map<string, { count: number; resetAt: number }>()
  const cleanupTimer = setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of buckets.entries()) {
      if (entry.resetAt <= now) {
        buckets.delete(key)
      }
    }
  }, Math.max(30_000, Math.min(options.windowMs, 300_000)))
  cleanupTimer.unref?.()

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown'
    const customKey = options.keyGenerator?.(req)
    const key = `${options.keyPrefix || 'rl'}:${customKey ? `u:${customKey}` : ip}`
    const now = Date.now()
    const current = buckets.get(key)

    if (!current || current.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs })
      next()
      return
    }

    current.count += 1
    if (current.count > options.max) {
      const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000))
      res.setHeader('Retry-After', String(retryAfterSec))
      res.status(429).json({
        error: options.message || '请求过于频繁，请稍后再试',
        code: 'RATE_LIMITED',
        retryAfter: retryAfterSec,
      })
      return
    }

    next()
  }
}

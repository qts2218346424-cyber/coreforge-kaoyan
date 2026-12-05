/**
 * 华为云 OBS 私有桶临时访问 URL 签名器（零第三方依赖，仅使用 Node crypto）
 *
 * 支持两种签名方式：
 *  - v2（默认，OBS 原生「URL 中携带签名」临时授权方式，HMAC-SHA1）
 *      StringToSign = "GET\n\n\n{Expires}\n/{bucket}/{key}"
 *      查询参数：AccessKeyId / Expires / Signature
 *  - v4（AWS SigV4 Query 预签名，OBS 的 S3 兼容接口支持；service = s3）
 *
 * 只签名 GET 请求，不带任何额外请求头，便于 <img src> 直接加载。
 */
import crypto from 'node:crypto'

export type ObsSignatureVersion = 'v2' | 'v4'

export interface ObsSignerConfig {
  accessKeyId: string
  secretAccessKey: string
  bucket: string
  /** 例如 obs.cn-south-1.myhuaweicloud.com（可带或不带 https://） */
  endpoint: string
  /** 例如 cn-south-1；v4 必需，缺省时从 endpoint 推断 */
  region?: string
  signatureVersion?: ObsSignatureVersion
  /** 默认 true：使用 https；本地测试向量可关闭 */
  https?: boolean
}

/** RFC 3986 编码；对象键中的 `/` 保留 */
export function encodeRfc3986(value: string, keepSlash = false): string {
  const encoded = encodeURIComponent(value).replace(
    /[!'()*]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()
  )
  return keepSlash ? encoded.replace(/%2F/g, '/') : encoded
}

function normalizeEndpointHost(endpoint: string): string {
  return endpoint.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '')
}

export function inferRegionFromEndpoint(endpoint: string): string | undefined {
  const host = normalizeEndpointHost(endpoint)
  const m = host.match(/^obs\.([a-z0-9-]+)\.myhuaweicloud\.com$/i)
  return m ? m[1] : undefined
}

/** 虚拟主机风格：{bucket}.{endpoint} */
export function bucketHost(cfg: Pick<ObsSignerConfig, 'bucket' | 'endpoint'>): string {
  return `${cfg.bucket}.${normalizeEndpointHost(cfg.endpoint)}`
}

function stripLeadingSlash(key: string): string {
  return key.replace(/^\/+/, '')
}

/**
 * OBS V2 / S3 V2 查询串签名
 * @param expiresAt Unix 秒级时间戳（绝对过期时间）
 */
export function presignGetV2(cfg: ObsSignerConfig, objectKey: string, expiresAt: number): string {
  const key = stripLeadingSlash(objectKey)
  const canonicalResource = `/${cfg.bucket}/${encodeRfc3986(key, true)}`
  const stringToSign = `GET\n\n\n${expiresAt}\n${canonicalResource}`
  const signature = crypto
    .createHmac('sha1', cfg.secretAccessKey)
    .update(stringToSign, 'utf8')
    .digest('base64')
  const scheme = cfg.https === false ? 'http' : 'https'
  const query =
    `AccessKeyId=${encodeRfc3986(cfg.accessKeyId)}` +
    `&Expires=${expiresAt}` +
    `&Signature=${encodeRfc3986(signature)}`
  return `${scheme}://${bucketHost(cfg)}/${encodeRfc3986(key, true)}?${query}`
}

function sha256Hex(data: string): string {
  return crypto.createHash('sha256').update(data, 'utf8').digest('hex')
}

function hmac(key: crypto.BinaryLike, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest()
}

function toAmzDate(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  return { amzDate: iso, dateStamp: iso.slice(0, 8) }
}

/**
 * AWS SigV4 Query 预签名（UNSIGNED-PAYLOAD，仅签 host 头）
 * @param expiresInSec 有效期秒数（1 ~ 604800）
 * @param now 签名时间，测试时可注入
 * @param hostOverride 测试向量用：覆盖 host（如 examplebucket.s3.amazonaws.com）
 */
export function presignGetV4(
  cfg: ObsSignerConfig,
  objectKey: string,
  expiresInSec: number,
  now: Date = new Date(),
  hostOverride?: string
): string {
  const region = cfg.region || inferRegionFromEndpoint(cfg.endpoint)
  if (!region) throw new Error('OBS v4 签名需要 region（无法从 endpoint 推断）')
  const service = 's3'
  const host = hostOverride || bucketHost(cfg)
  const key = stripLeadingSlash(objectKey)
  const canonicalUri = '/' + encodeRfc3986(key, true)
  const { amzDate, dateStamp } = toAmzDate(now)
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`

  const params: Array<[string, string]> = [
    ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'],
    ['X-Amz-Credential', `${cfg.accessKeyId}/${credentialScope}`],
    ['X-Amz-Date', amzDate],
    ['X-Amz-Expires', String(Math.floor(expiresInSec))],
    ['X-Amz-SignedHeaders', 'host'],
  ]
  const canonicalQuery = params
    .map(([k, v]) => [encodeRfc3986(k), encodeRfc3986(v)] as const)
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join('&')

  const canonicalRequest = [
    'GET',
    canonicalUri,
    canonicalQuery,
    `host:${host}\n`,
    'host',
    'UNSIGNED-PAYLOAD',
  ].join('\n')

  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n')

  const kDate = hmac('AWS4' + cfg.secretAccessKey, dateStamp)
  const kRegion = hmac(kDate, region)
  const kService = hmac(kRegion, service)
  const kSigning = hmac(kService, 'aws4_request')
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign, 'utf8').digest('hex')

  const scheme = cfg.https === false ? 'http' : 'https'
  return `${scheme}://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`
}

/** 统一入口：按配置的签名版本生成 GET 临时 URL */
export function presignGet(cfg: ObsSignerConfig, objectKey: string, expiresInSec: number, now: Date = new Date()): string {
  if ((cfg.signatureVersion || 'v2') === 'v4') {
    return presignGetV4(cfg, objectKey, expiresInSec, now)
  }
  const expiresAt = Math.floor(now.getTime() / 1000) + Math.floor(expiresInSec)
  return presignGetV2(cfg, objectKey, expiresAt)
}

/** 从环境变量读取 OBS 配置；缺失必需项时返回 null 与缺失列表 */
export function readObsConfigFromEnv(env: NodeJS.ProcessEnv = process.env): {
  config: ObsSignerConfig | null
  missing: string[]
} {
  const accessKeyId = (env.OBS_AK || '').trim()
  const secretAccessKey = (env.OBS_SK || '').trim()
  const endpoint = (env.OBS_ENDPOINT || '').trim()
  const bucket = (env.OBS_BUCKET || 'kaoyan').trim()
  const missing: string[] = []
  if (!accessKeyId) missing.push('OBS_AK')
  if (!secretAccessKey) missing.push('OBS_SK')
  if (!endpoint) missing.push('OBS_ENDPOINT')
  if (missing.length) return { config: null, missing }
  const sv = (env.OBS_SIGNATURE_VERSION || 'v2').trim().toLowerCase()
  return {
    config: {
      accessKeyId,
      secretAccessKey,
      bucket,
      endpoint,
      region: (env.OBS_REGION || '').trim() || inferRegionFromEndpoint(endpoint),
      signatureVersion: sv === 'v4' ? 'v4' : 'v2',
    },
    missing,
  }
}

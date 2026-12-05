import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import {
  presignGetV2,
  presignGetV4,
  presignGet,
  readObsConfigFromEnv,
  inferRegionFromEndpoint,
  encodeRfc3986,
} from '../utils/obs-signer.js'
import { parsePageRange, isValidPaperSubject } from '../routes/paper-pages.js'

// AWS 官方文档示例凭据（公开测试向量，非真实密钥）
const EXAMPLE_AK = 'AKIAIOSFODNN7EXAMPLE'
const EXAMPLE_SK = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'

describe('OBS signer · SigV4 query presign', () => {
  it('matches the AWS S3 SigV4 presigned URL test vector', () => {
    // 来源：AWS S3 文档 “Authenticating Requests: Using Query Parameters (AWS Signature Version 4)”
    const url = presignGetV4(
      {
        accessKeyId: EXAMPLE_AK,
        secretAccessKey: EXAMPLE_SK,
        bucket: 'examplebucket',
        endpoint: 's3.amazonaws.com',
        region: 'us-east-1',
        signatureVersion: 'v4',
      },
      'test.txt',
      86400,
      new Date('2013-05-24T00:00:00Z'),
      'examplebucket.s3.amazonaws.com'
    )
    const u = new URL(url)
    assert.equal(u.host, 'examplebucket.s3.amazonaws.com')
    assert.equal(u.pathname, '/test.txt')
    assert.equal(u.searchParams.get('X-Amz-Credential'), `${EXAMPLE_AK}/20130524/us-east-1/s3/aws4_request`)
    assert.equal(u.searchParams.get('X-Amz-Date'), '20130524T000000Z')
    assert.equal(u.searchParams.get('X-Amz-Expires'), '86400')
    assert.equal(
      u.searchParams.get('X-Amz-Signature'),
      'aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404'
    )
  })
})

describe('OBS signer · V2 query signing', () => {
  it('matches the classic S3/OBS V2 query-string auth test vector', () => {
    // 来源：AWS S3 REST 认证文档（V2）示例 GET /johnsmith/photos/puppy.jpg, Expires=1175139620
    const url = presignGetV2(
      {
        accessKeyId: EXAMPLE_AK,
        secretAccessKey: EXAMPLE_SK,
        bucket: 'johnsmith',
        endpoint: 's3.amazonaws.com',
      },
      'photos/puppy.jpg',
      1175139620
    )
    assert.equal(
      url,
      'https://johnsmith.s3.amazonaws.com/photos/puppy.jpg?AccessKeyId=AKIAIOSFODNN7EXAMPLE&Expires=1175139620&Signature=NpgCjnDzrM%2BWFzoENXmpNDUsSn8%3D'
    )
  })

  it('presignGet defaults to v2 with an absolute expiry', () => {
    const now = new Date('2026-01-01T00:00:00Z')
    const url = presignGet(
      { accessKeyId: 'ak', secretAccessKey: 'sk', bucket: 'kaoyan', endpoint: 'obs.cn-south-1.myhuaweicloud.com' },
      'papers/cs408/2020/p001.webp',
      600,
      now
    )
    const u = new URL(url)
    assert.equal(u.host, 'kaoyan.obs.cn-south-1.myhuaweicloud.com')
    assert.equal(u.pathname, '/papers/cs408/2020/p001.webp')
    assert.equal(u.searchParams.get('Expires'), String(Math.floor(now.getTime() / 1000) + 600))
  })
})

describe('OBS signer · helpers', () => {
  it('infers region from Huawei endpoint', () => {
    assert.equal(inferRegionFromEndpoint('https://obs.cn-south-1.myhuaweicloud.com/'), 'cn-south-1')
    assert.equal(inferRegionFromEndpoint('example.com'), undefined)
  })

  it('RFC3986-encodes reserved characters', () => {
    assert.equal(encodeRfc3986("a b!'()*/c", true), 'a%20b%21%27%28%29%2A/c')
  })

  it('reports missing env vars and defaults bucket to kaoyan', () => {
    assert.deepEqual(readObsConfigFromEnv({}).missing, ['OBS_AK', 'OBS_SK', 'OBS_ENDPOINT'])
    const ok = readObsConfigFromEnv({ OBS_AK: 'a', OBS_SK: 'b', OBS_ENDPOINT: 'obs.cn-south-1.myhuaweicloud.com' })
    assert.equal(ok.config?.bucket, 'kaoyan')
    assert.equal(ok.config?.region, 'cn-south-1')
    assert.equal(ok.config?.signatureVersion, 'v2')
  })

  it('parses page ranges with limits', () => {
    assert.deepEqual(parsePageRange('1-3'), [1, 2, 3])
    assert.deepEqual(parsePageRange('2,5,7-8'), [2, 5, 7, 8])
    assert.deepEqual(parsePageRange(undefined), [1])
    assert.equal(parsePageRange('0'), null)
    assert.equal(parsePageRange('1-100'), null)
    assert.equal(parsePageRange('abc'), null)
    assert.equal(parsePageRange('5-3'), null)
  })

  it('validates subjects as ascii slugs', () => {
    assert.equal(isValidPaperSubject('cs408'), true)
    assert.equal(isValidPaperSubject('../etc'), false)
    assert.equal(isValidPaperSubject('数一'), false)
  })
})

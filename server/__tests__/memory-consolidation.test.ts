import { describe, it, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
  WIKI_MEMORY_JSON_REL_PATH,
  WIKI_MEMORY_MD_REL_PATH,
  consolidateTemporalMemories,
  getActiveMemoryDigest,
  hybridSearchNotes,
  recordTemporalFact,
  type TemporalMemoryFact,
} from '../services/memory-consolidation.js'
import {
  WIKI_LOG_REL_PATH,
  ensureWikiIndex,
  getWikiIndexDigest,
} from '../services/llm-wiki-engine.js'
import { createFile, scanVault } from '../vault-parser.js'
import { executeTool } from '../agent.js'
import { VaultScheduler } from '../scheduler.js'

const tempDirs: string[] = []
function makeTempVault(prefix = 'cf-mem-'): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  tempDirs.push(dir)
  return dir
}

after(() => {
  for (const dir of tempDirs) {
    try {
      fs.rmSync(dir, { recursive: true, force: true })
    } catch {}
  }
})

describe('双时序 AI 记忆与混合检索引擎', () => {
  it('recordTemporalFact: 同考点从 weak_point 跃迁为 mastered 时关闭旧事实并建立继任链', () => {
    const vault = makeTempVault()
    const first = recordTemporalFact(vault, {
      category: 'weak_point',
      subject: '高等数学',
      statement: '泰勒展开求未定式极限容易阶数截断不一致',
      confidence: 0.9,
    })
    assert.equal(first.supersededIds.length, 0)

    const second = recordTemporalFact(vault, {
      category: 'mastered',
      subject: '高等数学',
      statement: '泰勒展开求未定式极限已完全掌握阶数对齐',
      confidence: 0.95,
    })
    assert.deepEqual(second.supersededIds, [first.fact.id])

    const facts: TemporalMemoryFact[] = JSON.parse(
      fs.readFileSync(path.join(vault, WIKI_MEMORY_JSON_REL_PATH), 'utf-8'),
    )
    const oldFact = facts.find(f => f.id === first.fact.id)!
    assert.ok(oldFact.validUntil)
    assert.equal(oldFact.supersededBy, second.fact.id)

    const mdRaw = fs.readFileSync(path.join(vault, WIKI_MEMORY_MD_REL_PATH), 'utf-8')
    assert.match(mdRaw, /已攻克\/掌握考点/)
    assert.match(mdRaw, /历史演进与已攻克记录/)
  })

  it('consolidateTemporalMemories: 合并高度重复记忆并衰减归档过期低分条目', () => {
    const vault = makeTempVault()
    const oldDate = new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString()
    const facts: TemporalMemoryFact[] = [
      {
        id: 'mem-dup-1',
        category: 'weak_point',
        subject: '操作系统',
        statement: 'PV操作信号量初值设置容易出错',
        confidence: 0.9,
        validFrom: '2026-10-01',
        sourceOp: 'test',
        accessCount: 2,
        lastAccessedAt: new Date().toISOString(),
      },
      {
        id: 'mem-dup-2',
        category: 'weak_point',
        subject: '操作系统',
        statement: 'PV操作信号量初值设置容易混淆出错',
        confidence: 0.7,
        validFrom: '2026-10-02',
        sourceOp: 'test',
        accessCount: 1,
        lastAccessedAt: new Date().toISOString(),
      },
      {
        id: 'mem-stale-1',
        category: 'weak_point',
        subject: '数据结构',
        statement: 'KMP next数组手算细节',
        confidence: 0.4,
        validFrom: '2026-06-01',
        sourceOp: 'test',
        accessCount: 0,
        lastAccessedAt: oldDate,
      },
    ]
    fs.mkdirSync(path.join(vault, 'wiki'), { recursive: true })
    fs.writeFileSync(path.join(vault, WIKI_MEMORY_JSON_REL_PATH), JSON.stringify(facts, null, 2), 'utf-8')

    const res = consolidateTemporalMemories(vault)
    assert.equal(res.mergedCount, 1)
    assert.equal(res.archivedCount, 1)
    assert.equal(res.activeCount, 1)

    const digest = getActiveMemoryDigest(vault, 5)
    assert.match(digest, /PV操作信号量初值设置容易出错/)
    assert.doesNotMatch(digest, /KMP next数组手算细节/)
  })

  it('hybridSearchNotes: 支持中文双字切分、BM25-lite 词频与图谱热度排序', () => {
    const vault = makeTempVault()
    createFile(vault, 'wiki/02-408计算机/计组/Cache映射.md', '# Cache映射\n\n组相联映射与直接映射的命中率分析，关联 [[页表映射]]。', {
      title: 'Cache映射',
      tags: ['计组', 'Cache'],
      summary: '高速缓存地址划分与替换策略',
    })
    createFile(vault, 'wiki/02-408计算机/操作系统/页表映射.md', '# 页表映射\n\n参考 [[Cache映射]] 的局部性原理，多级页表节省内存。', {
      title: '页表映射',
      tags: ['操作系统'],
    })
    const notes = scanVault(vault)
    const hits = hybridSearchNotes(notes, '高速缓存替换策略', 5)
    assert.ok(hits.length >= 1)
    assert.equal(hits[0].note.title, 'Cache映射')
  })

  it('executeTool(update_user_memory): 写入时序记忆并同步 wiki/memory.md 与 wiki/log.md', () => {
    const vault = makeTempVault()
    const res = executeTool('update_user_memory', {
      category: 'preference',
      subject: '复习偏好',
      statement: '先看几何直观图景再看严格证明',
      confidence: 0.95,
    }, vault)
    assert.equal(res.success, true)
    assert.equal(fs.existsSync(path.join(vault, WIKI_MEMORY_MD_REL_PATH)), true)
    const logRaw = fs.readFileSync(path.join(vault, WIKI_LOG_REL_PATH), 'utf-8')
    assert.match(logRaw, /记忆更新 \(复习偏好\)/)
  })

  it('多租户物理隔离验证: Admin / UserA / UserB 知识库与记忆零交叉泄漏', async () => {
    const adminVault = makeTempVault('cf-admin-')
    const userAVault = makeTempVault('cf-userA-')
    const userBVault = makeTempVault('cf-userB-')

    createFile(adminVault, 'wiki/管理员核心资料.md', '# 管理员核心资料\n\n管理员机密考纲汇总。', {
      title: '管理员核心资料',
    })
    createFile(userAVault, 'wiki/用户A专属笔记.md', '# 用户A专属笔记\n\n用户A关于操作系统PV的私有笔记。', {
      title: '用户A专属笔记',
    })
    createFile(userBVault, 'wiki/用户B专属笔记.md', '# 用户B专属笔记\n\n用户B关于线性代数矩阵的私有笔记。', {
      title: '用户B专属笔记',
    })

    recordTemporalFact(adminVault, { category: 'exam_fact', subject: '管理', statement: '管理员主库全局设置', confidence: 0.9 })
    recordTemporalFact(userAVault, { category: 'weak_point', subject: '操作系统', statement: '用户A薄弱点：PV信号量初值', confidence: 0.9 })
    recordTemporalFact(userBVault, { category: 'weak_point', subject: '线代', statement: '用户B薄弱点：特征值相似对角化', confidence: 0.9 })

    ensureWikiIndex(adminVault, { force: true })
    ensureWikiIndex(userAVault, { force: true })
    ensureWikiIndex(userBVault, { force: true })

    // 验证 User A 只能看到自己的索引、记忆与检索结果
    const digestA = getWikiIndexDigest(userAVault, 2000)
    assert.match(digestA, /用户A专属笔记/)
    assert.doesNotMatch(digestA, /管理员核心资料|用户B专属笔记/)

    const memA = getActiveMemoryDigest(userAVault, 8)
    assert.match(memA, /用户A薄弱点/)
    assert.doesNotMatch(memA, /管理员主库|用户B薄弱点/)

    const idxToolA = executeTool('read_wiki_index', {}, userAVault)
    assert.match(idxToolA.output, /用户A专属笔记/)
    assert.doesNotMatch(idxToolA.output, /管理员核心资料|用户B专属笔记/)

    const hitsA = hybridSearchNotes(scanVault(userAVault), '矩阵 考纲 PV', 10)
    assert.equal(hitsA.some(h => h.note.title.includes('用户B') || h.note.title.includes('管理员')), false)

    // 验证定时巡检独立巩固各沙箱且零交叉
    const scheduler = new VaultScheduler(
      () => scanVault(adminVault),
      () => adminVault,
      () => {},
      { getExtraVaultPaths: () => [userAVault, userBVault], persistConfig: false },
    )
    await scheduler.executeRun()

    const logA = fs.readFileSync(path.join(userAVault, WIKI_LOG_REL_PATH), 'utf-8')
    const logB = fs.readFileSync(path.join(userBVault, WIKI_LOG_REL_PATH), 'utf-8')
    assert.match(logA, /个人沙箱定时巡检与记忆巩固/)
    assert.match(logB, /个人沙箱定时巡检与记忆巩固/)
    assert.doesNotMatch(logA, /用户B/)
    assert.doesNotMatch(logB, /用户A/)
  })
})

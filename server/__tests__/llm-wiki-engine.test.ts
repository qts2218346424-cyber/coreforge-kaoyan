import { describe, it, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
  WIKI_INDEX_REL_PATH,
  WIKI_LOG_REL_PATH,
  appendWikiLog,
  archiveRawSource,
  crossUpdateRelatedNotes,
  ensureWikiIndex,
  getNoteNetworkContext,
  getWikiIndexDigest,
  isWikiSystemFile,
} from '../services/llm-wiki-engine.js'
import { createFile, scanVault } from '../vault-parser.js'
import { executeTool } from '../agent.js'
import { checkHealth } from '../health-checker.js'
import { VaultScheduler } from '../scheduler.js'

const tempDirs: string[] = []
function makeTempVault(prefix = 'cf-wiki-'): string {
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

describe('LLM-Wiki 内置引擎', () => {
  it('ensureWikiIndex: 自动生成全局索引、分组摘要并排除系统文件', () => {
    const vault = makeTempVault()
    createFile(vault, 'wiki/02-408计算机/操作系统/PV操作.md', '# PV操作\n\n信号量机制用于实现进程同步与互斥。', {
      title: 'PV操作',
      tags: ['408', '操作系统'],
      summary: '信号量 P/V 原语与经典同步模型',
    })
    createFile(vault, 'wiki/01-考研数学/高等数学/泰勒公式.md', '# 泰勒公式\n\n常见函数麦克劳林展开式。', {
      title: '泰勒公式',
      tags: ['高数'],
    })
    createFile(vault, 'raw-sources/ignore.md', '# 原始文件\n不应被索引。')

    const res = ensureWikiIndex(vault, { force: true })
    assert.equal(res.indexPath, WIKI_INDEX_REL_PATH)
    assert.equal(res.totalIndexed, 2)

    const indexRaw = fs.readFileSync(path.join(vault, WIKI_INDEX_REL_PATH), 'utf-8')
    assert.match(indexRaw, /\[\[PV操作\]\]/)
    assert.match(indexRaw, /信号量 P\/V 原语与经典同步模型/)
    assert.match(indexRaw, /\[\[泰勒公式\]\]/)
    assert.doesNotMatch(indexRaw, /raw-sources\/ignore\.md/)

    const digest = getWikiIndexDigest(vault, 2000)
    assert.match(digest, /PV操作/)
    assert.equal(isWikiSystemFile(WIKI_INDEX_REL_PATH), true)
    assert.equal(isWikiSystemFile('wiki/02-408计算机/操作系统/PV操作.md'), false)
  })

  it('appendWikiLog: 自动初始化演进日志并按 200 条上限裁剪', () => {
    const vault = makeTempVault()
    for (let i = 1; i <= 205; i++) {
      appendWikiLog(vault, {
        op: 'ingest',
        title: `测试笔记_${i}`,
        detail: `第 ${i} 条日志`,
        relatedPaths: [`wiki/note_${i}.md`],
      })
    }

    const logRaw = fs.readFileSync(path.join(vault, WIKI_LOG_REL_PATH), 'utf-8')
    const count = (logRaw.match(/^## \[/gm) || []).length
    assert.equal(count, 200)
    assert.doesNotMatch(logRaw, /测试笔记_1\b/)
    assert.match(logRaw, /测试笔记_205/)
  })

  it('archiveRawSource: 不可变留档且重名自动追加编号', () => {
    const vault = makeTempVault()
    const tmpSrc = path.join(vault, 'upload_tmp.txt')
    fs.writeFileSync(tmpSrc, '原始资料内容', 'utf-8')

    const p1 = archiveRawSource(vault, tmpSrc, '操作系统讲义.txt')
    const p2 = archiveRawSource(vault, tmpSrc, '操作系统讲义.txt')
    assert.ok(p1 && p1.startsWith('raw-sources/已摄取资料/'))
    assert.ok(p2 && p2.includes('操作系统讲义_1.txt'))
    assert.equal(fs.existsSync(path.join(vault, p1!)), true)
    assert.equal(fs.existsSync(path.join(vault, p2!)), true)
  })

  it('crossUpdateRelatedNotes: 匹配旧笔记并幂等追加双向关联', () => {
    const vault = makeTempVault()
    createFile(vault, 'wiki/02-408计算机/操作系统/进程同步.md', '# 进程同步\n\n探讨临界区与信号量基础。', {
      title: '进程同步',
      subject: '操作系统',
      tags: ['408', '操作系统'],
    })

    const updated1 = crossUpdateRelatedNotes(vault, {
      title: 'PV操作经典例题',
      path: 'wiki/02-408计算机/操作系统/PV操作经典例题.md',
      summary: '生产者-消费者与读者-写者问题精讲',
      entities: ['进程同步', '信号量'],
      tags: ['408', '操作系统'],
      subject: '操作系统',
    })
    assert.deepEqual(updated1, ['wiki/02-408计算机/操作系统/进程同步.md'])

    // 第二次执行应幂等，不重复追加
    const updated2 = crossUpdateRelatedNotes(vault, {
      title: 'PV操作经典例题',
      path: 'wiki/02-408计算机/操作系统/PV操作经典例题.md',
      summary: '生产者-消费者与读者-写者问题精讲',
      entities: ['进程同步', '信号量'],
      tags: ['408', '操作系统'],
      subject: '操作系统',
    })
    assert.deepEqual(updated2, [])

    const targetRaw = fs.readFileSync(path.join(vault, 'wiki/02-408计算机/操作系统/进程同步.md'), 'utf-8')
    assert.match(targetRaw, /\[\[PV操作经典例题\]\]/)
  })

  it('getNoteNetworkContext: 正确计算反向链接与相关笔记', () => {
    const vault = makeTempVault()
    const target = createFile(vault, 'wiki/A.md', '# A\n\n核心概念。', {
      title: '核心概念A',
      tags: ['408', 'Cache'],
    })
    createFile(vault, 'wiki/B.md', '# B\n\n引用了 [[核心概念A]]。', {
      title: '扩展B',
      tags: ['408', 'Cache'],
    })
    const notes = scanVault(vault)
    const net = getNoteNetworkContext(vault, target, notes)
    assert.equal(net.backlinks.length, 1)
    assert.equal(net.backlinks[0].title, '扩展B')
    assert.equal(net.relatedNotes.length, 1)
    assert.equal(net.relatedNotes[0].title, '扩展B')
  })

  it('executeTool: read_wiki_index 与 save_wiki_insight 联动更新索引和日志', () => {
    const vault = makeTempVault()
    const saveRes = executeTool('save_wiki_insight', {
      title: 'Cache映射方式对比',
      subject: '计算机组成原理',
      summary: '直接映射、全相联与组相联的命中率与硬件开销对比',
      content: '组相联映射折中了硬件成本与冲突失效率。',
      relatedLinks: ['Cache地址划分'],
    }, vault)
    assert.equal(saveRes.success, true)

    const idxRes = executeTool('read_wiki_index', {}, vault)
    assert.equal(idxRes.success, true)
    assert.match(idxRes.output, /Cache映射方式对比/)

    const logRaw = fs.readFileSync(path.join(vault, WIKI_LOG_REL_PATH), 'utf-8')
    assert.match(logRaw, /query \| Cache映射方式对比/)
  })

  it('checkHealth 与 VaultScheduler: 系统文件不误报孤立且定时巡检真实补全缺失元数据', async () => {
    const vault = makeTempVault()
    // 创建缺少 frontmatter 的普通笔记
    fs.mkdirSync(path.join(vault, 'wiki'), { recursive: true })
    fs.writeFileSync(path.join(vault, 'wiki', '待补全笔记.md'), '# 待补全笔记\n\n这是一篇正文超过十个字的内容笔记。', 'utf-8')
    ensureWikiIndex(vault, { force: true })
    appendWikiLog(vault, { op: 'ingest', title: 'init', detail: 'init' })

    const notesBefore = scanVault(vault)
    const health = checkHealth(notesBefore, vault)
    const orphanIssues = health.categories.find(c => c.name === 'orphan_notes')?.issues || []
    assert.equal(orphanIssues.some(i => i.note === WIKI_INDEX_REL_PATH || i.note === WIKI_LOG_REL_PATH), false)

    const scheduler = new VaultScheduler(
      () => scanVault(vault),
      () => vault,
      () => {},
      { persistConfig: false },
    )
    const runRes = await scheduler.executeRun()
    assert.ok(runRes.fixed >= 1)

    const repairedRaw = fs.readFileSync(path.join(vault, 'wiki', '待补全笔记.md'), 'utf-8')
    assert.match(repairedRaw, /^---\r?\n/)
    assert.match(repairedRaw, /title:/)
  })
})

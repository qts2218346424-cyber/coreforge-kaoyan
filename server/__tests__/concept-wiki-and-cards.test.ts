import { describe, it, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
  appendMistakeToConceptPage,
  distillInsightToConceptPage,
  scaffoldSyllabusVault,
} from '../services/syllabus-wiki-scaffold.js'
import {
  getInlineCardsForNote,
  parseInlineCardsFromMarkdown,
  syncInlineCardsFromNote,
} from '../services/inline-card-sync.js'
import { loadFlashcardsForVault, saveFlashcardsForVault } from '../services/flashcard-store.js'
import { WIKI_INDEX_REL_PATH, WIKI_LOG_REL_PATH } from '../services/llm-wiki-engine.js'
import { WIKI_MEMORY_MD_REL_PATH } from '../services/memory-consolidation.js'
import { ensureUserSandboxSync, getUserAgentMemoryPath, getUserSpaceDir, getUserVaultDir } from '../services/user-sandbox.js'
import { createFile, getFile } from '../vault-parser.js'

const tempDirs: string[] = []
function makeTempVault(prefix = 'cf-concept-'): string {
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

describe('一考点一页 × 行内写卡 SM-2 × 三入口沉淀', () => {
  it('scaffoldSyllabusVault: 按科目生成五段式骨架、数二排除概率论且不覆盖已有笔记', () => {
    const vault = makeTempVault()
    const res1 = scaffoldSyllabusVault(vault, ['408', 'math2', 'english1', 'politics'], [
      { subject: '信号与系统', chapters: ['傅里叶变换'] },
    ])
    assert.ok(res1.createdCount >= 20)
    assert.equal(fs.existsSync(path.join(vault, WIKI_INDEX_REL_PATH)), true)

    // 数二不应生成概率论目录
    assert.equal(fs.existsSync(path.join(vault, 'wiki', '01-考研数学', '概率论与数理统计')), false)
    // 英语、政治、自命题均应生成
    assert.equal(fs.existsSync(path.join(vault, 'wiki', '03-考研英语')), true)
    assert.equal(fs.existsSync(path.join(vault, 'wiki', '04-考研政治')), true)
    assert.equal(fs.existsSync(path.join(vault, 'wiki', '06-自命题专业课', '信号与系统')), true)

    // 再次执行不应覆盖已有笔记
    const res2 = scaffoldSyllabusVault(vault, ['408'])
    assert.equal(res2.createdCount, 0)
    assert.ok(res2.skippedCount > 0)
  })

  it('parseInlineCardsFromMarkdown: 精准解析问答卡与挖空卡并跳过代码块', () => {
    const md = `# PV操作

## 一句话定义
信号量的物理含义 :: 表示当前可用临界资源的数目

## 我的卡片
- PV 操作中 {{互斥信号量}} 的初值通常设为 {{1}}。
\`\`\`
代码块里的 :: 不应该被解析
\`\`\`
`
    const cards = parseInlineCardsFromMarkdown(md, 'wiki/02-408计算机/操作系统/进程管理/同步互斥与信号量.md')
    assert.equal(cards.length, 3)
    assert.equal(cards[0].syntax, 'qa')
    assert.equal(cards[0].sourceLine, 4)
    assert.equal(cards[1].syntax, 'cloze')
    assert.match(cards[1].front, /\[____\].*1/)
    assert.equal(cards[2].syntax, 'cloze')
    assert.match(cards[2].front, /互斥信号量.*\[____\]/)
  })

  it('syncInlineCardsFromNote: 新增、更新保留 SM-2 进度、删除清理及 unlearned 自动转 learning', () => {
    const vault = makeTempVault()
    const note = createFile(
      vault,
      'wiki/02-408计算机/操作系统/进程管理/同步互斥与信号量.md',
      `# 同步互斥与信号量\n\n## 我的卡片\n- P操作含义 :: 申请一个资源，S=S-1\n- V操作含义 :: 释放一个资源，S=S+1\n`,
      { title: '同步互斥与信号量', status: 'unlearned', domain: 'cs_408', subject: '操作系统' },
    )

    const sync1 = syncInlineCardsFromNote(vault, note)
    assert.equal(sync1.syncedCount, 2)
    assert.equal(sync1.addedCount, 2)

    // 考点页状态应自动从 unlearned 升级为 learning
    const reloaded = getFile(vault, note.path)!
    assert.equal(reloaded.frontmatter.status, 'learning')

    // 模拟用户复习了第 1 张卡，提升 SM-2 进度
    const allCards = loadFlashcardsForVault(vault)
    const pCard = allCards.find(c => c.front.includes('P操作含义'))!
    pCard.repetition = 4
    pCard.intervalDays = 15
    pCard.masteryLevel = 3
    saveFlashcardsForVault(vault, allCards)

    // 修改 P 操作答案并删除 V 操作卡片
    const updatedNote = createFile(
      vault,
      'wiki/02-408计算机/操作系统/进程管理/同步互斥与信号量_v2.md',
      `# 同步互斥与信号量\n\n## 我的卡片\n- P操作含义 :: 申请资源并可能阻塞\n`,
      { title: '同步互斥与信号量', status: 'learning', domain: 'cs_408', subject: '操作系统' },
    )
    assert.ok(updatedNote)

    // 用原路径模拟更新后再同步
    reloaded.content = `# 同步互斥与信号量\n\n## 我的卡片\n- P操作含义 :: 申请资源并可能阻塞\n`
    const sync2 = syncInlineCardsFromNote(vault, reloaded)
    assert.equal(sync2.syncedCount, 1)
    assert.equal(sync2.removedCount, 1)

    const noteCardsAfter = getInlineCardsForNote(vault, reloaded.path)
    assert.equal(noteCardsAfter.length, 1)
    assert.equal(noteCardsAfter[0].repetition, 4)
    assert.equal(noteCardsAfter[0].intervalDays, 15)
    assert.match(noteCardsAfter[0].back, /申请资源并可能阻塞/)
  })

  it('appendMistakeToConceptPage & distillInsightToConceptPage: 自动挂载错题与 AI 精华并同步 LLM-Wiki', () => {
    const vault = makeTempVault()
    scaffoldSyllabusVault(vault, ['408'])

    const mRes = appendMistakeToConceptPage(vault, {
      domain: 'cs_408',
      subject: '操作系统',
      title: '王道进程管理第12题',
      reason: '概念不清',
      detail: '互斥信号量与同步信号量顺序写反导致死锁',
    })
    assert.ok(mRes)

    const dRes = distillInsightToConceptPage(vault, {
      domain: 'cs_408',
      subject: '操作系统',
      titleHint: 'PV操作',
      summaryPoint: '多个 P 操作同时存在时，必须先执行同步 P 再执行互斥 P，否则会死锁。',
      cards: [
        { front: '为什么同步 P 必须在互斥 P 之前？', back: '防止持有互斥锁后阻塞在同步资源上引发死锁' },
        { front: 'V 操作的顺序会影响死锁吗？', back: '不会，因为 V 操作不会阻塞进程' },
      ],
    })
    assert.ok(dRes.notePath)
    assert.match(dRes.updatedContent, /互斥信号量与同步信号量顺序写反/)
    assert.match(dRes.updatedContent, /为什么同步 P 必须在互斥 P 之前？ ::/)

    const syncedNote = getFile(vault, dRes.notePath)!
    const syncRes = syncInlineCardsFromNote(vault, syncedNote)
    assert.ok(syncRes.syncedCount >= 2)
    assert.equal(fs.existsSync(path.join(vault, WIKI_LOG_REL_PATH)), true)
    assert.equal(fs.existsSync(path.join(vault, WIKI_MEMORY_MD_REL_PATH)), true)
  })

  it('ensureUserSandboxSync: 新用户预设分科多级子目录、开箱写卡示例与删后不复活策略', () => {
    const testUserId = `test_sandbox_${Date.now()}`
    const userSpace = getUserSpaceDir(testUserId)
    tempDirs.push(userSpace)

    ensureUserSandboxSync(testUserId, '新考研同学')
    const userVault = getUserVaultDir(testUserId)

    // 1. 校验四大规范分区、多级学科子目录与初始有效文件存在
    assert.equal(fs.existsSync(path.join(userVault, '00-新手指南', '01-CoreForge 研核完全使用手册.md')), true)
    assert.equal(fs.existsSync(path.join(userVault, '00-新手指南', '02-快速上手 · 一考点一页与行内写卡示例.md')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '01-考研数学', '高等数学')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '01-考研数学', '线性代数')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '01-考研数学', '概率论与数理统计')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '02-408计算机', '数据结构')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '02-408计算机', '计算机组成原理')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '02-408计算机', '操作系统')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '02-408计算机', '计算机网络')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '03-考研英语', '核心词汇与长难句')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '04-考研政治', '马克思主义基本原理')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '05-AI问答沉淀', '操作系统')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '06-自命题专业课', '核心专题梳理')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '07-真题与错题', '408错题本')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'wiki', '07-真题与错题', '每日错题集')), true)
    assert.equal(fs.existsSync(path.join(userVault, '随手记', '00-随手记收件箱说明.md')), true)
    assert.equal(fs.existsSync(path.join(userVault, '随手记', '公式与定理草稿')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'raw-sources', '00-原始资料归档说明.md')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'raw-sources', '408计算机', '经典教材')), true)
    assert.equal(fs.existsSync(path.join(userVault, 'raw-sources', '已摄取资料')), true)
    assert.equal(fs.existsSync(path.join(userVault, WIKI_INDEX_REL_PATH)), true)
    assert.equal(fs.existsSync(path.join(userVault, WIKI_LOG_REL_PATH)), true)

    // 2. 不应再生成旧版 3 个残缺空目录
    assert.equal(fs.existsSync(path.join(userVault, '01-408核心考点')), false)
    assert.equal(fs.existsSync(path.join(userVault, '02-考研数学公式推导')), false)
    assert.equal(fs.existsSync(path.join(userVault, '03-真题错题归因')), false)

    // 3. 尊重用户自由删除：若用户主动删掉不需要的子目录，再次调用不应强行复活
    const deletedDir = path.join(userVault, 'wiki', '02-408计算机', '计算机网络')
    fs.rmSync(deletedDir, { recursive: true, force: true })
    ensureUserSandboxSync(testUserId, '新考研同学')
    assert.equal(fs.existsSync(deletedDir), false)

    // 4. 快速上手示例内置行内卡片可直接同步入 SM-2 队列
    const quickStartNote = getFile(userVault, '00-新手指南/02-快速上手 · 一考点一页与行内写卡示例.md')!
    assert.ok(quickStartNote)
    const cards = parseInlineCardsFromMarkdown(quickStartNote.content, quickStartNote.path)
    assert.ok(cards.length >= 2)

    // 5. 初始 agent.md 不应写死虚假 408 薄弱项
    const agentRaw = fs.readFileSync(getUserAgentMemoryPath(testUserId), 'utf-8')
    assert.doesNotMatch(agentRaw, /CPU流水线冒险冲突与 Forwarding/)
    assert.match(agentRaw, /wiki\/07-真题与错题/)
  })
})

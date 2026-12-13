import { describe, it, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import express from 'express'

import {
  resolvePathInsideRoot,
  sanitizeFilename,
  assertSafeExternalUrl,
  writeFileAtomic,
  maskSecret,
} from '../utils/security.js'
import { calculateSM2 } from '../algorithms/sm2.js'
import { database } from '../db/database.js'
import { buildRuleBasedPlanOptimization, enrichTasksWithLiveMetrics } from '../services/study-plan-ai.js'
import { scanHostLocalModels, invalidateLocalModelsCache } from '../local-model-scanner.js'
import { createAiClient } from '../ai-client.js'

const tempDirs: string[] = []
function makeTempDir(prefix: string): string {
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

describe('security utils', () => {
  it('resolvePathInsideRoot: 允许合法子路径并拦截目录穿越/同前缀兄弟目录/空字节', () => {
    const base = makeTempDir('cf-sec-')
    const vaultRoot = path.join(base, 'vault')
    const siblingRoot = path.join(base, 'vault-secret')
    fs.mkdirSync(vaultRoot, { recursive: true })
    fs.mkdirSync(siblingRoot, { recursive: true })

    const okPath = resolvePathInsideRoot(vaultRoot, '408/os/process.md')
    assert.equal(okPath, path.resolve(vaultRoot, '408/os/process.md'))

    assert.throws(() => resolvePathInsideRoot(vaultRoot, '../vault-secret/leak.txt'), /Path traversal/)
    assert.throws(() => resolvePathInsideRoot(vaultRoot, '../../etc/passwd'), /Path traversal/)
    assert.throws(() => resolvePathInsideRoot(vaultRoot, '/etc/passwd'), /Path traversal/)
    assert.throws(() => resolvePathInsideRoot(vaultRoot, 'a\0b.md'), /Path traversal/)
    assert.throws(() => resolvePathInsideRoot(vaultRoot, ''), /Path traversal/)
  })

  it('sanitizeFilename: 剥离路径分隔符与非法字符并拦截 . / ..', () => {
    assert.equal(sanitizeFilename('../../evil<name>?.md'), 'evil_name__.md')
    assert.equal(sanitizeFilename('..', 'fallback'), 'fallback')
    assert.equal(sanitizeFilename('.', 'fallback'), 'fallback')
    assert.equal(sanitizeFilename('正常笔记_01.md'), '正常笔记_01.md')
  })

  it('assertSafeExternalUrl: 放行公网 HTTPS，拦截危险协议与内网/元数据地址', () => {
    assert.equal(assertSafeExternalUrl('https://api.deepseek.com/v1').hostname, 'api.deepseek.com')
    assert.throws(() => assertSafeExternalUrl('file:///etc/passwd'), /协议/)
    assert.throws(() => assertSafeExternalUrl('javascript:alert(1)'), /协议/)
    assert.throws(() => assertSafeExternalUrl('http://127.0.0.1:3001/api/health'), /安全拦截/)
    assert.throws(() => assertSafeExternalUrl('http://localhost:11434'), /安全拦截/)
    assert.throws(() => assertSafeExternalUrl('http://169.254.169.254/latest/meta-data'), /安全拦截/)
    assert.throws(() => assertSafeExternalUrl('http://10.0.0.1/internal'), /安全拦截/)
    assert.throws(() => assertSafeExternalUrl('http://192.168.1.10/admin'), /安全拦截/)
    assert.throws(() => assertSafeExternalUrl('http://[::1]:8080/'), /安全拦截/)

    // allowLocal=true 允许本地 Ollama / LM Studio
    assert.equal(
      assertSafeExternalUrl('http://localhost:11434/v1', { allowLocal: true }).port,
      '11434'
    )
  })

  it('writeFileAtomic: 原子写入成功且无残留 .tmp 临时文件', () => {
    const dir = makeTempDir('cf-atomic-')
    const target = path.join(dir, 'nested', 'data.json')
    writeFileAtomic(target, JSON.stringify({ ok: true, count: 42 }))
    assert.equal(JSON.parse(fs.readFileSync(target, 'utf-8')).count, 42)
    const files = fs.readdirSync(path.dirname(target))
    assert.deepEqual(files, ['data.json'])
  })

  it('maskSecret: 正确脱敏长短密钥', () => {
    assert.equal(maskSecret(''), '')
    assert.equal(maskSecret('short-key'), '***')
    assert.equal(maskSecret('sk-1234567890abcdef'), 'sk-123...cdef')
  })
})

describe('SM-2 algorithm & SQLite CoreForgeDatabase', () => {
  it('calculateSM2: 评分 >= 3 递增间隔，评分 < 3 重置复习进度', () => {
    const base = new Date('2026-12-01T00:00:00Z')
    const step1 = calculateSM2({ cardId: 'card-1' }, 5, base)
    assert.equal(step1.repetition, 1)
    assert.equal(step1.intervalDays, 1)
    assert.equal(step1.nextReviewAt, '2026-12-02')

    const step2 = calculateSM2(step1, 4, base)
    assert.equal(step2.repetition, 2)
    assert.equal(step2.intervalDays, 6)

    const forgot = calculateSM2(step2, 1, base)
    assert.equal(forgot.repetition, 0)
    assert.equal(forgot.intervalDays, 1)
  })

  it('CoreForgeDatabase: SM-2 多用户隔离读写与卡密原子兑换防超兑', () => {
    const dbDir = makeTempDir('cf-db-')
    database.init(dbDir)

    const now = new Date().toISOString()
    database.insertUser({
      id: 'usr_alice',
      username: 'alice',
      displayName: 'Alice',
      passwordHash: 'h1',
      salt: 's1',
      role: 'student',
      points: 5.0,
      createdAt: now,
      updatedAt: now,
    })
    database.insertUser({
      id: 'usr_bob',
      username: 'bob',
      displayName: 'Bob',
      passwordHash: 'h2',
      salt: 's2',
      role: 'student',
      points: 5.0,
      createdAt: now,
      updatedAt: now,
    })

    // 1. 同一张官方闪卡在不同用户下状态完全隔离
    database.upsertSM2Flashcard({
      cardId: 'card_os_deadlock',
      userId: 'usr_alice',
      title: '死锁四个必要条件',
      subject: '操作系统',
      syllabusId: 'os-deadlock',
      repetition: 3,
      intervalDays: 12,
      easinessFactor: 2.6,
      reviewCount: 3,
      lastReviewAt: '2026-12-01',
      nextReviewAt: '2026-12-02',
      lastGrade: 5,
      historyJson: '[]',
    })
    database.upsertSM2Flashcard({
      cardId: 'card_os_deadlock',
      userId: 'usr_bob',
      title: '死锁四个必要条件',
      subject: '操作系统',
      syllabusId: 'os-deadlock',
      repetition: 0,
      intervalDays: 1,
      easinessFactor: 2.2,
      reviewCount: 1,
      lastReviewAt: '2026-12-01',
      nextReviewAt: '2026-12-02',
      lastGrade: 1,
      historyJson: '[]',
    })

    const aliceCard = database.getSM2Flashcard('card_os_deadlock', 'usr_alice')
    const bobCard = database.getSM2Flashcard('card_os_deadlock', 'usr_bob')
    assert.equal(aliceCard?.repetition, 3)
    assert.equal(bobCard?.repetition, 0)

    const aliceDue = database.getDueFlashcards('2026-12-03', undefined, 'usr_alice')
    assert.equal(aliceDue.length, 1)
    assert.equal(aliceDue[0].cardId, 'card_os_deadlock')

    // 2. 单次使用卡密防重复与防超兑
    const coupons = database.createCoupons({
      points: 10,
      count: 1,
      maxUses: 1,
      customCode: 'TEST-ONCE-2026',
    })
    assert.equal(coupons.length, 1)

    const r1 = database.redeemCoupon('usr_alice', 'TEST-ONCE-2026')
    assert.equal(r1.success, true)
    assert.equal(r1.points, 15)

    // 同一人重复兑换拦截
    const r1Repeat = database.redeemCoupon('usr_alice', 'TEST-ONCE-2026')
    assert.equal(r1Repeat.success, false)

    // 第二人兑换同一单次卡密拦截（used_count 已达 max_uses）
    const r2 = database.redeemCoupon('usr_bob', 'TEST-ONCE-2026')
    assert.equal(r2.success, false)
    assert.equal(database.getUserPoints('usr_bob')?.points, 5)
  })
})

describe('Sprint 2 stability & abort propagation', () => {
  it('scanHostLocalModels: TTL 缓存返回等价独立拷贝且支持失效刷新', () => {
    invalidateLocalModelsCache()
    const first = scanHostLocalModels()
    const second = scanHostLocalModels()
    assert.notEqual(first, second)
    assert.deepEqual(first, second)
    first['claude-code'].push('__mutated_only_in_copy__')
    const third = scanHostLocalModels()
    assert.equal(third['claude-code'].includes('__mutated_only_in_copy__'), false)
    invalidateLocalModelsCache()
    const refreshed = scanHostLocalModels({ forceRefresh: true })
    assert.deepEqual(refreshed['codex'], third['codex'])
  })

  it('createAiClient: 外部 AbortSignal 中止时立即拒绝请求而不挂起', async () => {
    const client = createAiClient({
      provider: 'openai-compatible',
      apiKey: 'test-key',
      baseURL: 'http://127.0.0.1:1',
    })
    await assert.rejects(async () => {
      await client.messages.create({
        model: 'gpt-4o-mini',
        max_tokens: 64,
        signal: AbortSignal.abort(),
        messages: [{ role: 'user', content: 'ping' }],
      })
    })
  })
})

describe('学习计划持久层与 AI 优化规则引擎', () => {
  it('支持读写学习计划扩展字段与任务勾选状态切换', () => {
    const dir = makeTempDir('cf-plan-db-')
    database.init(dir)
    const uid = `plan_user_${Date.now()}`

    const initial = database.getStudyGoal(uid)
    assert.equal(initial.dailyHours, 4)
    assert.ok(initial.dailyTasks.length >= 3)

    const updated = database.upsertStudyGoal(uid, {
      dailyHours: 6.5,
      dailyQuestionGoal: 30,
      presetId: 'sprint',
      subjectMinutes: { cs_408: 150, math: 120, english: 60, politics: 60 },
      dailyTasks: [
        {
          id: 't-custom-1',
          title: '整理 OS 信号量题型',
          domain: 'cs_408',
          done: false,
          date: initial.dailyTasks[0].date,
          source: 'custom',
          estimatedMinutes: 35,
          recurring: true,
        },
      ],
    })
    assert.equal(updated.dailyHours, 6.5)
    assert.equal(updated.dailyQuestionGoal, 30)
    assert.equal(updated.subjectMinutes.cs_408, 150)

    const toggled = database.toggleStudyDailyTask(uid, 't-custom-1')
    assert.equal(toggled.toggledTask?.done, true)
    assert.equal(database.getStudyGoal(uid).dailyTasks[0].done, true)
  })

  it('自动核销真实进度并生成合理的学情优化建议', () => {
    const goal = database.getDefaultStudyGoal('rule_test_user')
    const metrics = {
      today: goal.dailyTasks[0].date,
      daysToExam: 16,
      todayQuestionsDone: 20,
      todayVocabDone: 12,
      vocabDueToday: 18,
      vocabMastered: 120,
      vocabPoolTotal: 150,
      flashcardsDue: 8,
      flashcardsForgotten: 3,
      errorPending: 9,
      errorMastered: 4,
      weeklyQuestionsDone: 60,
      subjectAccuracies: {
        cs_408: { attempted: 30, accuracy: 48 },
        math: { attempted: 20, accuracy: 65 },
        english: { attempted: 10, accuracy: 80 },
        politics: { attempted: 0, accuracy: null },
      },
      domainErrorPending: { cs_408: 6, math: 3, english: 0, politics: 0 },
      weakestNodes: [
        { syllabusId: 'os-pv', domain: 'cs_408', subject: '操作系统', topic: '进程管理 · PV同步互斥', score: 42, wrongCount: 5 },
      ],
    }

    const enriched = enrichTasksWithLiveMetrics(goal.dailyTasks, metrics, goal)
    const quizTask = enriched.find(t => t.route?.startsWith('/quiz'))
    assert.equal(quizTask?.done, true)
    assert.equal(quizTask?.progressCurrent, 20)

    const rec = buildRuleBasedPlanOptimization(goal, metrics)
    assert.equal(rec.mode, 'rule')
    assert.equal(rec.insights.length, 3)
    assert.ok(rec.diffItems.length >= 2)
    assert.ok(rec.recommendedSubjectMinutes.cs_408 > 0)
  })
})

describe('习题册错题秒录 1/3/7/15 天排期与目标分差诊断', () => {
  it('支持 3 步秒录、同题号累计重做、1->3->7->15 天进阶移出与做错重置', () => {
    const dir = makeTempDir('viz-book-mistakes-')
    database.init(dir)
    const uid = `bm_user_${Date.now()}`

    const { item, isDuplicateBumped } = database.createOrBumpBookMistake({
      userId: uid,
      bookId: 'math_660',
      bookName: '660 题',
      domain: 'math',
      subject: '线性代数',
      chapterId: '660-c3',
      chapterName: '第 3 章',
      questionNo: '17',
      reason: '概念不清',
      questionType: '矩阵秩与线性方程组',
      baseDate: '2026-10-01',
    })
    assert.equal(isDuplicateBumped, false)
    assert.equal(item.reviewStage, 0)
    assert.equal(item.nextReviewAt, '2026-10-02')

    const r1 = database.reviewBookMistake(item.id, uid, 'correct', false, '2026-10-02')
    assert.equal(r1.item?.reviewStage, 1)
    assert.equal(r1.item?.nextReviewAt, '2026-10-05')

    const r2 = database.reviewBookMistake(item.id, uid, 'correct', false, '2026-10-05')
    assert.equal(r2.item?.reviewStage, 2)
    assert.equal(r2.item?.nextReviewAt, '2026-10-12')

    const r3 = database.reviewBookMistake(item.id, uid, 'correct', false, '2026-10-12')
    assert.equal(r3.item?.reviewStage, 3)
    assert.equal(r3.item?.nextReviewAt, '2026-10-27')

    const rw = database.reviewBookMistake(item.id, uid, 'wrong', false, '2026-10-27')
    assert.equal(rw.item?.reviewStage, 0)
    assert.equal(rw.item?.wrongCount, 2)
    assert.equal(rw.item?.nextReviewAt, '2026-10-28')

    const rMaster = database.reviewBookMistake(item.id, uid, 'correct', true, '2026-10-28')
    assert.equal(rMaster.item?.status, 'mastered')

    const dueAfterMaster = database.listBookMistakes(uid, { status: 'active', dueOnly: true, today: '2026-10-30' })
    assert.equal(dueAfterMaster.length, 0)
  })

  it('按考前天数自动切换基础/强化/冲刺阶段，并计算目标院校分数差距', async () => {
    const { computeExamStage, computeScoreGapSummary } = await import('../routes/study.js')
    assert.equal(computeExamStage(220, 'auto').stage, 'foundation')
    assert.equal(computeExamStage(120, 'auto').stage, 'reinforcement')
    assert.equal(computeExamStage(30, 'auto').stage, 'sprint')
    assert.equal(computeExamStage(30, 'foundation').stage, 'foundation')

    const dir = makeTempDir('viz-score-gap-')
    database.init(dir)
    const uid = `sg_user_${Date.now()}`
    const goal = database.upsertStudyGoal(uid, {
      targetSchool: '华中科技大学',
      lastYearCutoff: 370,
      targetTotalScore: 370,
      estimatedSelfScores: { math: 105, cs_408: 108, english: 72, politics: 67 },
    })
    const gapRes = computeScoreGapSummary(goal, {
      today: '2026-12-01',
      daysToExam: 20,
      todayQuestionsDone: 0,
      todayVocabDone: 0,
      vocabDueToday: 0,
      vocabMastered: 0,
      vocabPoolTotal: 100,
      flashcardsDue: 0,
      flashcardsForgotten: 0,
      errorPending: 0,
      errorMastered: 0,
      weeklyQuestionsDone: 0,
      subjectAccuracies: {
        cs_408: { attempted: 0, accuracy: null },
        math: { attempted: 0, accuracy: null },
        english: { attempted: 0, accuracy: null },
        politics: { attempted: 0, accuracy: null },
      },
      domainErrorPending: { cs_408: 0, math: 0, english: 0, politics: 0 },
      weakestNodes: [],
    })
    assert.equal(gapRes.estimatedTotal, 352)
    assert.equal(gapRes.gap, 18)
    assert.equal(gapRes.targetScore, 370)
  })
})

describe('flashcard seed content revision refresh', () => {
  it('刷新已修正种子卡内容并保留用户 SM-2 进度，同时注入新种子卡', async () => {
    const { loadFlashcardsForVault } = await import('../services/flashcard-store.js')
    const tmpVault = makeTempDir('cf-fc-rev-')
    const quizDir = path.join(tmpVault, '做题记录')
    fs.mkdirSync(quizDir, { recursive: true })
    const oldCard = {
      id: 'fc-cs408-net-02',
      title: 'TCP 拥塞控制四种算法与阈值变化',
      domain: 'cs_408',
      subject: '计算机网络',
      chapter: '传输层',
      front: '旧题干',
      back: '1. **慢开始 (Slow Start)**：$cwnd < ssthresh$，每收到一个 ACK，cwnd 翻倍（指数级增长）；',
      isForgotten: false,
      difficulty: 'medium',
      tags: ['408统考大题'],
      repetition: 3,
      intervalDays: 7,
      easinessFactor: 2.6,
      reviewCount: 5,
      masteryLevel: 2,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }
    fs.writeFileSync(path.join(quizDir, 'flashcards.json'), JSON.stringify([oldCard], null, 2), 'utf8')

    const loaded = loadFlashcardsForVault(tmpVault)
    const refreshed = loaded.find(c => c.id === 'fc-cs408-net-02')
    assert.ok(refreshed, '应保留并刷新 fc-cs408-net-02')
    assert.match(refreshed.back, /每收到一个对新报文段的确认/)
    assert.doesNotMatch(refreshed.back, /每收到一个 ACK，cwnd 翻倍/)
    assert.equal(refreshed.reviewCount, 5)
    assert.equal(refreshed.repetition, 3)
    assert.equal(refreshed.intervalDays, 7)
    assert.equal(refreshed.masteryLevel, 2)
    assert.ok(loaded.length > 100, '应自动注入缺失的官方种子卡')

    const seededMeta = JSON.parse(fs.readFileSync(path.join(quizDir, 'flashcards-seeded.json'), 'utf8'))
    assert.equal(seededMeta.contentRevision, 1)
  })
})

describe('official postgraduate syllabus completeness and guard', () => {
  it('CORE_SYLLABUS 覆盖四大统考域、保留全部旧ID且同章节点无路径冲突', async () => {
    const { CORE_SYLLABUS, SYLLABUS_METADATA } = await import('../data/syllabus.js')

    const domains = new Set(CORE_SYLLABUS.map(n => n.domain))
    assert.deepEqual([...domains].sort(), ['cs_408', 'english', 'math', 'politics'])
    assert.ok(CORE_SYLLABUS.length >= 100, `考纲节点数应 >= 100，当前为 ${CORE_SYLLABUS.length}`)

    // 校验所有 id 唯一、必填字段非空、且同一 subject+level1 下 level2 唯一
    const ids = new Set<string>()
    const pathKeys = new Set<string>()
    for (const node of CORE_SYLLABUS) {
      assert.ok(node.id && !ids.has(node.id), `重复或空 id: ${node.id}`)
      ids.add(node.id)
      assert.ok(node.subject && node.level1 && node.level2 && node.level3)
      const pk = `${node.domain}::${node.subject}::${node.level1}::${node.level2}`
      assert.ok(!pathKeys.has(pk), `同章节下存在重复 level2: ${pk}`)
      pathKeys.add(pk)
    }

    // 校验 32 个旧节点 ID 全部保留
    const legacyIds = [
      '408_DS_LIST_01', '408_DS_STACK_01', '408_DS_TREE_01', '408_DS_TREE_02',
      '408_DS_GRAPH_01', '408_DS_GRAPH_02', '408_DS_SEARCH_01', '408_DS_SORT_01',
      '408_CO_DATA_01', '408_CO_MEM_01', '408_CO_MEM_02', '408_CO_CPU_01', '408_CO_IO_01',
      '408_OS_PROC_01', '408_OS_PROC_02', '408_OS_MEM_01', '408_OS_FILE_01',
      '408_CN_LINK_01', '408_CN_NET_01', '408_CN_TRANS_01', '408_CN_APP_01',
      'MATH_CALC_LIMIT_01', 'MATH_CALC_DIFF_01', 'MATH_CALC_INT_01', 'MATH_CALC_MULTI_01',
      'MATH_CALC_SERIES_01', 'MATH_CALC_ODE_01',
      'MATH_LA_MAT_01', 'MATH_LA_VEC_01', 'MATH_LA_EIGEN_01',
      'MATH_PROB_EVENT_01', 'MATH_PROB_VAR_01',
    ]
    for (const id of legacyIds) {
      assert.ok(ids.has(id), `缺失旧版考纲节点 ID: ${id}`)
    }

    assert.equal(SYLLABUS_METADATA.cs_408.totalScore, 150)
    assert.equal(SYLLABUS_METADATA.politics.totalScore, 100)
    assert.equal(SYLLABUS_METADATA.english_1.totalScore, 100)
    assert.equal(SYLLABUS_METADATA.math_2.subjectWeights.length, 2)
  })

  it('resolveExamProfile 严格按卷种过滤考纲节点并支持英一/英二与政治', async () => {
    const { resolveExamProfile } = await import('../data/exam-syllabus-guard.js')

    const math2Profile = resolveExamProfile({
      explicitExamScope: 'math_2',
      title: '极限与无穷级数、概率密度综合练习',
    })
    assert.equal(math2Profile.examScope, 'math_2')
    assert.ok(math2Profile.matchedNodes.length > 0)
    for (const node of math2Profile.matchedNodes) {
      assert.ok(!node.examScopes || node.examScopes.includes('math_2'), `math_2 不应匹配节点 ${node.id}`)
      assert.notEqual(node.subject, '概率论与数理统计')
    }

    const polProfile = resolveExamProfile({
      explicitExamScope: 'politics',
      title: '中国式现代化与新质生产力',
    })
    assert.equal(polProfile.domain, 'politics')
    assert.ok(polProfile.matchedNodes.some(n => n.id === 'POL_XI_02'))

    const eng1Profile = resolveExamProfile({
      explicitExamScope: 'english_1',
      title: '图画大作文三段论',
    })
    assert.ok(eng1Profile.matchedNodes.some(n => n.id === 'ENG_WRITING_02'))
    assert.ok(!eng1Profile.matchedNodes.some(n => n.id === 'ENG_WRITING_03'))

    const eng2Profile = resolveExamProfile({
      explicitExamScope: 'english_2',
      title: '图表大作文与整段翻译',
    })
    assert.ok(eng2Profile.matchedNodes.some(n => n.id === 'ENG_WRITING_03' || n.id === 'ENG_TRANS_02'))
    assert.ok(!eng2Profile.matchedNodes.some(n => n.id === 'ENG_WRITING_02'))
  })

  it('MasteryEngine.getHierarchyHeatmap 返回全部四大统考域热力树', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('cf-mastery-')
    }
    const { MasteryEngine } = await import('../algorithms/mastery.js')
    const summaries = MasteryEngine.getHierarchyHeatmap()
    assert.equal(summaries.length, 4)
    for (const dom of ['cs_408', 'math', 'english', 'politics']) {
      const found = summaries.find(s => s.domain === dom)
      assert.ok(found, `缺少域 ${dom}`)
      assert.ok(found.totalPoints > 0, `域 ${dom} 节点数应 > 0`)
      assert.ok(found.tree.length > 0, `域 ${dom} 树结构应非空`)
    }
  })

  it('SYLLABUS_PRESET_QUESTIONS 与 PRESET_TOPIC_DEFS 严格对齐 CORE_SYLLABUS 且 100% 可归类', async () => {
    const bankModulePath = '../../src/data/questions/syllabus-preset-bank.js'
    const topicsModulePath = '../../src/features/quiz/utils/questionTopics.js'
    const [
      { CORE_SYLLABUS },
      { SYLLABUS_PRESET_QUESTIONS },
      { PRESET_TOPIC_DEFS, classifyQuestionTopicId, getTopicDefsBySyllabusId, resolveTopicSyllabusIds },
    ] = await Promise.all([
      import('../data/syllabus.js'),
      import(bankModulePath),
      import(topicsModulePath),
    ])

    const validSyllabusIds = new Set(CORE_SYLLABUS.map(n => n.id))
    assert.ok(SYLLABUS_PRESET_QUESTIONS.length >= 55, `预设题量应 >= 55，当前为 ${SYLLABUS_PRESET_QUESTIONS.length}`)

    const qIds = new Set<string>()
    const qDomains = new Set<string>()
    for (const q of SYLLABUS_PRESET_QUESTIONS) {
      assert.ok(q.id && !qIds.has(q.id), `预设题目 ID 重复或为空: ${q.id}`)
      qIds.add(q.id)
      qDomains.add(q.domain)
      assert.ok(q.syllabusId && validSyllabusIds.has(q.syllabusId), `题目 ${q.id} 的 syllabusId 无效: ${q.syllabusId}`)
      const topicId = classifyQuestionTopicId(q)
      assert.ok(topicId, `题目 ${q.id} 未能匹配任何题型专题`)
      assert.ok(PRESET_TOPIC_DEFS.some((t: any) => t.id === topicId), `题目 ${q.id} 匹配了不存在的专题 ${topicId}`)
    }
    assert.deepEqual([...qDomains].sort(), ['cs_408', 'english', 'math', 'politics'])

    const topicDomains = new Set(PRESET_TOPIC_DEFS.map((t: any) => t.domain))
    assert.deepEqual([...topicDomains].sort(), ['cs_408', 'english', 'math', 'politics'])
    for (const topic of PRESET_TOPIC_DEFS) {
      assert.ok(topic.syllabusIds && topic.syllabusIds.length > 0, `专题 ${topic.id} 缺少 syllabusIds`)
      for (const sid of topic.syllabusIds) {
        assert.ok(validSyllabusIds.has(sid), `专题 ${topic.id} 引用了不存在的考纲节点 ${sid}`)
      }
      assert.deepEqual(resolveTopicSyllabusIds(topic.id), topic.syllabusIds)
    }

    assert.ok(getTopicDefsBySyllabusId('POL_XI_02').some((t: any) => t.id === 'pol-xi-thought'))
    assert.ok(getTopicDefsBySyllabusId('ENG_TRANS_01').some((t: any) => t.id === 'eng-translation'))
  })

  it('2027 官方考纲元数据（数学一 56%/22%/22% 与 408 24章）及知识库脚手架同步生效', async () => {
    const [
      { CORE_SYLLABUS, SYLLABUS_METADATA },
      { OFFICIAL_SYLLABUS_2027 },
      { buildConceptPageMarkdown, scaffoldSyllabusVault },
    ] = await Promise.all([
      import('../data/syllabus.js'),
      import('../data/official-syllabus-2027.js'),
      import('../services/syllabus-wiki-scaffold.js'),
    ])

    // 验证数学一 56% / 22% / 22% 权重与分值
    const math1Weights = SYLLABUS_METADATA.math_1.subjectWeights
    assert.equal(math1Weights.length, 3)
    assert.deepEqual(
      math1Weights.map((w: any) => ({ subject: w.subject, weight: w.weight, score: w.score })),
      [
        { subject: '高等数学', weight: '约 56%', score: 84 },
        { subject: '线性代数', weight: '约 22%', score: 33 },
        { subject: '概率论与数理统计', weight: '约 22%', score: 33 },
      ],
    )

    // 验证 2027 官方考纲文档章节数（408 共 24 章，数学一共 22 章）
    const csChapters = OFFICIAL_SYLLABUS_2027.cs_408.subjects.reduce((sum, s) => sum + s.chapters.length, 0)
    const mathChapters = OFFICIAL_SYLLABUS_2027.math_1.subjects.reduce((sum, s) => sum + s.chapters.length, 0)
    assert.equal(OFFICIAL_SYLLABUS_2027.cs_408.subjects.length, 4)
    assert.equal(csChapters, 24)
    assert.equal(OFFICIAL_SYLLABUS_2027.math_1.subjects.length, 3)
    assert.equal(mathChapters, 22)

    // 验证脚手架自动生成 reference/2027考研考纲-408与数学一.md 与章节 _index.md 双链
    const tmpVault = makeTempDir('cf-scaffold-2027-')
    const result = scaffoldSyllabusVault(tmpVault, ['408', 'math1'])
    assert.ok(result.createdCount > 0)
    const officialMdPath = path.join(tmpVault, 'reference', '2027考研考纲-408与数学一.md')
    assert.ok(fs.existsSync(officialMdPath), '应自动生成 2027考研考纲-408与数学一.md')
    const officialContent = fs.readFileSync(officialMdPath, 'utf-8')
    assert.ok(officialContent.includes('56%') && officialContent.includes('84 分'))

    const dsNode = CORE_SYLLABUS.find(n => n.id === '408_DS_BASE_01')!
    const builtDs = buildConceptPageMarkdown({
      id: dsNode.id,
      domain: dsNode.domain,
      subject: dsNode.subject,
      chapter: dsNode.level1,
      conceptName: dsNode.level2,
      keywords: dsNode.keywords,
    })
    const dsIndexPath = path.join(tmpVault, path.posix.dirname(builtDs.relPath), '_index.md')
    assert.ok(fs.existsSync(dsIndexPath), '应生成数据结构第一章 _index.md')
    const dsIndexContent = fs.readFileSync(dsIndexPath, 'utf-8')
    assert.ok(dsIndexContent.includes('[[2027考研考纲-408与数学一|'))
  })
})


describe('讲义智能挖空语义过滤引擎 (handoutCloze)', () => {
  it('正确识别结构引导词、元信息导语与提问句并保留实质性考点，同时支持冒号后完整答案抽取', async () => {
    const clozeModulePath = '../../src/utils/handoutCloze.js'
    const { isMetaIntroLabel, isQuestionOrPromptText, isStructuralLabelText, extractColonClozePhrase } = await import(clozeModulePath)

    // 纯元信息导语：不挖空自身也不挖空导语正文
    assert.equal(isMetaIntroLabel('考情分析：'), true)
    assert.equal(isMetaIntroLabel('痛点诊断'), true)
    assert.equal(isMetaIntroLabel('使用指引'), true)
    assert.equal(isMetaIntroLabel('黄金结论'), false)

    // 提问句 / 题干前提 / 标注：绝不挖空
    assert.equal(isQuestionOrPromptText('Q: 为什么不是两次握手？'), true)
    assert.equal(isQuestionOrPromptText('什么是死锁？'), true)
    assert.equal(isQuestionOrPromptText('【注】'), true)
    assert.equal(isQuestionOrPromptText('若 n = m 且 a = b'), true)

    // 结构引导词 / 标签：不应被挖空
    assert.equal(isStructuralLabelText('考情分析', true), true)
    assert.equal(isStructuralLabelText('定义', true), true)
    assert.equal(isStructuralLabelText('LL 型（左左）', true), true)
    assert.equal(isStructuralLabelText('⭐ 终极特权：实对称矩阵', false), true)
    assert.equal(isStructuralLabelText('6. 曲率与常用曲线', false), true)
    assert.equal(isStructuralLabelText('注意：', false), true)
    assert.equal(isStructuralLabelText('一、基本概念', false), true)
    assert.equal(isStructuralLabelText('Q: 为什么不是两次握手？', false), true)

    // 实质性核心考点：应保留为挖空目标
    assert.equal(isStructuralLabelText('前缀编码', false), false)
    assert.equal(isStructuralLabelText('数据旁路转发 (Forwarding)', false), false)
    assert.equal(isStructuralLabelText('先序 + 后序 无法唯一确定二叉树', false), false)

    // 冒号后完整核心答案短语抽取（不被逗号截断）
    const extracted = extractColonClozePhrase('：客观物质性（物质性活动）、自觉能动性、社会历史性。更多说明。')
    assert.ok(extracted)
    assert.equal(extracted.target, '客观物质性（物质性活动）、自觉能动性、社会历史性')
    assert.equal(extracted.prefix, '：')
    assert.equal(extracted.suffix, '。更多说明。')
  })
})

describe('细粒度题型专项划分与选择/填空/大题过滤引擎 (questionTopics)', () => {
  it('按数学/408细粒度考纲精确归类且概率题不被“概率论与数理统计”标题误吸，并支持选择题与大题过滤', async () => {
    const topicsModulePath = '../../src/features/quiz/utils/questionTopics.js'
    const {
      buildUnifiedQuestionPool,
      buildPopulatedTopicCategories,
      classifyQuestionTopicId,
      matchesQuestionFormat,
    } = await import(topicsModulePath)

    const pool = buildUnifiedQuestionPool([])
    const populated = buildPopulatedTopicCategories(pool, 'all')
    const mathCats = populated.filter((c: any) => c.domain === 'math')
    assert.ok(mathCats.length >= 30, `数学细粒度专项应 >= 30 个，实际 ${mathCats.length}`)

    for (const c of populated) {
      assert.equal(c.totalCount, c.choiceCount + c.blankCount + c.analysisCount, `专题 ${c.id} 分题型数量之和应等于总题数`)
    }

    assert.equal(
      classifyQuestionTopicId({
        id: 't-prob-event',
        domain: 'math',
        subject: '概率论与数理统计',
        chapter: '概率论与数理统计 · 第1章',
        type: 'choice',
        difficulty: '中等',
        question: '已知条件概率与全概率公式求贝叶斯后验概率',
        answer: 'A',
        explanation: '',
        tags: ['概率论与数理统计'],
      }),
      'math-prob-event'
    )

    assert.equal(
      classifyQuestionTopicId({
        id: 't-prob-2d',
        domain: 'math',
        subject: '概率论与数理统计',
        chapter: '概率论与数理统计',
        type: 'analysis',
        difficulty: '困难',
        question: '求二维随机变量 (X,Y) 的边缘密度与 Z=X+Y 的分布',
        answer: '见解析',
        explanation: '',
        tags: ['概率论与数理统计'],
      }),
      'math-prob-2d'
    )

    const baseMock = { id: 'fmt-1', domain: 'math' as const, subject: '高等数学', difficulty: '中等' as const, question: 'q', answer: 'a', explanation: '', tags: [] }
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'choice' }, 'choice'), true)
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'multiple' }, 'choice'), true)
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'analysis' }, 'choice'), false)
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'analysis' }, 'analysis'), true)
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'blank' }, 'blank'), true)
    assert.equal(matchesQuestionFormat({ ...baseMock, type: 'choice' }, 'analysis'), false)
  })
})

describe('闪卡选择性导出与编辑器内嵌闪卡防误删联动 (f314213 / 61e53fe)', () => {
  it('指定 cardIds 仅导出选定闪卡，且打开/保存闪卡笔记时识别并防止误删原卡', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('ov-runtime-')
    }
    const [{ config }, { flashcardsRouter }, { getInlineCardsForNote, syncInlineCardsFromNote }, vaultParser] = await Promise.all([
      import('../context.js'),
      import('../routes/flashcards.js'),
      import('../services/inline-card-sync.js'),
      import('../vault-parser.js'),
    ])

    const tmpVault = makeTempDir('ov-fc-selective-')
    const prevVaultPath = config.vaultPath
    config.vaultPath = tmpVault

    const app = express()
    app.use(express.json())
    app.use('/api', (req: any, _res, next) => {
      req.user = { id: 'local-master', username: 'admin', displayName: '本地研学者', role: 'admin', points: 99999 }
      next()
    })
    app.use('/api', flashcardsRouter)

    const srv = http.createServer(app)
    await new Promise<void>(resolve => srv.listen(0, '127.0.0.1', () => resolve()))
    const addr = srv.address() as { port: number }
    const baseUrl = `http://127.0.0.1:${addr.port}`

    try {
      const listRes = await fetch(`${baseUrl}/api/flashcards/list`)
      assert.equal(listRes.status, 200)
      const listData: any = await listRes.json()
      assert.ok(listData.totalCount >= 145)

      const createRes = await fetch(`${baseUrl}/api/flashcards/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: '单机测试专属闪卡',
          domain: 'cs_408',
          subject: '操作系统',
          front: '问题',
          back: '答案',
        }),
      })
      assert.equal(createRes.status, 200)
      const createData: any = await createRes.json()
      const createdId = createData.card?.id
      assert.ok(createdId)

      const emptyExportRes = await fetch(`${baseUrl}/api/flashcards/export-obsidian`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardIds: [] }),
      })
      assert.equal(emptyExportRes.status, 400)

      const selectiveExportRes = await fetch(`${baseUrl}/api/flashcards/export-obsidian`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardIds: [createdId] }),
      })
      assert.equal(selectiveExportRes.status, 200)
      const selectiveExportData: any = await selectiveExportRes.json()
      assert.equal(selectiveExportData.exportedCount, 1)
      assert.deepEqual(selectiveExportData.exportedIds, [createdId])

      const exportedMdPath = path.join(tmpVault, 'wiki', '03-记忆闪卡', '操作系统', '单机测试专属闪卡.md')
      assert.equal(fs.existsSync(exportedMdPath), true)
      const exportedFilesUnderFlashcardDir = fs.readdirSync(path.join(tmpVault, 'wiki', '03-记忆闪卡', '操作系统'))
      assert.deepEqual(exportedFilesUnderFlashcardDir, ['单机测试专属闪卡.md'])

      const exportedRelPath = 'wiki/03-记忆闪卡/操作系统/单机测试专属闪卡.md'
      const exportedNote = vaultParser.getFile(tmpVault, exportedRelPath)!
      assert.ok(exportedNote)
      assert.equal(String(exportedNote.frontmatter?.flashcardId || ''), createdId)

      const linkedCards = getInlineCardsForNote(tmpVault, exportedRelPath, exportedNote.frontmatter)
      assert.equal(linkedCards.length, 1)
      assert.equal(linkedCards[0].id, createdId)

      const syncRes = syncInlineCardsFromNote(tmpVault, exportedNote)
      assert.equal(syncRes.removedCount, 0)
      assert.equal(getInlineCardsForNote(tmpVault, exportedRelPath, exportedNote.frontmatter).length, 1)
    } finally {
      config.vaultPath = prevVaultPath
      await new Promise<void>(resolve => srv.close(() => resolve()))
    }
  })
})

describe('全站内置 AI 精读默认引擎解析与 /local-agents/chat 兼容', () => {
  it('未配置时默认使用 antigravity + gemini-4-hydrogen-medium (中思考) 且兼容自定义切换', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('ov-runtime-')
    }
    const { resolveDefaultBuiltinAiConfig } = await import('../context.js')
    assert.deepEqual(resolveDefaultBuiltinAiConfig({}), {
      provider: 'antigravity',
      model: 'gemini-4-hydrogen-medium',
      thinkingEffort: 'medium',
    })
    assert.deepEqual(
      resolveDefaultBuiltinAiConfig({
        localAgents: {
          defaultProvider: 'antigravity',
          defaultModel: 'gemini-4-hydrogen-high',
          defaultThinkingEffort: 'high',
        },
      }),
      {
        provider: 'antigravity',
        model: 'gemini-4-hydrogen-high',
        thinkingEffort: 'high',
      },
    )
    assert.deepEqual(
      resolveDefaultBuiltinAiConfig({
        localAgents: {
          defaultProvider: 'web',
          defaultModel: '',
          defaultThinkingEffort: 'medium',
        },
      }),
      {
        provider: 'web',
        model: '',
        thinkingEffort: 'medium',
      },
    )
  })

  it('/api/local-agents/status 与 /api/local-agents/chat 兼容 message 字段和缺省 provider 且不误触 400', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('ov-runtime-')
    }
    const { config, resolveDefaultBuiltinAiConfig } = await import('../context.js')
    const { localAgentsRouter } = await import('../routes/local-agents.js')

    const app = express()
    app.use(express.json())
    app.use('/api', (req: any, _res, next) => {
      req.user = { id: 'local-default', username: 'local', role: 'admin', points: 99999 }
      next()
    })
    app.use('/api', localAgentsRouter)

    const srv = http.createServer(app)
    await new Promise<void>(resolve => srv.listen(0, '127.0.0.1', () => resolve()))
    const addr = srv.address() as { port: number }
    const baseUrl = `http://127.0.0.1:${addr.port}`

    const prevLocalAgents = config.localAgents
    try {
      config.localAgents = {
        ...(prevLocalAgents || {}),
        defaultProvider: 'antigravity',
        defaultModel: 'gemini-4-hydrogen-medium',
        defaultThinkingEffort: 'medium',
      }

      const stRes = await fetch(`${baseUrl}/api/local-agents/status`)
      assert.equal(stRes.status, 200)
      const stJson = await stRes.json() as any
      assert.deepEqual(stJson.defaultBuiltinAi, resolveDefaultBuiltinAiConfig(config))

      const emptyRes = await fetch(`${baseUrl}/api/local-agents/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: 'mojuan' }),
      })
      assert.equal(emptyRes.status, 400)

      const chatRes = await fetch(`${baseUrl}/api/local-agents/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: '请精析此长难句',
          agentId: 'mojuan',
        }),
      })
      assert.equal(chatRes.status, 200)
      assert.match(chatRes.headers.get('content-type') || '', /text\/event-stream/)
      await chatRes.text()
    } finally {
      config.localAgents = prevLocalAgents
      await new Promise<void>(resolve => srv.close(() => resolve()))
    }
  })
})

describe('笔记实质内容质量门禁、双链真实性清洗与深度解析联动', () => {
  it('hasSubstantiveNoteContent 严密识别空壳占位模版与空白骨架并放行高质笔记', async () => {
    const { hasSubstantiveNoteContent } = await import('../services/llm-wiki-engine.js')

    const emptyDraftTemplate = `# 图的核心算法适用边界与关键路径缩短陷阱

> 🎯 **考研大纲考点精读与真题归纳**
> - 关联科目：考研核心统考学科
> - 来源导航：知识图谱考纲节点推荐（草稿待归档）

---

## 一、 核心概念与大纲要求
- 基本定义与核心理论推导背景；
- 统考大纲对本考点的重点考察形式（选择题 / 综合应用大题）。

## 二、 核心性质与定理推导
1. 重点算法 / 逻辑结构：
2. 关键时空复杂度分析：

## 三、 历年统考真题考法与避坑指南
- 陷阱剖析：易混淆概念与做题误区；
- 阅卷采分点踩分提示。

## 四、 双链延伸网络
- 关联前置考点：[[考研核心讲义]]
- 关联真题测验：[[做题中心错题本]]
`

    assert.equal(
      hasSubstantiveNoteContent({
        path: 'wiki/AI伴学笔记/图的核心算法适用边界与关键路径缩短陷阱.md',
        title: '图的核心算法适用边界与关键路径缩短陷阱',
        content: emptyDraftTemplate,
        frontmatter: {},
      }),
      false,
    )

    const unlearnedSkeleton = `# Dijkstra最短路径

> 考纲归属：[[_index|数据结构 › 图]] · 状态：未学

## 一句话定义
Dijkstra最短路径的核心定义 :: 

## 我的理解
- （用自己的话复述核心机理、适用条件与推导逻辑，写完可点击「费曼追问」自查漏洞）

## 易错点
- （做错题时会自动归档到这里）
`

    assert.equal(
      hasSubstantiveNoteContent({
        path: 'wiki/02-408计算机/数据结构/图/Dijkstra最短路径.md',
        title: 'Dijkstra最短路径',
        content: unlearnedSkeleton,
        frontmatter: { status: 'unlearned' },
      }),
      false,
    )

    assert.equal(
      hasSubstantiveNoteContent({
        path: 'wiki/02-408计算机/数据结构/图/_index.md',
        title: '数据结构 - 图',
        content: '# 目录\n- [[Dijkstra最短路径]]\n- [[Floyd算法]]',
        frontmatter: { type: 'moc' },
      }),
      false,
    )

    const richNote = `# Dijkstra最短路径与关键边界

Dijkstra 算法用于求解**边权非负**的有向图或无向图单源最短路径，核心思想是按路径长度递增的顺序贪心确定各顶点最短路径。
若存在负权边，顶点一旦并入集合 S 后不再修改，可能导致后续负权路径无法松弛更新，此时必须改用 Bellman-Ford 或 Floyd 算法。
`

    assert.equal(
      hasSubstantiveNoteContent({
        path: 'wiki/02-408计算机/数据结构/图/Dijkstra最短路径.md',
        title: 'Dijkstra最短路径与关键边界',
        content: richNote,
        frontmatter: { status: 'learning' },
      }),
      true,
    )
  })

  it('sanitizeInvalidWikilinks、resolveNoteByLinkTarget 与 Agent write_file 门禁协同拦截假链与空笔记', async () => {
    const {
      resolveValidWikilinkMap,
      sanitizeInvalidWikilinks,
      resolveNoteByLinkTarget,
    } = await import('../services/llm-wiki-engine.js')
    const { executeTool } = await import('../agent.js')
    const { createFile, scanVault } = await import('../vault-parser.js')

    const vault = makeTempDir('ov-deep-link-')
    createFile(
      vault,
      'wiki/02-408计算机/数据结构/Dijkstra算法.md',
      '# Dijkstra算法\n\n单源最短路径贪心松弛算法，要求边权非负，邻接矩阵时间复杂度为 $O(V^2)$，堆优化邻接表为 $O((V+E)\\log V)$。',
      { title: 'Dijkstra算法', status: 'learning', tags: ['数据结构', '图'] },
    )
    createFile(
      vault,
      'wiki/02-408计算机/数据结构/空白骨架页.md',
      '# 空白骨架页\n\n## 一句话定义\n空白骨架页的核心定义 :: \n\n## 易错点\n- （做错题时会自动归档到这里）',
      { title: '空白骨架页', status: 'unlearned' },
    )

    const notes = scanVault(vault)
    const validMap = resolveValidWikilinkMap(notes)
    assert.equal(validMap.has('dijkstra算法'), true)
    assert.equal(validMap.has('空白骨架页'), false)

    const rawMd =
      '边界辨析请对照 [[Dijkstra算法]]，注意不要参考 [[空白骨架页]] 和 [[图的核心算法适用边界与关键路径缩短陷阱]]，附图见 ![[graph.png]]。'
    const cleaned = sanitizeInvalidWikilinks(rawMd, validMap)
    assert.ok(cleaned.includes('[[Dijkstra算法]]'))
    assert.ok(cleaned.includes('![[graph.png]]'))
    assert.equal(cleaned.includes('[[空白骨架页]]'), false)
    assert.equal(cleaned.includes('[[图的核心算法适用边界与关键路径缩短陷阱]]'), false)
    assert.ok(cleaned.includes('空白骨架页'))
    assert.ok(cleaned.includes('图的核心算法适用边界与关键路径缩短陷阱'))

    const foundByTitle = resolveNoteByLinkTarget(notes, 'Dijkstra算法')
    assert.ok(foundByTitle)
    assert.equal(foundByTitle.path.replace(/\\/g, '/'), 'wiki/02-408计算机/数据结构/Dijkstra算法.md')

    const rejectWrite = executeTool(
      'write_file',
      { path: 'wiki/05-AI问答沉淀/空壳测试.md', content: '# 空壳\n\n- 1. 重点算法 / 逻辑结构：\n- 2. 关键时空复杂度分析：' },
      vault,
    )
    assert.equal(rejectWrite.success, false)

    const okWrite = executeTool(
      'write_file',
      {
        path: 'wiki/05-AI问答沉淀/Floyd与Dijkstra对比.md',
        content:
          '# Floyd与Dijkstra对比\n\nFloyd 算法基于动态规划解决全源最短路，允许存在负权边但不允许负权环，时间复杂度 $O(V^3)$；可联动复习 [[Dijkstra算法]]，并区分 [[不存在的假笔记]]。',
      },
      vault,
    )
    assert.equal(okWrite.success, true)
    const updatedNotes = scanVault(vault)
    const savedContrast = resolveNoteByLinkTarget(updatedNotes, 'Floyd与Dijkstra对比')
    assert.ok(savedContrast)
    assert.ok(savedContrast.content.includes('[[Dijkstra算法]]'))
    assert.equal(savedContrast.content.includes('[[不存在的假笔记]]'), false)
  })
})

describe('开源本地版开发者自定义配置与备份导入导出', () => {
  it('resolveCustomization 拦截路径穿越、钳制边界并解析间隔序列', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('ov-runtime-')
    }
    const { resolveCustomization } = await import('../context.js')

    const sanitized = resolveCustomization({
      customization: {
        vault: {
          flashcardsDir: '../evil/escape',
          aiNotesDir: 'C:\\Windows\\System32',
          attachmentsDir: 'assets/images/',
          ignoredPatterns: ['/templates/', '../secret', 'drafts\\'],
          autoWriteFrontmatter: false,
          autoUpdateWikiLog: false,
        },
        ai: {
          requestTimeoutSec: 99999,
          globalSystemPrompt: '全局提示词',
          rulesFilePath: '../outside.md',
        },
        study: {
          dailyNewCardLimit: -5,
          dailyReviewLimit: 99999,
          initialEasinessFactor: 0.2,
          mistakeReviewIntervals: [10, 2, 10, -1, 5],
        },
        workspace: {
          enabledModules: { politics: false, pet: false },
          customCss: 'body { color: red; }',
        },
      },
    })

    assert.equal(sanitized.vault.flashcardsDir, 'wiki/03-记忆闪卡')
    assert.equal(sanitized.vault.aiNotesDir, 'wiki/05-AI问答沉淀')
    assert.equal(sanitized.vault.attachmentsDir, 'assets/images')
    assert.deepEqual(sanitized.vault.ignoredPatterns, ['templates/', 'drafts/'])
    assert.equal(sanitized.vault.autoWriteFrontmatter, false)
    assert.equal(sanitized.vault.autoUpdateWikiLog, false)
    assert.equal(sanitized.ai.requestTimeoutSec, 600)
    assert.equal(sanitized.ai.rulesFilePath, '')
    assert.equal(sanitized.study.dailyNewCardLimit, 1)
    assert.equal(sanitized.study.dailyReviewLimit, 2000)
    assert.equal(sanitized.study.initialEasinessFactor, 1.3)
    assert.deepEqual(sanitized.study.mistakeReviewIntervals, [2, 5, 10])
    assert.equal(sanitized.workspace.enabledModules.politics, false)
    assert.equal(sanitized.workspace.enabledModules.pet, false)
    assert.equal(sanitized.workspace.enabledModules.cs408, true)
  })

  it('PUT /settings、导入/导出脱敏保留真实密钥、数据快照与目录/日志开关真实生效', async () => {
    if (!process.env.KNOWLEDGE_VIZ_DATA_DIR) {
      process.env.KNOWLEDGE_VIZ_DATA_DIR = makeTempDir('ov-runtime-')
    }
    const [
      { config, loadedConfigPath, configPaths, applyRuntimeCustomization, stopWatcher },
      { systemRouter },
      { flashcardsRouter },
      { appendWikiLog },
    ] = await Promise.all([
      import('../context.js'),
      import('../routes/system.js'),
      import('../routes/flashcards.js'),
      import('../services/llm-wiki-engine.js'),
    ])

    const diskCfgPath = loadedConfigPath || configPaths[0]
    const diskCfgExisted = diskCfgPath ? fs.existsSync(diskCfgPath) : false
    const diskCfgBackup = diskCfgExisted && diskCfgPath ? fs.readFileSync(diskCfgPath, 'utf-8') : ''

    const tmpVault = makeTempDir('ov-dev-cust-vault-')
    const prevSnapshot = JSON.parse(JSON.stringify(config))

    const app = express()
    app.use(express.json())
    app.use('/api', (req: any, _res, next) => {
      req.user = { id: 'local-master', username: 'admin', displayName: '本地开发者', role: 'admin', points: 99999 }
      next()
    })
    app.use('/api', systemRouter)
    app.use('/api', flashcardsRouter)

    const srv = http.createServer(app)
    await new Promise<void>(resolve => srv.listen(0, '127.0.0.1', () => resolve()))
    const addr = srv.address() as { port: number }
    const baseUrl = `http://127.0.0.1:${addr.port}`

    try {
      config.vaultPath = tmpVault
      config.ai = {
        apiKey: 'sk-real-secret-value-1234567890abcdef',
        baseURL: 'https://api.deepseek.com/v1',
        model: 'deepseek-chat',
      }
      config.localAgents = {
        antigravityBridgeToken: 'bridge-secret-token-abcdef123456',
      }

      // 1. 保存开发者自定义配置
      const putRes = await fetch(`${baseUrl}/api/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host: '127.0.0.1',
          allowedOrigins: ['https://custom-obsidian.local'],
          localAgents: {
            defaultProvider: 'ollama',
            defaultModel: 'deepseek-r1:latest',
            defaultThinkingEffort: 'high',
          },
          customization: {
            vault: {
              flashcardsDir: 'custom/cards',
              autoWriteFrontmatter: false,
              autoUpdateWikiLog: false,
            },
            ai: {
              requestTimeoutSec: 240,
            },
            study: {
              initialEasinessFactor: 2.8,
              mistakeReviewIntervals: [1, 4, 12],
            },
          },
        }),
      })
      assert.equal(putRes.status, 200)
      const putData: any = await putRes.json()
      assert.equal(putData.customization.vault.flashcardsDir, 'custom/cards')
      assert.equal(putData.customization.ai.requestTimeoutSec, 240)
      assert.equal(putData.defaultBuiltinAi.provider, 'ollama')

      // 2. 验证 autoUpdateWikiLog: false 跳过写入 wiki/log.md
      appendWikiLog(tmpVault, { op: 'note_save', title: '测试日志', detail: '不应写入磁盘' })
      assert.equal(fs.existsSync(path.join(tmpVault, 'wiki', 'log.md')), false)

      // 3. 验证自定义闪卡目录与禁用 frontmatter 真实生效 + 自定义初始 EF
      const createCardRes = await fetch(`${baseUrl}/api/flashcards/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: '自定义目录闪卡',
          domain: 'cs_408',
          subject: '操作系统',
          front: '问题',
          back: '答案',
        }),
      })
      assert.equal(createCardRes.status, 200)
      const createdCard: any = await createCardRes.json()
      assert.equal(createdCard.card.easinessFactor, 2.8)

      const expCardRes = await fetch(`${baseUrl}/api/flashcards/export-obsidian`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardIds: [createdCard.card.id] }),
      })
      assert.equal(expCardRes.status, 200)
      const customCardPath = path.join(tmpVault, 'custom', 'cards', '操作系统', '自定义目录闪卡.md')
      assert.equal(fs.existsSync(customCardPath), true)
      const cardMd = fs.readFileSync(customCardPath, 'utf-8')
      assert.equal(cardMd.startsWith('---'), false)

      // 4. 导出脱敏配置 vs 完整配置，以及导入脱敏配置时不覆盖现有真实密钥
      const redactedRes = await fetch(`${baseUrl}/api/settings/export?redactSecrets=1`)
      assert.equal(redactedRes.status, 200)
      const redactedJson: any = await redactedRes.json()
      assert.equal(redactedJson.redacted, true)
      assert.notEqual(redactedJson.config.ai.apiKey, 'sk-real-secret-value-1234567890abcdef')
      assert.notEqual(redactedJson.config.localAgents.antigravityBridgeToken, 'bridge-secret-token-abcdef123456')

      const fullRes = await fetch(`${baseUrl}/api/settings/export?redactSecrets=0`)
      assert.equal(fullRes.status, 200)
      const fullJson: any = await fullRes.json()
      assert.equal(fullJson.config.ai.apiKey, 'sk-real-secret-value-1234567890abcdef')

      const importRes = await fetch(`${baseUrl}/api/settings/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(redactedJson),
      })
      assert.equal(importRes.status, 200)
      assert.equal(config.ai?.apiKey, 'sk-real-secret-value-1234567890abcdef')
      assert.equal(config.localAgents?.antigravityBridgeToken, 'bridge-secret-token-abcdef123456')

      // 5. 本地数据快照备份接口
      const backupRes = await fetch(`${baseUrl}/api/settings/backup-data`)
      assert.equal(backupRes.status, 200)
      const backupJson: any = await backupRes.json()
      assert.ok(backupJson.exportedAt)
      assert.ok(Array.isArray(backupJson.data.vaultFlashcards))
      assert.ok(backupJson.data.vaultFlashcards.some((c: any) => c.id === createdCard.card.id))
    } finally {
      stopWatcher()
      Object.keys(config).forEach((k) => delete (config as any)[k])
      Object.assign(config, prevSnapshot)
      applyRuntimeCustomization(config)
      if (diskCfgPath) {
        if (diskCfgExisted) {
          fs.writeFileSync(diskCfgPath, diskCfgBackup, 'utf-8')
        } else if (fs.existsSync(diskCfgPath)) {
          fs.unlinkSync(diskCfgPath)
        }
      }
      await new Promise<void>(resolve => srv.close(() => resolve()))
    }
  })
})

describe('英语真题全文译文解析器与缓存哈希 (english-translator)', () => {
  it('正确计算标准化段哈希并容错解析 JSON / 代码块 / 编号段落译文', async () => {
    const { hashEnglishParagraph, parseNumberedTranslations } = await import(
      '../services/english-translator.js'
    )

    assert.equal(
      hashEnglishParagraph('For   thousands\n of years.'),
      hashEnglishParagraph('For thousands of years.')
    )

    const parsedObj = parseNumberedTranslations(
      '```json\n{"0": "第一段译文。", "1": "第二段译文。"}\n```',
      2
    )
    assert.deepEqual(parsedObj, ['第一段译文。', '第二段译文。'])

    const parsedArr = parseNumberedTranslations('["段落A", "段落B"]', 2)
    assert.deepEqual(parsedArr, ['段落A', '段落B'])

    const parsedFallback = parseNumberedTranslations('[0] 中文一\n补充一行\n[1] 中文二', 2)
    assert.deepEqual(parsedFallback, ['中文一\n补充一行', '中文二'])
  })
})

describe('考研英语作文官方考纲档次、词数规则与分数钳制 (englishEssays)', () => {
  it('严格匹配小作文10分/英一20分/英二15分满分制、五档区间与词数侧重点', async () => {
    const {
      getEssayMaxScore,
      getEssayTierForScore,
      normalizeEssayScore,
      getEssayWordCountRule,
      formatRubricForPrompt,
    } = await import('../../shared/data/englishEssays.js')

    assert.equal(getEssayMaxScore('english_1', 'small_essay'), 10)
    assert.equal(getEssayMaxScore('english_2', 'small_essay'), 10)
    assert.equal(getEssayMaxScore('english_1', 'big_essay'), 20)
    assert.equal(getEssayMaxScore('english_2', 'big_essay'), 15)

    // 边界：0分归零档，微弱非零分(0.4)归第一档，超满分(25)钳制为满分且归第五档
    assert.equal(getEssayTierForScore(0, 'english_1', 'big_essay').tier, '零档')
    assert.equal(getEssayTierForScore(0.4, 'english_1', 'big_essay').tier, '第一档')
    assert.equal(getEssayTierForScore(25, 'english_1', 'big_essay').tier, '第五档')

    const clampedOver = normalizeEssayScore(25, 'english_2', 'big_essay')
    assert.equal(clampedOver.score, 15)
    assert.equal(clampedOver.maxScore, 15)
    assert.equal(clampedOver.tier.tier, '第五档')

    const clampedNegative = normalizeEssayScore(-3, 'english_1', 'small_essay')
    assert.equal(clampedNegative.score, 0)
    assert.equal(clampedNegative.tier.tier, '零档')

    // 小作文10分制各档边界: 1-2 第一档, 3-4 第二档, 5-6 第三档, 7-8 第四档, 9-10 第五档
    assert.equal(getEssayTierForScore(1, 'english_1', 'small_essay').tier, '第一档')
    assert.equal(getEssayTierForScore(3, 'english_1', 'small_essay').tier, '第二档')
    assert.equal(getEssayTierForScore(5, 'english_1', 'small_essay').tier, '第三档')
    assert.equal(getEssayTierForScore(7, 'english_1', 'small_essay').tier, '第四档')
    assert.equal(getEssayTierForScore(9, 'english_1', 'small_essay').tier, '第五档')

    // 英语一大作文20分制边界: 1-4 / 5-8 / 9-12 / 13-16 / 17-20
    assert.equal(getEssayTierForScore(4, 'english_1', 'big_essay').tier, '第一档')
    assert.equal(getEssayTierForScore(8, 'english_1', 'big_essay').tier, '第二档')
    assert.equal(getEssayTierForScore(12, 'english_1', 'big_essay').tier, '第三档')
    assert.equal(getEssayTierForScore(16, 'english_1', 'big_essay').tier, '第四档')
    assert.equal(getEssayTierForScore(17, 'english_1', 'big_essay').tier, '第五档')

    // 英语二大作文15分制边界: 1-3 / 4-6 / 7-9 / 10-12 / 13-15
    assert.equal(getEssayTierForScore(3, 'english_2', 'big_essay').tier, '第一档')
    assert.equal(getEssayTierForScore(6, 'english_2', 'big_essay').tier, '第二档')
    assert.equal(getEssayTierForScore(9, 'english_2', 'big_essay').tier, '第三档')
    assert.equal(getEssayTierForScore(12, 'english_2', 'big_essay').tier, '第四档')
    assert.equal(getEssayTierForScore(13, 'english_2', 'big_essay').tier, '第五档')

    // 词数规则与分节提示
    assert.match(getEssayWordCountRule('english_1', 'small_essay').label, /100/)
    assert.match(getEssayWordCountRule('english_1', 'big_essay').label, /160~200/)
    assert.match(getEssayWordCountRule('english_2', 'big_essay').label, /150/)

    const smallPrompt = formatRubricForPrompt('english_1', 'small_essay')
    assert.match(smallPrompt, /第五档为最高分档/)
    assert.match(smallPrompt, /文体格式与语体恰当性/)
    const bigPrompt = formatRubricForPrompt('english_2', 'big_essay')
    assert.match(bigPrompt, /满分 15 分/)
    assert.match(bigPrompt, /语法结构和词汇的多样性/)
  })
})

describe('刷题草稿本无界矢量几何与双轨缩放引擎 (scratchpadGeometry)', () => {
  it('支持世界坐标往返转换、锚点缩放、整体/局部字迹缩放、全景适配、矢量擦除与双版本解析', async () => {
    const {
      MIN_ZOOM,
      MAX_ZOOM,
      screenToWorld,
      worldToScreen,
      zoomViewportAtPoint,
      computeFitViewport,
      scaleStrokes,
      hitTestStroke,
      serializeScratchpadDoc,
      parseScratchpadDoc,
    } = await import('../../src/features/quiz/utils/scratchpadGeometry.js')

    // 1. 屏幕与世界坐标往返可逆
    const vp = { x: 40, y: -25, zoom: 1.5 }
    const worldPt = screenToWorld({ x: 190, y: 125 }, vp)
    assert.deepEqual(worldPt, { x: 100, y: 100 })
    assert.deepEqual(worldToScreen(worldPt, vp), { x: 190, y: 125 })

    // 2. 以指定屏幕锚点缩放，保证锚点映射的世界坐标零漂移，且钳制上下限
    const anchor = { x: 220, y: 160 }
    const worldBefore = screenToWorld(anchor, vp)
    const zoomed = zoomViewportAtPoint(vp, 2.5, anchor)
    const worldAfter = screenToWorld(anchor, zoomed)
    assert.ok(Math.abs(worldAfter.x - worldBefore.x) < 1e-6)
    assert.ok(Math.abs(worldAfter.y - worldBefore.y) < 1e-6)
    assert.equal(zoomViewportAtPoint(vp, 10, anchor).zoom, MAX_ZOOM)
    assert.equal(zoomViewportAtPoint(vp, 0.05, anchor).zoom, MIN_ZOOM)

    // 3. 整体及局部选区字迹缩放（缩小字迹腾出空间、未选中笔画纹丝不动、线宽下限保护）
    const s1 = {
      id: 's1',
      color: '#0f172a',
      width: 4,
      points: [
        { x: 0, y: 0 },
        { x: 100, y: 100 },
      ],
    }
    const s2 = {
      id: 's2',
      color: '#2563eb',
      width: 1,
      points: [
        { x: 300, y: 300 },
        { x: 340, y: 340 },
      ],
    }

    const partialScaled = scaleStrokes([s1, s2], 0.5, new Set(['s1']))
    assert.deepEqual(partialScaled[0].points, [
      { x: 25, y: 25 },
      { x: 75, y: 75 },
    ])
    assert.equal(partialScaled[0].width, 2)
    assert.deepEqual(partialScaled[1], s2)

    const minWidthProtected = scaleStrokes([s2], 0.2)
    assert.equal(minWidthProtected[0].width, 0.8)

    // 4. 相对全景适配与矢量橡皮精准命中测试
    const fit = computeFitViewport([s1, s2], 400, 400, 20)
    const mappedMin = worldToScreen({ x: 0, y: 0 }, fit)
    const mappedMax = worldToScreen({ x: 340, y: 340 }, fit)
    assert.ok(mappedMin.x >= 0 && mappedMin.y >= 0)
    assert.ok(mappedMax.x <= 400 && mappedMax.y <= 400)

    assert.equal(hitTestStroke(s1, { x: 50, y: 51 }, 5), true)
    assert.equal(hitTestStroke(s1, { x: 50, y: 80 }, 5), false)

    // 5. v2:: 序列化往返及旧版 PNG dataUrl 兼容解析
    const serialized = serializeScratchpadDoc({
      version: 2,
      strokes: [s1],
      viewport: zoomed,
    })
    assert.ok(serialized.startsWith('v2::'))
    const parsed = parseScratchpadDoc(serialized)
    assert.equal(parsed.strokes.length, 1)
    assert.equal(parsed.strokes[0].id, 's1')
    assert.equal(parsed.viewport.zoom, zoomed.zoom)

    const legacyParsed = parseScratchpadDoc('data:image/png;base64,AAAA')
    assert.equal(legacyParsed.legacyImage, 'data:image/png;base64,AAAA')
    assert.deepEqual(legacyParsed.strokes, [])
    assert.equal(serializeScratchpadDoc({ version: 2, strokes: [], viewport: { x: 0, y: 0, zoom: 1 } }), '')
  })
})

describe('刷题好题永久收藏夹与多维筛选 (bookmarkedQuestions)', () => {
  it('支持账号隔离键名、去重置顶、备注留存、取消收藏、多维筛选与损坏数据容错', async () => {
    const {
      getBookmarkStorageKey,
      loadBookmarkedQuestions,
      saveBookmarkedQuestions,
      upsertBookmarkedQuestion,
      removeBookmarkedQuestion,
      updateBookmarkNote,
      filterBookmarkedQuestions,
    } = await import('../../src/features/quiz/utils/bookmarkedQuestions.js')

    assert.equal(getBookmarkStorageKey(), 'coreforge_quiz_bookmarks_guest')
    assert.equal(getBookmarkStorageKey('u_1001'), 'coreforge_quiz_bookmarks_u_1001')

    const qMath: any = {
      id: 'q_math_1',
      domain: 'math',
      subject: '高等数学',
      chapter: '中值定理与泰勒公式',
      type: 'choice',
      difficulty: '中等',
      question: '利用泰勒展开求解极限',
      answer: 'A',
      explanation: '展开至三阶无穷小即可',
      tags: ['高数', '极限'],
    }
    const qCs: any = {
      id: 'q_cs_1',
      domain: 'cs_408',
      subject: '数据结构',
      chapter: '平衡二叉树',
      type: 'analysis',
      difficulty: '困难',
      question: '设计判断 AVL 树的递归算法',
      answer: '见解析',
      explanation: '后续遍历检查平衡因子',
      tags: ['408', '树'],
    }

    // 新增置顶与备注更新、重收保留原备注
    let records = upsertBookmarkedQuestion([], qMath, '2024 数学一真题')
    records = updateBookmarkNote(records, 'q_math_1', '注意皮亚诺余项阶数对齐')
    records = upsertBookmarkedQuestion(records, qCs, '408 强化专题')
    assert.equal(records.length, 2)
    assert.equal(records[0].id, 'q_cs_1')

    records = upsertBookmarkedQuestion(records, qMath)
    assert.equal(records[0].id, 'q_math_1')
    assert.equal(records[0].note, '注意皮亚诺余项阶数对齐')
    assert.equal(records[0].sourceLabel, '2024 数学一真题')

    // 多维筛选
    assert.equal(filterBookmarkedQuestions(records, { domain: 'cs_408' }).length, 1)
    assert.equal(filterBookmarkedQuestions(records, { type: 'choice' }).length, 1)
    assert.equal(filterBookmarkedQuestions(records, { search: '皮亚诺' }).length, 1)
    assert.equal(filterBookmarkedQuestions(records, { search: 'AVL' }).length, 1)

    // 存储持久化与读取、损坏 JSON 容错
    const storeMap = new Map<string, string>()
    const mockStorage = {
      getItem: (k: string) => storeMap.get(k) ?? null,
      setItem: (k: string, v: string) => {
        storeMap.set(k, v)
      },
    }
    saveBookmarkedQuestions(records, mockStorage, 'u_1001')
    const loaded = loadBookmarkedQuestions(mockStorage, 'u_1001')
    assert.equal(loaded.length, 2)

    storeMap.set(getBookmarkStorageKey('bad_user'), '{broken json')
    assert.deepEqual(loadBookmarkedQuestions(mockStorage, 'bad_user'), [])

    // 取消收藏
    const afterRemove = removeBookmarkedQuestion(loaded, 'q_cs_1')
    assert.equal(afterRemove.length, 1)
    assert.equal(afterRemove[0].id, 'q_math_1')
  })
})

describe('聊天输入舱容器自适应布局档位 (composerLayout)', () => {
  it('按容器真实宽度渐进折叠风格分段器与次要工具并精简文案', async () => {
    const { resolveComposerLayout } = await import('../../src/components/chat/composerLayout.js')

    // 超宽 1100px: 全量平铺 + Enter提示 + 完整积分提示
    assert.deepEqual(resolveComposerLayout(1100), {
      showInlineTones: true,
      collapseSecondaryTools: false,
      showSecondaryLabels: true,
      compactPrimaryLabels: false,
      showFullPointsText: true,
      showEnterHint: true,
    })

    // 常规 960px: 平铺风格，隐藏 Enter 提示
    assert.deepEqual(resolveComposerLayout(960), {
      showInlineTones: true,
      collapseSecondaryTools: false,
      showSecondaryLabels: true,
      compactPrimaryLabels: false,
      showFullPointsText: true,
      showEnterHint: false,
    })

    // 分栏中宽 820px: 折叠 5 项风格为下拉胶囊，精简积分与次要按钮文案
    assert.deepEqual(resolveComposerLayout(820), {
      showInlineTones: false,
      collapseSecondaryTools: false,
      showSecondaryLabels: false,
      compactPrimaryLabels: false,
      showFullPointsText: false,
      showEnterHint: false,
    })

    // 紧凑窄屏 640px: 风格下拉 + 次要工具收纳进「更多」菜单
    assert.deepEqual(resolveComposerLayout(640), {
      showInlineTones: false,
      collapseSecondaryTools: true,
      showSecondaryLabels: false,
      compactPrimaryLabels: false,
      showFullPointsText: false,
      showEnterHint: false,
    })

    // 手机超窄 380px: 再进入主按钮图标紧凑模式
    assert.deepEqual(resolveComposerLayout(380), {
      showInlineTones: false,
      collapseSecondaryTools: true,
      showSecondaryLabels: false,
      compactPrimaryLabels: true,
      showFullPointsText: false,
      showEnterHint: false,
    })
  })
})

describe('自定义模型持久化与导师自进化严格隔离引擎', () => {
  it('custom_models: 支持添加 deepseek-v4-1-flash-1017 且不被过宽前缀误杀，删除后可同步清理', async () => {
    const scanner = await import('../local-model-scanner.js')
    const testModel = 'deepseek-v4-1-flash-1017'
    try {
      scanner.removeDeletedModel(testModel)
      scanner.addCustomModel('claude-code', testModel)
      const merged = scanner.mergeProviderModels('claude-code', ['deepseek-flash'])
      assert.equal(merged.includes(testModel), true)
    } finally {
      scanner.removeCustomModel('claude-code', testModel)
    }
  })

  it('mentor-evolution: 多用户隔离目录互不串号、防路径穿越及零延迟启发式自进化生效', async () => {
    const evo = await import('../services/mentor-evolution.js')
    const base = makeTempDir('ov-mentor-evo-')
    const scopeU1 = path.join(base, 'users', 'stu_alpha', 'memory', 'mentors')
    const scopeU2 = path.join(base, 'users', 'stu_beta', 'memory', 'mentors')
    fs.mkdirSync(scopeU1, { recursive: true })
    fs.mkdirSync(scopeU2, { recursive: true })

    const p1 = evo.autoLearnFromTurn(
      scopeU1,
      'stu_alpha',
      'agent-math',
      '数小通',
      '老师你太啰嗦了直接给结论好不好，我总是分不清泰勒佩亚诺余项边界',
      '好的，直接看结论…',
    )
    assert.equal(p1.pacePreference, 'concise')
    assert.equal(p1.recurringMistakes.some(x => x.includes('泰勒佩亚诺余项')), true)

    const p1After = evo.autoLearnFromTurn(
      scopeU1,
      'stu_alpha',
      'agent-math',
      '数小通',
      '我终于懂了泰勒佩亚诺余项边界！',
      '恭喜掌握！',
    )
    assert.equal(p1After.masteredTopics.some(x => x.includes('泰勒佩亚诺余项')), true)
    assert.equal(p1After.recurringMistakes.some(x => x.includes('泰勒佩亚诺余项')), false)

    const p2 = evo.loadUserMentorProfile(scopeU2, 'stu_beta', 'agent-math', '数小通')
    assert.equal(p2.version, 0)
    assert.equal(p2.interactionCount, 0)
    assert.equal(p2.pacePreference, 'balanced')
    assert.equal(p2.recurringMistakes.length, 0)

    const p2Tricky = evo.recordMentorEvolution(scopeU2, 'stu_beta', '../../stu_alpha/agent-math', {
      addDirective: '只写核心公式',
      source: 'user',
    })
    assert.equal(p2Tricky.userId, 'stu_beta')
    const filesInU2 = fs.readdirSync(scopeU2)
    assert.equal(filesInU2.every(f => f.endsWith('.json')), true)

    const promptBlock = evo.buildMentorEvolutionPromptBlock(p1After)
    assert.equal(promptBlock.includes('精炼直击重点'), true)
  })
})

describe('草稿本防误触与防误缩放引擎及 408 真题就地配图清理', () => {
  it('scratchpadGeometry: 掌压屏蔽、捏合死区及默认滚轮平移锁定缩放生效', async () => {
    const geom = await import('../../src/features/quiz/utils/scratchpadGeometry.js')
    assert.equal(geom.isPalmTouchEvent('touch', 42, 30), true)
    assert.equal(geom.isPalmTouchEvent('touch', 14, 14), false)
    assert.equal(geom.isPalmTouchEvent('pen', 50, 50), false)

    assert.equal(geom.shouldAcceptPinchZoom(100, 140, true), false)
    assert.equal(geom.shouldAcceptPinchZoom(100, 108, false), false)
    assert.equal(geom.shouldAcceptPinchZoom(100, 130, false), true)

    const vp = { x: 0, y: 0, zoom: 1 }
    const wheelPan = geom.computeWheelViewportUpdate(vp, {
      deltaX: 0,
      deltaY: 60,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      anchorScreen: { x: 200, y: 150 },
      zoomLocked: true,
    })
    assert.equal(wheelPan.action, 'pan')
    assert.equal(wheelPan.viewport.zoom, 1)
    assert.ok(wheelPan.viewport.y < 0)

    const wheelLockedCtrl = geom.computeWheelViewportUpdate(vp, {
      deltaX: 0,
      deltaY: -40,
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      anchorScreen: { x: 200, y: 150 },
      zoomLocked: true,
    })
    assert.equal(wheelLockedCtrl.action, 'ignored')
    assert.equal(wheelLockedCtrl.viewport.zoom, 1)

    const wheelUnlockedCtrl = geom.computeWheelViewportUpdate(vp, {
      deltaX: 0,
      deltaY: -40,
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      anchorScreen: { x: 200, y: 150 },
      zoomLocked: false,
    })
    assert.equal(wheelUnlockedCtrl.action, 'zoom')
    assert.ok(wheelUnlockedCtrl.viewport.zoom > 1)
  })

  it('figures: attachExamFigures 对已有原图 408 真题 100% 清除【图】说明并就地挂载图片且保留所有设问', async () => {
    const [{ attachExamFigures }, { CS408_REAL_EXAM_PAPERS }] = await Promise.all([
      import('../../src/data/examPapers/figures.js'),
      import('../../src/data/examPapers/real/cs408Real.js'),
    ])
    const attached = attachExamFigures(CS408_REAL_EXAM_PAPERS)
    const leftoverQuestions: string[] = []
    const leftoverOptions: string[] = []
    let q202341: any = null
    let q201844: any = null
    let q201003: any = null

    for (const paper of attached) {
      for (const q of paper.questions) {
        if (q.question.includes('【图】')) leftoverQuestions.push(q.id)
        if (q.options?.some(o => o.includes('【图】'))) leftoverOptions.push(q.id)
        if (q.id === '408-2023-41') q202341 = q
        if (q.id === '408-2018-44') q201844 = q
        if (q.id === '408-2010-03') q201003 = q
      }
    }

    assert.deepEqual(leftoverQuestions, [])
    assert.deepEqual(leftoverOptions, [])

    assert.ok(q202341?.question.includes('![题41图 有向图](/images/exam-figures/cs408/2023-q41.png)'))
    assert.ok(q202341?.question.includes('请设计算法：`int printVertices(MGraph G)`'))

    assert.ok(q201844?.question.includes('![题44图 CPU存储访问过程（TLB、页表、Cache）](/images/exam-figures/cs408/2018-q44.png)'))
    assert.ok(q201844?.question.includes('根据题44图回答下列问题。'))

    assert.ok(q201003?.question.includes('![选项 A～D 四棵线索二叉树（虚线为线索）](/images/exam-figures/cs408/2010-q3.png)'))
    assert.ok(q201003?.options?.every((o: string) => /^([A-D])\.\s*见上图/.test(o)))
  })

  it('scratchpadGeometry: 支持原题区手写批注 questionStrokes 往返序列化并兼容旧版草稿', async () => {
    const geom = await import('../../src/features/quiz/utils/scratchpadGeometry.js')
    const onlyQuestionAnnotated = geom.serializeScratchpadDoc({
      version: 2,
      strokes: [],
      questionStrokes: [
        { id: 'qst_1', color: '#dc2626', width: 3, points: [{ x: 12.34, y: 45.67 }, { x: 88.91, y: 45.67 }] },
      ],
      viewport: { x: 0, y: 0, zoom: 1 },
    })
    assert.ok(onlyQuestionAnnotated.startsWith(geom.SCRATCHPAD_V2_PREFIX))
    const parsed = geom.parseScratchpadDoc(onlyQuestionAnnotated)
    assert.equal(parsed.strokes.length, 0)
    assert.equal(parsed.questionStrokes?.length, 1)
    assert.equal(parsed.questionStrokes?.[0]?.id, 'qst_1')

    const legacyV2 = geom.parseScratchpadDoc('v2::{"version":2,"strokes":[{"id":"s1","color":"#0f172a","width":3,"points":[{"x":1,"y":2}]}],"viewport":{"x":0,"y":0,"zoom":1}}')
    assert.equal(legacyV2.strokes.length, 1)
    assert.deepEqual(legacyV2.questionStrokes, [])
  })
})

describe('考研英语作文 OCR 清洗、批改校准与草稿精准定位引擎', () => {
  it('cleanEssayOcrText: 准确清除印刷题干、装订线与乱码并保留真实手写段落与拼写', async () => {
    const { cleanEssayOcrText } = await import('../services/essay-grading-service.js')
    const dirtyOcr = `<think>Thinking about OCR</think>
Here is the transcribed handwritten essay:
\`\`\`text
Directions: Write an essay of 160-200 words based on the drawing below.
Part B
请在各题目答题区域内作答，超出黑色矩形边框限定区域的答案无效
--- 装订线内禁止答题 ---
1 | 12345
Dear Paul,
I am very glad to hear that you are interested in our tradi-
tional culture club.

I think it is a important chance for young peple to learn more about calligraphy
and folk music.
Yours sincerely,
Li Ming
©®¤
注意：以上为识别结果，如有字迹不清请核对
\`\`\``

    const res = cleanEssayOcrText(dirtyOcr)
    assert.ok(res.removedNoiseLines >= 7)
    assert.ok(!res.text.includes('Directions:'))
    assert.ok(!res.text.includes('装订线'))
    assert.ok(!res.text.includes('©®¤'))
    assert.ok(!res.text.includes('12345'))
    assert.ok(res.text.includes('traditional culture club.'))
    assert.ok(res.text.includes('calligraphy and folk music.'))
    assert.ok(res.text.includes('a important'))
    assert.ok(res.text.includes('peple'))
    assert.ok(res.text.startsWith('Dear Paul,\n\n'))
    assert.ok(res.text.endsWith('Yours sincerely,\n\nLi Ming'))
  })

  it('extractJsonObjectFromModelOutput 与 sanitizeAndCalibrateEssayEvaluation: 去幻觉并严格按偏题与大纲校准总分', async () => {
    const { extractJsonObjectFromModelOutput, sanitizeAndCalibrateEssayEvaluation } = await import(
      '../services/essay-grading-service.js'
    )

    const rawModelText = `<think>reasoning</think>
\`\`\`json
{
  "topicRelevance": "off_topic",
  "relevanceComment": "考生写的是旅游见闻，与环保倡议题目无关。",
  "taskPointChecklist": [
    { "point": "说明活动意义", "covered": false, "note": "未提及" }
  ],
  "totalScore": 18,
  "dimensions": [
    { "dimension": "题旨切合与图画/图表要点阐述", "score": 88, "comment": "偏高打分" },
    { "dimension": "词汇多样性与高级表达", "score": 82, "comment": "一般" }
  ],
  "sentenceDiagnostics": [
    {
      "original": "I very enjoy travelling last summer in Beijing.",
      "corrected": "I thoroughly enjoyed travelling in Beijing last summer.",
      "errorType": "语法错误",
      "explanation": "very 不能直接修饰动词且时态应为过去式"
    },
    {
      "original": "This hallucinated sentence never existed in student writing.",
      "corrected": "Fixed hallucinated sentence.",
      "errorType": "语法错误",
      "explanation": "幽灵句必须被过滤"
    },
  ],
  "sparkleUpgrades": [
    {
      "original": "Travelling in Beijing is very good.",
      "upgrade": "A sojourn in Beijing proved truly rewarding.",
      "reason": "升级书面表达"
    },
    {
      "original": "Nonexistent sentence for upgrade.",
      "upgrade": "Nope",
      "reason": "幽灵句过滤"
    }
  ],
}
\`\`\``

    const extracted = extractJsonObjectFromModelOutput(rawModelText)
    assert.ok(extracted)
    assert.equal(extracted?.totalScore, 18)

    const studentEssay =
      'As we all know, travelling has become popular in daily life. I very enjoy travelling last summer in Beijing. ' +
      'Travelling in Beijing is very good. We saw many historic museums and tasted local food together with classmates. ' +
      'Furthermore, taking photos helped us remember those happy moments for a very long time in our university years. ' +
      'In a word, every student should travel more during holidays to relax and broaden horizons with good friends.'

    const calibrated = sanitizeAndCalibrateEssayEvaluation(extracted!, studentEssay, 'english_1', 'big_essay')
    assert.equal(calibrated.topicRelevance, 'off_topic')
    assert.ok(calibrated.totalScore <= 7)
    assert.equal(calibrated.sentenceDiagnostics.length, 1)
    assert.ok(calibrated.sentenceDiagnostics[0].original.includes('very enjoy travelling'))
    assert.equal(calibrated.sparkleUpgrades.length, 1)
    assert.ok(calibrated.sparkleUpgrades[0].original.includes('Travelling in Beijing'))
  })

  it('isVisionCapableModel: 准确放行视觉通道与桥接并阻断纯文本 DeepSeek', async () => {
    const { isVisionCapableModel } = await import('../services/essay-grading-service.js')
    assert.equal(isVisionCapableModel('deepseek-v4-pro', 'https://api.deepseek.com/v1'), false)
    assert.equal(isVisionCapableModel('deepseek-chat', undefined), false)
    assert.equal(isVisionCapableModel('gemini-4-hydrogen-medium', 'http://127.0.0.1:18765'), true)
    assert.equal(isVisionCapableModel('claude-sonnet-4-20250514', 'https://api.anthropic.com'), true)
    assert.equal(isVisionCapableModel('qwen2.5-vl-72b', 'https://example.com/v1'), true)
  })

  it('scratchpadGeometry: 精准坐标映射、安全全屏视口框与原题宽度切换坐标重缩放', async () => {
    const geom = await import('../../src/features/quiz/utils/scratchpadGeometry.js')

    const pt = geom.clientPointToCanvasLocal(
      250,
      140,
      { left: 50, top: 40, width: 200, height: 100 },
      400,
      200
    )
    assert.deepEqual(pt, { x: 400, y: 200 })

    const unscaledBox = geom.computeSafeFullscreenViewportBox(
      { offsetTop: 64, offsetLeft: 0, width: 390, height: 844, scale: 1 },
      390,
      844
    )
    assert.equal(unscaledBox.useInsetZero, true)

    const zoomedBox = geom.computeSafeFullscreenViewportBox(
      { offsetTop: 120, offsetLeft: 45, width: 260, height: 560, scale: 1.5 },
      390,
      844
    )
    assert.equal(zoomedBox.useInsetZero, false)
    assert.equal(zoomedBox.top, 120)
    assert.equal(zoomedBox.left, 45)
    assert.equal(zoomedBox.width, 260)

    const serialized = geom.serializeScratchpadDoc({
      version: 2,
      strokes: [],
      questionStrokes: [{ id: 'q1', color: '#2563eb', width: 4, points: [{ x: 100, y: 50 }] }],
      questionBaseWidth: 320,
      viewport: { x: 0, y: 0, zoom: 1 },
    })
    const parsed = geom.parseScratchpadDoc(serialized)
    assert.equal(parsed.questionBaseWidth, 320)

    const scaled = geom.rescaleQuestionStrokesForWidth(parsed.questionStrokes!, 320, 640)
    assert.equal(scaled[0].points[0].x, 200)
    assert.equal(scaled[0].points[0].y, 100)
    assert.equal(scaled[0].width, 8)
  })

  it('scratchpadGeometry: shouldPreventScrollEscape 严格阻断画布/外框/双指及滚动边界穿透到底层页面', async () => {
    const geom = await import('../../src/features/quiz/utils/scratchpadGeometry.js')

    assert.equal(geom.shouldPreventScrollEscape({ zone: 'canvas', touchCount: 1, deltaX: 0, deltaY: 20 }), true)
    assert.equal(geom.shouldPreventScrollEscape({ zone: 'question_draw', touchCount: 1, deltaX: -12, deltaY: 0 }), true)
    assert.equal(geom.shouldPreventScrollEscape({ zone: 'chrome', touchCount: 1, deltaX: 5, deltaY: -30 }), true)

    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 2,
        deltaX: 0,
        deltaY: -10,
        scrollTop: 50,
        scrollHeight: 400,
        clientHeight: 200,
      }),
      true
    )

    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 1,
        deltaX: 2,
        deltaY: -20,
        scrollTop: 50,
        scrollHeight: 400,
        clientHeight: 200,
      }),
      false
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 1,
        deltaX: 0,
        deltaY: 15,
        scrollTop: 0,
        scrollHeight: 400,
        clientHeight: 200,
      }),
      true
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 1,
        deltaX: 0,
        deltaY: -15,
        scrollTop: 200,
        scrollHeight: 400,
        clientHeight: 200,
      }),
      true
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 1,
        deltaX: 0,
        deltaY: -15,
        scrollTop: 0,
        scrollHeight: 200,
        clientHeight: 200,
      }),
      true
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'question_scroll',
        touchCount: 1,
        deltaX: 40,
        deltaY: 5,
        scrollTop: 50,
        scrollHeight: 400,
        clientHeight: 200,
      }),
      true
    )

    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'hscroll_toolbar',
        touchCount: 1,
        deltaX: -25,
        deltaY: 3,
        scrollLeft: 30,
        scrollWidth: 500,
        clientWidth: 300,
      }),
      false
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'hscroll_toolbar',
        touchCount: 1,
        deltaX: 5,
        deltaY: 20,
        scrollLeft: 30,
        scrollWidth: 500,
        clientWidth: 300,
      }),
      true
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'hscroll_toolbar',
        touchCount: 1,
        deltaX: 25,
        deltaY: 0,
        scrollLeft: 0,
        scrollWidth: 500,
        clientWidth: 300,
      }),
      true
    )
    assert.equal(
      geom.shouldPreventScrollEscape({
        zone: 'hscroll_toolbar',
        touchCount: 1,
        deltaX: -25,
        deltaY: 0,
        scrollLeft: 200,
        scrollWidth: 500,
        clientWidth: 300,
      }),
      true
    )
  })

  it('workbookCatalog: 按学科域严格隔离 408（王道/天勤/真题）与数学（660/880/1000题/严选）参考教程目录', async () => {
    const catalog = await import('../../src/data/workbookCatalog.js')

    const csBooks = catalog.getWorkbooksByDomain('cs_408')
    const csIds = csBooks.map((b) => b.id)
    assert.ok(csBooks.length > 0)
    assert.ok(csBooks.every((b) => b.domain === 'cs_408'))
    assert.ok(csIds.includes('wd_ds'))
    assert.ok(csIds.includes('wd_co'))
    assert.ok(csIds.includes('wd_os'))
    assert.ok(csIds.includes('wd_cn'))
    assert.ok(csIds.includes('wd_408_real'))
    assert.ok(csIds.includes('tq_408'))
    assert.equal(csIds.includes('math_660'), false)
    assert.equal(csIds.includes('math_1000'), false)
    assert.equal(csIds.includes('xiao_1000'), false)

    const mathBooks = catalog.getWorkbooksByDomain('math')
    const mathIds = mathBooks.map((b) => b.id)
    assert.ok(mathBooks.length > 0)
    assert.ok(mathBooks.every((b) => b.domain === 'math'))
    assert.ok(mathIds.includes('math_660'))
    assert.ok(mathIds.includes('math_880'))
    assert.ok(mathIds.includes('math_1000'))
    assert.ok(mathIds.includes('math_1800'))
    assert.ok(mathIds.includes('math_yanxuan'))
    assert.equal(mathIds.includes('wd_ds'), false)
    assert.equal(mathIds.includes('xiao_1000'), false)

    const allBooks = catalog.getWorkbooksByDomain('all')
    assert.equal(allBooks.length, catalog.WORKBOOK_CATALOG.length)
    assert.ok(catalog.getWorkbookDomainLabel('cs_408').title.trim().length > 0)
    assert.ok(catalog.getWorkbookDomainLabel('cs_408').bookHint.trim().length > 0)
    assert.ok(catalog.getWorkbookDomainLabel('math').title.trim().length > 0)
    assert.ok(catalog.getWorkbookDomainLabel('math').bookHint.trim().length > 0)
    assert.ok(catalog.getWorkbookDomainLabel('all').title.trim().length > 0)
  })

  it('CoreForgeDatabase: 习题册错题列表与汇总统计按 domain 严格隔离互不串科', () => {
    const dbDir = makeTempDir('cf-book-iso-')
    database.init(dbDir)

    const now = new Date().toISOString()
    const userId = 'usr_book_iso'
    database.insertUser({
      id: userId,
      username: 'book_iso_user',
      displayName: 'Book Iso User',
      passwordHash: 'h',
      salt: 's',
      role: 'student',
      points: 10,
      createdAt: now,
      updatedAt: now,
    })

    database.createOrBumpBookMistake({
      userId,
      bookId: 'wd_ds',
      bookName: '王道数据结构',
      domain: 'cs_408',
      subject: '数据结构',
      chapterId: 'wd-ds-5',
      chapterName: '树与二叉树（AVL/哈夫曼）',
      questionNo: '12',
      reason: '思路阻塞',
      baseDate: '2026-12-01',
    })
    const csMastered = database.createOrBumpBookMistake({
      userId,
      bookId: 'wd_cn',
      bookName: '王道计网',
      domain: 'cs_408',
      subject: '计算机网络',
      chapterId: 'wd-cn-5',
      chapterName: '传输层（TCP 握手/拥塞控制）',
      questionNo: '5',
      reason: '概念不清',
      baseDate: '2026-12-01',
    }).item
    database.reviewBookMistake(csMastered.id, userId, 'correct', true, '2026-12-02')

    database.createOrBumpBookMistake({
      userId,
      bookId: 'math_660',
      bookName: '李永乐 660 题',
      domain: 'math',
      subject: '高等数学',
      chapterId: 'math_limit',
      chapterName: '极限与连续',
      questionNo: '18',
      reason: '计算失误',
      baseDate: '2026-12-01',
    })
    database.createOrBumpBookMistake({
      userId,
      bookId: 'math_1000',
      bookName: '张宇 1000 题',
      domain: 'math',
      subject: '高等数学',
      chapterId: 'math_deriv',
      chapterName: '导数与微分',
      questionNo: '33',
      reason: '公式记错',
      baseDate: '2026-12-10',
    })

    const csActiveList = database.listBookMistakes(userId, { status: 'active', domain: 'cs_408' })
    assert.equal(csActiveList.length, 1)
    assert.equal(csActiveList[0].domain, 'cs_408')
    assert.equal(csActiveList[0].bookId, 'wd_ds')

    const mathActiveList = database.listBookMistakes(userId, { status: 'active', domain: 'math' })
    assert.equal(mathActiveList.length, 2)
    assert.ok(mathActiveList.every((x) => x.domain === 'math'))

    const csSummary = database.getBookMistakeSummary(userId, '2026-12-05', 'cs_408')
    assert.equal(csSummary.activeCount, 1)
    assert.equal(csSummary.masteredCount, 1)
    assert.equal(csSummary.dueCount, 1)
    assert.ok(csSummary.dueItems.every((x) => x.domain === 'cs_408'))

    const mathSummary = database.getBookMistakeSummary(userId, '2026-12-05', 'math')
    assert.equal(mathSummary.activeCount, 2)
    assert.equal(mathSummary.masteredCount, 0)
    assert.equal(mathSummary.dueCount, 1)
    assert.ok(mathSummary.dueItems.every((x) => x.domain === 'math'))

    const allSummary = database.getBookMistakeSummary(userId, '2026-12-05')
    assert.equal(allSummary.activeCount, 3)
    assert.equal(allSummary.masteredCount, 1)
    assert.equal(allSummary.dueCount, 2)
  })

  it('quizSessionPersistence: 英语满模考接入统一会话持久化、保存退出与清除退出逻辑', async () => {
    const store = new Map<string, string>()
    const prevWindow = (globalThis as any).window
    const prevStorage = (globalThis as any).localStorage
    const events: string[] = []

    const mockStorage = {
      getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
      setItem: (k: string, v: string) => {
        store.set(k, String(v))
      },
      removeItem: (k: string) => {
        store.delete(k)
      },
    }
    ;(globalThis as any).localStorage = mockStorage
    ;(globalThis as any).window = {
      localStorage: mockStorage,
      dispatchEvent: (ev: any) => {
        if (ev?.type) events.push(String(ev.type))
        return true
      },
    }

    try {
      const persistenceMod = '../../src/features/quiz/utils/quizSessionPersistence.js'
      const persistence = await import(persistenceMod)
      assert.equal(persistence.getWorkspaceRoute('english'), '/english')

      const baseRecord = {
        id: 'english-paper-2024-en1',
        title: '2024年全国硕士研究生招生考试英语（一）',
        mode: 'exam' as const,
        categoryType: 'paper' as const,
        workspace: 'english' as const,
        workspaceRoute: '/english' as const,
        isActiveSession: true,
        questions: [],
        totalQuestions: 52,
        currentIndex: 4,
        answers: { '2024-en1-q1': 'A' },
        timeElapsed: 180,
        timerMode: 'countdown' as const,
        timeLimitMinutes: 180,
        bookmarkedIds: [],
        errorReasons: {},
        scratchpads: {},
        activePaperContext: null,
        activeTopicLabel: '英语(一) 全国统考原卷',
        englishMeta: {
          paperId: '2024-en1',
          paperKind: 'full_raw' as const,
          rawSectionFilter: 'all',
          rawIsSubmitted: false,
          activeModularSection: 'cloze' as const,
          activeReadingIndex: 0,
        },
        updatedAt: Date.now(),
      }

      persistence.saveQuizProgressToStorage(baseRecord, 'english')
      const loadedActive = persistence.loadSavedQuizProgress('english')
      assert.ok(loadedActive)
      assert.equal(loadedActive?.englishMeta?.paperId, '2024-en1')

      const latestActive = persistence.getLatestActiveQuizSession()
      assert.ok(latestActive)
      assert.equal(latestActive?.workspace, 'english')
      assert.equal(latestActive?.workspaceRoute, '/english')
      assert.equal(latestActive?.title, baseRecord.title)
      assert.equal(latestActive?.totalQuestions, 52)
      assert.equal(latestActive?.answeredCount, 1)

      // 1. 保存进度并退出：保留草稿供下次断点续考，但取消全局活跃横幅
      persistence.saveQuizProgressToStorage(
        { ...baseRecord, isActiveSession: false, updatedAt: Date.now() + 10 },
        'english'
      )
      assert.ok(persistence.loadSavedQuizProgress('english'))
      assert.equal(persistence.getLatestActiveQuizSession(), null)

      // 2. 清除记录并退出：彻底删除进度草稿
      persistence.clearQuizProgressFromStorage('english')
      assert.equal(persistence.loadSavedQuizProgress('english'), null)
      assert.equal(persistence.getLatestActiveQuizSession(), null)
      assert.ok(events.includes(persistence.QUIZ_SESSION_CHANGED_EVENT))
    } finally {
      if (prevWindow === undefined) {
        delete (globalThis as any).window
      } else {
        ;(globalThis as any).window = prevWindow
      }
      if (prevStorage === undefined) {
        delete (globalThis as any).localStorage
      } else {
        ;(globalThis as any).localStorage = prevStorage
      }
    }
  })

  it('mathSanitizer: 自动还原被误转义控制字符的 LaTeX 命令并保护 \\text/\\mathrm 文本块', async () => {
    const sanitizer = await import('../../src/utils/mathSanitizer.js')

    // 1. \f, \b, \t, \r 误转义控制字符自愈（注意 \f=0x0c, \b=0x08, \t=0x09, \r=0x0d）
    const broken = '\x0crac{1}{2} + \x08eta_1 \x09imes \x09heta + \x0dho_0 \r\n换行'
    const healed = sanitizer.healEscapedLatexControlChars(broken)
    assert.ok(healed.includes('\\frac{1}{2}'))
    assert.ok(healed.includes('\\beta_1'))
    assert.ok(healed.includes('\\times \\theta'))
    assert.ok(healed.includes('\\rho_0'))
    const broken2 = '1 \x09o 2, \x09heta = \x0crac{\x08eta}{\x0dho}, \x0dight)'
    const healed2 = sanitizer.healEscapedLatexControlChars(broken2)
    assert.equal(healed2, '1 \\to 2, \\theta = \\frac{\\beta}{\\rho}, \\right)')
    assert.ok(healed.endsWith('\r\n换行'))

    // 2. 自动补全裸数学符号反斜杠，但绝不误改 \text{...} / \mathrm{...} 内部词
    const rawMath = 'chi^2(n) + pi \\text{sum of times} + \\mathrm{div}'
    const fixedMath = sanitizer.fixBareLatexCommands(rawMath)
    assert.equal(fixedMath, '\\chi^2(n) + \\pi \\text{sum of times} + \\mathrm{div}')
  })

  it('非真题题库扩充与题源分级校验', async () => {
    const csPrac = (await import('../../src/data/questions/cs408-practice-bank.js')).cs408PracticeQuestions
    const mathPrac = (await import('../../src/data/questions/math/practice-training-bank.js')).mathPracticeTrainingQuestions
    const topicsMod = await import('../../src/features/quiz/utils/questionTopics.js')

    assert.equal(csPrac.length, 60)
    const csIds = new Set<string>()
    for (const q of csPrac) {
      assert.ok(!csIds.has(q.id), `重复题目 ID: ${q.id}`)
      csIds.add(q.id)
      const blob = `${q.question}\n${q.explanation}\n${Object.values(q.options).join('\n')}`
      assert.equal(/[\x08\x0c\r]/.test(blob), false, `408 非真题含未转义控制字符: ${q.id}`)
      const converted = topicsMod.convertCsQuestion(q)
      assert.notEqual(converted.sourceKind, 'real', `408 非真题被误分类为真题: ${q.id}`)
    }

    assert.equal(mathPrac.length, 48)
    const mathIds = new Set<string>()
    const typesSeen = new Set<string>()
    for (const q of mathPrac) {
      assert.ok(!mathIds.has(q.id), `重复题目 ID: ${q.id}`)
      mathIds.add(q.id)
      typesSeen.add(q.type)
      const blob = `${q.question}\n${q.explanation}\n${(q.options || []).join('\n')}\n${(q.steps || []).join('\n')}`
      assert.equal(/[\x08\x0c\r]/.test(blob), false, `数学非真题含未转义控制字符: ${q.id}`)
      const converted = topicsMod.convertMathQuestion(q)
      assert.notEqual(converted.sourceKind, 'real', `数学非真题被误分类为真题: ${q.id}`)
    }
    assert.ok(typesSeen.has('choice') && typesSeen.has('blank') && typesSeen.has('analysis'))
  })
})

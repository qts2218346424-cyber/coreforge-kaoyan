import { describe, it, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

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
})

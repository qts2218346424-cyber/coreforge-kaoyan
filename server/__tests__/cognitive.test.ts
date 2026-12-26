import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import express from 'express'
import type { AiClient } from '../ai-client.js'

test('五层记忆全链路、六角色混合协作、自我进化闭环与真实 HTTP 端到端隔离验证', { timeout: 45000 }, async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'coreforge-cognitive-'))
  const vaultA = path.join(root, 'vault-a')
  const vaultB = path.join(root, 'vault-b')
  fs.mkdirSync(path.join(vaultA, '01-数学'), { recursive: true })
  fs.mkdirSync(vaultB, { recursive: true })
  fs.writeFileSync(
    path.join(vaultA, '01-数学', '泰勒展开截断准则.md'),
    [
      '---',
      'title: 泰勒展开截断准则',
      'tags: [高数, 泰勒展开]',
      '---',
      '# 泰勒展开截断准则',
      '求未定式极限时，分子与分母使用麦克劳林展开必须保持同阶截断。常用展开包含 sin(x)、cos(x)、ln(1+x)、e^x，严禁在加减项中违规进行部分等价无穷小代换，否则会导致高阶主部抵消产生错误结果。',
    ].join('\n'),
    'utf8'
  )

  const env = {
    KNOWLEDGE_VIZ_CONFIG_PATH: path.join(root, 'config.json'),
    KNOWLEDGE_VIZ_DATA_DIR: root,
    COREFORGE_AUTH_REQUIRED: 'true',
  }
  const before = Object.keys(env).map(key => [key, process.env[key]] as const)
  Object.assign(process.env, env)
  fs.writeFileSync(
    env.KNOWLEDGE_VIZ_CONFIG_PATH,
    JSON.stringify({ vaultPath: vaultA, ai: { disabled: true, apiKey: 'offline-test' } })
  )

  const { database } = await import('../context.js')
  const { scanVault } = await import('../vault-parser.js')
  const { authenticate } = await import('../middleware/auth.js')
  const { cognitiveRouter } = await import('../routes/cognitive.js')
  const { memoryRouter } = await import('../routes/memory.js')
  const { quizRouter } = await import('../routes/quiz.js')
  const { studyRouter } = await import('../routes/study.js')
  const { centerDb } = await import('../db/center.js')
  const {
    assembleFiveLayerMemory,
    updateSessionMemoryAfterTurn,
    recordQuizEpisodes,
    refreshLongTermProfile,
  } = await import('../agent-core/memory.js')
  const {
    planCollaboration,
    runSecondarySpecialist,
    createReviewAnalystGuard,
    runFullTeamBriefing,
    MULTI_AGENT_ROSTER,
  } = await import('../agent-core/multi-agent.js')
  const {
    recordStrategyIntervention,
    evaluateLearningOutcome,
    selectOptimalStrategy,
    generateEvolutionProposal,
    applyEvolutionProposal,
    revertEvolutionProposal,
  } = await import('../agent-core/evolution.js')

  const app = express().use(express.json(), authenticate, memoryRouter, quizRouter, studyRouter, cognitiveRouter)
  const server = app.listen(0, '127.0.0.1')
  t.after(async () => {
    server.close()
    server.closeAllConnections()
    await centerDb.close()
    database.close()
    for (const [key, value] of before) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 3 })
  })
  await once(server, 'listening')
  const addr = server.address()
  assert.ok(addr && typeof addr === 'object')
  const baseUrl = `http://127.0.0.1:${addr.port}`

  function createUserSession(id: string) {
    const token = randomUUID()
    const now = new Date().toISOString()
    database.insertUser({
      id, username: id, displayName: id, role: 'student', points: 20,
      salt: '', passwordHash: '', createdAt: now, updatedAt: now,
    })
    database.insertSession({
      token, userId: id, createdAt: now,
      expiresAt: new Date(Date.now() + 3600000).toISOString(),
    })
    return token
  }

  const tokenA = createUserSession('cog-user-a')
  const tokenB = createUserSession('cog-user-b')

  // ===== 1. 五层记忆与多用户隔离 =====
  for (let i = 0; i < 65; i++) {
    updateSessionMemoryAfterTurn({
      userId: 'cog-user-a',
      sessionId: `sess-${i}`,
      userPrompt: `泰勒展开为什么容易漏掉余项？第 ${i} 轮`,
      assistantResponse: '需要对齐分子分母同阶截断。',
      strategy: 'step_breakdown',
    })
  }
  assert.equal(database.listSessionMemories('cog-user-a', 60).length, 60)
  assert.equal(database.listSessionMemories('cog-user-b', 60).length, 0)

  // 模拟同一道数学题连续答错两次 → 触发 L3 反复出错与 L4 weak_point
  const baseTs = Date.now()
  for (const idx of [1, 2]) {
    const qid = `quiz-math-${idx}`
    database.insertQuizRecord({
      id: qid, userId: 'cog-user-a', mode: 'practice', totalQuestions: 1,
      correctCount: 0, wrongCount: 1, timeTaken: 20, score: 0, domain: 'math',
      createdAt: new Date(baseTs + idx * 1000).toISOString(),
      detailsJson: JSON.stringify({
        answers: { 'm-taylor-1': 'B' },
        questions: [{ id: 'm-taylor-1', isCorrect: false }],
      }),
    })
    recordQuizEpisodes({
      userId: 'cog-user-a', vaultPath: vaultA, quizId: qid,
      questions: [{ id: 'm-taylor-1', subject: '高等数学', domain: 'math', chapter: '泰勒展开', isCorrect: false }],
      errorReasons: { 'm-taylor-1': '概念模糊' },
    })
  }
  // 再次答对 → 触发 L3 恢复事件并让 L4 weak_point -> mastered 跃迁
  const recQuizId = 'quiz-math-3'
  database.insertQuizRecord({
    id: recQuizId, userId: 'cog-user-a', mode: 'practice', totalQuestions: 1,
    correctCount: 1, wrongCount: 0, timeTaken: 18, score: 100, domain: 'math',
    createdAt: new Date(baseTs + 3000).toISOString(),
    detailsJson: JSON.stringify({
      answers: { 'm-taylor-1': 'A' },
      questions: [{ id: 'm-taylor-1', isCorrect: true }],
    }),
  })
  recordQuizEpisodes({
    userId: 'cog-user-a', vaultPath: vaultA, quizId: recQuizId,
    questions: [{ id: 'm-taylor-1', subject: '高等数学', domain: 'math', chapter: '泰勒展开', isCorrect: true }],
  })
  const factsJson = JSON.parse(fs.readFileSync(path.join(vaultA, 'wiki', 'memory-facts.json'), 'utf8'))
  assert.ok(factsJson.some((f: any) => f.category === 'weak_point' && Boolean(f.validUntil)), '旧 weak_point 事实应被关闭继任')
  assert.ok(factsJson.some((f: any) => f.category === 'mastered' && !f.validUntil), '应生成新的 mastered 活跃事实')

  const profileA = refreshLongTermProfile({ userId: 'cog-user-a', vaultPath: vaultA })
  assert.equal(profileA.subjectStats.math.attempted, 3)
  assert.equal(profileA.subjectStats.math.accuracy, 33)

  const assembledA = assembleFiveLayerMemory({
    userId: 'cog-user-a',
    prompt: '帮我复盘泰勒展开同阶截断',
    sessionId: 'sess-64',
    vaultPath: vaultA,
    notes: scanVault(vaultA),
  })
  assert.equal(assembledA.snapshot.working.primaryDomain, 'math')
  assert.ok(assembledA.snapshot.session?.turnCount === 1)
  assert.ok(assembledA.snapshot.episodic.length >= 2)
  assert.ok(assembledA.snapshot.semantic.citedNotes.some(n => n.title.includes('泰勒展开')))
  assert.ok(assembledA.promptBlock.length <= 2200)

  const assembledB = assembleFiveLayerMemory({
    userId: 'cog-user-b',
    prompt: '帮我复盘泰勒展开同阶截断',
    sessionId: 'sess-64',
    vaultPath: vaultB,
  })
  assert.equal(assembledB.snapshot.session, null)
  assert.equal(assembledB.snapshot.episodic.length, 0)
  assert.equal(assembledB.snapshot.profile.subjectStats.math.attempted, 0)

  // ===== 2. 六角色混合协作、单次审校与取消安全 =====
  assert.equal(MULTI_AGENT_ROSTER.length, 6)
  const singlePlan = planCollaboration({
    userId: 'cog-user-a', prompt: '解释一下拉格朗日中值定理的定义',
    snapshot: assembledA.snapshot, collaborationMode: 'auto',
  })
  assert.ok(singlePlan)
  assert.equal(singlePlan.plan.participants[0], 'head_coach')

  const multiSnap = assembleFiveLayerMemory({
    userId: 'cog-user-a', prompt: '数学和 408 怎么协同复习？请联合复盘', vaultPath: vaultA,
  }).snapshot
  const multiPlan = planCollaboration({
    userId: 'cog-user-a', prompt: '数学和 408 怎么协同复习？请联合复盘',
    snapshot: multiSnap, collaborationMode: 'auto',
  })
  assert.ok(multiPlan)
  assert.equal(multiPlan.plan.mode, 'multi_specialist_panel')
  assert.ok(multiPlan.secondaryRole)
  assert.equal(multiPlan.includeAudit, true)

  let mockCalls = 0
  const mockClient: AiClient = {
    messages: {
      async create() {
        mockCalls++
        return { content: [{ type: 'text', text: '独立核验：先检查边界条件再做 60 秒自检。' }] }
      },
    },
  }
  const secContrib = await runSecondarySpecialist({
    client: mockClient, model: 'mock', role: multiPlan.secondaryRole!,
    prompt: '数学与408协同', snapshot: multiSnap,
  })
  assert.equal(secContrib.mode, 'llm')
  const guard = createReviewAnalystGuard({ plan: multiPlan.plan, snapshot: multiSnap })
  const audit1 = await guard({ client: mockClient, model: 'mock', draftAnswer: '主回答草稿' })
  const audit2 = await guard({ client: mockClient, model: 'mock', draftAnswer: '重试草稿' })
  assert.equal(audit1?.mode, 'llm')
  assert.equal(audit2, null, '复盘分析师必须至多调用一次')
  assert.equal(mockCalls, 2)

  // 中止信号下不触发外部调用并优雅降级
  const abortedContrib = await runSecondarySpecialist({
    client: mockClient, model: 'mock', signal: AbortSignal.abort(),
    role: 'cs408_tutor', prompt: '缓存映射', snapshot: multiSnap,
  })
  assert.equal(abortedContrib.mode, 'rule')
  assert.equal(mockCalls, 2)

  // 离线无模型模式下仍输出六角色完整协同报告
  const offlineReport = await runFullTeamBriefing({
    userId: 'cog-user-a', prompt: '全科协同诊断', vaultPath: vaultA, useAi: false,
  })
  assert.equal(offlineReport.contributions.length, 6)

  // ===== 3. 自我进化闭环与总时长守恒的可回滚提案 =====
  for (let i = 0; i < 3; i++) {
    recordStrategyIntervention({
      userId: 'cog-user-a', domain: 'cs_408', subject: '数据结构', topic: 'AVL树',
      strategy: 'step_breakdown', source: 'chat', force: true,
    })
    evaluateLearningOutcome('cog-user-a', {
      source: 'quiz_submit', domain: 'cs_408', subject: '数据结构',
      accuracy: 0.2, repeatedMistake: true,
    })
  }
  for (let i = 0; i < 3; i++) {
    recordStrategyIntervention({
      userId: 'cog-user-a', domain: 'cs_408', subject: '数据结构', topic: 'AVL树',
      strategy: 'contrast_matrix', source: 'chat', force: true,
    })
    evaluateLearningOutcome('cog-user-a', {
      source: 'quiz_submit', domain: 'cs_408', subject: '数据结构',
      accuracy: 0.9,
    })
  }
  const best408 = selectOptimalStrategy('cog-user-a', 'cs_408', {})
  assert.equal(best408.strategy, 'contrast_matrix', '连续正向转正的易混对比应胜出')

  const originalGoal = database.getStudyGoal('cog-user-a')
  const originalSum =
    originalGoal.subjectMinutes.cs_408 + originalGoal.subjectMinutes.math +
    originalGoal.subjectMinutes.english + originalGoal.subjectMinutes.politics
  const proposal = generateEvolutionProposal('cog-user-a', '单元测试触发提案')
  const proposalSum =
    proposal.recommendedSubjectMinutes.cs_408 + proposal.recommendedSubjectMinutes.math +
    proposal.recommendedSubjectMinutes.english + proposal.recommendedSubjectMinutes.politics
  assert.equal(proposalSum, originalSum, '进化提案四科总分钟数必须严格守恒')

  const applied = applyEvolutionProposal('cog-user-a', proposal.id)
  assert.equal(applied.ok, true)
  if (applied.ok) {
    assert.equal(applied.proposal.status, 'applied')
    assert.ok(applied.plan.dailyTasks.length >= originalGoal.dailyTasks.length)
  }
  const reverted = revertEvolutionProposal('cog-user-a', proposal.id)
  assert.equal(reverted.ok, true)
  if (reverted.ok) {
    assert.equal(reverted.proposal.status, 'reverted')
    assert.deepEqual(reverted.plan.subjectMinutes, originalGoal.subjectMinutes)
    assert.equal(reverted.plan.dailyTasks.length, originalGoal.dailyTasks.length)
  }

  // ===== 4. 真实 HTTP + 认证 + 跨账号隔离联调 =====
  const req = (token: string, url: string, body?: object) =>
    fetch(baseUrl + url, {
      method: body ? 'POST' : 'GET',
      headers: {
        authorization: token ? `Bearer ${token}` : '',
        'content-type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10000),
    })

  assert.equal((await req('', '/cognitive/memory')).status, 401)

  const tierRes = await req(tokenA, '/memory/tier')
  assert.equal(tierRes.status, 200)
  const tierJson = await tierRes.json() as any
  assert.ok(tierJson.tiers?.global && tierJson.tiers?.project && tierJson.tiers?.session)
  assert.equal(tierJson.fiveLayers?.length, 5)

  const quizRes = await req(tokenA, '/quiz/submit', {
    mode: 'practice',
    timeTaken: 30,
    coachStrategy: 'error_forensics',
    answers: { 'http-q1': 'B' },
    questions: [{
      id: 'http-q1', subject: '操作系统', domain: 'cs_408',
      question: 'PV 操作互斥信号量初值是多少？', answer: 'A',
      explanation: '互斥信号量初值一般为 1。', tags: ['PV'],
    }],
  })
  assert.equal(quizRes.status, 200)
  const quizJson = await quizRes.json() as any
  assert.ok(quizJson.evolutionFeedback)
  assert.ok(quizJson.evolutionFeedback.pendingProposal?.id)

  const propId = quizJson.evolutionFeedback.pendingProposal.id
  // 跨账号不能采纳他人的提案
  assert.equal((await req(tokenB, `/cognitive/evolution/proposals/${propId}/apply`, {})).status, 404)
  assert.equal((await req(tokenA, `/cognitive/evolution/proposals/${propId}/apply`, {})).status, 200)
  assert.equal((await req(tokenA, `/cognitive/evolution/proposals/${propId}/revert`, {})).status, 200)

  const collabRes = await req(tokenA, '/cognitive/collaborate', { prompt: '联合诊断', useAi: false })
  assert.equal(collabRes.status, 200)
  const collabJson = await collabRes.json() as any
  assert.equal(collabJson.report.contributions.length, 6)

  const memB = await (await req(tokenB, '/cognitive/memory')).json() as any
  assert.equal(memB.overview.episodes.length, 0)
  assert.equal(memB.overview.sessions.length, 0)

  // 公式安全截断回归测试（绝不把 $\dfrac{\partial z}{\partial x}$ 截成断尾）
  const { safeTruncateMathText } = await import('../agent-core/memory.js')
  const sampleMath = '设函数 $z=z(x,y)$ 由 $z+\\ln z-\\int_y^x\\mathrm{e}^{-t^2}\\,\\mathrm{d}t=0$ 确定，则 $\\dfrac{\\partial z}{\\partial x}$ 等于多少？'
  for (const maxLen of [40, 60, 90]) {
    const cut = safeTruncateMathText(sampleMath, maxLen)
    let dollarCount = 0
    for (let i = 0; i < cut.length; i++) {
      if (cut[i] === '\\') { i++; continue }
      if (cut[i] === '$') dollarCount++
    }
    assert.equal(dollarCount % 2, 0, `maxLen=${maxLen} 截断后出现奇数个 $：${cut}`)
    assert.equal(cut.includes('$\\dfrac{\\partial') && !cut.includes('\\partial x}$'), false, `不应残留断尾公式：${cut}`)
  }
})

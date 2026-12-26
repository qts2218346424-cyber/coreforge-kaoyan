import test from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import express from 'express'
import { createChatGate } from '../middleware/ai-concurrency.js'
import { AgentRuntime, ToolBudget } from '../agent-core/runtime.js'
import { studyDay, inbox, makeMark, type StudyFacts } from '../agent-core/reminders.js'
import type { RunSummary } from '../../shared/agent-center.js'

test('同轮跨模型共享工具额度，不执行未知、超额或已取消调用', () => {
  const budget = new ToolBudget()
  const allowed = new Set(['inspect'])
  let calls = 0
  const exec = () => ++calls
  assert.equal(budget.invoke('unknown', allowed, undefined, exec).ok, false)
  assert.equal(budget.invoke('inspect', allowed, AbortSignal.abort(), exec).ok, false)
  for (let i = 0; i < 24; i++) assert.ok(budget.invoke('inspect', allowed, undefined, exec).ok)
  assert.equal(budget.invoke('inspect', allowed, undefined, exec).ok, false)
  assert.equal(calls, 24)
})

test('运行时：分阶段记录，工具轨迹有界，成功与失败各结算一次', async () => {
  const runtime = new AgentRuntime()
  const saved: RunSummary[] = []
  await runtime.execute('a', 'tutor', 500, async run => {
    for (let i = 0; i < 30; i++) {
      run.observe('tool_start')
      run.observe('tool_end')
    }
    run.observe('text_delta')
    run.observe('done')
    assert.equal(runtime.cancel('a', run.summary.id), false)
    return true
  }, s => saved.push(s))
  assert.equal(saved[0].toolCalls, 30)
  assert.equal(saved[0].steps.length, 16)
  assert.equal(saved[0].stage, 'answering')
  await assert.rejects(runtime.execute('a', 'agent', 500, async () => { throw Error('failure') }, s => saved.push(s)))
  assert.deepEqual(saved.map(s => s.status), ['completed', 'failed'])
  assert.deepEqual(runtime.list('a'), [])
})

test('中止/超时/停机：只有本人能取消，执行器退出前保留停止状态', async () => {
  for (const cause of ['cancel', 'timeout', 'shutdown']) {
    const runtime = new AgentRuntime()
    const saved: RunSummary[] = []
    const task = runtime.execute('a', 'tutor', cause === 'timeout' ? 20 : 500, async run => {
      await once(run.signal, 'abort')
      run.observe('done')
      assert.equal(runtime.list('a')[0].status, 'stopping')
      return false
    }, s => saved.push(s))
    const id = runtime.list('a')[0].id
    assert.equal(runtime.cancel('b', id), false)
    assert.deepEqual(runtime.list('b'), [])
    if (cause === 'shutdown') runtime.shutdown()
    else if (cause === 'timeout') await delay(40)
    else assert.equal(runtime.cancel('a', id), true)
    assert.equal(runtime.cancel('a', id), false)
    await task
    if (cause === 'shutdown') {
      await runtime.shutdown()
      await assert.rejects(runtime.execute('a', 'agent', 100, async () => true, () => {}), /draining/)
    }
    assert.deepEqual(saved.map(s => s.status), [cause === 'timeout' ? 'timeout' : 'cancelled'])
  }
})

test('按上海日期去重，稍后提醒、跨天重置、目标和到期状态变化', () => {
  const now = Date.parse('2026-02-10T10:00:00+08:00')
  const day = studyDay(now)
  const facts: StudyFacts = { dailyGoal: 5, due: 3, repeat: { subject: '数学', mistakes: 2 },
    days: [day, '2026-02-09', '2026-02-06'].map(day => ({ day, graded: 5, correct: 4 })) }
  const start = inbox(now, [], () => facts)
  assert.deepEqual(start.events.map(e => e.kind), ['repeat', 'due', 'progress', 'weekly'])
  assert.match(start.events[3].detail, /80%/)
  const key = start.events[0].key
  const mark = makeMark({ key, action: 'later' }, now)!
  const hidden = inbox(now, [mark], () => facts)
  assert.equal(hidden.wakeAt, now + 3600000)
  assert.equal(hidden.events.length, 3)
  assert.deepEqual(inbox(hidden.wakeAt!, [mark], () => facts), start)
  const midnight = Date.parse('2026-02-10T16:00:00Z')
  assert.equal(studyDay(midnight), '2026-02-11')
  assert.equal(makeMark({ key, action: 'read' }, midnight), null)
  assert.ok(inbox(midnight, [mark], () => facts).events.some(e => e.kind === 'daily'))
  assert.deepEqual(inbox(now, [makeMark({ enabled: false }, now)!], () => { throw Error('关闭后不应查询学情') }),
    { enabled: false, events: [] })
})

test('并发限制：连接断开后仍保留执行名额，处理器退出后才释放', async t => {
  const app = express()
  const gate = createChatGate(2, 1)
  let release!: () => void
  const blocked = new Promise<void>(resolve => { release = resolve })
  app.get('/slot', gate(async (_req, res) => {
    res.end('ok')
    await blocked
  }))
  const server = app.listen(0, '127.0.0.1')
  t.after(() => { release(); server.close(); server.closeAllConnections() })
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address === 'object')
  const url = 'http://127.0.0.1:' + address.port + '/slot'
  assert.equal(await (await fetch(url)).text(), 'ok')
  const busy = await fetch(url)
  assert.equal(busy.status, 429)
  assert.equal(busy.headers.get('retry-after'), '3')
  release()
  assert.equal((await fetch(url)).status, 200)
})

test('真实 HTTP、认证和读写 Worker：任务取消、历史上限、错题提醒及账号隔离', { timeout: 30000 }, async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'coreforge-runtime-'))
  const env = {
    KNOWLEDGE_VIZ_CONFIG_PATH: path.join(root, 'config.json'), KNOWLEDGE_VIZ_DATA_DIR: root,
    COREFORGE_AUTH_REQUIRED: 'true',
  }
  const before = Object.keys(env).map(key => [key, process.env[key]] as const)
  Object.assign(process.env, env)
  fs.writeFileSync(env.KNOWLEDGE_VIZ_CONFIG_PATH, JSON.stringify({ vaultPath: root, ai: { disabled: true, apiKey: 'offline-test' } }))
  const { centerDb } = await import('../db/center.js')
  const { database } = await import('../context.js')
  const { authenticate } = await import('../middleware/auth.js')
  const { agentCenterRouter } = await import('../routes/agent-center.js')
  const { withAgent } = await import('../agent-core/http.js')
  const app = express().use(express.json(), authenticate, agentCenterRouter)
  let aborted = false
  app.post('/stream', withAgent('tutor', async (_req, res, run) => {
    res.setHeader('Content-Type', 'text/event-stream')
    res.flushHeaders()
    run.stage('reasoning')
    await once(run.signal, 'abort')
    aborted = true
  }))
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
  const address = server.address()
  assert.ok(address && typeof address === 'object')
  function session(id: string) {
    const token = randomUUID()
    const now = new Date().toISOString()
    database.insertUser({ id, username: id, displayName: id, role: 'student', points: 10, salt: '', passwordHash: '', createdAt: now, updatedAt: now })
    database.insertSession({ token, userId: id, createdAt: now, expiresAt: new Date(Date.now() + 3600000).toISOString() })
    return token
  }
  const a = session('one')
  const b = session('two')
  const base = 'http://127.0.0.1:' + address.port
  const request = (token: string, url: string, data?: object) => fetch(base + url, {
    method: data ? 'POST' : 'GET', signal: AbortSignal.timeout(10000),
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  })
  async function get(token: string, name = 'inbox') {
    const r = await request(token, '/agent-center/' + name)
    assert.equal(r.status, 200)
    assert.match(r.headers.get('cache-control')!, /no-store/)
    return await r.json() as any
  }
  const url = '/agent-center/inbox'
  assert.equal((await request('bad', url)).status, 401)
  assert.equal((await request(a, url, { enabled: false, userId: 'two' })).status, 400)
  process.env.COREFORGE_AUTH_REQUIRED = 'false'
  const local = await get('')
  assert.deepEqual(local.events.map((e: any) => e.kind), ['daily'])
  await request('', url, { enabled: false })
  assert.equal((await get('')).enabled, false)
  assert.equal((await get(a)).enabled, true)
  process.env.COREFORGE_AUTH_REQUIRED = 'true'

  const now = new Date().toISOString()
  database.upsertErrorQuestion({
    id: 'err-q', userId: 'one', subject: '数学', domain: 'math', chapter: '', syllabusId: '',
    question: '矩阵的秩如何判断？', optionsJson: '{}', userAnswer: 'B', correctAnswer: 'A', explanation: '',
    errorType: '', difficulty: '', sourceNote: '', status: 'active', createdAt: now, updatedAt: now,
  })
  const submit = (correct: boolean) => database.insertQuizRecord({
    id: randomUUID(), userId: 'one', mode: 'practice', timeTaken: 10, domain: 'math',
    totalQuestions: 1, correctCount: Number(correct), wrongCount: Number(!correct), score: 0, createdAt: now,
    detailsJson: JSON.stringify({ answers: { q: correct ? 'A' : 'B' }, questions: [{ id: 'q', isCorrect: correct }] }),
  })
  submit(false)
  submit(false)
  const first = await get(a)
  assert.equal(first.events.filter((e: any) => e.kind === 'repeat').length, 1)
  assert.ok(first.events.some((e: any) => e.kind === 'due'))
  assert.ok(first.events.some((e: any) => e.kind === 'daily' && e.title.includes('2 / 20')))
  const key = first.events[0].key
  assert.ok(!(await get(b)).events.some((e: any) => e.kind === 'repeat'))
  assert.equal((await request(a, url, { key, action: 'read' })).status, 200)
  assert.equal((await get(a)).events[0].read, true)
  submit(true)
  assert.ok(!(await get(a)).events.some((e: any) => e.kind === 'repeat'))
  submit(false)
  assert.ok((await get(a)).events.some((e: any) => e.kind === 'repeat'))
  await request(a, url, { key, action: 'dismiss' })
  assert.ok(!(await get(a)).events.some((e: any) => e.key === key))
  await request(a, url, { enabled: false })
  assert.equal((await get(a)).enabled, false)
  assert.equal((await get(b)).enabled, true)
  const stream = await request(a, '/stream', {})
  const id = stream.headers.get('x-agent-run-id')
  assert.ok(id)
  assert.equal((await get(a, 'runs')).active[0].id, id)
  assert.deepEqual((await get(b, 'runs')).active, [])
  const cancel = '/agent-center/runs/' + id + '/cancel'
  assert.equal((await request(b, cancel, {})).status, 404)
  assert.equal((await request(a, cancel, {})).status, 200)
  assert.match(await stream.text(), /任务已取消/)
  assert.equal(aborted, true)
  // A write-queue barrier ensures the asynchronous terminal summary has committed.
  await request(a, url, { enabled: true })
  const run = (await get(a, 'runs')).recent[0]
  assert.equal(run.status, 'cancelled')
  assert.equal(run.id, id)
  for (let i = 0; i < 25; i++) await centerDb.run({ type: 'saveRun', userId: 'one', summary: { ...run, id: String(i), ended: run.ended + i + 1 } })
  const recent = (await get(a, 'runs')).recent
  assert.equal(recent.length, 24)
  assert.equal(recent[0].id, '24')
  assert.deepEqual((await get(b, 'runs')).recent, [])
})

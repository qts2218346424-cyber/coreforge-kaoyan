import { DatabaseSync } from 'node:sqlite'
import { parentPort, workerData } from 'node:worker_threads'
import { inbox, makeMark, studyDay, type Mark, type StudyFacts } from '../agent-core/reminders.js'
import type { Task } from './center.js'

const db = new DatabaseSync(workerData.file)
db.exec('PRAGMA busy_timeout = 2000')
const port = parentPort!

// Newest first. Only count one graded, answered attempt per question per
// submission. A later correct attempt supersedes a repeat-error reminder.
function repeated(userId: string) {
  const records = db.prepare(`SELECT CASE WHEN length(CAST(details_json AS BLOB)) <= 131072
      THEN details_json END AS details FROM quiz_records WHERE user_id = ?
      ORDER BY created_at DESC, rowid DESC LIMIT 12`).all(userId)
  const mistakes = new Map<string, number>()
  for (const row of records) {
    if (typeof row.details !== 'string') continue
    try {
      const { questions, answers } = JSON.parse(row.details)
      if (!Array.isArray(questions) || !answers) continue
      const seen = new Set<string>()
      for (const q of questions) {
        if (typeof q?.id !== 'string' || typeof q.isCorrect !== 'boolean' || q.pendingSelfEval ||
          !Object.hasOwn(answers, q.id) || !String(answers[q.id] ?? '').trim()) continue
        const id = q.id.startsWith('err-') ? q.id : 'err-' + q.id
        if (seen.has(id)) continue
        seen.add(id)
        if (!mistakes.has(id)) mistakes.set(id, q.isCorrect ? -1 : 0)
        const count = mistakes.get(id)!
        if (count >= 0 && !q.isCorrect) mistakes.set(id, count + 1)
      }
    } catch { /* Ignore incomplete legacy submissions. */ }
  }
  const find = db.prepare("SELECT subject FROM error_questions WHERE user_id = ? AND id = ? AND status = 'active'")
  for (const [id, count] of [...mistakes].sort((a, b) => b[1] - a[1])) {
    if (count < 2) break
    const row = find.get(userId, id)
    if (row) return { subject: String(row.subject || '综合').slice(0, 60), mistakes: count }
  }
}

function facts(userId: string, now: number): StudyFacts {
  const today = studyDay(now)
  const since = new Date(Date.parse(today + 'T00:00:00+08:00') - 6 * 86400000).toISOString()
  const goal = db.prepare('SELECT daily_question_goal FROM study_goals WHERE user_id = ?').get(userId)
  const days = db.prepare(`SELECT date(created_at, '+8 hours') AS day,
    sum(correct_count + wrong_count) AS graded, sum(correct_count) AS correct
    FROM quiz_records WHERE user_id = ? AND created_at >= ? GROUP BY day`).all(userId, since)
  const due = db.prepare(`SELECT count(*) AS total FROM error_questions e
    LEFT JOIN sm2_flashcards s ON e.id = s.card_id AND e.user_id = s.user_id
    WHERE e.user_id = ? AND e.status = 'active' AND (s.next_review_at IS NULL OR substr(s.next_review_at,1,10) <= ?)`)
    .get(userId, today)
  return {
    dailyGoal: Number(goal?.daily_question_goal ?? 20),
    days: days.map(row => ({
      day: String(row.day), graded: Number(row.graded), correct: Number(row.correct),
    })),
    due: Number(due?.total),
    repeat: repeated(userId),
  }
}

function perform(task: Task) {
  const { userId } = task
  const now = Date.now()
  switch (task.type) {
    case 'inbox': {
      const marks = db.prepare('SELECT kind, day, action, until_ms AS untilMs FROM coach_marks WHERE user_id = ?')
        .all(userId) as unknown as Mark[]
      return inbox(now, marks, () => facts(userId, now))
    }
    case 'markCoach': {
      const mark = makeMark(task.change, now)
      if (!mark) return false
      db.prepare(`INSERT INTO coach_marks(user_id, kind, day, action, until_ms) VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(user_id, kind) DO UPDATE SET day=excluded.day, action=excluded.action, until_ms=excluded.until_ms`)
        .run(userId, mark.kind, mark.day, mark.action, mark.untilMs)
      return true
    }
    case 'saveRun': {
      const { summary } = task
      db.prepare('INSERT OR IGNORE INTO agent_runs(user_id, id, ended, summary) VALUES (?, ?, ?, ?)')
        .run(userId, summary.id, summary.ended!, JSON.stringify(summary))
      db.prepare(`DELETE FROM agent_runs WHERE rowid IN (
        SELECT rowid FROM agent_runs WHERE user_id = ? ORDER BY ended DESC, rowid DESC LIMIT -1 OFFSET 24
      )`).run(userId)
      return
    }
    case 'recentRuns':
      return db.prepare('SELECT summary FROM agent_runs WHERE user_id = ? ORDER BY ended DESC, rowid DESC LIMIT 24')
        .all(userId).map(r => JSON.parse(String(r.summary)))
  }
}

port.on('message', (message: { id: number; task: Task } | null) => {
  if (!message) { db.close(); port.close(); return }
  const { id, task } = message
  try {
    db.exec(task.type === 'saveRun' || task.type === 'markCoach' ? 'BEGIN IMMEDIATE' : 'BEGIN')
    const result = perform(task)
    db.exec('COMMIT')
    port.postMessage({ id, result })
  } catch {
    if (db.isTransaction) db.exec('ROLLBACK')
    port.postMessage({ id, error: true })
  }
})

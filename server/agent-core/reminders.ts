import type { Inbox, Reminder, ReminderAction, ReminderKind } from '../../shared/agent-center.js'

export interface Mark {
  kind: ReminderKind | 'switch'
  day: string
  action: ReminderAction | 'on' | 'off'
  untilMs: number
}
export type InboxChange = { enabled: boolean } | { key: string; action: ReminderAction }

const DAY = 86400000
export function studyDay(now: number) {
  return new Date(now + 8 * 3600000).toISOString().slice(0, 10)
}

export function makeMark(change: InboxChange, now: number): Mark | null {
  if ('enabled' in change) return { kind: 'switch', day: '', action: change.enabled ? 'on' : 'off', untilMs: 0 }
  const [day, kind] = change.key.split(':')
  if (day !== studyDay(now)) return null // yesterday's drawer must not dismiss today's reminder
  return { kind: kind as ReminderKind, day, action: change.action, untilMs: change.action === 'later' ? now + 3600000 : 0 }
}

interface DayStats { day: string; graded: number; correct: number }
export interface StudyFacts {
  dailyGoal: number
  days: DayStats[]
  due: number
  repeat?: { subject: string; mistakes: number }
}

// Project committed learning data into a daily inbox. Re-opening, refreshing or
// receiving the same event twice produces one item per (owner, day, kind).
export function inbox(now: number, marks: Mark[], facts: () => StudyFacts): Inbox {
  const today = studyDay(now)
  if (marks.some(m => m.kind === 'switch' && m.action === 'off')) return { enabled: false, events: [] }
  const { dailyGoal, days, due, repeat } = facts()
  const result: Inbox = { enabled: true, events: [] }
  const add = (kind: ReminderKind, title: string, detail: string, route: Reminder['route'], action: string) => {
    const mark = marks.find(m => m.kind === kind && m.day === today)
    if (mark?.action === 'dismiss') return
    if (mark?.action === 'later' && mark.untilMs > now) {
      result.wakeAt = Math.min(result.wakeAt ?? Infinity, mark.untilMs)
      return
    }
    result.events.push({ key: today + ':' + kind, kind, title, detail, route, action, read: mark?.action === 'read' })
  }

  const graded = days.find(d => d.day === today)?.graded ?? 0
  if (repeat) add('repeat', repeat.subject + ' · 同题反复出错',
    '最近 12 份答卷里，有一道未掌握的题已错 ' + repeat.mistakes + ' 次。先对比易混条件，再独立重做。', '/quiz?tab=errors', '复盘错题')
  if (due) add('due', due + ' 道错题到期', '先遮住解析尝试回忆。完成重练后，到期数量会随复习记录更新。', '/quiz?tab=errors', '开始复习')
  if (dailyGoal > 0 && graded >= dailyGoal) {
    add('progress', '今日练习目标已达成', '今日已判分 ' + graded + ' 题。建议暂停加量，回顾今天的错误。', '/study?tab=progress', '查看进度')
  } else if (dailyGoal > 0) {
    const remaining = dailyGoal - graded
    add('daily', '今日练习 · ' + graded + ' / ' + dailyGoal + ' 题',
      (due || repeat ? '优先复盘错题。' : '') + '距目标还差 ' + remaining + ' 题，下一组建议练 ' + Math.min(remaining, 10) + ' 题。', '/quiz', '去练习')
  }
  const week = days.filter(d => d.day >= studyDay(now - DAY * 6) && d.day <= today && d.graded > 0)
  if (week.length >= 3) {
    const total = week.reduce((n, d) => n + d.graded, 0)
    const correct = week.reduce((n, d) => n + d.correct, 0)
    add('weekly', '近七天 · 练习 ' + week.length + ' 天',
      '共判分 ' + total + ' 题，答对 ' + correct + ' 题，正确率 ' + Math.round(correct / total * 100) + '%。', '/study?tab=progress', '回顾趋势')
  }
  return result
}

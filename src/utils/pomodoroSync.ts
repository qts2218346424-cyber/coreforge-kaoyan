// ─── 全局番茄钟同频同步管理器 ──────────────────────────────────────────
// 联通奶龙桌面伴学小挂件与番茄钟专页，实现双向同频计时与状态联动

export interface PomodoroSyncState {
  isRunning: boolean
  timeLeft: number
  totalDuration: number
  mode: 'focus' | 'shortBreak' | 'longBreak'
  timerType?: 'countdown' | 'stopwatch'
  elapsed?: number
  timestamp: number
}

const STORAGE_KEY = 'coreforge_pomodoro_sync_state'
const EVENT_NAME = 'coreforge_pomodoro_sync'

export function getPomodoroSyncState(): PomodoroSyncState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      const timerType: 'countdown' | 'stopwatch' =
        parsed.timerType === 'stopwatch' ? 'stopwatch' : 'countdown'
      const elapsedSec =
        parsed.isRunning && parsed.timestamp
          ? Math.max(0, Math.floor((Date.now() - parsed.timestamp) / 1000))
          : 0

      if (timerType === 'stopwatch') {
        parsed.elapsed = Math.max(0, Number(parsed.elapsed) || 0) + elapsedSec
      } else {
        parsed.elapsed = Math.max(0, Number(parsed.elapsed) || 0)
        // 若正在运行，结合时间戳补齐离线经过的时间
        if (elapsedSec > 0) {
          parsed.timeLeft = Math.max(0, parsed.timeLeft - elapsedSec)
          if (parsed.timeLeft === 0) {
            parsed.isRunning = false
          }
        }
      }
      parsed.timerType = timerType
      return parsed
    }
  } catch {}

  return {
    isRunning: false,
    timeLeft: 25 * 60,
    totalDuration: 25 * 60,
    mode: 'focus',
    timerType: 'countdown',
    elapsed: 0,
    timestamp: Date.now()
  }
}

export function setPomodoroSyncState(state: Partial<PomodoroSyncState>) {
  try {
    const current = getPomodoroSyncState()
    const next: PomodoroSyncState = {
      ...current,
      ...state,
      timestamp: Date.now()
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }))
  } catch {}
}

export function onPomodoroSync(callback: (state: PomodoroSyncState) => void): () => void {
  const handler = (e: any) => {
    if (e.detail) {
      callback(e.detail)
    }
  }
  const storageHandler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        callback(JSON.parse(e.newValue))
      } catch {}
    }
  }

  window.addEventListener(EVENT_NAME, handler)
  window.addEventListener('storage', storageHandler)

  return () => {
    window.removeEventListener(EVENT_NAME, handler)
    window.removeEventListener('storage', storageHandler)
  }
}

// ─── 每日番茄专注统计持久化 ──────────────────────────────────────────────
export interface DailyPomodoroStats {
  date: string
  count: number
  minutes: number
}

const DAILY_STATS_KEY = 'coreforge_pomodoro_daily_v1'
const DAILY_STATS_EVENT = 'coreforge_pomodoro_daily_updated'

function getTodayKey(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getDailyPomodoroStats(): DailyPomodoroStats {
  const today = getTodayKey()
  try {
    const raw = localStorage.getItem(DAILY_STATS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DailyPomodoroStats
      if (parsed && parsed.date === today) {
        return {
          date: today,
          count: Math.max(0, Number(parsed.count) || 0),
          minutes: Math.max(0, Number(parsed.minutes) || 0),
        }
      }
    }
  } catch {}
  return { date: today, count: 0, minutes: 0 }
}

export function saveDailyPomodoroStats(count: number, minutes: number): void {
  const next: DailyPomodoroStats = {
    date: getTodayKey(),
    count: Math.max(0, count),
    minutes: Math.max(0, minutes),
  }
  try {
    localStorage.setItem(DAILY_STATS_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(DAILY_STATS_EVENT, { detail: next }))
  } catch {}
}

export function onDailyPomodoroStatsUpdate(cb: (stats: DailyPomodoroStats) => void): () => void {
  const handler = (e: Event) => {
    const detail = (e as CustomEvent<DailyPomodoroStats>).detail
    if (detail) cb(detail)
  }
  window.addEventListener(DAILY_STATS_EVENT, handler)
  return () => window.removeEventListener(DAILY_STATS_EVENT, handler)
}

// ─── 今日在站学习总时长持久化（活跃计时 + 每日番茄专注联动） ──────────────────
const DAILY_STUDY_KEY = 'coreforge_daily_study_seconds_v1'
const DAILY_STUDY_EVENT = 'coreforge_daily_study_updated'

interface DailyStudyRecord {
  date: string
  seconds: number
}

function getStoredDailyStudySeconds(): number {
  const today = getTodayKey()
  try {
    const raw = localStorage.getItem(DAILY_STUDY_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DailyStudyRecord
      if (parsed && parsed.date === today) {
        return Math.max(0, Math.floor(Number(parsed.seconds) || 0))
      }
    }
  } catch {}
  return 0
}

export function getDailyStudySeconds(): number {
  const stored = getStoredDailyStudySeconds()
  const stats = getDailyPomodoroStats()
  return Math.max(stored, Math.floor(stats.minutes * 60))
}

export function addDailyStudySeconds(deltaSeconds: number): number {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
    return getDailyStudySeconds()
  }
  const today = getTodayKey()
  const nextSeconds = Math.floor(getDailyStudySeconds() + deltaSeconds)
  const record: DailyStudyRecord = {
    date: today,
    seconds: nextSeconds,
  }
  try {
    localStorage.setItem(DAILY_STUDY_KEY, JSON.stringify(record))
    window.dispatchEvent(new CustomEvent(DAILY_STUDY_EVENT, { detail: record }))
  } catch {}
  return nextSeconds
}

export function onDailyStudyUpdate(cb: (seconds: number) => void): () => void {
  const notify = () => cb(getDailyStudySeconds())
  const storageHandler = (e: StorageEvent) => {
    if (e.key === DAILY_STUDY_KEY || e.key === DAILY_STATS_KEY) {
      notify()
    }
  }
  window.addEventListener(DAILY_STUDY_EVENT, notify)
  window.addEventListener(DAILY_STATS_EVENT, notify)
  window.addEventListener('storage', storageHandler)
  return () => {
    window.removeEventListener(DAILY_STUDY_EVENT, notify)
    window.removeEventListener(DAILY_STATS_EVENT, notify)
    window.removeEventListener('storage', storageHandler)
  }
}

export function formatStudyDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const totalMinutes = Math.floor(safe / 60)
  if (totalMinutes < 60) {
    return `${totalMinutes}m`
  }
  const hours = Math.floor(totalMinutes / 60)
  const remainMinutes = totalMinutes % 60
  return remainMinutes > 0 ? `${hours}h ${remainMinutes}m` : `${hours}h`
}

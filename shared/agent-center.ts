export type AgentKind = 'tutor' | 'agent' | 'chat'
export type RunStage = 'starting' | 'retrieving' | 'reasoning' | 'tools' | 'answering'
export type RunStatus = 'running' | 'stopping' | 'completed' | 'failed' | 'cancelled' | 'timeout'
export interface RunSummary {
  id: string
  kind: AgentKind
  started: number
  ended?: number
  status: RunStatus
  stage: RunStage
  toolCalls: number
  steps: { stage: RunStage; at: number }[]
}
export const reminderKinds = ['daily', 'due', 'repeat', 'progress', 'weekly'] as const
export type ReminderKind = typeof reminderKinds[number]
export type ReminderAction = 'read' | 'dismiss' | 'later'
export interface Reminder {
  key: string
  kind: ReminderKind
  title: string
  detail: string
  route: '/quiz' | '/quiz?tab=errors' | '/study?tab=progress'
  action: string
  read: boolean
}
export interface Inbox {
  enabled: boolean
  events: Reminder[]
  wakeAt?: number
}

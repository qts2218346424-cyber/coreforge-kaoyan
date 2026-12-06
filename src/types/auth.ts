export type UserRole = 'admin' | 'editor' | 'student'

export type MathTrack = 'math_1' | 'math_2' | 'math_3' | 'none'
export type EnglishTrack = 'english_1' | 'english_2' | 'none'
export type PoliticsTrack = 'politics' | 'none'
export type MajorTrack = 'cs_408' | 'custom' | 'none'
export type ExamProfilePresetId = 'cs_academic' | 'cs_pro' | 'engineering' | 'economics' | 'humanities' | 'custom'
export type StudyStageLevel = 'foundation' | 'reinforcement' | 'sprint' | 'retake'

export interface ExamProfile {
  presetId?: ExamProfilePresetId
  math: MathTrack
  english: EnglishTrack
  politics: PoliticsTrack
  major: MajorTrack
  customMajorSubjects?: string[]
  examYear?: number
  stage?: StudyStageLevel
  configured: boolean
  updatedAt?: string
}

export interface UserProfile {
  id: string
  username: string
  displayName: string
  role: UserRole
  points?: number
  recoveryCode?: string
  lastCheckinAt?: string
  examProfile?: ExamProfile | null
  createdAt?: string
  updatedAt?: string
}

export interface AuthStatusResponse {
  initialized: boolean
  userCount: number
  currentUser: UserProfile | null
  isLocalMode?: boolean
  authRequired?: boolean
}

export interface LoginResponse {
  message: string
  token: string
  expiresAt: string
  user: UserProfile
}

export interface UserPermissions {
  canWriteVault: boolean
  canManageSettings: boolean
  canManageUsers: boolean
  isReadOnly: boolean
}

export type PointLogType =
  | 'checkin'
  | 'chat_deduct'
  | 'admin_grant'
  | 'admin_deduct'
  | 'initial_grant'
  | 'coupon_redeem'
  | 'recharge'

export interface PointLogItem {
  id: string
  userId: string
  type: PointLogType
  amount: number
  balanceAfter: number
  remark?: string
  operatorId?: string
  createdAt: string
}

export interface UserPointsInfo {
  points: number
  lastCheckinAt?: string
  canCheckinToday: boolean
  logs: PointLogItem[]
}

export interface CheckinResult {
  success: boolean
  points: number
  earned: number
  message: string
  lastCheckinAt: string
}

export interface AdminGrantResult {
  success: boolean
  points: number
  delta: number
  message?: string
}

export interface CouponCodeItem {
  code: string
  points: number
  maxUses: number
  usedCount: number
  expiresAt?: string
  description?: string
  createdBy?: string
  createdAt: string
}

export interface RedeemCouponResult {
  success: boolean
  points: number
  earned: number
  message: string
}

export interface RechargeResult {
  success: boolean
  points: number
  recharged: number
  message: string
}

export interface SecurityQuestionResponse {
  username: string
  hasSecurityQuestion: boolean
  securityQuestion: string | null
  hasRecoveryCode: boolean
  message?: string
}

export interface ResetPasswordPayload {
  username: string
  answer?: string
  recoveryCode?: string
  newPassword: string
}

export interface ResetPasswordResponse {
  message: string
  newRecoveryCode?: string
}

export interface SecuritySettingsResponse {
  username: string
  hasSecurityQuestion: boolean
  securityQuestion: string | null
  recoveryCode: string | null
  isDemo?: boolean
}

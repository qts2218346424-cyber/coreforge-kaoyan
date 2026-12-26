export type CognitiveDomain = 'cs_408' | 'math' | 'english' | 'politics'

export type MemoryLayerId = 'working' | 'session' | 'episodic' | 'semantic' | 'profile'

export type CognitiveIntent =
  | 'review_errors'
  | 'study_plan'
  | 'concept_qa'
  | 'practice_drill'
  | 'cross_subject'

export type TeachingStrategyId =
  | 'step_breakdown'
  | 'contrast_matrix'
  | 'variant_transfer'
  | 'error_forensics'
  | 'feynman_check'
  | 'timed_sprint'

export interface StrategyDefinition {
  id: TeachingStrategyId
  name: string
  summary: string
  bestFor: string
  promptRule: string
}

export type SpecialistRoleId =
  | 'head_coach'
  | 'math_tutor'
  | 'cs408_tutor'
  | 'english_tutor'
  | 'politics_tutor'
  | 'review_analyst'

export type CollaborationMode =
  | 'single_specialist'
  | 'coach_specialist_review'
  | 'multi_specialist_panel'

export type CollaborationPreference = 'auto' | 'team' | 'off'

export interface WorkingMemory {
  task: string
  intent: CognitiveIntent
  domains: CognitiveDomain[]
  primaryDomain: CognitiveDomain
  keywords: string[]
  activeNoteTitle?: string
  activeStrategy?: TeachingStrategyId
  selectedRoles: SpecialistRoleId[]
  assembledAt: string
}

export interface SessionMemoryRecord {
  sessionId: string
  projectId?: string
  summary: string
  topics: string[]
  openQuestions: string[]
  turnCount: number
  lastStrategy?: TeachingStrategyId
  updatedAt: string
}

export type EpisodicMemoryKind =
  | 'quiz_mistake'
  | 'quiz_recovery'
  | 'coaching_turn'
  | 'sm2_review'
  | 'plan_evolution'

export type MemoryOutcome = 'positive' | 'negative' | 'neutral'

export interface EpisodicMemoryRecord {
  id: string
  domain: CognitiveDomain
  subject: string
  topic: string
  kind: EpisodicMemoryKind
  summary: string
  outcome: MemoryOutcome
  strategy?: TeachingStrategyId
  quizId?: string
  questionId?: string
  scoreDelta?: number
  createdAt: string
}

export interface SemanticMemoryFact {
  id: string
  category: 'weak_point' | 'mastered' | 'preference' | 'exam_fact'
  subject: string
  statement: string
  confidence: number
  validFrom: string
}

export interface WeakMasteryNodeSummary {
  syllabusId: string
  subject: string
  topic: string
  score: number
  wrongCount: number
}

export interface CitedNoteSummary {
  title: string
  path: string
  excerpt: string
  tags: string[]
}

export interface SemanticMemoryDigest {
  activeFacts: SemanticMemoryFact[]
  weakMasteryNodes: WeakMasteryNodeSummary[]
  citedNotes: CitedNoteSummary[]
}

export interface SubjectProfileStats {
  attempted: number
  accuracy: number | null
  activeErrors: number
  preferredStrategy?: TeachingStrategyId
}

export interface LongTermLearningProfile {
  userId: string
  version: number
  targetExam: string
  targetSchool: string
  currentStage: string
  pacePreference: 'concise' | 'balanced' | 'detailed'
  learningStyle: string
  subjectStats: Record<CognitiveDomain, SubjectProfileStats>
  dominantErrorTypes: Array<{ type: string; count: number }>
  retentionRate: number | null
  studyDays7d: number
  updatedAt: string
}

export interface FiveLayerMemorySnapshot {
  working: WorkingMemory
  session: SessionMemoryRecord | null
  episodic: EpisodicMemoryRecord[]
  semantic: SemanticMemoryDigest
  profile: LongTermLearningProfile
}

export interface MemoryLayerStatus {
  id: MemoryLayerId
  name: string
  subtitle: string
  count: number
  status: 'active' | 'ready' | 'empty'
}

export interface MemoryOverview {
  layers: MemoryLayerStatus[]
  working: WorkingMemory
  sessions: SessionMemoryRecord[]
  episodes: EpisodicMemoryRecord[]
  semantic: SemanticMemoryDigest
  profile: LongTermLearningProfile
  updatedAt: string
}

export interface RoleCatalogItem {
  id: SpecialistRoleId
  name: string
  title: string
  domain: string
  focus: string
  icon: string
}

export interface CollaborationAssignment {
  role: SpecialistRoleId
  responsibility: string
  priority: 'lead' | 'support' | 'audit'
}

export interface CollaborationMemorySummary {
  workingTokens: number
  sessionTurns: number
  episodicHits: number
  semanticHits: number
  profileVersion: number
}

export interface CollaborationPlan {
  planId: string
  mode: CollaborationMode
  intent: CognitiveIntent
  leadRole: SpecialistRoleId
  participants: SpecialistRoleId[]
  assignments: CollaborationAssignment[]
  strategy: TeachingStrategyId
  strategyLabel: string
  strategyReason: string
  memorySummary: CollaborationMemorySummary
}

export interface AgentContribution {
  role: SpecialistRoleId
  name: string
  title: string
  mode: 'llm' | 'rule'
  content: string
  checkpoints?: string[]
  generatedAt: string
}

export interface CollaborationNextAction {
  label: string
  route: string
  minutes?: number
}

export interface CollaborationReport {
  plan: CollaborationPlan
  contributions: AgentContribution[]
  synthesis: string
  nextActions: CollaborationNextAction[]
}

export interface StrategyEffectivenessRow {
  domain: CognitiveDomain
  strategy: TeachingStrategyId
  trials: number
  successes: number
  recoveryRate: number
  avgScoreDelta: number
  retentionRate: number
  effectivenessScore: number
  confidence: number
  weight: number
  updatedAt: string
}

export interface StrategyInterventionSummary {
  id: string
  domain: CognitiveDomain
  subject: string
  topic: string
  strategy: TeachingStrategyId
  source: string
  evaluated: boolean
  outcome?: MemoryOutcome
  scoreDelta?: number
  createdAt: string
}

export interface EvolutionStrategyShift {
  domain: CognitiveDomain
  from?: TeachingStrategyId
  to: TeachingStrategyId
  reason: string
}

export interface EvolutionTaskDiff {
  id: string
  type: 'add' | 'adjust'
  badge: string
  title: string
  domain: CognitiveDomain | 'general'
  estimatedMinutes: number
  strategy: TeachingStrategyId
  reason: string
  route: string
  actionLabel: string
}

export type EvolutionProposalStatus = 'pending' | 'applied' | 'dismissed' | 'reverted'

export interface EvolutionProposal {
  id: string
  status: EvolutionProposalStatus
  triggerReason: string
  strategyShifts: EvolutionStrategyShift[]
  recommendedDailyHours: number
  recommendedQuestionGoal: number
  recommendedVocabGoal: number
  recommendedSubjectMinutes: Record<CognitiveDomain, number>
  taskDiffs: EvolutionTaskDiff[]
  createdAt: string
  appliedAt?: string
  revertedAt?: string
}

export interface EvolutionOverview {
  strategies: StrategyDefinition[]
  stats: StrategyEffectivenessRow[]
  recentInterventions: StrategyInterventionSummary[]
  proposals: EvolutionProposal[]
  summary: {
    totalEvaluated: number
    activePendingCount: number
    topStrategyByDomain: Record<string, { strategy: TeachingStrategyId; score: number; confidence: number }>
  }
}

export interface QuizEvolutionFeedback {
  evaluatedCount: number
  switchedDomains: CognitiveDomain[]
  summary: string
  pendingProposal?: {
    id: string
    triggerReason: string
    recommendedDailyHours: number
    taskCount: number
  } | null
}

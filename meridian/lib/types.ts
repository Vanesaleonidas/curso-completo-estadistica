// ============================================================
// Meridian — Domain Types
// Keep in sync with supabase/migrations/001_initial_schema.sql
// ============================================================

// -------------------------------------------------------
// Enums
// -------------------------------------------------------

export type CareerStateType =
  | 'INTERNAL_PLATEAU'      // Stuck optimizing inside the same structure
  | 'ROLE_RECONFIGURATION'  // Must redefine role before considering a move
  | 'PRE_MOVE_CLARITY'      // Wants to move but lacks direction
  | 'ACTIVE_TRANSITION'     // Already preparing a move

export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'skipped'

export type MilestonePriority = 'low' | 'medium' | 'high'

export type PlanStatus = 'active' | 'completed' | 'archived'

// -------------------------------------------------------
// Diagnostic (6 fixed questions for MVP)
// -------------------------------------------------------

export type TimelinePressure = 'low' | 'medium' | 'high' | 'urgent'

export interface DiagnosticAnswers {
  q1_current_role: string         // "What is your current role and how long have you been in it?"
  q2_biggest_challenge: string    // "What is your biggest professional challenge right now?"
  q3_desired_outcome: string      // "What would a successful career outcome look like in 12 months?"
  q4_timeline_pressure: TimelinePressure  // "How much pressure do you feel to make a change?"
  q5_energy_level: 1 | 2 | 3 | 4 | 5    // "How is your current energy level at work?"
  q6_clarity_level: 1 | 2 | 3 | 4 | 5   // "How clear are you on what you want next?"
}

// -------------------------------------------------------
// Database row types
// -------------------------------------------------------

export interface User {
  id: string
  email: string
  full_name: string | null
  created_at: string
  updated_at: string
}

export interface CareerState {
  id: string
  user_id: string
  state_type: CareerStateType
  diagnostic_answers: DiagnosticAnswers
  ai_summary: string | null
  is_active: boolean
  classified_at: string
}

export interface MonthlyPlan {
  id: string
  user_id: string
  career_state_id: string
  month_year: string       // format: 'YYYY-MM'
  focus_area: string
  primary_goal: string
  ai_rationale: string | null
  status: PlanStatus
  created_at: string
  updated_at: string
}

export interface Milestone {
  id: string
  plan_id: string
  user_id: string
  title: string
  description: string | null
  due_week: 1 | 2 | 3 | 4
  priority: MilestonePriority
  status: MilestoneStatus
  adapted: boolean
  created_at: string
  updated_at: string
}

export interface Checkin {
  id: string
  user_id: string
  plan_id: string
  week_number: 1 | 2 | 3 | 4
  mood_score: 1 | 2 | 3 | 4 | 5 | null
  progress_summary: string | null
  blockers: string | null
  wins: string | null
  completed_milestone_ids: string[]
  ai_feedback: string | null
  checked_in_at: string
}

// -------------------------------------------------------
// Joined / composed types
// -------------------------------------------------------

export interface MonthlyPlanWithMilestones extends MonthlyPlan {
  milestones: Milestone[]
}

export interface DashboardData {
  career_state: CareerState
  active_plan: MonthlyPlanWithMilestones | null
  latest_checkin: Checkin | null
}

// -------------------------------------------------------
// API request / response types
// -------------------------------------------------------

export interface AnalyzeStateRequest {
  diagnostic_answers: DiagnosticAnswers
}

export interface AnalyzeStateResponse {
  career_state: CareerState
}

export interface GeneratePlanRequest {
  career_state_id: string
  month_year: string           // 'YYYY-MM'
  available_hours_per_week: number
}

export interface GeneratePlanResponse {
  plan: MonthlyPlan
  milestones: Milestone[]
}

export interface AdaptPlanRequest {
  plan_id: string
  week_number: 1 | 2 | 3 | 4
  mood_score: 1 | 2 | 3 | 4 | 5
  progress_summary: string
  blockers: string
  wins: string
  completed_milestone_ids: string[]
}

export interface AdaptPlanResponse {
  checkin: Checkin
  updated_milestones: Milestone[]
  ai_feedback: string
}

// -------------------------------------------------------
// AI-structured output shapes (used in lib/ai/)
// -------------------------------------------------------

export interface AIClassificationOutput {
  state_type: CareerStateType
  ai_summary: string
}

export interface AIMilestone {
  title: string
  description: string
  due_week: 1 | 2 | 3 | 4
  priority: MilestonePriority
}

export interface AIPlanOutput {
  focus_area: string
  primary_goal: string
  ai_rationale: string
  milestones: AIMilestone[]
}

export interface AIAdaptOutput {
  ai_feedback: string
  updated_milestones: Array<{
    id: string
    title: string
    description: string
    due_week: 1 | 2 | 3 | 4
    priority: MilestonePriority
    status: MilestoneStatus
  }>
}

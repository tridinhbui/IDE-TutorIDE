export type Difficulty = 'easy' | 'medium' | 'hard'

export type Level = 1 | 2 | 3 | 4 | 5

export interface TestCase {
  input: string
  expected: string
  description?: string
}

export interface ValidationRule {
  type: 'file-exists' | 'contains' | 'pattern' | 'tag-exists' | 'element-count'
  target: string
  value?: string | number
  message: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  level: Level
  difficulty: Difficulty
  concepts: string[]
  estimatedMinutes: number
  problem: string
  starterCode: string
  solution: string
  hints: string[]
  tips: string[]
  testCases: TestCase[]
  validation: ValidationRule[]
}

export interface Module {
  id: string
  title: string
  description: string
  level: Level
  lessons: Lesson[]
}

export interface Step {
  id: string
  title: string
  description: string
  problem?: string
  objectives: string[]
  checklist: string[]
  hints: string[]
  tips?: string[]
  files: string[]
  validation: ValidationRule[]
  starterCode?: Record<string, string>
}

export interface Stage {
  id: string
  title: string
  description: string
  icon: string
  steps: Step[]
}

export interface Track {
  id: string
  title: string
  description: string
  icon: string
  stages: Stage[]
}

export interface StepProgress {
  stepId: string
  completed: boolean
  attempts: number
  lastAttempt?: Date
}

export interface ValidationResult {
  ruleIndex: number
  rule: ValidationRule
  passed: boolean
  message: string
}

export interface StepValidationState {
  stepId: string
  results: ValidationResult[]
  allPassed: boolean
  checkedAt: Date
}

export interface LearningProgress {
  trackId: string
  completedSteps: string[]
  currentStageId: string
  currentStepId: string
  stepProgress: Record<string, StepProgress>
}

// Guide TypeScript Interfaces

export interface Phase {
  id: 0 | 1 | 2 | 3 | 4
  title: string
  subtitle: string
  icon: string
  color: string
  description: string
}

export interface Prompt {
  id: string
  label: string
  command: string
  description: string
  phaseId: 0 | 1 | 2 | 3 | 4
  tool: 'Claude Code' | 'Cursor' | 'Gemini' | 'Browser'
}

export interface PhaseContent {
  introduction: string
  learningGoals: string[]
  tools: string[]
  keyTakeaways?: string[]
}

export interface GuideState {
  currentPhase: 0 | 1 | 2 | 3 | 4
  completedPhases: Set<number>
  expandedPhase: number | null
  promptsCopied: Set<string>
  visitedPhases: Set<number>
}

export interface GuideContextType {
  state: GuideState
  setCurrentPhase: (phase: 0 | 1 | 2 | 3 | 4) => void
  togglePhaseComplete: (phase: number) => void
  setExpandedPhase: (phase: number | null) => void
  markPromptCopied: (promptId: string) => void
  markPhaseVisited: (phase: number) => void
  resetProgress: () => void
}

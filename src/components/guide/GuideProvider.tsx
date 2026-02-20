'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { GuideState, GuideContextType } from '@/types/guide'

const GuideContext = createContext<GuideContextType | undefined>(undefined)

const STORAGE_KEY = 'humanlayer-guide-state'

function getInitialState(): GuideState {
  if (typeof window === 'undefined') {
    return {
      currentPhase: 0,
      completedPhases: new Set(),
      expandedPhase: 0,
      promptsCopied: new Set(),
      visitedPhases: new Set([0]),
    }
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        currentPhase: parsed.currentPhase || 0,
        completedPhases: new Set(parsed.completedPhases || []),
        expandedPhase: parsed.expandedPhase ?? 0,
        promptsCopied: new Set(parsed.promptsCopied || []),
        visitedPhases: new Set(parsed.visitedPhases || [0]),
      }
    }
  } catch (error) {
    console.error('Failed to load guide state from localStorage:', error)
  }

  return {
    currentPhase: 0,
    completedPhases: new Set(),
    expandedPhase: 0,
    promptsCopied: new Set(),
    visitedPhases: new Set([0]),
  }
}

function saveState(state: GuideState) {
  if (typeof window === 'undefined') return

  try {
    const serialized = {
      currentPhase: state.currentPhase,
      completedPhases: Array.from(state.completedPhases),
      expandedPhase: state.expandedPhase,
      promptsCopied: Array.from(state.promptsCopied),
      visitedPhases: Array.from(state.visitedPhases),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized))
  } catch (error) {
    console.error('Failed to save guide state to localStorage:', error)
  }
}

export function GuideProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuideState>(getInitialState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const setCurrentPhase = (phase: 0 | 1 | 2 | 3 | 4) => {
    setState(prev => ({
      ...prev,
      currentPhase: phase,
      visitedPhases: new Set([...prev.visitedPhases, phase]),
    }))
  }

  const togglePhaseComplete = (phase: number) => {
    setState(prev => {
      const newCompleted = new Set(prev.completedPhases)
      if (newCompleted.has(phase)) {
        newCompleted.delete(phase)
      } else {
        newCompleted.add(phase)
      }
      return { ...prev, completedPhases: newCompleted }
    })
  }

  const setExpandedPhase = (phase: number | null) => {
    setState(prev => ({ ...prev, expandedPhase: phase }))
  }

  const markPromptCopied = (promptId: string) => {
    setState(prev => ({
      ...prev,
      promptsCopied: new Set([...prev.promptsCopied, promptId]),
    }))
  }

  const markPhaseVisited = (phase: number) => {
    setState(prev => ({
      ...prev,
      visitedPhases: new Set([...prev.visitedPhases, phase]),
    }))
  }

  const resetProgress = () => {
    const initialState = {
      currentPhase: 0 as const,
      completedPhases: new Set<number>(),
      expandedPhase: 0,
      promptsCopied: new Set<string>(),
      visitedPhases: new Set<number>([0]),
    }
    setState(initialState)
    saveState(initialState)
  }

  const value: GuideContextType = {
    state,
    setCurrentPhase,
    togglePhaseComplete,
    setExpandedPhase,
    markPromptCopied,
    markPhaseVisited,
    resetProgress,
  }

  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>
}

export function useGuide() {
  const context = useContext(GuideContext)
  if (context === undefined) {
    throw new Error('useGuide must be used within a GuideProvider')
  }
  return context
}

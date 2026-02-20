'use client'

import { motion } from 'framer-motion'
import { useGuide } from './GuideProvider'

const phases = [
  { id: 0, label: '0' },
  { id: 1, label: '1' },
  { id: 2, label: '2' },
  { id: 3, label: '3' },
  { id: 4, label: '4' },
] as const

interface ProgressIndicatorProps {
  onPhaseClick: (phase: 0 | 1 | 2 | 3 | 4) => void
}

export function ProgressIndicator({ onPhaseClick }: ProgressIndicatorProps) {
  const { state } = useGuide()
  const { currentPhase, completedPhases, visitedPhases } = state

  const getPhaseState = (phaseId: number): 'active' | 'completed' | 'visited' | 'locked' => {
    if (phaseId === currentPhase) return 'active'
    if (completedPhases.has(phaseId)) return 'completed'
    if (visitedPhases.has(phaseId)) return 'visited'
    return 'locked'
  }

  return (
    <div className="sticky top-0 z-50 bg-off-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <nav className="flex items-center justify-center gap-8 md:gap-16" aria-label="Phase Navigation">
          {phases.map((phase, index) => {
            const phaseState = getPhaseState(phase.id)
            const isClickable = phaseState !== 'locked'

            return (
              <div key={phase.id} className="flex items-center">
                <button
                  onClick={() => isClickable && onPhaseClick(phase.id)}
                  disabled={!isClickable}
                  className={`
                    relative flex items-center justify-center
                    w-12 h-12 rounded-full
                    font-headline font-bold text-lg
                    transition-all duration-300
                    focus:outline-none focus:ring-4 focus:ring-hl-blue focus:ring-opacity-50
                    ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}
                  `}
                  aria-label={`Phase ${phase.id}`}
                  aria-current={phaseState === 'active' ? 'step' : undefined}
                >
                  {/* Background Circle */}
                  <motion.div
                    className={`
                      absolute inset-0 rounded-full
                      ${phaseState === 'active' ? 'bg-hl-blue' : ''}
                      ${phaseState === 'completed' ? 'bg-hl-blue' : ''}
                      ${phaseState === 'visited' ? 'bg-gray-300' : ''}
                      ${phaseState === 'locked' ? 'border-2 border-gray-300' : ''}
                    `}
                    initial={false}
                    animate={{
                      scale: phaseState === 'active' ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Phase Number */}
                  <span
                    className={`
                      relative z-10
                      ${phaseState === 'active' || phaseState === 'completed' ? 'text-white' : 'text-deep-black'}
                    `}
                  >
                    {phase.label}
                  </span>

                  {/* Checkmark for completed phases */}
                  {phaseState === 'completed' && (
                    <motion.svg
                      className="absolute inset-0 w-full h-full text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <path
                        d="M20 6L9 17L4 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  )}
                </button>

                {/* Connection Line */}
                {index < phases.length - 1 && (
                  <div
                    className={`
                      hidden md:block w-16 h-px mx-4
                      ${
                        completedPhases.has(phase.id) || visitedPhases.has(phase.id + 1)
                          ? 'bg-gray-400'
                          : 'bg-gray-300'
                      }
                    `}
                    aria-hidden="true"
                  />
                )}
              </div>
            )
          })}
        </nav>

        {/* Mobile: Current Phase Label */}
        <div className="md:hidden text-center mt-4">
          <p className="text-sm text-gray-600">
            Phase {currentPhase}
          </p>
        </div>
      </div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/MagneticButton'
import { useGuide } from './GuideProvider'

interface NavigationButtonsProps {
  currentPhase: 0 | 1 | 2 | 3 | 4
  onNavigate: (phase: 0 | 1 | 2 | 3 | 4) => void
}

export function NavigationButtons({ currentPhase, onNavigate }: NavigationButtonsProps) {
  const { state, togglePhaseComplete } = useGuide()
  const isCompleted = state.completedPhases.has(currentPhase)
  const isLastPhase = currentPhase === 4

  const handleNext = () => {
    if (currentPhase < 4) {
      onNavigate((currentPhase + 1) as 0 | 1 | 2 | 3 | 4)
    }
  }

  const handlePrevious = () => {
    if (currentPhase > 0) {
      onNavigate((currentPhase - 1) as 0 | 1 | 2 | 3 | 4)
    }
  }

  return (
    <div className="flex items-center justify-between gap-6 mt-16">
      {/* Previous Button */}
      {currentPhase > 0 ? (
        <motion.button
          onClick={handlePrevious}
          className="text-gray-600 hover:text-deep-black transition-colors font-headline font-bold"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          ← Vorherige Phase
        </motion.button>
      ) : (
        <div />
      )}

      {/* Complete Checkbox */}
      <motion.label
        className="flex items-center gap-3 cursor-pointer select-none"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => togglePhaseComplete(currentPhase)}
          className="w-5 h-5 accent-hl-blue cursor-pointer"
        />
        <span className="font-mono text-sm text-gray-700">
          Phase abgeschlossen
        </span>
      </motion.label>

      {/* Next Button */}
      {!isLastPhase ? (
        <MagneticButton onClick={handleNext}>
          Nächste Phase →
        </MagneticButton>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center">
            <p className="text-xl font-headline font-bold text-green-600 mb-2">
              🎉 Workflow abgeschlossen!
            </p>
            <p className="text-sm text-gray-600">
              Du hast den Human Layer Loop gemeistert.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

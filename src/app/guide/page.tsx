'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { GuideProvider, useGuide } from '@/components/guide/GuideProvider'
import { ProgressIndicator } from '@/components/guide/ProgressIndicator'
import { PromptLibrary } from '@/components/guide/PromptLibrary'
import { NavigationButtons } from '@/components/guide/NavigationButtons'
import { MagneticLine } from '@/components/MagneticLine'
import { phases, phaseContent, getPromptsForPhase } from '@/lib/guide-content'

function GuideContent() {
  const { state, setCurrentPhase, setExpandedPhase } = useGuide()
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  // Intersection Observer for automatic phase detection
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sectionRefs.current.forEach((section, index) => {
      if (!section) return

      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setCurrentPhase(index as 0 | 1 | 2 | 3 | 4)
              setExpandedPhase(index)
            }
          })
        },
        {
          threshold: 0.2,
          rootMargin: '-120px 0px -60% 0px',
        }
      )

      observer.observe(section)
      observers.push(observer)
    })

    return () => {
      observers.forEach(observer => observer.disconnect())
    }
  }, [setCurrentPhase, setExpandedPhase])

  // Smooth scroll to phase
  const scrollToPhase = (phaseId: 0 | 1 | 2 | 3 | 4) => {
    const section = sectionRefs.current[phaseId]
    if (section) {
      const offset = 100 // Offset for sticky header
      const elementPosition = section.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't interfere with form inputs or text editing
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      // Number keys 0-4 for direct phase navigation
      if (event.key >= '0' && event.key <= '4') {
        const phaseId = parseInt(event.key) as 0 | 1 | 2 | 3 | 4
        scrollToPhase(phaseId)
        event.preventDefault()
      }

      // Arrow keys for next/previous phase
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        const nextPhase = Math.min(state.currentPhase + 1, 4) as 0 | 1 | 2 | 3 | 4
        if (nextPhase !== state.currentPhase) {
          scrollToPhase(nextPhase)
          event.preventDefault()
        }
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        const prevPhase = Math.max(state.currentPhase - 1, 0) as 0 | 1 | 2 | 3 | 4
        if (prevPhase !== state.currentPhase) {
          scrollToPhase(prevPhase)
          event.preventDefault()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.currentPhase])

  return (
    <div className="min-h-screen bg-off-white relative">
      {/* Progress Indicator */}
      <ProgressIndicator onPhaseClick={scrollToPhase} />

      {/* Background Lines */}
      <MagneticLine position={15} strength={0.08} delay={0.2} />
      <MagneticLine position={35} strength={0.12} delay={0.4} />
      <MagneticLine position={55} strength={0.10} delay={0.6} />
      <MagneticLine position={75} strength={0.14} delay={0.8} />
      <MagneticLine position={95} strength={0.06} delay={1.0} />

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 md:col-start-3 md:col-span-8 text-center">
                <motion.h1
                  className="font-headline font-bold text-6xl md:text-8xl leading-none text-deep-black mb-6"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  The Human Layer Guide
                </motion.h1>
                <motion.p
                  className="text-xl md:text-2xl text-gray-600 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  Ein interaktiver 5-Phasen-Workflow für Designer
                </motion.p>
                <motion.div
                  className="text-sm font-mono text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.4 }}
                >
                  Keyboard: 0-4 für Phasen • ↑↓ Navigation
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase Sections */}
        {phases.map((phase, index) => {
          const content = phaseContent[phase.id]
          const phasePrompts = getPromptsForPhase(phase.id)
          const isExpanded = state.expandedPhase === phase.id
          const isCompleted = state.completedPhases.has(phase.id)

          return (
            <section
              key={phase.id}
              ref={el => {
                sectionRefs.current[index] = el
              }}
              id={`phase-${phase.id}`}
              className="py-24 md:py-32 scroll-mt-24"
            >
              <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-12 gap-8 md:gap-12">
                  {/* Phase Header - Full Width */}
                  <div className="col-span-12">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-5xl" aria-hidden="true">
                          {phase.icon}
                        </span>
                        <div>
                          <p className="text-sm font-mono text-gray-600 uppercase tracking-wider">
                            Phase {phase.id}
                          </p>
                          <h2 className="font-headline font-bold text-4xl md:text-6xl text-deep-black">
                            {phase.title}
                          </h2>
                          <p className="text-xl md:text-2xl text-gray-600 mt-2">
                            {phase.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="text-lg text-gray-700 mt-6 max-w-3xl">
                        {phase.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Phase Content - Two Columns */}
                  <div className="col-span-12 md:col-span-4">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="space-y-8"
                    >
                      {/* Introduction */}
                      <div>
                        <h3 className="font-headline font-bold text-xl mb-4">
                          Einführung
                        </h3>
                        <p className="text-gray-700">{content.introduction}</p>
                      </div>

                      {/* Learning Goals */}
                      <div>
                        <h3 className="font-headline font-bold text-xl mb-4">
                          Lernziele
                        </h3>
                        <ul className="space-y-2">
                          {content.learningGoals.map((goal, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-hl-blue mt-1">•</span>
                              <span className="text-gray-700">{goal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools */}
                      <div>
                        <h3 className="font-headline font-bold text-xl mb-4">
                          Tools
                        </h3>
                        <ul className="space-y-2">
                          {content.tools.map((tool, idx) => (
                            <li key={idx} className="text-gray-700 font-mono text-sm">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>

                  {/* Prompts - Right Column */}
                  <div className="col-span-12 md:col-span-8">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <PromptLibrary prompts={phasePrompts} phaseId={phase.id} />
                    </motion.div>
                  </div>

                  {/* Navigation Buttons - Full Width */}
                  <div className="col-span-12">
                    <NavigationButtons
                      currentPhase={phase.id}
                      onNavigate={scrollToPhase}
                    />
                  </div>
                </div>
              </div>

              {/* Divider Line between phases */}
              {index < phases.length - 1 && (
                <div className="max-w-7xl mx-auto px-8 mt-24 md:mt-32">
                  <div className="h-px bg-gray-300" />
                </div>
              )}
            </section>
          )
        })}
      </main>
    </div>
  )
}

export default function GuidePage() {
  return (
    <GuideProvider>
      <GuideContent />
    </GuideProvider>
  )
}

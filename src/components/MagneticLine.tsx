'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Accessibility: Reduced Motion Detection
function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}

interface MagneticLineProps {
  position: number // Position von oben in %
  strength?: number // Magnetische Stärke (0.1 - 0.3)
  delay?: number // Animation delay
}

export function MagneticLine({
  position,
  strength = 0.15,
  delay = 0
}: MagneticLineProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  // Motion values für Mausposition
  const y = useMotionValue(0)

  // Spring-Animation für natürliche Bewegung
  const springConfig = { damping: 20, stiffness: 100 }
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    if (prefersReducedMotion) return

    const handleMouseMove = (event: MouseEvent) => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2

      // Magnetischer Effekt: Linie folgt Maus vertikal
      const deltaY = (event.clientY - centerY) * strength

      y.set(deltaY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [prefersReducedMotion, strength, y])

  return (
    <motion.div
      ref={ref}
      className="absolute left-0 right-0 h-px bg-gray-300 pointer-events-none"
      style={{
        top: `${position}%`,
        y: springY,
      }}
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 0.4, scaleX: 1 }}
      transition={{
        duration: 1.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    />
  )
}

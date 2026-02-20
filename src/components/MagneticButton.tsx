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

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
}

export function MagneticButton({ children, onClick }: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)

  // Motion values für Mausposition
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring-Animation für natürliche Bewegung
  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // Magnetischer Effekt: Button folgt Maus (Stärke: 0.3)
    const deltaX = (event.clientX - centerX) * 0.3
    const deltaY = (event.clientY - centerY) * 0.3

    x.set(deltaX)
    y.set(deltaY)
  }

  const handleMouseLeave = () => {
    // Zurück zur Ursprungsposition
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className="
        px-12 py-5
        bg-hl-blue
        text-white
        font-headline font-bold
        text-lg
        rounded-none
        transition-colors
        hover:bg-opacity-90
        focus:outline-none
        focus:ring-4
        focus:ring-hl-blue
        focus:ring-opacity-50
      "
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}

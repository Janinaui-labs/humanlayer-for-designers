'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/MagneticButton'
import { MagneticLine } from '@/components/MagneticLine'

export default function Home() {
  const router = useRouter()

  return (
    <main className="min-h-screen flex items-center justify-center swiss-spacing relative overflow-hidden">
      {/* Magnetische Hintergrund-Linien */}
      <MagneticLine position={15} strength={0.12} delay={0.2} />
      <MagneticLine position={30} strength={0.18} delay={0.4} />
      <MagneticLine position={50} strength={0.15} delay={0.6} />
      <MagneticLine position={70} strength={0.20} delay={0.8} />
      <MagneticLine position={85} strength={0.10} delay={1.0} />

      {/* 12-Spalten Grid Container */}
      <div className="grid grid-cols-12 gap-8 w-full max-w-7xl relative z-10">
        {/* Hero Content: Zentriert in Spalten 3-11 (1-Spalten-Layout im Grid) */}
        <div className="col-span-12 md:col-start-3 md:col-span-8 text-center">

          {/* Headline – Inter Tight Bold 120px */}
          <motion.h1
            className="
              font-headline
              font-bold
              text-6xl md:text-8xl lg:text-[120px]
              leading-none
              text-deep-black
              mb-12 md:mb-24
            "
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Code is just another Layer.
          </motion.h1>

          {/* Magnetic Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <MagneticButton onClick={() => router.push('/guide')}>
              Start Learning
            </MagneticButton>
          </motion.div>

        </div>
      </div>
    </main>
  )
}

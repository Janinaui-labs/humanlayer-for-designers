'use client'

import { motion } from 'framer-motion'
import { CopyButton } from '@/components/ui/CopyButton'
import { useGuide } from './GuideProvider'
import type { Prompt } from '@/types/guide'

interface PromptCardProps {
  prompt: Prompt
}

export function PromptCard({ prompt }: PromptCardProps) {
  const { state, markPromptCopied } = useGuide()
  const isCopied = state.promptsCopied.has(prompt.id)

  const handleCopy = () => {
    markPromptCopied(prompt.id)
  }

  return (
    <motion.div
      className="bg-white border border-gray-300 p-6 hover:border-hl-blue transition-colors group"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h4 className="font-headline font-bold text-lg text-deep-black">
          {prompt.label}
        </h4>
        <span className="text-xs font-mono text-gray-600 whitespace-nowrap bg-gray-100 px-2 py-1">
          {prompt.tool}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4">{prompt.description}</p>

      <div className="relative">
        <div className="bg-gray-100 p-4 font-mono text-sm text-deep-black overflow-x-auto">
          <code>{prompt.command}</code>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <CopyButton text={prompt.command} onCopy={handleCopy} />

          {isCopied && (
            <motion.span
              className="text-xs text-green-600 font-mono"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              ✓ Bereits kopiert
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

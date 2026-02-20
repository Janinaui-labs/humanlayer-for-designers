'use client'

import { PromptCard } from './PromptCard'
import type { Prompt } from '@/types/guide'

interface PromptLibraryProps {
  prompts: Prompt[]
  phaseId: 0 | 1 | 2 | 3 | 4
}

export function PromptLibrary({ prompts, phaseId }: PromptLibraryProps) {
  if (prompts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-600">
        Keine Prompts für diese Phase vorhanden.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="font-headline font-bold text-2xl mb-6 text-deep-black">
        Prompts & Commands
      </h3>
      <div className="space-y-4">
        {prompts.map(prompt => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
    </div>
  )
}

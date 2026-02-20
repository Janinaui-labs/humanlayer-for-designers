import type { Phase, Prompt, PhaseContent } from '@/types/guide'

// Phase Definitions
export const phases: Phase[] = [
  {
    id: 0,
    title: 'Briefing',
    subtitle: 'Der erste Funke',
    icon: '✨',
    color: '#007AFF',
    description: 'Erstelle die Projektgrundlage: Use Case, Lernziele und Design-Vorgaben.',
  },
  {
    id: 1,
    title: 'Code-Analyse',
    subtitle: 'Die Bestandsaufnahme',
    icon: '🔍',
    color: '#007AFF',
    description: 'Claude Code analysiert den bestehenden Code und technische Anforderungen.',
  },
  {
    id: 2,
    title: 'Entwicklungsplan',
    subtitle: 'Das technische Wireframing',
    icon: '📋',
    color: '#007AFF',
    description: 'Erstelle einen strukturierten Bauplan mit klaren Meilensteinen.',
  },
  {
    id: 3,
    title: 'Umsetzung',
    subtitle: 'Design-Sculpting im Code',
    icon: '🎨',
    color: '#007AFF',
    description: 'Pixel-perfektes UI im Swiss Minimalismus mit Cursor Composer.',
  },
  {
    id: 4,
    title: 'Review',
    subtitle: 'Qualitätssicherung',
    icon: '✓',
    color: '#007AFF',
    description: 'Finale Design-Kritik und Korrekturschleifen (Human-in-the-Loop).',
  },
]

// Prompts Library
export const prompts: Prompt[] = [
  // Phase 0: Briefing
  {
    id: 'phase-0-briefing-start',
    label: 'Briefing mit Gemini erstellen',
    command: 'Erstelle ein Projekt-Briefing für [USE CASE] mit Lernzielen und Design-Vorgaben',
    description: 'Nutze Gemini oder schreibe manuell in Cursor eine briefing.md Datei',
    phaseId: 0,
    tool: 'Gemini',
  },
  {
    id: 'phase-0-briefing-manual',
    label: 'Briefing manuell erstellen',
    command: 'Erstelle documentation/phases/0_briefing.md mit Use Case, Lernzielen und Design-Elementen',
    description: 'Schreibe das Briefing selbst in Cursor',
    phaseId: 0,
    tool: 'Cursor',
  },

  // Phase 1: Code-Analyse
  {
    id: 'phase-1-research',
    label: 'Codebase analysieren',
    command: '/research_codebase "Lies briefing.md und analysiere technische Anforderungen."',
    description: 'Claude Code untersucht die Code-Struktur ohne Änderungen vorzunehmen',
    phaseId: 1,
    tool: 'Claude Code',
  },
  {
    id: 'phase-1-review',
    label: 'Analyse durchlesen',
    command: 'Öffne documentation/phases/1_code_analyse.md',
    description: 'Verstehe die technische Bestandsaufnahme',
    phaseId: 1,
    tool: 'Cursor',
  },

  // Phase 2: Entwicklungsplan
  {
    id: 'phase-2-plan',
    label: 'Entwicklungsplan erstellen',
    command: '/create_plan "Erstelle Meilensteine basierend auf der Analyse."',
    description: 'Claude Code erstellt einen strukturierten Bauplan',
    phaseId: 2,
    tool: 'Claude Code',
  },
  {
    id: 'phase-2-review',
    label: 'Plan prüfen und absegnen',
    command: 'Öffne documentation/phases/2_entwicklungsplan.md',
    description: 'Prüfe die Architektur und bestätige den Ansatz',
    phaseId: 2,
    tool: 'Cursor',
  },

  // Phase 3: Umsetzung
  {
    id: 'phase-3-composer',
    label: 'Cursor Composer starten',
    command: 'Cmd + I',
    description: 'Öffne Cursor Composer für Design-Sculpting',
    phaseId: 3,
    tool: 'Cursor',
  },
  {
    id: 'phase-3-implement',
    label: 'Design umsetzen',
    command: 'Nutze Cursor Composer mit @documentation/phases/2_entwicklungsplan.md als Kontext',
    description: 'Arbeite direkt im Code an der Pixel-perfekten Umsetzung',
    phaseId: 3,
    tool: 'Cursor',
  },
  {
    id: 'phase-3-log',
    label: 'Umsetzung dokumentieren',
    command: 'Halte größere Schritte in documentation/phases/3_umsetzung_log.md fest',
    description: 'Dokumentiere wichtige Design-Entscheidungen',
    phaseId: 3,
    tool: 'Cursor',
  },

  // Phase 4: Review
  {
    id: 'phase-4-browser',
    label: 'Im Browser testen',
    command: 'npm run dev',
    description: 'Starte den Dev-Server und öffne localhost:3000',
    phaseId: 4,
    tool: 'Browser',
  },
  {
    id: 'phase-4-chat',
    label: 'Mit Cursor Chat iterieren',
    command: 'Cmd + L',
    description: 'Nutze Cursor Chat für kleine Anpassungen und Korrekturen',
    phaseId: 4,
    tool: 'Cursor',
  },
  {
    id: 'phase-4-document',
    label: 'Review dokumentieren',
    command: 'Halte Feedback in documentation/phases/4_abnahme_review.md fest',
    description: 'Dokumentiere Design-Kritik und finale Änderungen',
    phaseId: 4,
    tool: 'Cursor',
  },
]

// Phase Content Details
export const phaseContent: Record<number, PhaseContent> = {
  0: {
    introduction:
      'In dieser Phase definierst du den Grundstein deines Projekts. Das Briefing ist wie ein Design-Brief: Es beschreibt den Use Case, die Lernziele und die Design-Vorgaben. Du kannst Gemini nutzen, um Ideen zu generieren, oder das Briefing manuell in Cursor erstellen.',
    learningGoals: [
      'Angstabbau: Den ersten Prompt absetzen',
      'Use Case klar formulieren',
      'Design-Elemente dokumentieren',
      'Lernziele für das Projekt festlegen',
    ],
    tools: ['Gemini (optional für Ideen)', 'Cursor (manuelles Schreiben)'],
    keyTakeaways: [
      'Ein klares Briefing ist die Grundlage für erfolgreiche AI-Zusammenarbeit',
      'Du behältst die kreative Kontrolle',
    ],
  },
  1: {
    introduction:
      'In dieser Phase analysiert Claude Code deine bestehende Codebase. Es ist wie eine technische Bestandsaufnahme: Claude untersucht die Struktur, identifiziert Patterns und beschreibt, was technisch nötig ist – ohne etwas zu verändern.',
    learningGoals: [
      'Verstehen, wie Claude Code den Code liest',
      'Technische Anforderungen identifizieren',
      'Den Unterschied zwischen Analyse und Umsetzung verstehen',
    ],
    tools: ['Claude Code Terminal'],
    keyTakeaways: [
      'Code-Analyse ist nicht-destruktiv',
      'Claude dokumentiert die Ausgangslage',
      'Die Analyse ist die Grundlage für den Plan',
    ],
  },
  2: {
    introduction:
      'Jetzt erstellt Claude Code einen strukturierten Entwicklungsplan. Das ist wie technisches Wireframing: Alle Schritte, Meilensteine und Architektur-Entscheidungen werden dokumentiert. Du prüfst den Plan und kannst ihn anpassen, bevor die Umsetzung startet.',
    learningGoals: [
      'Einen technischen Plan lesen und verstehen',
      'Architektur-Entscheidungen absegnen',
      'Den Workflow verstehen: Erst planen, dann bauen',
    ],
    tools: ['Claude Code Terminal'],
    keyTakeaways: [
      'Planung vor Umsetzung verhindert Fehler',
      'Du entscheidest über die Architektur',
      'Der Plan ist deine Roadmap',
    ],
  },
  3: {
    introduction:
      'Jetzt wird es konkret: Mit Cursor Composer arbeitest du direkt im Code und formst das Design. Das ist wie Sculpting: Du gibst Anweisungen, siehst sofort das Ergebnis und iterierst, bis alles pixel-perfect ist.',
    learningGoals: [
      'Cursor Composer für Design-Sculpting nutzen',
      'Pixel-perfekte Umsetzung erreichen',
      'Wichtige Entscheidungen dokumentieren',
    ],
    tools: ['Cursor Composer (Cmd + I)', 'Cursor Chat (Cmd + L)'],
    keyTakeaways: [
      'Code ist formbar wie Clay',
      'Du behältst volle Design-Kontrolle',
      'Dokumentation hilft bei späteren Änderungen',
    ],
  },
  4: {
    introduction:
      'In der finalen Phase testest du im Browser und holst Feedback ein. Das ist die klassische Design-Kritik: Du prüfst die Umsetzung, identifizierst Verbesserungspotenzial und iterierst mit Cursor Chat, bis alles perfekt ist.',
    learningGoals: [
      'Im Browser testen und evaluieren',
      'Mit Cursor Chat kleine Anpassungen machen',
      'Feedback dokumentieren',
    ],
    tools: ['Browser', 'Cursor Chat (Cmd + L)'],
    keyTakeaways: [
      'Testing ist Teil des Design-Prozesses',
      'Iteration führt zur Perfektion',
      'Dokumentation schließt den Loop',
    ],
  },
}

// Helper function to get prompts for a specific phase
export function getPromptsForPhase(phaseId: 0 | 1 | 2 | 3 | 4): Prompt[] {
  return prompts.filter(prompt => prompt.phaseId === phaseId)
}

// Helper function to get phase by id
export function getPhaseById(phaseId: 0 | 1 | 2 | 3 | 4): Phase | undefined {
  return phases.find(phase => phase.id === phaseId)
}

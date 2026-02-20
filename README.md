# Human Layer for Designers

Ein interaktiver 5-Phasen-Workflow-Guide für Designer, die lernen möchten, mit AI-Tools wie Claude Code und Cursor zu arbeiten.

## 🎯 Projektziel

Dieser Guide nimmt die Angst vor dem Code, indem er technische Schritte in vertraute Design-Prozesse übersetzt. Der Human Layer Loop hilft Designern, methodisch mit AI-Tools zu arbeiten und maximale Kontrolle über die Ästhetik zu behalten.

## 🛠 Tech Stack

- **Next.js 16** - React Framework mit App Router
- **TypeScript** - Type-safe Development
- **Tailwind CSS v4** - Utility-first CSS
- **Framer Motion** - Animation Library
- **Swiss Modernism Design** - Minimalistisches Design-System

## 📂 Projektstruktur

```
src/
├── app/
│   ├── page.tsx              # Hero Landing Page
│   ├── guide/
│   │   └── page.tsx          # Interactive Guide (5 Phasen)
│   ├── layout.tsx            # Root Layout
│   └── globals.css           # Swiss Modernism Styles
├── components/
│   ├── MagneticButton.tsx    # Magnetischer Button
│   ├── MagneticLine.tsx      # Animierte Hintergrund-Linien
│   ├── guide/
│   │   ├── GuideProvider.tsx      # State Management Context
│   │   ├── ProgressIndicator.tsx  # Phase Navigation Bar
│   │   ├── PromptCard.tsx         # Einzelner Prompt
│   │   ├── PromptLibrary.tsx      # Prompt Collection
│   │   └── NavigationButtons.tsx  # Phase Navigation
│   └── ui/
│       └── CopyButton.tsx    # Copy-to-Clipboard Button
├── lib/
│   └── guide-content.ts      # Content Single Source of Truth
└── types/
    └── guide.ts              # TypeScript Interfaces

documentation/
├── master_workflow.md        # Workflow Dokumentation
├── master_briefing.md        # Projekt Briefing
└── phases/
    ├── 0_briefing.md
    ├── 1_code_analyse.md
    ├── 2_entwicklungsplan.md
    ├── 3_umsetzung_log.md
    └── 4_abnahme_review.md
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000) im Browser.

### Build

```bash
npm run build
npm run start
```

## 🎨 Design-System

### Farben

- `off-white` (#F9F9F9) - Hintergrund
- `deep-black` (#000000) - Primärtext
- `hl-blue` (#007AFF) - Human Layer Akzent

### Typografie

- **Headlines**: Inter Tight Bold
- **Code**: Geist Mono

### Grid-System

12-Spalten Grid mit radikalem Weißraum (Swiss Modernism).

## 🧭 Die 5 Phasen des Workflows

### Phase 0: Briefing
Der erste Funke - Erstelle die Projektgrundlage: Use Case, Lernziele und Design-Vorgaben.

**Tools:** Gemini, Cursor

### Phase 1: Code-Analyse
Die Bestandsaufnahme - Claude Code analysiert den bestehenden Code und technische Anforderungen.

**Tools:** Claude Code Terminal

### Phase 2: Entwicklungsplan
Das technische Wireframing - Erstelle einen strukturierten Bauplan mit klaren Meilensteinen.

**Tools:** Claude Code Terminal

### Phase 3: Umsetzung
Design-Sculpting im Code - Pixel-perfektes UI im Swiss Minimalismus mit Cursor Composer.

**Tools:** Cursor Composer (Cmd + I), Cursor Chat (Cmd + L)

### Phase 4: Review
Qualitätssicherung - Finale Design-Kritik und Korrekturschleifen (Human-in-the-Loop).

**Tools:** Browser, Cursor Chat

## ⌨️ Keyboard Shortcuts

- `0-4` - Direkt zu Phase springen
- `↑` / `←` - Vorherige Phase
- `↓` / `→` - Nächste Phase

## 🎯 Features

### State Management
- Progress wird in localStorage gespeichert
- Completed Phases werden markiert
- Copied Prompts werden getrackt

### Accessibility
- Keyboard Navigation
- Screen Reader Support
- Focus Management
- `prefers-reduced-motion` Support

### Animations
- Smooth Scroll zwischen Phasen
- Framer Motion Transitions
- Magnetic Button & Lines
- Progressive Disclosure

## 📝 Content Management

Alle Inhalte (Phasen, Prompts, Beschreibungen) sind in `src/lib/guide-content.ts` zentralisiert. Um Content zu ändern:

1. Öffne `src/lib/guide-content.ts`
2. Editiere `phases`, `prompts` oder `phaseContent`
3. Build neu starten

## 🔧 Entwicklung

### Neue Phase hinzufügen

1. Erweitere `Phase` Type in `src/types/guide.ts`
2. Füge Phase-Daten in `src/lib/guide-content.ts` hinzu
3. Prompts für Phase definieren
4. Phase Content hinzufügen

### Neue Komponente erstellen

Folge dem bestehenden Pattern:
- Swiss Modernism Design
- Framer Motion Animationen
- Accessibility First
- TypeScript typisiert

## 📚 Dokumentation

Siehe `documentation/` Ordner für detaillierte Workflow-Dokumentation und Phase-Guides.

## 🎓 Für wen ist dieser Guide?

- **Freelance Designer** die mit AI-Tools arbeiten möchten
- **Design-Studenten** die Code verstehen lernen
- **Creative Technologists** die ihren Workflow optimieren
- **Alle**, die die Angst vor Code verlieren möchten

## 📜 Lizenz

Private - Für Lernzwecke

---

**Made with ❤️ using Claude Code & Cursor**

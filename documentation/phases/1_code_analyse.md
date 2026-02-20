# Phase 1: Code-Analyse & Technische Voraussetzungen

**Datum**: 2026-02-20
**Status**: Analyse abgeschlossen (basierend auf Briefing)
**Basis**: `0_briefing.md` (The First Spark)

---

## 1. Ist-Zustand

Das Projekt ist **komplett neu** – es existiert aktuell nur die Dokumentationsstruktur:

```
humanlayer for designers/
└── documentation/
    ├── master_briefing.md      ✅ (The Human Layer Studio Guide)
    ├── master_workflow.md      ✅ (5-Phasen-Prozess)
    └── phases/
        ├── 0_briefing.md       ✅ (Magnetic Hero Section)
        ├── 1_code_analyse.md   ← (diese Datei)
        ├── 2_entwicklungsplan.md
        ├── 3_umsetzung_log.md
        └── 4_abnahme_review.md
```

**Keine bestehende Codebasis vorhanden.**

---

## 2. Anforderungen aus dem Briefing

### 2.1 Das Ziel
Eine minimalistische **Magnetic Hero Section** als erstes Tutorial für Designer, um:
- Die Angst vor dem ersten Prompt abzubauen
- Den Unterschied zwischen Planung (Claude) und Design-Sculpting (Cursor) zu verstehen
- Den Human Layer Workflow einmal komplett zu durchlaufen

### 2.2 Design-Spezifikation

| Element | Spezifikation |
|---------|---------------|
| **Headline** | "Code is just another Layer." |
| **Typografie (Headline)** | Inter Tight, Bold, 120px |
| **Interaktion** | Ein Button mit magnetischem Effekt (folgt sanft dem Cursor) |
| **Layout** | 1-Spalten-Layout, zentriert im 12-Spalten-Raster |
| **Design-Philosophie** | Swiss Modernism (radikaler Weißraum, keine Dekoration ohne Funktion) |

### 2.3 Design-System (aus Master Briefing)

**Typografie:**
- Headlines: **Inter Tight** (Bold) für Klarheit und Autorität
- Code/Details: **Geist Mono** für modernen, technischen Kontrast

**Farben:**
- Hintergrund: Off-White `#F9F9F9`
- Text: Tiefschwarz `#000000`
- Akzent: Human-Layer-Blau `#007AFF`

**Layout:**
- Strenges 12-Spalten-Raster
- Radikaler Weißraum
- International Typographic Style

---

## 3. Technische Voraussetzungen

### 3.1 Projekt-Setup (von Grund auf)

| Komponente | Technologie | Version (empfohlen) |
|------------|-------------|---------------------|
| Framework | Next.js | 14.x (App Router) |
| Sprache | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.4.x |
| Animation | Framer Motion | 11.x |
| Runtime | Node.js | 20.x LTS |
| Package Manager | pnpm / npm | - |

### 3.2 Initialisierung-Befehl

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 3.3 Zusätzliche Dependencies

```bash
npm install framer-motion
```

---

## 4. Tailwind CSS Konfiguration

### 4.1 Basis-Setup (automatisch durch create-next-app)

Die `tailwind.config.ts` wird automatisch erstellt. Folgende Erweiterungen implementieren das **Swiss Modernism Design-System**:

### 4.2 Design-System Konfiguration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Swiss Modernism Farbpalette
      colors: {
        'off-white': '#F9F9F9',      // Hintergrund
        'deep-black': '#000000',      // Primärtext
        'hl-blue': '#007AFF',         // Human Layer Akzent
      },
      // Typografie-System
      fontFamily: {
        'headline': ['var(--font-inter-tight)', 'sans-serif'],  // Headlines
        'mono': ['var(--font-geist-mono)', 'monospace'],        // Code/Details
      },
      // Für magnetischen Effekt
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      // 12-Spalten Grid
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}

export default config
```

### 4.3 Schrift-Integration

Die Schriften **Inter Tight** und **Geist Mono** müssen via `next/font` eingebunden werden:

```typescript
// src/app/layout.tsx
import { Inter_Tight, Geist_Mono } from 'next/font/google'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['700'], // Bold für Headlines
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})
```

---

## 5. Framer Motion Setup

### 5.1 Grundlegende Konzepte für Magnetic Effect

Framer Motion bietet folgende APIs, die für den magnetischen Effekt benötigt werden:

| API | Verwendung |
|-----|------------|
| `useMotionValue` | Tracking der Mausposition ohne Re-Renders |
| `useTransform` | Transformation der Mauskoordinaten in Element-Bewegung |
| `useSpring` | Physik-basierte Animation für natürliche Bewegung |
| `motion.div` | Animierte Container-Komponente |

### 5.2 Basis-Struktur einer Magnetic Component

```typescript
// src/components/MagneticElement.tsx
'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface MagneticElementProps {
  children: React.ReactNode
  strength?: number  // Stärke des magnetischen Effekts
}

export function MagneticElement({
  children,
  strength = 0.5
}: MagneticElementProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Motion values für Mausposition relativ zum Element
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring-Animation für natürliche Bewegung
  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    x.set((event.clientX - centerX) * strength)
    y.set((event.clientY - centerY) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  )
}
```

---

## 6. Projektstruktur (Ziel)

Fokussierte Struktur für das erste Tutorial (Swiss Minimalism auch im Code):

```
humanlayer for designers/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Font-Integration & Root-Layout
│   │   ├── page.tsx             # Hero Section (Hauptseite)
│   │   └── globals.css          # Tailwind + Custom Styles
│   └── components/
│       └── MagneticButton.tsx   # Der magnetische Button
├── public/                       # (leer, keine Assets nötig)
├── documentation/                # ✅ Bereits vorhanden
├── tailwind.config.ts           # Design-System Konfiguration
├── next.config.js
├── tsconfig.json
└── package.json
```

**Bewusste Vereinfachung:**
- Keine komplexe Ordnerstruktur (`ui/`, `hooks/`, `sections/`)
- Ein einziger Component: `MagneticButton.tsx`
- Die Hero Section lebt direkt in `page.tsx`
- Fokus auf das Wesentliche (Lernziel: Angstabbau)

---

## 7. Checkliste: Technische Voraussetzungen

**Setup:**
- [ ] Node.js 20.x installiert
- [ ] Next.js Projekt initialisiert (`create-next-app`)
- [ ] TypeScript konfiguriert (automatisch)
- [ ] Tailwind CSS mit Design-System erweitert

**Dependencies:**
- [ ] Framer Motion installiert (`npm install framer-motion`)
- [ ] Inter Tight Font eingebunden (`next/font/google`)
- [ ] Geist Mono Font eingebunden (`next/font/google`)

**Code:**
- [ ] `MagneticButton.tsx` erstellt (Client Component mit `'use client'`)
- [ ] `page.tsx` mit Hero Section Layout
- [ ] Headline: "Code is just another Layer" (120px, Inter Tight Bold)
- [ ] 12-Spalten Grid konfiguriert

---

## 8. Kritische Hinweise für Designer

### 8.1 Client vs Server Components
Framer Motion funktioniert nur in **Client Components**. Die `MagneticButton.tsx` muss mit `'use client'` beginnen, sonst gibt es Fehler.

### 8.2 Swiss Design im Code
- **Weißraum ist Code:** Großzügige Margins/Paddings in Tailwind (`p-16`, `my-24`)
- **Grid-Disziplin:** Alle Elemente müssen sich am 12-Spalten-Grid orientieren
- **Typografie-Hierarchie:** Nur eine Schrift pro Ebene (Headlines = Inter Tight, Code = Geist Mono)

### 8.3 Performance & Accessibility
- `useMotionValue` verhindert unnötige Re-Renders (wichtig für flüssige Animationen)
- `prefers-reduced-motion` respektieren (für Nutzer mit Motion Sensitivity)

### 8.4 Lernziel-Fokus
Dieses Tutorial ist bewusst minimal gehalten. Komplexere Features (Custom Cursor, Parallax) kommen in späteren Guides. **Weniger ist mehr.**

---

## 9. Definition of Done (Phase 1)

✅ **Phase 1 ist abgeschlossen, wenn:**
1. Diese Analyse dokumentiert die technischen Anforderungen **ohne Code zu schreiben**
2. Das Design-System (Farben, Fonts, Grid) ist klar definiert
3. Die Projektstruktur ist dokumentiert
4. Alle technischen Fragen sind geklärt

---

## Nächste Schritte

→ **Phase 2: Entwicklungsplan** (`2_entwicklungsplan.md`)
→ Befehl: `/create_plan "Erstelle Meilensteine basierend auf der Analyse."`

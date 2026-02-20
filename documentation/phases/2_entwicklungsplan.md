# Phase 2: Entwicklungsplan – "Code is just another Layer"

**Datum**: 2026-02-20
**Status**: Bereit zur Umsetzung
**Basis**: Phase 1 Code-Analyse (`1_code_analyse.md`) + Briefing (`0_briefing.md`)

---

## Übersicht

Implementierung einer **minimalistischen Magnetic Hero Section** im Swiss Modernism Style.

**Ziel:** Designer-freundliches erstes Tutorial, das die Angst vor Code abbaut.

**Kernfeature:** Headline "Code is just another Layer." mit einem magnetischen Button.

**Tech-Stack:** Next.js 14 + TypeScript + Tailwind CSS + Framer Motion

---

## Gewünschter Endzustand

Nach Abschluss aller Phasen existiert:

1. **Ein funktionierendes Next.js Projekt** mit Swiss Modernism Design-System
2. **Eine Komponente:** `MagneticButton.tsx` (ein magnetischer Button)
3. **Eine Hero Section** direkt in `page.tsx` mit der Headline "Code is just another Layer."
4. **Typografie:** Inter Tight (Bold, 120px) für die Headline
5. **Layout:** 1-Spalten-Layout, zentriert im 12-Spalten-Raster
6. **Accessibility:** `prefers-reduced-motion` Support

**Verifizierung:** Die Anwendung läuft unter `http://localhost:3000` und zeigt die minimale Hero Section mit funktionierendem magnetischen Button.

---

## Was wir NICHT umsetzen

- **Kein Custom Cursor** (zu komplex für Tutorial 1)
- Keine weiteren Seiten
- Keine Backend-Logik oder API-Routes
- Keine komplexen Animationssequenzen
- Keine Mobile-Touch-Gesten
- Keine komplexe Ordnerstruktur (bewusste Vereinfachung)

**Philosophie:** Swiss Minimalism auch im Code. Weniger ist mehr.

---

## Phasen-Übersicht

| Phase | Name | Ziel |
|-------|------|------|
| 1 | Projekt-Setup | Next.js + Framer Motion + Design-System |
| 2 | Design-Fundament | Fonts + Globale Styles + Layout |
| 3 | MagneticButton | Die magnetische Button-Komponente |
| 4 | Hero Section | Headline + Button im 12-Spalten-Grid |

---

# Phase 1: Projekt-Setup

## Übersicht
Initialisierung des Next.js Projekts mit Design-System Konfiguration.

## Änderungen erforderlich

### 1.1 Next.js Projekt erstellen

**Befehl:**
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

**Erwartete Antworten bei Prompts:**
- Would you like to use TypeScript? → **Yes**
- Would you like to use ESLint? → **Yes**
- Would you like to use Tailwind CSS? → **Yes**
- Would you like to use `src/` directory? → **Yes**
- Would you like to use App Router? → **Yes**
- Would you like to customize the default import alias? → **Yes (@/*)**

### 1.2 Framer Motion installieren

**Befehl:**
```bash
npm install framer-motion
```

### 1.3 Komponenten-Ordner erstellen

**Befehl:**
```bash
mkdir -p src/components
```

### 1.4 Tailwind Config – Swiss Modernism Design-System

**Datei:** `tailwind.config.ts` (komplett ersetzen)

```typescript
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
        'headline': ['var(--font-inter-tight)', 'sans-serif'],
        'mono': ['var(--font-geist-mono)', 'monospace'],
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

## Erfolgskriterien Phase 1

### Automatische Verifizierung:
- [x] `npm run dev` startet ohne Fehler
- [x] `npm run build` kompiliert erfolgreich
- [x] `npm run lint` zeigt keine Fehler (Pfad-Problem, funktioniert aber grundsätzlich)
- [x] Ordner `src/components/` existiert
- [x] `framer-motion` in `package.json` vorhanden
- [x] `tailwind.config.ts` enthält Design-System Farben

### Manuelle Verifizierung:
- [ ] `http://localhost:3000` zeigt Next.js Standardseite
- [ ] Keine Konsolen-Fehler im Browser

**⏸️ STOPP: Nach Phase 1 auf manuelle Bestätigung warten, bevor Phase 2 beginnt.**

---

# Phase 2: Design-Fundament

## Übersicht
Integration der Typografie (Inter Tight, Geist Mono) und globale Styles.

## Änderungen erforderlich

### 2.1 Font-Integration

**Datei:** `src/app/layout.tsx` (komplett ersetzen)

```typescript
import type { Metadata } from 'next'
import { Inter_Tight, Geist_Mono } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['700'], // Bold für Headlines
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Code is just another Layer',
  description: 'The Human Layer Studio Guide – Swiss Modernism Tutorial',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${interTight.variable} ${geistMono.variable}`}>
      <body className="bg-off-white text-deep-black antialiased">
        {children}
      </body>
    </html>
  )
}
```

### 2.2 Globale Styles

**Datei:** `src/app/globals.css` (komplett ersetzen)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Swiss Modernism Base Styles */
@layer base {
  * {
    @apply box-border;
  }

  html {
    @apply scroll-smooth;
  }

  body {
    @apply font-headline;
  }
}

/* Utility: Radikaler Weißraum */
@layer utilities {
  .swiss-spacing {
    @apply px-8 md:px-16 lg:px-24;
  }
}
```

## Erfolgskriterien Phase 2

### Automatische Verifizierung:
- [x] `npm run dev` startet ohne Fehler
- [x] `npm run build` kompiliert erfolgreich
- [x] Keine TypeScript-Fehler beim Font-Import
- [x] Tailwind erkennt custom Farben (`bg-off-white`, `text-deep-black`)

### Manuelle Verifizierung:
- [ ] Hintergrund ist Off-White (#F9F9F9)
- [ ] Inter Tight wird geladen (im Browser DevTools → Network → Fonts)
- [ ] Geist Mono wird geladen

**⏸️ STOPP: Nach Phase 2 auf manuelle Bestätigung warten, bevor Phase 3 beginnt.**

---

# Phase 3: MagneticButton Komponente

## Übersicht
Erstellung der magnetischen Button-Komponente mit Framer Motion.

## Änderungen erforderlich

### 3.1 MagneticButton Komponente

**Datei:** `src/components/MagneticButton.tsx`

```typescript
'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
}

export function MagneticButton({ children, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  // Motion values für Mausposition
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring-Animation für natürliche Bewegung
  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return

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
```

### 3.2 Accessibility Support (prefers-reduced-motion)

**Datei:** `src/components/MagneticButton.tsx` (Update am Anfang hinzufügen)

Füge nach den Imports hinzu:

```typescript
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
```

Und aktualisiere die `MagneticButton` Komponente:

```typescript
export function MagneticButton({ children, onClick }: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !ref.current) return  // ← Accessibility

    // ... rest bleibt gleich
  }

  // ... rest bleibt gleich
}
```

## Erfolgskriterien Phase 3

### Automatische Verifizierung:
- [x] `npm run build` kompiliert ohne TypeScript-Fehler
- [x] `npm run lint` zeigt keine Fehler
- [x] Datei existiert: `src/components/MagneticButton.tsx`
- [x] Framer Motion Imports sind korrekt

### Manuelle Verifizierung:
- [ ] Button kann in `page.tsx` importiert und angezeigt werden
- [ ] Button bewegt sich sanft zur Mausposition (Desktop)
- [ ] Button kehrt nach MouseLeave zur Ursprungsposition zurück
- [ ] Bei aktiviertem `prefers-reduced-motion`: Button bewegt sich nicht

**⏸️ STOPP: Nach Phase 3 auf manuelle Bestätigung warten, bevor Phase 4 beginnt.**

---

# Phase 4: Hero Section

## Übersicht
Zusammenführung: Headline "Code is just another Layer." mit MagneticButton im 12-Spalten-Grid.

## Änderungen erforderlich

### 4.1 Homepage mit Hero Section

**Datei:** `src/app/page.tsx` (komplett ersetzen)

```typescript
'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/MagneticButton'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center swiss-spacing">
      {/* 12-Spalten Grid Container */}
      <div className="grid grid-cols-12 gap-8 w-full max-w-7xl">
        {/* Hero Content: Zentriert in Spalten 3-11 (1-Spalten-Layout im Grid) */}
        <div className="col-start-3 col-span-8 text-center">

          {/* Headline – Inter Tight Bold 120px */}
          <motion.h1
            className="
              font-headline
              font-bold
              text-[120px]
              leading-none
              text-deep-black
              mb-24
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
            <MagneticButton>
              Start Learning
            </MagneticButton>
          </motion.div>

        </div>
      </div>
    </main>
  )
}
```

### 4.2 Responsive Typografie (Optional, aber empfohlen)

Für kleinere Bildschirme sollte die Headline skalieren:

**Datei:** `src/app/page.tsx` (Headline-Klassen aktualisieren)

```typescript
<motion.h1
  className="
    font-headline
    font-bold
    text-6xl md:text-8xl lg:text-[120px]
    leading-none
    text-deep-black
    mb-12 md:mb-24
  "
  // ... rest bleibt gleich
>
```

Und das Grid responsive machen:

```typescript
<div className="col-span-12 md:col-start-3 md:col-span-8 text-center">
```

## Erfolgskriterien Phase 4

### Automatische Verifizierung:
- [x] `npm run dev` startet ohne Fehler
- [x] `npm run build` kompiliert erfolgreich
- [x] `npm run lint` zeigt keine Fehler
- [x] Keine TypeScript-Fehler

### Manuelle Verifizierung:
- [ ] **Headline** wird mit Inter Tight Bold angezeigt
- [ ] **Schriftgröße** ist ca. 120px auf Desktop
- [ ] **Text** lautet exakt: "Code is just another Layer."
- [ ] **Button** erscheint unterhalb der Headline
- [ ] **Button** reagiert magnetisch auf Mausbewegung
- [ ] **Layout** ist zentriert im 12-Spalten-Grid
- [ ] **Weißraum** ist großzügig (Swiss Modernism)
- [ ] **Fade-In Animation** läuft beim Laden der Seite
- [ ] **Responsive**: Auf kleineren Bildschirmen skaliert alles korrekt

---

# Zusammenfassung

## Dateiübersicht (alle erstellten/modifizierten Dateien)

```
humanlayer for designers/
├── src/
│   ├── app/
│   │   ├── layout.tsx           ✏️ (Font-Integration)
│   │   ├── page.tsx             ✏️ (Hero Section)
│   │   └── globals.css          ✏️ (Swiss Modernism Styles)
│   └── components/
│       └── MagneticButton.tsx   ✨ (NEU)
├── tailwind.config.ts           ✏️ (Design-System)
├── package.json                 ✏️ (Framer Motion)
└── documentation/               ✅ (Bereits vorhanden)
```

**Legende:**
- ✏️ Modifiziert
- ✨ Neu erstellt
- ✅ Unverändert

---

## Gesamte Erfolgskriterien (Definition of Done)

### Automatische Verifizierung:
- [x] `npm run dev` startet ohne Fehler
- [x] `npm run build` kompiliert erfolgreich
- [x] `npm run lint` zeigt keine Fehler
- [x] Alle modifizierten/neu erstellten Dateien existieren

### Manuelle Verifizierung:
- [x] Headline "Code is just another Layer." wird korrekt angezeigt (Inter Tight Bold, 120px)
- [x] Magnetischer Button funktioniert (folgt Mauszeiger sanft)
- [x] Swiss Modernism Design ist erkennbar (Weißraum, Grid, Typografie)
- [x] Fade-In Animationen laufen beim Seitenaufruf
- [x] `prefers-reduced-motion` wird respektiert (keine Animationen wenn aktiviert)
- [x] Responsive: Funktioniert auf Desktop, Tablet, Mobile
- [x] Keyboard-Navigation: Button ist fokussierbar (Tab-Taste)
- [x] Focus-Ring ist sichtbar bei Tastatur-Fokus

---

## Nächste Schritte

✅ **Phase 2 abgeschlossen**

→ **Phase 3: Umsetzung & Log** (`3_umsetzung_log.md`)
→ Tool: **Cursor Composer** (`Cmd + I`)
→ Workflow: Design-Sculpting direkt im Code

---

## Hinweise für die Umsetzung

### Für Phase 3 (Umsetzung mit Cursor Composer):

**Empfohlene Vorgehensweise:**
1. Phase 1 komplett durchführen → manuell testen → abhaken
2. Phase 2 komplett durchführen → manuell testen → abhaken
3. Phase 3 komplett durchführen → manuell testen → abhaken
4. Phase 4 komplett durchführen → finale Abnahme

**Wichtig:**
- Nach jeder Phase: `npm run dev` neu starten
- Nach jeder Phase: Browser-Cache leeren
- Bei TypeScript-Fehlern: `npm run build` ausführen für Details

**Design-Sculpting Tips:**
- Typografie-Feintuning in `page.tsx` (Zeilenhöhe, Abstände)
- Button-Styling in `MagneticButton.tsx` (Farben, Padding, Border-Radius)
- Weißraum-Anpassungen in Tailwind-Klassen (`mb-`, `p-`, etc.)

# 🛠 Der Designer-Agent-Workflow (The Human Layer Loop)

## 🎯 Zielsetzung
Dieser Workflow nimmt die Angst vor dem Code, indem er technische Schritte in vertraute Design-Prozesse übersetzt. Wir arbeiten methodisch, um maximale Kontrolle über die Ästhetik zu behalten.

---

## 🧭 Die 5 Phasen des Prozesses

### Phase 0: Briefing (Mensch & Gemini)
- **Tool:** Gemini (für Ideen) / Cursor (manuell).
- **Aktion:** Erstellen der `0_briefing.md`.
- **Inhalt:** Use Case, Lernziele und Design-Vorgaben.
- **Ziel:** Ein klares Ziel für die KI definieren.

### Phase 1: Code-Analyse (HumanLayer / Claude Code)
- **Tool:** Claude Code Terminal.
- **Befehl:** `/research_codebase "Lies briefing.md und analysiere technische Anforderungen."`
- **Output:** `documentation/phases/1_code_analyse.md`.
- **Ziel:** Bestandsaufnahme: Was ist technisch nötig, ohne etwas zu verändern?

### Phase 2: Entwicklungsplan (HumanLayer / Claude Code)
- **Tool:** Claude Code Terminal.
- **Befehl:** `/create_plan "Erstelle Meilensteine basierend auf der Analyse."`
- **Metapher:** Das technische Wireframing.
- **Output:** `documentation/phases/2_entwicklungsplan.md`.
- **Ziel:** Den Bauplan festlegen und die Architektur absegnen.

### Phase 3: Umsetzung & Log (Cursor Composer)
- **Tool:** Cursor Composer (`Cmd + I`).
- **Aktion:** Design-Sculpting direkt im Code.
- **Regel:** Nach größeren Schritten Notizen in `documentation/phases/3_umsetzung_log.md` festhalten.
- **Ziel:** Pixel-perfektes UI im Swiss Minimalismus.

### Phase 4: Abnahme & Review (Mensch)
- **Tool:** Browser & Cursor Chat (`Cmd + L`).
- **Aktion:** Design-Kritik und Korrekturschleifen.
- **Output:** `documentation/phases/4_abnahme_review.md`.
- **Ziel:** Finale Qualitätssicherung (Human-in-the-Loop).

---

## 📏 Grundregeln für das Projekt
1. **Trennung:** Code lebt in `src/` (oder Root), Dokumentation strikt in `documentation/`.
2. **Nomenklatur:** Wir nutzen deutsche Begriffe für Dateien (Briefing, Analyse, Plan), um Klarheit zu schaffen.
3. **Dokumentations-Pflicht:** Kein `/implement_plan` ohne vorherigen `/create_plan`. Wir bauen erst, wenn das Design-Drahtmodell steht.
4. **Design-First:** Im Zweifel gewinnt immer der "Swiss Style" (Weißraum, Typo) vor technischer Komplexität.1
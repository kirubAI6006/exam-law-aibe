# Legal Story-Illustration Animation System — Final V2 Architecture & Spec

> **Design Philosophy**: CS-Lab-inspired interactive step-by-step visual explanations engineered specifically for **TNPSC Civil Judge (2027) & AIBE** statutory illustrations, timelines, doctrines, and judicial decision trees.

---

## 1. Why V1 Was Rejected & Replaced by V2

| V1 Flaw | V2 Fix |
|---|---|
| Generic stick-figure `(x, y)` clipart fails for non-physical doctrines (Res Judicata, Perpetuity, Sec. 138 timelines, Basic Structure). | **4-Archetype Legal Visual Engine** (Spatial Scene, Escalation Spectrum, Statutory Clock/Timeline, Decision-Gate Flow). |
| Passive 3s auto-play slideshow creates illusion of learning. | **Predict-Before-Reveal Gate** on Step 3 + **Live "What-If" Fact Mutator** that flips SVG scene & legal verdict in real time. |
| Ad-hoc BNS coding causes drift across 15 subjects. | **Uniform Markdown Story Contract** (`docs/story-animations/*.md`) driving one shared `<StoryAnimationPlayer />` engine. |
| Wide diagrams break mobile phones (`360px–390px`). | Single-column mobile-first `viewBox="0 0 640 360"` SVG stage, `>=13px` legible labels, sticky bottom stepper, zero horizontal scroll. |

---

## 2. The 4 Visual Archetypes (100% Pure React + Inline SVG + CSS)

1. **`spatial-scene`** — Physical boundary, movement, or zone animations (e.g., Wrongful Restraint vs Confinement walls, Pit/Cannon Homicide, Moving a Tree in Theft, Trespass, Private Defence zone).
2. **`escalation-meter`** — Interactive ladder / threshold slider showing statutory shifts (e.g., Theft → Extortion → Robbery → Dacoity; Hurt → Grievous Hurt; Offer → Counter-Offer → Acceptance; Mortgage hierarchy).
3. **`statutory-timeline`** — Animated countdown/clock bar showing mandatory legal periods (e.g., NI Act s.138 `3m → 30d → 15d → 1m`; BNSS Arrest → `24h` → `60/90d` Default Bail; Limitation exclusion clock).
4. **`decision-gate`** — Multi-gate judicial filter where facts pass/fail statutory tests (e.g., Mens Rea + Actus Reus + Exception Gate; BSA s.23(2) Recovery Filter; CPC s.9 Jurisdiction Gate; Art. 14/19/21 Proportionality Gate).

---

## 3. Standard 4-Step Story Flow (Every Story Across All 15 Subjects)

1. **Step 1 — Setup (Facts)**: Crisp statutory illustration setup (2-line caption + animated scene entry).
2. **Step 2 — Trigger (Action / Event)**: Animated visual transition showing the legally operative act, timeline tick, or threshold crossing.
3. **Step 3 — Predict-Before-Reveal Gate**: Interactive 2–3 option micro-prompt (*"What offence / legal result follows?"*). Student taps to test recall before Step 4 unlocks (or taps *Reveal*).
4. **Step 4 — Verdict + Live "What-If" Mutator + Exam Trap**:
   - Animated Court Verdict Stamp drops with exact **Current Section + Old Section** (e.g., `BNS s.101 | old IPC s.300`).
   - **What-If Toggle**: Flip 1 factual condition → SVG stage & verdict update live!
   - **Exam Trap Banner**: 1-line negative-marking warning + landmark case anchor.

---

## 4. Target Codebase Structure (Implementation Ready)

```text
src/
  components/story-animations/
    StoryAnimationPlayer.tsx      # Shared stepper, Predict Gate, What-If toggle, mobile layout
    SpatialSceneSvg.tsx           # Archetype A renderer
    EscalationMeterSvg.tsx        # Archetype B renderer
    StatutoryTimelineSvg.tsx      # Archetype C renderer
    DecisionGateSvg.tsx           # Archetype D renderer
    StoryLibraryHub.tsx           # Subject switcher & story picker
  data/story-animations/
    types.ts                      # StoryAnimation, StoryStep, WhatIfMutation, PredictCheck
    index.ts                      # Registry of all subject story packs
    bnsStories.ts                 # Pilot #1 (10 BNS 2023 statutory illustration stories)
    cpcStories.ts                 # Phase 2+
    ...
```

## 5. Rollout Order
- **Pilot #1**: `01-BNS-IPC-STORIES.md` (10 stories covering all 4 archetypes) + shared `<StoryAnimationPlayer />` wired into **Visual Learning** & **BNS Learning Centre**.
- **Wave 2**: CPC, Evidence/BSA, BNSS/CrPC, Constitution.
- **Wave 3**: Contract, TPA, Specific Relief, Limitation, NI Act.
- **Wave 4**: Criminal Minor Acts, TN Tenancy, Family Laws, GK, Reasoning.

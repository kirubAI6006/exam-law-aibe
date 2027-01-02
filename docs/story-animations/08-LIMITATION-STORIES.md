# Subject 08: Limitation Act, 1963 — Story-Illustration Animations

**Target Code File**: `src/data/story-animations/limitationStories.ts`
**Total Stories**: 5 core limitation computation stories

1. **Section 3 Mandatory Bar vs Section 5 Condonation (Suits vs Appeals!)** (`Limitation ss.3, 5`, `decision-gate`)
   - *Facts*: Suit filed 1 day late with genuine medical excuse vs Appeal filed 10 days late with sufficient cause.
   - *Animation*: Gate 1 rejects Suit immediately (`s.5` NEVER applies to original suits or `Order XXI` execution!); Gate 2 allows condonation for Appeal/Application!
   - *Exam Trap*: **#1 Limitation Trap** — Section 5 does NOT apply to Suits!
2. **Legal Disability & Continuous Running of Time** (`Limitation ss.6–9`, `statutory-timeline`)
   - *Facts*: Minor (age 14) acquires right to sue on 3-year money claim → clock pauses until age 18 → **3-year cap under `s.8`**!
   - *What-If*: Toggle "Cause of action arose when plaintiff was sane/adult, then became insane 1 year later" → Under `s.9`, once time begins to run, NO subsequent disability stops it!
3. **Exclusion of Time — Certified Copy & Wrong Court** (`Limitation ss.12, 14`, `statutory-timeline`)
   - *Facts*: Animated calendar strips out: Day of judgment (`s.12(1)`), Time requisite for certified copy (`s.12(2)`), and Bona fide prosecution in court lacking jurisdiction (`s.14`).
4. **Fresh Period of Limitation — Acknowledgement & Part Payment** (`Limitation ss.18–19`, `statutory-timeline`)
   - *Facts*: 3-year loan clock reaches Year 2.5 → Debtor signs written acknowledgement (`s.18`) → Clock **RESETS TO ZERO** for a fresh 3 years!
   - *What-If*: Toggle "Acknowledgement signed AFTER 3-year expiry" → Does NOT revive under `s.18` (only a fresh express promise under `ICA s.25(3)` works!).
5. **Bar of Remedy vs Extinguishment of Right (Adverse Possession)** (`Limitation s.27`, `escalation-meter`)
   - *Facts*: Ordinary debt after 3 years → Remedy barred, right survives; Immovable property after 12 years adverse possession (`Art. 65`) → **Title itself extinguished (`s.27`)**!

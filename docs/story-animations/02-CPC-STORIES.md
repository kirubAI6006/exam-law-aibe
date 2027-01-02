# Subject 02: Code of Civil Procedure, 1908 (CPC) — Story-Illustration Animations

**Target Code File**: `src/data/story-animations/cpcStories.ts`
**Total Stories**: 6 core civil procedure stories

1. **Exclusion of Civil Court Jurisdiction — The 7-Gate Dhulabhai Test** (`CPC s.9`, `decision-gate`)
   - *Facts*: Tax authority imposes ultra vires levy; statute says "final".
   - *What-If*: Toggle "Authority followed statute & provided adequate remedy" → Civil suit barred.
   - *Case*: *Dhulabhai v. State of M.P. (AIR 1969 SC 78)*.
2. **Res Sub Judice vs Res Judicata — Two Courts, Same Dispute** (`CPC ss.10–11`, `spatial-scene`)
   - *Facts*: Suit 1 pending in Chennai; Party files Suit 2 in Madurai on same matter.
   - *What-If*: Toggle "Suit 1 finally decided on merits" → flips from **Stay of Suit (`s.10`)** to **Complete Bar (`s.11` Res Judicata)**.
   - *Trap*: `s.10` stays only trial (not institution/interim injunction); `s.11` bars entire subsequent suit.
3. **Place of Suing — Immovable Property vs Personal Wrong** (`CPC ss.16–20`, `spatial-scene`)
   - *Facts*: Plaintiff lives in Chennai, Defendant in Salem, land in Coimbatore.
   - *What-If*: Toggle "Dispute is breach of contract (not land)" → venue shifts from Coimbatore (`s.16`) to Defendant's residence / Cause of action (`s.20`).
4. **Inherent vs Pecuniary/Territorial Jurisdiction** (`CPC s.21`, `decision-gate`)
   - *Facts*: Small Causes Court tries a title suit vs valuation error raised in 2nd appeal.
   - *What-If*: Toggle "Objection raised at earliest stage + failure of justice".
   - *Case*: *Kiran Singh v. Chaman Paswan (AIR 1954 SC 340)*.
5. **Written Statement 30/90-Day Clock & Ex-Parte Decree** (`Order VIII Rule 1 & Order IX Rule 13`, `statutory-timeline`)
   - *Facts*: Summons served on Day 0 → 30 days normal → 90 days max (directory in ordinary civil suits, mandatory 120 days in Commercial Suits!).
   - *What-If*: Toggle "Commercial Suit (Commercial Courts Act)" → 120-day hard forfeit bar!
   - *Case*: *SCG Contracts India Pvt. Ltd. v. K.S. Chamankar (2019)*.
6. **Temporary Injunction — The 3-Pillar Balance Scale** (`Order XXXIX Rules 1–2`, `decision-gate`)
   - *Facts*: Prima Facie Case + Balance of Convenience + Irreparable Injury gates.
   - *What-If*: Toggle "Money damages adequate remedy" → Irreparable injury gate fails → Injunction refused.

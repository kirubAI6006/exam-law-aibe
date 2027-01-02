# Subject 06: Transfer of Property Act, 1882 (TPA) — Story-Illustration Animations

**Target Code File**: `src/data/story-animations/tpaStories.ts`
**Total Stories**: 6 core property law stories

1. **Transfer to Unborn Person & Rule Against Perpetuity** (`TPA ss.13–14`, `statutory-timeline`)
   - *Facts*: `A` transfers land to `B` for life, then to `B`'s unborn child.
   - *Animation*: Timeline showing Prior Life Interest → Birth of Unborn before prior estate ends → Vesting cannot exceed `Life(s) in being + Minority (18 years)`.
   - *What-If*: Toggle "Limited life interest given to unborn child instead of absolute interest" → Fails `s.13` → Transfer VOID!
2. **Vested Interest vs Contingent Interest** (`TPA ss.19, 21`, `decision-gate`)
   - *Facts*: "To `B` on death of `A`" (certain event → **Vested**, heritable immediately) vs "To `B` if `B` marries `C`" (uncertain event → **Contingent**).
   - *What-If*: Toggle "`B` dies before `A`" → Vested passes to `B`'s heirs; Contingent lapses!
3. **Doctrine of Election — Approbate & Reprobate** (`TPA s.35`, `decision-gate`)
   - *Facts*: `A` professes to transfer `C`'s house to `B` and in the SAME deed gifts ₹50 lakh to `C`.
   - *What-If*: Toggle "`C` dissents and keeps house" → `C` forfeits the ₹50 lakh benefit.
4. **Ostensible Owner & Feeding the Grant by Estoppel** (`TPA ss.41, 43`, `spatial-scene`)
   - *Facts*: Real owner lets brother appear on revenue records; bona fide purchaser buys after reasonable inquiry (`s.41`).
   - *What-If*: Toggle "Purchaser failed to check encumbrance / revenue records" → Fails `s.41` protection!
5. **Lis Pendens — Transfer During Pending Litigation** (`TPA s.52`, `spatial-scene`)
   - *Facts*: Suit for title pending; Defendant sells house mid-suit to `X`.
   - *Animation*: Court freeze-lock binds `X` to final decree outcome (transfer is NOT void ab initio — it is **subservient** to decree!).
   - *Trap*: `s.52` applies even if purchaser had NO notice of suit (*Bellamy v. Sabine*).
6. **Part Performance Shield & 6 Types of Mortgage** (`TPA ss.53A, 58`, `escalation-meter`)
   - *Facts*: Written signed agreement + Possession + Willingness → `s.53A` Shield (defence only, not sword of title!).
   - *What-If*: Toggle "Unregistered agreement post-2001 Amendment (`s.17(1A)` Registration Act)" → `s.53A` shield unavailable!

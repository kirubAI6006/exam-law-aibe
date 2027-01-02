import type { LegalStoryAnimation } from './types';

/**
 * Wave 3 — Subject 06: Transfer of Property Act, 1882 (TPA)
 * 6 High-Yield Property Law Story Animations
 */
export const TPA_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'tpa-story-01-perpetuity',
    subjectId: 'tpa',
    number: 1,
    title: 'Transfer to Unborn & Rule Against Perpetuity',
    subtitle: 'TPA ss.13–14: Prior Life Estate + Absolute Interest + Life(s) + 18 yrs!',
    archetype: 'statutory-timeline',
    currentSection: 'TPA ss.13–14',
    oldSection: 'TPA 1882 ss.13–14',
    verdictLabel: 'VALID — VESTS WITHIN LIFE + MINORITY (TPA s.14)',
    verdictTone: 'emerald',
    examTrap: 'Section 13 requires ABSOLUTE interest (whole remaining interest) to the unborn — giving a mere LIFE estate to an unborn person is VOID! Under s.14, maximum perpetuity period is Life(s) in being + Minority (18 years) (+ gestation if applicable).',
    landmarkCase: 'Girjesh Dutt v. Data Din (AIR 1934 Oudh 35) · Whitby v. Mitchell',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A transfers land to B for life, then ABSOLUTELY to B’s unborn child',
        narration: 'Because property cannot be transferred directly to an unborn person, A creates a prior life estate in living person B first (s.13).',
        timeline: {
          title: 'TPA ss.13–14 Unborn Transfer Clock',
          nodes: [
            { label: 'Prior Estate', sublabel: 'B (Living) for Life', status: 'done' },
            { label: 'Child Born', sublabel: 'Before B Dies', status: 'active' },
            { label: 'Age 18', sublabel: 'Max Vesting Limit', status: 'pending' },
            { label: 'Absolute', sublabel: 'Full Ownership', status: 'pending' },
          ],
          highlightBadge: 'Max Perpetuity = Life(s) in Being + 18 Years (Minority)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'B’s child is born during B’s lifetime → Interest vests immediately!',
        narration: 'The child receives the WHOLE remaining absolute interest (s.13) and vesting is not postponed beyond age 18 (s.14).',
        timeline: {
          title: 'Both s.13 & s.14 Satisfied!',
          nodes: [
            { label: 'B (Life)', sublabel: 'Prior Estate ✓', status: 'done' },
            { label: 'Child Born', sublabel: 'In Existence ✓', status: 'done' },
            { label: 'Absolute', sublabel: 'Whole Interest ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'What is the maximum period vesting can be postponed under TPA s.14?',
        narration: 'Recall the exact statutory formula of Section 14 TPA.',
        timeline: {
          title: 'Predict: Rule Against Perpetuity Limit (TPA s.14)',
          nodes: [
            { label: 'Life(s) in Being', sublabel: 'Living persons', status: 'done' },
            { label: '+ Extra Period', sublabel: 'Predict Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'VALID — Life(s) in Being + Minority (18 Years) u/TPA s.14!',
        narration: 'Vesting may be postponed up to the lifetime of one or more living persons PLUS the minority (18 years) of the unborn beneficiary (note: English law is 21 years; Indian TPA s.14 is 18 years!).',
        timeline: {
          title: 'Verdict: Valid Transfer to Unborn (TPA ss.13–14)',
          nodes: [
            { label: 'Prior Life', sublabel: 's.13 Met', status: 'done' },
            { label: 'Life + 18 Yrs', sublabel: 's.14 Met', status: 'done' },
            { label: 'Absolute', sublabel: 'Valid ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Under Section 14 of the Transfer of Property Act, vesting of property cannot be postponed beyond:',
      options: [
        {
          id: '18',
          label: 'Lifetime of one or more living persons + Minority (18 years) of unborn beneficiary',
          isCorrect: true,
          feedback: 'Correct! Indian TPA s.14 fixes minority at 18 years (unlike English law’s 21 years).',
        },
        {
          id: '25',
          label: 'Lifetime of living person + Age 25 of unborn beneficiary',
          isCorrect: false,
          feedback: 'Incorrect. Postponing vesting until age 25 violates s.14 and renders the transfer VOID!',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Deed gives only a LIFE estate to unborn child (or postpones vesting till age 25)',
      mutatedHeadline: 'VOID TRANSFER — Violates TPA s.13 & s.14!',
      mutatedNarration: 'Giving a limited life interest to an unborn person fails s.13 (Girjesh Dutt v. Data Din), and postponing vesting beyond age 18 (e.g., age 25) violates s.14 → subsequent transfer is VOID!',
      mutatedVerdict: 'VOID — VIOLATES TPA ss.13–14',
      mutatedSection: 'TPA ss.13–14 (Transfer Fails)',
      mutatedTone: 'rose',
      timeline: {
        title: 'Age 25 / Life Estate to Unborn → VOID!',
        nodes: [
          { label: 'B (Life)', sublabel: 'Valid Prior', status: 'done' },
          { label: 'Unborn (Age 25)', sublabel: 'Exceeds 18! VOID', status: 'blocked' },
        ],
        highlightBadge: 'TPA s.16: Prior valid estate survives; void ulterior transfer fails!',
      },
    },
  },
  {
    id: 'tpa-story-02-vested-contingent',
    subjectId: 'tpa',
    number: 2,
    title: 'Vested Interest (s.19) vs Contingent Interest (s.21)',
    subtitle: 'Certain event (Death of A) vs Uncertain event (B marrying C)',
    archetype: 'decision-gate',
    currentSection: 'TPA ss.19 & 21',
    oldSection: 'TPA 1882 ss.19 & 21',
    verdictLabel: 'VESTED INTEREST — PASSES TO B’s HEIRS (TPA s.19)',
    verdictTone: 'emerald',
    examTrap: 'Death of a person is a CERTAIN event (even though date is uncertain)! So "To B on death of A" = VESTED interest (s.19) — if B dies before A, B’s heirs inherit it! By contrast, a Contingent interest (s.21) is NOT heritable if contingency hasn’t happened.',
    landmarkCase: 'Rajesh Kanta Roy v. Shanti Debi (AIR 1957 SC 255)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Property transferred "To A for life, then to B on A’s death"',
        narration: 'Does B have to wait until A dies to acquire ownership right, or is B’s title vested TODAY (with possession postponed)?',
        decision: {
          inputLabel: '"To A for life, then to B on A’s death"',
          gates: [
            { label: 'Is A’s Death Certain?', sublabel: 'Bound to happen', status: 'pass' },
            { label: 'Title Vested Today?', sublabel: 'Possession postponed only', status: 'pass' },
          ],
          outputLabel: 'Vested Interest u/TPA s.19!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'B dies BEFORE A! Does B’s share go to B’s legal heirs?',
        narration: 'Because Vested Interest is immediately transferable AND heritable, B’s death before A does NOT defeat it!',
        decision: {
          inputLabel: 'B Dies While A Is Still Alive',
          gates: [
            { label: 'Vested u/TPA s.19', sublabel: 'PASS — Immediate right', status: 'pass' },
            { label: 'Heritable?', sublabel: 'YES — Passes to B’s heirs!', status: 'pass' },
          ],
          outputLabel: 'B’s Heirs Take Property on A’s Death!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'A transfers land to B "on the death of C." B dies before C. Who gets the land when C dies?',
        narration: 'Distinguish TPA s.19 (Vested) from s.21 (Contingent).',
        decision: {
          inputLabel: 'B Dies Before Certain Event (C’s Death)',
          gates: [
            { label: 'Interest Type', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'B’s HEIRS INHERIT — Vested Interest Survives B’s Death (TPA s.19)',
        narration: 'Under TPA s.19, a vested interest is NOT defeated by the death of the transferee before he obtains possession.',
        decision: {
          inputLabel: 'TPA s.19 Explanation',
          gates: [
            { label: 'Certain Event', sublabel: 'Death is certain', status: 'pass' },
            { label: 'Heritable & Transferable', sublabel: 'PASS', status: 'pass' },
          ],
          outputLabel: 'VESTED — PASSES TO B’s HEIRS (s.19)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'Property is transferred "to B on the death of A." B dies while A is still alive. What happens to B’s interest?',
      options: [
        {
          id: 'heirs',
          label: 'It is a VESTED interest (s.19) and passes to B’s legal heirs',
          isCorrect: true,
          feedback: 'Correct! Death is a certain event, so B’s interest vested immediately and is heritable.',
        },
        {
          id: 'lapses',
          label: 'It lapses back to the transferor because B never got possession',
          isCorrect: false,
          feedback: 'Incorrect. Postponement of enjoyment/possession does NOT prevent vesting u/TPA s.19.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Transfer says "To B IF B marries C" & B dies unmarried',
      mutatedHeadline: 'CONTINGENT INTEREST (s.21) — Lapses When B Dies Unmarried!',
      mutatedNarration: 'Marriage to C is a specified UNCERTAIN event (TPA s.21). Since the condition never happened before B’s death, the contingent interest lapses and B’s heirs get nothing!',
      mutatedVerdict: 'CONTINGENT INTEREST LAPSES (TPA s.21)',
      mutatedSection: 'TPA s.21 (Uncertain Event)',
      mutatedTone: 'rose',
      decision: {
        inputLabel: '"To B if B marries C" (B dies unmarried)',
        gates: [
          { label: 'Uncertain Event?', sublabel: 'YES — Contingent (s.21)', status: 'fail' },
          { label: 'Condition Met?', sublabel: 'FAIL — B died unmarried', status: 'fail' },
        ],
        outputLabel: 'INTEREST LAPSES (TPA s.21)',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'tpa-story-03-election',
    subjectId: 'tpa',
    number: 3,
    title: 'Doctrine of Election — Approbate & Reprobate',
    subtitle: 'TPA s.35: Cannot take the ₹50L benefit AND refuse the transfer of your house!',
    archetype: 'decision-gate',
    currentSection: 'TPA s.35',
    oldSection: 'TPA 1882 s.35',
    verdictLabel: 'MUST ELECT: CONFIRM OR DISSENT (TPA s.35)',
    verdictTone: 'amber',
    examTrap: 'Qui approbat non reprobat (He who accepts cannot reject)! Under s.35, if the real owner C dissents, the ₹50L benefit reverts to transferor A (or his representatives) who must compensate disappointed transferee B if transfer was for consideration or transferor died!',
    landmarkCase: 'Cooper v. Cooper (1874) · Muhammad Afzal v. Ghulam Kasim (1903 PC)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'In ONE deed, A transfers C’s house to B AND gifts ₹50 Lakh to C',
        narration: 'A has no title to C’s house, yet professes to transfer it to B while conferring a direct ₹50L benefit on C in the SAME instrument.',
        decision: {
          inputLabel: 'Single Deed: C’s House → B + ₹50L → C',
          gates: [
            { label: 'Same Transaction?', sublabel: 'YES — One deed', status: 'pass' },
            { label: 'Direct Benefit to C?', sublabel: 'YES — ₹50 Lakh', status: 'pass' },
            { label: 'Duty to Elect (s.35)', sublabel: 'Triggered!', status: 'pass' },
          ],
          outputLabel: 'C Must Choose: Confirm or Dissent!',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'C tries to KEEP the house AND pocket the ₹50 Lakh!',
        narration: 'Section 35 blocks blowing hot and cold — C must either confirm the whole deed (give house, take ₹50L) or dissent (keep house, forfeit ₹50L).',
        decision: {
          inputLabel: 'C Attempts Both House + ₹50L',
          gates: [
            { label: 'Approbate & Reprobate?', sublabel: 'BARRED u/TPA s.35!', status: 'fail' },
          ],
          outputLabel: 'Blocked — Election Mandatory!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'If C chooses to KEEP his house (dissents), what happens to the ₹50L gift?',
        narration: 'Apply TPA s.35 (Doctrine of Election).',
        decision: {
          inputLabel: 'C Dissents & Keeps Own House',
          gates: [
            { label: 'Fate of ₹50L Gift', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'C FORFEITS THE ₹50L BENEFIT — Reverts to A (TPA s.35)',
        narration: 'Dissenting owner C relinquishes the benefit conferred by the deed; it reverts to transferor A (subject to compensating disappointed transferee B if applicable).',
        decision: {
          inputLabel: 'TPA s.35 Election Outcome',
          gates: [
            { label: 'C Keeps House', sublabel: 'Dissent', status: 'pass' },
            { label: '₹50L Forfeited', sublabel: 'Reverts to A', status: 'pass' },
          ],
          outputLabel: 'BENEFIT FORFEITED (TPA s.35)',
          outputTone: 'amber',
        },
      },
    ],
    predict: {
      prompt: 'In one deed, A professes to transfer C’s farm to B and gifts ₹50L to C. C dissents and keeps the farm. What happens to the ₹50L?',
      options: [
        {
          id: 'forfeit',
          label: 'C must relinquish the ₹50L benefit, which reverts to A (TPA s.35)',
          isCorrect: true,
          feedback: 'Correct! Under TPA s.35, the dissenting owner cannot retain the benefit conferred under the same instrument.',
        },
        {
          id: 'keep',
          label: 'C can keep both the farm and the ₹50L',
          isCorrect: false,
          feedback: 'Incorrect. Doctrine of Election forbids approbating and reprobating the same instrument.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: C knowingly enjoys the ₹50L benefit for 2 full years without expressing dissent',
      mutatedHeadline: 'DEEMED ELECTION TO CONFIRM — Statutory 2-Year Rule (TPA s.35)!',
      mutatedNarration: 'Under TPA s.35, if C enjoys the benefit for TWO YEARS without dissenting, C is statutorily presumed to have CONFIRMED the transfer of his house to B!',
      mutatedVerdict: 'DEEMED CONFIRMATION AFTER 2 YEARS (TPA s.35)',
      mutatedSection: 'TPA s.35 (2-Year Enjoyment Rule)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'C Enjoys ₹50L for 2 Years',
        gates: [
          { label: '2-Year Enjoyment', sublabel: 'PASS — Statutory presumption', status: 'pass' },
          { label: 'Transfer Confirmed', sublabel: 'House goes to B!', status: 'pass' },
        ],
        outputLabel: 'DEEMED CONFIRMATION (2 YRS)',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'tpa-story-04-ostensible-owner',
    subjectId: 'tpa',
    number: 4,
    title: 'Ostensible Owner (s.41) — Bona Fide Inquiry Shield',
    subtitle: 'Real owner lets brother hold title → Purchaser’s Reasonable Care check',
    archetype: 'spatial-scene',
    currentSection: 'TPA s.41',
    oldSection: 'TPA 1882 s.41',
    verdictLabel: 'PURCHASER PROTECTED (TPA s.41)',
    verdictTone: 'emerald',
    examTrap: 'Section 41 is a statutory exception to Nemo Dat Quod Non Habet! All 4 elements MUST exist: (1) Ostensible owner, (2) Real owner’s consent, (3) Consideration, AND (4) Transferee took REASONABLE CARE to ascertain title & acted in good faith!',
    landmarkCase: 'Ramcoomar Koondoo v. Macqueen (1872) 11 Beng LR 46 (PC)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Real owner A puts land in brother B’s name on all revenue records',
        narration: 'With A’s express consent, B appears to the entire world as full ostensible owner.',
        spatial: {
          zoneLabel: 'REAL OWNER PERMITS OSTENSIBLE OWNERSHIP',
          zoneTone: 'neutral',
          actors: [
            { id: 'a', label: 'A (Real Owner)', sublabel: 'Consents silently', x: 155, y: 185, tone: 'slate', shape: 'person' },
            { id: 'b', label: 'B (Ostensible)', sublabel: 'Name on Patta/Deed', x: 325, y: 185, tone: 'amber', shape: 'person' },
            { id: 'p', label: 'P (Purchaser)', sublabel: 'Checks EC & Title', x: 495, y: 185, tone: 'blue', shape: 'person' },
          ],
          arrows: [{ x1: 370, y1: 185, x2: 450, y2: 185, label: 'Sale for Value', tone: 'blue' }],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'P inspects revenue records & Encumbrance Certificate, pays full price',
        narration: 'After acting in good faith and taking reasonable care, P buys the land from B. Later, real owner A sues to cancel P’s sale!',
        spatial: {
          zoneLabel: 'TPA s.41 SHIELD BLOCKS REAL OWNER’S CLAIM',
          zoneTone: 'safe',
          actors: [
            { id: 'a', label: 'A (Estopped)', sublabel: 'Cannot void sale', x: 180, y: 185, tone: 'rose', shape: 'person' },
            { id: 'p', label: 'P (Protected ✓)', sublabel: 'Bona Fide + Inquiry', x: 460, y: 185, tone: 'emerald', shape: 'person', pulse: true },
          ],
          barriers: [{ x1: 320, y1: 105, x2: 320, y2: 265, label: 'TPA s.41 Shield', blocked: true }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can real owner A void the sale against bona fide purchaser P who took reasonable care?',
        narration: 'Apply TPA s.41 (Ramcoomar Koondoo v. Macqueen).',
        spatial: {
          zoneLabel: 'CHECK: TPA s.41 PROTECTION',
          zoneTone: 'neutral',
          actors: [
            { id: 'a', label: 'A', sublabel: 'Real owner', x: 200, y: 185, tone: 'slate', shape: 'person' },
            { id: 'p', label: 'P', sublabel: 'Paid value + Checked records', x: 440, y: 185, tone: 'emerald', shape: 'person' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'SALE VALID — Purchaser P Protected under TPA s.41!',
        narration: 'Real owner A is estopped from disputing B’s authority because A held B out as owner and P paid consideration in good faith after reasonable inquiry.',
        spatial: {
          zoneLabel: 'VERDICT: PURCHASER PROTECTED (TPA s.41)',
          zoneTone: 'safe',
          actors: [
            { id: 'p', label: 'P Keeps Title ✓', sublabel: 'TPA s.41 Shield', x: 320, y: 185, tone: 'emerald', shape: 'prop' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Real owner A lets B hold title & revenue records. P buys from B for value in good faith after checking records. Can A void the sale?',
      options: [
        {
          id: 'protected',
          label: 'No — Sale is protected under TPA s.41 (Transfer by Ostensible Owner)',
          isCorrect: true,
          feedback: 'Correct! All four ingredients of TPA s.41 are met, estopping A from challenging P’s title.',
        },
        {
          id: 'void',
          label: 'Yes — Sale is automatically void because B was not real owner',
          isCorrect: false,
          feedback: 'Incorrect. TPA s.41 is an express statutory exception to Nemo Dat Quod Non Habet.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: P NEVER checked the Encumbrance Certificate or title deeds (Zero Inquiry)',
      mutatedHeadline: 's.41 SHIELD LOST — Failure to Take Reasonable Care!',
      mutatedNarration: 'Because P failed to make reasonable inquiry into B’s power to transfer, the mandatory proviso of TPA s.41 fails → Real owner A recovers the property!',
      mutatedVerdict: 'SALE VOIDABLE BY A — NO REASONABLE CARE',
      mutatedSection: 'TPA s.41 Proviso (Inquiry Failed)',
      mutatedTone: 'rose',
      spatial: {
        zoneLabel: 'NO INQUIRY BY PURCHASER → TPA s.41 SHIELD COLLAPSES!',
        zoneTone: 'danger',
        actors: [
          { id: 'a', label: 'A Recovers Land', sublabel: 'Real Owner Wins', x: 205, y: 185, tone: 'emerald', shape: 'person' },
          { id: 'p', label: 'P Loses Shield', sublabel: 'Zero Inquiry!', x: 440, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
        ],
      },
    },
  },
  {
    id: 'tpa-story-05-lis-pendens',
    subjectId: 'tpa',
    number: 5,
    title: 'Lis Pendens — Transfer During Pending Suit (TPA s.52)',
    subtitle: 'Not Void Ab Initio — Strictly Subservient to the Court’s Final Decree!',
    archetype: 'spatial-scene',
    currentSection: 'TPA s.52',
    oldSection: 'TPA 1882 s.52',
    verdictLabel: 'TRANSFER BOUND BY FINAL DECREE (TPA s.52)',
    verdictTone: 'amber',
    examTrap: 'Classic Trap: A pendente lite transfer u/s 52 is NOT void ab initio! It is VALID between seller & buyer, but strictly SUBSERVIENT to the decree. Notice to buyer is IMMATERIAL (Bellamy v. Sabine)!',
    landmarkCase: 'Bellamy v. Sabine (1857) · Thomson Press (India) Ltd. v. Nanak Builders (2013) 5 SCC 397',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Title Suit over House X is pending between Plaintiff P and Defendant D',
        narration: 'The suit is non-collusive and a right to immovable property is directly and specifically in question.',
        spatial: {
          zoneLabel: 'TITLE SUIT PENDING IN COURT (LIS PENDENS ACTIVE)',
          zoneTone: 'neutral',
          actors: [
            { id: 'p', label: 'Plaintiff P', sublabel: 'Claims Title', x: 165, y: 185, tone: 'blue', shape: 'person' },
            { id: 'h', label: 'House X', sublabel: 'Sub Judice', x: 325, y: 185, tone: 'amber', shape: 'prop', pulse: true },
            { id: 'd', label: 'Defendant D', sublabel: 'In Possession', x: 485, y: 185, tone: 'slate', shape: 'person' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Mid-suit, Defendant D secretly sells House X to Buyer X!',
        narration: 'Buyer X had zero knowledge of the pending suit, yet TPA s.52 automatically binds Buyer X to the final judgment!',
        spatial: {
          zoneLabel: 'PENDENTE LITE SALE — COURT FREEZE LOCK APPLIES',
          zoneTone: 'danger',
          actors: [
            { id: 'd', label: 'Defendant D', sublabel: 'Sells Mid-Suit', x: 195, y: 185, tone: 'rose', shape: 'person' },
            { id: 'x', label: 'Buyer X', sublabel: 'Bound by Decree!', x: 445, y: 185, tone: 'amber', shape: 'person', pulse: true },
          ],
          arrows: [{ x1: 245, y1: 185, x2: 395, y2: 185, label: 'Subservient to Decree (s.52)', tone: 'rose' }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Plaintiff P wins the suit. Can Buyer X defend possession saying "I bought without notice of the suit"?',
        narration: 'Apply TPA s.52 (Bellamy v. Sabine & Thomson Press).',
        spatial: {
          zoneLabel: 'CHECK: DOES BONA FIDE "NO NOTICE" DEFEAT s.52?',
          zoneTone: 'neutral',
          actors: [
            { id: 'p', label: 'P (Decree Holder)', sublabel: 'Won Suit', x: 200, y: 185, tone: 'emerald', shape: 'person' },
            { id: 'x', label: 'Buyer X', sublabel: 'No Notice Plea', x: 440, y: 185, tone: 'amber', shape: 'person' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NO — Buyer X Bound by Decree Regardless of Notice (TPA s.52)!',
        narration: 'Lis Pendens rests on public necessity (not notice): if parties could defeat decrees by selling mid-suit, litigation would never end. Sale is valid only if D wins!',
        spatial: {
          zoneLabel: 'VERDICT: SUBSERVIENT TO DECREE (TPA s.52)',
          zoneTone: 'safe',
          actors: [
            { id: 'p', label: 'P Gets House ✓', sublabel: 'Decree Enforced vs X', x: 320, y: 185, tone: 'emerald', shape: 'prop' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'What is the exact legal effect of a transfer made during pendency of a title suit under TPA s.52?',
      options: [
        {
          id: 'subservient',
          label: 'NOT void ab initio — Valid between parties but strictly subservient to the final decree (even without notice)',
          isCorrect: true,
          feedback: 'Correct! Thomson Press (2013) clarified s.52 does not wipe out the sale ab initio; it subjects it to the court’s decree.',
        },
        {
          id: 'void',
          label: 'Automatically void ab initio even if the seller ultimately wins the suit',
          isCorrect: false,
          feedback: 'Incorrect. If seller D wins the suit, Buyer X’s title stands completely valid!',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: The pending suit was a COLLUSIVE (sham) suit staged by P & D to cheat Buyer X',
      mutatedHeadline: 's.52 DOES NOT APPLY — Collusive Suits Expressly Excluded!',
      mutatedNarration: 'Section 52 expressly requires a suit "which is NOT collusive." A fraudulent/collusive suit cannot bind a bona fide transferee!',
      mutatedVerdict: 'LIS PENDENS BARRED — COLLUSIVE SUIT EXCLUDED',
      mutatedSection: 'TPA s.52 ("Not Collusive" Requirement)',
      mutatedTone: 'emerald',
      spatial: {
        zoneLabel: 'COLLUSIVE SUIT → TPA s.52 DOES NOT BIND BUYER X!',
        zoneTone: 'safe',
        actors: [
          { id: 'x', label: 'Buyer X Protected ✓', sublabel: 'Sham Suit Ignored', x: 320, y: 185, tone: 'emerald', shape: 'prop' },
        ],
      },
    },
  },
  {
    id: 'tpa-story-06-part-performance',
    subjectId: 'tpa',
    number: 6,
    title: 'Part Performance Shield (s.53A) & 2001 Registration Lock',
    subtitle: 'Shield (Defence Only), NEVER a Sword of Title!',
    archetype: 'escalation-meter',
    currentSection: 'TPA s.53A',
    oldSection: 'TPA 1882 s.53A (2001 Amend)',
    verdictLabel: 's.53A SHIELD AVAILABLE — POSSESSION PROTECTED',
    verdictTone: 'emerald',
    examTrap: 'Post-2001 Amendment (Registration Act s.17(1A)): An agreement to sell with possession MUST BE REGISTERED to claim s.53A shield! And s.53A gives NO title — only a defensive shield (Prabodh Kumar Das)!',
    landmarkCase: 'Shrimant Shamrao Suryavanshi v. Pralhad Bhairoba Suryavanshi (2002) 3 SCC 676',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Buyer pays 90% price under written REGISTERED Agreement & takes possession',
        narration: 'Seller later refuses to execute final Sale Deed and sues to evict Buyer.',
        escalation: {
          title: 'TPA s.53A Part Performance Checklist',
          stages: [
            { label: 'Written + Signed', section: 'TPA s.53A', detail: 'Contract for value', tone: 'blue' },
            { label: 'Registered', section: 'Reg Act s.17(1A)', detail: 'Post-2001 Mandate', tone: 'amber' },
            { label: 'Possession', section: 'Part Performed', detail: 'In furtherance', tone: 'emerald' },
            { label: 'Ready & Willing', section: 'Balance 10%', detail: 'Shield Active!', tone: 'emerald' },
          ],
          activeIndex: 3,
          metricLabel: 'Status',
          metricValue: 'All 4 Pillars Met',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Buyer raises TPA s.53A as a DEFENSIVE SHIELD against Seller’s eviction suit!',
        narration: 'Even if limitation for filing a Specific Performance suit has expired, Buyer can STILL defend possession u/s 53A (Shrimant Shamrao, 2002)!',
        escalation: {
          title: 'Shield (Defence) vs Sword (Title)',
          stages: [
            { label: 'Written', section: '✓', detail: 'Signed', tone: 'emerald' },
            { label: 'Registered', section: '✓', detail: '2001 Rule', tone: 'emerald' },
            { label: 'Defensive Shield', section: 'TPA s.53A', detail: 'BLOCKS EVICTION!', tone: 'emerald' },
          ],
          activeIndex: 2,
          metricLabel: 'Nature of Right',
          metricValue: 'SHIELD ONLY (Not Title)',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can Buyer use TPA s.53A to protect possession even after limitation for Specific Performance expires?',
        narration: 'Apply Shrimant Shamrao Suryavanshi (2002).',
        escalation: {
          title: 'Predict: s.53A Shield After Limitation Expires',
          stages: [
            { label: 'Suit Barred', section: 'Limitation', detail: 'Cannot sue for SP', tone: 'amber' },
            { label: 's.53A Defence', section: 'Predict Below', detail: 'Shield still alive?', tone: 'blue' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Limitation Bars the Remedy (Suit), NOT the s.53A Defence!',
        narration: 'Supreme Court in Shrimant Shamrao (2002) held a transferee in possession can invoke s.53A as a shield to protect possession even if a suit for specific performance is time-barred.',
        escalation: {
          title: 'Verdict: s.53A Shield Protects Possession',
          stages: [
            { label: 'Registered Deed', section: 's.17(1A)', detail: 'Mandatory', tone: 'emerald' },
            { label: 'Shield Alive', section: 'TPA s.53A', detail: 'Blocks Seller Eviction', tone: 'emerald' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'Can a buyer in possession under a registered agreement invoke TPA s.53A as a defence even if limitation for Specific Performance has expired?',
      options: [
        {
          id: 'yes',
          label: 'Yes — Limitation bars the suit, NOT the defensive shield under s.53A (Shrimant Shamrao)',
          isCorrect: true,
          feedback: 'Correct! Section 53A is a defensive shield that survives expiry of limitation for filing a suit.',
        },
        {
          id: 'no',
          label: 'No — Once specific performance is time-barred, s.53A automatically dies',
          isCorrect: false,
          feedback: 'Incorrect. Shrimant Shamrao Suryavanshi (2002) expressly upheld the s.53A defence despite time-barred SP suit.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Agreement to Sell with possession was executed in 2022 WITHOUT Registration',
      mutatedHeadline: 's.53A SHIELD BARRED — 2001 Amendment Makes Registration Mandatory!',
      mutatedNarration: 'After the 24 Sept 2001 Amendment (Registration Act s.17(1A)), an unregistered agreement to sell with possession has ZERO effect for the purposes of TPA s.53A!',
      mutatedVerdict: 'NO s.53A SHIELD — UNREGISTERED POST-2001',
      mutatedSection: 'Registration Act s.17(1A) + TPA s.53A',
      mutatedTone: 'rose',
      escalation: {
        title: 'Post-2001 Unregistered Agreement → Shield Lost!',
        stages: [
          { label: 'Written', section: '✓', detail: 'Signed', tone: 'blue' },
          { label: 'Unregistered', section: 's.17(1A) FAIL', detail: 'Post-2001 Bar!', tone: 'rose' },
          { label: 's.53A Shield', section: 'DENIED', detail: 'Eviction Allowed', tone: 'rose' },
        ],
        activeIndex: 2,
      },
    },
  },
];

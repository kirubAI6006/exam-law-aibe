import type { LegalStoryAnimation } from './types';

/**
 * Wave 3 — Subject 08: Limitation Act, 1963
 * 5 High-Yield Statutory Computation Story Animations
 */
export const LIMITATION_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'lim-story-01-sec3-vs-sec5',
    subjectId: 'limitation',
    number: 1,
    title: 'Section 3 Mandatory Bar vs Section 5 Condonation Trap',
    subtitle: 'Why s.5 Condonation NEVER applies to Original Suits or Order XXI Execution!',
    archetype: 'decision-gate',
    currentSection: 'Limitation ss.3 & 5',
    oldSection: 'Limitation Act 1963 ss.3 & 5',
    verdictLabel: 'SUIT DISMISSED — s.5 DOES NOT APPLY TO SUITS!',
    verdictTone: 'rose',
    examTrap: '#1 Limitation Trap: Section 5 (Sufficient Cause condonation) applies ONLY to Appeals & Applications — NEVER to Original Suits and NEVER to Execution Applications u/Order XXI CPC! And u/s 3, Court MUST dismiss even if Defendant doesn’t plead limitation!',
    landmarkCase: 'Popat Bahiru Govardhane v. Special LAO (2013) · Collector, Land Acquisition v. Katiji (1987)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Plaintiff files Money Recovery Suit 2 days late with genuine ICU medical proof',
        narration: '3-year limitation expired on Monday; Plaintiff files original plaint on Wednesday with a Section 5 condonation petition.',
        decision: {
          inputLabel: 'Original Suit Filed 2 Days Late + ICU Proof',
          gates: [
            { label: 'Is It an Appeal / App?', sublabel: 'NO — Original Suit!', status: 'fail' },
            { label: 's.5 Applicable?', sublabel: 'Checking s.5 text', status: 'pending' },
            { label: 'Court Duty u/s 3', sublabel: 'Mandatory Dismissal', status: 'pending' },
          ],
          outputLabel: 'Testing Limitation ss.3 & 5...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Section 5 Gate Slams Shut on Original Suits!',
        narration: 'No matter how strong the "sufficient cause" is, Section 5 covers ONLY "any appeal or any application, other than an application under Order XXI CPC."',
        decision: {
          inputLabel: 'Original Suit + s.5 Petition',
          gates: [
            { label: 's.5 Scope', sublabel: 'FAIL — Suits Excluded!', status: 'fail' },
            { label: 's.3 Mandatory Duty', sublabel: 'Dismiss even without plea', status: 'fail' },
          ],
          outputLabel: 'Suit MUST Be Dismissed u/s 3!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a Civil Judge condone a 2-day delay in filing an ORIGINAL SUIT u/s 5 Limitation Act for genuine ICU hospitalization?',
        narration: 'Do not fall for the sympathy trap!',
        decision: {
          inputLabel: 'Original Suit · 2 Days Late · ICU Proof',
          gates: [
            { label: 'Condonation u/s 5?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'DISMISSED u/s 3 — Zero Power to Condone Delay in Original Suits!',
        narration: 'Section 3 is peremptory ("shall be dismissed although limitation has not been set up as a defence"). Section 5 does NOT apply to Suits or Order XXI Execution.',
        decision: {
          inputLabel: 'Limitation ss.3 & 5 Rule',
          gates: [
            { label: 'Original Suits', sublabel: 's.5 BARRED', status: 'fail' },
            { label: 'Order XXI Execution', sublabel: 's.5 BARRED', status: 'fail' },
            { label: 'Appeals / Other Apps', sublabel: 's.5 ALLOWED ✓', status: 'pass' },
          ],
          outputLabel: 'SUIT DISMISSED (LIMITATION s.3)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Does Section 5 of the Limitation Act (Condonation of Delay for sufficient cause) apply to Original Suits or Order XXI Execution Applications?',
      options: [
        {
          id: 'no',
          label: 'NO — Applies ONLY to Appeals and Applications OTHER than Order XXI CPC',
          isCorrect: true,
          feedback: 'Correct! Neither original suits nor Order XXI execution petitions can be condoned under Section 5.',
        },
        {
          id: 'yes',
          label: 'Yes — Applies to all suits if genuine medical proof is shown',
          isCorrect: false,
          feedback: 'Trap! Section 5 strictly excludes Original Suits and Order XXI Execution.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: The 2-day delay was in filing a FIRST APPEAL (not an original suit)',
      mutatedHeadline: 'CONDONABLE u/s 5 — Liberal Approach for Sufficient Cause (Katiji)!',
      mutatedNarration: 'For an Appeal, Section 5 applies! Under Collector v. Katiji (1987), courts adopt a justice-oriented liberal approach to condone genuine ICU delay.',
      mutatedVerdict: 'APPEAL DELAY CONDONED (LIMITATION s.5 ✓)',
      mutatedSection: 'Limitation Act s.5 (Appeals)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'First Appeal · 2 Days Late · ICU Proof',
        gates: [
          { label: 'Is It an Appeal?', sublabel: 'YES — s.5 Applies!', status: 'pass' },
          { label: 'Sufficient Cause?', sublabel: 'YES — ICU Proof', status: 'pass' },
        ],
        outputLabel: 'DELAY CONDONED (s.5)',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'lim-story-02-disability-sec6-9',
    subjectId: 'limitation',
    number: 2,
    title: 'Legal Disability (ss.6–8) & Continuous Running (s.9)',
    subtitle: '3-Year Cap u/s 8 + Once Time Begins to Run, Nothing Stops It (s.9)!',
    archetype: 'statutory-timeline',
    currentSection: 'Limitation ss.6–9',
    oldSection: 'Limitation Act 1963 ss.6–9',
    verdictLabel: '3-YEAR CAP AFTER ATTAINING 18 (LIMITATION s.8)',
    verdictTone: 'amber',
    examTrap: 'Section 8 Special Exception: Even for a 12-year possession suit, disability extension u/s 6 CANNOT exceed 3 YEARS from cessation of disability! And s.6 applies ONLY to Suits & Execution — NEVER to Appeals or Pre-emption suits!',
    landmarkCase: 'Darshan Singh v. Gurdev Singh (1994) 6 SCC 585',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: '14-year-old minor’s ancestral land is encroached (12-year limitation)',
        narration: 'Cause of action arises while child is a minor (legal disability u/s 6: minor, insane, or idiot).',
        timeline: {
          title: 'Legal Disability & s.8 Cap (Limitation ss.6–8)',
          nodes: [
            { label: 'Age 14', sublabel: 'Cause Arises', status: 'done' },
            { label: 'Age 18', sublabel: 'Disability Ends', status: 'active' },
            { label: 'Age 21', sublabel: '3-Yr Cap (s.8)', status: 'pending' },
            { label: 'Age 26', sublabel: 'Normal 12 Yrs', status: 'pending' },
          ],
          highlightBadge: 'Compare: Normal 12 yrs (Age 26) vs s.8 Cap (3 yrs after 18 = Age 21)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Wait — If Normal Period Ends AFTER Age 21, Plaintiff Gets Full Normal Period!',
        narration: 'Section 8 never SHORTENS normal limitation — it caps ONLY the EXTRA extension beyond normal expiry to max 3 years after turning 18!',
        timeline: {
          title: 's.8 Rule: Extra Extension Capped at 3 Yrs After Majority',
          nodes: [
            { label: '3-Yr Loan', sublabel: 'Age 14→17 expired', status: 'done' },
            { label: 'Age 18', sublabel: 'Majority Reached', status: 'done' },
            { label: 'Age 21', sublabel: '3-Yr Window (s.6+8)', status: 'done' },
          ],
          highlightBadge: 'For 3-yr claim arising at Age 14 → Sue up to Age 21!',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under s.9 (Continuous Running of Time), if an ADULT becomes insane 6 months AFTER cause of action arose, does limitation stop?',
        narration: 'Recall Section 9 of the Limitation Act!',
        timeline: {
          title: 'Predict: Subsequent Disability After Clock Starts (s.9)',
          nodes: [
            { label: 'Day 0', sublabel: 'Adult · Sane (Clock Starts)', status: 'done' },
            { label: 'Month 6', sublabel: 'Becomes Insane', status: 'active' },
            { label: 'Clock Stops?', sublabel: 'Predict Below', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NO — Once Time Begins to Run, NO Subsequent Disability Stops It (s.9)!',
        narration: 'Section 6 protects ONLY disability existing AT THE TIME from which period is to be reckoned. Subsequent insanity/disability does NOT pause the running clock (s.9)!',
        timeline: {
          title: 'Verdict: Section 9 Continuous Running Rule',
          nodes: [
            { label: 'Day 0', sublabel: 'Clock Starts', status: 'done' },
            { label: 'Month 6', sublabel: 'Subsequent Insanity', status: 'blocked' },
            { label: 'Year 3', sublabel: 'Expires Normally!', status: 'blocked' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'A sane adult acquires a right to sue on Jan 1, 2024. On June 1, 2024 he becomes insane. Does limitation pause u/s 9?',
      options: [
        {
          id: 'no',
          label: 'No — Once time has begun to run, no subsequent disability stops it (Limitation s.9)',
          isCorrect: true,
          feedback: 'Correct! Legal disability u/s 6 must exist at the initial date when limitation starts running.',
        },
        {
          id: 'yes',
          label: 'Yes — Clock freezes until sanity is restored',
          isCorrect: false,
          feedback: 'Incorrect. Section 9 strictly prohibits pausing a running limitation clock for subsequent disability.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Right to sue arose when child was STILL IN THE WOMB (s.6 Explanation)',
      mutatedHeadline: 'CHILD IN WOMB DEEMED A MINOR — Protected u/Limitation s.6!',
      mutatedNarration: 'Under Explanation to Section 6, "minor" expressly includes a child in the womb — so limitation waits until the child attains 18 years (capped by s.8)!',
      mutatedVerdict: 'CHILD IN WOMB PROTECTED AS MINOR (s.6 EXPL.)',
      mutatedSection: 'Limitation Act s.6 Explanation',
      mutatedTone: 'emerald',
      timeline: {
        title: 'Child in Womb = Minor (s.6 Explanation)',
        nodes: [
          { label: 'In Womb', sublabel: 'Deemed Minor ✓', status: 'done' },
          { label: 'Age 18', sublabel: 'Disability Ends', status: 'done' },
          { label: 'Age 21', sublabel: 'Max s.8 Window', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'lim-story-03-exclusion-12-14',
    subjectId: 'limitation',
    number: 3,
    title: 'Exclusion of Time — Certified Copy (s.12) & Wrong Court (s.14)',
    subtitle: 'Stripping out Court delays & Bona Fide Wrong-Forum prosecution',
    archetype: 'statutory-timeline',
    currentSection: 'Limitation ss.12 & 14',
    oldSection: 'Limitation Act 1963 ss.12 & 14',
    verdictLabel: 'WRONG-COURT TIME EXCLUDED (LIMITATION s.14)',
    verdictTone: 'emerald',
    examTrap: 'Section 14 excludes time spent prosecuting in a wrong court ONLY if done with (1) Due Diligence + (2) Good Faith + (3) Court lacked jurisdiction/defect of like nature! Compare: s.12(1) always excludes the day from which period is reckoned.',
    landmarkCase: 'Consolidated Engineering Enterprises v. Irrigation Dept. (2008) 7 SCC 169',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Plaintiff bona fide prosecutes suit for 14 months in Consumer Forum lacking jurisdiction',
        narration: 'Consumer Forum finally returns complaint saying it lacks pecuniary/subject jurisdiction; Plaintiff promptly files in Civil Court.',
        timeline: {
          title: 'Exclusion of Time Clock (Limitation ss.12 & 14)',
          nodes: [
            { label: 'Day 0', sublabel: 'Excluded (s.12(1))', status: 'done' },
            { label: '14 Mos', sublabel: 'Wrong Court (Good Faith)', status: 'active' },
            { label: 'Returned', sublabel: 'No Jurisdiction', status: 'done' },
            { label: 'Civil Court', sublabel: '14 Mos Stripped Out!', status: 'pending' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Section 14 Strips Out All 14 Months Spent in Wrong Forum!',
        narration: 'Both the day of institution and day of termination in the wrong court are excluded when computing the Civil Court limitation.',
        timeline: {
          title: '14 Months Excluded → Suit Within Limitation!',
          nodes: [
            { label: 'Good Faith', sublabel: 'Proved ✓', status: 'done' },
            { label: 'Due Diligence', sublabel: 'Proved ✓', status: 'done' },
            { label: '14 Mos', sublabel: 'EXCLUDED u/s 14 ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a litigant claim Section 14 exclusion if he negligently filed in the wrong court without due diligence?',
        narration: 'Check the mandatory ingredients of Section 14 Limitation Act.',
        timeline: {
          title: 'Predict: Negligent Filing in Wrong Court',
          nodes: [
            { label: 'Wrong Court', sublabel: 'Yes', status: 'done' },
            { label: 'Due Diligence?', sublabel: 'NO — Negligent', status: 'blocked' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'EXCLUDED when Bona Fide & Diligent — DENIED if Negligent (s.14)!',
        narration: 'Section 14 applies to suits and applications (even Arbitration s.34 petitions — Consolidated Engineering, 2008!) provided prosecution was in good faith and with due diligence.',
        timeline: {
          title: 'Verdict: s.14 Requires Good Faith + Due Diligence',
          nodes: [
            { label: 's.12(1)–(2)', sublabel: 'Day 0 + Copy Time', status: 'done' },
            { label: 's.14', sublabel: 'Wrong Court Excluded', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Which conditions are mandatory to exclude time spent in a wrong court under Section 14 Limitation Act?',
      options: [
        {
          id: 'both',
          label: 'Bona fide prosecution with due diligence & good faith + court unable to entertain due to defect of jurisdiction',
          isCorrect: true,
          feedback: 'Correct! Good faith, due diligence, same matter in issue, and jurisdictional defect are all required u/s 14.',
        },
        {
          id: 'any',
          label: 'Any failed case in any court is automatically excluded, even if decided on merits',
          isCorrect: false,
          feedback: 'Incorrect. Section 14 applies ONLY when prior court failed for defect of jurisdiction (never dismissal on merits).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Court is CLOSED on the exact last day of limitation (Limitation s.4)',
      mutatedHeadline: 'FILED ON NEXT REOPENING DAY = VALID (Limitation s.4)!',
      mutatedNarration: 'Under Section 4, if the prescribed period expires on a court holiday/Sunday, the suit/appeal may be validly instituted on the day when the court REOPENS!',
      mutatedVerdict: 'VALID ON REOPENING DAY (LIMITATION s.4)',
      mutatedSection: 'Limitation Act s.4 (Expiry When Court Closed)',
      mutatedTone: 'emerald',
      timeline: {
        title: 'Section 4: Court Closed on Last Day → Reopening Day Valid!',
        nodes: [
          { label: 'Last Day', sublabel: 'Sunday (Closed)', status: 'blocked' },
          { label: 'Monday', sublabel: 'Court Reopens ✓', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'lim-story-04-acknowledgement-18',
    subjectId: 'limitation',
    number: 4,
    title: 'Fresh Period Clock — Acknowledgement (s.18) & Payment (s.19)',
    subtitle: 'Signed BEFORE expiry → Clock resets to 0! Signed AFTER expiry → Zero effect u/s 18!',
    archetype: 'statutory-timeline',
    currentSection: 'Limitation ss.18–19',
    oldSection: 'Limitation Act 1963 ss.18–19',
    verdictLabel: 'FRESH 3-YEAR CLOCK STARTS (LIMITATION s.18)',
    verdictTone: 'emerald',
    examTrap: 'CRITICAL DISTINCTION: Acknowledgement u/Limitation s.18 MUST be signed BEFORE expiry of limitation! After expiry, ONLY a fresh express promise to pay a time-barred debt u/Contract Act s.25(3) works!',
    landmarkCase: 'Asset Reconstruction Co. (India) Ltd. v. Bishal Jaiswal (2021) 6 SCC 366 (Balance Sheet = s.18!)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: '3-Year Loan Clock reaches Year 2.5 (Still Alive!)',
        narration: 'Before the 3-year limitation expires, Debtor signs a written letter (or audited Balance Sheet!) admitting the debt.',
        timeline: {
          title: 'Section 18 Clock Reset (Signed BEFORE Expiry)',
          nodes: [
            { label: 'Yr 0', sublabel: 'Loan Given', status: 'done' },
            { label: 'Yr 2.5', sublabel: 'Signed Admission!', status: 'active' },
            { label: 'RESET!', sublabel: 'Fresh 3 Yrs Starts', status: 'done' },
            { label: 'Yr 5.5', sublabel: 'New Expiry Date', status: 'pending' },
          ],
          highlightBadge: 'Bishal Jaiswal (2021): Signed Balance Sheet Entry = Valid s.18!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Limitation Clock Resets to Zero on the Date of Signing!',
        narration: 'Under s.18, a fresh period of limitation is computed from the exact date the written acknowledgement was signed.',
        timeline: {
          title: 'Fresh 3-Year Period Activated!',
          nodes: [
            { label: 'Before Expiry', sublabel: 'PASS ✓', status: 'done' },
            { label: 'In Writing + Signed', sublabel: 'PASS ✓', status: 'done' },
            { label: 'Fresh 3 Yrs', sublabel: 's.18 Active ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Does a company’s signed Balance Sheet showing a subsisting debt qualify as a Section 18 acknowledgement?',
        narration: 'Recall Asset Reconstruction Co. v. Bishal Jaiswal (2021).',
        timeline: {
          title: 'Predict: Balance Sheet Entry u/s 18',
          nodes: [
            { label: 'Balance Sheet', sublabel: 'Signed Before Expiry', status: 'active' },
            { label: 'Valid s.18?', sublabel: 'Predict Below', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Signed Balance Sheet Extends Limitation u/s 18 (Bishal Jaiswal, 2021)!',
        narration: 'Unless accompanied by a caveat expressly disputing the debt, an entry in a signed balance sheet before expiry resets limitation u/s 18.',
        timeline: {
          title: 'Verdict: Fresh Limitation u/Limitation s.18',
          nodes: [
            { label: 'Signed Before Expiry', sublabel: 's.18 Met', status: 'done' },
            { label: 'Fresh 3 Yrs', sublabel: 'Clock Reset ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Debtor signs a written acknowledgement of debt in Year 2.5 of a 3-year loan. What happens?',
      options: [
        {
          id: 'reset',
          label: 'A fresh 3-year limitation period begins from the date of signing (Limitation s.18)',
          isCorrect: true,
          feedback: 'Correct! Signed written acknowledgement before expiry starts a fresh period of limitation u/s 18.',
        },
        {
          id: 'no-effect',
          label: 'No effect unless full principal is paid in cash',
          isCorrect: false,
          feedback: 'Incorrect. Written signed acknowledgement before expiry suffices u/s 18 (part payment is s.19).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Debtor signs bare acknowledgement in Year 4 (AFTER 3-year expiry)',
      mutatedHeadline: 'ZERO EFFECT u/Limitation s.18 — Debt Already Time-Barred!',
      mutatedNarration: 'Section 18 applies ONLY BEFORE expiration of the prescribed period! After expiry, a bare acknowledgement fails u/s 18 — creditor needs a fresh express promise to pay u/Contract Act s.25(3)!',
      mutatedVerdict: 'TIME-BARRED — s.18 FAILS AFTER EXPIRY',
      mutatedSection: 'Limitation s.18 (Failed) vs ICA s.25(3)',
      mutatedTone: 'rose',
      timeline: {
        title: 'Signed AFTER Expiry → Section 18 Dead!',
        nodes: [
          { label: 'Yr 3.0', sublabel: 'Limitation Expired', status: 'blocked' },
          { label: 'Yr 4.0', sublabel: 'Late Admission (Fails s.18)', status: 'blocked' },
        ],
        highlightBadge: 'Need express written promise u/Contract Act s.25(3) after expiry!',
      },
    },
  },
  {
    id: 'lim-story-05-sec27-adverse',
    subjectId: 'limitation',
    number: 5,
    title: 'Bar of Remedy vs Extinguishment of Right (s.27)',
    subtitle: 'Ordinary Debt (Right Survives) vs 12-Yr Adverse Possession (Title Dies!)',
    archetype: 'escalation-meter',
    currentSection: 'Limitation s.27 & Art. 65',
    oldSection: 'Limitation Act 1963 s.27',
    verdictLabel: 'TITLE EXTINGUISHED AFTER 12 YRS (LIMITATION s.27)',
    verdictTone: 'rose',
    examTrap: 'General rule: Limitation bars ONLY the REMEDY, not the right (e.g., time-barred debt still exists!). Section 27 is the SOLE statutory exception: for possession of property, expiry of 12 years (Art. 65) EXTINGUISHES TITLE ITSELF! (30 years for Govt land u/Art. 112).',
    landmarkCase: 'Ravinder Kaur Grewal v. Manjit Kaur (2019) 8 SCC 729 (Adverse Possession = Sword & Shield!)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Compare: 3-Year Unpaid Debt vs 12-Year Adverse Possession of Land',
        narration: 'After 3 years, a creditor cannot sue, yet the debt still legally exists (can be appropriated u/ICA s.60). Not so for immovable property!',
        escalation: {
          title: 'Remedy Barred vs Title Extinguished (s.27)',
          stages: [
            { label: '3-Yr Debt', section: 'General Rule', detail: 'Remedy barred · Right alive', tone: 'blue' },
            { label: 'Yr 1–11 Land', section: 'Art. 65', detail: 'Owner can still sue', tone: 'amber' },
            { label: '12+ Yrs Land', section: 's.27 + Art. 65', detail: 'OWNER TITLE EXTINGUISHED!', tone: 'rose' },
            { label: '30+ Yrs Govt', section: 'Art. 112', detail: 'Govt land threshold', tone: 'orange' },
          ],
          activeIndex: 2,
          metricLabel: 'Private Land',
          metricValue: '12 Years (Art. 65)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Nec Vi, Nec Clam, Nec Precario — 12 Years Continuous Hostile Possession!',
        narration: 'Open, peaceful, continuous, hostile possession for 12 years extinguishes the true owner’s title u/s 27 and perfects title in the adverse possessor.',
        escalation: {
          title: 'Section 27 Extinguishment Triggered!',
          stages: [
            { label: 'Nec Vi', section: 'Peaceful', detail: 'No force', tone: 'amber' },
            { label: 'Nec Clam', section: 'Open', detail: 'Not secret', tone: 'orange' },
            { label: '12 Yrs s.27', section: 'Title Dies!', detail: 'Sword & Shield!', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'After Ravinder Kaur Grewal (2019), can an adverse possessor FILE A SUIT for declaration of title (as a Sword)?',
        narration: 'Remember the 3-Judge Bench overruling Gurdwara Sahib (2014)!',
        escalation: {
          title: 'Predict: Adverse Possession — Sword or Shield Only?',
          stages: [
            { label: 'Shield Only', section: 'Gurdwara Sahib (2014)', detail: 'Overruled?', tone: 'amber' },
            { label: 'Sword & Shield', section: 'Ravinder Kaur (2019)', detail: 'Predict Below', tone: 'emerald' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'BOTH SWORD & SHIELD — Can Sue for Title (Ravinder Kaur Grewal, 2019)!',
        narration: 'Overruling Gurdwara Sahib (2014), the 3-Judge Bench held once title is perfected u/s 27 & Art. 65, the possessor can use it as BOTH a defence (Shield) AND a plaintiff’s suit for declaration/injunction (Sword)!',
        escalation: {
          title: 'Verdict: Ravinder Kaur Grewal (2019) — Sword & Shield!',
          stages: [
            { label: '12 Yrs (Pvt)', section: 'Art. 65', detail: 'Title Extinguished', tone: 'rose' },
            { label: 'Sword & Shield', section: '2019 3-J Bench', detail: 'Can Sue for Title ✓', tone: 'emerald' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'Per Ravinder Kaur Grewal v. Manjit Kaur (2019), can a person who perfected title by 12-year adverse possession u/s 27 file a suit as Plaintiff?',
      options: [
        {
          id: 'sword',
          label: 'Yes — Adverse possession can be used as BOTH a Sword (Plaintiff) and a Shield (Defendant)',
          isCorrect: true,
          feedback: 'Correct! The 3-Judge Bench overruled Gurdwara Sahib (2014) and allowed affirmative suits based on s.27 title.',
        },
        {
          id: 'shield',
          label: 'No — Strictly as a Shield (defence) only',
          isCorrect: false,
          feedback: 'Outdated! Gurdwara Sahib (2014) was expressly overruled by Ravinder Kaur Grewal (2019).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: The land belongs to the GOVERNMENT (Limitation Art. 112)',
      mutatedHeadline: '12 Years NOT Enough — Requires 30 FULL YEARS Against Government!',
      mutatedNarration: 'Under Article 112 of the Limitation Act, limitation for any suit by or on behalf of the Central or State Government is 30 YEARS (not 12 years)!',
      mutatedVerdict: 'GOVT LAND REQUIRES 30 YEARS (ARTICLE 112)',
      mutatedSection: 'Limitation Act Article 112 (30 Years)',
      mutatedTone: 'amber',
      escalation: {
        title: 'Government Land Threshold: 30 Years (Art. 112)',
        stages: [
          { label: 'Private Land', section: 'Art. 65', detail: '12 Years', tone: 'blue' },
          { label: 'Govt Land', section: 'Art. 112', detail: '30 FULL YEARS!', tone: 'amber' },
        ],
        activeIndex: 1,
      },
    },
  },
];

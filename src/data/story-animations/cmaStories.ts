import type { LegalStoryAnimation } from './types';

/**
 * Wave 4 — Subject 11: Criminal Minor Acts
 * 5 High-Yield Special Criminal Statute Story Animations
 */
export const CMA_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'cma-story-01-pocso',
    subjectId: 'criminal-minor',
    number: 1,
    title: 'POCSO Act, 2012 — Child-Friendly Clock & Reverse Presumption',
    subtitle: '30-Day Child Evidence + 1-Year Trial + ss.29–30 Reverse Burden!',
    archetype: 'statutory-timeline',
    currentSection: 'POCSO ss.2(d), 29, 30 & 35',
    oldSection: 'POCSO Act 2012',
    verdictLabel: '30-DAY EVIDENCE · 1-YEAR TRIAL · REVERSE ONUS (ss.29–30)',
    verdictTone: 'rose',
    examTrap: 'Under POCSO s.2(d), "child" = ANY person below 18 (gender-neutral!). Statement recorded at residence by woman officer NOT in uniform (s.24); Evidence within 30 DAYS (s.35(1)); Trial within 1 YEAR (s.35(2)); Reverse presumption u/ss.29–30!',
    landmarkCase: 'Attorney General for India v. Satish (2022) 5 SCC 545 (Skin-to-skin not required for sexual assault!)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Offence against child (<18) reported → Child-Friendly Safeguards Trigger',
        narration: 'Woman police officer (not below SI, NOT in uniform) records statement at child’s residence; identity strictly confidential (s.23).',
        timeline: {
          title: 'POCSO Act Statutory Timeline (ss.24 & 35)',
          nodes: [
            { label: 'Statement', sublabel: 'At Home · No Uniform', status: 'done' },
            { label: '30 Days', sublabel: 'Record Child Evidence', status: 'active' },
            { label: 'ss.29–30', sublabel: 'Reverse Onus Active', status: 'pending' },
            { label: '1 Year', sublabel: 'Complete Trial (s.35(2))', status: 'pending' },
          ],
          highlightBadge: 'Special Court shall NOT call child repeatedly to testify (s.33(5))!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Prosecution proves foundational facts → ss.29–30 Reverse Presumption Fires!',
        narration: 'Once foundational facts are laid, Special Court SHALL PRESUME accused committed the offence (s.29) and had culpable mental state (s.30) unless proved contrary!',
        timeline: {
          title: 'POCSO ss.29–30 Reverse Presumption Active!',
          nodes: [
            { label: 'Foundational Facts', sublabel: 'Proved', status: 'done' },
            { label: 's.29–30', sublabel: 'SHALL PRESUME Guilt', status: 'blocked' },
            { label: '1 Year', sublabel: 'Speedy Trial', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Within how many days must the Special Court record the child’s evidence u/POCSO s.35(1)?',
        narration: 'Recall exact statutory timelines of POCSO s.35(1) & s.35(2)!',
        timeline: {
          title: 'Predict: POCSO s.35(1) Evidence Recording Limit',
          nodes: [
            { label: 'Cognizance', sublabel: 'Day 0', status: 'done' },
            { label: 'Child Evidence', sublabel: 'Predict Days Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '30 DAYS for Child Evidence (s.35(1)) · 1 YEAR for Trial (s.35(2))!',
        narration: 'Mandatory reporting u/s 19–21 also punishes failure to report a POCSO offence (up to 6 months jail).',
        timeline: {
          title: 'Verdict: 30 Days Evidence + 1 Year Trial (POCSO s.35)',
          nodes: [
            { label: '30 Days', sublabel: 'Child Evidence ✓', status: 'done' },
            { label: '1 Year', sublabel: 'Trial Complete ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Under Section 35 of the POCSO Act, 2012, the evidence of the child shall be recorded within ___ and the trial completed as far as possible within ___:',
      options: [
        {
          id: '30-1',
          label: '30 Days (evidence) and 1 Year (trial completion)',
          isCorrect: true,
          feedback: 'Correct! s.35(1) mandates 30 days for recording child evidence and s.35(2) mandates 1 year for trial completion.',
        },
        {
          id: '90-3',
          label: '90 Days (evidence) and 3 Years (trial)',
          isCorrect: false,
          feedback: 'Incorrect. POCSO s.35 prescribes strictly 30 days for child evidence and 1 year for trial.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Accused groped a child OVER clothes (No direct skin-to-skin contact)',
      mutatedHeadline: 'STILL SEXUAL ASSAULT u/POCSO s.7 — "Skin-to-Skin" Rejected!',
      mutatedNarration: 'In Attorney General v. Satish (2022), Supreme Court overturned Bombay HC and held sexual intent + physical touch (even through clothes) constitutes Sexual Assault u/POCSO s.7!',
      mutatedVerdict: 'GUILTY OF SEXUAL ASSAULT (POCSO s.7)',
      mutatedSection: 'POCSO s.7 (AG v. Satish, 2022)',
      mutatedTone: 'rose',
      timeline: {
        title: 'AG v. Satish (2022): Touch Over Clothes = Sexual Assault u/s 7!',
        nodes: [
          { label: 'Sexual Intent', sublabel: 'Present', status: 'blocked' },
          { label: 'Touch Over Clothes', sublabel: 'No Skin-to-Skin Needed!', status: 'blocked' },
          { label: 'POCSO s.7', sublabel: 'GUILTY!', status: 'blocked' },
        ],
      },
    },
  },
  {
    id: 'cma-story-02-ndps-bail',
    subjectId: 'criminal-minor',
    number: 2,
    title: 'NDPS Act, 1985 — Quantity Ladder & s.37 Twin Bail Bar',
    subtitle: 'Small → Intermediate → Commercial Quantity triggers strict s.37 Bail Bar!',
    archetype: 'escalation-meter',
    currentSection: 'NDPS ss.2, 37 & 50',
    oldSection: 'NDPS Act 1985',
    verdictLabel: 'SECTION 37 TWIN BAIL BAR ACTIVE (COMMERCIAL QTY)',
    verdictTone: 'rose',
    examTrap: 'NDPS s.37 Twin Bail Conditions apply ONLY to Commercial Quantity (and ss.19, 24, 27A): (1) PP given opportunity to oppose + (2) Court satisfied accused is NOT guilty AND NOT likely to commit offence on bail! Also s.50 mandatory right applies ONLY to PERSONAL body search, not bag/vehicle!',
    landmarkCase: 'Vijaysinh Chandubha Jadeja v. State of Gujarat (2011) 1 SCC 609 · Tofan Singh (2021)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Contraband seized from accused — Quantity Determines Punishment & Bail!',
        narration: 'NDPS classifies drugs into 3 statutory tiers: Small Quantity, Intermediate Quantity, and Commercial Quantity.',
        escalation: {
          title: 'NDPS Quantity & Bail Escalation Ladder',
          stages: [
            { label: 'Small Qty', section: 'Max 1 Yr', detail: 'Normal bail', tone: 'blue' },
            { label: 'Intermediate', section: 'Up to 10 Yrs', detail: 'No s.37 bar', tone: 'amber' },
            { label: 'Commercial', section: '10–20 Yrs RI', detail: 'STRICT s.37 BAIL BAR!', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: 'Seizure Tier',
          metricValue: 'Commercial Quantity',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Commercial Quantity Locks Bail Behind Section 37 Twin Conditions!',
        narration: 'Ordinary BNSS bail rules do NOT suffice — Court must record twin satisfaction under NDPS s.37(1)(b)!',
        escalation: {
          title: 'NDPS s.37(1)(b) Twin Bail Lock',
          stages: [
            { label: 'Small', section: 'Normal Bail', detail: 'No bar', tone: 'blue' },
            { label: 'Intermediate', section: 'Normal Bail', detail: 'No s.37 bar', tone: 'amber' },
            { label: 'Commercial', section: 's.37 Twin Bar', detail: 'Not Guilty + Won’t Reoffend', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Does NDPS s.50 (mandatory option to be searched before Gazetted Officer/Magistrate) apply to searching a suitcase/car boot?',
        narration: 'Apply State of Punjab v. Baldev Singh (1999) & Vijaysinh Jadeja (2011).',
        escalation: {
          title: 'Predict: Scope of NDPS s.50 Mandatory Option',
          stages: [
            { label: 'Body Search', section: 's.50 Mandatory', detail: 'Person itself', tone: 'rose' },
            { label: 'Bag / Vehicle', section: 'Predict Below', detail: 's.50 applies?', tone: 'amber' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 's.50 Applies ONLY to Search of the PERSON (Body) — NOT Bag/Vehicle!',
        narration: 'Failure to inform accused of his right u/s 50 during a PERSONAL body search vitiates recovery (Vijaysinh Jadeja, 5-Judge Bench); however, searching a bag/car alone does not trigger s.50.',
        escalation: {
          title: 'Verdict: s.37 Commercial Bar + s.50 Personal Search Rule',
          stages: [
            { label: 's.37 Twin Bar', section: 'Commercial Qty', detail: 'Strict Bail Lock', tone: 'rose' },
            { label: 's.50 Right', section: 'Body Search ONLY', detail: 'Mandatory Option', tone: 'amber' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'When does the mandatory safeguard under Section 50 NDPS Act (option to be searched before Gazetted Officer/Magistrate) apply?',
      options: [
        {
          id: 'person',
          label: 'ONLY to search of the PERSON (body) of the suspect — NOT to search of a bag, suitcase, or vehicle alone',
          isCorrect: true,
          feedback: 'Correct! Constitution Bench in Baldev Singh & Vijaysinh Jadeja restricted s.50 strictly to personal/body searches.',
        },
        {
          id: 'all',
          label: 'To every vehicle, house, and baggage search without exception',
          isCorrect: false,
          feedback: 'Incorrect. House/vehicle searches are governed by s.42/43 NDPS, not s.50.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Prosecution relies ONLY on a confession made to an NDPS Officer u/s 67 (Tofan Singh, 2021)',
      mutatedHeadline: 'CONFESSION u/s 67 INADMISSIBLE — NDPS Officers Are "Police Officers"!',
      mutatedNarration: 'In Tofan Singh v. State of Tamil Nadu (2021), 3-Judge Bench held officers empowered u/s 53 NDPS are "police officers" u/IEA s.25 (BSA s.23) — confessions u/s 67 are INADMISSIBLE!',
      mutatedVerdict: 's.67 CONFESSION BARRED (TOFAN SINGH v. STATE OF TN)',
      mutatedSection: 'NDPS s.67 + BSA s.23 (Tofan Singh, 2021)',
      mutatedTone: 'emerald',
      escalation: {
        title: 'Tofan Singh v. State of Tamil Nadu (2021): s.67 Barred!',
        stages: [
          { label: 'NDPS Officer', section: 's.53', detail: 'Police Officer', tone: 'amber' },
          { label: 's.67 Statement', section: 'BSA s.23 Bar', detail: 'INADMISSIBLE!', tone: 'emerald' },
        ],
        activeIndex: 1,
      },
    },
  },
  {
    id: 'cma-story-03-jj-act',
    subjectId: 'criminal-minor',
    number: 3,
    title: 'Juvenile Justice Act, 2015 — Age 16–18 Heinous Offence Gate',
    subtitle: 'Section 15 Preliminary Assessment within 3 Months → Children’s Court!',
    archetype: 'decision-gate',
    currentSection: 'JJ Act ss.15, 18 & 21',
    oldSection: 'JJ Act 2015',
    verdictLabel: 's.15 PRELIMINARY ASSESSMENT REQUIRED (AGE 16–18)',
    verdictTone: 'amber',
    examTrap: 'Section 15 applies ONLY when: (1) Child is between 16 and 18 years AND (2) Offence is HEINOUS (minimum punishment ≥ 7 years)! Even if tried as adult by Children’s Court, s.21 ABSOLUTELY BARS Death Penalty & Life Imprisonment without release!',
    landmarkCase: 'Barun Chandra Thakur v. Master Bholu (2022) 13 SCC 447 · Shilpa Mittal (2020)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: '17-year-old Child in Conflict with Law accused of Murder (Heinous Offence)',
        narration: 'Juvenile Justice Board (JJB) checks whether child had mental & physical capacity to commit and understand consequences of the offence.',
        decision: {
          inputLabel: '17-Year-Old Accused of Heinous Offence (Min ≥ 7 Yrs)',
          gates: [
            { label: 'Age 16–18?', sublabel: 'YES — 17 years', status: 'pass' },
            { label: 'Heinous (Min ≥ 7 Yrs)?', sublabel: 'YES — Murder', status: 'pass' },
            { label: 's.15 Assessment (3 Mos)', sublabel: 'Psychologist aid', status: 'pending' },
          ],
          outputLabel: 'JJB Conducts s.15 Preliminary Assessment',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'JJB Completes s.15 Assessment Within 3 Months → May Transfer u/s 18(3)',
        narration: 'Board takes assistance of experienced psychologists/psycho-social workers (Barun Chandra Thakur, 2022) before deciding whether to transfer trial to Children’s Court.',
        decision: {
          inputLabel: 'JJB Transfer Order u/s 18(3)',
          gates: [
            { label: 'Mental Capacity', sublabel: 'Assessed', status: 'pass' },
            { label: 'Children’s Court', sublabel: 's.19 Re-assessment', status: 'pass' },
            { label: 's.21 Sentence Cap', sublabel: 'NO Death / No Life w/o Release!', status: 'pass' },
          ],
          outputLabel: 'Transferred — Protected by s.21 Cap!',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a Children’s Court award Death Penalty or Life Imprisonment without release to a 17-year-old tried as an adult?',
        narration: 'Check Section 21 of the JJ Act, 2015!',
        decision: {
          inputLabel: '17-Yr-Old Convicted by Children’s Court',
          gates: [
            { label: 'Death / Life w/o Release?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'ABSOLUTELY BARRED under JJ Act s.21 — Place of Safety Till Age 21!',
        narration: 'Under s.21, NO child in conflict with law shall be sentenced to death or life imprisonment without possibility of release. Child stays in Place of Safety till 21, then reviewed u/s 20!',
        decision: {
          inputLabel: 'JJ Act ss.15, 19, 20 & 21',
          gates: [
            { label: 's.21 Prohibition', sublabel: 'NO Death / Life w/o Release', status: 'pass' },
            { label: 'Age 21 Review (s.20)', sublabel: 'Reformative check', status: 'pass' },
          ],
          outputLabel: 'NO DEATH / NO LIFE W/O RELEASE (s.21)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'If a 17-year-old is tried as an adult by a Children’s Court for a heinous offence u/JJ Act 2015, can Death Penalty be awarded?',
      options: [
        {
          id: 'no',
          label: 'NO — Section 21 strictly prohibits Death Penalty or Life Imprisonment without possibility of release',
          isCorrect: true,
          feedback: 'Correct! Section 21 JJ Act is an absolute bar against death penalty or non-releasable life sentence for any child.',
        },
        {
          id: 'yes',
          label: 'Yes — Because he is tried as an adult u/s 18(3)',
          isCorrect: false,
          feedback: 'Incorrect. Even when transferred u/s 18(3), Section 21 strictly forbids death penalty or life without release.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Offence carries max 10 years jail, but has NO minimum sentence of 7 years (Shilpa Mittal, 2020)',
      mutatedHeadline: 'NOT a "Heinous Offence" — Classified as "Serious Offence" Only!',
      mutatedNarration: 'In Shilpa Mittal v. State of NCT of Delhi (2020), SC held an offence with max >7 years but NO statutory minimum of 7 years is a "Serious Offence" (not Heinous) → Cannot be tried as adult u/s 15!',
      mutatedVerdict: 'SERIOUS OFFENCE ONLY — NO ADULT TRIAL (SHILPA MITTAL)',
      mutatedSection: 'JJ Act s.2(33) (Shilpa Mittal, 2020)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Max 10 Yrs · No 7-Yr Minimum Sentence',
        gates: [
          { label: 'Minimum ≥ 7 Yrs?', sublabel: 'FAIL — No minimum', status: 'fail' },
          { label: 'Adult Trial u/s 15?', sublabel: 'BARRED — JJB tries!', status: 'pass' },
        ],
        outputLabel: 'SERIOUS OFFENCE — JJB ONLY',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'cma-story-04-dv-act',
    subjectId: 'criminal-minor',
    number: 4,
    title: 'Domestic Violence Act, 2005 — Shared Household Shield',
    subtitle: 'Satish Chander Ahuja (2020): Overruled S.R. Batra! Right to Reside even in In-Laws’ House!',
    archetype: 'spatial-scene',
    currentSection: 'PWDVA ss.2(s), 17 & 19',
    oldSection: 'DV Act 2005',
    verdictLabel: 'RIGHT TO RESIDE PROTECTED (PWDVA s.17)',
    verdictTone: 'emerald',
    examTrap: 'Satish Chander Ahuja v. Sneha Ahuja (2020, 3-Judge Bench) OVERRULED S.R. Batra v. Taruna Batra (2007)! Even if the house is exclusively owned by father-in-law/mother-in-law, if the wife lived there in a domestic relationship, it IS a "Shared Household" u/s 2(s)!',
    landmarkCase: 'Satish Chander Ahuja v. Sneha Ahuja (2021) 1 SCC 414',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Father-in-law owns matrimonial house & threatens to evict daughter-in-law',
        narration: 'Husband has zero title in the house; wife lived there continuously after marriage in a domestic relationship.',
        spatial: {
          zoneLabel: 'MATRIMONIAL HOME OWNED BY IN-LAWS',
          zoneTone: 'neutral',
          actors: [
            { id: 'w', label: 'Wife (Aggrieved)', sublabel: 'Lived in Domestic Rel.', x: 205, y: 185, tone: 'blue', shape: 'person' },
            { id: 'h', label: 'In-Laws’ House', sublabel: 'Shared Household (s.2(s))', x: 445, y: 185, tone: 'emerald', shape: 'prop', pulse: true },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Satish Chander Ahuja (2020) Activates Section 17 Right to Reside!',
        narration: 'Ownership/title by husband is NOT required — living in a domestic relationship with permanence gives the wife a statutory Right to Reside u/s 17!',
        spatial: {
          zoneLabel: 'PWDVA s.17 & s.19 RESIDENCE ORDER SHIELD ACTIVE',
          zoneTone: 'safe',
          actors: [
            { id: 'w', label: 'Wife Protected ✓', sublabel: 'Cannot Evict w/o Due Process', x: 320, y: 185, tone: 'emerald', shape: 'prop' },
          ],
          callout: { x: 320, y: 95, text: 'S.R. Batra (2007) Overruled by 3-Judge Bench!' },
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a wife claim Right to Reside u/s 17 DV Act in a house owned solely by her father-in-law?',
        narration: 'Apply Satish Chander Ahuja (2020) vs old S.R. Batra (2007).',
        spatial: {
          zoneLabel: 'CHECK: PWDVA s.2(s) SHARED HOUSEHOLD',
          zoneTone: 'neutral',
          actors: [{ id: 'q', label: 'In-Laws’ House', sublabel: 'Predict Below', x: 320, y: 185, tone: 'amber', shape: 'prop' }],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Shared Household Does NOT Require Husband’s Ownership!',
        narration: 'Magistrate may pass Protection (s.18), Residence (s.19), Monetary (s.20), Custody (s.21), and Compensation (s.22) orders. Breach of Protection Order is a cognizable offence u/s 31 (up to 1 yr jail)!',
        spatial: {
          zoneLabel: 'VERDICT: SHARED HOUSEHOLD PROTECTED (SATISH CHANDER AHUJA)',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: 'PWDVA s.17 ✓', sublabel: 'Right to Reside', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'Per Satish Chander Ahuja v. Sneha Ahuja (2020), can a house exclusively owned by a father-in-law qualify as a "Shared Household" u/s 2(s) DV Act?',
      options: [
        {
          id: 'yes',
          label: 'Yes — Overruled S.R. Batra; living there in a domestic relationship with permanence suffices',
          isCorrect: true,
          feedback: 'Correct! Title/ownership by husband is not mandatory for Shared Household u/PWDVA s.2(s).',
        },
        {
          id: 'no',
          label: 'No — Only property owned or rented by the husband qualifies (S.R. Batra)',
          isCorrect: false,
          feedback: 'Outdated! S.R. Batra (2007) was expressly overruled by the 3-Judge Bench in Satish Chander Ahuja (2020).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Woman is in a "Relationship in the Nature of Marriage" (Live-in Partner — s.2(f))',
      mutatedHeadline: 'COVERED UNDER DV ACT — Velusamy (2010) 4-Factor Test!',
      mutatedNarration: 'Section 2(f) expressly includes "a relationship in the nature of marriage" — live-in partner is protected if couple held out as spouses, of legal age, unmarried, and cohabited for significant period (D. Velusamy v. D. Patchaiammal)!',
      mutatedVerdict: 'LIVE-IN PARTNER COVERED (PWDVA s.2(f) — VELUSAMY)',
      mutatedSection: 'PWDVA s.2(f) (Domestic Relationship)',
      mutatedTone: 'emerald',
      spatial: {
        zoneLabel: 'RELATIONSHIP IN NATURE OF MARRIAGE → PROTECTED u/s 2(f)!',
        zoneTone: 'safe',
        actors: [{ id: 'l', label: 'Live-in Partner ✓', sublabel: 'Velusamy 4-Factor Test', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
      },
    },
  },
  {
    id: 'cma-story-05-scst-sec18',
    subjectId: 'criminal-minor',
    number: 5,
    title: 'SC/ST (PoA) Act, 1989 — Section 18 Anticipatory Bail Bar',
    subtitle: 'Prathvi Raj Chauhan (2020): Bar applies UNLESS zero prima facie offence!',
    archetype: 'decision-gate',
    currentSection: 'SC/ST Act ss.18 & 18A',
    oldSection: 'SC/ST (PoA) Act 1989',
    verdictLabel: 'ANTICIPATORY BAIL BARRED — PRIMA FACIE CASE EXISTS',
    verdictTone: 'rose',
    examTrap: 'Section 18 bars Anticipatory Bail (BNSS s.482 / CrPC s.438) when FIR discloses a prima facie offence under the SC/ST Act! Narrow window (Prathvi Raj Chauhan, 2020): Court may grant pre-arrest bail ONLY if complaint makes out ZERO prima facie case!',
    landmarkCase: 'Prathvi Raj Chauhan v. Union of India (2020) 4 SCC 727 · Hitesh Verma (2020 — "Public View")',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'FIR alleges intentional caste-based insult in "Public View" (s.3(1)(r))',
        narration: 'Accused files Anticipatory Bail application u/BNSS s.482 (old CrPC s.438).',
        decision: {
          inputLabel: 'Anticipatory Bail Plea in SC/ST Act FIR',
          gates: [
            { label: 'Prima Facie Offence?', sublabel: 'Public view + Caste intent', status: 'pass' },
            { label: 'Section 18 / 18A Bar', sublabel: 'Checking Prathvi Raj', status: 'fail' },
          ],
          outputLabel: 'Anticipatory Bail Barred u/s 18!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Section 18A Upheld in Prathvi Raj Chauhan (2020)!',
        narration: 'No preliminary inquiry is required before FIR registration (s.18A), and s.438 CrPC / s.482 BNSS is barred where prima facie ingredients exist.',
        decision: {
          inputLabel: 'SC/ST Act ss.18 & 18A',
          gates: [
            { label: 'Prima Facie Case Exists', sublabel: 's.18 Bar Applies!', status: 'fail' },
          ],
          outputLabel: 'PRE-ARREST BAIL DISMISSED',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under Prathvi Raj Chauhan (2020), is there ANY exception to the Section 18 Anticipatory Bail bar?',
        narration: 'Check the exact judicial carve-out!',
        decision: {
          inputLabel: 'Section 18 Bar — Narrow Exception?',
          gates: [
            { label: 'Carve-Out Test', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'BARRED if Prima Facie Case · ALLOWED ONLY if Zero Prima Facie Offence!',
        narration: 'Prathvi Raj Chauhan (2020) upheld s.18A while clarifying that if the complaint does NOT make out a prima facie case under the SC/ST Act, the s.18 bar does not apply.',
        decision: {
          inputLabel: 'Prathvi Raj Chauhan (2020) Rule',
          gates: [
            { label: 'Prima Facie Made Out', sublabel: 's.18 BAR Applies', status: 'fail' },
            { label: 'Zero Prima Facie Case', sublabel: 'Pre-Arrest Bail Open', status: 'pass' },
          ],
          outputLabel: 'PRIMA FACIE TEST GOVERNS s.18',
          outputTone: 'amber',
        },
      },
    ],
    predict: {
      prompt: 'Per Prathvi Raj Chauhan v. Union of India (2020), when can a Court grant Anticipatory Bail despite Section 18 SC/ST Act?',
      options: [
        {
          id: 'zero-pf',
          label: 'ONLY when the complaint fails to make out a prima facie case under the SC/ST Act',
          isCorrect: true,
          feedback: 'Correct! Where zero prima facie offence under the Act is disclosed, s.18 bar does not operate.',
        },
        {
          id: 'never',
          label: 'Never under any circumstances, even if the FIR is about a pure commercial cheque bounce',
          isCorrect: false,
          feedback: 'Incorrect. Prathvi Raj Chauhan (2020) expressly carved out cases where zero prima facie SC/ST offence is made out.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Alleged insult occurred inside a closed private room with zero public witnesses (Hitesh Verma, 2020)',
      mutatedHeadline: 'NOT IN "PUBLIC VIEW" → Fails s.3(1)(r) Prima Facie Ingredient!',
      mutatedNarration: 'In Hitesh Verma v. State of Uttarakhand (2020), SC held insult inside a building NOT within "public view" fails s.3(1)(r) — allowing pre-arrest bail/quashing!',
      mutatedVerdict: 'ZERO PRIMA FACIE CASE — ANTICIPATORY BAIL MAINTAINABLE',
      mutatedSection: 'SC/ST Act s.3(1)(r) (Hitesh Verma, 2020)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Private Room — Zero Public View',
        gates: [
          { label: '"Public View" Ingredient', sublabel: 'FAIL — Private room', status: 'fail' },
          { label: 'Anticipatory Bail', sublabel: 'MAINTAINABLE ✓', status: 'pass' },
        ],
        outputLabel: 'PRE-ARREST BAIL OPEN',
        outputTone: 'emerald',
      },
    },
  },
];

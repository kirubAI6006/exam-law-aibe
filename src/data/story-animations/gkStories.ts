import type { LegalStoryAnimation } from './types';

/**
 * Wave 4 — Subject 14: General Knowledge & Current Affairs
 * 4 High-Yield Constitutional History, Polity & TN Heritage Story Animations
 */
export const GK_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'gk-story-01-const-evolution',
    subjectId: 'gk',
    number: 1,
    title: 'Constitutional Evolution of India (1773 → 1950)',
    subtitle: 'Regulating Act → Dyarchy (1919) → Federal Court (1935) → 26 Jan 1950!',
    archetype: 'statutory-timeline',
    currentSection: 'Indian Polity & History',
    oldSection: 'Pre-Independence Acts',
    verdictLabel: 'GOI ACT 1935 = BLUEPRINT OF INDIAN CONSTITUTION',
    verdictTone: 'emerald',
    examTrap: 'Exam Confusion Trap: Dyarchy in PROVINCES = GOI Act 1919 (Montagu-Chelmsford)! Provincial Autonomy + Federal Court (1937) + Dyarchy at CENTRE = GOI Act 1935! Adoption = 26 Nov 1949; Commencement = 26 Jan 1950!',
    landmarkCase: 'Historical Milestones: 1773, 1909, 1919, 1935 & Constituent Assembly (1946–1949)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'From East India Company Regulation (1773) to Sovereign Republic (1950)',
        narration: 'Track the 4 landmark British-era statutes that shaped India’s judiciary, federalism, and legislature.',
        timeline: {
          title: 'Constitutional Evolution Timeline (1773 → 1950)',
          nodes: [
            { label: '1773', sublabel: 'SC at Calcutta (1774)', status: 'done' },
            { label: '1919', sublabel: 'Provincial Dyarchy', status: 'done' },
            { label: '1935', sublabel: 'Federal Court + Lists', status: 'active' },
            { label: '1950', sublabel: '26 Jan Republic!', status: 'pending' },
          ],
          highlightBadge: 'GOI Act 1935 contributed Federal Scheme, Governor, Judiciary & 3 Lists!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '26 Nov 1949 (Adoption) vs 26 Jan 1950 (Commencement)',
        narration: '26 January was chosen to commemorate the 1930 Purna Swaraj Declaration at Lahore Session of INC (1929)!',
        timeline: {
          title: 'Adoption vs Commencement (Art. 394)',
          nodes: [
            { label: '9 Dec 1946', sublabel: '1st Sitting', status: 'done' },
            { label: '26 Nov 1949', sublabel: 'Adopted (Law Day)', status: 'done' },
            { label: '26 Jan 1950', sublabel: 'Full Commencement ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Which Act introduced Provincial Autonomy, the 3 Legislative Lists, and the Federal Court of India?',
        narration: 'Most repeated TNPSC & Judiciary GK question!',
        timeline: {
          title: 'Predict: Source of Federal Court & 3 Lists',
          nodes: [
            { label: '1909 / 1919 / 1935', sublabel: 'Predict Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'GOVERNMENT OF INDIA ACT, 1935 (Federal Court set up in 1937)!',
        narration: 'Memorize: 1909 = Separate Electorates (Morley-Minto); 1919 = Provincial Dyarchy & Bicameralism; 1935 = Provincial Autonomy, 3 Lists & Federal Court.',
        timeline: {
          title: 'Verdict: GOI Act 1935 = Structural Blueprint',
          nodes: [
            { label: '1909', sublabel: 'Communal Electorate', status: 'done' },
            { label: '1919', sublabel: 'Prov. Dyarchy', status: 'done' },
            { label: '1935 ✓', sublabel: 'Federal Court + 3 Lists', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Which pre-independence statute established the Federal Court of India and divided powers into Federal, Provincial & Concurrent Lists?',
      options: [
        {
          id: '1935',
          label: 'Government of India Act, 1935',
          isCorrect: true,
          feedback: 'Correct! GOI Act 1935 created the Federal Court (1937), Provincial Autonomy, and the 3-List scheme.',
        },
        {
          id: '1919',
          label: 'Government of India Act, 1919',
          isCorrect: false,
          feedback: 'Incorrect. GOI Act 1919 introduced Dyarchy in provinces (not Provincial Autonomy or Federal Court).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Question asks which Articles came into force IMMEDIATELY on 26 Nov 1949 (Art. 394)',
      mutatedHeadline: '16 ARTICLES (Citizenship, Elections, Provisional Parliament) Started on 26 Nov 1949!',
      mutatedNarration: 'Under Art. 394, Articles 5–9 (Citizenship), 60, 324 (Election Commission), 366, 367, 379, 380, 388, 391–393 came into force immediately on 26 Nov 1949; the rest on 26 Jan 1950!',
      mutatedVerdict: '16 ARTICLES COMMENCED ON 26 NOV 1949 (ART. 394)',
      mutatedSection: 'Constitution Article 394',
      mutatedTone: 'amber',
      timeline: {
        title: 'Art. 394 Split Commencement',
        nodes: [
          { label: '26 Nov 1949', sublabel: '16 Articles (Citizenship/EC)', status: 'done' },
          { label: '26 Jan 1950', sublabel: 'Remaining Constitution ✓', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'gk-story-02-money-bill',
    subjectId: 'gk',
    number: 2,
    title: 'Ordinary Bill vs Money Bill vs Amendment Bill',
    subtitle: 'Arts. 108, 110 & 368: When is Joint Sitting Allowed & Who Certifies Money Bill?',
    archetype: 'decision-gate',
    currentSection: 'Arts. 107–111 & 368',
    oldSection: 'Parliamentary Procedure',
    verdictLabel: 'MONEY BILL: SPEAKER FINAL · 14-DAY RS CAP · NO JOINT SITTING!',
    verdictTone: 'amber',
    examTrap: 'Joint Sitting u/Art. 108 is allowed ONLY for Ordinary & Financial Bills (Category I) — NEVER for Money Bills (Art. 110) and NEVER for Constitutional Amendment Bills (Art. 368)! Speaker of Lok Sabha’s certification is final u/Art. 110(3)!',
    landmarkCase: 'Rojer Mathew v. South Indian Bank Ltd. (2020) 6 SCC 1 (Money Bill Judicial Review)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Bill on Taxation (Art. 110) introduced in Lok Sabha with President’s Prior Recommendation',
        narration: 'Speaker certifies it as a Money Bill and transmits it to Rajya Sabha.',
        decision: {
          inputLabel: 'Certified Money Bill (Art. 110)',
          gates: [
            { label: 'Introduced in LS Only?', sublabel: 'YES — Art. 109(1)', status: 'pass' },
            { label: 'Rajya Sabha Limit', sublabel: '14 Days ONLY (No Amend)', status: 'pass' },
            { label: 'Joint Sitting (Art. 108)?', sublabel: 'NO — Barred!', status: 'fail' },
          ],
          outputLabel: 'Money Bill Fast-Track Active!',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Rajya Sabha fails to return the Money Bill within 14 days → DEEMED PASSED!',
        narration: 'Lok Sabha may accept or reject any RS recommendations; if RS holds it beyond 14 days, it is automatically deemed passed by BOTH Houses!',
        decision: {
          inputLabel: 'Day 15 Without Rajya Sabha Return',
          gates: [
            { label: '14-Day Cap (Art. 109)', sublabel: 'Deemed Passed ✓', status: 'pass' },
            { label: 'President Return Power?', sublabel: 'NO — Cannot send back!', status: 'fail' },
          ],
          outputLabel: 'Deemed Passed by Both Houses!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can the President summon a Joint Sitting u/Art. 108 to resolve a deadlock on a Constitutional Amendment Bill (Art. 368)?',
        narration: 'Frequent TNPSC Polity trap!',
        decision: {
          inputLabel: 'Deadlock on Constitutional Amendment Bill',
          gates: [
            { label: 'Joint Sitting u/Art. 108?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NO — Joint Sitting u/Art. 108 Applies ONLY to Ordinary Bills!',
        narration: 'Neither Money Bills (Art. 110) nor Constitutional Amendment Bills (Art. 368) can go to a Joint Sitting. And for Art. 368 Bills, President MUST give assent (24th Amendment, 1971)!',
        decision: {
          inputLabel: 'Joint Sitting (Art. 108) Matrix',
          gates: [
            { label: 'Ordinary Bill', sublabel: 'Joint Sitting YES ✓', status: 'pass' },
            { label: 'Money Bill (110)', sublabel: 'Joint Sitting NO', status: 'fail' },
            { label: 'Amend Bill (368)', sublabel: 'Joint Sitting NO', status: 'fail' },
          ],
          outputLabel: 'ORDINARY BILLS ONLY (ART. 108)',
          outputTone: 'amber',
        },
      },
    ],
    predict: {
      prompt: 'For which types of Bills can a Joint Sitting of Parliament under Article 108 be convened?',
      options: [
        {
          id: 'ordinary',
          label: 'Ordinary Bills (and Financial Bills not being Money Bills) — NEVER Money Bills or Art. 368 Amendment Bills',
          isCorrect: true,
          feedback: 'Correct! Art. 108 excludes Money Bills and Art. 368 requires separate passage by each House.',
        },
        {
          id: 'all',
          label: 'All Bills including Constitutional Amendment Bills',
          isCorrect: false,
          feedback: 'Incorrect. Constitutional Amendment Bills u/Art. 368 can NEVER be passed via Joint Sitting.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Question asks WHO presides over a Joint Sitting of Parliament u/Art. 118(4)',
      mutatedHeadline: 'SPEAKER OF LOK SABHA Presides (Never Vice-President / RS Chairman)!',
      mutatedNarration: 'Under Art. 118(4), the Speaker of Lok Sabha presides over a Joint Sitting (if absent: Deputy Speaker of LS → Deputy Chairman of RS — NEVER the Vice-President/Chairman of RS because he is not a member of either House)!',
      mutatedVerdict: 'SPEAKER OF LOK SABHA PRESIDES (ART. 118(4))',
      mutatedSection: 'Constitution Article 118(4)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Joint Sitting Presiding Officer (Art. 118(4))',
        gates: [
          { label: '1st: LS Speaker', sublabel: 'Presides ✓', status: 'pass' },
          { label: 'VP / RS Chairman?', sublabel: 'NEVER presides!', status: 'fail' },
        ],
        outputLabel: 'LOK SABHA SPEAKER PRESIDES',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'gk-story-03-tn-heritage',
    subjectId: 'gk',
    number: 3,
    title: 'Tamil Nadu Dynasties & Legal/Governance Milestones',
    subtitle: 'Sangam Era → Chola Kudavolai Democracy → Madras High Court (1862)!',
    archetype: 'statutory-timeline',
    currentSection: 'TN History & Culture',
    oldSection: 'TNPSC Unit 8 & 9',
    verdictLabel: 'UTTIRAMERUR INSCRIPTION = CHOLA KUDAVOLAI DEMOCRACY',
    verdictTone: 'emerald',
    examTrap: 'Exam Favorites: (1) Uttiramerur Inscriptions (Parantaka Chola I) describe the KUDAVOLAI pot-ticket village election system! (2) Madras High Court was established under Letters Patent on 15 AUGUST 1862 (one of 3 Presidency HCs along with Calcutta & Bombay)!',
    landmarkCase: 'Tamil Nadu Legal & Cultural Heritage: Sangam, Chola & Madras HC (1862)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Journey of Tamil Governance & Justice from Sangam Age to Modern Madras HC',
        narration: 'Tamil Nadu boasts 2,000+ years of documented jurisprudence — from Thirukkural’s Aram (Justice) to Chola local self-governance and the 1862 Chartered High Court.',
        timeline: {
          title: 'Tamil Nadu Governance & Legal Milestones',
          nodes: [
            { label: 'Sangam', sublabel: 'Thirukkural · 3 Kings', status: 'done' },
            { label: '919–921 CE', sublabel: 'Chola Kudavolai', status: 'active' },
            { label: '1862', sublabel: 'Madras HC Chartered', status: 'pending' },
            { label: '1969', sublabel: 'Renamed Tamil Nadu', status: 'pending' },
          ],
          highlightBadge: 'Madras State renamed "Tamil Nadu" on 14 January 1969 (C.N. Annadurai)!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Parantaka Chola I’s Uttiramerur Inscription: World’s Earliest Local Election Rules!',
        narration: 'Specified voter eligibility, disqualification for corruption/unsubmitted accounts, and transparent Kudavolai (palm-leaf pot draw) selection!',
        timeline: {
          title: 'Chola Local Self-Government (Kudavolai System)',
          nodes: [
            { label: 'Ur / Sabha', sublabel: 'Village Assemblies', status: 'done' },
            { label: 'Kudavolai', sublabel: 'Pot-Ticket Election', status: 'done' },
            { label: 'Accountability', sublabel: 'Strict Audit Bar ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Which famous Tamil Nadu inscription details the Chola "Kudavolai" village self-government election system?',
        narration: 'Top TNPSC Civil Judge GK question!',
        timeline: {
          title: 'Predict: Famous Chola Local-Governance Inscription',
          nodes: [
            { label: 'Parantaka Chola I', sublabel: 'Predict Inscription Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'UTTIRAMERUR INSCRIPTION (Kanchipuram District — Parantaka Chola I)!',
        narration: 'Also remember: First Indian Judge of Madras High Court = Justice T. Muthuswami Iyer (1878); Madurai Bench of Madras HC inaugurated on 24 July 2004!',
        timeline: {
          title: 'Verdict: Uttiramerur + Madras HC (1862) + Madurai Bench (2004)',
          nodes: [
            { label: 'Uttiramerur', sublabel: 'Kudavolai', status: 'done' },
            { label: '15 Aug 1862', sublabel: 'Madras HC', status: 'done' },
            { label: '24 Jul 2004', sublabel: 'Madurai Bench ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Which inscription of Parantaka Chola I provides a detailed account of the Kudavolai village election system in Tamil Nadu?',
      options: [
        {
          id: 'uttiramerur',
          label: 'Uttiramerur Inscription (Kanchipuram District)',
          isCorrect: true,
          feedback: 'Correct! The Uttiramerur inscriptions (919 & 921 CE) document the Chola Kudavolai village assembly elections.',
        },
        {
          id: 'allahabad',
          label: 'Allahabad Pillar Inscription',
          isCorrect: false,
          feedback: 'Incorrect. Allahabad Pillar Inscription belongs to Samudragupta (Gupta Empire).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Question asks WHO was the First Indian Judge of the Madras High Court (1878)',
      mutatedHeadline: 'JUSTICE T. MUTHUSWAMI IYER (Appointed 1878 — First Indian HC Judge in India)!',
      mutatedNarration: 'Sir Tiruvarur Muthuswami Iyer became the first Indian appointed to the Bench of the Madras High Court in 1878 (his statue stands inside the Madras HC campus)!',
      mutatedVerdict: 'JUSTICE T. MUTHUSWAMI IYER (1878)',
      mutatedSection: 'Madras High Court Legal History',
      mutatedTone: 'emerald',
      timeline: {
        title: 'Madras High Court Milestones',
        nodes: [
          { label: '15 Aug 1862', sublabel: 'HC Inaugurated', status: 'done' },
          { label: '1878', sublabel: 'Justice T. Muthuswami Iyer ✓', status: 'done' },
          { label: '24 Jul 2004', sublabel: 'Madurai Bench', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'gk-story-04-sc-2024-tracker',
    subjectId: 'gk',
    number: 4,
    title: 'Supreme Court 2024 Landmark Constitutional Tracker',
    subtitle: 'Electoral Bonds · Sub-Classification (7-J) · Bulldozer Justice Guidelines!',
    archetype: 'decision-gate',
    currentSection: '2024 SC Landmarks',
    oldSection: 'Current Legal Affairs',
    verdictLabel: 'ELECTORAL BONDS STRUCK DOWN (2024 INSC 113)',
    verdictTone: 'rose',
    examTrap: 'Must-Know 2024 SC Neutral Citations for 2027 Exam: (1) Electoral Bonds: ADR v. UOI (2024 INSC 113, 5-J — Violated Art. 19(1)(a) Voter’s Right to Know!); (2) SC/ST Sub-Classification: State of Punjab v. Davinder Singh (2024 INSC 562, 7-J, 6:1 — Overruled E.V. Chinnaiah!); (3) Bulldozer Justice: In Re Directions in Demolition of Structures (2024 INSC 863 — 15-day prior show-cause notice mandatory!).',
    landmarkCase: 'ADR v. Union of India (2024 INSC 113) · State of Punjab v. Davinder Singh (2024 INSC 562)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Electoral Bond Scheme allowed anonymous unlimited corporate donations to political parties',
        narration: 'ADR & Common Cause challenged anonymous electoral bonds before a 5-Judge Constitution Bench.',
        decision: {
          inputLabel: 'Anonymous Electoral Bond Scheme (2018)',
          gates: [
            { label: 'Voter’s Right to Know', sublabel: 'Art. 19(1)(a)', status: 'fail' },
            { label: 'Proportionality Test', sublabel: 'Least restrictive?', status: 'fail' },
            { label: 'Unlimited Corp Funding', sublabel: 'Manifestly arbitrary', status: 'fail' },
          ],
          outputLabel: 'Unanimously Struck Down (5:0)!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '2024 Landmark Trilogy: Electoral Bonds + Sub-Classification + Demolition Rules!',
        narration: 'All three 2024 Supreme Court Constitution/Division Bench rulings are prime TN Civil Judge 2027 GK + Constitutional Law targets.',
        decision: {
          inputLabel: '2024 Landmark Constitutional Rulings',
          gates: [
            { label: 'Electoral Bonds (5-J)', sublabel: '2024 INSC 113 (Void)', status: 'pass' },
            { label: 'SC/ST Sub-Class (7-J)', sublabel: '2024 INSC 562 (Upheld 6:1)', status: 'pass' },
            { label: 'Bulldozer Rules (2-J)', sublabel: '2024 INSC 863 (15d Notice)', status: 'pass' },
          ],
          outputLabel: 'High-Yield 2024 Legal GK Locked In!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'In State of Punjab v. Davinder Singh (2024 INSC 562 — 7-Judge Bench), what did the SC hold on sub-classification within SC/ST quotas?',
        narration: 'Check the 6:1 majority verdict overruling E.V. Chinnaiah (2004)!',
        decision: {
          inputLabel: '7-Judge Bench: Sub-Classification of SC/ST',
          gates: [
            { label: 'Permissible u/Art. 14–16?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'PERMISSIBLE (6:1) — States May Sub-Classify SC/ST Based on Empirical Data!',
        narration: '7-Judge Bench overruled E.V. Chinnaiah (2004), holding SC/STs are not a homogenous monolithic class and States can sub-classify to ensure substantive equality for the most backward sub-groups.',
        decision: {
          inputLabel: 'Davinder Singh (2024 INSC 562)',
          gates: [
            { label: 'E.V. Chinnaiah (2004)', sublabel: 'OVERRULED', status: 'fail' },
            { label: 'Sub-Classification', sublabel: 'UPHELD (6:1) ✓', status: 'pass' },
          ],
          outputLabel: 'SUB-CLASSIFICATION UPHELD (2024 INSC 562)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'On what primary constitutional ground did the 5-Judge Bench unanimously strike down the Electoral Bond Scheme (ADR v. UOI, 2024 INSC 113)?',
      options: [
        {
          id: '19-1-a',
          label: 'Violated Voters’ Fundamental Right to Information under Article 19(1)(a) & failed Proportionality',
          isCorrect: true,
          feedback: 'Correct! Anonymous political funding violated voters’ right to know essential electoral information u/Art. 19(1)(a).',
        },
        {
          id: '356',
          label: 'Violated Article 356 President’s Rule',
          isCorrect: false,
          feedback: 'Incorrect. The unanimous 5:0 judgment rested on Art. 19(1)(a) Right to Information and Art. 14 Manifest Arbitrariness.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Executive threatens punitive demolition of an accused’s house ("Bulldozer Justice" — 2024 INSC 863)',
      mutatedHeadline: 'UNCONSTITUTIONAL — Executive Cannot Be Judge & Executioner (15-Day Notice Mandatory)!',
      mutatedNarration: 'In In Re: Directions in Demolition of Structures (2024 INSC 863), SC invoked Art. 142 to ban punitive demolitions and mandated minimum 15-day prior Show Cause Notice + reasoned order + videography!',
      mutatedVerdict: '15-DAY NOTICE & DUE PROCESS MANDATORY (2024 INSC 863)',
      mutatedSection: 'In Re Demolition Guidelines (2024 INSC 863)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Punitive Demolition Without Due Process',
        gates: [
          { label: 'Separation of Powers', sublabel: 'Executive ≠ Judge', status: 'fail' },
          { label: '15-Day Prior Notice', sublabel: 'Mandatory (Art. 142)', status: 'pass' },
        ],
        outputLabel: 'PUNITIVE DEMOLITION BARRED',
        outputTone: 'emerald',
      },
    },
  },
];

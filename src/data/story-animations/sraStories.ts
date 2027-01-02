import type { LegalStoryAnimation } from './types';

/**
 * Wave 3 — Subject 07: Specific Relief Act, 1963 (as amended in 2018)
 * 5 High-Yield Statutory Story Animations
 */
export const SRA_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'sra-story-01-sec6-possession',
    subjectId: 'sra',
    number: 1,
    title: 'Summary Possession — The 6-Month Clock (SRA s.6)',
    subtitle: 'Forcibly evicted even by true owner → 6-month limit + NO Appeal / NO Review!',
    archetype: 'statutory-timeline',
    currentSection: 'SRA s.6',
    oldSection: 'SRA 1963 s.6',
    verdictLabel: 'POSSESSION RESTORED SUMMARY u/SRA s.6',
    verdictTone: 'emerald',
    examTrap: 'Section 6(2): Limitation is strictly 6 MONTHS & NO suit lies against Government! Section 6(3): NO Appeal and NO Review lies from a s.6 decree — ONLY Revision u/CPC s.115!',
    landmarkCase: 'Rame Gowda v. M. Varadappa Naidu (2004) 1 SCC 769',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A in settled possession is forcibly thrown out without due process',
        narration: 'Even the true owner cannot take law into his own hands to forcibly evict a person in settled possession.',
        timeline: {
          title: 'SRA s.6 Summary Recovery Clock',
          nodes: [
            { label: 'Day 0', sublabel: 'Forcible Eviction', status: 'blocked' },
            { label: '≤ 6 Mos', sublabel: 'File s.6 Suit', status: 'active' },
            { label: 'Decree', sublabel: 'Title Irrelevant!', status: 'pending' },
            { label: 'Remedy', sublabel: 'CPC s.115 Revision Only', status: 'pending' },
          ],
          highlightBadge: 'Question of TITLE is wholly irrelevant in a s.6 suit!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A files summary suit within 4 months → Possession Restored!',
        narration: 'Court checks ONLY two things: (1) Previous possession + (2) Unlawful dispossession within 6 months.',
        timeline: {
          title: 'Within 6 Months → Summary Restoration!',
          nodes: [
            { label: 'Evicted', sublabel: 'No Due Process', status: 'done' },
            { label: 'Month 4', sublabel: 's.6 Suit Filed ✓', status: 'done' },
            { label: 'Restored', sublabel: 'No Appeal / Review!', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'What remedy lies against an order/decree passed under Section 6 SRA?',
        narration: 'Check Section 6(3) SRA carefully!',
        timeline: {
          title: 'Predict: Challenge to s.6 Decree',
          nodes: [
            { label: 'Appeal?', sublabel: 'Barred u/s 6(3)', status: 'blocked' },
            { label: 'Review?', sublabel: 'Barred u/s 6(3)', status: 'blocked' },
            { label: 'Remedy?', sublabel: 'Predict Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'REVISION ONLY (CPC s.115) — Appeal & Review Expressly Barred!',
        narration: 'Under s.6(3), NO appeal or review lies from any s.6 decree. However, the defeated true owner can still file a separate regular Title Suit u/s 5 SRA (s.6(4)).',
        timeline: {
          title: 'Verdict: Revision u/s 115 CPC + Separate Title Suit u/s 6(4)',
          nodes: [
            { label: '6 Mos', sublabel: 's.6(2)(a)', status: 'done' },
            { label: 'No Appeal/Review', sublabel: 's.6(3)', status: 'blocked' },
            { label: 'Revision / s.5', sublabel: 'Permitted ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Under Section 6(3) of the Specific Relief Act, 1963, against a decree passed under Section 6:',
      options: [
        {
          id: 'rev',
          label: 'NO appeal and NO review lies — Only Revision (CPC s.115) or fresh title suit (s.6(4))',
          isCorrect: true,
          feedback: 'Correct! s.6(3) bars both appeal and review to keep summary possession fast.',
        },
        {
          id: 'appeal',
          label: 'First Appeal lies as of right u/CPC s.96',
          isCorrect: false,
          feedback: 'Incorrect. s.6(3) expressly bars any appeal or review from a Section 6 decree.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Dispossession was carried out by the GOVERNMENT (SRA s.6(2)(b))',
      mutatedHeadline: 's.6 SUIT EXPRESSLY BARRED AGAINST GOVERNMENT!',
      mutatedNarration: 'Under Section 6(2)(b) SRA, NO suit under Section 6 shall be brought against the Government! Remedy against Government is a regular title/injunction suit or Writ u/Art. 226.',
      mutatedVerdict: 'BARRED — NO s.6 SUIT AGAINST GOVERNMENT',
      mutatedSection: 'SRA s.6(2)(b)',
      mutatedTone: 'rose',
      timeline: {
        title: 'SRA s.6(2)(b) — Express Statutory Bar vs Government!',
        nodes: [
          { label: 'Govt Action', sublabel: 'State Party', status: 'blocked' },
          { label: 's.6 Suit', sublabel: 'BARRED u/s 6(2)(b)', status: 'blocked' },
          { label: 'Remedy', sublabel: 'Regular Suit / Art. 226', status: 'active' },
        ],
      },
    },
  },
  {
    id: 'sra-story-02-2018-mandatory',
    subjectId: 'sra',
    number: 2,
    title: '2018 Amendment Shift — Mandatory Specific Performance',
    subtitle: 'SRA s.10 changed from "may" (Discretionary) to "shall" (Mandatory Rule)!',
    archetype: 'decision-gate',
    currentSection: 'SRA ss.10, 14 & 16',
    oldSection: 'Pre-2018 SRA s.10 (Discretionary)',
    verdictLabel: 'SPECIFIC PERFORMANCE MANDATORY ("SHALL") — SRA s.10',
    verdictTone: 'emerald',
    examTrap: '2018 Amendment revolutionized SRA s.10: Specific performance is NOW the RULE ("shall be enforced"), NOT judicial discretion! Exceptions are strictly ss.11(2), 14 & 16 (personal bars).',
    landmarkCase: 'B. Santoshamma v. D. Sarala (2020) 19 SCC 80 · Katta Sujatha Reddy (2022 — 2018 Amend Prospective)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Seller breaches registered land-sale contract; Buyer ready & willing',
        narration: 'Post-2018 contract: Buyer proves continuous readiness and willingness (s.16(c)) and seeks specific performance.',
        decision: {
          inputLabel: 'Post-2018 Suit for Specific Performance',
          gates: [
            { label: 's.14 Non-Enforceable?', sublabel: 'Not personal skill', status: 'pass' },
            { label: 's.16(c) Ready & Willing?', sublabel: 'Proved by Buyer', status: 'pass' },
            { label: 's.10 "SHALL" Rule', sublabel: '2018 Amendment', status: 'pass' },
          ],
          outputLabel: 'Mandatory Enforcement u/SRA s.10!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Seller argues "Give money damages instead" → REJECTED!',
        narration: 'After 2018 Amendment, adequacy of money damages is NO LONGER a ground to refuse specific performance u/s 10.',
        decision: {
          inputLabel: '2018 Amendment Paradigm Shift',
          gates: [
            { label: 'Pre-2018 s.10', sublabel: 'Discretionary ("may")', status: 'pending' },
            { label: 'Post-2018 s.10', sublabel: 'MANDATORY ("shall") ✓', status: 'pass' },
          ],
          outputLabel: 'Specific Performance Granted!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'In Katta Sujatha Reddy (2022), did SC hold the 2018 SRA Amendment is Retrospective or Prospective?',
        narration: 'High-frequency TN Civil Judge Prelims question!',
        decision: {
          inputLabel: '2018 SRA Amendment Applicability',
          gates: [
            { label: 'Prospective vs Retrospective', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'PROSPECTIVE ONLY (Katta Sujatha Reddy, 2022) + Mandatory "SHALL" u/s 10!',
        narration: 'Because the 2018 Amendment created substantive rights by removing judicial discretion, it applies prospectively to transactions/suits from 1 October 2018 onwards.',
        decision: {
          inputLabel: 'SRA s.10 (2018) + Katta Sujatha Reddy',
          gates: [
            { label: 'Mandatory Rule', sublabel: 'SRA s.10 "shall"', status: 'pass' },
            { label: 'Prospective', sublabel: 'From 1 Oct 2018', status: 'pass' },
          ],
          outputLabel: 'MANDATORY & PROSPECTIVE (s.10)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'After the 2018 Amendment to Section 10 SRA, specific performance of a contract is:',
      options: [
        {
          id: 'mandatory',
          label: 'Mandatory ("shall be enforced") subject to ss.11(2), 14 & 16 — and applies prospectively (Katta Sujatha Reddy)',
          isCorrect: true,
          feedback: 'Correct! The 2018 Amendment shifted specific performance from exception/discretion to the mandatory rule, prospectively.',
        },
        {
          id: 'discretionary',
          label: 'Still purely discretionary and retrospective for all 1990s suits',
          isCorrect: false,
          feedback: 'Incorrect. Section 10 now uses "shall", and Katta Sujatha Reddy (2022) held the 2018 amendment is prospective.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Contract is to sing a classical concert (Personal Qualification — SRA s.14(c))',
      mutatedHeadline: 'CANNOT BE SPECIFICALLY ENFORCED — Barred by SRA s.14(c)!',
      mutatedNarration: 'Contracts dependent on personal qualifications/volition of parties, determinable contracts (s.14(d)), or contracts requiring continuous court supervision (s.14(b)) CANNOT be specifically enforced!',
      mutatedVerdict: 'BARRED — PERSONAL SKILL CONTRACT (SRA s.14)',
      mutatedSection: 'SRA s.14(c) (Non-Enforceable Contracts)',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'Classical Singer Performance Contract',
        gates: [
          { label: 'Personal Qualification?', sublabel: 'YES — s.14(c) Bar', status: 'fail' },
          { label: 'Remedy Available', sublabel: 'Damages ONLY (not SP)', status: 'pass' },
        ],
        outputLabel: 'SPECIFIC PERFORMANCE BARRED (s.14)',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'sra-story-03-substituted',
    subjectId: 'sra',
    number: 3,
    title: 'Substituted Performance — The 30-Day Notice Gate',
    subtitle: '2018 SRA s.20: Hire 3rd party after 30 days notice & recover extra cost!',
    archetype: 'statutory-timeline',
    currentSection: 'SRA s.20 (2018)',
    oldSection: 'New Provision (2018 Amend)',
    verdictLabel: 'SUBSTITUTED PERFORMANCE ALLOWED (SRA s.20)',
    verdictTone: 'emerald',
    examTrap: 'Mandatory minimum 30 DAYS written notice u/s 20(2)! AND once you opt for Substituted Performance, you FORFEIT Specific Performance (s.20(3)) — though you can still claim compensation (s.20(4))!',
    landmarkCase: 'Statutory Innovation: Specific Relief (Amendment) Act, 2018 — s.20',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Builder abandons bridge repair mid-way',
        narration: 'Owner cannot wait years for court decree and decides to invoke Substituted Performance u/SRA s.20.',
        timeline: {
          title: 'SRA s.20 Substituted Performance Clock',
          nodes: [
            { label: 'Breach', sublabel: 'Builder Defaults', status: 'blocked' },
            { label: 'Notice', sublabel: 'Min 30 Days Written', status: 'active' },
            { label: '3rd Party', sublabel: 'Completes Work', status: 'pending' },
            { label: 'Recover', sublabel: 'Actual Cost Diff', status: 'pending' },
          ],
          highlightBadge: 'Minimum 30-Day Written Notice is MANDATORY (s.20(2))!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '30-Day Notice expires without performance → 3rd party finishes job!',
        narration: 'Owner recovers actual expenses & costs incurred from the defaulting builder — only after work is actually performed by the 3rd party.',
        timeline: {
          title: '30-Day Notice Expired → 3rd Party Executes',
          nodes: [
            { label: 'Notice', sublabel: '30 Days Given ✓', status: 'done' },
            { label: 'Refusal', sublabel: 'Default Continues', status: 'done' },
            { label: '3rd Party', sublabel: 'Work Completed ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'What is the MINIMUM written notice period required before availing Substituted Performance u/SRA s.20(2)?',
        narration: 'Memorize this exact statutory number!',
        timeline: {
          title: 'Predict: Mandatory Notice Period (SRA s.20(2))',
          nodes: [
            { label: 'Written Notice', sublabel: 'Predict Days Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NOT LESS THAN 30 DAYS Written Notice (SRA s.20(2))',
        narration: 'Without giving at least 30 days written notice specifying time to perform, the aggrieved party cannot recover substituted performance expenses.',
        timeline: {
          title: 'Verdict: Min 30 Days Notice + Actual Performance Required',
          nodes: [
            { label: '≥ 30 Days', sublabel: 's.20(2) Notice', status: 'done' },
            { label: '3rd Party Done', sublabel: 'Actual Cost', status: 'done' },
            { label: 'No SP (s.20(3))', sublabel: 'Damages OK (s.20(4))', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Under Section 20(2) SRA (2018), what is the minimum written notice period before exercising Substituted Performance?',
      options: [
        {
          id: '30',
          label: 'Not less than 30 Days',
          isCorrect: true,
          feedback: 'Correct! Section 20(2) mandates at least 30 days written notice.',
        },
        {
          id: '15',
          label: '15 Days',
          isCorrect: false,
          feedback: 'Trap! 15 days is NI Act s.138 payment grace period; SRA s.20(2) requires minimum 30 days!',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: After availing Substituted Performance, Owner ALSO sues for Specific Performance',
      mutatedHeadline: 'SPECIFIC PERFORMANCE BARRED — Election Made u/SRA s.20(3)!',
      mutatedNarration: 'Under s.20(3), once the party exercises Substituted Performance, he CANNOT claim Specific Performance against the defaulting party — though he CAN still claim compensation u/s 20(4)!',
      mutatedVerdict: 'SP BARRED (s.20(3)) · DAMAGES STILL ALLOWED (s.20(4))',
      mutatedSection: 'SRA s.20(3) & s.20(4)',
      mutatedTone: 'amber',
      timeline: {
        title: 's.20(3) Bar: No Double Dipping!',
        nodes: [
          { label: 'Substituted', sublabel: 'Availed', status: 'done' },
          { label: 'SP Suit', sublabel: 'BARRED u/s 20(3)', status: 'blocked' },
          { label: 'Compensation', sublabel: 'Allowed u/s 20(4)', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'sra-story-04-infra-bar',
    subjectId: 'sra',
    number: 4,
    title: 'Infrastructure Projects — No Injunction Bar (SRA s.20A)',
    subtitle: 'Statutory shield preventing court injunctions from stalling highways/metros',
    archetype: 'spatial-scene',
    currentSection: 'SRA ss.20A & 41(ha)',
    oldSection: 'New Provision (2018 Amend)',
    verdictLabel: 'INJUNCTION BARRED — INFRASTRUCTURE SHIELD (s.20A)',
    verdictTone: 'rose',
    examTrap: 'Section 20A + s.41(ha) + s.20B (Special Civil Courts) + s.20C (12-month disposal, extendable by max 6 months = 18 months total)!',
    landmarkCase: 'N.G. Projects Ltd. v. Vinod Kumar Jain (2022) 6 SCC 127',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Disgruntled bidder seeks injunction halting Metro Rail construction',
        narration: 'Project falls under the Schedule of Infrastructure Projects (Transport / Energy / Water / Communication).',
        spatial: {
          zoneLabel: 'SCHEDULED INFRASTRUCTURE PROJECT (SRA s.20A)',
          zoneTone: 'neutral',
          actors: [
            { id: 'bid', label: 'Bidder', sublabel: 'Seeks Stay Order', x: 180, y: 185, tone: 'amber', shape: 'person' },
            { id: 'infra', label: 'Metro Project', sublabel: 'SRA Schedule', x: 460, y: 185, tone: 'emerald', shape: 'prop' },
          ],
          arrows: [{ x1: 230, y1: 185, x2: 395, y2: 185, label: 'Injunction Plea', tone: 'rose' }],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'SRA s.20A & s.41(ha) Statutory Wall Blocks the Stay!',
        narration: 'Granting stay would impede or delay completion of the public infrastructure project → Civil Court is statutorily barred from granting injunction!',
        spatial: {
          zoneLabel: 'SRA s.20A / s.41(ha) STATUTORY BAR ACTIVE',
          zoneTone: 'safe',
          actors: [
            { id: 'bid', label: 'Stay Blocked', sublabel: 'Claim Damages Only', x: 180, y: 185, tone: 'rose', shape: 'hazard' },
            { id: 'infra', label: 'Project Continues ✓', sublabel: 'Protected u/s 20A', x: 460, y: 185, tone: 'emerald', shape: 'prop', pulse: true },
          ],
          barriers: [{ x1: 320, y1: 100, x2: 320, y2: 265, label: 's.20A / s.41(ha) Wall', blocked: true }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Within how many months must a suit under SRA be disposed of under s.20C?',
        narration: 'Check the exact disposal timeline added by the 2018 Amendment!',
        spatial: {
          zoneLabel: 'CHECK: SRA s.20C EXPEDITIOUS DISPOSAL TIMELINE',
          zoneTone: 'neutral',
          actors: [{ id: 'c', label: 'SRA s.20C', sublabel: 'Predict Months Below', x: 320, y: 185, tone: 'blue', shape: 'prop' }],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'INJUNCTION BARRED (s.20A) · Suit Disposal: 12 Mos (+ Max 6 Mos u/s 20C)',
        narration: 'Courts cannot stall scheduled infrastructure projects by injunction (N.G. Projects, 2022) — aggrieved bidder’s remedy is damages, not stalling public infrastructure!',
        spatial: {
          zoneLabel: 'VERDICT: NO INJUNCTION (s.20A) · 12+6 MO DISPOSAL (s.20C)',
          zoneTone: 'safe',
          actors: [{ id: 'i', label: 'Metro Built On Time ✓', sublabel: 's.20A + s.41(ha)', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'Under Section 20C SRA (2018), a suit filed under the Act shall be disposed of within:',
      options: [
        {
          id: '12-6',
          label: '12 Months from service of summons (extendable by max 6 months for recorded reasons)',
          isCorrect: true,
          feedback: 'Correct! Section 20C mandates 12 months + max 6 months extension (18 months ceiling).',
        },
        {
          id: '36',
          label: '36 Months with unlimited extensions',
          isCorrect: false,
          feedback: 'Incorrect. Section 20C fixes 12 months extendable by not more than 6 months in aggregate.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Dispute is over a PRIVATE residential villa (Not an Infrastructure Project)',
      mutatedHeadline: 's.20A Does NOT Apply — Normal Order 39 Injunction Rules Govern!',
      mutatedNarration: 'Because a private residential villa is not in the Infrastructure Schedule, s.20A/s.41(ha) bar does not apply — court applies ordinary 3-pillar Dalpat Kumar test!',
      mutatedVerdict: 'ORDINARY INJUNCTION RULES APPLY (O.39 CPC)',
      mutatedSection: 'Order XXXIX CPC + SRA ss.36–38',
      mutatedTone: 'emerald',
      spatial: {
        zoneLabel: 'PRIVATE PROPERTY → s.20A BAR INAPPLICABLE',
        zoneTone: 'neutral',
        actors: [{ id: 'v', label: 'Private Villa', sublabel: 'Normal O.39 Test', x: 320, y: 185, tone: 'blue', shape: 'prop' }],
      },
    },
  },
  {
    id: 'sra-story-05-sec34-proviso',
    subjectId: 'sra',
    number: 5,
    title: 'Declaratory Decree — Proviso Bar Without Possession (s.34)',
    subtitle: 'Out of possession & sues ONLY for Declaration → Suit Fails u/s 34 Proviso!',
    archetype: 'decision-gate',
    currentSection: 'SRA s.34 Proviso',
    oldSection: 'SRA 1963 s.34',
    verdictLabel: 'SUIT BARRED — OMITTED FURTHER RELIEF (SRA s.34 PROVISO)',
    verdictTone: 'rose',
    examTrap: 'If Plaintiff is OUT OF POSSESSION and can seek further relief (recovery of possession) but sues ONLY for bare declaration of title, court MUST refuse declaration u/s 34 Proviso (Vasantha v. Rajalakshmi, 2024 INSC 109)!',
    landmarkCase: 'Vasantha (Dead) thr. LR v. Rajalakshmi (2024 INSC 109) · Anathula Sudhakar (2008)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Defendant occupies Plaintiff’s land; Plaintiff sues ONLY for Declaration of Title',
        narration: 'Plaintiff omits to ask for the consequential relief of Recovery of Possession (trying to save court fee).',
        decision: {
          inputLabel: 'Bare Declaration Suit (Plaintiff Out of Possession)',
          gates: [
            { label: 'Title Cloud Exists?', sublabel: 'YES — s.34', status: 'pass' },
            { label: 'Able to Seek Further Relief?', sublabel: 'YES — Possession', status: 'pass' },
            { label: 'Sought Possession?', sublabel: 'NO — Omitted!', status: 'fail' },
          ],
          outputLabel: 'SRA s.34 Proviso Triggered!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Section 34 Proviso Prevents Multiplicity of Suits!',
        narration: 'Courts do not pass toothless bare declarations when the Plaintiff is clearly able to seek consequential possession.',
        decision: {
          inputLabel: 'SRA s.34 Proviso Check',
          gates: [
            { label: 'Out of Possession', sublabel: 'Further relief needed', status: 'fail' },
            { label: 'Bare Declaration Only', sublabel: 'BARRED u/s 34 Proviso!', status: 'fail' },
          ],
          outputLabel: 'Declaration Refused!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Plaintiff is out of possession and sues ONLY for Declaration of Title (no prayer for possession). Result?',
        narration: 'Apply Vasantha v. Rajalakshmi (2024 INSC 109) & SRA s.34 Proviso.',
        decision: {
          inputLabel: 'Bare Declaration (No Possession Prayer)',
          gates: [
            { label: 's.34 Proviso Result', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'SUIT NOT MAINTAINABLE — Barred by Section 34 Proviso!',
        narration: 'Reaffirmed in Vasantha v. Rajalakshmi (2024 INSC 109): A suit for mere declaration of title without seeking recovery of possession (when Plaintiff is not in possession) is barred by the proviso to s.34 SRA.',
        decision: {
          inputLabel: 'Vasantha v. Rajalakshmi (2024 INSC 109)',
          gates: [
            { label: 'Omitted Possession', sublabel: 'Fatal u/s 34 Proviso', status: 'fail' },
          ],
          outputLabel: 'BARRED BY SRA s.34 PROVISO',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Plaintiff is NOT in possession of the suit land, yet files a suit ONLY for Declaration of Title without praying for possession. Result u/SRA s.34?',
      options: [
        {
          id: 'barred',
          label: 'Suit fails — Barred by the Proviso to Section 34 SRA (Vasantha, 2024 INSC 109)',
          isCorrect: true,
          feedback: 'Correct! Where Plaintiff is able to seek further relief (possession) and omits to do so, no court shall make a bare declaration.',
        },
        {
          id: 'allowed',
          label: 'Court must grant declaration anyway and leave possession for a second suit',
          isCorrect: false,
          feedback: 'Incorrect. The Proviso to s.34 exists specifically to stop piecemeal litigation and court-fee evasion.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Plaintiff amends plaint (O.6 R.17) to ADD Prayer for Recovery of Possession (or is already in possession)',
      mutatedHeadline: 'SUIT MAINTAINABLE — Clears Section 34 Proviso!',
      mutatedNarration: 'Adding consequential relief of possession (or being in settled possession and adding injunction) satisfies s.34 Proviso and makes the declaratory suit fully maintainable!',
      mutatedVerdict: 'DECLARATORY SUIT MAINTAINABLE (SRA s.34 ✓)',
      mutatedSection: 'SRA s.34 + CPC Order VI Rule 17',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Declaration + Recovery of Possession Prayed',
        gates: [
          { label: 'Title Cloud', sublabel: 'PASS', status: 'pass' },
          { label: 'Consequential Relief', sublabel: 'PASS — Possession prayed', status: 'pass' },
        ],
        outputLabel: 'SUIT MAINTAINABLE (SRA s.34)',
        outputTone: 'emerald',
      },
    },
  },
];

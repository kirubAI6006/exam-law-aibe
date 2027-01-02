import type { LegalStoryAnimation } from './types';

/**
 * Wave 4 — Subject 12: Tamil Nadu Tenancy Laws (TNRRRLT Act, 2017)
 * 5 High-Yield State-Specific Story Animations
 */
export const TN_TENANCY_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'tn-story-01-registration',
    subjectId: 'tn-tenancy',
    number: 1,
    title: 'TNRRRLT Act, 2017 — Mandatory Written Agreement & 90-Day TRN',
    subtitle: 'TN Act 42 of 2017 (w.e.f. 22 Feb 2019): No Written Agreement → s.21(2)(a) Eviction!',
    archetype: 'statutory-timeline',
    currentSection: 'TNRRRLT ss.4 & 21(2)(a)',
    oldSection: 'Repealed TN 1960 Rent Control Act',
    verdictLabel: 'EVICTION MAINTAINABLE u/s 21(2)(a) (NO AGREEMENT)',
    verdictTone: 'rose',
    examTrap: 'CRITICAL TN EXAM POINT: TNRRRLT Act, 2017 commenced on 22 FEBRUARY 2019 and REPEALED the 1960 Rent Control Act! Every tenancy MUST be in writing and registered with Rent Authority within 90 DAYS (s.4) — failure triggers s.21(2)(a) eviction (S. Muruganandam v. J. Joseph, Madras HC 2022)!',
    landmarkCase: 'S. Muruganandam v. J. Joseph (2022 (2) CTC 291, Madras HC)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'New tenancy starts in Chennai after 22 Feb 2019 — Written Agreement Mandatory!',
        narration: 'Under s.4(1), NO person shall let or take on rent any premises except by an agreement in writing, registered with the Rent Authority within 90 days.',
        timeline: {
          title: 'TNRRRLT Act, 2017 — Mandatory Registration Clock',
          nodes: [
            { label: '22 Feb 2019', sublabel: 'Act Commenced', status: 'done' },
            { label: 'Written Deed', sublabel: 'Mandatory (s.4(1))', status: 'done' },
            { label: '90 Days', sublabel: 'Register w/ RA', status: 'active' },
            { label: 'TRN Issued', sublabel: 'Unique Number', status: 'pending' },
          ],
          highlightBadge: 'Registration with Rent Authority is independent of Registration Act, 1908!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Parties fail to execute written tenancy agreement even after statutory period!',
        narration: 'Under s.21(2)(a), failure of landlord and tenant to enter into an agreement u/s 4(2) is an INDEPENDENT ground for eviction before Rent Court!',
        timeline: {
          title: 'No Written Agreement → s.21(2)(a) Eviction Triggered!',
          nodes: [
            { label: 's.4(2) Period', sublabel: 'Expired', status: 'blocked' },
            { label: 'No Agreement', sublabel: 'Failure to Execute', status: 'blocked' },
            { label: 's.21(2)(a)', sublabel: 'Eviction Ordered!', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under Madras HC’s Muruganandam (2022) ruling, can landlord seek eviction u/s 21(2)(a) solely because no written agreement was executed?',
        narration: 'Top Tamil Nadu Civil Judge Prelims & Mains question!',
        timeline: {
          title: 'Predict: Eviction u/s 21(2)(a) for Failure to Execute Agreement',
          nodes: [
            { label: 'No Written Deed', sublabel: 's.4(2) Failed', status: 'blocked' },
            { label: 'Eviction u/s 21(2)(a)?', sublabel: 'Predict Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Landlord Entitled to Eviction u/s 21(2)(a) (S. Muruganandam, Mad HC)!',
        narration: 'Madras HC clarified that for pre-2019 oral/expired tenancies where parties failed to enter into a written agreement within the statutory period, Rent Court MUST order repossession u/s 21(2)(a) without examining old 1960 Act grounds!',
        timeline: {
          title: 'Verdict: Written Agreement Mandatory · 90-Day Registration',
          nodes: [
            { label: 's.4(1)', sublabel: 'Written Mandatory', status: 'done' },
            { label: '90 Days', sublabel: 'TRN Registration', status: 'done' },
            { label: 's.21(2)(a)', sublabel: 'Eviction Ground ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Within how many days from executing a tenancy agreement must parties apply to the Rent Authority for registration u/TNRRRLT Act s.4(3)?',
      options: [
        {
          id: '90',
          label: 'Within 90 Days from date of execution of the agreement',
          isCorrect: true,
          feedback: 'Correct! Section 4(3) mandates applying to the Rent Authority within 90 days for a Tenancy Registration Number (TRN).',
        },
        {
          id: '365',
          label: 'Within 1 Year (optional for residential houses)',
          isCorrect: false,
          feedback: 'Incorrect. Registration within 90 days is mandatory for BOTH residential and non-residential tenancies under s.4.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Tenancy is an unregistered post-2019 ORAL tenancy & Landlord files under s.21(2)(b) (Rent Default)',
      mutatedHeadline: 's.4A BAR — Cannot Seek Relief u/s 21(2)(b)–(g) Without Registration (Except s.21(2)(a))!',
      mutatedNarration: 'Under s.4A, an unregistered tenancy agreement cannot affect immovable property or be received in evidence — landlord must file u/s 21(2)(a) (failure to register) or civil suit for recovery!',
      mutatedVerdict: 's.4A BAR APPLIES — USE s.21(2)(a) OR CIVIL REMEDY',
      mutatedSection: 'TNRRRLT s.4A & S. Muruganandam (Mad HC)',
      mutatedTone: 'amber',
      timeline: {
        title: 'Unregistered Agreement → Barred u/s 4A (Use s.21(2)(a))!',
        nodes: [
          { label: 'Unregistered', sublabel: 'Violates s.4', status: 'blocked' },
          { label: 's.4A Bar', sublabel: 'No Evidence Value', status: 'blocked' },
          { label: 's.21(2)(a)', sublabel: 'Eviction Route ✓', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'tn-story-02-eviction-grounds',
    subjectId: 'tn-tenancy',
    number: 2,
    title: 'Section 21(2) Eviction Grounds Selector',
    subtitle: '2 Months Rent Default (s.21(2)(b)) + Own Use (g) + Sub-letting (c)',
    archetype: 'decision-gate',
    currentSection: 'TNRRRLT s.21(2)(a)–(g)',
    oldSection: 'Old 1960 Act s.10 (Wilful Default)',
    verdictLabel: 'EVICTION ORDERED — 2 MONTHS DEFAULT (s.21(2)(b))',
    verdictTone: 'rose',
    examTrap: 'Unlike the old 1960 Act (which required proving "Wilful Default"), TNRRRLT s.21(2)(b) simply requires failure to pay rent for TWO CONSECUTIVE MONTHS! No "wilful" test anymore!',
    landmarkCase: 'Statutory Shift: TNRRRLT Act, 2017 s.21(2)(b)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Tenant fails to pay agreed rent for 2 consecutive months',
        narration: 'Landlord files eviction petition before the Rent Court invoking Section 21(2)(b).',
        decision: {
          inputLabel: '2 Consecutive Months Rent Arrears',
          gates: [
            { label: '2 Months Default?', sublabel: 's.21(2)(b)', status: 'pass' },
            { label: '"Wilful" Required?', sublabel: 'NO — Dropped in 2017!', status: 'pass' },
            { label: '1-Month Cure Window?', sublabel: 'Proviso to s.21(2)(b)', status: 'pending' },
          ],
          outputLabel: 'Checking s.21(2)(b) Proviso...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Tenant fails to pay arrears within 1 month of Rent Court notice → Evicted!',
        narration: 'Proviso to s.21(2)(b) gives tenant ONE chance (only once in a year!) to pay full arrears within 1 month of notice of application.',
        decision: {
          inputLabel: 'Unpaid Even After 1-Month Notice',
          gates: [
            { label: '2-Month Default', sublabel: 'PROVED', status: 'pass' },
            { label: '1-Month Cure Used?', sublabel: 'NO — Still unpaid', status: 'fail' },
          ],
          outputLabel: 'Eviction Order Passed u/s 21(2)(b)!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'How many consecutive months of unpaid rent trigger eviction u/TNRRRLT s.21(2)(b)?',
        narration: 'Exact statutory number check!',
        decision: {
          inputLabel: 'Rent Default Eviction Threshold',
          gates: [
            { label: 'Months of Arrears', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'TWO CONSECUTIVE MONTHS (s.21(2)(b)) — Plus 1-Month One-Time Cure!',
        narration: 'Other key s.21(2) grounds: (c) Sub-letting without written consent, (d) Misuse after notice, (e)-(f) Repairs/Demolition, (g) Own occupation.',
        decision: {
          inputLabel: 'TNRRRLT s.21(2) Grounds',
          gates: [
            { label: '2-Mo Default', sublabel: 's.21(2)(b)', status: 'pass' },
            { label: 'Sub-letting / Misuse', sublabel: 's.21(2)(c)–(d)', status: 'pass' },
            { label: 'Own Occupation', sublabel: 's.21(2)(g)', status: 'pass' },
          ],
          outputLabel: 'EVICTION u/s 21(2)(b) (2 MONTHS)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Under Section 21(2)(b) of the TNRRRLT Act, 2017, landlord may apply for repossession if tenant fails to pay rent for:',
      options: [
        {
          id: '2m',
          label: 'Two consecutive months (no need to prove "wilful" default as under old 1960 Act)',
          isCorrect: true,
          feedback: 'Correct! Two consecutive months’ default triggers s.21(2)(b) (with a one-time 1-month cure proviso).',
        },
        {
          id: '6m',
          label: 'Six consecutive months with proof of wilful default',
          isCorrect: false,
          feedback: 'Incorrect. TNRRRLT s.21(2)(b) sets the threshold at 2 consecutive months and omits "wilful".',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Tenant pays ALL arrears within 1 month of receiving Rent Court summons (First time that year)',
      mutatedHeadline: 'EVICTION SAVED — One-Time 1-Month Cure Proviso (s.21(2)(b))!',
      mutatedNarration: 'Under the proviso to s.21(2)(b), if tenant pays all arrears within 1 month of service of summons, NO eviction order shall be passed — BUT this protection is unavailable if tenant defaults a SECOND time in the same year!',
      mutatedVerdict: 'EVICTION REFUSED — 1-MONTH CURE AVAILED (ONCE/YR)',
      mutatedSection: 'TNRRRLT s.21(2)(b) Proviso',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Arrears Paid Within 1 Month (1st Default in Year)',
        gates: [
          { label: 'Paid Within 1 Month?', sublabel: 'PASS ✓', status: 'pass' },
          { label: 'First Default in Year?', sublabel: 'PASS ✓', status: 'pass' },
        ],
        outputLabel: 'TENANCY SAVED (PROVISO)',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'tn-story-03-hierarchy',
    subjectId: 'tn-tenancy',
    number: 3,
    title: '3-Tier Forum Hierarchy — Rent Authority → Court → Tribunal',
    subtitle: 'Deputy Collector → District Munsif → Sub-Judge (Final Appeal in 30 Days!)',
    archetype: 'escalation-meter',
    currentSection: 'TNRRRLT ss.30–40',
    oldSection: '1960 Act Rent Controller',
    verdictLabel: 'RENT TRIBUNAL ORDER IS FINAL — NO SECOND APPEAL (s.38)',
    verdictTone: 'amber',
    examTrap: 'Section 40 EXPRESSLY BARS Civil Court Jurisdiction! Appeal from Rent Court goes to Rent Tribunal within 30 DAYS (s.38(1)), and Tribunal’s order is FINAL (only Art. 227 Revision before Madras HC — no second appeal)!',
    landmarkCase: 'Statutory Hierarchy: TNRRRLT Act, 2017 ss.30, 32, 35, 38 & 40',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Who handles Registration vs Eviction vs Appeal in Tamil Nadu?',
        narration: 'The 2017 Act separates administrative registration (Rent Authority) from judicial eviction (Rent Court) and appellate review (Rent Tribunal).',
        escalation: {
          title: 'Tamil Nadu 3-Tier Tenancy Forum Hierarchy',
          stages: [
            { label: 'Rent Authority', section: 's.30 (Dy. Coll.)', detail: 'Registration / Rent Fix', tone: 'blue' },
            { label: 'Rent Court', section: 's.32 (Dist. Munsif)', detail: 'Eviction / Possession', tone: 'amber' },
            { label: 'Rent Tribunal', section: 's.35 (Sub-Judge)', detail: 'Final Appeal (30 Days!)', tone: 'rose' },
          ],
          activeIndex: 0,
          metricLabel: 'Civil Court u/s 40',
          metricValue: 'BARRED!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Aggrieved Tenant appeals Rent Court eviction to Rent Tribunal within 30 Days!',
        narration: 'Rent Tribunal must endeavour to dispose of the appeal within 120 DAYS (s.38(5)), and its decision is FINAL!',
        escalation: {
          title: 'Appellate Tier — Rent Tribunal (30-Day Limit)',
          stages: [
            { label: 'Rent Authority', section: 'Admin', detail: 'TRN & Deposit', tone: 'blue' },
            { label: 'Rent Court', section: 'Trial', detail: 'Eviction Order', tone: 'amber' },
            { label: 'Rent Tribunal', section: 's.38 FINAL', detail: '30d Appeal · 120d Dispose', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Within how many days must an appeal be filed before the Rent Tribunal u/TNRRRLT s.38(1)?',
        narration: 'Memorize exact TN Tenancy appeal timeline!',
        escalation: {
          title: 'Predict: Appeal Limitation to Rent Tribunal (s.38)',
          stages: [
            { label: 'Rent Court', section: 'Order Passed', detail: 'Day 0', tone: 'amber' },
            { label: 'Rent Tribunal', section: 's.38(1)', detail: 'Predict Days Below', tone: 'rose' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '30 DAYS Appeal Period · Tribunal Order FINAL (No Second Appeal)!',
        narration: 'Section 40 bars ordinary Civil Courts from entertaining any matter that Rent Authority, Rent Court, or Rent Tribunal is empowered to decide.',
        escalation: {
          title: 'Verdict: 30-Day Appeal + Civil Court Barred (s.40)',
          stages: [
            { label: '30 Days', section: 's.38(1)', detail: 'Appeal Window', tone: 'amber' },
            { label: '120 Days', section: 's.38(5)', detail: 'Disposal Target', tone: 'blue' },
            { label: 'FINAL', section: 's.38(6)', detail: 'No 2nd Appeal', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
    ],
    predict: {
      prompt: 'Under Section 38(1) of the TNRRRLT Act, 2017, what is the limitation period to appeal a Rent Court order before the Rent Tribunal?',
      options: [
        {
          id: '30',
          label: '30 Days from the date of the Rent Court order',
          isCorrect: true,
          feedback: 'Correct! Section 38(1) fixes 30 days for filing appeal before the Rent Tribunal.',
        },
        {
          id: '90',
          label: '90 Days directly to the Madras High Court',
          isCorrect: false,
          feedback: 'Incorrect. Appeal lies to the Rent Tribunal within 30 days (not directly to High Court).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Party disputes OWNERSHIP / TITLE of the building (not mere landlord-tenant terms)',
      mutatedHeadline: 'Rent Court CANNOT Decide Complex Title — Civil Court Retains Title Jurisdiction!',
      mutatedNarration: 'Under s.40(2), nothing in the TNRRRLT Act bars a Civil Court from deciding a substantive dispute as to OWNERSHIP / TITLE of immovable property!',
      mutatedVerdict: 'CIVIL COURT COMPETENT FOR TITLE DISPUTES (s.40(2))',
      mutatedSection: 'TNRRRLT s.40(2)',
      mutatedTone: 'emerald',
      escalation: {
        title: 'Title Dispute → Civil Court Jurisdiction Preserved (s.40(2))!',
        stages: [
          { label: 'Tenancy Dispute', section: 's.40(1)', detail: 'Rent Court Only', tone: 'amber' },
          { label: 'Title / Ownership', section: 's.40(2)', detail: 'Civil Court ✓', tone: 'emerald' },
        ],
        activeIndex: 1,
      },
    },
  },
  {
    id: 'tn-story-04-deposit-overstay',
    subjectId: 'tn-tenancy',
    number: 4,
    title: 'Security Deposit Cap (s.11) & Double/4x Overstay Penalty (s.23)',
    subtitle: 'Tenant holding over after expiry pays 2x Rent (first 2m) → 4x Rent thereafter!',
    archetype: 'escalation-meter',
    currentSection: 'TNRRRLT ss.11 & 23',
    oldSection: '1960 Act (1 Month Advance Cap)',
    verdictLabel: 'OVERSTAY PENALTY: 2x (2 MOS) → 4x RENT (s.23)',
    verdictTone: 'rose',
    examTrap: 'Section 23 Compensation for Overstay: 2x monthly rent for FIRST 2 MONTHS + 4x monthly rent THEREAFTER until vacation! Also s.11 allows Security Deposit strictly as agreed in written agreement (refunded on vacation after lawful deductions)!',
    landmarkCase: 'Statutory Deterrent: TNRRRLT Act, 2017 s.23',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Lease expires on March 31; Tenant refuses to vacate',
        narration: 'Monthly rent was ₹20,000. Tenant holds over unlawfully without renewal.',
        escalation: {
          title: 'TNRRRLT s.23 Overstay Penalty Escalator',
          stages: [
            { label: 'Normal Lease', section: '1x Rent', detail: '₹20,000 / mo', tone: 'blue' },
            { label: 'Overstay M1–M2', section: 's.23 (2x)', detail: '₹40,000 / mo!', tone: 'amber' },
            { label: 'Overstay M3+', section: 's.23 (4x)', detail: '₹80,000 / mo!!', tone: 'rose' },
          ],
          activeIndex: 1,
          metricLabel: 'Month 1–2 Penalty',
          metricValue: '2x Rent (₹40,000)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Tenant stays into Month 3 → Penalty Jumps to 4x Monthly Rent!',
        narration: 'Designed to deter protracted holdover litigation in Tamil Nadu.',
        escalation: {
          title: 'Month 3+ Overstay → 4x Monthly Rent Penalty!',
          stages: [
            { label: 'Normal', section: '1x', detail: '₹20k', tone: 'blue' },
            { label: 'Months 1–2', section: '2x', detail: '₹40k', tone: 'amber' },
            { label: 'Month 3+', section: '4x (s.23)', detail: '₹80k / mo!', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under Section 23 TNRRRLT Act, what penalty rent does an overstaying tenant pay from the 3rd month onwards?',
        narration: 'Exact statutory multiplier!',
        escalation: {
          title: 'Predict: Overstay Multiplier from Month 3 Onwards (s.23)',
          stages: [
            { label: 'Months 1–2', section: '2x Rent', detail: 'Double', tone: 'amber' },
            { label: 'Month 3+', section: 'Predict Below', detail: 'Multiplier?', tone: 'rose' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '4 TIMES MONTHLY RENT from Month 3 Onwards (TNRRRLT s.23)!',
        narration: 'Landlord is entitled to 2x monthly rent for the first 2 months and 4x monthly rent thereafter until the tenant vacates.',
        escalation: {
          title: 'Verdict: 2x (First 2 Mos) → 4x (Thereafter) u/s 23',
          stages: [
            { label: 'M1–M2', section: '2x Rent', detail: 'Double', tone: 'amber' },
            { label: 'M3+', section: '4x Rent', detail: 'Quadruple!', tone: 'rose' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'Under Section 23 of the TNRRRLT Act, 2017, what compensation is a tenant liable to pay for overstaying after termination?',
      options: [
        {
          id: '2x-4x',
          label: 'Twice (2x) monthly rent for first 2 months, and Four times (4x) monthly rent thereafter',
          isCorrect: true,
          feedback: 'Correct! Section 23 imposes 2x rent for first 2 months and 4x rent thereafter.',
        },
        {
          id: '1x',
          label: 'Same normal 1x rent only',
          isCorrect: false,
          feedback: 'Incorrect. Section 23 specifically penalizes holdover tenants at 2x then 4x monthly rent.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Landlord cuts off electricity/water supply to force Tenant out (TNRRRLT s.20)',
      mutatedHeadline: 'ILLEGAL — Rent Authority Orders Immediate Restoration + Penalty!',
      mutatedNarration: 'Under s.20, NO landlord shall withhold essential supplies (water, electricity, lift, sanitation); Rent Authority can order immediate interim restoration & levy compensation on landlord!',
      mutatedVerdict: 'ESSENTIAL SUPPLY RESTORED + PENALTY ON LANDLORD (s.20)',
      mutatedSection: 'TNRRRLT s.20 (Essential Services Protection)',
      mutatedTone: 'emerald',
      escalation: {
        title: 's.20 Shield: Withholding Water/Power Strictly Prohibited!',
        stages: [
          { label: 'Cut Supply', section: 'Illegal', detail: 'Violates s.20', tone: 'rose' },
          { label: 'RA Order', section: 's.20(2)', detail: 'Immediate Restore ✓', tone: 'emerald' },
        ],
        activeIndex: 1,
      },
    },
  },
  {
    id: 'tn-story-05-summary-procedure',
    subjectId: 'tn-tenancy',
    number: 5,
    title: 'Summary Procedure & 90-Day Disposal Clock (s.36)',
    subtitle: 'Not bound by strict CPC — Natural Justice + 90-Day Fast-Track Disposal!',
    archetype: 'statutory-timeline',
    currentSection: 'TNRRRLT s.36',
    oldSection: 'Slow CPC Trials',
    verdictLabel: '90-DAY DISPOSAL TARGET · NATURAL JUSTICE (s.36)',
    verdictTone: 'emerald',
    examTrap: 'Section 36(1): Rent Court is NOT bound by strict CPC procedure — guided by Natural Justice! Section 36(6): Applications u/s 21(2)(a),(b),(d),(g) shall be disposed within 90 DAYS (and s.21(2)(e)-(f) within 60 DAYS)!',
    landmarkCase: 'J. Thennarasu v. Anita Nalliah (2022 (6) CTC 271, Madras HC — Cross-exam not automatic!)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Eviction petition filed u/s 21(2)(a) — Tenant demands full CPC cross-examination',
        narration: 'Rent Court follows summary affidavit-based inquiry u/s 36(2) rather than lengthy CPC trials.',
        timeline: {
          title: 'TNRRRLT s.36 Summary Disposal Clock',
          nodes: [
            { label: 'Petition', sublabel: 'With Affidavits', status: 'done' },
            { label: 'Reply', sublabel: 'Within 30 Days', status: 'done' },
            { label: 'No Auto Cross', sublabel: 's.36(2) Summary', status: 'active' },
            { label: '90 Days', sublabel: 'Final Order (s.36(6))', status: 'pending' },
          ],
          highlightBadge: 'J. Thennarasu (Mad HC 2022): Cross-examination is NOT a matter of right u/s 36(2)!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Rent Court Decides Primarily on Affidavits & Documents Within 90 Days!',
        narration: 'Cross-examination is permitted ONLY in the interest of justice where genuine disputed facts cannot be resolved from documents alone.',
        timeline: {
          title: 'Fast-Track Summary Disposal (s.36)',
          nodes: [
            { label: 'Affidavits', sublabel: 'Primary Mode', status: 'done' },
            { label: 'Natural Justice', sublabel: 'Not Strict CPC', status: 'done' },
            { label: '90 Days', sublabel: 'Order Pronounced ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under Madras HC’s J. Thennarasu (2022) & s.36(2), is oral cross-examination a matter of right in Rent Court?',
        narration: 'Vital TN Civil Judge Judiciary question!',
        timeline: {
          title: 'Predict: Cross-Examination u/TNRRRLT s.36(2)',
          nodes: [
            { label: 'Summary Inquiry', sublabel: 's.36(2)', status: 'active' },
            { label: 'Cross-Exam Right?', sublabel: 'Predict Below', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NOT A MATTER OF RIGHT — Discretionary Only When Essential (J. Thennarasu)!',
        narration: 'Rent Court decides on affidavits & documents within 90 days (s.21(2)(a),(b),(d),(g)) or 60 days (s.21(2)(e),(f))!',
        timeline: {
          title: 'Verdict: Summary Affidavit Inquiry + 90-Day Disposal (s.36)',
          nodes: [
            { label: 's.36(1)', sublabel: 'Natural Justice', status: 'done' },
            { label: 's.36(2)', sublabel: 'Discretionary Cross', status: 'done' },
            { label: 's.36(6)', sublabel: '90d Disposal ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Per J. Thennarasu v. Anita Nalliah (Madras HC, 2022) under TNRRRLT s.36(2), is oral cross-examination a matter of right before Rent Court?',
      options: [
        {
          id: 'no',
          label: 'No — Proceedings are summary on affidavits; cross-examination is allowed ONLY if Court deems it necessary',
          isCorrect: true,
          feedback: 'Correct! Section 36(2) makes affidavit-based summary adjudication the rule and cross-examination a narrow exception.',
        },
        {
          id: 'yes',
          label: 'Yes — Full CPC trial with mandatory cross-examination applies to every petition',
          isCorrect: false,
          feedback: 'Incorrect. Section 36(1) explicitly frees Rent Courts from strict CPC procedure.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Rent Court grants > 3 adjournments during summary proceedings (s.36(5))',
      mutatedHeadline: 'COSTS MANDATORY — Section 36(5) Caps Adjournments at Maximum 3!',
      mutatedNarration: 'Under s.36(5), Rent Court shall NOT ordinarily grant more than 3 adjournments; any further adjournment requires recorded reasons and imposition of costs!',
      mutatedVerdict: 'MAX 3 ADJOURNMENTS + MANDATORY COSTS (s.36(5))',
      mutatedSection: 'TNRRRLT s.36(5)',
      mutatedTone: 'amber',
      timeline: {
        title: 'Section 36(5): Strict 3-Adjournment Cap!',
        nodes: [
          { label: 'Adj 1–3', sublabel: 'Allowed', status: 'done' },
          { label: 'Adj 4+', sublabel: 'Costs Mandatory!', status: 'blocked' },
        ],
      },
    },
  },
];

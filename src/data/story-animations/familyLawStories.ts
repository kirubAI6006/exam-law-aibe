import type { LegalStoryAnimation } from './types';

/**
 * Wave 4 — Subject 13: Family & Personal Laws
 * 6 High-Yield Personal Law Story Animations
 */
export const FAMILY_LAW_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'fam-story-01-void-legitimacy',
    subjectId: 'family-law',
    number: 1,
    title: 'Void Marriage (s.11) & Child’s Inheritance (HMA s.16)',
    subtitle: 'Revanasiddappa (2023 INSC 783): Child of void marriage inherits parent’s notional share!',
    archetype: 'decision-gate',
    currentSection: 'HMA ss.11, 12 & 16',
    oldSection: 'Hindu Marriage Act 1955',
    verdictLabel: 'CHILD LEGITIMATE — INHERITS PARENT’S SHARE (HMA s.16)',
    verdictTone: 'emerald',
    examTrap: '3-Judge Bench in Revanasiddappa v. Mallikarjun (2023 INSC 783): Child of void/voidable marriage is LEGITIMATE u/s 16(1), is NOT a coparcener by birth, BUT inherits in the parent’s separate property AND parent’s NOTIONAL PARTITION share of HUF property u/HSA s.6(3)!',
    landmarkCase: 'Revanasiddappa v. Mallikarjun (2023 INSC 783)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Husband contracts bigamous second marriage (Void u/HMA s.11); Child C is born',
        narration: 'Marriage is void ab initio u/s 5(i) & s.11 HMA. Husband later dies leaving ancestral Mitakshara coparcenary property.',
        decision: {
          inputLabel: 'Child C Born of Void Marriage (HMA s.11)',
          gates: [
            { label: 'Legitimate u/s 16(1)?', sublabel: 'YES — Statutory legitimacy', status: 'pass' },
            { label: 'Coparcener by Birth?', sublabel: 'NO — s.16(3) limit', status: 'fail' },
            { label: 'Father’s Notional Share?', sublabel: 'Revanasiddappa (2023)', status: 'pending' },
          ],
          outputLabel: 'Evaluating Inheritance Rights...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Notional Partition u/HSA s.6(3) Carves Out Father’s Share → Child C Inherits!',
        narration: 'On father’s death, a notional partition first fixes father’s own share in the HUF; Child C then inherits equally alongside Class I heirs in THAT share!',
        decision: {
          inputLabel: 'Revanasiddappa 3-Judge Rule (2023 INSC 783)',
          gates: [
            { label: 'Step 1: Notional Partition', sublabel: 'Fixes Father’s Share', status: 'pass' },
            { label: 'Step 2: s.16(3) Inheritance', sublabel: 'C Inherits Father’s Share!', status: 'pass' },
          ],
          outputLabel: 'Child C Inherits Father’s Share!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Under Revanasiddappa (2023), does a child of a void marriage inherit a share in the parent’s notional partition share of ancestral property?',
        narration: 'Landmark 2023 Supreme Court Family Law ruling!',
        decision: {
          inputLabel: 'Child of Void Marriage · Ancestral Property',
          gates: [
            { label: 'Notional Share Right?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Inherits in Parent’s Self-Acquired & Notional Partition Share!',
        narration: 'While Child C cannot claim an independent coparcenary share by birth against other coparceners, C is a full Class I heir to the parent’s separate property AND notional share.',
        decision: {
          inputLabel: 'HMA s.16 + HSA s.6(3) Harmonized',
          gates: [
            { label: 'Legitimate (s.16)', sublabel: 'PASS ✓', status: 'pass' },
            { label: 'Parent’s Notional Share', sublabel: 'INHERITS ✓', status: 'pass' },
          ],
          outputLabel: 'INHERITS PARENT’S SHARE (2023 INSC 783)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'Per Revanasiddappa v. Mallikarjun (2023 INSC 783), what property right does a legitimate child u/s 16 HMA have in ancestral Mitakshara property?',
      options: [
        {
          id: 'notional',
          label: 'Not a coparcener by birth, but inherits in the parent’s self-acquired property & parent’s notional partition share u/HSA s.6(3)',
          isCorrect: true,
          feedback: 'Correct! That is the exact ratio of the 3-Judge Bench in Revanasiddappa (2023 INSC 783).',
        },
        {
          id: 'zero',
          label: 'Zero right in any ancestral or self-acquired property',
          isCorrect: false,
          feedback: 'Incorrect. Section 16(3) confers full inheritance rights in the parents’ property including their notional share.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Child C claims direct partition of grandfather’s joint family property while father is still alive',
      mutatedHeadline: 'BARRED — Child u/s 16 Cannot Demand Partition During Father’s Lifetime!',
      mutatedNarration: 'Because Child C is NOT a coparcener by birth, C has no birthright to sue for partition of HUF property while father is alive — rights accrue only in father’s share on devolution!',
      mutatedVerdict: 'NO BIRTHRIGHT PARTITION DURING FATHER’S LIFE',
      mutatedSection: 'HMA s.16(3) Limitation',
      mutatedTone: 'amber',
      decision: {
        inputLabel: 'Partition Suit Against Living Father/Grandfather',
        gates: [
          { label: 'Coparcener by Birth?', sublabel: 'NO — s.16(3)', status: 'fail' },
          { label: 'Can Demand Partition Now?', sublabel: 'BARRED', status: 'fail' },
        ],
        outputLabel: 'NO COPARCENARY BIRTHRIGHT',
        outputTone: 'amber',
      },
    },
  },
  {
    id: 'fam-story-02-mutual-divorce',
    subjectId: 'family-law',
    number: 2,
    title: 'Mutual Consent Divorce — 6-Month Cooling-Off Clock',
    subtitle: 'HMA s.13B: Amardeep Singh (2017 Directory Waiver) & Shilpa Sailesh (2023 Art. 142)',
    archetype: 'statutory-timeline',
    currentSection: 'HMA s.13B & Art. 142',
    oldSection: 'Hindu Marriage Act 1955 s.13B',
    verdictLabel: '6-MONTH COOLING-OFF PERIOD IS DIRECTORY (WAIVABLE!)',
    verdictTone: 'emerald',
    examTrap: 'HMA s.13B(1) requires 1 YEAR living separately before First Motion. s.13B(2) prescribes 6 to 18 MONTHS cooling-off before Second Motion — held DIRECTORY & waivable in Amardeep Singh (2017)! And SC u/Art. 142 can dissolve directly on Irretrievable Breakdown (Shilpa Sailesh, 2023)!',
    landmarkCase: 'Amardeep Singh v. Harveen Kaur (2017) 8 SCC 746 · Shilpa Sailesh (2023 INSC 468)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Spouses separated for 2 years settle alimony/custody & file First Motion u/s 13B',
        narration: 'Mediation failed completely; both seek waiver of the 6-month waiting period before Second Motion.',
        timeline: {
          title: 'HMA s.13B Mutual Consent Divorce Timeline',
          nodes: [
            { label: '1 Yr Sep.', sublabel: 's.13B(1) Mandatory', status: 'done' },
            { label: '1st Motion', sublabel: 'Joint Petition', status: 'done' },
            { label: '6–18 Mos', sublabel: 'Cooling-Off (Directory!)', status: 'active' },
            { label: '2nd Motion', sublabel: 'Decree Granted', status: 'pending' },
          ],
          highlightBadge: 'Amardeep Singh (2017): 6-month wait is Directory, NOT Mandatory!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Family Court Waives 6-Month Cooling-Off Period!',
        narration: 'Since 1 year + 6 months had already elapsed, all mediation failed, and alimony/custody were fully settled, prolonging agony serves no purpose.',
        timeline: {
          title: 'Cooling-Off Waived → Immediate Decree!',
          nodes: [
            { label: '1 Yr+ Sep', sublabel: 'Met ✓', status: 'done' },
            { label: 'Settled All', sublabel: 'Alimony/Custody ✓', status: 'done' },
            { label: 'Waived', sublabel: 'Amardeep Singh ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is the 6-month cooling-off period under HMA s.13B(2) mandatory or directory?',
        narration: 'Apply Amardeep Singh v. Harveen Kaur (2017).',
        timeline: {
          title: 'Predict: Nature of s.13B(2) 6-Month Wait',
          nodes: [
            { label: 's.13B(2)', sublabel: '6-Month Wait', status: 'active' },
            { label: 'Mandatory / Directory?', sublabel: 'Predict Below', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'DIRECTORY — Waivable by Family Court on 4 Amardeep Singh Conditions!',
        narration: 'Plus under 5-Judge Bench Shilpa Sailesh v. Varun Sreenivasan (2023 INSC 468), Supreme Court u/Art. 142 can waive cooling-off AND grant divorce directly for Irretrievable Breakdown of Marriage!',
        timeline: {
          title: 'Verdict: Directory u/Amardeep Singh + Art. 142 u/Shilpa Sailesh',
          nodes: [
            { label: 'Family Court', sublabel: 'May Waive 6m', status: 'done' },
            { label: 'SC Art. 142', sublabel: 'Irretrievable Breakdown', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Per Amardeep Singh v. Harveen Kaur (2017), the 6-month cooling-off period under HMA s.13B(2) is:',
      options: [
        {
          id: 'directory',
          label: 'Directory — Family Court has discretion to waive it when reconciliation is impossible and all disputes are settled',
          isCorrect: true,
          feedback: 'Correct! Amardeep Singh held s.13B(2) is directory, empowering Family Courts to waive the 6-month wait.',
        },
        {
          id: 'mandatory',
          label: 'Strictly mandatory — Zero court in India can waive it',
          isCorrect: false,
          feedback: 'Incorrect. Both Family Courts (Amardeep Singh) and SC u/Art. 142 (Shilpa Sailesh) can waive it.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: One spouse WITHDRAWS consent before the Second Motion (Hitesh Bhatnagar)',
      mutatedHeadline: 'DIVORCE CANNOT BE GRANTED u/s 13B — Mutual Consent Must Subsist Till Decree!',
      mutatedNarration: 'If either spouse unilaterally withdraws consent before the Second Motion decree, Family Court loses jurisdiction to pass a mutual-consent divorce u/s 13B (Sureshta Devi & Hitesh Bhatnagar)!',
      mutatedVerdict: 'PETITION DISMISSED — CONSENT MUST CONTINUE TILL DECREE',
      mutatedSection: 'HMA s.13B(2) (Sureshta Devi v. Om Prakash)',
      mutatedTone: 'rose',
      timeline: {
        title: 'Consent Withdrawn Before 2nd Motion → s.13B Fails!',
        nodes: [
          { label: '1st Motion', sublabel: 'Consent Given', status: 'done' },
          { label: 'Before 2nd', sublabel: '1 Spouse Withdraws!', status: 'blocked' },
          { label: 'Decree', sublabel: 'BARRED u/s 13B', status: 'blocked' },
        ],
      },
    },
  },
  {
    id: 'fam-story-03-vineeta-sharma',
    subjectId: 'family-law',
    number: 3,
    title: 'Daughter’s Coparcenary Right by Birth (Vineeta Sharma)',
    subtitle: 'HSA s.6 (2005 Amend): Equal Coparcener by Birth — Father Alive on 9.9.2005 NOT Required!',
    archetype: 'spatial-scene',
    currentSection: 'HSA s.6 (2005 Amend)',
    oldSection: 'Prakash v. Phulavati (Overruled!)',
    verdictLabel: 'DAUGHTER GETS EQUAL COPARCENARY SHARE BY BIRTH!',
    verdictTone: 'emerald',
    examTrap: '3-Judge Bench in Vineeta Sharma v. Rakesh Sharma (2020) 9 SCC 1 OVERRULED Prakash v. Phulavati (2016)! Father did NOT need to be alive on 9 Sept 2005! Only a REGISTERED partition deed or court decree BEFORE 20 Dec 2004 saves prior partition!',
    landmarkCase: 'Vineeta Sharma v. Rakesh Sharma (2020) 9 SCC 1',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Father dies in 1999 (BEFORE 9 Sept 2005 Amendment); HUF remains undivided',
        narration: 'Sons argue Daughter cannot claim coparcenary share because Father died before the 2005 Amendment commenced.',
        spatial: {
          zoneLabel: 'MITAKSHARA JOINT FAMILY TREE (UNDIVIDED HUF)',
          zoneTone: 'neutral',
          actors: [
            { id: 'f', label: 'Father (d. 1999)', sublabel: 'Died pre-2005', x: 320, y: 110, tone: 'slate', shape: 'person' },
            { id: 's', label: 'Son', sublabel: 'Coparcener', x: 205, y: 230, tone: 'blue', shape: 'person' },
            { id: 'd', label: 'Daughter', sublabel: 'Equal Coparcener!', x: 435, y: 230, tone: 'emerald', shape: 'person', pulse: true },
          ],
          arrows: [
            { x1: 295, y1: 145, x2: 230, y2: 195, tone: 'blue' },
            { x1: 345, y1: 145, x2: 410, y2: 195, tone: 'emerald' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Vineeta Sharma (2020): Coparcenary Right is BY BIRTH — Not by Father’s Survival!',
        narration: 'Amended HSA s.6 confers retroactive status from birth — daughter stands on exact equal footing with son regardless of when father died!',
        spatial: {
          zoneLabel: 'VINEETA SHARMA (2020): EQUAL COPARCENARY BY BIRTH ✓',
          zoneTone: 'safe',
          actors: [
            { id: 's', label: 'Son (50%)', sublabel: 'Equal Share', x: 210, y: 185, tone: 'blue', shape: 'prop' },
            { id: 'd', label: 'Daughter (50%) ✓', sublabel: 'Coparcener by Birth', x: 430, y: 185, tone: 'emerald', shape: 'prop', pulse: true },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Father died in 1999; no partition occurred before 20 Dec 2004. Does Daughter get equal coparcenary share?',
        narration: 'Apply Vineeta Sharma v. Rakesh Sharma (2020).',
        spatial: {
          zoneLabel: 'CHECK: HSA s.6 CUT-OFF DATE (20 DEC 2004)',
          zoneTone: 'neutral',
          actors: [{ id: 'd', label: 'Daughter', sublabel: 'Predict Below', x: 320, y: 185, tone: 'amber', shape: 'person' }],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Equal Coparcenary Share by Birth (Vineeta Sharma, 2020)!',
        narration: 'Oral partition claims are rejected unless backed by contemporaneous public documents; only a registered partition or final court decree before 20 Dec 2004 bars reopening.',
        spatial: {
          zoneLabel: 'VERDICT: EQUAL COPARCENER BY BIRTH (HSA s.6)',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: 'Daughter = Equal Coparcener ✓', sublabel: '(2020) 9 SCC 1', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'Per Vineeta Sharma v. Rakesh Sharma (2020), must the father be alive on 9 September 2005 for a daughter to claim coparcenary rights u/HSA s.6?',
      options: [
        {
          id: 'no',
          label: 'NO — Daughter is a coparcener by birth regardless of whether father was alive on 9 Sept 2005',
          isCorrect: true,
          feedback: 'Correct! Vineeta Sharma expressly overruled Prakash v. Phulavati and established coparcenary right by birth.',
        },
        {
          id: 'yes',
          label: 'Yes — Both father and daughter must be alive on 9 Sept 2005',
          isCorrect: false,
          feedback: 'Overruled! That was Prakash v. Phulavati (2016), overruled by the 3-Judge Bench in Vineeta Sharma (2020).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: A REGISTERED Partition Deed was executed on 15 Nov 2004 (Before 20 Dec 2004 cut-off)',
      mutatedHeadline: 'PRIOR REGISTERED PARTITION SAVED — Proviso to HSA s.6(1)!',
      mutatedNarration: 'Under the Proviso to HSA s.6(1), any disposition or partition duly REGISTERED before 20 December 2004 is expressly saved and cannot be reopened by the daughter!',
      mutatedVerdict: 'PRIOR REGISTERED PARTITION PROTECTED (PRE-20.12.2004)',
      mutatedSection: 'HSA s.6(1) Proviso & s.6(5)',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'REGISTERED PARTITION BEFORE 20 DEC 2004 → SAVED!',
        zoneTone: 'neutral',
        actors: [{ id: 'p', label: 'Pre-20.12.2004 Deed', sublabel: 'Saved u/s 6(1) Proviso', x: 320, y: 185, tone: 'amber', shape: 'prop' }],
      },
    },
  },
  {
    id: 'fam-story-04-muslim-talaq',
    subjectId: 'family-law',
    number: 4,
    title: 'Muslim Divorce Ladder — Valid Talaq vs Void Triple Talaq',
    subtitle: 'Talaq-e-Ahsan → Talaq-e-Hasan → Talaq-e-Biddat (VOID & Criminalized!)',
    archetype: 'escalation-meter',
    currentSection: 'Shayara Bano + 2019 Act',
    oldSection: 'Shariat Act 1937 s.2',
    verdictLabel: 'TALAQ-E-BIDDAT VOID & PUNISHABLE (3 YRS)',
    verdictTone: 'rose',
    examTrap: 'Shayara Bano (2017, 3:2) struck down ONLY Talaq-e-Biddat (instant triple talaq) as manifestly arbitrary u/Art. 14! Under the Muslim Women (Protection of Rights on Marriage) Act, 2019 (ss.3–4), instant triple talaq is VOID and punishable up to 3 YEARS jail + fine!',
    landmarkCase: 'Shayara Bano v. Union of India (2017) 9 SCC 1',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Compare the 3 Traditional Modes of Talaq by Husband',
        narration: 'Talaq-e-Ahsan (1 pronouncement in 1 tuhr + revocable during iddat) & Talaq-e-Hasan (3 pronouncements across 3 tuhrs) allow reconciliation; Talaq-e-Biddat breaks marriage instantly.',
        escalation: {
          title: 'Muslim Talaq Validity Spectrum',
          stages: [
            { label: 'Talaq-e-Ahsan', section: 'Most Approved', detail: '1 Tuhr · Revocable', tone: 'emerald' },
            { label: 'Talaq-e-Hasan', section: 'Approved', detail: '3 Tuhrs · Revocable', tone: 'blue' },
            { label: 'Talaq-e-Biddat', section: 'VOID & CRIME!', detail: 'Instant Triple Talaq', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: '2019 Act s.4',
          metricValue: 'Up to 3 Yrs Jail',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '5-Judge Bench Strikes Down Instant Triple Talaq (3:2) in Shayara Bano!',
        narration: 'Held manifestly arbitrary u/Art. 14 (Nariman & Lalit JJ.) and contrary to Quranic mandate of reconciliation (Kurian Joseph J.).',
        escalation: {
          title: 'Shayara Bano (2017) + 2019 Act s.3–4',
          stages: [
            { label: 'Ahsan', section: 'Valid', detail: 'Reconciliation space', tone: 'emerald' },
            { label: 'Hasan', section: 'Valid', detail: '3 menstrual cycles', tone: 'blue' },
            { label: 'Biddat', section: 'STRUCK DOWN', detail: 'Void + 3 yrs jail', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Which form of Talaq is considered the "most approved" because it remains revocable throughout the iddat period?',
        narration: 'Classic Family Law Prelims question!',
        escalation: {
          title: 'Predict: Most Approved Revocable Form of Talaq',
          stages: [
            { label: 'Ahsan', section: '1 Tuhr', detail: 'Predict Below', tone: 'emerald' },
            { label: 'Hasan', section: '3 Tuhrs', detail: '3 months', tone: 'blue' },
            { label: 'Biddat', section: 'VOID', detail: 'Illegal', tone: 'rose' },
          ],
          activeIndex: 0,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'TALAQ-E-AHSAN = Most Approved · TALAQ-E-BIDDAT = VOID & Crime!',
        narration: 'Under the 2019 Act, pronouncing instant triple talaq in spoken, written, or electronic (WhatsApp/SMS) form is void, illegal, cognizable (on complaint by wife/blood relative), and compoundable!',
        escalation: {
          title: 'Verdict: Ahsan Approved · Biddat Void & Punishable',
          stages: [
            { label: 'Ahsan', section: 'Most Approved ✓', detail: 'Revocable', tone: 'emerald' },
            { label: 'Biddat', section: '2019 Act ss.3–4', detail: 'Void + 3 Yrs Jail', tone: 'rose' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'Which form of Talaq is the "most approved" (revocable during iddat), and which was struck down in Shayara Bano (2017)?',
      options: [
        {
          id: 'ahsan-biddat',
          label: 'Talaq-e-Ahsan is most approved; Talaq-e-Biddat (instant triple talaq) was struck down as void',
          isCorrect: true,
          feedback: 'Correct! Ahsan gives maximum scope for reconciliation; Biddat is void (Shayara Bano) and punishable u/2019 Act.',
        },
        {
          id: 'all',
          label: 'All forms of Talaq including Ahsan and Hasan were struck down in Shayara Bano',
          isCorrect: false,
          feedback: 'Incorrect. Shayara Bano (2017) struck down ONLY instant triple talaq (Talaq-e-Biddat).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Muslim Wife seeks judicial divorce (Dissolution of Muslim Marriages Act, 1939 s.2)',
      mutatedHeadline: '9 STATUTORY GROUNDS + Khula / Mubaraat Available to Muslim Wife!',
      mutatedNarration: 'Under s.2 of the 1939 Act, a Muslim wife can obtain court divorce on 9 grounds (husband missing 4 yrs, no maintenance 2 yrs, jailed 7+ yrs, cruelty, option of puberty, etc.) — plus extra-judicial Khula!',
      mutatedVerdict: 'WIFE’S DIVORCE RIGHTS PROTECTED (1939 ACT s.2)',
      mutatedSection: 'Dissolution of Muslim Marriages Act, 1939 s.2',
      mutatedTone: 'emerald',
      escalation: {
        title: 'Muslim Wife’s Divorce Rights (1939 Act + Khula)',
        stages: [
          { label: 'Khula', section: 'Wife Initiated', detail: 'Extra-judicial', tone: 'blue' },
          { label: '1939 Act s.2', section: '9 Court Grounds', detail: 'Judicial Decree ✓', tone: 'emerald' },
        ],
        activeIndex: 1,
      },
    },
  },
  {
    id: 'fam-story-05-maintenance-144',
    subjectId: 'family-law',
    number: 5,
    title: 'Secular Maintenance Bridge — BNSS s.144 & Muslim Women',
    subtitle: 'Shah Bano (1985) → Danial Latifi (2001) → Mohd. Abdul Samad (2024 INSC 506)!',
    archetype: 'decision-gate',
    currentSection: 'BNSS s.144 (CrPC s.125)',
    oldSection: 'CrPC 1973 s.125',
    verdictLabel: 'CONCURRENT RIGHT TO BNSS s.144 MAINTENANCE!',
    verdictTone: 'emerald',
    examTrap: 'Latest SC Milestone — Mohd. Abdul Samad v. State of Telangana (2024 INSC 506): The 1986 Muslim Women Act does NOT override s.125 CrPC / s.144 BNSS! A divorced Muslim woman has an independent, concurrent choice to seek maintenance u/s 144 BNSS!',
    landmarkCase: 'Mohd. Abdul Samad v. State of Telangana (2024 INSC 506) · Shah Bano (1985)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Divorced Muslim woman files maintenance petition u/s 125 CrPC (now BNSS s.144)',
        narration: 'Husband objects that she can ONLY proceed under the 1986 Muslim Women Act, not secular s.144 BNSS.',
        decision: {
          inputLabel: 'Divorced Muslim Woman Claims Maintenance u/BNSS s.144',
          gates: [
            { label: 'Secular Remedy?', sublabel: 'Applies to all religions', status: 'pass' },
            { label: '1986 Act Exclusive?', sublabel: 'Checking 2024 INSC 506', status: 'pending' },
          ],
          outputLabel: 'Checking Concurrent Jurisdiction...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Mohd. Abdul Samad (2024 INSC 506): 1986 Act is IN ADDITION to s.144 BNSS!',
        narration: 'Supreme Court reaffirmed Shah Bano & Danial Latifi: a divorced Muslim woman can choose EITHER s.144 BNSS (CrPC s.125) OR the 1986 Act!',
        decision: {
          inputLabel: 'Mohd. Abdul Samad (2024 INSC 506)',
          gates: [
            { label: 'BNSS s.144 Secular', sublabel: 'PASS ✓', status: 'pass' },
            { label: 'Concurrent Choice', sublabel: 'Not barred by 1986 Act', status: 'pass' },
          ],
          outputLabel: 'Maintenance Petition Maintainable!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Per Mohd. Abdul Samad (2024 INSC 506), can a divorced Muslim woman claim maintenance u/s 125 CrPC / s.144 BNSS?',
        narration: 'Crucial 2024 Supreme Court ruling for TN Civil Judge 2027!',
        decision: {
          inputLabel: 'Divorced Muslim Woman → BNSS s.144',
          gates: [
            { label: 'Maintainable?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Divorced Muslim Woman Entitled to s.144 BNSS Maintenance!',
        narration: 'Also remember Rajnesh v. Neha (2021): Mandatory Disclosure Affidavit of Assets & Liabilities + Maintenance payable from DATE OF APPLICATION!',
        decision: {
          inputLabel: 'Secular Maintenance Framework',
          gates: [
            { label: 'Abdul Samad (2024)', sublabel: 'Concurrent Choice ✓', status: 'pass' },
            { label: 'Rajnesh v. Neha (2021)', sublabel: 'From Date of Application ✓', status: 'pass' },
          ],
          outputLabel: 'MAINTAINABLE (BNSS s.144)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'In Mohd. Abdul Samad v. State of Telangana (2024 INSC 506), what did the Supreme Court hold regarding maintenance for divorced Muslim women?',
      options: [
        {
          id: 'yes',
          label: 'The 1986 Act does NOT bar s.125 CrPC / s.144 BNSS — divorced Muslim women have an independent concurrent right to choose s.144 BNSS',
          isCorrect: true,
          feedback: 'Correct! SC affirmed that s.125 CrPC / s.144 BNSS is a secular remedy available to all married and divorced women.',
        },
        {
          id: 'no',
          label: 'Section 144 BNSS is completely barred for Muslim women',
          isCorrect: false,
          feedback: 'Incorrect. Mohd. Abdul Samad (2024 INSC 506) explicitly rejected this objection.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Wife is living in adultery or refuses to live with husband without sufficient reason (BNSS s.144(4))',
      mutatedHeadline: 'DISQUALIFIED u/BNSS s.144(4) (Old CrPC s.125(4))!',
      mutatedNarration: 'Under s.144(4), NO wife shall be entitled to maintenance if she is (1) living in adultery, (2) refuses to live with husband without sufficient reason, OR (3) living separately by mutual consent!',
      mutatedVerdict: 'MAINTENANCE BARRED (BNSS s.144(4))',
      mutatedSection: 'BNSS s.144(4) (Disqualifications)',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'BNSS s.144(4) Statutory Bar',
        gates: [
          { label: 'Living in Adultery / No Cause', sublabel: 'Disqualified u/s 144(4)', status: 'fail' },
        ],
        outputLabel: 'MAINTENANCE DENIED (s.144(4))',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'fam-story-06-custody-welfare',
    subjectId: 'family-law',
    number: 6,
    title: 'Child Custody — Welfare Paramount & Mother’s Guardianship',
    subtitle: 'HMGA s.6(a): Tender Age (<5 yrs) with Mother + Githa Hariharan ("After" = In Absence of)!',
    archetype: 'decision-gate',
    currentSection: 'HMGA ss.6 & 13 · GWA s.17',
    oldSection: 'HMGA 1956 ss.6 & 13',
    verdictLabel: 'WELFARE OF MINOR IS PARAMOUNT (HMGA s.13)',
    verdictTone: 'emerald',
    examTrap: 'In Githa Hariharan v. RBI (1999) 2 SCC 228, SC read down "after him" in HMGA s.6(a) to mean "in the ABSENCE of father" (not only after father’s death — covers indifference, absence, or mutual understanding)! Custody of child <5 yrs ordinarily with Mother!',
    landmarkCase: 'Githa Hariharan v. RBI (1999) 2 SCC 228 · Roxann Sharma v. Arun Sharma (2015)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Father challenges Mother signing as natural guardian of 4-year-old child while Father is alive',
        narration: 'RBI cites literal text of HMGA s.6(a) ("father, and AFTER HIM, the mother") to reject Mother’s signature.',
        decision: {
          inputLabel: 'Mother Acts as Natural Guardian of 4-Yr-Old Child',
          gates: [
            { label: 'Child Age < 5 Years', sublabel: 'Custody w/ Mother (s.6(a))', status: 'pass' },
            { label: 'Githa Hariharan Rule', sublabel: '"After" = In absence of', status: 'pass' },
            { label: 'Welfare Paramount (s.13)', sublabel: 'Overrides strict text', status: 'pass' },
          ],
          outputLabel: 'Mother Recognized as Natural Guardian!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'HMGA s.13: Welfare of Minor Overrides Technical Statutory Superiority!',
        narration: 'Financial wealth of father NEVER overrides emotional security, tender-age care, and overall welfare of the child (Roxann Sharma, 2015).',
        decision: {
          inputLabel: 'Custody Battle Over 4-Year-Old',
          gates: [
            { label: 'Tender Age (<5)', sublabel: 'Mother preferred (s.6(a))', status: 'pass' },
            { label: 'Welfare Test (s.13)', sublabel: 'Paramount consideration', status: 'pass' },
          ],
          outputLabel: 'Custody Granted to Mother!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'How did the Supreme Court interpret the words "after him" in HMGA s.6(a) in Githa Hariharan v. RBI (1999)?',
        narration: 'Landmark gender-equality precedent under Art. 14 & HMGA s.6!',
        decision: {
          inputLabel: 'Meaning of "After Him" (HMGA s.6(a))',
          gates: [
            { label: 'Constitutional Reading', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '"IN THE ABSENCE OF" Father — Not Only After Father’s Death (Githa Hariharan)!',
        narration: 'Reading "after" literally as "after death" would violate Articles 14 & 15; hence mother can act as natural guardian even during father’s lifetime whenever father is absent, indifferent, or incapable.',
        decision: {
          inputLabel: 'Githa Hariharan (1999) + HMGA s.13',
          gates: [
            { label: 'Gender Equality (Art. 14)', sublabel: 'PASS ✓', status: 'pass' },
            { label: 'Welfare Paramount (s.13)', sublabel: 'PASS ✓', status: 'pass' },
          ],
          outputLabel: 'MOTHER = NATURAL GUARDIAN IN ABSENCE',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'In Githa Hariharan v. RBI (1999), the Supreme Court interpreted the phrase "after him" in Section 6(a) HMGA to mean:',
      options: [
        {
          id: 'absence',
          label: '"In the absence of" the father (including indifference/incapacity/agreement) — NOT solely after his death',
          isCorrect: true,
          feedback: 'Correct! This harmonious reading saved s.6(a) from violating Articles 14 & 15.',
        },
        {
          id: 'death',
          label: 'Strictly after the physical death of the father',
          isCorrect: false,
          feedback: 'Incorrect. SC expressly rejected that literal reading as discriminatory u/Arts. 14 & 15.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Child is an ILLEGITIMATE child (HMGA s.6(b)) or Unwed Mother applies for passport (ABC v. State)',
      mutatedHeadline: 'MOTHER IS PRIMARY NATURAL GUARDIAN (s.6(b)) — No Father Notice Needed!',
      mutatedNarration: 'Under HMGA s.6(b) & ABC v. State (NCT of Delhi) (2015), an unwed mother is the sole primary natural guardian and need NOT even disclose or notify the uninvolved biological father!',
      mutatedVerdict: 'UNWED MOTHER = SOLE PRIMARY GUARDIAN (ABC v. STATE)',
      mutatedSection: 'HMGA s.6(b) + ABC v. State (2015) 10 SCC 1',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Unwed Mother Guardianship (ABC v. State)',
        gates: [
          { label: 'HMGA s.6(b)', sublabel: 'Mother First!', status: 'pass' },
          { label: 'Father Notice Needed?', sublabel: 'NO — Privacy & Welfare', status: 'pass' },
        ],
        outputLabel: 'UNWED MOTHER = SOLE GUARDIAN',
        outputTone: 'emerald',
      },
    },
  },
];

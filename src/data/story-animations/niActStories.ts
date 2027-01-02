import type { LegalStoryAnimation } from './types';

/**
 * Wave 3 — Subject 09: Negotiable Instruments Act, 1881
 * 5 High-Yield Statutory Story Animations
 */
export const NI_ACT_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'ni-story-01-sec138-clock',
    subjectId: 'ni-act',
    number: 1,
    title: 'Section 138 Cheque Bounce — The 4-Stage Statutory Clock',
    subtitle: '3 Months → 30 Days Notice → 15 Days Grace → 1 Month Complaint!',
    archetype: 'statutory-timeline',
    currentSection: 'NI Act ss.138 & 142',
    oldSection: 'NI Act 1881 s.138',
    verdictLabel: 'COGNIZANCE BARRED — PREMATURE COMPLAINT (YOGENDRA PRATAP)',
    verdictTone: 'rose',
    examTrap: 'Exact Timelines: 3 Months presentment (RBI circular) → 30 Days written demand notice from bank memo → 15 Days grace to drawer → 1 Month to file complaint u/s 142(1)(b)! Filing on Day 12 is PREMATURE & VOID (Yogendra Pratap Singh, 2014)!',
    landmarkCase: 'Yogendra Pratap Singh v. Savitri Pandey (2014) 10 SCC 713',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Drawer’s ₹5 Lakh cheque bounces for "Insufficient Funds"',
        narration: 'Payee presents cheque within 3 months, receives Return Memo, and sends written demand notice within 30 days.',
        timeline: {
          title: 'NI Act s.138 Mandatory 4-Stage Clock',
          nodes: [
            { label: '3 Mos', sublabel: 'Present Cheque', status: 'done' },
            { label: '30 Days', sublabel: 'Demand Notice', status: 'done' },
            { label: '15 Days', sublabel: 'Drawer Grace', status: 'active' },
            { label: '1 Month', sublabel: 'File Complaint (s.142)', status: 'pending' },
          ],
          highlightBadge: 'Cause of action arises ONLY on Day 16 after notice receipt!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Impatient Payee files s.138 complaint on Day 12 (before 15 days expire)!',
        narration: 'Because the 15-day statutory grace period had NOT expired, NO offence under s.138 had been committed yet!',
        timeline: {
          title: 'Day 12 Filing → Premature! No Cause of Action Yet!',
          nodes: [
            { label: 'Notice Rcd', sublabel: 'Day 0', status: 'done' },
            { label: 'Day 12', sublabel: 'Filed Too Early!', status: 'blocked' },
            { label: 'Day 15', sublabel: 'Grace Ends', status: 'pending' },
            { label: 'Day 16+', sublabel: 'Valid Window (1 Mo)', status: 'pending' },
          ],
          highlightBadge: 'Yogendra Pratap (2014): Premature complaint = NO complaint in law!',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a Magistrate take cognizance of a s.138 complaint filed on Day 12 before expiry of 15 days?',
        narration: 'Apply Yogendra Pratap Singh v. Savitri Pandey (2014).',
        timeline: {
          title: 'Predict: Premature s.138 Complaint (Day 12)',
          nodes: [
            { label: 'Day 12', sublabel: 'Complaint Filed', status: 'blocked' },
            { label: 'Cognizance?', sublabel: 'Predict Below', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'COGNIZANCE BARRED — Must File Fresh Complaint After Day 15!',
        narration: '3-Judge Bench in Yogendra Pratap Singh (2014) held a complaint filed before expiry of 15 days is non-est; Magistrate cannot take cognizance even if he waits till Day 16 — Payee must file a fresh complaint (with s.142(1)(b) condonation if needed).',
        timeline: {
          title: 'Verdict: Strictly 3m → 30d → 15d → 1m',
          nodes: [
            { label: '3 Mos', sublabel: 'Present', status: 'done' },
            { label: '30d', sublabel: 'Notice', status: 'done' },
            { label: '15d', sublabel: 'Full Grace', status: 'done' },
            { label: '1 Mo', sublabel: 'Complaint ✓', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Payee files a Section 138 NI Act complaint on the 12th day after drawer received the demand notice. What is the legal position?',
      options: [
        {
          id: 'barred',
          label: 'Premature & Barred — No offence exists before expiry of full 15 days (Yogendra Pratap Singh)',
          isCorrect: true,
          feedback: 'Correct! Cause of action arises ONLY after expiry of 15 days from receipt of demand notice.',
        },
        {
          id: 'valid',
          label: 'Valid if Magistrate simply waits until Day 16 to issue summons',
          isCorrect: false,
          feedback: 'Incorrect. Yogendra Pratap Singh (2014) expressly overruled Narsingh Das Tapadia and held a premature complaint is non-est.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Payee misses the 1-Month complaint deadline by 10 days due to genuine illness',
      mutatedHeadline: 'CONDONABLE u/NI Act s.142(1)(b) Proviso!',
      mutatedNarration: 'Unlike original civil suits (Limitation s.5), NI Act s.142(1)(b) Proviso expressly empowers the Magistrate to take cognizance AFTER 1 month if complainant shows sufficient cause!',
      mutatedVerdict: 'DELAY CONDONABLE (NI ACT s.142(1)(b) PROVISO)',
      mutatedSection: 'NI Act s.142(1)(b) Proviso',
      mutatedTone: 'emerald',
      timeline: {
        title: 'NI Act s.142(1)(b) Proviso — Sufficient Cause Condonation!',
        nodes: [
          { label: '15d Grace', sublabel: 'Expired', status: 'done' },
          { label: '1 Mo + 10d', sublabel: 'Sufficient Cause ✓', status: 'done' },
          { label: 'Cognizance', sublabel: 'Taken u/s 142 Proviso', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'ni-story-02-hdc',
    subjectId: 'ni-act',
    number: 2,
    title: 'Holder (s.8) vs Holder in Due Course (s.9) Shield',
    subtitle: '3 Mandatory Gates that cleanse an instrument of prior title defects!',
    archetype: 'decision-gate',
    currentSection: 'NI Act ss.8–9',
    oldSection: 'NI Act 1881 ss.8–9',
    verdictLabel: 'HOLDER IN DUE COURSE — FREE OF PRIOR DEFECTS (s.9)',
    verdictTone: 'emerald',
    examTrap: '3 Cumulative Essentials of HDC (s.9): (1) For CONSIDERATION (a donee/gift receiver is NEVER an HDC!), (2) BEFORE MATURITY, and (3) In GOOD FAITH without notice of any title defect!',
    landmarkCase: 'U. Ponnappa Moothan Sons v. Catholic Syrian Bank Ltd. (1991) 1 SCC 113',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Bearer cheque obtained by fraud is endorsed to innocent shopkeeper S for goods',
        narration: 'S receives the cheque before maturity in payment for merchandise, with zero notice of prior fraud.',
        decision: {
          inputLabel: 'Shopkeeper S Receives Cheque',
          gates: [
            { label: '1. Consideration?', sublabel: 'Sold goods for it', status: 'pass' },
            { label: '2. Before Maturity?', sublabel: 'Not overdue', status: 'pass' },
            { label: '3. Good Faith?', sublabel: 'Zero notice of fraud', status: 'pass' },
          ],
          outputLabel: 'All 3 NI Act s.9 Gates Passed!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'HDC Shield Cleanses Prior Fraud Defect (NI Act s.58)!',
        narration: 'Even though the transferor had a defective title, HDC S acquires a completely clean, enforceable title against all prior parties!',
        decision: {
          inputLabel: 'Holder in Due Course Privilege',
          gates: [
            { label: 'Prior Fraud Defence', sublabel: 'BLOCKED vs HDC', status: 'pass' },
            { label: 'Clean Title (s.9)', sublabel: 'Enforceable!', status: 'pass' },
          ],
          outputLabel: 'S Recovers Full Amount!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a person who received a cheque as a FREE GIFT (without consideration) claim to be a Holder in Due Course?',
        narration: 'Check the 3 mandatory conditions of NI Act s.9!',
        decision: {
          inputLabel: 'Cheque Received as Free Gift (No Consideration)',
          gates: [
            { label: 'Consideration Gate', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NO — Gift Receiver is Only a "Holder" (s.8), NEVER an HDC (s.9)!',
        narration: 'Section 9 strictly requires acquiring possession "for consideration" before maturity in good faith. A donee is only a Holder u/s 8 subject to all prior equities.',
        decision: {
          inputLabel: 'NI Act s.8 vs s.9',
          gates: [
            { label: 'Consideration', sublabel: 'Mandatory for HDC', status: 'pass' },
            { label: 'Before Maturity', sublabel: 'Mandatory for HDC', status: 'pass' },
            { label: 'Good Faith', sublabel: 'Mandatory for HDC', status: 'pass' },
          ],
          outputLabel: 'ALL 3 GATES MANDATORY (NI ACT s.9)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'A receives a promissory note as a birthday gift (no consideration) before maturity in good faith. Is A a Holder in Due Course u/s 9?',
      options: [
        {
          id: 'no',
          label: 'No — Only a Holder (s.8); HDC strictly requires Consideration (s.9)',
          isCorrect: true,
          feedback: 'Correct! Without consideration, a transferee can never attain Holder in Due Course status.',
        },
        {
          id: 'yes',
          label: 'Yes — Good faith alone makes A an HDC',
          isCorrect: false,
          feedback: 'Incorrect. All three elements — consideration, before maturity, and good faith — are cumulative u/s 9.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Cheque bears a FORGED drawer signature (not mere fraud)',
      mutatedHeadline: 'FORGERY = NULLITY — Even an HDC Gets ZERO Title!',
      mutatedNarration: 'Forgery conveys NO title at all — it is a complete nullity. Even a bona fide Holder in Due Course CANNOT enforce an instrument with a forged drawer signature!',
      mutatedVerdict: 'FORGERY = ZERO TITLE EVEN FOR HDC',
      mutatedSection: 'NI Act (Forgery Exception)',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'Forged Drawer Signature',
        gates: [
          { label: 'Valid Execution?', sublabel: 'FAIL — Forged!', status: 'fail' },
          { label: 'HDC Shield?', sublabel: 'CANNOT cure forgery', status: 'fail' },
        ],
        outputLabel: 'NULLITY — NO TITLE CONVEYED',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'ni-story-03-sec139-onus',
    subjectId: 'ni-act',
    number: 3,
    title: 'Section 139 Reverse-Onus Presumption Balance',
    subtitle: 'Rajesh Jain v. Ajay Singh (2023 INSC 888): Signature Admitted → Debt Presumed!',
    archetype: 'escalation-meter',
    currentSection: 'NI Act ss.118(a) & 139',
    oldSection: 'NI Act 1881 s.139',
    verdictLabel: 'REVERSE ONUS ACTIVE — ACCUSED MUST REBUT (s.139)',
    verdictTone: 'rose',
    examTrap: 'Section 139 is a "SHALL PRESUME" reverse-onus clause! Once signature on cheque is admitted, Complainant does NOT have to prove financial capacity initially — Accused must raise a probable defence on preponderance of probabilities first (Rajesh Jain, 2023 INSC 888)!',
    landmarkCase: 'Rajesh Jain v. Ajay Singh (2023 INSC 888) · Rangappa v. Sri Mohan (2010) 11 SCC 441',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Accused admits his signature on the dishonoured ₹10 Lakh cheque',
        narration: 'Trial Court wrongly acquits accused saying Complainant did not prove his bank source of funds.',
        escalation: {
          title: 'NI Act s.139 Burden-of-Proof Seesaw',
          stages: [
            { label: 'Sign Admitted', section: 'Trigger', detail: 'Cheque execution proved', tone: 'blue' },
            { label: 's.139 Presumed', section: 'SHALL PRESUME', detail: 'Legally enforceable debt!', tone: 'rose' },
            { label: 'Probable Defence', section: 'Accused Onus', detail: 'Preponderance of prob.', tone: 'amber' },
            { label: 'Rebutted → Shift', section: 'Complainant', detail: 'Now prove capacity', tone: 'emerald' },
          ],
          activeIndex: 1,
          metricLabel: 'Statutory Onus',
          metricValue: 'ON ACCUSED (s.139)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Supreme Court Reverses Acquittal — Mere Denial Cannot Rebut s.139!',
        narration: 'Under Rangappa (2010) & Rajesh Jain (2023), s.139 includes presumption of a legally enforceable debt; mere bare denial fails to shift evidential burden.',
        escalation: {
          title: 'Rajesh Jain (2023 INSC 888) Reverse-Onus Rule',
          stages: [
            { label: 'Sign Admitted', section: '✓', detail: 's.139 triggered', tone: 'blue' },
            { label: 'Mere Denial', section: 'FAILS!', detail: 'Not probable defence', tone: 'rose' },
            { label: 'Conviction', section: 'NI Act s.138', detail: 'Acquittal reversed!', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'What standard of proof must the Accused meet to rebut the Section 139 presumption?',
        narration: 'Is it "beyond reasonable doubt" or "preponderance of probabilities"?',
        escalation: {
          title: 'Predict: Rebuttal Standard for Accused (s.139)',
          stages: [
            { label: 'Preponderance', section: 'Probable Defence', detail: 'Predict Below', tone: 'amber' },
            { label: 'Beyond Doubt', section: 'Prosecution Standard', detail: 'Too high?', tone: 'rose' },
          ],
          activeIndex: 0,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'PREPONDERANCE OF PROBABILITIES — Probable Defence Shifts Burden!',
        narration: 'Accused does NOT need to prove defence beyond reasonable doubt — establishing a probable defence (even via cross-examining complainant!) shifts the evidential burden back.',
        escalation: {
          title: 'Verdict: Reverse Onus u/s 139 (Rajesh Jain, 2023)',
          stages: [
            { label: 's.139 Active', section: 'Shall Presume', detail: 'Debt presumed', tone: 'rose' },
            { label: 'Rebuttal Bar', section: 'Preponderance', detail: 'Probable defence', tone: 'amber' },
          ],
          activeIndex: 1,
        },
      },
    ],
    predict: {
      prompt: 'What standard of proof is required for an accused to rebut the Section 139 NI Act presumption?',
      options: [
        {
          id: 'prob',
          label: 'Preponderance of Probabilities (creating a probable defence)',
          isCorrect: true,
          feedback: 'Correct! Rangappa (2010) & Rajesh Jain (2023) affirm accused only needs preponderance of probabilities, not proof beyond reasonable doubt.',
        },
        {
          id: 'brd',
          label: 'Proof Beyond Reasonable Doubt',
          isCorrect: false,
          feedback: 'Incorrect. Proof beyond reasonable doubt is never placed on the accused to rebut a statutory presumption.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Cheque was issued for a TIME-BARRED DEBT (after 3 years, no s.25(3) promise)',
      mutatedHeadline: 'NO LEGALLY ENFORCEABLE DEBT → s.138 Acquittal!',
      mutatedNarration: 'Section 138 Explanation requires a "legally enforceable debt or other liability." A cheque given purely for a time-barred debt (without a valid fresh written promise) is NOT legally enforceable!',
      mutatedVerdict: 'ACQUITTAL — TIME-BARRED DEBT NOT ENFORCEABLE',
      mutatedSection: 'NI Act s.138 Explanation',
      mutatedTone: 'emerald',
      escalation: {
        title: 'Time-Barred Debt → Fails s.138 Explanation!',
        stages: [
          { label: 'Time-Barred', section: 'Expired >3 yrs', detail: 'Not enforceable', tone: 'amber' },
          { label: 's.138 Expl.', section: 'FAILS', detail: 'Acquittal!', tone: 'emerald' },
        ],
        activeIndex: 1,
      },
    },
  },
  {
    id: 'ni-story-04-jurisdiction-142',
    subjectId: 'ni-act',
    number: 4,
    title: 'Territorial Jurisdiction — 2015 Amendment (NI Act s.142(2))',
    subtitle: 'Overruling Dashrath Rupsingh Rathod: Payee’s Bank Branch Rules!',
    archetype: 'spatial-scene',
    currentSection: 'NI Act s.142(2) (2015)',
    oldSection: 'Dashrath Rathod (2014 — Superseded)',
    verdictLabel: 'CHENNAI COURT (PAYEE’S BANK BRANCH) — s.142(2)(a)',
    verdictTone: 'emerald',
    examTrap: 'Account-Payee cheque delivered through bank account → Jurisdiction lies ONLY where PAYEE maintains the bank account (s.142(2)(a))! Bearer/over-the-counter cheque → where DRAWEE bank branch is situated (s.142(2)(b))!',
    landmarkCase: 'Bridgestone India Pvt. Ltd. v. Inderpal Singh (2016) 2 SCC 75',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Drawer’s bank is in Delhi; Payee deposits account-payee cheque in Chennai bank',
        narration: 'Cheque bounces for insufficient funds. Where must Payee file the Section 138 complaint?',
        spatial: {
          zoneLabel: 'CHEQUE TERRITORIAL JURISDICTION (NI ACT s.142(2))',
          zoneTone: 'neutral',
          actors: [
            { id: 'del', label: 'Delhi', sublabel: 'Drawer’s Bank', x: 185, y: 185, tone: 'slate', shape: 'prop' },
            { id: 'chn', label: 'Chennai', sublabel: 'Payee’s Account Branch', x: 455, y: 185, tone: 'emerald', shape: 'prop', pulse: true },
          ],
          arrows: [{ x1: 245, y1: 185, x2: 395, y2: 185, label: 'Deposited for Collection', tone: 'blue' }],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '2015 Amendment (s.142(2)(a)) Locks Jurisdiction to PAYEE’S Bank Branch!',
        narration: 'Parliament enacted NI (Amendment) Act, 2015 specifically to supersede Dashrath Rupsingh Rathod (2014) and restore convenience to the payee.',
        spatial: {
          zoneLabel: 'POST-2015 RULE: PAYEE’S BANK BRANCH (CHENNAI ✓)',
          zoneTone: 'safe',
          actors: [
            { id: 'del', label: 'Delhi', sublabel: 'Old 2014 Rule', x: 185, y: 185, tone: 'slate', shape: 'prop' },
            { id: 'chn', label: 'Chennai ✓', sublabel: 's.142(2)(a) Forum', x: 455, y: 185, tone: 'emerald', shape: 'prop', pulse: true },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Account-payee cheque drawn on Delhi bank is deposited in Payee’s Chennai account. Competent Court?',
        narration: 'Apply NI Act s.142(2)(a) & Bridgestone India (2016).',
        spatial: {
          zoneLabel: 'CHECK: NI ACT s.142(2)(a)',
          zoneTone: 'neutral',
          actors: [
            { id: 'del', label: 'Delhi', sublabel: 'Drawee Bank', x: 200, y: 185, tone: 'amber', shape: 'prop' },
            { id: 'chn', label: 'Chennai', sublabel: 'Payee Account', x: 440, y: 185, tone: 'emerald', shape: 'prop' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'CHENNAI COURT — Where Payee Maintains Account (s.142(2)(a))!',
        narration: 'Even if Payee deposits the cheque at an outstation branch of his own bank, it is DEEMED delivered at the home branch where Payee maintains the account (Explanation to s.142(2)(a))!',
        spatial: {
          zoneLabel: 'VERDICT: CHENNAI (PAYEE’S HOME BRANCH — s.142(2)(a))',
          zoneTone: 'safe',
          actors: [{ id: 'chn', label: 'Chennai Court ✓', sublabel: 'NI Act s.142(2)(a)', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'For an account-payee cheque delivered for collection through an account, where does territorial jurisdiction lie u/NI Act s.142(2)(a)?',
      options: [
        {
          id: 'payee',
          label: 'Where the PAYEE maintains the bank account (superseded Dashrath Rupsingh Rathod)',
          isCorrect: true,
          feedback: 'Correct! NI Act s.142(2)(a) (2015 Amendment) fixes jurisdiction at the payee’s bank branch.',
        },
        {
          id: 'drawee',
          label: 'Always where the Drawer’s bank branch is situated',
          isCorrect: false,
          feedback: 'Outdated! That was Dashrath Rupsingh Rathod (2014), superseded by the 2015 Amendment.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Payee presents a BEARER cheque over the counter directly at Drawer’s Delhi bank',
      mutatedHeadline: 'Flips to DELHI — Where Drawee Bank Branch is Situated (s.142(2)(b))!',
      mutatedNarration: 'When a cheque is presented otherwise than through an account (over-the-counter bearer cheque), s.142(2)(b) fixes jurisdiction at the DRAWEE bank branch (Delhi)!',
      mutatedVerdict: 'DELHI COURT — DRAWEE BANK BRANCH (s.142(2)(b))',
      mutatedSection: 'NI Act s.142(2)(b)',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'OVER-THE-COUNTER BEARER CHEQUE → DRAWEE BANK (DELHI)',
        zoneTone: 'neutral',
        actors: [{ id: 'del', label: 'Delhi Court ✓', sublabel: 's.142(2)(b) Drawee Branch', x: 320, y: 185, tone: 'amber', shape: 'prop' }],
      },
    },
  },
  {
    id: 'ni-story-05-directors-141',
    subjectId: 'ni-act',
    number: 5,
    title: 'Company Directors (s.141) & 20% Interim Compensation',
    subtitle: 'Aneeta Hada (Company Must Be Accused!) + s.143A / s.148 20% Rule',
    archetype: 'decision-gate',
    currentSection: 'NI Act ss.141, 143A & 148',
    oldSection: 'NI Act 1881 s.141 (2018 Amend)',
    verdictLabel: 'COMPLAINT QUASHED — COMPANY NOT ARRAIGNED (ANEETA HADA)',
    verdictTone: 'rose',
    examTrap: 'Aneeta Hada (2012): Prosecuting a Director alone WITHOUT arraigning the Company as accused is NOT maintainable! Plus s.143A (Trial): UP TO 20% interim compensation (discretionary — Rakesh Ranjan Shrivastava, 2024 INSC 205); s.148 (Appeal): MINIMUM 20% deposit!',
    landmarkCase: 'Aneeta Hada v. Godfather Travels (2012) 5 SCC 661 · Ashok Shewakramani (2023 INSC 692)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Company cheque bounces; Payee prosecutes Director D alone (omits Company)',
        narration: 'Complaint names Director D without arraying XYZ Pvt. Ltd. as Accused No. 1, and omits specific averment that D was in charge of business.',
        decision: {
          inputLabel: 'Complaint Against Director D Alone (No Company)',
          gates: [
            { label: 'Company Arraigned?', sublabel: 'Aneeta Hada Gate', status: 'fail' },
            { label: 'Specific s.141 Averment?', sublabel: 'Ashok Shewakramani', status: 'fail' },
          ],
          outputLabel: 'Vicarious Liability Fails!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Principal Offender (Company) Missing → Vicarious Prosecution Fails!',
        narration: 'Under s.141, director liability is strictly vicarious. Without prosecuting the Company, directors cannot be convicted (Aneeta Hada, 3-Judge Bench).',
        decision: {
          inputLabel: 'NI Act s.141 Mandatory Gates',
          gates: [
            { label: '1. Array Company', sublabel: 'FAIL — Omitted', status: 'fail' },
            { label: '2. "In Charge & Responsible"', sublabel: 'FAIL — Not averred', status: 'fail' },
          ],
          outputLabel: 'Complaint Not Maintainable!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is a s.138 complaint against a Director maintainable WITHOUT arraigning the Company as an accused?',
        narration: 'Apply Aneeta Hada v. Godfather Travels (2012).',
        decision: {
          inputLabel: 'Director Sued Alone (Company Omitted)',
          gates: [
            { label: 'Maintainable u/s 141?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NOT MAINTAINABLE — Arraigning Company is Sine Qua Non (Aneeta Hada)!',
        narration: 'And per Ashok Shewakramani (2023 INSC 692), merely calling someone a "Director" is insufficient — complaint must specifically aver how they were in charge of and responsible for conduct of business.',
        decision: {
          inputLabel: 'NI Act s.141 Compliance',
          gates: [
            { label: 'Company as Accused', sublabel: 'Mandatory (Aneeta Hada)', status: 'fail' },
            { label: 'Specific Role Averment', sublabel: 'Mandatory (2023 INSC 692)', status: 'fail' },
          ],
          outputLabel: 'QUASHED (NI ACT s.141)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'A cheque issued on a Company’s account bounces. Payee files s.138 complaint ONLY against a Director without making the Company an accused. Result?',
      options: [
        {
          id: 'not-maint',
          label: 'Not Maintainable — Arraigning the Company is mandatory u/s 141 (Aneeta Hada)',
          isCorrect: true,
          feedback: 'Correct! Vicarious liability of directors u/s 141 cannot stand unless the Company is prosecuted as principal accused.',
        },
        {
          id: 'maint',
          label: 'Maintainable — Any director can be prosecuted alone',
          isCorrect: false,
          feedback: 'Incorrect. Aneeta Hada (2012, 3-Judge Bench) firmly barred prosecuting directors without arraigning the company.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Company IS convicted & appeals → Appellate Court orders deposit u/NI Act s.148',
      mutatedHeadline: 's.143A (Trial: UP TO 20% Discretionary) vs s.148 (Appeal: MIN 20% Deposit)!',
      mutatedNarration: 'Remember the 20% contrast: At Trial (s.143A), interim compensation is UP TO 20% & discretionary (Rakesh Ranjan Shrivastava, 2024 INSC 205). In Appeal (s.148), Appellate Court may order MINIMUM 20% deposit of fine/compensation!',
      mutatedVerdict: 's.143A = UP TO 20% · s.148 = MINIMUM 20%',
      mutatedSection: 'NI Act ss.143A & 148 (2018 Amendment)',
      mutatedTone: 'amber',
      decision: {
        inputLabel: '2018 Amendment 20% Compensation Rule',
        gates: [
          { label: 's.143A (Trial)', sublabel: 'UP TO 20% (Directory)', status: 'pass' },
          { label: 's.148 (Appeal)', sublabel: 'MINIMUM 20% Deposit', status: 'pass' },
        ],
        outputLabel: '20% DEPOSIT RULE (ss.143A / 148)',
        outputTone: 'amber',
      },
    },
  },
];

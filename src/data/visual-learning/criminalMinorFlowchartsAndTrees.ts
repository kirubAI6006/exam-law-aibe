import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import {
  INDIA_CODE_BASE,
  POCSO_URL,
  SCST_URL,
  PCA_URL,
  NDPS_URL,
  IT_ACT_URL,
  PWDVA_URL,
  JJ_ACT_URL
} from './criminalMinorMindMaps';

export const CRIMINAL_MINOR_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'mn-fc-identify',
    title: '1. Multi-Statute Triage: Identify Applicable Special Criminal Law(s)',
    subtitle: 'One criminal incident often triggers MULTIPLE special Acts + BNS simultaneously!',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_BASE,
    steps: [
      {
        id: 'id-1',
        shape: 'terminator',
        title: 'Alleged Offence / Conduct Reported',
        statutoryRef: 'Sec. 5 BNSS r/w Special Criminal Enactments',
        description: 'Screen facts across victim identity, accused status, subject matter & Tamil Nadu local statutes — NEVER stop after finding just one Act.',
        branches: [
          { label: 'CHILD (<18) / SEXUAL / DOWRY / DV', targetStepId: 'id-women-child', tone: 'neutral' },
          { label: 'CASTE / PUBLIC SERVANT / CYBER', targetStepId: 'id-scst-pc-it', tone: 'neutral' },
          { label: 'DRUGS / TERROR / TN STATE ACTS', targetStepId: 'id-ndps-uapa-tn', tone: 'negative' }
        ]
      },
      {
        id: 'id-women-child',
        shape: 'outcome',
        title: 'POCSO 2012 · JJ Act 2015 · DPA 1961 · PWDVA 2005 · TNPHW 1998',
        statutoryRef: 'POCSO · JJ Act · DPA · PWDVA · TNPHW 1998',
        description: 'Child sexual victim → POCSO (+ BNS); Child accused (<18) → JJ Act (JJB); Dowry demand/giving → DPA (+ BNS 80/85); Household abuse → PWDVA civil reliefs (Sec. 12); Public harassment in TN → TNPHW Act 1998.'
      },
      {
        id: 'id-scst-pc-it',
        shape: 'outcome',
        title: 'SC/ST Atrocities 1989 · PC Act 1988 · IT Act 2000',
        statutoryRef: 'SC/ST Act · PC Act (2018) · IT Act 2000',
        description: 'Non-SC/ST accused targeting SC/ST victim → SC/ST Act (Exclusive Special Court); Public servant undue advantage → PC Act (Special Judge); Computer/online fraud or CSAM → IT Act 66C–67B (+ POCSO if child).'
      },
      {
        id: 'id-ndps-uapa-tn',
        shape: 'outcome',
        title: 'NDPS 1985 · UAPA 1967 · TNPPDL 1992 · Arms Act · POA 1958',
        statutoryRef: 'NDPS · UAPA · TNPPDL 1992 · Arms Act · POA 1958',
        description: 'Narcotic/psychotropic drugs → NDPS; Terrorist/unlawful org → UAPA (or BNS 113); Property damage in TN riot → TNPPDL 1992; First-time/under-21 minor offender sentencing → Probation of Offenders Act 1958.'
      }
    ]
  },
  {
    id: 'mn-fc-special-vs-general',
    title: '2. Special Statute vs General Penal Law (BNS / BNSS / BSA)',
    subtitle: 'Sec. 5 BNSS Saving Clause & Generalia Specialibus Non Derogant',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_BASE,
    steps: [
      {
        id: 'sg-1',
        shape: 'decision',
        title: 'Does a Special Statute Define the Offence, Court, Bail or Presumption?',
        statutoryRef: 'Sec. 5 BNSS 2023 (5 CrPC)',
        description: 'Check non-obstante clauses (e.g., Sec. 42A POCSO, Sec. 20 SC/ST Act, Sec. 37 NDPS).',
        branches: [
          { label: 'YES — SPECIAL PROVISION EXISTS', targetStepId: 'sg-2', tone: 'positive' },
          { label: 'NO — SILENT ON THAT POINT', targetStepId: 'sg-gen', tone: 'neutral' }
        ]
      },
      {
        id: 'sg-2',
        shape: 'process',
        title: 'Apply Special Court, Special Bail Bar & Reverse Presumptions',
        statutoryRef: 'Special Act Provisions',
        description: 'Special Judge takes direct cognizance (no committal); apply higher punishment rule (e.g., Sec. 42 POCSO) and statutory bail bars (NDPS 37 / UAPA 43D(5) / SCST 18).',
        nextStepId: 'sg-gen'
      },
      {
        id: 'sg-gen',
        shape: 'outcome',
        title: 'General BNSS & BSA Fill All Unaddressed Procedural & Evidentiary Gaps',
        statutoryRef: 'Sec. 5 BNSS r/w BSA 2023',
        description: 'Standard BNSS trial/appeal mechanics and BSA admissibility (e.g., Sec. 23 BSA police confession bar per Tofan Singh; Sec. 63 BSA electronic proof) continue to apply unless expressly excluded.'
      }
    ]
  },
  {
    id: 'mn-fc-pocso',
    title: '3. POCSO Act, 2012 — Child-Friendly Investigation & Trial Lifecycle',
    subtitle: 'Secs. 19–38 & 42 POCSO (as amended 2019)',
    verificationStatus: 'Verified',
    sourceUrl: POCSO_URL,
    steps: [
      {
        id: 'po-1',
        shape: 'process',
        title: 'Mandatory Reporting (Secs. 19–21) & Identity Protection (Sec. 23)',
        statutoryRef: 'Secs. 19–23 POCSO',
        description: 'Any person with apprehension/knowledge MUST report to SJPU/Police; failure to report is punishable u/s 21. Media/anyone disclosing child\'s identity commits offence u/s 23.',
        nextStepId: 'po-2'
      },
      {
        id: 'po-2',
        shape: 'process',
        title: 'Child-Friendly Statement (24–26) & Medical Exam (27)',
        statutoryRef: 'Secs. 24–27 POCSO',
        description: 'Record at child\'s residence by woman officer (not in uniform), no night detention at station, parent/trusted adult present, woman doctor for girl child, audio-video recording u/s 26.',
        nextStepId: 'po-3'
      },
      {
        id: 'po-3',
        shape: 'process',
        title: 'Special Court Trial (28–38) & Reverse Presumptions (29–30)',
        statutoryRef: 'Secs. 28–38 POCSO',
        description: 'Direct cognizance; record child\'s evidence within 30 days & complete trial within 1 year (35); in-camera trial; questions routed via Judge (33(2)) — NO aggressive cross-exam or facing accused directly! Presumptions u/s 29–30 apply after foundational facts.',
        timeLimit: 'Evidence: 30 days · Trial: 1 year (Sec. 35)',
        nextStepId: 'po-4'
      },
      {
        id: 'po-4',
        shape: 'outcome',
        title: 'Higher Punishment (Sec. 42), Interim/Final Compensation (33(8)) & Appeal',
        statutoryRef: 'Secs. 33(8), 42 POCSO · Rule 9 POCSO Rules 2020',
        description: 'Conviction under both BNS & POCSO → award GREATER punishment u/s 42. Special Court directs interim/final compensation paid by State within 30 days.'
      }
    ]
  },
  {
    id: 'mn-fc-scst',
    title: '4. SC/ST (Prevention of Atrocities) Act — Applicability & Anticipatory Bail',
    subtitle: 'Secs. 3, 14A, 15A, 18 & 18A · Prathvi Raj Chauhan (2020)',
    verificationStatus: 'Verified',
    sourceUrl: SCST_URL,
    steps: [
      {
        id: 'sc-1',
        shape: 'decision',
        title: 'Threshold Status: Is Victim SC/ST AND Accused Non-SC/ST?',
        statutoryRef: 'Sec. 3(1) & 3(2) SC/ST Act 1989',
        description: 'Act applies ONLY where accused is NOT a member of SC/ST and victim IS a member of SC/ST.',
        branches: [
          { label: 'YES — CHECK INGREDIENTS', targetStepId: 'sc-2', tone: 'positive' },
          { label: 'NO — ACT NOT APPLICABLE', targetStepId: 'sc-no', tone: 'negative' }
        ]
      },
      {
        id: 'sc-2',
        shape: 'decision',
        title: 'Does Complaint Make Out a PRIMA FACIE Atrocity (e.g., Public View u/s 3(1)(r)/(s))?',
        statutoryRef: 'Secs. 3, 18 & 18A · Prathvi Raj Chauhan (2020)',
        description: 'Check caste-based intentional insult/intimidation in "any place within public view" or listed Sec. 3(1)/(2) atrocity.',
        branches: [
          { label: 'YES — PRIMA FACIE MADE OUT', targetStepId: 'sc-bar', tone: 'negative' },
          { label: 'NO PRIMA FACIE CASE ON FACE OF FIR', targetStepId: 'sc-no', tone: 'positive' }
        ]
      },
      {
        id: 'sc-bar',
        shape: 'outcome',
        title: 'Sec. 18/18A Anticipatory Bail BARRED · DSP Probe (Rule 7) · Victim Hearing (15A)',
        statutoryRef: 'Secs. 14, 14A, 15A, 18, 18A SC/ST Act',
        description: 'Anticipatory bail u/s 482 BNSS barred. Regular bail heard by Exclusive Special Court with MANDATORY notice & hearing to victim/dependent u/s 15A(3)&(5). Appeal lies to High Court u/s 14A within 90 days (max 180d).'
      },
      {
        id: 'sc-no',
        shape: 'outcome',
        title: 'Anticipatory Bail Maintainable (Prathvi Raj Chauhan Exception) / Ordinary BNS Applies',
        statutoryRef: 'Prathvi Raj Chauhan (2020) · Sec. 482 BNSS',
        description: 'Where FIR does not disclose prima facie SC/ST offence, bar u/s 18/18A does not operate; ordinary BNSS bail applies.'
      }
    ]
  },
  {
    id: 'mn-fc-pca',
    title: '5. Prevention of Corruption Act, 1988 (Post-2018 Amendment) Prosecution Flow',
    subtitle: 'Secs. 7–13, 17A, 19 & 20 · Neeraj Dutta (2022 CB) & Nanjappa (2015)',
    verificationStatus: 'Verified',
    sourceUrl: PCA_URL,
    steps: [
      {
        id: 'pc-1',
        shape: 'decision',
        title: 'Sec. 17A Prior Approval Required Before Enquiry/Investigation?',
        statutoryRef: 'Sec. 17A PC Act (Inserted 2018)',
        description: 'Required if alleged offence relates to any recommendation made or decision taken in discharge of official functions — EXCEPT on-the-spot red-handed arrest accepting undue advantage!',
        timeLimit: 'Decision within 3 months (+1 month extension)',
        branches: [
          { label: 'OFFICIAL DECISION → NEED 17A APPROVAL', targetStepId: 'pc-2', tone: 'neutral' },
          { label: 'RED-HANDED TRAP ARREST → NO 17A NEEDED', targetStepId: 'pc-2', tone: 'positive' }
        ]
      },
      {
        id: 'pc-2',
        shape: 'process',
        title: 'Investigation (DSP/Inspector Rank u/s 17) & Sec. 19 Prosecution Sanction',
        statutoryRef: 'Secs. 17 & 19 PC Act (Amended 2018)',
        description: 'Sec. 19 sanction MANDATORY before Special Judge takes cognizance u/s 7, 11, 13, 15 — post-2018 applies to RETIRED public servants too! Invalid sanction vitiates trial (Nanjappa 2015).',
        nextStepId: 'pc-3'
      },
      {
        id: 'pc-3',
        shape: 'outcome',
        title: 'Special Judge Trial: Demand + Acceptance → Sec. 20 Presumption',
        statutoryRef: 'Secs. 3–4, 7, 13, 20 PC Act · Neeraj Dutta (2022 CB)',
        description: 'Prosecution proves demand & acceptance of undue advantage (direct OR circumstantial evidence per Neeraj Dutta CB) → triggers Sec. 20 rebuttable presumption. Trial target: 2 years (extendable to 4 yrs u/s 4(4)).'
      }
    ]
  },
  {
    id: 'mn-fc-ndps',
    title: '6. NDPS Act, 1985 — Search (42/50), Sampling (52A), Quantity & Sec. 37 Bail',
    subtitle: 'Baldev Singh · Karnail Singh · Vijaysinh Jadeja · Tofan Singh · Shiv Shanker Kesari',
    localRuleNote: 'Verify Small & Commercial quantity thresholds strictly against the Central Government Official Notification table for the specific narcotic/psychotropic substance.',
    verificationStatus: 'Verified',
    sourceUrl: NDPS_URL,
    steps: [
      {
        id: 'nd-1',
        shape: 'decision',
        title: 'Premises / Conveyance Search (Sec. 42) or Personal Body Search (Sec. 50)?',
        statutoryRef: 'Secs. 42, 43 & 50 NDPS Act',
        description: 'Sec. 42 requires recording secret info in writing & sending to superior within 72h (Karnail Singh). Sec. 50 applies ONLY to personal body search (Baldev Singh) and requires STRICT notice of right to Gazetted Officer/Magistrate (Vijaysinh Jadeja).',
        nextStepId: 'nd-2'
      },
      {
        id: 'nd-2',
        shape: 'process',
        title: 'Seizure, Inventory & Magistrate-Certified Sampling (Sec. 52A)',
        statutoryRef: 'Sec. 52A NDPS Act · Standing Order / Rules',
        description: 'Prepare inventory, photographs & draw representative samples in presence of Judicial Magistrate u/s 52A. Note: Any confessional statement u/s 67 to NDPS officer is INADMISSIBLE (Tofan Singh 2020)!',
        nextStepId: 'nd-3'
      },
      {
        id: 'nd-3',
        shape: 'decision',
        title: 'Quantity per Official Notification: Small, Intermediate or Commercial?',
        statutoryRef: 'Secs. 2(viia), 2(xxiiia) & 37 NDPS Act',
        description: 'Punishment & bail depend directly on notified quantity bracket.',
        branches: [
          { label: 'COMMERCIAL QTY (OR SECS. 19/24/27A) → SEC. 37 BAR!', targetStepId: 'nd-37', tone: 'negative' },
          { label: 'SMALL / INTERMEDIATE QTY → ORDINARY BNSS BAIL', targetStepId: 'nd-ord', tone: 'positive' }
        ]
      },
      {
        id: 'nd-37',
        shape: 'outcome',
        title: 'Strict Sec. 37 Twin Bail Bar (Shiv Shanker Kesari)',
        statutoryRef: 'Sec. 37(1)(b) NDPS Act',
        description: 'Bail BARRED unless (1) PP given opportunity to oppose, AND (2) Court is satisfied there are reasonable grounds accused is NOT guilty AND not likely to commit any offence on bail.'
      },
      {
        id: 'nd-ord',
        shape: 'outcome',
        title: 'Ordinary BNSS Bail Standards Apply (Secs. 480 / 483 BNSS)',
        statutoryRef: 'Sec. 37 NDPS r/w BNSS 480/483',
        description: 'Sec. 37 twin bar does NOT apply to Small or Intermediate quantities (unless Secs. 19, 24 or 27A invoked).'
      }
    ]
  },
  {
    id: 'mn-fc-itact',
    title: '7. IT Act, 2000 — Cybercrime Classification & Electronic Evidence',
    subtitle: 'Secs. 43, 66, 66C–66F, 67–67B, 79 · Sec. 66A VOID (Shreya Singhal) · BSA Sec. 63',
    verificationStatus: 'Verified',
    sourceUrl: IT_ACT_URL,
    steps: [
      {
        id: 'it-1',
        shape: 'decision',
        title: 'Classify Cyber Conduct: Unauthorized Access, Identity/Cheating, Privacy, Content or Terror?',
        statutoryRef: 'Secs. 43, 66, 66C–66F, 67–67B IT Act',
        description: 'WARNING: Sec. 66A (offensive messages) was STRUCK DOWN in Shreya Singhal (2015) — NEVER charge or convict under Sec. 66A!',
        branches: [
          { label: 'IDENTITY THEFT / IMPERSONATION (66C / 66D)', targetStepId: 'it-fraud', tone: 'neutral' },
          { label: 'PRIVACY / OBSCENE / CSAM (66E / 67–67B)', targetStepId: 'it-content', tone: 'negative' },
          { label: 'CYBER TERRORISM (66F) / INTERMEDIARY (79)', targetStepId: 'it-terror', tone: 'negative' }
        ]
      },
      {
        id: 'it-fraud',
        shape: 'outcome',
        title: 'Secs. 66C (Identity Theft) & 66D (Cheating by Personation) + BSA Sec. 63 Proof',
        statutoryRef: 'Secs. 66C, 66D IT Act · Sec. 63 BSA',
        description: 'Fraudulent use of password/digital signature (66C) or cheating by personation using computer resource (66D — up to 3 yrs + ₹1L fine). Secondary electronic logs require mandatory Sec. 63 BSA certificate (Arjun Panditrao Khotkar).'
      },
      {
        id: 'it-content',
        shape: 'outcome',
        title: 'Secs. 66E (Privacy), 67 (Obscene), 67A (Sexually Explicit) & 67B (CSAM)',
        statutoryRef: 'Secs. 66E, 67–67B IT Act · Just Rights for Children Alliance (2024)',
        description: 'Sec. 67B punishes even viewing, downloading or storing CSEAM without reporting (2024 SC reversal of Madras HC). Also attracts POCSO Sec. 15.'
      },
      {
        id: 'it-terror',
        shape: 'outcome',
        title: 'Sec. 66F Cyber Terrorism (Up to Life) & Sec. 79 Intermediary Safe Harbour',
        statutoryRef: 'Secs. 66F, 79 IT Act · Shreya Singhal (2015)',
        description: 'Intermediary is exempt from third-party liability u/s 79 if due diligence observed and takedown occurs upon Court order or Government notification (Shreya Singhal).'
      }
    ]
  }
];

export const CRIMINAL_MINOR_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'mn-dt-1',
    title: 'Judge Scenario 1: Domestic Violence (PWDVA) — Shared Household & Civil vs Criminal Nature',
    materialFacts:
      'Wife files Sec. 12 PWDVA application before JMFC seeking Residence Order (Sec. 19) and Monetary Relief (Sec. 20) against husband AND mother-in-law in a house owned solely by father-in-law. Respondents object that (a) mother-in-law cannot be sued, (b) self-acquired house of father-in-law is not a shared household, and (c) criminal summons should be quashed.',
    legalIssue: 'Are the reliefs maintainable against mother-in-law in father-in-law\'s house, and is this a criminal trial?',
    applicableProvision: 'Secs. 2(q), 2(s), 12, 17, 19, 20 & 31 PWDVA 2005',
    statutorySourceUrl: PWDVA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Domestic relationship u/s 2(f) & aggrieved woman u/s 2(a)',
      'Female relatives CAN be respondents (Hiral P. Harsora 2016 struck down "adult male")',
      'House owned by in-laws IS a "shared household" u/s 2(s) if woman lived there with permanence (Satish Chander Ahuja 2020)',
      'Sec. 12 proceeding is CIVIL in nature; criminal offence arises ONLY on breach of Protection Order u/s 31'
    ],
    burdenOfProof: 'Aggrieved woman establishes domestic relationship, shared household residence & domestic violence on preponderance of probabilities.',
    evidenceRequired: ['Domestic Incident Report (if available — not mandatory)', 'Proof of residence in shared household', 'Affidavit of assets & income (Rajnesh v. Neha)'],
    availableDefences: ['Mere casual/fleeting visit without permanence does not create shared household', 'Protection of senior-citizen in-laws\' right to peaceful living (balanced via alternate accommodation u/s 19(1)(f))'],
    exceptions: ['Criminal prosecution u/s 31 lies strictly for breach of Sec. 18 Protection Order (not mere arrears of monetary order)'],
    judicialInterpretation:
      'Satish Chander Ahuja (2020) overruled S.R. Batra (2007), while directing courts to balance daughter-in-law\'s residence right with senior citizens\' rights.',
    possibleFindings: [
      { condition: 'Woman resided with permanence + domestic violence shown', finding: 'Application maintainable against husband & mother-in-law', consequenceAndRemedy: 'Grant Residence Order (Sec. 19) or alternate commensurate accommodation u/s 19(1)(f) + Monetary Relief (Sec. 20).' },
      { condition: 'No permanence (brief casual stay only)', finding: 'Not a shared household u/s 2(s)', consequenceAndRemedy: 'Decline residence in in-laws\' house; consider Monetary Relief/alternate residence against husband.' }
    ]
  },
  {
    id: 'mn-dt-2',
    title: 'Judge Scenario 2: Juvenile (Age 17) Accused of Heinous Offence — Bail & Preliminary Assessment',
    materialFacts:
      'A 17-year-old boy is apprehended for an offence punishable with minimum 10 years imprisonment (Heinous Offence u/s 2(33) JJ Act). Police oppose bail citing gravity of offence and seek immediate transfer to Sessions Court.',
    legalIssue: 'How should the Juvenile Justice Board decide (a) bail u/s 12 and (b) transfer u/s 15 & 18(3) JJ Act?',
    applicableProvision: 'Secs. 2(33), 4, 12, 15, 18(3) & 21 JJ Act 2015',
    statutorySourceUrl: JJ_ACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 12 Bail is MANDATORY as of right — gravity of offence ALONE is NOT a statutory ground to refuse bail!',
      'Bail refused ONLY if reasonable grounds show: (i) association with known criminals, (ii) moral/physical/psychological danger, or (iii) release defeats ends of justice',
      'Sec. 15 Preliminary Assessment (within 3 months) requires psychologist/expert assistance to assess mental & physical capacity, ability to understand consequences & circumstances'
    ],
    burdenOfProof: 'Prosecution/State must place concrete Social Investigation Report material to invoke Sec. 12 proviso bars.',
    evidenceRequired: ['Age proof u/s 94 JJ Act (matriculation/birth certificate/ossification)', 'Social Investigation Report (SIR)', 'Psychologist assessment u/s 15'],
    availableDefences: ['Mechanical rejection of bail solely on offence gravity violates Sec. 12 JJ Act'],
    exceptions: ['Even if transferred to Children\'s Court u/s 18(3), Sec. 21 strictly bars death penalty or life imprisonment without possibility of release'],
    judicialInterpretation:
      'Barun Chandra Thakur v. Master Bholu (2022): Sec. 15 preliminary assessment is a delicate judicial duty; taking expert psychologist assistance u/s 15(1) is mandatory where JJB lacks such expertise.',
    possibleFindings: [
      { condition: 'No Sec. 12 proviso risk proved in SIR', finding: 'CCL entitled to bail u/s 12', consequenceAndRemedy: 'Release child on bail under supervision of parent/Probation Officer while conducting Sec. 15 assessment.' },
      { condition: 'Sec. 15 assessment confirms mature capacity to understand consequences', finding: 'Need for trial as adult u/s 18(3)', consequenceAndRemedy: 'Transfer case to Children\'s Court (which independently reassesses u/s 19); Sec. 21 sentencing cap still binds.' }
    ]
  },
  {
    id: 'mn-dt-3',
    title: 'Judge Scenario 3: NDPS Commercial Quantity Bail — Sec. 50 Personal Search Defect & Sec. 67 Statement',
    materialFacts:
      'Narcotics officer conducts personal body search of accused without informing him of his right to be searched before a Gazetted Officer/Magistrate (Sec. 50) and recovers commercial-quantity contraband from his pocket, plus records a confession u/s 67 NDPS.',
    legalIssue: 'Can the Special Judge rely on the Sec. 67 confession and how does Sec. 50 non-compliance affect Sec. 37 bail?',
    applicableProvision: 'Secs. 37, 50 & 67 NDPS Act · Sec. 23 BSA (25 IEA)',
    statutorySourceUrl: NDPS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 67 confessional statement to NDPS officer is INADMISSIBLE in evidence (Tofan Singh 2020)',
      'Sec. 50 strict compliance is mandatory for PERSONAL body search (Baldev Singh; Vijaysinh Jadeja)',
      'Sec. 37 twin bail bar applies to commercial quantity (PP heard + reasonable grounds not guilty + unlikely to re-offend)'
    ],
    burdenOfProof: 'Prosecution must prove strict Sec. 50 compliance & independent admissible evidence beyond Sec. 67 statement.',
    evidenceRequired: ['Written Sec. 50 notice & reply', 'Sec. 52A Magistrate sampling certificate', 'Independent seizure mahazar & FSL report'],
    availableDefences: ['Total breach of Sec. 50 on personal recovery + inadmissibility of Sec. 67 statement furnish reasonable grounds u/s 37'],
    exceptions: ['If recovery was solely from a bag/car (NOT person), Sec. 50 does not apply'],
    judicialInterpretation:
      'Tofan Singh (2020) eliminated Sec. 67 confessions; Vijaysinh Jadeja (2010) mandated strict Sec. 50 compliance.',
    possibleFindings: [
      { condition: 'Personal recovery without Sec. 50 compliance & only Sec. 67 confession', finding: 'Prima facie reasonable grounds u/s 37(1)(b) satisfied', consequenceAndRemedy: 'Exclude Sec. 67 confession; consider bail u/s 37 if no criminal antecedents indicate re-offending risk.' },
      { condition: 'Bag/vehicle recovery with valid Sec. 42 & 52A compliance', finding: 'Sec. 50 not triggered; Sec. 37 bar operates', consequenceAndRemedy: 'Refuse bail unless twin Sec. 37 conditions or Art. 21 prolonged-detention exception met.' }
    ]
  },
  {
    id: 'mn-dt-4',
    title: 'Judge Scenario 4: SC/ST Act Anticipatory Bail — Private Room Dispute vs "Public View"',
    materialFacts:
      'During a landlord-tenant rent dispute inside a closed private room with no independent witnesses present, non-SC landlord allegedly uses a caste slur against SC tenant. Landlord seeks Anticipatory Bail u/s 482 BNSS.',
    legalIssue: 'Does Sec. 18/18A SC/ST Act bar Anticipatory Bail when the alleged insult occurred inside a closed private room?',
    applicableProvision: 'Secs. 3(1)(r), 3(1)(s), 18 & 18A SC/ST Act · Sec. 482 BNSS',
    statutorySourceUrl: SCST_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Secs. 3(1)(r) & 3(1)(s) require intentional insult/abuse "in any place within public view"',
      'Inside a closed private room with no members of public present/viewing fails "public view" ingredient (Hitesh Verma v. State of Uttarakhand 2020)',
      'Prathvi Raj Chauhan (2020): If complaint discloses NO prima facie SC/ST offence, Sec. 18/18A bar does not apply'
    ],
    burdenOfProof: 'Court examines FIR allegations on face value without conducting a mini-trial.',
    evidenceRequired: ['FIR contents', 'Spot mahazar showing private vs public view', 'Mandatory notice to victim u/s 15A(3)'],
    availableDefences: ['Absence of "public view" + pure civil rent dispute without caste-humiliation intent'],
    exceptions: ['If insult occurred on a verandah/street visible or audible to independent members of public, "public view" IS satisfied and Sec. 18 bar applies!'],
    judicialInterpretation:
      'Hitesh Verma (2020) & Prathvi Raj Chauhan (2020): Distinction between "public place" and "place within public view" is decisive at threshold.',
    possibleFindings: [
      { condition: 'Closed private room, zero independent public viewers on face of FIR', finding: 'No prima facie offence u/s 3(1)(r)/(s)', consequenceAndRemedy: 'Sec. 18A bar lifted; entertain anticipatory bail on merits u/s 482 BNSS after victim notice.' },
      { condition: 'Open place within public view + prima facie caste insult', finding: 'Sec. 18/18A bar strictly applies', consequenceAndRemedy: 'Dismiss anticipatory bail as not maintainable; accused may seek regular bail before Special Court.' }
    ]
  },
  {
    id: 'mn-dt-5',
    title: 'Judge Scenario 5: Prevention of Corruption Trap — Hostile Complainant & Sanction Defect',
    materialFacts:
      'In a bribery trap u/s 7 PC Act, phenolphthalein hand-wash turns pink and tainted notes are recovered from accused officer, but complainant turns hostile during trial. Defence also points out sanction u/s 19 was signed by an authority subordinate to appointing authority.',
    legalIssue: 'Can Special Judge convict using circumstantial evidence of demand, and what is the effect of invalid Sec. 19 sanction?',
    applicableProvision: 'Secs. 7, 19 & 20 PC Act 1988 (Amended 2018)',
    statutorySourceUrl: PCA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Valid Sec. 19 sanction from competent removing authority is a jurisdictional precondition to cognizance (Nanjappa 2015)',
      'On merits, demand & acceptance can be proved via circumstantial/shadow-witness/audio evidence even if complainant turns hostile (Neeraj Dutta 2022 CB)',
      'Mere recovery without ANY proof of demand cannot trigger Sec. 20 presumption'
    ],
    burdenOfProof: 'Prosecution must prove valid Sec. 19 sanction AND demand + acceptance (direct or circumstantial).',
    evidenceRequired: ['Sanction order & competence proof u/s 19', 'Shadow witness testimony & trap mahazar', 'FSL phenolphthalein report & audio/video record (Sec. 63 BSA)'],
    availableDefences: ['Incompetent sanction authority u/s 19(1) strips court of jurisdiction', 'Absence of demand proof'],
    exceptions: ['Sec. 19(3) bars appellate reversal for mere error/irregularity in sanction unless failure of justice occurred — but complete lack of competence goes to root if raised at trial (Nanjappa)'],
    judicialInterpretation:
      'Neeraj Dutta (2022 CB) allows circumstantial proof of demand; Nanjappa (2015) mandates discharge (not acquittal on merits) where sanction is invalid at trial.',
    possibleFindings: [
      { condition: 'Sanction granted by incompetent authority', finding: 'Jurisdictional defect u/s 19 PC Act', consequenceAndRemedy: 'Discharge accused u/s 19 (Nanjappa) — prosecution free to file fresh charge sheet after valid sanction.' },
      { condition: 'Valid sanction + circumstantial demand proved by shadow witness/recordings', finding: 'Sec. 20 presumption triggered', consequenceAndRemedy: 'Unless rebutted by accused, convict u/s 7 PC Act.' }
    ]
  }
];

export const CRIMINAL_MINOR_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-minor-penal',
    fromSubjectId: 'criminal-minor',
    fromNodeId: 'minor-a-pocso',
    fromLabel: 'POCSO (Sec. 42), Dowry Prohibition (Secs. 3–4) & IT Act (66C–67B)',
    relation: 'governed_also_by',
    toSubjectId: 'ipc-bns',
    toNodeId: 'penal-g-women',
    toLabel: 'BNS Sexual Offences (63–79), Dowry Death (80) & Cruelty (85)',
    legalExplanation:
      'Special offences frequently overlap with BNS charges; Sec. 42 POCSO mandates awarding whichever punishment is GREATER, and Dowry Prohibition Act bridges directly to BNS Secs. 80 & 85.',
    sourceReference: 'Sec. 42 POCSO · Secs. 80 & 85 BNS · Sec. 67B IT Act'
  },
  {
    id: 'edge-minor-crpc',
    fromSubjectId: 'criminal-minor',
    fromNodeId: 'minor-h-ndps',
    fromLabel: 'Special Bail Bars (NDPS 37, UAPA 43D(5), SC/ST 18) & Special Courts',
    relation: 'exception_to',
    toSubjectId: 'crpc-bnss',
    toNodeId: 'proc-h-bail',
    toLabel: 'BNSS Ordinary Bail & Trial Procedure (Secs. 5, 480–483 BNSS)',
    legalExplanation:
      'Sec. 5 BNSS saves special procedural regimes: NDPS 37, UAPA 43D(5) & SC/ST 18 override ordinary BNSS bail, while JJ Act Sec. 12 mandates bail as of right for children.',
    sourceReference: 'Sec. 5 BNSS r/w Sec. 37 NDPS · Sec. 43D(5) UAPA · Sec. 18 SC/ST · Sec. 12 JJ Act'
  },
  {
    id: 'edge-minor-evidence',
    fromSubjectId: 'criminal-minor',
    fromNodeId: 'minor-f-itact',
    fromLabel: 'Reverse Presumptions (POCSO 29, PC 20), NDPS 67 & IT Act Cyber Logs',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-h-electronic',
    toLabel: 'BSA 2023 Electronic Evidence (63), Confessions (23) & Presumptions (118–120)',
    legalExplanation:
      'NDPS Sec. 67 confessions are barred by Sec. 23 BSA (Tofan Singh); IT Act cyber offences require Sec. 63 BSA certification (Arjun Panditrao Khotkar); reverse burdens operate after foundational facts.',
    sourceReference: 'Secs. 23, 63, 118 BSA 2023 · Tofan Singh (2020) · Neeraj Dutta (2022)'
  },
  {
    id: 'edge-minor-const',
    fromSubjectId: 'criminal-minor',
    fromNodeId: 'minor-i-uapa',
    fromLabel: 'IT Act 66A Void, UAPA Prolonged Detention, SC/ST & Child Protection',
    relation: 'constitutional_basis',
    toSubjectId: 'constitution',
    toNodeId: 'const-f-fr',
    toLabel: 'Constitution Arts. 14, 15(3), 19(1)(a), 21 & 39A',
    legalExplanation:
      'Art. 19(1)(a) invalidated Sec. 66A IT Act (Shreya Singhal); Art. 21 empowers Constitutional Courts to grant bail despite UAPA 43D(5) on prolonged incarceration (K.A. Najeeb); Art. 15(3) anchors POCSO, JJ Act & PWDVA.',
    sourceReference: 'Arts. 14, 15(3), 19(1)(a), 21, 39A Constitution'
  },
  {
    id: 'edge-minor-family',
    fromSubjectId: 'criminal-minor',
    fromNodeId: 'minor-c-pwdva',
    fromLabel: 'PWDVA Residence, Maintenance & Custody Orders (Secs. 17–22)',
    relation: 'cross_reference',
    toSubjectId: 'family-law',
    toLabel: 'Family Law Maintenance, Matrimonial Reliefs & Child Custody',
    legalExplanation:
      'PWDVA civil orders operate in addition to (not in derogation of) personal-law maintenance & Sec. 144 BNSS (Sec. 36 PWDVA), subject to adjustment/set-off per Rajnesh v. Neha (2021).',
    sourceReference: 'Secs. 17–22 & 36 PWDVA 2005 · Rajnesh v. Neha (2021)'
  }
];

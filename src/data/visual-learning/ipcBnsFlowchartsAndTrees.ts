import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { BNS_URL } from './ipcBnsMindMaps';

export const IPC_BNS_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'pb-f1-homicide',
    title: '1. Culpable Homicide (100) vs Murder (101) vs Negligent Death (106) Flowchart',
    subtitle: '3-Stage Rayavarapu Punnayya & Virsa Singh Judicial Test + 5 Exceptions to Murder',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf1-1', shape: 'terminator', title: 'START: Accused’s Act/Omission Caused Death of Human Being', statutoryRef: 'Secs. 100, 101 & 106 BNS / 299, 300 & 304A IPC', description: 'Verify causation first. If purely rash/negligent WITHOUT intention or knowledge of likelihood of death → Sec. 106 BNS (304A IPC).', nextStepId: 'pf1-2' },
      { id: 'pf1-2', shape: 'decision', title: 'Stage 1: Does Act Satisfy Sec. 100 (299 IPC) Culpable Homicide Mens Rea?', statutoryRef: 'Sec. 100 BNS / Sec. 299 IPC', description: 'Intention to cause death / intention to cause injury likely to cause death / knowledge likely to cause death.', branches: [{ label: 'NO (Gross Rashness Only) → Sec. 106 Negligent Death / No Offence', targetStepId: 'pf1-neg', tone: 'neutral' }, { label: 'YES → Test Stage 2 (4 Murder Clauses u/s 101)', targetStepId: 'pf1-3', tone: 'positive' }] },
      { id: 'pf1-neg', shape: 'outcome', title: 'Sec. 106 BNS (Negligent Death) OR Accident (Sec. 18)', statutoryRef: 'Sec. 106(1)-(2) & Sec. 18 BNS', description: 'Up to 5 yrs (2 yrs medical practitioner); Hit-and-run u/s 106(2) up to 10 yrs.' },
      { id: 'pf1-3', shape: 'decision', title: 'Stage 2: Covered by Sec. 101(a)–(d) Murder Clauses (Virsa Singh Test)?', statutoryRef: 'Sec. 101 BNS / Sec. 300 IPC', description: '(a) Intent to kill; (b) Injury known likely to kill THAT victim; (c) Injury objectively sufficient in ordinary course of nature; (d) Imminently dangerous act.', branches: [{ label: 'NO → Culpable Homicide Not Amounting to Murder (Sec. 105)', targetStepId: 'pf1-chnm', tone: 'neutral' }, { label: 'YES → Test Stage 3 (5 Exceptions to Sec. 101)', targetStepId: 'pf1-4', tone: 'negative' }] },
      { id: 'pf1-4', shape: 'decision', title: 'Stage 3: Does Any of 5 Exceptions Apply (Provocation, Exceeding RPD, Public Servant, Sudden Fight, Consent)?', statutoryRef: 'Sec. 101 Exceptions 1–5 · K.M. Nanavati (1962)', description: 'Check strict provisos (e.g., no cooling-off period in Exception 1; no undue advantage in Exception 4 sudden fight).', branches: [{ label: 'YES (Exception Proved) → Reduced to CHNM (Sec. 105 BNS / 304 IPC)', targetStepId: 'pf1-chnm', tone: 'positive' }, { label: 'NO EXCEPTION → MURDER (Sec. 103(1) / 103(2) Mob Lynching)', targetStepId: 'pf1-murder', tone: 'negative' }] },
      { id: 'pf1-chnm', shape: 'outcome', title: 'OUTCOME: Culpable Homicide Not Amounting to Murder (Sec. 105 BNS / 304 IPC)', statutoryRef: 'Sec. 105 Part I (Intent) / Part II (Knowledge)', description: 'Part I: Life or 5–10 yrs; Part II: up to 10 yrs.' },
      { id: 'pf1-murder', shape: 'outcome', title: 'OUTCOME: MURDER (Sec. 103 BNS / 302 IPC — Bachan Singh Rarest of Rare)', statutoryRef: 'Sec. 103(1)–(2) BNS', description: 'Death (rarest of rare) or Life + Fine.' }
    ]
  },
  {
    id: 'pb-f2-property',
    title: '2. Theft (303), Snatching (304), Extortion (308), Robbery (309) & Dacoity (310) Flowchart',
    subtitle: 'Movable Check → Consent vs Fear → Immediate Violence → 5+ Persons Conjointly',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf2-1', shape: 'decision', title: 'Taken Without Consent (Movable Only) OR Obtained by Fear of Injury (Movable/Immovable)?', statutoryRef: 'Secs. 303, 304 & 308 BNS / 378 & 383 IPC', description: 'Theft/Snatching = movable out of possession without consent; Extortion = delivery induced by fear of injury.', branches: [{ label: 'NO CONSENT + Sudden Forcible Grab → SNATCHING (Sec. 304 BNS)', targetStepId: 'pf2-3', tone: 'neutral' }, { label: 'NO CONSENT (Dishonest Moving) → THEFT (Sec. 303)', targetStepId: 'pf2-2', tone: 'positive' }, { label: 'FEAR OF INJURY → EXTORTION (Sec. 308)', targetStepId: 'pf2-2', tone: 'neutral' }] },
      { id: 'pf2-2', shape: 'decision', title: 'Instant Death / Hurt / Wrongful Restraint (or Instant Fear Thereof) Present?', statutoryRef: 'Sec. 309 BNS / Sec. 390 IPC', description: 'Aggravated Theft or Extortion with instant threat/violence becomes ROBBERY.', branches: [{ label: 'NO → Remains Theft (303) or Extortion (308)', targetStepId: 'pf2-3', tone: 'neutral' }, { label: 'YES (Robbery) → Check Number of Offenders (5+?)', targetStepId: 'pf2-dacoity', tone: 'negative' }] },
      { id: 'pf2-dacoity', shape: 'decision', title: 'Committed or Attempted by 5 or More Persons Acting Conjointly?', statutoryRef: 'Sec. 310 BNS / Sec. 391 IPC', description: 'Count includes those aiding/present; 4 persons = Robbery, NEVER Dacoity!', branches: [{ label: 'YES (5+ Persons) → DACOITY (Sec. 310; Prep 310(4) & Assembly 310(5) Punishable!)', targetStepId: 'pf2-3', tone: 'negative' }, { label: 'NO (<5 Persons) → ROBBERY (Sec. 309)', targetStepId: 'pf2-3', tone: 'neutral' }] },
      { id: 'pf2-3', shape: 'outcome', title: 'END: Exact Property Offence Classified', statutoryRef: 'Secs. 303–310 BNS', description: 'Charge accurately per proven ingredients.' }
    ]
  },
  {
    id: 'pb-f3-cheat-cbt',
    title: '3. Cheating (318) vs Criminal Breach of Trust (316) vs Civil Breach Flowchart',
    subtitle: 'Testing Dishonest Mens Rea AT Inception vs Subsequent Misappropriation of Entrusted Property',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf3-1', shape: 'decision', title: 'Was Dishonest Deception Present AT THE VERY INCEPTION to Induce Delivery?', statutoryRef: 'Sec. 318 BNS / 415–420 IPC · Hridaya Ranjan (2000)', description: 'Check mental state at the moment victim parted with money/property.', branches: [{ label: 'YES (Deception at Start) → CHEATING (Sec. 318 BNS)', targetStepId: 'pf3-ok', tone: 'negative' }, { label: 'NO → Check Whether Property Was Lawfully ENTRUSTED', targetStepId: 'pf3-2', tone: 'neutral' }] },
      { id: 'pf3-2', shape: 'decision', title: 'Lawful Entrustment/Dominion + Subsequent Dishonest Conversion?', statutoryRef: 'Sec. 316 BNS / 405–406 IPC · S.W. Palanitkar (2002)', description: 'Entrustment creates fiduciary trust; dishonest misappropriation violates Sec. 316.', branches: [{ label: 'YES → CRIMINAL BREACH OF TRUST (Sec. 316 BNS)', targetStepId: 'pf3-ok', tone: 'negative' }, { label: 'NO (Genuine Contract Failure Only) → CIVIL BREACH OF CONTRACT ONLY!', targetStepId: 'pf3-ok', tone: 'positive' }] },
      { id: 'pf3-ok', shape: 'outcome', title: 'END: Mutually Exclusive Classification Complete', statutoryRef: 'Secs. 314, 316 & 318 BNS', description: 'Cannot convict simultaneously for both Cheating & CBT on the exact same entrustment act.' }
    ]
  },
  {
    id: 'pb-f4-exceptions',
    title: '4. General Exceptions Gate Flowchart (Secs. 14–44 BNS / 76–106 IPC)',
    subtitle: 'Excusable vs Justifiable Defences + Accused’s Sec. 108 BSA Burden',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf4-1', shape: 'terminator', title: 'START: Prima Facie Offence Ingredients Proved — Accused Pleads General Exception', statutoryRef: 'Secs. 14–44 BNS · Sec. 108 BSA / 105 IEA', description: 'Accused discharges burden on preponderance of probabilities (Dahyabhai 1964).', nextStepId: 'pf4-2' },
      { id: 'pf4-2', shape: 'decision', title: 'Which Statutory Exception Applies?', statutoryRef: 'Secs. 14–44 BNS', description: 'Verify strict statutory limits of each defence.', branches: [{ label: 'Mistake of FACT (14/17) → Excused (Mistake of LAW ≠ Defence)', targetStepId: 'pf4-ok', tone: 'positive' }, { label: 'Infancy <7 (20) / 7–12 Immature (21) / Legal Insanity (22) → Acquittal', targetStepId: 'pf4-ok', tone: 'positive' }, { label: 'Involuntary Intoxication (23) / Accident (18) / Necessity (19 ≠ Murder)', targetStepId: 'pf4-ok', tone: 'neutral' }, { label: 'Private Defence (34–44) → Apply Proportionality Flowchart', targetStepId: 'pf4-ok', tone: 'positive' }] },
      { id: 'pf4-ok', shape: 'outcome', title: 'END: Complete Acquittal (or Reasonable Doubt Benefit u/s 108 BSA)', statutoryRef: 'Dahyabhai Chhaganbhai Thakkar (1964)', description: 'Even if accused’s plea creates reasonable doubt on mens rea, prosecution fails.' }
    ]
  },
  {
    id: 'pb-f5-rpd',
    title: '5. Right of Private Defence Flowchart (Secs. 34–44 BNS / 96–106 IPC)',
    subtitle: 'Reasonable Apprehension → Sec. 37 Limits → Proportionality → 7 Body / 4 Property Death Cases',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf5-1', shape: 'decision', title: 'Reasonable Apprehension of Imminent Danger + No Time to Seek Public Authorities (Sec. 37)?', statutoryRef: 'Secs. 34, 37 & 40 BNS · Darshan Singh (2010)', description: 'Aggressor has NO RPD; no RPD against lawful public servant act u/s 37(1).', branches: [{ label: 'NO (Aggressor / Danger Over / Time for Police) → NO Private Defence', targetStepId: 'pf5-no', tone: 'negative' }, { label: 'YES → Check Proportionality & Causing Death Limits', targetStepId: 'pf5-2', tone: 'positive' }] },
      { id: 'pf5-no', shape: 'exception', title: 'Right of Private Defence Unavailable (Retaliation ≠ Defence)', statutoryRef: 'Sec. 37 BNS / Sec. 99 IPC', description: 'Chasing a retreating attacker after danger ended is retaliation, not self-defence.' },
      { id: 'pf5-2', shape: 'decision', title: 'Did Accused Cause Death — Covered by Sec. 38 (7 Body Cases) or Sec. 41 (4 Property Cases)?', statutoryRef: 'Sec. 38 & Sec. 41 BNS / Sec. 100 & 103 IPC', description: 'Body (38): Death, GH, Rape, Unnatural lust, Kidnapping, Wrongful confinement, Acid attack. Property (41): Robbery, Night house-breaking, Arson, Mischief/trespass fearing death/GH.', branches: [{ label: 'YES & Proportional → COMPLETE ACQUITTAL (Sec. 34)', targetStepId: 'pf5-ok', tone: 'positive' }, { label: 'EXCEEDED IN GOOD FAITH (Without Premeditation) → Murder Reduced to CHNM (Sec. 101 Exc. 2)', targetStepId: 'pf5-ok', tone: 'neutral' }] },
      { id: 'pf5-ok', shape: 'outcome', title: 'END: RPD Adjudicated (Preventive, Never Punitive)', statutoryRef: 'Secs. 34–44 BNS', description: 'Apply Darshan Singh 10 golden principles.' }
    ]
  },
  {
    id: 'pb-f6-multi',
    title: '6. Multi-Accused Liability Flowchart (3(5) vs 190 vs 45 vs 61 BNS)',
    subtitle: 'Distinguishing Common Intention, Common Object, Abetment & Criminal Conspiracy',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf6-1', shape: 'decision', title: 'How Did Multiple Persons Participate?', statutoryRef: 'Secs. 3(5), 45, 61 & 190 BNS', description: 'Select exact joint-liability doctrine matching proven facts.', branches: [{ label: '2+ Persons + Prior Plan + Participation → Common Intention (Sec. 3(5))', targetStepId: 'pf6-ok', tone: 'positive' }, { label: '5+ Persons + Unlawful Assembly Object → Common Object (Sec. 190)', targetStepId: 'pf6-ok', tone: 'negative' }, { label: 'Instigation / Intentional Aid / Conspiracy Aid → Abetment (Sec. 45)', targetStepId: 'pf6-ok', tone: 'neutral' }, { label: '2+ Persons Secret Agreement (Even Before Crime) → Conspiracy (Sec. 61)', targetStepId: 'pf6-ok', tone: 'neutral' }] },
      { id: 'pf6-ok', shape: 'outcome', title: 'END: Distinct Evidentiary & Framing-of-Charge Rules Applied', statutoryRef: 'Barendra Kumar Ghosh · Mahbub Shah · Kehar Singh', description: 'Sec. 3(5) is a rule of evidence (read with substantive section); Sec. 61 & Sec. 190 are distinct substantive offences.' }
    ]
  },
  {
    id: 'pb-f7-attempt',
    title: '7. Preparation vs Attempt Flowchart (Sec. 62 BNS / Sec. 511 IPC)',
    subtitle: 'Intention → Preparation (3 Punishable Exceptions) → Proximate Overt Act (Attempt) → Commission',
    verificationStatus: 'Verified',
    sourceUrl: BNS_URL,
    steps: [
      { id: 'pf7-1', shape: 'decision', title: 'Did Conduct Move Beyond Mere Preparation to a Direct Proximate Overt Act?', statutoryRef: 'Sec. 62 BNS / 511 IPC · Mohd. Yakub (1980) · Abhayanand Mishra (1961)', description: 'Check Proximity, Equivocality & Locus Poenitentiae (no single mechanical test — evaluate offence context!).', branches: [{ label: 'STILL PREPARATION → Not Punishable EXCEPT Waging War (149), Dacoity (310(4)), Counterfeiting (181)', targetStepId: 'pf7-ok', tone: 'neutral' }, { label: 'PROXIMATE OVERT ACT → ATTEMPT Punishable u/s 62 (or Specific Attempt: 109 Murder / 110 CH)', targetStepId: 'pf7-ok', tone: 'positive' }] },
      { id: 'pf7-ok', shape: 'outcome', title: 'END: Stage of Crime Fixed', statutoryRef: 'Secs. 62, 109, 110, 149, 181 & 310(4) BNS', description: 'Impossible attempt (empty pocket pickpocketing) is STILL punishable u/s 62!' }
    ]
  }
];

export const IPC_BNS_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'pb-j1-suddenfight',
    title: '1. Death in Sudden Fight vs Intentional Fatal Blow (Secs. 100–105 BNS)',
    materialFacts: 'Hypothetical: Two neighbours quarrel spontaneously over parking without premeditation; accused picks up a nearby wooden plank and strikes one blow on victim’s head causing death.',
    legalIssue: 'Whether offence is Murder (Sec. 103) or reduced to CHNM (Sec. 105) under Exception 4 (Sudden Fight).',
    applicableProvision: 'Section 101 Exception 4 & Section 105 BNS (Old Sec. 300 Exc. 4 & 304 IPC)',
    statutorySourceUrl: BNS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['No premeditation', 'Sudden fight in heat of passion', 'Without taking undue advantage or acting cruelly/unusually'],
    burdenOfProof: 'Prosecution proves fatal blow; defence shows Exception 4 conditions from prosecution record or evidence.',
    evidenceRequired: ['Eyewitnesses to sudden quarrel, post-mortem single-injury report'],
    availableDefences: ['Exception 4 Sudden Fight reducing Murder to Sec. 105 CHNM'],
    exceptions: ['Repeated brutal blows on fallen unarmed victim = "undue advantage/cruelty" → Exception 4 FAILS!'],
    judicialInterpretation: 'Virsa Singh (1958) & Rayavarapu Punnayya (1976): Single spontaneous blow without undue advantage brings case under Exception 4.',
    possibleFindings: [
      { condition: 'Sudden unpremeditated single blow, no cruelty', finding: 'Convict u/s 105 Part I/II BNS (CHNM).', consequenceAndRemedy: 'Sentence up to 10 yrs / Life.' },
      { condition: 'Premeditated weapon or repeated cruel blows', finding: 'Exception 4 fails — Convict for Murder u/s 103 BNS.', consequenceAndRemedy: 'Life / Death (rarest of rare).' }
    ]
  },
  {
    id: 'pb-j2-temporal',
    title: '2. Temporal Transition: Offence Committed Before 1 July 2024 (Sec. 358 BNS + Art. 20(1))',
    materialFacts: 'Hypothetical: An incident of cheating and rash driving causing death occurred on 15 June 2024, but FIR was registered on 10 July 2024 after BNS 2023 commenced.',
    legalIssue: 'Should the Magistrate frame charges under IPC 1860 (Sec. 304A — max 2 yrs) or BNS 2023 (Sec. 106 — max 5 yrs)?',
    applicableProvision: 'Section 358(2) BNS 2023 r/w Article 20(1) Constitution of India & Sec. 531 BNSS',
    statutorySourceUrl: BNS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Substantive offence & punishment governed by law in force on DATE OF OFFENCE (15 June 2024 → IPC 1860)', 'Art. 20(1) prohibits retroactive enhanced penalty (5 yrs u/s 106 BNS cannot apply to June 2024 act!)', 'Fresh FIR on 10 July 2024 follows BNSS 2023 investigation/trial procedure'],
    burdenOfProof: 'Court must verify exact date of offence before framing charge.',
    evidenceRequired: ['FIR date vs incident date, medical/scene records'],
    availableDefences: ['Constitutional bar u/A 20(1) against retroactive BNS punishment'],
    exceptions: ['Distinguish substantive law (IPC) from procedural law (BNSS for post-1 July 2024 FIRs)'],
    judicialInterpretation: 'Art. 20(1) & Sec. 358(2) BNS: Frame substantive charges under IPC 1860 (Secs. 304A & 420) while conducting post-July 2024 investigation/trial under BNSS 2023. Common judicial error: Charging pre-July 2024 acts under BNS!',
    possibleFindings: [{ condition: 'Incident occurred before 01.07.2024', finding: 'Charge under IPC 1860 (substantive) + BNSS 2023 (procedural for post-July FIR).', consequenceAndRemedy: 'Avoids unconstitutional retrospective penalty.' }]
  },
  {
    id: 'pb-j3-insanity-rpd',
    title: '3. Insanity Plea (Sec. 22) & Private Defence Claim (Secs. 34–44 BNS)',
    materialFacts: 'Hypothetical: Accused with prior psychiatric history attacks neighbour claiming unsoundness of mind (Case A); separately, shopkeeper hits armed robber with iron rod causing fatal injury (Case B).',
    legalIssue: 'Evaluate legal insanity vs medical insanity (Case A) and proportional private defence (Case B).',
    applicableProvision: 'Sec. 22 & Secs. 34–41 BNS (Old Secs. 84 & 96–103 IPC) · Sec. 108 BSA',
    statutorySourceUrl: BNS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Case A: Incapacity to know nature/wrongfulness AT EXACT TIME of crime (not mere medical diagnosis)', 'Case B: Robbery falls u/s 41(a) BNS permitting even causing death'],
    burdenOfProof: 'Accused discharges Sec. 108 BSA / 105 IEA burden on preponderance of probabilities (Dahyabhai 1964).',
    evidenceRequired: ['Pre/post-crime conduct, medical records; weapon/scene reconstruction for RPD'],
    availableDefences: ['Sec. 22 legal insanity; Sec. 38/41 RPD'],
    exceptions: ['Motive, concealment or fleeing after crime negates legal insanity'],
    judicialInterpretation: 'Dahyabhai (1964) & Darshan Singh (2010): Test exact mental state at commission; never weigh shopkeeper’s defensive blow in golden scales.',
    possibleFindings: [
      { condition: 'Case A proves legal insanity at crime time', finding: 'Acquit u/s 22 BNS + order safe psychiatric custody u/s 374 BNSS.', consequenceAndRemedy: 'Follow BNSS Ch. XXVII.' },
      { condition: 'Case B shopkeeper acted proportionally against armed robber', finding: 'Acquit u/s 34 r/w 41(a) BNS.', consequenceAndRemedy: 'Full exoneration.' }
    ]
  },
  {
    id: 'pb-j4-cyber-forgery',
    title: '4. Cyber Cheating & Forged Electronic Records (Secs. 318, 335–336 BNS + IT Act)',
    materialFacts: 'Hypothetical: Accused creates a spoofed email impersonating a company CEO and sends a forged digital invoice inducing finance staff to wire ₹8 Lakh.',
    legalIssue: 'Classify offences across BNS (Cheating 318, Forged Electronic Record 335–336), IT Act (Sec. 66C/66D) & BSA (Sec. 63).',
    applicableProvision: 'Secs. 2(8), 318, 335, 336 & 340 BNS · Sec. 66D IT Act · Sec. 63 BSA',
    statutorySourceUrl: BNS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Deception at inception (318)', 'Making false electronic record impersonating CEO (335–336)', 'Cheating by personation using computer resource (66D IT Act)', 'Mandatory Sec. 63 BSA Schedule Certificate for server/email logs'],
    burdenOfProof: 'Prosecution proves IP logs, spoofed headers, bank trail & Sec. 63 BSA certificate.',
    evidenceRequired: ['Email headers, ISP logs, bank trail, Sec. 63(4) BSA Schedule certificate'],
    availableDefences: ['Missing Sec. 63(4) BSA certificate renders secondary electronic logs inadmissible (Arjun Panditrao)'],
    exceptions: ['Sharat Babu Digumarti (2017): Special IT Act offence overrides general penal section where identical ingredients overlap'],
    judicialInterpretation: 'Evaluate BNS Secs. 318/336 alongside IT Act Sec. 66D and strict BSA Sec. 63 electronic proof.',
    possibleFindings: [{ condition: 'All electronic logs proved u/s 63 BSA + deception established', finding: 'Convict under BNS 318/336 & IT Act 66D (subject to special-law rule).', consequenceAndRemedy: 'Order restitution/fine.' }]
  }
];

export const IPC_BNS_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-bns-bnss-1',
    fromSubjectId: 'ipc-bns',
    fromNodeId: 'penal-f-body',
    fromLabel: 'BNS Substantive Offences (Murder 103, Rape 64, Theft 303)',
    relation: 'procedure_under',
    toSubjectId: 'crpc-bnss',
    toLabel: 'BNSS 2023 FIR (173), Arrest (35), Forensics ≥7 Yrs (176(3)), Bail (480–482) & Trial',
    legalExplanation: 'Every BNS offence is classified as cognizable/bailable/triable via First Schedule BNSS; offences punishable ≥7 years mandate forensic expert crime-scene visit u/s 176(3) BNSS.',
    sourceReference: 'BNS 2023 r/w BNSS 2023 First Schedule & Sec. 176(3)'
  },
  {
    id: 'edge-bns-bsa-1',
    fromSubjectId: 'ipc-bns',
    fromNodeId: 'penal-c-exceptions',
    fromLabel: 'BNS General Exceptions (14–44), Dowry Death (80) & Rape (64)',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-burden',
    toLabel: 'BSA Sec. 108 (Exceptions Burden), Sec. 118 (Dowry Presumption) & Sec. 120 (Rape Consent)',
    legalExplanation: 'Accused bears Sec. 108 BSA burden for BNS General Exceptions; BSA Sec. 118 & 120 create mandatory statutory presumptions aiding prosecution in BNS Sec. 80 & 64 trials.',
    sourceReference: 'Secs. 14–44, 64 & 80 BNS r/w Secs. 108, 118 & 120 BSA 2023'
  },
  {
    id: 'edge-bns-const-1',
    fromSubjectId: 'ipc-bns',
    fromNodeId: 'penal-a-principles',
    fromLabel: 'BNS Transition (Sec. 358) & Punishment Limits',
    relation: 'limited_by',
    toSubjectId: 'constitution',
    toNodeId: 'const-fr',
    toLabel: 'Constitution Arts. 14, 20(1)-(3), 21, 22 & 39A Fair Trial Safeguards',
    legalExplanation: 'Art. 20(1) bars retroactive BNS penalties for pre-July 2024 offences; Art. 20(2) bars double jeopardy; Art. 21 mandates Bachan Singh rarest-of-rare standard & speedy trial.',
    sourceReference: 'Sec. 358 BNS r/w Arts. 14, 20, 21, 22 & 39A Constitution'
  },
  {
    id: 'edge-bns-minor-1',
    fromSubjectId: 'ipc-bns',
    fromNodeId: 'penal-g-women',
    fromLabel: 'BNS Ch. V Women/Children & Sec. 113 Terrorist Act',
    relation: 'governed_also_by',
    toSubjectId: 'criminal-minor',
    toLabel: 'Special Criminal Acts: POCSO (Sec. 42), JJ Act, DV Act, Dowry Act, SC/ST Act, UAPA, IT Act',
    legalExplanation: 'Where an act constitutes an offence under BOTH BNS and a special Act (e.g., POCSO Sec. 42 for child <18), the special Act’s procedure & higher punishment prevail.',
    sourceReference: 'Sec. 42 POCSO Act · Sec. 113 BNS / UAPA · Sec. 5 BNSS Savings'
  }
];

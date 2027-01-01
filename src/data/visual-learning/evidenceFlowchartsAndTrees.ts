import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { BSA_URL } from './evidenceMindMaps';

export const EVIDENCE_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'ev-doc-flow',
    title: '1. Documentary Evidence Admission & Proof Flowchart (Sec. 56–98 BSA / 61–100 IEA)',
    subtitle: 'Distinguishing Relevancy → Primary vs Secondary → Public vs Private → Authentication → Admissibility vs Weight',
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL,
    steps: [
      { id: 'ed-1', shape: 'terminator', title: 'START: Document Produced Before Court', statutoryRef: 'Sec. 3 & 56 BSA / Sec. 5 & 61 IEA', description: 'Check threshold relevancy to fact in issue (Sec. 3 BSA) and stamp/registration admissibility bars (Stamp Act / Registration Act Sec. 49).', nextStepId: 'ed-2' },
      { id: 'ed-2', shape: 'decision', title: 'Is Document Primary Evidence (Original) or Secondary Evidence (Copy)?', statutoryRef: 'Sec. 57–60 BSA / Sec. 62–65 IEA', description: 'Primary = original document itself (incl. BSA Sec. 57 Expl. 4–7 electronic primaries).', branches: [{ label: 'PRIMARY (Original) → Proceed to Authentication', targetStepId: 'ed-3', tone: 'positive' }, { label: 'SECONDARY (Copy) → Must Satisfy Sec. 60 BSA / 65 IEA Ground', targetStepId: 'ed-2b', tone: 'neutral' }] },
      { id: 'ed-2b', shape: 'exception', title: 'Secondary Evidence Gate (Sec. 60 BSA / Sec. 65 IEA)', statutoryRef: '7 Statutory Grounds (Lost, Destroyed, Adversary Possession, Public Doc)', description: 'Secondary evidence is INADMISSIBLE unless foundational ground u/s 60 BSA / 65 IEA (e.g., loss/destruction or Sec. 64 notice to produce) is proved.', nextStepId: 'ed-3' },
      { id: 'ed-3', shape: 'decision', title: 'Public Document (Sec. 74 BSA) vs Private Document?', statutoryRef: 'Sec. 65–77 BSA / Sec. 67–78 IEA', description: 'Public docs (judicial/legislative/official records) proved by Certified Copy (Sec. 75–76) with Sec. 78 presumption; Private docs require proof of execution/signature (Sec. 65 BSA / 67 IEA) + attesting witness if compulsory (Sec. 67 BSA / 68 IEA for Will/Gift/Mortgage).', branches: [{ label: 'PUBLIC → Certified Copy + Genuineness Presumption (Sec. 78)', targetStepId: 'ed-4', tone: 'positive' }, { label: 'PRIVATE → Prove Signature / Attesting Witness / Expert (Sec. 39/65/67)', targetStepId: 'ed-4', tone: 'neutral' }] },
      { id: 'ed-4', shape: 'outcome', title: 'END: Admissibility ≠ Proof ≠ Evidentiary Weight', statutoryRef: 'R.V.E. Venkatachala Gounder (2003) · Sec. 169 BSA', description: 'Objection to mode of proof must be raised BEFORE marking exhibit; objection to inherent inadmissibility can be raised anytime. Even admitted documents are weighed for truthfulness & reliability.' }
    ]
  },
  {
    id: 'ev-electronic-flow',
    title: '2. Electronic Evidence & Digital Forensics Flowchart (Sec. 57, 61, 63 BSA / 65B IEA)',
    subtitle: 'Source → Preservation → Hash & Chain of Custody → Primary vs Secondary Route → Certification → Judicial Weight',
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL,
    steps: [
      { id: 'ef-1', shape: 'terminator', title: 'START: Identify Digital Source & Preserve Original Data', statutoryRef: 'Sec. 2(1)(d)-(e) & 61 BSA', description: 'Identify source (WhatsApp, CCTV, server log, cloud, GPS, metadata); seize/image original device preserving write-protection.', nextStepId: 'ef-2' },
      { id: 'ef-2', shape: 'process', title: 'Establish Integrity: Hash Value, Metadata & Chain of Custody', statutoryRef: 'BSA Schedule Part B · Sec. 39(2) BSA (79A IT Act)', description: 'Compute SHA-256/MD5 hash & log custody trail. NOTE: Hash value & forensic report prove INTEGRITY/AUTHENTICITY — they do NOT automatically bypass statutory admissibility!', nextStepId: 'ef-3' },
      { id: 'ef-3', shape: 'decision', title: 'Primary Electronic Record (Sec. 57 Expl. 4–7) or Secondary Copy (Sec. 63)?', statutoryRef: 'Sec. 57 vs Sec. 63 BSA / Sec. 65B IEA', description: 'Check whether original device/proper-custody primary file is produced or a printout/CD/pendrive copy.', branches: [{ label: 'PRIMARY (Original Device / Automated Proper Custody) → No Certificate Needed', targetStepId: 'ef-5', tone: 'positive' }, { label: 'SECONDARY COPY → Check Mandatory Certificate (Sec. 63(4) BSA / 65B(4) IEA)', targetStepId: 'ef-4', tone: 'neutral' }] },
      { id: 'ef-4', shape: 'decision', title: 'Is Valid Certificate Attached (or Summoned via Court)?', statutoryRef: 'Arjun Panditrao Khotkar (2020) · BSA Schedule Part A + B', description: 'BSA mandates Part A (person in control) + Part B (expert + hash). If custodian refuses despite efforts, court may summon certificate.', branches: [{ label: 'YES → Admissible (Evaluate Weight & Tampering)', targetStepId: 'ef-5', tone: 'positive' }, { label: 'NO (Unexplained Omission) → INADMISSIBLE (Anvar P.V.)', targetStepId: 'ef-bar', tone: 'negative' }] },
      { id: 'ef-bar', shape: 'exception', title: 'INADMISSIBLE: Excluded from Consideration', statutoryRef: 'Anvar P.V. (2014) & Arjun Panditrao (2020)', description: 'Oral evidence cannot cure missing statutory certificate for secondary electronic copies.' },
      { id: 'ef-5', shape: 'outcome', title: 'END: Judicial Evaluation of Authenticity, Context & Weight', statutoryRef: 'Tomaso Bruno (2015) · Sec. 63 BSA', description: 'Court evaluates completeness, absence of deepfake/tampering, metadata consistency, and corroboration.' }
    ]
  },
  {
    id: 'ev-witness-flow',
    title: '3. Witness Presentation & Trial Examination Flowchart (Sec. 124–168 BSA / 118–166 IEA)',
    subtitle: 'Competency → Oath → Chief → Cross → Re-Examination → Hostile/Contradiction → Court Clarification',
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL,
    steps: [
      { id: 'ew-1', shape: 'terminator', title: 'START: Witness Presented — Competency & Oath Check', statutoryRef: 'Sec. 124–125 BSA / Sec. 118–119 IEA', description: 'All persons competent unless unable to understand questions/give rational answers (voir dire for child witness). Check Privileges (Sec. 128–134 BSA).', nextStepId: 'ew-2' },
      { id: 'ew-2', shape: 'process', title: 'Examination-in-Chief (Calling Party)', statutoryRef: 'Sec. 142–143, 146 BSA / Sec. 137–138, 141–142 IEA', description: 'Bring out relevant facts; NO leading questions except introductory/undisputed facts (unless court permits). Witness may refresh memory u/s 162 BSA / 159 IEA.', nextStepId: 'ew-3' },
      { id: 'ew-3', shape: 'decision', title: 'Does Witness Turn Hostile? / Cross-Examination by Adverse Party', statutoryRef: 'Sec. 146, 148, 157 BSA / Sec. 143, 145, 154 IEA', description: 'Leading questions freely allowed in Cross. Contradict with prior written statement u/s 148 BSA / 145 IEA (draw attention to exact passage!).', branches: [{ label: 'HOSTILE (Sec. 157/154) → Calling party cross-examines; reliable part still usable!', targetStepId: 'ew-4', tone: 'neutral' }, { label: 'STANDARD CROSS → Test veracity, bias & credit (Sec. 149/158)', targetStepId: 'ew-4', tone: 'positive' }] },
      { id: 'ew-4', shape: 'process', title: 'Re-Examination (Explain Ambiguities Only) & Court Questions', statutoryRef: 'Sec. 143 & 168 BSA / Sec. 138 & 165 IEA', description: 'Re-exam confined to explaining matters raised in Cross (if new matter allowed, adverse party gets further cross). Judge may ask any question u/s 168 BSA / 165 IEA.', nextStepId: 'ew-5' },
      { id: 'ew-5', shape: 'outcome', title: 'END: Evidentiary Assessment (Quality Over Quantity)', statutoryRef: 'Sec. 139 BSA / Sec. 134 IEA · Gurmit Singh (1996)', description: 'No particular number of witnesses required (Sec. 139/134). Accomplice needs material corroboration (138 r/w 119 Ill. b); truthful sole eyewitness suffices.' }
    ]
  },
  {
    id: 'ev-dd-flow',
    title: '4. Dying Declaration Evaluation Flowchart (Sec. 26(a) BSA / Sec. 32(1) IEA)',
    subtitle: 'Threshold Conditions → Mental Fitness → Voluntariness → Multiple/Contradictory Declarations → Weight',
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL,
    steps: [
      { id: 'edd-1', shape: 'decision', title: 'Is Maker Dead & Statement Relates to Cause/Circumstances of Death?', statutoryRef: 'Sec. 26(a) BSA / Sec. 32(1) IEA · Pakala Narayana Swami', description: 'Note: Expectation of imminent death is NOT required in India; if maker survives, statement is NOT dying declaration (usable only for corroboration u/s 160 BSA / 157 IEA).', branches: [{ label: 'NO (Maker Alive / Unrelated) → Not Sec. 26(a) Dying Decl.', targetStepId: 'edd-no', tone: 'negative' }, { label: 'YES → Evaluate Fitness & Voluntariness', targetStepId: 'edd-2', tone: 'positive' }] },
      { id: 'edd-no', shape: 'exception', title: 'Outside Sec. 26(a) BSA / 32(1) IEA', statutoryRef: 'Sec. 160 BSA / Sec. 157 IEA', description: 'If declarant survives, statement may corroborate testimony u/s 160 BSA or contradict u/s 148 BSA.' },
      { id: 'edd-2', shape: 'decision', title: 'Was Declarant Mentally Fit, Voluntary & Free from Tutoring?', statutoryRef: 'Laxman (2002, 5-Judge CB)', description: 'Magistrate or Doctor’s fitness certificate is a rule of caution, NOT invariably mandatory if recorder proves conscious fit state (oral/written/gestures all valid).', branches: [{ label: 'SUSPICIOUS / CONTRADICTORY MULTIPLE DDs → Require Independent Corroboration', targetStepId: 'edd-corr', tone: 'neutral' }, { label: 'TRUTHFUL, CONSISTENT & VOLUNTARY → Sole Basis of Conviction', targetStepId: 'edd-ok', tone: 'positive' }] },
      { id: 'edd-corr', shape: 'process', title: 'Scrutinize Multiple / Contradictory Declarations Carefully', statutoryRef: 'Khushal Rao (1958)', description: 'Where multiple dying declarations materially contradict each other, court seeks independent corroboration or rejects unreliable version.' },
      { id: 'edd-ok', shape: 'outcome', title: 'END: Admissible & Sufficient for Conviction (Khushal Rao 1958)', statutoryRef: 'Sec. 26(a) BSA / Sec. 32(1) IEA', description: 'A truthful, voluntary dying declaration can form the SOLE basis of conviction without corroboration.' }
    ]
  }
];

export const EVIDENCE_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'ev-dt-dying-decl',
    title: '1. Dying Declaration Judicial Decision Tree (Sec. 26(a) BSA / 32(1) IEA)',
    materialFacts: 'Burn victim gives an oral statement to a Judicial Magistrate naming her husband, without a formal doctor’s fitness endorsement because the doctor was attending another emergency; victim dies 4 hours later.',
    legalIssue: 'Whether absence of a doctor’s fitness certificate renders the Magistrate-recorded dying declaration inadmissible.',
    applicableProvision: 'Section 26(a) BSA 2023 (Historical: Section 32(1) IEA 1872)',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Declarant is dead', '2. Statement concerns cause of death or circumstances of transaction resulting in death', '3. Declarant was in fit state of mind & spoke voluntarily without tutoring'],
    burdenOfProof: 'Prosecution must prove exact words/substance recorded, conscious mental state, and voluntariness.',
    evidenceRequired: ['Magistrate’s testimony & recorded Q&A', 'Medical bed-head ticket / nurse testimony showing consciousness'],
    availableDefences: ['100% burns / sedatives rendered victim incapable of speaking', 'Tutored by relatives prior to recording'],
    exceptions: ['If victim survives, Sec. 26(a) does NOT apply'],
    judicialInterpretation: 'Laxman v. State of Maharashtra (2002, 5-Judge CB) & Khushal Rao (1958): Doctor’s certification is a rule of caution, NOT mandatory; Magistrate’s satisfaction of fitness suffices.',
    possibleFindings: [
      { condition: 'Magistrate proves victim was conscious, coherent & untutored', finding: 'Dying declaration admissible & reliable.', consequenceAndRemedy: 'Can form sole basis of conviction without corroboration.' },
      { condition: 'Medical record shows unconsciousness or material contradictions', finding: 'Unsafe to rely upon solely.', consequenceAndRemedy: 'Acquit unless independent corroborative evidence proves guilt.' }
    ]
  },
  {
    id: 'ev-dt-admissibility',
    title: '2. Admissibility vs Mode of Proof vs Weight Decision Tree',
    materialFacts: 'Plaintiff tenders an unregistered photocopy of an agreement to sell immovable property without explaining loss of original; defendant does not object when exhibit is marked.',
    legalIssue: 'Whether failure to object cures (a) secondary-evidence mode defect vs (b) statutory inadmissibility.',
    applicableProvision: 'Sections 57, 60, 169 BSA 2023 (Historical: Sec. 62, 65, 167 IEA) r/w Sec. 49 Registration Act',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Relevancy (Sec. 3)', '2. Statutory Admissibility (no absolute bar)', '3. Mode of Proof (Primary/Secondary foundation)', '4. Evidentiary Weight'],
    burdenOfProof: 'Party tendering secondary evidence must lay Sec. 60 BSA / 65 IEA foundation.',
    evidenceRequired: ['Original document OR proof of loss/destruction + comparison copy'],
    availableDefences: ['Waiver of mode-of-proof objection if not raised at marking stage (R.V.E. Venkatachala Gounder 2003)'],
    exceptions: ['Inherent statutory inadmissibility (e.g., unstamped instrument u/s 35 Stamp Act) is NEVER waived by silence'],
    judicialInterpretation: 'R.V.E. Venkatachala Gounder v. Arulmigu Viswesaraswami (2003): Distinguish "inherently inadmissible" (objectable anytime) from "irregular mode of proof" (must object before marking).',
    possibleFindings: [
      { condition: 'Objection is only to mode of proof & raised first time in appeal', finding: 'Objection deemed waived.', consequenceAndRemedy: 'Document stays on record; court still evaluates probative weight.' },
      { condition: 'Document is inherently inadmissible by statute', finding: 'Cannot be relied upon even if marked.', consequenceAndRemedy: 'Exclude document from consideration.' }
    ]
  },
  {
    id: 'ev-dt-circumstantial',
    title: '3. Circumstantial Evidence Decision Tree (5 Panchsheel Principles)',
    materialFacts: 'Deceased was last seen entering accused’s room at 9 PM; body found next morning; accused absconded and gave no explanation, and weapon recovered at his instance.',
    legalIssue: 'Whether the circumstantial links establish guilt beyond reasonable doubt.',
    applicableProvision: 'Sec. 6, 23 Proviso, 104, 109 BSA 2023 (Historical: Sec. 8, 27, 101, 106 IEA)',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Circumstances fully established', '2. Consistent ONLY with guilt', '3. Conclusive nature & tendency', '4. Exclude every other hypothesis', '5. Complete unbroken chain'],
    burdenOfProof: 'Prosecution proves prima facie chain; Sec. 109 BSA / 106 IEA then expects accused’s explanation for special-knowledge facts (Kashi Ram 2006).',
    evidenceRequired: ['Last-seen witness with narrow time gap', 'Recovery panchnama + FSL', 'Post-mortem time of death'],
    availableDefences: ['Long time gap between last-seen & death permitting third-party intervention'],
    exceptions: ['Suspicion, however strong, cannot take the place of proof'],
    judicialInterpretation: 'Sharad Birdhichand Sarda (1984) & State of Rajasthan v. Kashi Ram (2006): Every link must be proved independently and form a complete chain.',
    possibleFindings: [
      { condition: 'All 5 Panchsheel tests satisfied + false/no Sec. 109 explanation', finding: 'Chain complete — guilt proved beyond reasonable doubt.', consequenceAndRemedy: 'Convict under applicable BNS offence.' },
      { condition: 'Missing link or plausible alternative hypothesis exists', finding: 'Chain incomplete.', consequenceAndRemedy: 'Acquit giving benefit of doubt.' }
    ]
  },
  {
    id: 'ev-dt-sec27',
    title: '4. Confession & Discovery Decision Tree (Sec. 23 Proviso BSA / Sec. 27 IEA)',
    materialFacts: 'Accused in police custody states: "I murdered X with a knife and hid the knife under the banyan tree behind my house." Police recover blood-stained knife from that spot.',
    legalIssue: 'Which portion of the custodial statement is admissible and which portion must be excised?',
    applicableProvision: 'Section 23 Proviso BSA 2023 (Historical: Section 27 IEA 1872)',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Maker is accused of an offence', '2. In police custody', '3. Fact discovered in consequence of information', '4. Only portion DISTINCTLY relating to discovered fact admitted'],
    burdenOfProof: 'Prosecution proves disclosure memo, concealed recovery spot, and crime nexus.',
    evidenceRequired: ['Independent panch-attested disclosure & recovery mahazar', 'FSL blood-group link'],
    availableDefences: ['Open public place accessible to all', 'Police already knew location'],
    exceptions: ['Incriminating confession of past user ("I murdered X with it") is STRICTLY INADMISSIBLE'],
    judicialInterpretation: 'Pulukuri Kottaya v. King Emperor (1947 PC): "Fact discovered" includes place of concealment and accused’s knowledge; excise past crime narrative.',
    possibleFindings: [
      { condition: 'Knife recovered from concealed spot known only to accused', finding: 'Admit ONLY "I hid the knife under the banyan tree".', consequenceAndRemedy: 'Forms one link in circumstantial chain.' },
      { condition: 'Open place or prior police knowledge', finding: 'Discovery inadmissible.', consequenceAndRemedy: 'Exclude recovery statement.' }
    ]
  },
  {
    id: 'ev-dt-electronic',
    title: '5. Electronic Evidence Admissibility Decision Tree (Sec. 57 & 63 BSA / 65B IEA)',
    materialFacts: 'Complainant produces a printed screenshot of threatening WhatsApp chats without producing the original phone or a Sec. 63(4) BSA / 65B(4) IEA certificate.',
    legalIssue: 'Whether printed WhatsApp screenshots are admissible without the original device or statutory certificate.',
    applicableProvision: 'Sections 57 Expl. 4–7 & 63(4) + Schedule BSA 2023 (Historical: Sec. 65B IEA)',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Identify Primary vs Secondary electronic route', '2. Secondary copy strictly requires Sec. 63(4) BSA / 65B(4) certificate', '3. Verify hash/integrity & absence of tampering'],
    burdenOfProof: 'Producing party must establish statutory route & authenticity.',
    evidenceRequired: ['Original phone (Primary) OR Printout + Sec. 63(4) Schedule Certificate (Part A + Part B with Hash)'],
    availableDefences: ['Lack of mandatory certificate renders secondary copy inadmissible (Anvar P.V.; Arjun Panditrao)'],
    exceptions: ['If custodian refuses certificate despite party’s efforts, court may summon it'],
    judicialInterpretation: 'Arjun Panditrao Khotkar (2020): Sec. 65B(4) / Sec. 63(4) certificate is condition precedent for secondary electronic evidence.',
    possibleFindings: [
      { condition: 'Neither original phone nor Sec. 63(4) certificate produced', finding: 'Printout is INADMISSIBLE.', consequenceAndRemedy: 'Exclude screenshot unless court permits curing before trial ends.' },
      { condition: 'Original phone OR valid Schedule certificate produced', finding: 'Admissible in evidence.', consequenceAndRemedy: 'Evaluate authenticity, sender ID & probative weight.' }
    ]
  },
  {
    id: 'ev-dt-burden',
    title: '6. Burden of Proof & Presumption Shifting Decision Tree (Sec. 104–120 BSA)',
    materialFacts: 'In a cheque dishonour trial u/s 138 NI Act, accused admits his signature on the cheque but claims it was handed over as blank security without any existing debt.',
    legalIssue: 'How do statutory presumptions shift the evidential burden and what standard is required to rebut them?',
    applicableProvision: 'Sec. 104–105, 2(1)(l) BSA r/w Sec. 118(a) & 139 NI Act',
    statutorySourceUrl: BSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Legal burden on complainant to prove execution & dishonour', '2. Admitted signature triggers "Shall Presume" u/s 139 NI Act', '3. Evidential burden shifts to accused to raise probable defence'],
    burdenOfProof: 'Accused does NOT need proof beyond reasonable doubt — preponderance of probabilities (even via cross-examining complainant) suffices to rebut Sec. 139.',
    evidenceRequired: ['Dishonoured cheque, bank memo, statutory notice', 'Accused’s probable rebuttal showing lack of financial capacity/debt'],
    availableDefences: ['Probable defence demolishing legally enforceable debt without even stepping into witness box (Rangappa; Basalingappa)'],
    exceptions: ['Once rebutted on probabilities, evidential burden shifts BACK to complainant'],
    judicialInterpretation: 'Rangappa v. Sri Mohan (2010) & Basalingappa v. Mudibasappa (2019): Sec. 139 is a reverse-onus clause rebuttable on preponderance of probabilities.',
    possibleFindings: [
      { condition: 'Accused fails to raise any probable defence', finding: 'Sec. 139 presumption stands unrebutted.', consequenceAndRemedy: 'Convict u/s 138 NI Act.' },
      { condition: 'Accused establishes probable defence & complainant fails to prove debt', finding: 'Presumption rebutted.', consequenceAndRemedy: 'Acquit accused.' }
    ]
  }
];

export const EVIDENCE_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-ev-cpc-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-burden',
    fromLabel: 'Sec. 104–105 BSA / 101–102 IEA (Burden of Proof)',
    relation: 'governed_by',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-trial-decree-exec',
    toLabel: 'Order XVIII Rule 1 CPC (Right to Begin & Civil Proof)',
    legalExplanation: 'Party bearing burden of proof under BSA/IEA has right to begin under Order XVIII Rule 1 CPC; admissions in pleadings (O.VIII R.5 / O.XII R.6) dispense with formal proof u/s 53 BSA / 58 IEA.',
    sourceReference: 'O.XII R.6 & O.XVIII R.1 CPC r/w Sec. 53, 104–105 BSA 2023'
  },
  {
    id: 'edge-ev-bns-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-burden',
    fromLabel: 'Sec. 108 BSA / Sec. 105 IEA (General Exceptions Burden)',
    relation: 'shifts_burden_to',
    toSubjectId: 'ipc-bns',
    toLabel: 'BNS Secs. 14–44 General Exceptions (Insanity, Private Defence)',
    legalExplanation: 'Court presumes absence of BNS General Exceptions; accused bears evidential burden (preponderance of probabilities) to prove insanity, accident, or private defence.',
    sourceReference: 'Sec. 108 BSA 2023 r/w Secs. 14–44 BNS 2023'
  },
  {
    id: 'edge-ev-bnss-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-m-exam',
    fromLabel: 'Sec. 148 BSA / Sec. 145 IEA (Contradiction by Prior Statement)',
    relation: 'contradicts',
    toSubjectId: 'crpc-bnss',
    toLabel: 'Sec. 180 & 181 BNSS / Sec. 161–162 CrPC Police Statements',
    legalExplanation: 'Police statements u/s 180 BNSS (161 CrPC) cannot be used for corroboration — ONLY to contradict prosecution witness u/s 148 BSA (145 IEA) per Sec. 181 BNSS (162 CrPC).',
    sourceReference: 'Sec. 181 BNSS 2023 r/w Sec. 148 BSA 2023'
  },
  {
    id: 'edge-ev-contract-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-g-documentary',
    fromLabel: 'Sec. 94–95 BSA / Sec. 91–92 IEA (Exclusion of Oral by Documentary)',
    relation: 'admissibility_for',
    toSubjectId: 'contract',
    toLabel: 'Written Contracts (Fraud/Mistake Proviso 1–6 Exceptions)',
    legalExplanation: 'When contract terms are reduced to writing, oral evidence contradicting terms is barred (Sec. 95 BSA) EXCEPT to prove fraud, intimidation, illegality, or lack of consideration (Proviso 1).',
    sourceReference: 'Sec. 94–95 BSA 2023 r/w Indian Contract Act, 1872'
  },
  {
    id: 'edge-ev-ni-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-j-presumptions',
    fromLabel: 'Sec. 2(1)(l) BSA "Shall Presume" (Rebuttable Law Presumption)',
    relation: 'presumed_under',
    toSubjectId: 'ni-act',
    toLabel: 'NI Act Sec. 118 & Sec. 139 Cheque Presumptions',
    legalExplanation: 'Admitted signature on cheque triggers mandatory rebuttable presumptions of consideration (Sec. 118) and legally enforceable debt (Sec. 139), rebuttable on preponderance of probabilities.',
    sourceReference: 'Sec. 2(1)(l) BSA 2023 r/w Sec. 118 & 139 NI Act, 1881'
  }
];

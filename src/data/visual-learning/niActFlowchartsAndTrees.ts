import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { NI_URL } from './niActMindMaps';

export const NI_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'ni-f1-138',
    title: '1. Section 138 Statutory Compliance Decision Flowchart',
    subtitle: '10-Step Judicial Verification: Account → Debt → 3m Validity → Dishonour → 30d Notice → 15d Default → 1m Complaint → Sec. 142(2) Forum',
    verificationStatus: 'Verified',
    sourceUrl: NI_URL,
    steps: [
      { id: 'n1-1', shape: 'terminator', title: 'START: Cheque Drawn on Accused’s Own Account for Enforceable Debt', statutoryRef: 'Sec. 138 Main Clause', description: 'Verify (1) cheque drawn on account maintained by accused (NOT another’s account except Sec. 141 company/mandate) and (2) issued towards legally enforceable debt (NOT time-barred debt!).', nextStepId: 'n1-2' },
      { id: 'n1-2', shape: 'decision', title: 'Presented Within 3 Months & Dishonoured for Covered Reason?', statutoryRef: 'Sec. 138(a) · RBI Circular · Sec. 146 Bank Slip', description: 'Insufficient funds, exceeds arrangement, account closed, stop payment, or signature mismatch.', branches: [{ label: 'NO (Stale >3m / Non-Covered) → Sec. 138 Prosecution FAILS', targetStepId: 'n1-fail', tone: 'negative' }, { label: 'YES → Check 30-Day Demand Notice (Sec. 138(b))', targetStepId: 'n1-3', tone: 'positive' }] },
      { id: 'n1-3', shape: 'decision', title: 'Written Demand Notice Sent Within 30 Days & Drawer Failed to Pay Within 15 Days of Receipt?', statutoryRef: 'Sec. 138(b)-(c) · C.C. Alavi Haji (2007) · Yogendra Pratap (2014)', description: '30-day notice period is STRICT (cannot be condoned!). Drawer gets full 15 clear days from receipt.', branches: [{ label: 'NO (Notice >30d / Paid Within 15d / Premature Complaint) → FAILS', targetStepId: 'n1-fail', tone: 'negative' }, { label: 'YES (Default After 15 Days) → Check Sec. 142 Filing & Jurisdiction', targetStepId: 'n1-4', tone: 'positive' }] },
      { id: 'n1-4', shape: 'decision', title: 'Filed by Payee/HDC Within 1 Month (+ Condonation) in Competent Sec. 142(2) Court?', statutoryRef: 'Sec. 142(1)-(2) · Bridgestone India (2015)', description: 'Court where payee’s bank branch is situated (account-payee cheque) or drawee bank branch (bearer/over-the-counter).', branches: [{ label: 'YES → Cognizance Valid; Proceed to Summary Trial (Sec. 143/145)', targetStepId: 'n1-ok', tone: 'positive' }, { label: 'DELAY >1m → Decide Sec. 142(1)(b) Proviso Sufficient Cause Condonation', targetStepId: 'n1-ok', tone: 'neutral' }] },
      { id: 'n1-fail', shape: 'exception', title: 'Essential Sec. 138 Condition Missing — Prosecution Fails', statutoryRef: 'Sec. 138 Provisos (a)–(c)', description: 'Criminal complaint fails; complainant may still pursue Civil Summary Suit u/O.XXXVII CPC within 3 years.' },
      { id: 'n1-ok', shape: 'outcome', title: 'END: Prosecution Proceeds (Up to 2 Yrs Jail / 2x Fine / Sec. 143A Interim)', statutoryRef: 'Secs. 138, 143, 143A & 147 NI Act', description: 'Apply Sec. 139 presumption & Sec. 147 compounding if parties settle.' }
    ]
  },
  {
    id: 'ni-f2-139',
    title: '2. Section 139 & 118(a) Statutory Presumption & Rebuttal Flowchart',
    subtitle: 'Signature Admission → Mandatory Rebuttable Presumption → Probable Defence (Preponderance) → Evidential Burden Shift',
    verificationStatus: 'Verified',
    sourceUrl: NI_URL,
    steps: [
      { id: 'n2-1', shape: 'decision', title: 'Is Accused’s Signature on Cheque Admitted or Proved?', statutoryRef: 'Sec. 118(a) & Sec. 139 · Kalamani Tex (2021)', description: 'Even a voluntarily signed blank cheque triggers Sec. 139 (Bir Singh 2019).', branches: [{ label: 'NO (Forged Signature) → Presumption Does NOT Arise', targetStepId: 'n2-no', tone: 'negative' }, { label: 'YES → Mandatory Rebuttable Presumption of Enforceable Debt Arises (Rangappa)', targetStepId: 'n2-2', tone: 'positive' }] },
      { id: 'n2-no', shape: 'exception', title: 'Complainant Must Prove Execution & Debt Independently', statutoryRef: 'Sec. 104 BSA / Sec. 101 IEA', description: 'Send signature for expert comparison u/s 39 BSA / 45 IEA if forged.' },
      { id: 'n2-2', shape: 'decision', title: 'Has Accused Raised a "Probable Defence" on Preponderance of Probabilities?', statutoryRef: 'Basalingappa (2019) · Kumar Exports (2009)', description: 'Accused does NOT need proof beyond reasonable doubt — may rebut via cross-examining complainant’s financial capacity without even entering witness box!', branches: [{ label: 'NO (Bare Denial — Hiten P. Dalal) → Presumption Unrebutted → CONVICT', targetStepId: 'n2-convict', tone: 'negative' }, { label: 'YES (Probable Defence Shown) → Evidential Burden Shifts BACK to Complainant', targetStepId: 'n2-shift', tone: 'positive' }] },
      { id: 'n2-shift', shape: 'outcome', title: 'END: Complainant Must Prove Debt Beyond Reasonable Doubt', statutoryRef: 'Kumar Exports (2009) · Basalingappa (2019)', description: 'If complainant fails to prove financial capacity/actual transaction after rebuttal → ACQUIT.' },
      { id: 'n2-convict', shape: 'outcome', title: 'END: Statutory Presumption Sustains Conviction u/s 138', statutoryRef: 'Sec. 138 & Sec. 139 NI Act', description: 'Convict accused & award fine/compensation up to twice cheque amount.' }
    ]
  },
  {
    id: 'ni-f3-141',
    title: '3. Section 141 Company & Director Vicarious Liability Flowchart',
    subtitle: 'Company Arrayed? → Role/Averment Check → MD/Signatory vs Ordinary Director → Resignation / IBC Moratorium',
    verificationStatus: 'Verified',
    sourceUrl: NI_URL,
    steps: [
      { id: 'n3-1', shape: 'decision', title: 'Is the Company / Partnership Firm Arrayed as an Accused?', statutoryRef: 'Sec. 141 · Aneeta Hada (2012, 3-Judge SC)', description: 'Company is the principal offender — prosecuting directors alone without company is NOT maintainable (except legal impossibility like Sec. 14 IBC moratorium: P. Mohanraj 2021).', branches: [{ label: 'NO (Company Omitted) → Complaint Against Directors NOT Maintainable!', targetStepId: 'n3-quash', tone: 'negative' }, { label: 'YES → Inspect Each Director’s Role & Complaint Averments', targetStepId: 'n3-2', tone: 'positive' }] },
      { id: 'n3-2', shape: 'decision', title: 'Is Accused Director (a) MD/Signatory OR (b) Specifically Averred In-Charge & Responsible?', statutoryRef: 'S.M.S. Pharmaceuticals (2005, 3-Judge SC)', description: 'Designation as "Director" alone NEVER creates vicarious criminal liability! Independent/non-executive directors or those who resigned (Form DIR-12) before issuance are NOT liable.', branches: [{ label: 'NO Averment / Resigned Before Issuance → Quash Against That Director', targetStepId: 'n3-quash', tone: 'negative' }, { label: 'YES (MD / Signatory / Active Role Averred) → Proceed to Trial', targetStepId: 'n3-ok', tone: 'positive' }] },
      { id: 'n3-quash', shape: 'exception', title: 'Vicarious Liability Fails u/s 141', statutoryRef: 'Sec. 141 Proviso', description: 'Director also escapes liability if proving offence occurred without knowledge or despite all due diligence.' },
      { id: 'n3-ok', shape: 'outcome', title: 'END: Company & Responsible Officers Tried Jointly (IBC Stays Company Only)', statutoryRef: 'Sec. 141 NI Act · P. Mohanraj (2021)', description: 'If company enters CIRP moratorium u/s 14 IBC, stay trial against company ONLY — continue against natural-person directors!' }
    ]
  },
  {
    id: 'ni-f4-presentment',
    title: '4. Presentment, Payment in Due Course & Dishonour Flowchart (Secs. 61–98)',
    subtitle: 'Presentment for Acceptance/Payment → Payment in Due Course (10) → Dishonour (91–92) → Notice & Protest',
    verificationStatus: 'Verified',
    sourceUrl: NI_URL,
    steps: [
      { id: 'n4-1', shape: 'process', title: 'Presentment for Acceptance (Bills — Sec. 61) & Payment (Sec. 64)', statutoryRef: 'Secs. 61–76 NI Act', description: 'Present at specified place/banking hours; non-presentment discharges other parties unless excused u/s 76.', nextStepId: 'n4-2' },
      { id: 'n4-2', shape: 'decision', title: 'Honoured by Payment in Due Course (Sec. 10) OR Dishonoured (Sec. 91–92)?', statutoryRef: 'Sec. 10, 82, 91, 92 NI Act', description: 'Payment in due course = payment per apparent tenor, in good faith & without negligence, to person in possession.', branches: [{ label: 'HONOURED → Instrument Discharged u/s 82', targetStepId: 'n4-paid', tone: 'positive' }, { label: 'DISHONOURED → Give Notice (93) + Noting/Protest (99–104)', targetStepId: 'n4-dis', tone: 'negative' }] },
      { id: 'n4-paid', shape: 'outcome', title: 'END: Valid Discharge of Drawer & Banker', statutoryRef: 'Secs. 10, 82, 85 & 128 NI Act', description: 'Paying banker protected u/s 85 & 128.' },
      { id: 'n4-dis', shape: 'outcome', title: 'END: Civil Recovery (O.37 CPC + 18% Sec. 80 Interest) / Criminal Sec. 138', statutoryRef: 'Secs. 80, 93–104 & 138 NI Act', description: 'Foreign bills MUST be protested u/s 104; cheques attract both civil O.37 suit & criminal Sec. 138 prosecution.' }
    ]
  }
];

export const NI_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'ni-j1',
    title: '1. Security Cheque & Signed Blank Cheque Defence (Educational Hypothetical)',
    materialFacts: 'Hypothetical: Borrower hands over a signed blank cheque as "security" for a ₹4 Lakh loan; upon default, lender fills ₹4 Lakh and cheque bounces for insufficient funds.',
    legalIssue: 'Does a security cheque or blank signed cheque attract Sec. 138 liability?',
    applicableProvision: 'Sections 20, 138 & 139 NI Act',
    statutorySourceUrl: NI_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Voluntary signature admitted', 'Crystallized enforceable debt existing on presentation date', 'Rebuttal tested on probabilities'],
    burdenOfProof: 'Sec. 139 shifts evidential burden to accused once signature is admitted.',
    evidenceRequired: ['Loan proof/ledger showing ₹4L due on presentation date, bank return memo, Sec. 138 notice'],
    availableDefences: ['Debt was already repaid before presentation (no enforceable debt on presentation date)'],
    exceptions: ['If part payment was made before presentation and NOT endorsed u/s 56 NI Act, cheque for full original sum fails Sec. 138 (Dashrathbhai Trikambhai Patel 2022)!'],
    judicialInterpretation: 'Bir Singh (2019), Sripati Singh (2021) & Dashrathbhai Trikambhai Patel (2022): Security/blank cheques ARE enforceable u/s 138 provided the exact cheque sum is legally due on presentation date.',
    possibleFindings: [
      { condition: 'Full ₹4L due on presentation date & no rebuttal', finding: 'Convict u/s 138.', consequenceAndRemedy: 'Sentence + compensation up to ₹8L.' },
      { condition: '₹1L part-paid prior to presentation without Sec. 56 endorsement', finding: 'Acquit u/s 138 (Dashrathbhai 2022).', consequenceAndRemedy: 'Complainant left to civil recovery for balance ₹3L.' }
    ]
  },
  {
    id: 'ni-j2',
    title: '2. Stop-Payment / Account Closed & Refused Notice (Educational Hypothetical)',
    materialFacts: 'Hypothetical: Accused closes his bank account (or issues stop-payment) after handing over cheque; registered demand notice returns "Unclaimed / Refused" from his correct residential address.',
    legalIssue: 'Do account closure, stop-payment, and unclaimed notice defeat Sec. 138?',
    applicableProvision: 'Sections 138(b)–(c) & 140 NI Act · Sec. 27 General Clauses Act',
    statutorySourceUrl: NI_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Account closed / stop payment both covered by Sec. 138', 'Correctly addressed registered post = deemed service (C.C. Alavi Haji)'],
    burdenOfProof: 'Complainant proves postal dispatch receipt to correct address; accused may still pay within 15 days of receiving court summons.',
    evidenceRequired: ['Bank return memo (Sec. 146), postal receipt & returned cover with endorsement'],
    availableDefences: ['Notice sent to a demonstrably WRONG address (not deemed served!)'],
    exceptions: ['If accused proves sufficient balance existed & stop-payment was due to genuine fraud/failure of consideration, Sec. 139 may be rebutted'],
    judicialInterpretation: 'C.C. Alavi Haji (2007), Modi Cements (1998) & NEPC Micon (1999): Neither stop-payment nor refusal of correctly addressed notice shields accused.',
    possibleFindings: [{ condition: 'Correct address proved + no payment within 15d of notice/summons', finding: 'Valid Sec. 138 service & dishonour established.', consequenceAndRemedy: 'Proceed to conviction unless debt rebutted.' }]
  },
  {
    id: 'ni-j3',
    title: '3. Company Cheque, Resigned Director & Post-Complaint Settlement (Educational Hypothetical)',
    materialFacts: 'Hypothetical: Company cheque bounces; complainant sues Company + MD + Director X (who resigned via Form DIR-12 two months BEFORE cheque was issued); during trial parties sign settlement with fresh cheques.',
    legalIssue: 'Decide liability of Director X and effect of post-complaint settlement.',
    applicableProvision: 'Sections 141 & 147 NI Act',
    statutorySourceUrl: NI_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Company arrayed (Aneeta Hada)', 'Resigned director with unimpeachable Form DIR-12 cannot be prosecuted', 'Compounding u/s 147 requires complainant consent (JIK Industries)'],
    burdenOfProof: 'Director X produces certified ROC Form DIR-12 showing resignation prior to offence.',
    evidenceRequired: ['ROC Form DIR-12, settlement deed & compounding memo'],
    availableDefences: ['Resignation before cheque issuance completely absolves Director X'],
    exceptions: ['Once settlement cheques replace old liability, complainant cannot run parallel complaints (Gimpex 2021)'],
    judicialInterpretation: 'SMS Pharma (2005), Aneeta Hada (2012) & Gimpex (2021): Drop Director X; record compounding u/s 147 if complainant consents.',
    possibleFindings: [
      { condition: 'Form DIR-12 proves prior resignation', finding: 'Discharge/quash against Director X; continue against Company & MD.', consequenceAndRemedy: 'Common error: Mechanically issuing process against all directors.' }
    ]
  },
  {
    id: 'ni-j4',
    title: '4. Complaint Delay Beyond 1 Month & Stale Cheque (Educational Hypothetical)',
    materialFacts: 'Hypothetical: Case A — Cheque dated 01-01-2025 presented on 15-04-2025 (after 3 months). Case B — Valid cheque dishonoured, notice timely, but complaint filed 12 days after 1-month deadline due to complainant’s hospitalization.',
    legalIssue: 'Can court condone delay in Case A vs Case B?',
    applicableProvision: 'Sec. 138(a) vs Sec. 142(1)(b) Proviso NI Act',
    statutorySourceUrl: NI_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Case A: 3-month cheque validity & 30-day notice period are STRICT (non-condonable)', 'Case B: 1-month complaint filing deadline IS condonable u/s 142(1)(b) Proviso on sufficient cause'],
    burdenOfProof: 'Complainant produces medical records showing sufficient cause for 12-day delay in Case B.',
    evidenceRequired: ['Cheque date vs bank stamp; hospital discharge summary for Sec. 142 Proviso'],
    availableDefences: ['Stale cheque (>3 months) is fatal u/s 138(a)'],
    exceptions: ['None for Case A; sufficient cause applies to Case B'],
    judicialInterpretation: 'Statutory scheme of Sec. 138(a) & Sec. 142(1)(b) Proviso: Condonation power exists ONLY for complaint filing, NEVER for stale presentation or late notice!',
    possibleFindings: [
      { condition: 'Case A (Presented >3m)', finding: 'Dismiss complaint — non-condonable.', consequenceAndRemedy: 'Civil recovery only.' },
      { condition: 'Case B (12-day complaint delay + medical proof)', finding: 'Condone delay u/s 142(1)(b) Proviso & take cognizance.', consequenceAndRemedy: 'Issue summons to accused.' }
    ]
  }
];

export const NI_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-ni-contract-1',
    fromSubjectId: 'ni-act',
    fromNodeId: 'ni-f-sec138',
    fromLabel: 'NI Act Sec. 138 ("Legally Enforceable Debt")',
    relation: 'depends_on',
    toSubjectId: 'contract',
    toLabel: 'Indian Contract Act Secs. 23, 25(3) & Consideration',
    legalExplanation: 'Cheque issued for unlawful/wagering consideration (Sec. 23 Contract Act) or time-barred debt (without Sec. 25(3) promise) is NOT a legally enforceable debt u/s 138.',
    sourceReference: 'Sec. 138 Explanation NI Act r/w Secs. 23 & 25(3) Contract Act'
  },
  {
    id: 'edge-ni-ev-1',
    fromSubjectId: 'ni-act',
    fromNodeId: 'ni-e-presumptions',
    fromLabel: 'NI Act Secs. 118(a), 139 & 146 (Presumptions & Bank Slip)',
    relation: 'presumed_under',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-j-presumptions',
    toLabel: 'BSA Sec. 2(1)(l) "Shall Presume" & Sec. 104–105 Burden',
    legalExplanation: 'Secs. 118 & 139 create mandatory rebuttable presumptions of law rebuttable on preponderance of probabilities (Rangappa; Basalingappa).',
    sourceReference: 'Secs. 118, 139 & 146 NI Act r/w Sec. 2(1)(l) BSA 2023'
  },
  {
    id: 'edge-ni-cpc-1',
    fromSubjectId: 'ni-act',
    fromNodeId: 'ni-a-prelim',
    fromLabel: 'Promissory Notes, Bills & Cheques (Civil Recovery)',
    relation: 'enforceable_through',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-interim-summary',
    toLabel: 'CPC Order XXXVII (Summary Suits — 10-Day Leave to Defend)',
    legalExplanation: 'Civil recovery on P-Notes, Bills & Cheques runs concurrently with Sec. 138 via fast-track Summary Suits under Order XXXVII CPC (+ 18% interest u/s 80 NI Act).',
    sourceReference: 'Secs. 4–6 & 80 NI Act r/w Order XXXVII CPC'
  },
  {
    id: 'edge-ni-lim-1',
    fromSubjectId: 'ni-act',
    fromNodeId: 'ni-f-sec138',
    fromLabel: 'NI Act Sec. 142(1)(b) (1-Month Complaint + Condonation)',
    relation: 'restricted_by',
    toSubjectId: 'limitation',
    toNodeId: 'lim-f-special',
    toLabel: 'Limitation Act Sec. 29(2) Special Law & 3-Yr Civil Recovery',
    legalExplanation: 'Sec. 142(1)(b) is a special limitation period with its own built-in sufficient-cause condonation proviso; civil recovery on cheque/P-note carries 3 years under Limitation Schedule.',
    sourceReference: 'Sec. 142(1)(b) NI Act r/w Sec. 29(2) Limitation Act'
  },
  {
    id: 'edge-ni-bnss-1',
    fromSubjectId: 'ni-act',
    fromNodeId: 'ni-f-sec138',
    fromLabel: 'NI Act Secs. 143, 143A, 145 & 147 (Summary Trial & Compounding)',
    relation: 'procedure_under',
    toSubjectId: 'crpc-bnss',
    toLabel: 'BNSS 2023 Summary Trial (Secs. 283–288) & Fine Recovery (Sec. 461)',
    legalExplanation: 'Sec. 143 adopts BNSS/CrPC summary trial procedure; unpaid Sec. 143A interim compensation is recovered as fine under Sec. 461 BNSS / Sec. 421 CrPC.',
    sourceReference: 'Secs. 143 & 143A NI Act r/w BNSS 2023'
  }
];

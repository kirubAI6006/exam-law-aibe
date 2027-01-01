import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { LIM_URL } from './limitationMindMaps';

export const LIMITATION_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'lim-f1-suit',
    title: '1. Master Flowchart: Is the Suit Barred by Limitation (Sec. 3)?',
    subtitle: 'Relief → Schedule Article → Starting Point → Exclusions (12–15) → Extensions (18–19) → Sec. 3 Duty',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf1-1', shape: 'terminator', title: 'START: Identify Relief Claimed & Exact Schedule Article', statutoryRef: 'Sec. 3 & Schedule Arts. 1–113', description: 'Map primary relief to exact Article (e.g., Art. 54 SP 3y, Art. 58 Decl. 3y, Art. 65 Title 12y, Art. 113 Residual 3y) and check Sec. 29(2) special law.', nextStepId: 'lf1-2' },
      { id: 'lf1-2', shape: 'process', title: 'Determine Accrual Date, Starting Point & Statutory Adjustments', statutoryRef: 'Secs. 4, 6–9, 12–19 & 22', description: 'Exclude accrual day (12(1)), check Sec. 6 disability at accrual, Sec. 14/15 exclusions, Sec. 17 fraud discovery, and pre-expiry Sec. 18/19 fresh period.', nextStepId: 'lf1-3' },
      { id: 'lf1-3', shape: 'decision', title: 'Is Filing Date On/Before Adjusted Expiry (or Saved by Sec. 4 Holiday)?', statutoryRef: 'Sec. 3 & O.VII R.11(d) CPC', description: 'Remember: Sec. 5 Condonation NEVER applies to original Suits!', branches: [{ label: 'YES → Within Limitation (Proceed to Trial)', targetStepId: 'lf1-ok', tone: 'positive' }, { label: 'DISPUTED FACT (Fraud / Notice Date) → Mixed Question of Fact & Law (Frame Issue)', targetStepId: 'lf1-mix', tone: 'neutral' }, { label: 'NO (Ex Facie Barred on Plaint) → Dismiss u/s 3 / Reject u/O.VII R.11(d)', targetStepId: 'lf1-bar', tone: 'negative' }] },
      { id: 'lf1-mix', shape: 'process', title: 'Frame Preliminary / Trial Issue on Limitation', statutoryRef: 'Order XIV Rule 2 CPC', description: 'Where accrual depends on evidence (e.g., date of knowledge of fraud), decide limitation after recording evidence.' },
      { id: 'lf1-bar', shape: 'exception', title: 'BARRED BY LIMITATION u/s 3', statutoryRef: 'Sec. 3 Mandatory Court Duty', description: 'Court MUST dismiss suit even if defendant has not pleaded limitation!' },
      { id: 'lf1-ok', shape: 'outcome', title: 'END: Suit Maintainable Within Limitation', statutoryRef: 'Limitation Act, 1963', description: 'Suit proceeds on merits.' }
    ]
  },
  {
    id: 'lim-f2-sec5',
    title: '2. Section 5 Condonation of Delay Flowchart (Appeals & Applications ONLY)',
    subtitle: 'Proceeding Check → Sufficient Cause → Evidence & Bona Fides → Discretionary Order',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf2-1', shape: 'decision', title: 'Is Proceeding an Appeal or Non-Execution Application (NOT a Suit or O.21 Execution)?', statutoryRef: 'Section 5 Limitation Act', description: 'Sec. 5 NEVER applies to original Suits or Order XXI CPC execution applications!', branches: [{ label: 'NO (Suit / O.21 / Excluded Special Law) → Sec. 5 BARRED', targetStepId: 'lf2-bar', tone: 'negative' }, { label: 'YES → Evaluate "Sufficient Cause"', targetStepId: 'lf2-2', tone: 'positive' }] },
      { id: 'lf2-bar', shape: 'exception', title: 'Section 5 Inapplicable', statutoryRef: 'Sec. 5 & Sec. 29(2)', description: 'Court has zero jurisdiction to condone delay in a suit or where special statute expressly excludes Sec. 5.' },
      { id: 'lf2-2', shape: 'decision', title: 'Has Applicant Established Bona Fide "Sufficient Cause" (Not Deliberate Inaction)?', statutoryRef: 'Mst. Katiji (1987) · N. Balakrishnan (1998) · Basawaraj (2013)', description: 'Weigh illness, advocate error, bona fide mistake vs gross negligence/deliberate inaction.', branches: [{ label: 'YES → Condone Delay (With Costs If Needed)', targetStepId: 'lf2-ok', tone: 'positive' }, { label: 'NO (Unexplained / Negligent) → Dismiss Application', targetStepId: 'lf2-bar', tone: 'negative' }] },
      { id: 'lf2-ok', shape: 'outcome', title: 'END: Delay Condoned — Appeal/Application Admitted on Merits', statutoryRef: 'Sec. 5 Limitation Act', description: 'Substantial justice prevails when bona fide sufficient cause is shown.' }
    ]
  },
  {
    id: 'lim-f3-sec14',
    title: '3. Section 14 Exclusion of Time (Wrong Court) Flowchart',
    subtitle: 'Civil Proceeding → Due Diligence → Good Faith → Jurisdictional Defect → Same Matter',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf3-1', shape: 'decision', title: 'Are ALL 5 Cumulative Conditions of Section 14 Satisfied?', statutoryRef: 'Sec. 14(1)-(2) · Consolidated Engineering (2008)', description: '(1) Earlier proceeding was civil, (2) Prosecuted with due diligence, (3) In good faith (Sec. 2(h) due care & attention), (4) Court unable to entertain due to defect of jurisdiction/like cause, (5) Same matter in issue.', branches: [{ label: 'YES (All 5 Met) → Exclude Period from Filing to Return/Dismissal', targetStepId: 'lf3-ok', tone: 'positive' }, { label: 'NO (Lack of Good Faith / Merit Dismissal) → No Exclusion', targetStepId: 'lf3-no', tone: 'negative' }] },
      { id: 'lf3-no', shape: 'exception', title: 'Sec. 14 Exclusion Denied', statutoryRef: 'Sec. 14 Explanation', description: 'Earlier dismissal on merits (not jurisdictional defect) or negligent filing does not qualify.' },
      { id: 'lf3-ok', shape: 'outcome', title: 'END: Qualifying Days Excluded (Both Start & End Days Included)', statutoryRef: 'Sec. 14 Explanation (a)', description: 'Excluded days are subtracted from elapsed time (also applies to Sec. 34 Arbitration Act).' }
    ]
  },
  {
    id: 'lim-f4-sec18',
    title: '4. Section 18 Written Acknowledgment Flowchart',
    subtitle: 'In Writing → Signed → Before Expiry → Subsisting Jural Relationship → Fresh Period',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf4-1', shape: 'decision', title: 'Written + Signed by Liable Party/Agent + Made BEFORE Expiry of Limitation?', statutoryRef: 'Sec. 18 · Sampuran Singh (1999) · Shapoor Mazda (1961)', description: 'Oral acknowledgment invalid; post-expiry acknowledgment VOID u/s 18 (check Sec. 25(3) Contract Act for express promise!).', branches: [{ label: 'NO (Oral / Unsigned / Post-Expiry) → Invalid u/s 18', targetStepId: 'lf4-no', tone: 'negative' }, { label: 'YES → Fresh Limitation Period Starts From Signing Date', targetStepId: 'lf4-ok', tone: 'positive' }] },
      { id: 'lf4-no', shape: 'exception', title: 'No Sec. 18 Extension', statutoryRef: 'Sec. 18 Limitation Act vs Sec. 25(3) Contract Act', description: 'Post-expiry acknowledgment cannot revive barred debt unless it constitutes an express written signed promise u/s 25(3) Contract Act.' },
      { id: 'lf4-ok', shape: 'outcome', title: 'END: Fresh Prescribed Period Runs from Date of Signing', statutoryRef: 'Sec. 18(1) & Explanation (a)–(c)', description: 'Valid even if undated (oral evidence of date allowed u/s 18(2)), conditional, or accompanied by refusal to pay!' }
    ]
  },
  {
    id: 'lim-f5-sec19',
    title: '5. Section 19 Part-Payment of Debt / Interest Flowchart',
    subtitle: 'Actual Payment Before Expiry → By Liable Person/Agent → Written/Signed Record → Fresh Period',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf5-1', shape: 'decision', title: 'Payment on Account of Debt/Interest BEFORE Expiry + Written/Signed Acknowledgment of Payment?', statutoryRef: 'Section 19 Limitation Act', description: 'Payment itself must occur BEFORE expiry; written/signed record (e.g., cheque/endorsement) may be made even later.', branches: [{ label: 'YES → Fresh Period Runs from Date of PAYMENT', targetStepId: 'lf5-ok', tone: 'positive' }, { label: 'NO (No Written Record / Post-Expiry) → Sec. 19 Fails', targetStepId: 'lf5-no', tone: 'negative' }] },
      { id: 'lf5-no', shape: 'exception', title: 'Sec. 19 Inapplicable', statutoryRef: 'Sec. 19 Proviso', description: 'Uncorroborated oral cash payment without written record in payer’s handwriting/signature cannot extend limitation.' },
      { id: 'lf5-ok', shape: 'outcome', title: 'END: Fresh Period Starts from Date of Payment', statutoryRef: 'Sec. 19 & Sec. 20', description: 'Cheque dishonour does not qualify unless paid; valid cheque payment dates back to delivery/honour.' }
    ]
  },
  {
    id: 'lim-f6-disability',
    title: '6. Legal Disability Flowchart (Secs. 6, 7, 8 & 9)',
    subtitle: 'Minor / Insane / Idiot AT Accrual → Cessation → Sec. 8 3-Year Cap → Sec. 9 Continuous Running',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf6-1', shape: 'decision', title: 'Did Disability (Minority / Insanity / Idiocy) Exist AT the Exact Time Limitation Began?', statutoryRef: 'Secs. 6 & 9 Limitation Act', description: 'Applies ONLY to Suits & Execution Applications (NOT Appeals!). Subsequent disability NEVER stops running clock (Sec. 9).', branches: [{ label: 'NO (Arose Later) → Sec. 9 Bar: Clock Keeps Running!', targetStepId: 'lf6-no', tone: 'negative' }, { label: 'YES → Check Sec. 7 (Co-Plaintiffs) & Sec. 8 (3-Yr Cap)', targetStepId: 'lf6-2', tone: 'positive' }] },
      { id: 'lf6-no', shape: 'exception', title: 'Sec. 9 Continuous Running Applies', statutoryRef: 'Section 9', description: 'Once time begins to run, subsequent insanity or minority of legal heir does not pause limitation.' },
      { id: 'lf6-2', shape: 'outcome', title: 'END: Sec. 8 Ceiling — Maximum 3 Years After Cessation of Disability', statutoryRef: 'Sec. 6, 7 & 8 Limitation Act', description: 'Even for a 12-year suit, Sec. 8 caps post-majority extension at 3 YEARS from attaining majority (never extends pre-emption suits!). If co-plaintiff u/s 7 can give valid discharge without minor’s concurrence, time runs against ALL.' }
    ]
  },
  {
    id: 'lim-f7-sec22',
    title: '7. Continuing Breach / Tort vs Completed Act Flowchart (Sec. 22)',
    subtitle: 'Ongoing Wrongful Conduct vs Completed Act with Continuing Harm',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf7-1', shape: 'decision', title: 'Is the Wrongful Act Itself Repeating De Die In Diem (Or Merely Continuing Injury from One Completed Act)?', statutoryRef: 'Sec. 22 · Balakrishna Savalram Pujari (1959)', description: 'Obstruction of right of way / recurring trespass = Continuing Wrong; Single wrongful dismissal / completed wall encroachment causing permanent ouster = Completed Act.', branches: [{ label: 'CONTINUING WRONGFUL ACT → Fresh Limitation Every Moment (Sec. 22)', targetStepId: 'lf7-ok', tone: 'positive' }, { label: 'COMPLETED ACT WITH CONTINUING HARM → Single Accrual Date Only!', targetStepId: 'lf7-no', tone: 'negative' }] },
      { id: 'lf7-no', shape: 'exception', title: 'Not a Continuing Wrong u/s 22', statutoryRef: 'Sec. 22 Limitation Act', description: 'Limitation runs once from date of completed wrongful act.' },
      { id: 'lf7-ok', shape: 'outcome', title: 'END: Fresh Period Arises at Every Moment Breach Continues', statutoryRef: 'Sec. 22 Limitation Act', description: 'Suit remains within limitation while wrongful act persists.' }
    ]
  },
  {
    id: 'lim-f8-sec29',
    title: '8. Special & Local Law Interaction Flowchart (Sec. 29(2))',
    subtitle: 'Different Special Period → Express/Implied Exclusion Check → Applicability of Secs. 4–24',
    verificationStatus: 'Verified',
    sourceUrl: LIM_URL,
    steps: [
      { id: 'lf8-1', shape: 'decision', title: 'Does Special/Local Law Prescribe a Different Limitation Period?', statutoryRef: 'Sec. 29(2) · Thirumalai Chemicals (2011)', description: 'Examples: Arbitration Act Sec. 34(3) (3m+30d), Family Courts Act Sec. 19(3) (30d), NI Act Sec. 142 (1m), Consumer Act Sec. 69 (2y).', branches: [{ label: 'YES → Special Period Replaces Schedule; Check Secs. 4–24 Exclusion', targetStepId: 'lf8-2', tone: 'positive' }, { label: 'NO → General Limitation Act Schedule Applies', targetStepId: 'lf8-gen', tone: 'neutral' }] },
      { id: 'lf8-2', shape: 'outcome', title: 'END: Secs. 4–24 Apply UNLESS Expressly Excluded (or by Necessary Implication)', statutoryRef: 'Consolidated Engineering (2008)', description: 'E.g., Arbitration Sec. 34(3) "but not thereafter" excludes Sec. 5 beyond 30 days, while Sec. 14 still applies!' },
      { id: 'lf8-gen', shape: 'outcome', title: 'END: Standard Limitation Act Schedule & Secs. 4–24 Apply', statutoryRef: 'Limitation Act, 1963', description: 'Compute under standard Schedule articles.' }
    ]
  }
];

export const LIMITATION_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'lim-j1',
    title: '1. Suit Filed After Prescribed Period Without Defence Plea (Sec. 3)',
    materialFacts: 'Plaintiff files a money recovery suit 3 years and 2 months after loan due date; defendant remains ex-parte and never pleads limitation.',
    legalIssue: 'Must the Civil Judge dismiss the suit despite defendant being ex-parte?',
    applicableProvision: 'Section 3 & Art. 19/21 Limitation Act r/w O.VII R.11(d) CPC',
    statutorySourceUrl: LIM_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Mandatory statutory duty u/s 3', 'Sec. 5 cannot condone suit delay'],
    burdenOfProof: 'Plaintiff must show on plaint face that suit is within time (O.VII R.6 CPC).',
    evidenceRequired: ['Promissory note/loan date & plaint filing date'],
    availableDefences: ['Valid pre-expiry Sec. 18/19 acknowledgment or Sec. 14/15 exclusion pleaded u/O.VII R.6'],
    exceptions: ['None for unexcused time-barred suits'],
    judicialInterpretation: 'Manindra Land (1964): Sec. 3 is peremptory — court MUST dismiss even ex-parte. Common error: Decreeing ex-parte without checking limitation.',
    possibleFindings: [{ condition: 'No valid exclusion/extension pleaded', finding: 'Dismiss suit u/s 3.', consequenceAndRemedy: 'Reject plaint u/O.VII R.11(d) or dismiss ex-parte suit.' }]
  },
  {
    id: 'lim-j2',
    title: '2. Pre-Expiry vs Post-Expiry Acknowledgment (Sec. 18 vs Sec. 25(3) Contract Act)',
    materialFacts: 'Debtor signs a letter admitting loan liability: Case A (in Year 2 before expiry); Case B (in Year 4 after expiry without express promise to pay).',
    legalIssue: 'Distinguish legal effect of Case A vs Case B.',
    applicableProvision: 'Section 18 Limitation Act vs Section 25(3) Indian Contract Act',
    statutorySourceUrl: LIM_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Written, signed, pre-expiry admission of jural relationship (Sec. 18)', 'Express written signed promise for post-expiry debt (Sec. 25(3) Contract Act)'],
    burdenOfProof: 'Plaintiff proves signature, date & pre-expiry execution.',
    evidenceRequired: ['Original signed letter/balance sheet'],
    availableDefences: ['Post-expiry acknowledgment without express promise fails both Sec. 18 & Sec. 25(3)'],
    exceptions: ['Sec. 25(3) Contract Act creates fresh enforceable contract if express promise exists'],
    judicialInterpretation: 'Shapoor Fredoom Mazda (1961) & Sampuran Singh (1999): Case A extends limitation; Case B is time-barred!',
    possibleFindings: [
      { condition: 'Case A (Pre-expiry signed admission)', finding: 'Valid Sec. 18 acknowledgment.', consequenceAndRemedy: 'Fresh 3-year period runs from signing date.' },
      { condition: 'Case B (Post-expiry bare admission)', finding: 'Barred u/s 3 & Sampuran Singh.', consequenceAndRemedy: 'Dismiss suit.' }
    ]
  },
  {
    id: 'lim-j3',
    title: '3. Earlier Filing in Court Without Jurisdiction (Sec. 14)',
    materialFacts: 'Plaintiff bona fide files a civil suit in District Munsif Court; after 14 months plaint is returned u/O.VII R.10 for exceeding pecuniary limit; plaintiff refiles in Sub-Court within 5 days.',
    legalIssue: 'Can the 14 months spent in District Munsif Court be excluded u/s 14?',
    applicableProvision: 'Section 14(1) Limitation Act r/w Order VII Rule 10 CPC',
    statutorySourceUrl: LIM_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Civil proceeding', 'Due diligence & good faith', 'Jurisdictional defect', 'Same matter in issue'],
    burdenOfProof: 'Plaintiff pleads & proves Sec. 14 facts u/O.VII R.6 CPC.',
    evidenceRequired: ['Endorsed returned plaint showing filing & return dates'],
    availableDefences: ['Deliberate undervaluation lacking good faith'],
    exceptions: ['Applies to tribunals/arbitration u/s 34 too (Consolidated Engineering; M.P. Steel)'],
    judicialInterpretation: 'Consolidated Engineering (2008): Bona fide prosecution in wrong forum excludes entire period.',
    possibleFindings: [{ condition: 'Good faith & diligence proved', finding: 'Exclude 14 months u/s 14(1).', consequenceAndRemedy: 'Suit held within limitation.' }]
  },
  {
    id: 'lim-j4',
    title: '4. Minor Plaintiff at Accrual & Addition of New Defendant (Secs. 6, 8 & 21)',
    materialFacts: 'Cause of action for a 12-year property suit accrued when plaintiff was 10 years old; after attaining majority at 18, plaintiff sues at age 22 and adds a new defendant D2 one year after filing.',
    legalIssue: 'Check (a) Sec. 8 3-year cap post-majority, and (b) Sec. 21 relation-back for newly added defendant D2.',
    applicableProvision: 'Sections 6, 8 & 21 Limitation Act',
    statutorySourceUrl: LIM_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Sec. 8 caps post-majority grace at 3 yrs (age 18+3 = 21) ONLY if remaining regular period is <3 yrs', 'Sec. 21: Against new defendant D2, suit deemed instituted when D2 is added (unless bona fide mistake u/s 21(1) Proviso)'],
    burdenOfProof: 'Plaintiff proves date of birth (Sec. 6) and bona fide mistake for Sec. 21 Proviso.',
    evidenceRequired: ['Birth certificate, IA affidavit for impleading D2'],
    availableDefences: ['Suit against D2 barred if added after limitation expired without bona fide mistake'],
    exceptions: ['Sec. 21(2): No limitation bar for transposition of existing party or assignment pendente lite'],
    judicialInterpretation: 'Sec. 8 never curtails the ordinary 12-year period (age 10+12 = 22); Sec. 21 Proviso protects bona fide omission.',
    possibleFindings: [{ condition: 'Original 12-yr period runs till age 22', finding: 'Suit at age 22 within time; check Sec. 21 Proviso for D2.', consequenceAndRemedy: 'Decide D2 limitation separately u/s 21.' }]
  },
  {
    id: 'lim-j5',
    title: '5. Government Suit (Art. 112) vs Special Statute Condonation (Sec. 29(2))',
    materialFacts: 'A Municipal Corporation files a recovery suit after 5 years claiming 30-year Government period u/Art. 112; separately, a party files an Arbitration Sec. 34 petition 45 days late seeking Sec. 5 condonation.',
    legalIssue: 'Does Art. 112 apply to Municipalities, and can Sec. 5 condone 45-day delay in Sec. 34 Arbitration Act?',
    applicableProvision: 'Article 112 & Section 29(2) Limitation Act · Sec. 34(3) Arbitration Act',
    statutorySourceUrl: LIM_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Art. 112 applies ONLY to Central/State Government (NOT municipalities/PSUs/corporations!)', 'Sec. 34(3) Arbitration Act caps condonation strictly at 30 days ("but not thereafter")'],
    burdenOfProof: 'Claimant invoking Art. 112 must be Union or State Government.',
    evidenceRequired: ['Statutory status of plaintiff & filing dates'],
    availableDefences: ['Strict statutory bar u/s 3 & Sec. 29(2)'],
    exceptions: ['Sec. 14 wrong-court exclusion still applies to Sec. 34 Arbitration Act (Consolidated Engineering)'],
    judicialInterpretation: 'Art. 112 excludes local bodies/PSUs; Popular Construction (2001) & Consolidated Engineering (2008) bar Sec. 5 beyond 30 days in Arbitration Sec. 34.',
    possibleFindings: [{ condition: 'Municipality sues after 5 yrs & Arb. petition 45d late', finding: 'BOTH are time-barred!', consequenceAndRemedy: 'Dismiss both proceedings.' }]
  }
];

export const LIMITATION_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-lim-cpc-1',
    fromSubjectId: 'limitation',
    fromNodeId: 'lim-a-prelim',
    fromLabel: 'Limitation Sec. 3 (Mandatory Bar) & Sec. 13 (Indigent)',
    relation: 'procedure_under',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-pleadings',
    toLabel: 'CPC O.VII R.11(d) Plaint Rejection, O.XIV R.2, O.XXI & O.XXXIII',
    legalExplanation: 'Ex facie time-barred plaint is rejected at threshold u/O.VII R.11(d) CPC; disputed limitation is tried u/O.XIV R.2; Order XXI execution is excluded from Sec. 5 condonation.',
    sourceReference: 'Sec. 3 & 5 Limitation Act r/w O.VII R.11(d) & O.XXI CPC'
  },
  {
    id: 'edge-lim-sra-1',
    fromSubjectId: 'limitation',
    fromNodeId: 'lim-d-suits',
    fromLabel: 'Schedule Arts. 54, 58, 59, 64 & 65',
    relation: 'restricted_by',
    toSubjectId: 'sra',
    toNodeId: 'sra-c-sp',
    toLabel: 'SRA Specific Performance (10), Declaration (34), Cancellation (31) & Sec. 6 (6m)',
    legalExplanation: 'Every Specific Relief remedy is governed by strict Schedule periods (3 yrs for SP/Decl./Canc.; 12 yrs for title/possession; uncondonable 6 months for Sec. 6 SRA).',
    sourceReference: 'Arts. 54, 58, 59, 64, 65 Limitation Act r/w SRA 1963'
  },
  {
    id: 'edge-lim-contract-1',
    fromSubjectId: 'limitation',
    fromNodeId: 'lim-b-compute',
    fromLabel: 'Limitation Sec. 18 (Pre-Expiry Acknowledgment)',
    relation: 'distinguished_from',
    toSubjectId: 'contract',
    toLabel: 'Contract Act Sec. 25(3) (Post-Expiry Express Written Promise)',
    legalExplanation: 'Sec. 18 extends subsisting debt BEFORE expiry; Sec. 25(3) Contract Act creates a brand-new enforceable contract to pay an ALREADY time-barred debt.',
    sourceReference: 'Sec. 18 Limitation Act r/w Sec. 25(3) Indian Contract Act'
  },
  {
    id: 'edge-lim-tpa-1',
    fromSubjectId: 'limitation',
    fromNodeId: 'lim-c-extinguish',
    fromLabel: 'Sec. 27 Extinguishment & Arts. 61–65',
    relation: 'redeemed_under',
    toSubjectId: 'tpa',
    toNodeId: 'tpa-e-mortgage',
    toLabel: 'TPA Sec. 60 Redemption (30 Yrs), Sec. 67 Foreclosure (30 Yrs) & Adverse Possession',
    legalExplanation: 'Mortgagor has 30 years u/Art. 61(a) to redeem u/s 60 TPA; expiry of 12 years adverse possession u/Art. 65 extinguishes owner’s title substantively u/s 27.',
    sourceReference: 'Sec. 27 & Arts. 61–65 Limitation Act r/w Secs. 60 & 67 TPA'
  },
  {
    id: 'edge-lim-ev-1',
    fromSubjectId: 'limitation',
    fromNodeId: 'lim-b-compute',
    fromLabel: 'Limitation Secs. 17, 18 & 19 (Proof of Fraud, Writing & Payment)',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-g-documentary',
    toLabel: 'BSA Secs. 57, 63, 104 (Documentary/Electronic Acknowledgment & Burden)',
    legalExplanation: 'Written/electronic acknowledgments (emails/WhatsApp/balance sheets) u/s 18–19 must be proved via BSA documentary/Sec. 63 electronic rules, with burden on plaintiff claiming extension.',
    sourceReference: 'Secs. 17–19 Limitation Act r/w Secs. 57, 63 & 104 BSA 2023'
  }
];

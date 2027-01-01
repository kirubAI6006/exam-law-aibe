import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { CONTRACT_URL } from './contractMindMaps';

export const CONTRACT_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'ica-fc-validity',
    title: '1. Contract Validity Diagnostic (Secs. 2–30 ICA)',
    subtitle: 'Offer → Acceptance → Consideration → Capacity → Free Consent → Lawful Object',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'cv-1',
        shape: 'decision',
        title: 'Valid Offer + Unqualified Acceptance + Consideration (or Sec. 25 Exception)?',
        statutoryRef: 'Secs. 2, 4, 7 & 25 ICA',
        description: 'Check consensus ad idem, communication, and consideration (or Sec. 25 love/past service/time-barred debt).',
        branches: [
          { label: 'YES — CHECK CAPACITY & CONSENT', targetStepId: 'cv-2', tone: 'positive' },
          { label: 'NO — NO VALID AGREEMENT', targetStepId: 'cv-void', tone: 'negative' }
        ]
      },
      {
        id: 'cv-2',
        shape: 'decision',
        title: 'Competent Parties (Sec. 11) + Lawful Object (Secs. 23–30) + Free Consent (14–22)?',
        statutoryRef: 'Secs. 10–30 ICA · Mohori Bibee',
        description: 'Minor / Bilateral Mistake (20) / Unlawful Object (23–30) → VOID; Coercion/UI/Fraud/Misrep → VOIDABLE.',
        branches: [
          { label: 'ALL SATISFIED → VALID CONTRACT', targetStepId: 'cv-valid', tone: 'positive' },
          { label: 'COERCION / UI / FRAUD / MISREP', targetStepId: 'cv-voidable', tone: 'neutral' },
          { label: 'MINOR / SEC. 20 / SECS. 23–30', targetStepId: 'cv-void', tone: 'negative' }
        ]
      },
      { id: 'cv-valid', shape: 'outcome', title: 'Valid & Enforceable Contract (Sec. 10)', statutoryRef: 'Sec. 10 ICA', description: 'Enforceable via Damages (73–74) or Specific Relief Act.' },
      { id: 'cv-voidable', shape: 'outcome', title: 'Voidable Contract (Secs. 19 & 19A)', statutoryRef: 'Secs. 19, 19A & 64 ICA', description: 'Aggrieved party may affirm or rescind with Sec. 64 restitution.' },
      { id: 'cv-void', shape: 'terminator', title: 'Void Agreement (Sec. 2(g))', statutoryRef: 'Secs. 2(g), 11, 20, 23–30, 65 ICA', description: 'Unenforceable ab initio (check Sec. 65 restitution except minor u/Mohori Bibee).' }
    ]
  },
  {
    id: 'ica-fc-frustration',
    title: '2. Discharge & Frustration Flowchart (Secs. 37–67 ICA)',
    subtitle: 'Performance · Novation (62) · Supervening Impossibility (56) vs Commercial Hardship',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'fr-1',
        shape: 'decision',
        title: 'Did a Force Majeure Clause Govern (Sec. 32) or Unforeseen Event Destroy Contract Root (Sec. 56)?',
        statutoryRef: 'Secs. 32 & 56 ICA · Satyabrata Ghose · Energy Watchdog',
        description: 'Mere price rise or commercial difficulty is NOT frustration.',
        branches: [
          { label: 'CONTRACT ROOT DESTROYED → FRUSTRATED (SEC. 56)', targetStepId: 'fr-yes', tone: 'positive' },
          { label: 'COMMERCIAL HARDSHIP / SELF-INDUCED → NO FRUSTRATION', targetStepId: 'fr-no', tone: 'negative' }
        ]
      },
      { id: 'fr-yes', shape: 'outcome', title: 'Contract Void u/s 56 — Mutual Restitution u/s 65', statutoryRef: 'Secs. 56 & 65 ICA', description: 'Parties discharged from future performance; benefits received must be restored.' },
      { id: 'fr-no', shape: 'outcome', title: 'Contract Subsists — Refusal Constitutes Breach (Secs. 73–74)', statutoryRef: 'Secs. 37, 73–74 ICA', description: 'Defaulting party liable for damages.' }
    ]
  },
  {
    id: 'ica-fc-damages',
    title: '3. Damages Assessment Flowchart (Secs. 73 & 74 ICA)',
    subtitle: 'Hadley v. Baxendale · Fateh Chand · ONGC v. Saw Pipes · Kailash Nath',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'dm-1',
        shape: 'decision',
        title: 'Does Contract Stipulate a Liquidated Sum / Earnest Forfeiture?',
        statutoryRef: 'Sec. 73 vs Sec. 74 ICA',
        description: 'Route to unliquidated (73) or stipulated-ceiling (74) standard.',
        branches: [
          { label: 'NO SUM NAMED → SEC. 73 (HADLEY 2 LIMBS)', targetStepId: 'dm-73', tone: 'positive' },
          { label: 'SUM NAMED → SEC. 74 (REASONABLE ≤ NAMED SUM)', targetStepId: 'dm-74', tone: 'neutral' }
        ]
      },
      { id: 'dm-73', shape: 'outcome', title: 'Award Ordinary + Contemplated Special Loss (No Remote Loss; Mitigation Mandatory)', statutoryRef: 'Sec. 73 ICA · Hadley v. Baxendale', description: 'Compensatory restoration to expected position.' },
      { id: 'dm-74', shape: 'outcome', title: 'Award Reasonable Compensation ≤ Ceiling (Prove Loss Unless Impossible: Kailash Nath / Saw Pipes)', statutoryRef: 'Sec. 74 ICA · Fateh Chand · Kailash Nath', description: 'No windfall profit permitted without actual legal injury.' }
    ]
  },
  {
    id: 'ica-fc-guarantee',
    title: '4. Surety Liability & Discharge Flowchart (Secs. 126–147 ICA)',
    subtitle: 'Co-extensive Liability (128) · Variance (133) · Subrogation (140)',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'gu-1',
        shape: 'decision',
        title: 'Has Creditor Varied Terms (133), Released Debtor (134) or Impaired Security (141) Without Surety Consent?',
        statutoryRef: 'Secs. 128, 133–141 ICA · Bank of Bihar',
        description: 'Check statutory discharge events vs mere forbearance (137 — does NOT discharge!).',
        branches: [
          { label: 'YES — SURETY DISCHARGED', targetStepId: 'gu-dis', tone: 'positive' },
          { label: 'NO — CO-EXTENSIVE LIABILITY (128)', targetStepId: 'gu-liab', tone: 'negative' }
        ]
      },
      { id: 'gu-dis', shape: 'outcome', title: 'Surety Discharged (Pro Tanto u/s 141 for Lost Security)', statutoryRef: 'Secs. 133–141 ICA', description: 'Surety relieved of further liability.' },
      { id: 'gu-liab', shape: 'outcome', title: 'Creditor May Sue Surety Directly (128) → Surety Gets Subrogation (140) & Indemnity (145)', statutoryRef: 'Secs. 128, 140, 145 ICA', description: 'Upon paying debt, surety steps into creditor\'s shoes.' }
    ]
  },
  {
    id: 'ica-fc-restraint',
    title: '5. Restraint of Trade & Non-Compete Check (Sec. 27 ICA)',
    subtitle: 'During Employment (Valid) vs Post-Employment (Void) vs Sale of Goodwill',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'rt-1',
        shape: 'decision',
        title: 'Does Restraint Operate DURING Employment or AFTER Termination / Goodwill Sale?',
        statutoryRef: 'Sec. 27 ICA · Niranjan Shankar Golikari (1967)',
        description: 'Indian Sec. 27 voids all post-employment non-competes regardless of reasonableness.',
        branches: [
          { label: 'DURING SERVICE / GOODWILL SALE EXCEPTION', targetStepId: 'rt-val', tone: 'positive' },
          { label: 'POST-EMPLOYMENT NON-COMPETE', targetStepId: 'rt-void', tone: 'negative' }
        ]
      },
      { id: 'rt-val', shape: 'outcome', title: 'Valid & Enforceable (Injunction u/s 42 SRA Possible)', statutoryRef: 'Sec. 27 Exception · Sec. 42 SRA', description: 'Court may enforce negative covenant during subsisting service.' },
      { id: 'rt-void', shape: 'terminator', title: 'VOID u/s 27 ICA (Confidentiality/Trade-Secret Protection Still Available)', statutoryRef: 'Sec. 27 ICA', description: 'Former employee cannot be barred from lawful trade, though misuse of confidential data can be restrained.' }
    ]
  },
  {
    id: 'ica-fc-postal',
    title: '6. Communication & Territorial Jurisdiction Flowchart (Sec. 4 ICA + Sec. 20 CPC)',
    subtitle: 'Postal Rule vs Instantaneous Telephone/Email Rule (Bhagwandas Kedia 1966)',
    verificationStatus: 'Verified',
    sourceUrl: CONTRACT_URL,
    steps: [
      {
        id: 'ps-1',
        shape: 'decision',
        title: 'Mode of Acceptance: Post/Courier or Instantaneous (Phone/Email/Video)?',
        statutoryRef: 'Sec. 4 ICA · Sec. 20(c) CPC · Bhagwandas Kedia (1966)',
        description: 'Determines exact place where contract is made & cause of action arises.',
        branches: [
          { label: 'POSTAL → COMPLETE WHERE POSTED (AGAINST PROPOSER)', targetStepId: 'ps-post', tone: 'neutral' },
          { label: 'INSTANTANEOUS → COMPLETE WHERE HEARD/RECEIVED', targetStepId: 'ps-inst', tone: 'positive' }
        ]
      },
      { id: 'ps-post', shape: 'outcome', title: 'Postal Rule u/s 4 Applies (Proposer Bound on Posting; Acceptor Bound on Receipt)', statutoryRef: 'Secs. 4 & 5 ICA', description: 'Proposer can revoke before posting; acceptor can revoke before letter reaches proposer.' },
      { id: 'ps-inst', shape: 'outcome', title: 'Contract Concluded at Proposer\'s Place Where Acceptance Heard/Received (Sec. 20 CPC Forum)', statutoryRef: 'Bhagwandas Kedia (1966) · Sec. 20(c) CPC', description: 'Civil Court at proposer\'s location has territorial jurisdiction.' }
    ]
  }
];

export const CONTRACT_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'ica-dt-1',
    title: 'Judge Scenario 1: Minor Misrepresents Age to Borrow Money — Can Lender Recover?',
    materialFacts:
      '17-year-old fraudulently shows forged ID stating age 19, borrows ₹2 lakh under promissory note, and spends it. Upon turning 18, he signs a fresh ratification letter. Lender sues.',
    legalIssue: 'Can lender enforce the minor\'s contract, the post-majority ratification, or claim restitution?',
    applicableProvision: 'Secs. 11, 65 & 68 ICA · Sec. 33 SRA 1963 · Mohori Bibee (1903)',
    statutorySourceUrl: CONTRACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Minor\'s agreement is VOID AB INITIO u/s 11 (Mohori Bibee)',
      'A void agreement CANNOT be ratified upon attaining majority without fresh consideration',
      'No estoppel against a minor pleading minority; Sec. 68 applies ONLY to necessaries (estate liability only)',
      'Sec. 33(2)(b) SRA allows court to direct minor-defendant to restore traceable benefit/estate enrichment'
    ],
    burdenOfProof: 'Lender must prove either necessaries u/s 68 or traceable estate benefit u/s 33 SRA.',
    evidenceRequired: ['Birth/school age proof', 'Evidence of whether funds bought necessaries or remain traceable'],
    availableDefences: ['Absolute bar of Sec. 11 ICA'],
    exceptions: ['Necessaries supplied to minor reimbursable strictly from minor\'s estate u/s 68'],
    judicialInterpretation: 'Mohori Bibee (1903 PC) & Khan Gul v. Lakha Singh (1928) shaped Sec. 33 SRA equitable restoration.',
    possibleFindings: [
      { condition: 'Money spent on non-necessaries with no traceable asset', finding: 'Contract & ratification VOID', consequenceAndRemedy: 'Dismiss suit on promissory note; no personal decree against minor.' },
      { condition: 'Traceable benefit remains in minor\'s estate', finding: 'Equitable restoration u/s 33 SRA', consequenceAndRemedy: 'Direct restoration strictly to extent minor\'s estate benefited.' }
    ]
  },
  {
    id: 'ica-dt-2',
    title: 'Judge Scenario 2: Forfeiture of Earnest Money Without Proving Loss (Sec. 74)',
    materialFacts:
      'Buyer pays ₹5 lakh earnest money for a Chennai plot, defaults on balance, and seller forfeits the entire ₹5 lakh. Seller resells the plot 2 months later at ₹8 lakh HIGHER price. Buyer sues for refund.',
    legalIssue: 'Can seller retain ₹5 lakh earnest money u/s 74 when seller actually made a profit on resale?',
    applicableProvision: 'Sec. 74 Indian Contract Act, 1872 · Fateh Chand (1963) · Kailash Nath (2015)',
    statutorySourceUrl: CONTRACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 74 permits ONLY reasonable compensation not exceeding named sum',
      'Where actual loss can be quantified and NO loss was suffered (resale at higher price), forfeiture is unlawful (Kailash Nath Associates v. DDA 2015)'
    ],
    burdenOfProof: 'Seller must prove actual loss suffered due to buyer\'s breach.',
    evidenceRequired: ['Sale agreement & forfeiture clause', 'Subsequent resale deed showing higher price'],
    availableDefences: ['Nominal genuine administrative expenses proved by seller may be deducted'],
    exceptions: ['Only where loss is impossible to prove (public infrastructure delay — Saw Pipes) is proof of actual loss relaxed'],
    judicialInterpretation: 'Kailash Nath (2015) harmonised Fateh Chand & ONGC v. Saw Pipes.',
    possibleFindings: [
      { condition: 'Resale fetched higher price & zero actual loss proved', finding: 'Forfeiture violates Sec. 74', consequenceAndRemedy: 'Decree refund of earnest money (less proved actual incidental costs) with reasonable interest.' }
    ]
  },
  {
    id: 'ica-dt-3',
    title: 'Judge Scenario 3: Price Surge Claimed as Frustration (Sec. 56 vs Sec. 32)',
    materialFacts:
      'Supplier contracts to deliver steel at fixed price. Global raw-material prices jump 40%. Supplier refuses delivery pleading frustration u/s 56 ICA.',
    legalIssue: 'Does a 40% cost surge frustrate a fixed-price commercial contract u/s 56?',
    applicableProvision: 'Secs. 32, 56 & 73 ICA · Satyabrata Ghose · Energy Watchdog',
    statutorySourceUrl: CONTRACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 56 requires supervening impossibility/illegality destroying contract foundation',
      'Mere onerousness, price escalation, or loss of profit NEVER amounts to frustration (Energy Watchdog 2017)'
    ],
    burdenOfProof: 'Party invoking Sec. 56 must prove fundamental impossibility, not mere economic hardship.',
    evidenceRequired: ['Contract pricing & force majeure clause', 'Market rate evidence for Sec. 73 difference damages'],
    availableDefences: ['Express price-escalation or force majeure clause u/s 32 (if present)'],
    exceptions: ['Supervening statutory ban on steel supply WOULD frustrate u/s 56'],
    judicialInterpretation: 'Energy Watchdog (2017) & Satyabrata Ghose (1954) draw a bright line against commercial-hardship excuses.',
    possibleFindings: [
      { condition: 'Only price surge proved; no statutory ban or escalation clause', finding: 'No frustration — Supplier in Breach', consequenceAndRemedy: 'Award Sec. 73 market-contract price difference damages to buyer.' }
    ]
  },
  {
    id: 'ica-dt-4',
    title: 'Judge Scenario 4: Creditor Releases Principal Debtor Without Surety Consent (Sec. 134)',
    materialFacts:
      'Bank sues Guarantor u/s 128 after entering into a private compromise releasing Principal Debtor from half the debt without informing Guarantor.',
    legalIssue: 'Is Guarantor still liable for the compromised balance?',
    applicableProvision: 'Secs. 128, 133, 134 & 135 ICA',
    statutorySourceUrl: CONTRACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 134: Any contract between creditor and principal debtor releasing debtor automatically discharges surety',
      'Sec. 135: Composition/time extension without surety consent discharges surety'
    ],
    burdenOfProof: 'Guarantor proves unconsented release/composition between Bank and Principal Debtor.',
    evidenceRequired: ['Guarantee deed', 'Compromise/release agreement without surety\'s signature'],
    availableDefences: ['Express waiver clause in guarantee deed permitting variation/composition (verify contract text)'],
    exceptions: ['Mere forbearance to sue debtor u/s 137 does NOT discharge surety'],
    judicialInterpretation: 'Statutory discharge protections u/s 133–135 protect surety\'s subrogation right u/s 140.',
    possibleFindings: [
      { condition: 'Unconsented release/composition proved without waiver clause', finding: 'Surety Discharged u/s 134–135', consequenceAndRemedy: 'Dismiss recovery claim against Guarantor.' }
    ]
  },
  {
    id: 'ica-dt-5',
    title: 'Judge Scenario 5: Telephone Acceptance & Territorial Jurisdiction (Sec. 4 ICA + Sec. 20 CPC)',
    materialFacts:
      'Chennai seller makes telephone offer to Bengaluru buyer; buyer speaks acceptance on phone from Bengaluru, heard by seller in Chennai. Dispute arises; seller files suit in Chennai Civil Court.',
    legalIssue: 'Does Chennai Civil Court have territorial jurisdiction u/s 20(c) CPC?',
    applicableProvision: 'Sec. 4 ICA · Sec. 20(c) CPC · Bhagwandas Goverdhandas Kedia (1966)',
    statutorySourceUrl: CONTRACT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'In instantaneous telephone contracts, acceptance is complete where it is HEARD by proposer (Chennai)',
      'Therefore contract was made in Chennai → part of cause of action arose in Chennai u/s 20(c) CPC'
    ],
    burdenOfProof: 'Plaintiff pleads and proves telephone acceptance was received in Chennai.',
    evidenceRequired: ['Call records / confirmatory correspondence'],
    availableDefences: ['Exclusive jurisdiction clause conferring jurisdiction solely on Bengaluru courts (valid if Bengaluru also has part cause of action — ABC Laminart 1989)'],
    exceptions: ['If acceptance was sent by POST from Bengaluru, postal rule u/s 4 makes contract at Bengaluru (posting place)!'],
    judicialInterpretation: 'Bhagwandas Kedia (1966) cleanly distinguishes postal vs instantaneous communication.',
    possibleFindings: [
      { condition: 'Telephone acceptance heard in Chennai & no exclusive Bengaluru clause', finding: 'Chennai Civil Court has territorial jurisdiction u/s 20(c) CPC', consequenceAndRemedy: 'Overrule jurisdictional objection and proceed to trial.' }
    ]
  }
];

export const CONTRACT_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-ica-sra',
    fromSubjectId: 'contract',
    fromNodeId: 'ica-h-breach',
    fromLabel: 'Valid Contract, Breach & Damages (Secs. 10, 73–74 ICA)',
    relation: 'remedy_for',
    toSubjectId: 'sra',
    toNodeId: 'sra-c-sp',
    toLabel: 'Specific Performance, Rescission & Injunction (Secs. 10–30, 42 SRA)',
    legalExplanation:
      'A valid enforceable contract under ICA Sec. 10 is the mandatory foundation for Specific Performance (SRA Sec. 10), Rescission (SRA Sec. 27) and Negative Covenant Injunction (SRA Sec. 42).',
    sourceReference: 'Secs. 10, 27, 73–74 ICA r/w Secs. 10, 27, 42 SRA 1963'
  },
  {
    id: 'edge-ica-tpa',
    fromSubjectId: 'contract',
    fromNodeId: 'ica-c-capacity',
    fromLabel: 'Competency to Contract (Sec. 11 ICA) & Agreement to Sell',
    relation: 'depends_on',
    toSubjectId: 'tpa',
    toNodeId: 'tpa-d-sale',
    toLabel: 'TPA Competency (Sec. 7 TPA), Sale (Sec. 54) & Part Performance (Sec. 53A)',
    legalExplanation:
      'Sec. 7 TPA directly incorporates Sec. 11 ICA competency to contract for every property transfer; agreement to sell creates only contractual rights (not ownership u/s 54 TPA).',
    sourceReference: 'Sec. 11 ICA r/w Secs. 4, 7 & 54 TPA 1882'
  },
  {
    id: 'edge-ica-ni',
    fromSubjectId: 'contract',
    fromNodeId: 'ica-b-consideration',
    fromLabel: 'Consideration (Sec. 2(d)) & Minor Capacity (Sec. 11 ICA)',
    relation: 'compared_with',
    toSubjectId: 'ni-act',
    toNodeId: 'ni-e-presumptions',
    toLabel: 'NI Act Sec. 118 Presumption of Consideration & Sec. 26 Minor Negotiation',
    legalExplanation:
      'Unlike ordinary contracts where plaintiff proves consideration, NI Act Sec. 118 presumes consideration for negotiable instruments; NI Act Sec. 26 lets a minor bind all other parties except himself.',
    sourceReference: 'Secs. 2(d), 11 ICA vs Secs. 26 & 118 NI Act 1881'
  },
  {
    id: 'edge-ica-lim',
    fromSubjectId: 'contract',
    fromNodeId: 'ica-b-consideration',
    fromLabel: 'Time-Barred Debt Promise (Sec. 25(3) ICA) vs Acknowledgment (Sec. 18 Limitation)',
    relation: 'compared_with',
    toSubjectId: 'limitation',
    toNodeId: 'lim-b-computation',
    toLabel: 'Limitation Act Sec. 18 Acknowledgment (Before Expiry!) & Art. 55 (3-Yr Breach)',
    legalExplanation:
      'CRITICAL DISTINCTION: Sec. 18 Limitation acknowledgment MUST be made BEFORE expiry; Sec. 25(3) ICA written signed promise revives a debt AFTER limitation has already expired!',
    sourceReference: 'Sec. 25(3) ICA vs Sec. 18 & Art. 55 Limitation Act 1963'
  },
  {
    id: 'edge-ica-cpc',
    fromSubjectId: 'contract',
    fromNodeId: 'ica-a-formation',
    fromLabel: 'Place of Contract Formation (Sec. 4 ICA · Bhagwandas Kedia)',
    relation: 'procedure_under',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-root',
    toLabel: 'CPC Sec. 20(c) Territorial Jurisdiction & O.XXXVII Summary Suits',
    legalExplanation:
      'Determining where acceptance is complete u/s 4 ICA fixes territorial jurisdiction u/s 20(c) CPC; written liquidated-debt contracts qualify for O.XXXVII CPC Summary Suits.',
    sourceReference: 'Sec. 4 ICA · Sec. 20(c) & O.XXXVII CPC'
  }
];

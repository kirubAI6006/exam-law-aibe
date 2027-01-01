import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { CONST_URL } from './constitutionMindMaps';

export const CONSTITUTION_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'const-writ-flow',
    title: '1. Writ Jurisdiction Comparative Flowchart (Art. 32 vs Art. 226 & 5 Writs)',
    subtitle: 'Selecting between Habeas Corpus, Mandamus, Prohibition, Certiorari & Quo Warranto',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'cw-1', shape: 'terminator', title: 'START: Constitutional or Legal Right Infringed', statutoryRef: 'Articles 12, 32, 226', description: 'Identify whether infringement is by "State" (Art. 12) or unlawful detention (private/public).', nextStepId: 'cw-2' },
      { id: 'cw-2', shape: 'decision', title: 'Is a Fundamental Right (Part III) Infringed?', statutoryRef: 'Art. 32 (SC) vs Art. 226 (HC)', description: 'Art. 32 is strictly for Part III FRs; Art. 226 covers BOTH FRs and "any other purpose" (statutory/legal rights).', branches: [{ label: 'YES (FR) → SC (Art. 32) OR HC (Art. 226)', targetStepId: 'cw-3', tone: 'positive' }, { label: 'NO (Legal Right Only) → HC ONLY (Art. 226)', targetStepId: 'cw-3', tone: 'neutral' }] },
      { id: 'cw-3', shape: 'decision', title: 'Identify Nature of Grievance → Choose Exact Writ', statutoryRef: '5 Prerogative Writs', description: 'Match factual problem to exact writ conditions.', branches: [{ label: 'Unlawful Detention → HABEAS CORPUS (Public/Private)', targetStepId: 'cw-4', tone: 'positive' }, { label: 'Refusal of Public Duty → MANDAMUS (Not vs Pres./Gov.)', targetStepId: 'cw-4', tone: 'positive' }, { label: 'Pending Excess Jurisdiction → PROHIBITION', targetStepId: 'cw-4', tone: 'neutral' }, { label: 'Quash Completed Illegal Order → CERTIORARI', targetStepId: 'cw-4', tone: 'neutral' }, { label: 'Usurpation of Public Office → QUO WARRANTO', targetStepId: 'cw-4', tone: 'neutral' }] },
      { id: 'cw-4', shape: 'outcome', title: 'END: Writ Relief & Judicial Review', statutoryRef: 'Whirlpool Corp. (1998) · L. Chandra Kumar (1997)', description: 'Alternative remedy does NOT bar writ when FR violated, natural justice breached, or authority lacks jurisdiction.' }
    ]
  },
  {
    id: 'const-art368-flow',
    title: '2. Constitutional Amendment Procedure Flowchart (Article 368)',
    subtitle: 'Introduction → Special Majority → Federal Ratification → Mandatory Assent → Basic Structure Review',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'ca-1', shape: 'terminator', title: 'START: Introduction in Either House of Parliament', statutoryRef: 'Art. 368(2)', description: 'Can be introduced by Minister or Private Member in Lok Sabha or Rajya Sabha; NO prior Presidential recommendation needed.', nextStepId: 'ca-2' },
      { id: 'ca-2', shape: 'process', title: 'Special Majority in EACH House Separately', statutoryRef: 'Art. 368(2)', description: 'Requires majority of TOTAL membership + ≥ 2/3rd of members present & voting. NO Joint Sitting u/A 108 allowed!', nextStepId: 'ca-3' },
      { id: 'ca-3', shape: 'decision', title: 'Does Bill Amend Entrenched Federal Provisions (Art. 368(2) Proviso)?', statutoryRef: 'Presidential Election, 7th Sch., SC/HC, Art. 368 itself', description: 'Check if Bill affects Union-State federal balance.', branches: [{ label: 'YES → Ratification by ≥ ½ State Legislatures (Simple Majority)', targetStepId: 'ca-4', tone: 'neutral' }, { label: 'NO → Straight to President for Assent', targetStepId: 'ca-4', tone: 'positive' }] },
      { id: 'ca-4', shape: 'outcome', title: 'END: Mandatory Presidential Assent & Basic Structure Test', statutoryRef: '24th Amend. (1971) · Kesavananda Bharati (1973)', description: 'President MUST give assent (cannot withhold/return). Enacted Amendment remains subject to Basic Structure Judicial Review.' }
    ]
  },
  {
    id: 'const-bills-flow',
    title: '3. Ordinary Bill vs Money Bill & Joint Sitting Flowchart',
    subtitle: 'Arts. 107–111: Speaker Certification, Rajya Sabha 14-Day Cap & Presidential Assent',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'cb-1', shape: 'decision', title: 'Is the Bill Certified as a "Money Bill" u/A 110?', statutoryRef: 'Art. 110(3) — Speaker’s Decision Final', description: 'Deals exclusively with taxation, borrowing, Consolidated/Contingency Fund.', branches: [{ label: 'YES (Money Bill) → Lok Sabha ONLY + Prior Pres. Rec.', targetStepId: 'cb-money', tone: 'positive' }, { label: 'NO (Ordinary Bill) → Either House of Parliament', targetStepId: 'cb-ord', tone: 'neutral' }] },
      { id: 'cb-money', shape: 'document', title: 'Money Bill Path: Rajya Sabha 14-Day Limit', statutoryRef: 'Art. 109', timeLimit: '14 Days Max', description: 'RS cannot amend/reject; can only recommend within 14 days (LS may accept/reject). NO Joint Sitting!', nextStepId: 'cb-assent' },
      { id: 'cb-ord', shape: 'process', title: 'Ordinary Bill Path: Both Houses & Deadlock', statutoryRef: 'Arts. 107–108', description: 'If deadlock > 6 months or rejection/disagreement → President may summon Joint Sitting u/A 108 (presided by LS Speaker).', nextStepId: 'cb-assent' },
      { id: 'cb-assent', shape: 'outcome', title: 'END: Presidential Assent u/A 111', statutoryRef: 'Art. 111', description: 'President may Assent, Withhold (Absolute/Pocket), or Return ONCE (Ordinary Bill only — CANNOT return a Money Bill!).' }
    ]
  },
  {
    id: 'const-pres-judge-flow',
    title: '4. President Impeachment (Art. 61) & SC/HC Judge Removal (Art. 124(4))',
    subtitle: 'High Constitutional Thresholds Protecting Executive & Judicial Independence',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'cp-1', shape: 'decision', title: 'Select Constitutional Removal Process', statutoryRef: 'Art. 61 (President) vs Art. 124(4) / 217 (Judges)', description: 'Compare exact grounds & majority thresholds.', branches: [{ label: 'PRESIDENT → Sole Ground: "Violation of Constitution"', targetStepId: 'cp-pres', tone: 'neutral' }, { label: 'SC/HC JUDGE → "Proved Misbehaviour or Incapacity"', targetStepId: 'cp-judge', tone: 'neutral' }] },
      { id: 'cp-pres', shape: 'process', title: 'Impeachment of President (Art. 61)', statutoryRef: 'Art. 61 (Quasi-Judicial)', timeLimit: '14 Days Notice', description: 'Signed by 1/4th of initiating House → Passed by 2/3rd of TOTAL membership of BOTH Houses (nominated MPs participate; MLAs do NOT!).' },
      { id: 'cp-judge', shape: 'outcome', title: 'Removal of Judge (Art. 124(4) + Judges Inquiry Act 1968)', statutoryRef: '100 LS or 50 RS MPs', description: '3-member Inquiry Committee finds guilt → Special Majority (majority of total + 2/3rd present & voting) in BOTH Houses in SAME session → President’s removal order.' }
    ]
  },
  {
    id: 'const-ordinance-flow',
    title: '5. Ordinance-Making Power Flowchart (Art. 123 President / Art. 213 Governor)',
    subtitle: 'Immediate Action When Legislature Not in Session · 6-Week Lapse & Bar on Re-Promulgation',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'co-1', shape: 'decision', title: 'Are Both Houses (or Either House) Not in Session?', statutoryRef: 'Art. 123(1) / Art. 213(1)', description: 'Executive satisfied circumstances require immediate legislative action (co-extensive with legislative competence).', branches: [{ label: 'NO (Both in Session) → Ordinance VOID', targetStepId: 'co-void', tone: 'negative' }, { label: 'YES → Promulgate Ordinance (Same Force as Act)', targetStepId: 'co-2', tone: 'positive' }] },
      { id: 'co-void', shape: 'exception', title: 'Invalid Exercise of Ordinance Power', statutoryRef: 'Art. 123 / 213', description: 'Ordinance cannot be promulgated when both Houses are in session, nor re-promulgated mechanically (D.C. Wadhwa 1987; Krishna Kumar Singh 2017).' },
      { id: 'co-2', shape: 'outcome', title: 'END: Lay Before Legislature → Lapses in 6 Weeks', statutoryRef: 'Art. 123(2) · Max Life 6 Months + 6 Weeks', timeLimit: '6 Weeks from Reassembly', description: 'Must be approved within 6 weeks of reassembly or ceases to operate (earlier if disapproved/withdrawn). Governor requires President’s instruction u/A 213(1) Proviso for reserved matters.' }
    ]
  },
  {
    id: 'const-emergency-flow',
    title: '6. Three Emergencies Comparative Flowchart (Arts. 352, 356, 360)',
    subtitle: 'Proclamation → Parliamentary Approval Deadlines → Judicial Review & FR Impact',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'ce-1', shape: 'decision', title: 'Select Type of Constitutional Emergency (Part XVIII)', statutoryRef: 'Articles 352, 356, 360', description: 'Each emergency has distinct grounds, approval windows, and majority thresholds.', branches: [{ label: 'Art. 352 National (War/Ext. Aggression/Armed Rebellion)', targetStepId: 'ce-352', tone: 'negative' }, { label: 'Art. 356 State (Failure of Constitutional Machinery)', targetStepId: 'ce-356', tone: 'neutral' }, { label: 'Art. 360 Financial (Threat to Financial Stability)', targetStepId: 'ce-360', tone: 'neutral' }] },
      { id: 'ce-352', shape: 'process', title: 'National Emergency (Art. 352 — 44th Amend. Safeguards)', statutoryRef: 'Written Cabinet Advice · 1 Month Special Majority', timeLimit: '1 Month (6m renewals)', description: 'Art. 19 auto-suspended ONLY on War/External Aggression (NOT Armed Rebellion, Art. 358). Arts. 20 & 21 NEVER suspended (Art. 359).' },
      { id: 'ce-356', shape: 'process', title: 'President’s Rule (Art. 356 — S.R. Bommai Rules)', statutoryRef: '2 Months Simple Majority · Max 3 Yrs', timeLimit: '2 Months (6m renewals)', description: 'Assembly NOT dissolved before Parliamentary approval; Floor Test mandatory; proclamation fully justiciable.' },
      { id: 'ce-360', shape: 'outcome', title: 'Financial Emergency (Art. 360 — Never Proclaimed)', statutoryRef: '2 Months Simple Majority · Indefinite Until Revoked', description: 'Union may direct reduction of salaries (including SC/HC judges) and reservation of State Money Bills.' }
    ]
  },
  {
    id: 'const-centre-state-flow',
    title: '7. Centre-State Legislative Conflict & Repugnancy Flowchart (Arts. 246 & 254)',
    subtitle: 'List Identification → Pith & Substance → Concurrent List Repugnancy → Presidential Assent',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'cs-1', shape: 'process', title: 'Apply Doctrine of Pith & Substance (True Character)', statutoryRef: 'Art. 246 & Seventh Schedule', description: 'Identify whether impugned law falls in List I (Union), List II (State), List III (Concurrent), or Residuary (Art. 248 → Union).', nextStepId: 'cs-2' },
      { id: 'cs-2', shape: 'decision', title: 'Is Conflict Between Union & State Law in Concurrent List (List III)?', statutoryRef: 'Article 254(1) & (2)', description: 'Repugnancy u/A 254 applies ONLY to List III conflicts.', branches: [{ label: 'YES → Check Presidential Assent u/A 254(2)', targetStepId: 'cs-3', tone: 'neutral' }, { label: 'NO (List I vs II) → Apply Pith & Substance / Colourable Test', targetStepId: 'cs-3', tone: 'positive' }] },
      { id: 'cs-3', shape: 'outcome', title: 'END: Union Prevails Unless State Law Got Art. 254(2) Assent', statutoryRef: 'Art. 254(2) Proviso', description: 'State law with Presidential assent prevails IN THAT STATE, but Parliament can still override it later by enacting a subsequent law (Art. 254(2) Proviso).' }
    ]
  },
  {
    id: 'const-antidefection-flow',
    title: '8. Anti-Defection Proceedings Flowchart (Tenth Schedule)',
    subtitle: 'Disqualification Grounds → Merger Exception (2/3rd) → Speaker Decision → Judicial Review',
    verificationStatus: 'Verified',
    sourceUrl: CONST_URL,
    steps: [
      { id: 'cad-1', shape: 'decision', title: 'Did Member Voluntarily Give Up Membership or Defy Whip?', statutoryRef: 'Tenth Schedule Para 2 (52nd Amend. 1985)', description: 'Also covers Independent joining party or Nominated member joining party after 6 months.', branches: [{ label: 'NO → No Disqualification', targetStepId: 'cad-3', tone: 'positive' }, { label: 'YES → Check 2/3rd Merger Exception (Para 4)', targetStepId: 'cad-2', tone: 'negative' }] },
      { id: 'cad-2', shape: 'decision', title: 'Does Valid Merger of ≥ 2/3rd Legislature Party Apply?', statutoryRef: 'Para 4 (91st Amend. 2003 deleted 1/3rd Split)', description: 'Split defence (Para 3) was abolished by 91st Amendment; only 2/3rd merger survives.', branches: [{ label: 'YES (≥2/3rd Merger) → Protected', targetStepId: 'cad-3', tone: 'positive' }, { label: 'NO → Speaker/Chairman Disqualifies', targetStepId: 'cad-3', tone: 'negative' }] },
      { id: 'cad-3', shape: 'outcome', title: 'END: Presiding Officer’s Order Subject to Judicial Review', statutoryRef: 'Kihoto Hollohan (1992) · Keisham Meghachandra (2020)', description: 'Speaker acts as Tribunal; decision open to Art. 226/136 review (mala fides/perversity) and must be decided within reasonable time (ordinarily 3 months).' }
    ]
  }
];

export const CONSTITUTION_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'const-dt-art14',
    title: 'A. Equality Challenge Decision Tree (Article 14)',
    materialFacts: 'A State recruitment rule grants age relaxation exclusively to candidates from government-run colleges while excluding identically qualified candidates from aided colleges.',
    legalIssue: 'Whether the exclusion violates Article 14 under Reasonable Classification or Manifest Arbitrariness.',
    applicableProvision: 'Article 14 r/w Articles 12 & 13(2) Constitution of India',
    statutorySourceUrl: CONST_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Respondent is "State" u/A 12', '2. Twin Test: Intelligible Differentia + Rational Nexus with statute object (Anwar Ali Sarkar)', '3. Non-Arbitrariness / Manifest Arbitrariness test (E.P. Royappa; Shayara Bano)'],
    burdenOfProof: 'Initial presumption of constitutionality lies on petitioner; once prima facie discrimination shown, State must prove rational nexus.',
    evidenceRequired: ['Impugned recruitment rule & statement of objects', 'Comparative data showing similarity of excluded group'],
    availableDefences: ['Empirical data proving distinct institutional disadvantage justifying classification'],
    exceptions: ['Protective discrimination authorized under Art. 15(3)–(6) or Art. 16(4)–(6)'],
    judicialInterpretation: 'State of West Bengal v. Anwar Ali Sarkar (1952) & E.P. Royappa (1974): Both traditional classification test and modern non-arbitrariness test operate concurrently.',
    possibleFindings: [
      { condition: 'No rational nexus between college ownership and job merit', finding: 'Rule violates Article 14.', consequenceAndRemedy: 'Strike down discriminatory clause (Severability u/A 13(2)) and issue Mandamus.' },
      { condition: 'Valid empirical nexus with legitimate public policy', finding: 'Reasonable classification upheld.', consequenceAndRemedy: 'Dismiss writ petition.' }
    ]
  },
  {
    id: 'const-dt-art21',
    title: 'B. Personal Liberty & Privacy Challenge Decision Tree (Article 21)',
    materialFacts: 'State issues an executive circular mandating biometric tracking of citizens for availing a public subsidy without enacting a parent statute.',
    legalIssue: 'Whether an executive order without legislative backing can restrict Fundamental Right to Privacy under Article 21.',
    applicableProvision: 'Articles 14, 19, 21 & 13(2) Constitution of India',
    statutorySourceUrl: CONST_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Legality (valid enacted law)', '2. Legitimate State Aim', '3. Proportionality (least intrusive means)', '4. Procedural Safeguards'],
    burdenOfProof: 'Once prima facie Art. 21 infringement is shown, burden shifts to State to satisfy all 4 proportionality prongs.',
    evidenceRequired: ['Text of impugned order/statute', 'Evidence of necessity and less intrusive alternatives'],
    availableDefences: ['Compelling public interest backed by enacted statute'],
    exceptions: ['Fair, just, reasonable and proportionate statutory restriction'],
    judicialInterpretation: 'Maneka Gandhi (1978) & K.S. Puttaswamy (2017, 9-Judge Bench): Executive circular alone fails Prong 1 (Legality) immediately.',
    possibleFindings: [
      { condition: 'No enacted statute authorizes the restriction', finding: 'Fails Prong 1 (Legality) under Art. 21.', consequenceAndRemedy: 'Quash executive circular under Art. 21 r/w Art. 13(2).' },
      { condition: 'Valid statute satisfies aim, necessity & proportionality', finding: 'Restriction upheld.', consequenceAndRemedy: 'Dismiss challenge with safeguard compliance directions.' }
    ]
  },
  {
    id: 'const-dt-competence',
    title: 'C. Legislative Competence & Repugnancy Decision Tree (Arts. 246 & 254)',
    materialFacts: 'State Legislature enacts a law regulating local money-lending that incidentally touches upon promissory notes (Union List Entry 46) and prescribes different penalties from a Central Act.',
    legalIssue: 'Whether the State Act is ultra vires for lacking competence under Art. 246 or void for repugnancy under Art. 254.',
    applicableProvision: 'Articles 246, 248, 254 & Seventh Schedule',
    statutorySourceUrl: CONST_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Determine true nature & character (Pith & Substance)', '2. Map dominant subject to List I, II, or III', '3. Check Colourable Legislation', '4. If List III conflict, test Art. 254 Repugnancy & Art. 254(2) Presidential Assent'],
    burdenOfProof: 'Challenger bears burden to rebut presumption of legislative competence.',
    evidenceRequired: ['Whole text & preamble of State and Central enactments', 'Record of Presidential assent u/A 254(2) if any'],
    availableDefences: ['Incidental encroachment on Union List is constitutionally permissible under Pith & Substance'],
    exceptions: ['Art. 254(2): State law on List III prevails in that State if it received President’s assent (subject to subsequent Parliamentary override)'],
    judicialInterpretation: 'Prafulla Kumar Mukherjee (1947) & M. Karunanidhi v. UOI (1979): Examine statute as a whole; incidental trenching does not invalidate State law.',
    possibleFindings: [
      { condition: 'Pith & substance is List II (Money-lending); promissory note effect is incidental', finding: 'State law intra vires Art. 246.', consequenceAndRemedy: 'Uphold statute.' },
      { condition: 'Direct irreconcilable conflict in List III without Art. 254(2) assent', finding: 'State provision void to extent of repugnancy.', consequenceAndRemedy: 'Sever repugnant clause u/A 254(1).' }
    ]
  },
  {
    id: 'const-dt-writ',
    title: 'D. Writ Selection Decision Tree (Art. 32 vs Art. 226)',
    materialFacts: 'A statutory tribunal passes a penalty order against a citizen without issuing notice or granting an opportunity of hearing, exceeding its statutory jurisdiction.',
    legalIssue: 'Whether the aggrieved citizen can approach the High Court directly despite an alternative statutory appeal, and which writ applies.',
    applicableProvision: 'Articles 32, 226 & 227 Constitution of India',
    statutorySourceUrl: CONST_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Public authority / statutory tribunal involved', '2. Breach of natural justice or lack of jurisdiction', '3. Completed order (Certiorari) vs pending proceeding (Prohibition)'],
    burdenOfProof: 'Petitioner must establish ex facie jurisdictional error or violation of Audi Alteram Partem.',
    evidenceRequired: ['Impugned tribunal order & record showing absence of notice/hearing'],
    availableDefences: ['Availability of efficacious alternative statutory remedy (discretionary bar only)'],
    exceptions: ['Whirlpool Corp. (1998): Alternative remedy is NO bar when (i) FR infringed, (ii) natural justice violated, (iii) wholly without jurisdiction, or (iv) vires of Act challenged'],
    judicialInterpretation: 'L. Chandra Kumar (1997) & Whirlpool Corp. (1998): High Court u/A 226 issues Certiorari to quash completed orders passed without jurisdiction or natural justice.',
    possibleFindings: [
      { condition: 'Order already passed in breach of natural justice', finding: 'Writ of CERTIORARI maintainable u/A 226.', consequenceAndRemedy: 'Quash impugned order and remand for fresh hearing.' },
      { condition: 'Proceeding still pending before authority lacking jurisdiction', finding: 'Writ of PROHIBITION maintainable.', consequenceAndRemedy: 'Restrain tribunal from proceeding further.' }
    ]
  }
];

export const CONSTITUTION_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-const-ev-1',
    fromSubjectId: 'constitution',
    fromNodeId: 'const-fr',
    fromLabel: 'Art. 20(3) Protection Against Self-Incrimination',
    relation: 'interpreted_by',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-confession',
    toLabel: 'Sec. 24–27 IEA / Sec. 22–23 BSA Confessions & Discovery',
    legalExplanation: 'Art. 20(3) bars testimonial compulsion (narco-analysis without consent — Selvi 2010), while non-compelled discovery facts u/s 23 Proviso BSA / 27 IEA remain admissible.',
    sourceReference: 'Art. 20(3) Constitution r/w Sec. 23 BSA 2023 / Sec. 27 IEA'
  },
  {
    id: 'edge-const-cpc-1',
    fromSubjectId: 'constitution',
    fromNodeId: 'const-writs',
    fromLabel: 'Art. 32 & 226 Writ Jurisdiction',
    relation: 'connected_to',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-sec11',
    toLabel: 'CPC Sec. 11 (Res Judicata in Writs)',
    legalExplanation: 'Dismissal of an Art. 226 writ petition on merits operates as Res Judicata against a fresh Art. 32 petition on the same issue, EXCEPT Habeas Corpus (Daryao v. State of U.P. 1961).',
    sourceReference: 'Arts. 32 & 226 Constitution r/w Sec. 11 CPC'
  },
  {
    id: 'edge-const-bns-1',
    fromSubjectId: 'constitution',
    fromNodeId: 'const-fr',
    fromLabel: 'Arts. 20, 21 & 22 Criminal Safeguards',
    relation: 'limited_by',
    toSubjectId: 'ipc-bns',
    toLabel: 'BNS 2023 & BNSS 2023 Criminal Law Limits',
    legalExplanation: 'Art. 20(1) bars retroactive BNS penalties for pre-July 2024 crimes; Art. 21 mandates fair trial; Art. 22 mandates 24-hour Magistrate production (Sec. 58 BNSS).',
    sourceReference: 'Arts. 20–22 Constitution r/w BNS 2023 & Sec. 58 BNSS'
  },
  {
    id: 'edge-const-family-1',
    fromSubjectId: 'constitution',
    fromNodeId: 'const-g-dpsp',
    fromLabel: 'Arts. 14, 15, 21, 25 & 44 (Equality & UCC)',
    relation: 'constitutional_basis',
    toSubjectId: 'family-law',
    toLabel: 'Family Laws (Shayara Bano, Shah Bano, Joseph Shine)',
    legalExplanation: 'Personal laws and matrimonial statutes are tested against Art. 14 manifest arbitrariness and Art. 21 dignity, while Art. 44 directs the State to endeavour for a Uniform Civil Code.',
    sourceReference: 'Arts. 14, 15, 21, 25 & 44 Constitution'
  }
];

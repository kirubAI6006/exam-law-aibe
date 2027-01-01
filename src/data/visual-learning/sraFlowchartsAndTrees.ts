import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { SRA_URL } from './sraMindMaps';

export const SRA_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'sra-sp-flow',
    title: '1. Whether Specific Performance Can Be Granted (Post-2018 Factual & Legal Assessment)',
    subtitle: 'Contract Validity → Certainty → Sec. 14 Exclusions → Sec. 16 Personal Bars → Sec. 19(b) & Sec. 20 Substituted Perf.',
    verificationStatus: 'Verified',
    sourceUrl: SRA_URL,
    steps: [
      { id: 'sp-f1', shape: 'terminator', title: 'START: Suit for Specific Performance Filed (Art. 54 Limitation: 3 Yrs)', statutoryRef: 'Secs. 9, 10 & 20C SRA (12m + 6m Disposal)', description: 'Verify valid enforceable contract (Contract Act Sec. 10) and certainty of terms (Sec. 29 Contract Act).', nextStepId: 'sp-f2' },
      { id: 'sp-f2', shape: 'decision', title: 'Is Contract Hit by Sec. 11(2) (Trust Breach) or Sec. 14 (4 Non-Enforceable Categories)?', statutoryRef: 'Sec. 11(2) & Sec. 14(a)–(d) SRA', description: 'Check: (a) Substituted performance opted u/s 20, (b) Continuous duty court cannot supervise, (c) Personal qualification/volition, (d) Determinable contract.', branches: [{ label: 'YES (Excluded u/s 14) → SP Refused (Evaluate Compensation u/s 21)', targetStepId: 'sp-refuse', tone: 'negative' }, { label: 'NO → Assess Plaintiff’s Entitlement (Sec. 15) & Personal Bars (Sec. 16)', targetStepId: 'sp-f3', tone: 'positive' }] },
      { id: 'sp-f3', shape: 'decision', title: 'Factual Assessment: Has Plaintiff Proved Continuous Readiness & Willingness (Sec. 16(c)) & No Sec. 16(a)/(b) Bar?', statutoryRef: 'Sec. 16(a)–(c) · N.P. Thirugnanam · Shenbagam (2022)', description: 'Evaluate financial capacity (readiness) + conduct (willingness) continuously from contract to decree; check if plaintiff violated essential term or opted Sec. 20 substituted performance.', branches: [{ label: 'FAILED / BARRED → SP Refused (Consider Earnest Refund if Claimed u/s 22)', targetStepId: 'sp-refuse', tone: 'negative' }, { label: 'FACTUAL DISPUTE / SUBSEQUENT BUYER → Check Sec. 19(b) Bona Fide Purchaser', targetStepId: 'sp-f4', tone: 'neutral' }] },
      { id: 'sp-f4', shape: 'decision', title: 'Has Property Passed to Bona Fide Purchaser for Value Without Notice (Sec. 19(b))?', statutoryRef: 'Sec. 19(b) · Durga Prasad v. Deep Chand (1954)', description: 'Examine evidence of notice, actual possession (Sec. 3 TPA Expl. II), and good faith.', branches: [{ label: 'YES (Protected u/s 19(b)) → SP Refused; Award Sec. 21 Compensation', targetStepId: 'sp-refuse', tone: 'negative' }, { label: 'NO (With Notice / No 3rd Party) → Grant Specific Performance', targetStepId: 'sp-grant', tone: 'positive' }] },
      { id: 'sp-refuse', shape: 'exception', title: 'Specific Performance Refused / Substituted Relief', statutoryRef: 'Secs. 14, 16, 20, 21 & 22 SRA', description: 'Check if plaintiff specifically claimed Sec. 21 compensation or Sec. 22 earnest money refund (amendable at any stage u/s 21(5)/22(2) Proviso).' },
      { id: 'sp-grant', shape: 'outcome', title: 'END: Specific Performance Decreed (Sec. 10 Mandatory Post-2018 Rule)', statutoryRef: 'Secs. 10, 21, 22 & 28 SRA · B. Santoshamma (2020)', description: 'Decree execution of conveyance (+ Sec. 22 possession/partition & Sec. 21 additional compensation if claimed; direct subsequent buyer with notice to join conveyance).' }
    ]
  },
  {
    id: 'sra-sec6-flow',
    title: '2. Section 6 Summary Dispossession Proceedings Flowchart',
    subtitle: 'Prior Possession → Unlawful Dispossession → 6-Month Cap → Govt. Bar → No Appeal/Review',
    verificationStatus: 'Verified',
    sourceUrl: SRA_URL,
    steps: [
      { id: 's6-1', shape: 'terminator', title: 'START: Person Claims Dispossession from Immovable Property', statutoryRef: 'Section 6(1) SRA', description: 'Plaintiff must prove settled prior possession + dispossession without consent + otherwise than in due course of law.', nextStepId: 's6-2' },
      { id: 's6-2', shape: 'decision', title: 'Check 2 Mandatory Statutory Bars: Within 6 Months AND Not Against Government?', statutoryRef: 'Section 6(2)(a)–(b) SRA', timeLimit: 'Strictly 6 Months (No Sec. 5 Condonation!)', description: 'Suit filed > 6 months from dispossession OR against Government is strictly barred u/s 6(2).', branches: [{ label: 'BARRED (>6m or vs Govt.) → File Regular Title Suit u/s 5 SRA (12 Yrs)', targetStepId: 's6-bar', tone: 'negative' }, { label: 'WITHIN 6m & PRIVATE DEF. → Summary Restoration Without Title Inquiry', targetStepId: 's6-ok', tone: 'positive' }] },
      { id: 's6-bar', shape: 'exception', title: 'Not Maintainable u/s 6 — Pursue Regular Suit u/s 5 SRA', statutoryRef: 'Sec. 5 SRA · Art. 64/65 Limitation Act', description: 'Plaintiff may establish title or prior possessory title in ordinary CPC suit.' },
      { id: 's6-ok', shape: 'outcome', title: 'END: Summary Restoration Decree — NO Appeal, NO Review (Sec. 6(3))', statutoryRef: 'Sec. 6(3) & 6(4) SRA · Sec. 115 CPC', description: 'NO appeal and NO review lie from a Sec. 6 decree (only High Court Revision u/s 115 CPC on jurisdictional error). Unsuccessful owner may still file regular title suit u/s 6(4)!' }
    ]
  },
  {
    id: 'sra-remedy-flow',
    title: '3. Choosing the Appropriate Specific Relief Remedy Flowchart',
    subtitle: 'Mapping Any Contract, Property or Instrument Dispute to Exact SRA Section',
    verificationStatus: 'Verified',
    sourceUrl: SRA_URL,
    steps: [
      { id: 'sr-1', shape: 'decision', title: 'What Is the Core Nature of the Civil Dispute?', statutoryRef: 'Secs. 5–42 SRA', description: 'Select exact primary + alternative/consequential relief to avoid Sec. 34 Proviso or Order II Rule 2 CPC bars.', branches: [{ label: 'Enforce Valid Contract → Specific Performance (10) + Poss./Damages (21–22)', targetStepId: 'sr-2', tone: 'positive' }, { label: 'Wrongly Drafted Deed (Fraud/Mutual Mistake) → Rectification (26)', targetStepId: 'sr-2', tone: 'neutral' }, { label: 'End Voidable Contract → Rescission (27) | Wipe Out Deed → Cancellation (31)', targetStepId: 'sr-2', tone: 'neutral' }, { label: 'Cloud on Title / Legal Status → Declaration (34) + Consequential Relief', targetStepId: 'sr-2', tone: 'positive' }, { label: 'Threatened / Ongoing Breach → Prohibitory (38) or Mandatory (39) Injunction', targetStepId: 'sr-2', tone: 'positive' }] },
      { id: 'sr-2', shape: 'outcome', title: 'END: Plead Alternative & Consequential Reliefs Together', statutoryRef: 'Secs. 21, 22, 26(3), 29, 34 Proviso & 40 SRA', description: 'Always combine available consequential relief (e.g., Declaration + Possession; SP + Refund u/s 22; Rectification + SP u/s 26(3)).' }
    ]
  },
  {
    id: 'sra-sec34-flow',
    title: '4. Declaratory Relief & Section 34 Proviso Flowchart',
    subtitle: 'Legal Character / Property Right → Denial → Availability of Further Relief → Proviso Bar',
    verificationStatus: 'Verified',
    sourceUrl: SRA_URL,
    steps: [
      { id: 'sd-1', shape: 'decision', title: 'Does Plaintiff Have Legal Character or Right to Property Denied by Defendant?', statutoryRef: 'Section 34 SRA', description: 'Must be an existing legal status (e.g., adoption, legitimacy, office) or property right — NOT a mere contingent hope or speculative abstract right.', branches: [{ label: 'NO → Bare Declaration Refused', targetStepId: 'sd-bar', tone: 'negative' }, { label: 'YES → Apply Section 34 Proviso Test', targetStepId: 'sd-2', tone: 'positive' }] },
      { id: 'sd-2', shape: 'decision', title: 'Is Plaintiff Able to Seek Further Consequential Relief (e.g., Possession / Injunction) & Omitted It?', statutoryRef: 'Proviso to Sec. 34 · Venkataraja (2013) · Anathula Sudhakar (2008)', description: 'If plaintiff is out of possession and sues for bare declaration without possession, suit is hit by Proviso.', branches: [{ label: 'YES (Omitted Available Relief) → Declaration BARRED (Allow Amendment if Sought)', targetStepId: 'sd-bar', tone: 'negative' }, { label: 'NO (Already in Possession / Consequential Sought) → Grant Declaration', targetStepId: 'sd-ok', tone: 'positive' }] },
      { id: 'sd-bar', shape: 'exception', title: 'Hit by Section 34 Proviso', statutoryRef: 'Sec. 34 Proviso SRA', description: 'Court shall NOT make bare declaration where plaintiff omits available further relief.' },
      { id: 'sd-ok', shape: 'outcome', title: 'END: Declaratory Decree Binding Only on Parties & Privies (Sec. 35)', statutoryRef: 'Section 35 SRA (Judgment in Personam)', description: 'Declaratory decree u/s 34 is NOT a judgment in rem — binds only parties, persons claiming through them, and trustees.' }
    ]
  },
  {
    id: 'sra-injunction-flow',
    title: '5. Grant of Injunction Flowchart (O.39 CPC Temporary vs SRA Secs. 38–42 Final)',
    subtitle: 'Strictly Separating Interim Procedural Injunctions (CPC) from Final Substantive Injunctions (SRA)',
    verificationStatus: 'Verified',
    sourceUrl: SRA_URL,
    steps: [
      { id: 'si-1', shape: 'decision', title: 'Temporary Interim Relief (Pending Suit) OR Final Decree (Perpetual / Mandatory)?', statutoryRef: 'Sec. 37 SRA → O.39 CPC vs Secs. 38–42 SRA', description: 'Never confuse O.39 CPC interim orders with Sec. 38/39 SRA final decrees!', branches: [{ label: 'TEMPORARY (Pending Suit) → Apply O.39 CPC Triple Test (Dalpat Kumar)', targetStepId: 'si-temp', tone: 'neutral' }, { label: 'FINAL (Perpetual 38 / Mandatory 39) → Check Sec. 41 Bars & Sec. 42', targetStepId: 'si-final', tone: 'positive' }] },
      { id: 'si-temp', shape: 'process', title: 'Order XXXIX CPC Triple Test (Temporary Injunction)', statutoryRef: 'O.39 R.1–2 CPC · Dalpat Kumar (1992) · Wander v. Antox', description: 'Plaintiff MUST satisfy ALL 3: (1) Prima Facie Case, (2) Balance of Convenience, (3) Irreparable Injury (higher threshold for interim mandatory injunction — Dorab Cawasji Warden).', nextStepId: 'si-41' },
      { id: 'si-final', shape: 'process', title: 'Final Perpetual (38) or Mandatory (39) Injunction Check', statutoryRef: 'Secs. 38, 39, 40 & 42 SRA', description: 'Perpetual prevents breach of obligation; Mandatory compels positive act to undo breach. Sec. 42 permits enforcing negative covenant.', nextStepId: 'si-41' },
      { id: 'si-41', shape: 'decision', title: 'Does Any Statutory Bar Under Section 41 (or Sec. 20A Infrastructure) Apply?', statutoryRef: 'Sec. 20A & Sec. 41(a)–(j) SRA · Cotton Corp. (1983)', description: 'Check: 41(b) restraining non-subordinate court, 41(h) equally efficacious remedy, 41(ha) infrastructure project, 41(i) unclean hands.', branches: [{ label: 'YES (Barred u/s 41 / 20A) → Injunction MUST Be Refused', targetStepId: 'si-bar', tone: 'negative' }, { label: 'NO BAR → Grant Injunction (+ Sec. 40 Damages if Claimed)', targetStepId: 'si-ok', tone: 'positive' }] },
      { id: 'si-bar', shape: 'exception', title: 'Injunction Statutorily Barred', statutoryRef: 'Sec. 20A & Sec. 41 SRA', description: 'Refuse injunction; consider damages in lieu if claimed u/s 40.' },
      { id: 'si-ok', shape: 'outcome', title: 'END: Injunction Granted & Enforceable u/O.39 R.2A / O.21 R.32 CPC', statutoryRef: 'Sec. 38–39 SRA · O.39 R.2A & O.21 R.32 CPC', description: 'Breach punishable by attachment of property or civil detention.' }
    ]
  }
];

export const SRA_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'sra-j1',
    title: 'Scenario 1: Agreement to Sell Land Followed by Vendor’s Refusal',
    materialFacts: 'Hypothetical: Vendor signs a written agreement to sell 20 cents of land for ₹20 Lakh, accepts ₹5 Lakh earnest money, and refuses to execute the sale deed within 6 months when land prices rise.',
    legalIssue: 'Whether the Civil Judge should decree specific performance post-2018 Amendment.',
    applicableProvision: 'Sections 10, 14, 16(c) & 22 SRA 1963 (As Amended in 2018)',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Valid certain contract', 'Not barred u/s 14', 'Continuous readiness & willingness u/s 16(c)', 'Within 3-yr limitation (Art. 54)'],
    burdenOfProof: 'Plaintiff proves execution, payment of advance, and continuous financial capacity/willingness.',
    evidenceRequired: ['Sale agreement, bank statements/loan sanction, pre-suit legal notice'],
    availableDefences: ['Agreement was a mere loan security; plaintiff lacked funds u/s 16(c)'],
    exceptions: ['Sec. 14 / Sec. 16 bars still defeat SP even post-2018'],
    judicialInterpretation: 'B. Santoshamma (2020): Post-2018, Sec. 10 makes SP the rule unless Sec. 11(2), 14 or 16 bars apply. Common mistake: Treating price rise alone as a ground to refuse SP.',
    possibleFindings: [
      { condition: 'Contract valid + Sec. 16(c) proved', finding: 'Decree Specific Performance u/s 10 + Possession if claimed u/s 22.', consequenceAndRemedy: 'Direct plaintiff to deposit balance ₹15L within fixed time (Sec. 28).' }
    ]
  },
  {
    id: 'sra-j2',
    title: 'Scenario 2: Plaintiff Fails to Prove Readiness & Willingness (Sec. 16(c))',
    materialFacts: 'Hypothetical: Buyer files SP suit 2 years 11 months after agreement, never sent a demand notice, never entered witness box (sent GPA holder without personal knowledge), and shows zero bank balance.',
    legalIssue: 'Can SP be decreed post-2018 without proof of Sec. 16(c) readiness & willingness?',
    applicableProvision: 'Section 16(c) SRA 1963',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Continuous financial capacity (readiness)', 'Prompt bona fide conduct (willingness)', 'Personal knowledge testimony'],
    burdenOfProof: 'Mandatory personal bar — plaintiff MUST prove Sec. 16(c) even if defendant fails to plead it (Shenbagam 2022).',
    evidenceRequired: ['Plaintiff’s own deposition (Man Kaur 2010), financial records'],
    availableDefences: ['Total inaction & lack of funds defeat Sec. 16(c)'],
    exceptions: ['None — Sec. 16(c) is mandatory even after 2018 Amendment'],
    judicialInterpretation: 'N.P. Thirugnanam (1995), Man Kaur (2010) & Shenbagam (2022): GPA holder without personal knowledge cannot prove willingness. Common mistake: Assuming 2018 Amendment removed Sec. 16(c).',
    possibleFindings: [
      { condition: 'No proof of funds or personal testimony', finding: 'Dismiss Specific Performance suit u/s 16(c).', consequenceAndRemedy: 'Refund earnest money ONLY if specifically claimed u/s 22.' }
    ]
  },
  {
    id: 'sra-j3',
    title: 'Scenario 3: Property Transferred to Third Party Before or During Suit',
    materialFacts: 'Hypothetical: Vendor sells the agreed land to X; buyer sues for specific performance impleading X.',
    legalIssue: 'Distinguish transfer BEFORE suit (Sec. 19(b) SRA) vs transfer DURING suit (Sec. 52 TPA Lis Pendens).',
    applicableProvision: 'Section 19(b) SRA & Section 52 TPA',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Pre-suit buyer X protected ONLY if (1) value paid, (2) good faith, (3) NO notice', 'Pendente lite buyer ALWAYS bound by decree u/s 52 TPA regardless of good faith'],
    burdenOfProof: 'Pre-suit subsequent buyer X bears burden to prove bona fide purchase without notice.',
    evidenceRequired: ['Sale deed date vs suit filing date, possession inquiry evidence'],
    availableDefences: ['Bona fide purchaser for value without notice (pre-suit only)'],
    exceptions: ['Sec. 52 TPA leaves NO bona fide defence for pendente lite buyer'],
    judicialInterpretation: 'Durga Prasad v. Deep Chand (1954): If X had notice or bought pendente lite, decree BOTH vendor and X to join conveyance.',
    possibleFindings: [
      { condition: 'X bought pendente lite OR with notice', finding: 'Decree SP directing Vendor + X to execute sale deed.', consequenceAndRemedy: 'Clean title passes to plaintiff.' }
    ]
  },
  {
    id: 'sra-j4',
    title: 'Scenario 4: Bare Declaration Suit Omitting Consequential Possession',
    materialFacts: 'Hypothetical: Plaintiff out of possession files a suit merely for Declaration of Title u/s 34 SRA without praying for Recovery of Possession.',
    legalIssue: 'Effect of Proviso to Section 34 SRA.',
    applicableProvision: 'Section 34 Proviso SRA 1963',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Plaintiff able to seek further relief (possession)', 'Omission of consequential prayer'],
    burdenOfProof: 'Defendant shows plaintiff is not in possession on date of suit.',
    evidenceRequired: ['Revenue/possession records, Commissioner report'],
    availableDefences: ['Seek leave to amend plaint u/O.VI R.17 CPC to add possession prayer'],
    exceptions: ['If property is in custodia legis / receiver’s hands, bare declaration may lie'],
    judicialInterpretation: 'Venkataraja (2013) & Anathula Sudhakar (2008): Bare declaration without available possession prayer is barred by Sec. 34 Proviso.',
    possibleFindings: [
      { condition: 'Plaintiff out of possession & refuses to amend', finding: 'Dismiss suit as barred by Sec. 34 Proviso.', consequenceAndRemedy: 'Common judicial mistake: Decreeing bare declaration without checking possession.' }
    ]
  },
  {
    id: 'sra-j5',
    title: 'Scenario 5: Summary Restoration Under Section 6 After Forcible Eviction',
    materialFacts: 'Hypothetical: True owner forcibly breaks locks and evicts a settled occupant without a court decree; occupant files Sec. 6 suit 4 months later.',
    legalIssue: 'Can true owner defeat a Section 6 suit by producing registered title deeds?',
    applicableProvision: 'Section 6(1)–(4) SRA 1963',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Prior settled possession', 'Dispossession without consent & outside due law', 'Suit within 6 months', 'Not against Govt.'],
    burdenOfProof: 'Plaintiff proves ONLY prior possession & unlawful dispossession within 6 months.',
    evidenceRequired: ['Possession proof (utility bills, witnesses), police complaint'],
    availableDefences: ['Suit >6 months OR dispossession via lawful court execution'],
    exceptions: ['Title is WHOLLY IRRELEVANT in Sec. 6 suit!'],
    judicialInterpretation: 'Sanjay Kumar Pandey (2004): Title defence cannot be adjudicated u/s 6; owner must restore possession first and file separate title suit u/s 6(4).',
    possibleFindings: [
      { condition: 'All Sec. 6 ingredients met', finding: 'Decree restoration of possession.', consequenceAndRemedy: 'No appeal/review (Sec. 6(3)); only HC Revision u/s 115 CPC.' }
    ]
  },
  {
    id: 'sra-j6',
    title: 'Scenario 6: Cancellation of Registered Sale Deed vs Non-Executant Declaration',
    materialFacts: 'Hypothetical: Elderly owner tricked into signing a registered sale deed (believing it was a power of attorney) sues to nullify it.',
    legalIssue: 'Whether plaintiff must sue for Cancellation u/s 31 SRA or Declaration u/s 34, and whether unilateral cancellation works.',
    applicableProvision: 'Section 31 SRA · Art. 59 Limitation Act (3 Yrs from knowledge)',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Executant of deed → must sue for Cancellation u/s 31', 'Non-executant → Declaration u/s 34 (Suhrid Singh 2010)', 'Serious injury apprehension'],
    burdenOfProof: 'Plaintiff proves fraud/misrepresentation & date of knowledge.',
    evidenceRequired: ['Registered deed copy, witness testimony on fraud'],
    availableDefences: ['Suit barred by 3-year limitation u/Art. 59'],
    exceptions: ['Unilateral cancellation before Sub-Registrar is VOID (Thota Ganga Laxmi 2010)'],
    judicialInterpretation: 'Suhrid Singh (2010) & Thota Ganga Laxmi (2010): Executant MUST seek Sec. 31 cancellation; court sends decree copy to Registration Officer u/s 31(2).',
    possibleFindings: [
      { condition: 'Fraud proved within 3 yrs of knowledge', finding: 'Decree cancellation u/s 31 + communicate to Sub-Registrar u/s 31(2).', consequenceAndRemedy: 'Restore any benefit received u/s 33.' }
    ]
  },
  {
    id: 'sra-j7',
    title: 'Scenario 7: Mandatory Injunction to Demolish Unauthorised Encroachment',
    materialFacts: 'Hypothetical: Neighbour constructs a concrete wall encroaching 3 feet into plaintiff’s plot despite written protest; plaintiff files suit within 2 weeks seeking demolition.',
    legalIssue: 'Whether Mandatory Injunction u/s 39 SRA should be granted or only damages.',
    applicableProvision: 'Section 39 & Section 40 SRA 1963',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Clear title & boundary encroachment', 'Prompt action (no acquiescence/laches)', 'Demolition necessary to prevent breach'],
    burdenOfProof: 'Plaintiff proves exact encroachment via Advocate Commissioner survey.',
    evidenceRequired: ['Title deed, FMB sketch, Commissioner report'],
    availableDefences: ['Acquiescence / unreasonable delay after construction completed → damages u/s 40'],
    exceptions: ['Interim mandatory injunction needs higher-than-prima-facie standard (Dorab Cawasji Warden)'],
    judicialInterpretation: 'Dorab Cawasji Warden (1990): Promptly challenged intentional encroachment warrants mandatory injunction for demolition.',
    possibleFindings: [
      { condition: 'Intentional encroachment + prompt suit', finding: 'Grant Mandatory Injunction u/s 39 for removal.', consequenceAndRemedy: 'Enforceable via court officer u/O.21 R.32(5) CPC.' }
    ]
  },
  {
    id: 'sra-j8',
    title: 'Scenario 8: Temporary Injunction Restraining Alienation Pending Suit',
    materialFacts: 'Hypothetical: Plaintiff in a partition suit applies under Order XXXIX Rules 1–2 CPC to restrain defendant from selling joint-family house.',
    legalIssue: 'Applying the CPC Order XXXIX Triple Test cleanly.',
    applicableProvision: 'Sec. 37 SRA r/w Order XXXIX Rules 1–2 CPC',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Prima Facie Case', '2. Balance of Convenience', '3. Irreparable Injury'],
    burdenOfProof: 'Applicant must satisfy ALL three pillars concurrently (Dalpat Kumar 1992).',
    evidenceRequired: ['Pleadings, prima facie title/co-ownership documents, affidavit of imminent sale'],
    availableDefences: ['Sec. 52 TPA Lis Pendens protects, OR plaintiff has no prima facie share'],
    exceptions: ['Sec. 20A / 41(ha) bars interim injunction delaying infrastructure projects'],
    judicialInterpretation: 'Dalpat Kumar (1992) & Wander v. Antox (1990): Common mistake is granting temporary injunction solely on prima facie case while ignoring balance of convenience & irreparable injury.',
    possibleFindings: [
      { condition: 'All 3 tests satisfied', finding: 'Grant temporary injunction restraining alienation pending disposal.', consequenceAndRemedy: 'Appealable as Misc. Appeal u/O.43 R.1(r) CPC.' }
    ]
  },
  {
    id: 'sra-j9',
    title: 'Scenario 9: Enforcing Negative Covenant in Franchise / Personal Service Contract',
    materialFacts: 'Hypothetical: Bottling franchisee agrees to bottle exclusively for Company A for 5 years and NOT bottle rival drinks during those 5 years; franchisee starts bottling for Rival B in Year 2.',
    legalIssue: 'Can court restrain the negative covenant u/s 42 SRA even though affirmative personal service cannot be forced u/s 14(c)?',
    applicableProvision: 'Section 42 & Section 14(c) SRA r/w Section 27 Contract Act',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['Express/implied negative covenant', 'Operates DURING contract subsistence (not post-termination restraint)', 'Plaintiff has performed own obligations'],
    burdenOfProof: 'Plaintiff proves breach of negative covenant & own compliance.',
    evidenceRequired: ['Franchise agreement, proof of rival bottling'],
    availableDefences: ['Post-termination non-compete is VOID u/s 27 Contract Act!'],
    exceptions: ['Injunction must not indirectly starve defendant into forced personal service'],
    judicialInterpretation: 'Gujarat Bottling Co. v. Coca Cola (1995): Negative stipulation during currency of agreement is valid & enforceable u/s 42 SRA.',
    possibleFindings: [
      { condition: 'Negative covenant active during contract term + plaintiff compliant', finding: 'Grant injunction enforcing negative covenant u/s 42 SRA.', consequenceAndRemedy: 'Restrain rival bottling for remaining contract period.' }
    ]
  },
  {
    id: 'sra-j10',
    title: 'Scenario 10: Specific Performance Claimed After Opting Substituted Performance',
    materialFacts: 'Hypothetical: Employer gives 30-day written notice u/s 20 SRA, engages a third-party contractor to finish work, and later ALSO files a suit for Specific Performance against the original contractor.',
    legalIssue: 'Whether Specific Performance is maintainable after exercising Substituted Performance u/s 20.',
    applicableProvision: 'Section 14(a), Section 16(a) & Section 20(3) SRA (2018 Amendment)',
    statutorySourceUrl: SRA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['30-day written notice u/s 20(2)', 'Actual performance through 3rd party/own agency', 'Statutory bar on SP u/s 20(3), 14(a) & 16(a)'],
    burdenOfProof: 'Defendant proves plaintiff already obtained substituted performance u/s 20.',
    evidenceRequired: ['Sec. 20(2) 30-day notice & third-party completion contract'],
    availableDefences: ['Plaintiff can STILL recover actual expenses/costs + compensation for breach u/s 20(1) & 20(4)!'],
    exceptions: ['Merely sending notice without actually getting substituted performance performed does NOT bar SP'],
    judicialInterpretation: 'Statutory scheme of Sec. 20(3) r/w Sec. 14(a) & 16(a): Election of substituted performance extinguishes Specific Performance, leaving ONLY monetary recovery of expenses & damages.',
    possibleFindings: [
      { condition: 'Substituted performance completed via 3rd party', finding: 'Refuse Specific Performance u/s 14(a)/16(a)/20(3).', consequenceAndRemedy: 'Decree ONLY actual expenses & costs of substituted performance + breach compensation.' }
    ]
  }
];

export const SRA_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-sra-contract-1',
    fromSubjectId: 'sra',
    fromNodeId: 'sra-c-sp',
    fromLabel: 'SRA Secs. 2(e), 9, 10 & 42 (Specific Performance & Negative Covenant)',
    relation: 'governed_also_by',
    toSubjectId: 'contract',
    toLabel: 'Indian Contract Act Secs. 10, 27, 55 & 73–75',
    legalExplanation: 'Every defence available under Contract Act (voidness, coercion, undue influence, Sec. 27 restraint) is available u/s 9 SRA; Sec. 55 governs time as essence (Chand Rani).',
    sourceReference: 'Secs. 2(e), 9 & 42 SRA r/w Secs. 10, 27, 55 Contract Act'
  },
  {
    id: 'edge-sra-tpa-1',
    fromSubjectId: 'sra',
    fromNodeId: 'sra-c-sp',
    fromLabel: 'SRA Sec. 19(b) & Sec. 31 (Subsequent Transferee & Cancellation)',
    relation: 'enforceable_through',
    toSubjectId: 'tpa',
    toNodeId: 'tpa-d-sale',
    toLabel: 'TPA Sec. 52 (Lis Pendens), Sec. 53A & Sec. 54 (Contract for Sale)',
    legalExplanation: 'Contract for Sale u/s 54 TPA creates no title — enforced via Specific Performance u/s 10 SRA; Sec. 52 TPA binds pendente lite buyers while Sec. 19(b) SRA protects pre-suit bona fide purchasers.',
    sourceReference: 'Secs. 10, 19(b) & 31 SRA r/w Secs. 52, 53A & 54 TPA'
  },
  {
    id: 'edge-sra-cpc-1',
    fromSubjectId: 'sra',
    fromNodeId: 'sra-h-injunctions',
    fromLabel: 'SRA Sec. 37 Temporary Injunction & Sec. 6(3) No Appeal',
    relation: 'procedure_under',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-interim-summary',
    toLabel: 'CPC Order XXXIX (Temporary Injunction), O.21 R.32 & Sec. 115 Revision',
    legalExplanation: 'Temporary injunctions under Sec. 37 SRA are regulated strictly by Order XXXIX CPC (Dalpat Kumar triple test); Sec. 6 SRA summary decree is challengeable only via Sec. 115 CPC Revision.',
    sourceReference: 'Secs. 6(3) & 37 SRA r/w Order XXXIX & Sec. 115 CPC'
  },
  {
    id: 'edge-sra-lim-1',
    fromSubjectId: 'sra',
    fromNodeId: 'sra-c-sp',
    fromLabel: 'SRA Sec. 6, Sec. 10 & Sec. 31 Remedies',
    relation: 'restricted_by',
    toSubjectId: 'limitation',
    toLabel: 'Limitation Act Art. 54 (3 Yrs SP), Art. 58 (3 Yrs Decl.), Art. 59 (3 Yrs Canc.)',
    legalExplanation: 'Specific Performance (Art. 54), Declaration (Art. 58) & Cancellation (Art. 59) carry a strict 3-year limitation; Sec. 6 SRA carries an uncondonable 6-month statutory bar.',
    sourceReference: 'Secs. 6, 10, 31 & 34 SRA r/w Arts. 54, 58, 59 Limitation Act'
  },
  {
    id: 'edge-sra-ev-1',
    fromSubjectId: 'sra',
    fromNodeId: 'sra-d-rectification',
    fromLabel: 'SRA Sec. 26 (Rectification of Written Instrument)',
    relation: 'admissibility_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-g-documentary',
    toLabel: 'BSA Sec. 95 Proviso 1 / IEA Sec. 92 Proviso 1 (Oral Proof of Fraud/Mistake)',
    legalExplanation: 'Oral evidence to show mutual mistake or fraud for Sec. 26 Rectification is expressly admissible as an exception under Proviso 1 to Sec. 95 BSA / Sec. 92 IEA.',
    sourceReference: 'Sec. 26 SRA r/w Sec. 95 Proviso 1 BSA 2023 / Sec. 92 Proviso 1 IEA'
  }
];

import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { INDIA_CODE_CPC } from './cpcMindMaps';

export const CPC_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'cpc-fc-suit-lifecycle',
    title: '1. Complete Civil Suit Lifecycle (Plaint → Execution & Appeal)',
    subtitle: 'End-to-end CPC 1908 workflow from Sec. 9 Jurisdiction to O.XXI Execution',
    localRuleNote: 'Pecuniary jurisdiction slabs and e-filing rules vary by State; verify Madras High Court Civil Rules of Practice & Tamil Nadu Civil Courts Act pecuniary limits.',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'cs-1',
        shape: 'terminator',
        title: 'Plaint Scrutiny: Jurisdiction (Secs. 9, 15–20), Sec. 80 Notice & O.VII R.11',
        statutoryRef: 'Secs. 9, 15–20, 80 · O.IV, O.VII R.10–11 CPC',
        description: 'Check civil nature, territorial/pecuniary forum, court fee, limitation & O.VII R.11 defects strictly on plaint averments.',
        branches: [
          { label: 'VALID → REGISTER SUIT & ISSUE SUMMONS (O.V)', targetStepId: 'cs-2', tone: 'positive' },
          { label: 'WRONG FORUM → RETURN (O.VII R.10) / DEFECT → REJECT (R.11)', targetStepId: 'cs-end-rej', tone: 'negative' }
        ]
      },
      {
        id: 'cs-2',
        shape: 'process',
        title: 'Written Statement (30/90d Ordinary; Strict 120d Commercial), Sec. 89 ADR & Issues (O.XIV)',
        statutoryRef: 'O.VIII R.1 · Sec. 89 · O.XI–XIV CPC',
        description: 'Receive WS/Set-off/Counter-claim, screen for Sec. 89 ADR settlement (Afcons), decide O.XII R.6 admissions, and frame Issues of Fact & Law u/O.XIV.',
        timeLimit: 'WS: 30/90d (Ordinary) · Strict 120d (Commercial)',
        nextStepId: 'cs-3'
      },
      {
        id: 'cs-3',
        shape: 'process',
        title: 'Trial: Chief Affidavits (O.XVIII R.4), Cross-Exam, Arguments & Judgment/Decree (O.XX)',
        statutoryRef: 'O.XVII, O.XVIII, O.XX · Secs. 33–35 CPC',
        description: 'Plaintiff & Defendant evidence, final arguments, reasoned judgment (within 30/60d u/O.XX R.1) and decree drawing within 15 days.',
        timeLimit: 'Judgment: 30–60d · Decree: 15d',
        nextStepId: 'cs-4'
      },
      {
        id: 'cs-4',
        shape: 'outcome',
        title: 'Execution (O.XXI — 6-Month Target: Rahul S. Shah) & Appellate Remedies (Secs. 96–115)',
        statutoryRef: 'Secs. 36–74, 96–115 · O.XXI, O.XLI–XLVII CPC',
        description: 'Enforce via Delivery, Attachment/Sale, Arrest (not women for money), Receiver; aggrieved party pursues First Appeal (96), Second Appeal (100), Review (114), or Revision (115).',
        remedyOrAppeal: 'First Appeal (96) · Second Appeal (100) · Review (114) · Revision (115)'
      },
      {
        id: 'cs-end-rej',
        shape: 'terminator',
        title: 'Plaint Returned (Order — O.43 R.1(a)) or Rejected (Deemed Decree — Appeal u/s 96)',
        statutoryRef: 'O.VII R.10, R.11 & R.13 CPC',
        description: 'Rejection u/O.VII R.11 does NOT bar fresh plaint on same cause of action u/O.VII R.13.'
      }
    ]
  },
  {
    id: 'cpc-fc-o7r11',
    title: '2. Return (O.VII R.10) vs Rejection of Plaint (O.VII R.11)',
    subtitle: 'Saleem Bhai (2003) — Plaint Averments Only Test',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'r11-1',
        shape: 'decision',
        title: 'Nature of Threshold Defect: Wrong Territorial/Pecuniary Forum or 6 Statutory Bars?',
        statutoryRef: 'O.VII R.10 vs O.VII R.11(a)–(f) CPC',
        description: 'Examine ONLY the plaint and annexed documents — IGNORE Written Statement!',
        branches: [
          { label: 'WRONG FORUM ONLY → RETURN (O.VII R.10)', targetStepId: 'r11-ret', tone: 'neutral' },
          { label: 'NO CAUSE OF ACTION / BARRED BY LAW / UNDERVALUED → REJECT (R.11)', targetStepId: 'r11-rej', tone: 'negative' },
          { label: 'MIXED QUESTION OF FACT & LAW (E.G., DISPUTED LIMITATION)', targetStepId: 'r11-trial', tone: 'positive' }
        ]
      },
      { id: 'r11-ret', shape: 'outcome', title: 'Return Plaint u/O.VII R.10 for Presentation to Proper Court', statutoryRef: 'O.VII R.10 & R.10A · O.43 R.1(a)', description: 'Appealable as an Order u/O.XLIII R.1(a).' },
      { id: 'r11-rej', shape: 'outcome', title: 'Reject Plaint u/O.VII R.11 (Deemed Decree u/s 2(2))', statutoryRef: 'O.VII R.11 & R.13 · Sec. 2(2)', description: 'Appealable as a Decree u/s 96; fresh plaint permitted u/O.VII R.13.' },
      { id: 'r11-trial', shape: 'outcome', title: 'Dismiss R.11 Application — Decide Disputed Issue at Trial (O.XIV)', statutoryRef: 'O.XIV R.2 CPC', description: 'Cannot reject plaint if limitation/bar requires oral evidence.' }
    ]
  },
  {
    id: 'cpc-fc-exparte',
    title: '3. Ex Parte Decree Remedies Flowchart (O.IX R.13 vs Sec. 96(2) Appeal)',
    subtitle: '4 Remedies Available to Ex Parte Defendant & Explanation to R.13 Trap',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'ep-1',
        shape: 'decision',
        title: 'Ex Parte Decree Passed Against Defendant — Choose Primary Remedy',
        statutoryRef: 'O.IX R.13 · Sec. 96(2) · Sec. 114 · Art. 123 Limitation',
        description: '4 remedies: (1) Set aside u/O.IX R.13 (30d from decree or knowledge if no summons), (2) First Appeal u/s 96(2), (3) Review u/s 114, (4) Fresh suit if obtained by FRAUD.',
        timeLimit: '30 days u/Art. 123 Limitation Act',
        branches: [
          { label: 'FILE O.IX R.13 (NON-SERVICE / SUFFICIENT CAUSE)', targetStepId: 'ep-r13', tone: 'positive' },
          { label: 'FILE FIRST APPEAL u/s 96(2) ON MERITS', targetStepId: 'ep-app', tone: 'neutral' }
        ]
      },
      { id: 'ep-r13', shape: 'outcome', title: 'Liberal Sufficient-Cause Check (G.P. Srivastava 2000)', statutoryRef: 'O.IX R.13 CPC', description: 'If R.13 dismissed → appealable Order u/O.XLIII R.1(d). If allowed → suit restored to trial.' },
      { id: 'ep-app', shape: 'outcome', title: 'TRAP (Explanation to R.13): Appeal Dismissed on Merits BARS O.IX R.13!', statutoryRef: 'O.IX R.13 Explanation · Sec. 96(2)', description: 'Only if appeal was withdrawn (not decided on merits) does O.IX R.13 remain maintainable.' }
    ]
  },
  {
    id: 'cpc-fc-injunction',
    title: '4. Temporary Injunction Decision Flow (O.XXXIX R.1–3A CPC)',
    subtitle: 'Dalpat Kumar Triple Test + Ex Parte Notice Mandate (R.3) + Breach Penalty (R.2A)',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'ij-1',
        shape: 'decision',
        title: 'Are ALL 3 Pillars Proved: Prima Facie Case + Balance of Convenience + Irreparable Injury?',
        statutoryRef: 'O.XXXIX R.1–2 · Dalpat Kumar (1992)',
        description: 'All 3 must coexist; failure of even one pillar defeats interim injunction.',
        branches: [
          { label: 'YES — ALL 3 MET', targetStepId: 'ij-2', tone: 'positive' },
          { label: 'NO (E.G., MONEY COMPENSABLE)', targetStepId: 'ij-no', tone: 'negative' }
        ]
      },
      {
        id: 'ij-2',
        shape: 'process',
        title: 'Rule 3 Notice Mandate & 30-Day Disposal Target (R.3A)',
        statutoryRef: 'O.XXXIX R.3 & R.3A CPC',
        description: 'Notice to opposite party is mandatory BEFORE injunction unless delay defeats object (record written reasons for ex parte injunction + dispose within 30 days u/R.3A!).',
        timeLimit: '30 days disposal for ex parte injunction (R.3A)',
        nextStepId: 'ij-3'
      },
      { id: 'ij-3', shape: 'outcome', title: 'Grant Injunction (Breach → R.2A Attachment / Max 3 Months Civil Prison; Appeal u/O.43 R.1(r))', statutoryRef: 'O.XXXIX R.2A · O.XLIII R.1(r)', description: 'Appealable order u/O.XLIII R.1(r).' },
      { id: 'ij-no', shape: 'terminator', title: 'Refuse Temporary Injunction — Expedite Suit Trial', statutoryRef: 'O.XXXIX R.1–2 CPC', description: 'Appeal lies u/O.XLIII R.1(r).' }
    ]
  },
  {
    id: 'cpc-fc-execution',
    title: '5. Execution & Third-Party Obstruction Flow (Sec. 47 & O.XXI)',
    subtitle: 'Rahul S. Shah (2021) 6-Month Mandate & O.XXI R.97–103 Decree Effect',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'ex-1',
        shape: 'decision',
        title: 'Who Raises Objection in Execution: Judgment-Debtor (Sec. 47) or Third Party (O.XXI R.58/97)?',
        statutoryRef: 'Sec. 47 · O.XXI R.58, R.97–103 CPC',
        description: 'Executing court CANNOT go behind decree (except inherent nullity — Kiran Singh).',
        branches: [
          { label: 'PARTY / REPRESENTATIVE → SEC. 47 (BARS SEPARATE SUIT)', targetStepId: 'ex-adj', tone: 'neutral' },
          { label: 'THIRD-PARTY OBSTRUCTION → O.XXI R.97–101 (ADJUDICATE LIKE SUIT)', targetStepId: 'ex-adj', tone: 'positive' }
        ]
      },
      {
        id: 'ex-adj',
        shape: 'outcome',
        title: 'Adjudicate All Questions of Title/Possession Within Execution (6-Month Target) → Force of Decree (R.103)',
        statutoryRef: 'Sec. 47 · O.XXI R.101, R.103 · Rahul S. Shah (2021)',
        description: 'Separate suit barred; order u/R.98/100 is appealable as a DECREE u/R.103. Execute via Sec. 51 modes (remember Sec. 56 bars arresting women for money decrees!).'
      }
    ]
  },
  {
    id: 'cpc-fc-remedies',
    title: '6. Post-Decree / Post-Order Remedy Router (Appeal vs Review vs Revision vs Art. 227)',
    subtitle: 'Secs. 96, 100, 104, 113, 114, 115 CPC & Art. 227 Constitution',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_CODE_CPC,
    steps: [
      {
        id: 'rm-1',
        shape: 'decision',
        title: 'Is the Impugned Decision a Decree or Appealable Order (Sec. 104 / O.XLIII R.1)?',
        statutoryRef: 'Secs. 96, 100, 104 · O.XLIII R.1 CPC',
        description: 'Where express statutory appeal lies, Revision u/s 115 is STRICTLY BARRED.',
        branches: [
          { label: 'YES — DECREE / APPEALABLE ORDER', targetStepId: 'rm-app', tone: 'positive' },
          { label: 'NO EXPRESS APPEAL', targetStepId: 'rm-2', tone: 'neutral' }
        ]
      },
      { id: 'rm-app', shape: 'outcome', title: 'First Appeal (Sec. 96: Fact & Law) → Second Appeal to HC (Sec. 100: Substantial Question of Law)', statutoryRef: 'Secs. 96 & 100 CPC', description: 'Alternatively seek Review u/s 114 BEFORE filing appeal if error is apparent on face of record.' },
      {
        id: 'rm-2',
        shape: 'decision',
        title: 'Error Apparent on Record (Same Court) OR Jurisdictional Error Disposing Suit (HC)?',
        statutoryRef: 'Sec. 114 (O.47) · Sec. 115 · Art. 227 · Surya Dev Rai / Radhey Shyam',
        description: 'Check 2002 Sec. 115 Proviso: Revision lies ONLY if reversing order would finally dispose of the suit!',
        branches: [
          { label: 'ERROR APPARENT / NEW EVIDENCE → REVIEW (SEC. 114)', targetStepId: 'rm-revw', tone: 'positive' },
          { label: 'FINAL-DISPOSAL JURISDICTIONAL ERROR → REVISION (SEC. 115 HC)', targetStepId: 'rm-revn', tone: 'neutral' },
          { label: 'INTERLOCUTORY PATENT PERVERSITY → ART. 227 HC SUPERVISORY', targetStepId: 'rm-227', tone: 'neutral' }
        ]
      },
      { id: 'rm-revw', shape: 'outcome', title: 'Review Before SAME Court (Sec. 114 & O.XLVII — 30 Days Art. 124)', statutoryRef: 'Sec. 114 & O.XLVII CPC', description: 'Not an appeal in disguise.' },
      { id: 'rm-revn', shape: 'outcome', title: 'Civil Revision Petition in High Court (Sec. 115 — 90 Days Art. 131)', statutoryRef: 'Sec. 115 CPC', description: 'Strictly jurisdictional error satisfying 2002 Proviso.' },
      { id: 'rm-227', shape: 'outcome', title: 'Art. 227 High Court Supervisory Jurisdiction (Radhey Shyam 2015)', statutoryRef: 'Art. 227 Constitution', description: 'Not Art. 226 certiorari against civil court judicial orders.' }
    ]
  }
];

export const CPC_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'cpc-dt-o7r11',
    title: 'Judge Scenario 1: O.VII R.11 Rejection Application Relying on Written Statement Limitation Plea',
    materialFacts:
      'Plaintiff sues for specific performance pleading oral extension of time. Defendant files O.VII R.11(d) application attaching his Written Statement and sale deeds to prove the suit is time-barred.',
    legalIssue: 'Can the Civil Judge rely on the Written Statement and defence documents to reject the plaint u/O.VII R.11(d)?',
    applicableProvision: 'Order VII Rule 11(d) CPC · Saleem Bhai (2003)',
    statutorySourceUrl: INDIA_CODE_CPC,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'O.VII R.11(d) applies ONLY where the bar appears from the statement IN THE PLAINT itself',
      'Written Statement and defence documents are strictly irrelevant at O.VII R.11 stage (Saleem Bhai 2003)',
      'Disputed date of refusal/extension makes limitation a mixed question of fact and law requiring trial u/O.XIV'
    ],
    burdenOfProof: 'Applicant-defendant must show bar solely from face of plaint without extrinsic evidence.',
    evidenceRequired: ['Plaint averments & plaint-annexed documents ONLY'],
    availableDefences: ['If plaint ITSELF admits refusal date >3 years ago with no valid exclusion, plaint IS rejected u/O.VII R.11(d)'],
    exceptions: ['Clever drafting creating illusory cause of action can be pierced by reading plaint meaningfully as a whole (T. Arivandandam 1977)'],
    judicialInterpretation: 'Saleem Bhai (2003) & T. Arivandandam (1977) balance preventing vexatious suits against premature dismissal of triable claims.',
    possibleFindings: [
      { condition: 'Limitation depends on disputed facts/WS documents', finding: 'Cannot reject plaint u/O.VII R.11(d)', consequenceAndRemedy: 'Dismiss O.VII R.11 IA; frame limitation as an issue u/O.XIV for trial.' },
      { condition: 'Face of plaint itself clearly shows expiry of limitation', finding: 'Barred by law u/O.VII R.11(d)', consequenceAndRemedy: 'Reject plaint (deemed decree u/s 2(2)).' }
    ]
  },
  {
    id: 'cpc-dt-resjudicata',
    title: 'Judge Scenario 2: Constructive Res Judicata (Sec. 11 Expl. IV) vs O.II R.2 Bar',
    materialFacts:
      'In Suit 1, Plaintiff sued solely for permanent injunction claiming ownership and lost on merits. In Suit 2, Plaintiff sues same Defendant for declaration of title and recovery of possession based on an alternative gift deed he already held during Suit 1.',
    legalIssue: 'Is Suit 2 barred by Constructive Res Judicata (Sec. 11 Expl. IV) and/or O.II R.2 CPC?',
    applicableProvision: 'Sec. 11 Expl. IV & Order II Rule 2 CPC · State of U.P. v. Nawab Hussain (1977)',
    statutorySourceUrl: INDIA_CODE_CPC,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Alternative title ground (gift deed) was available and "might and ought" to have been pleaded in Suit 1 (Sec. 11 Expl. IV)',
      'O.II R.2 bars splitting reliefs arising from the SAME cause of action without court leave'
    ],
    burdenOfProof: 'Defendant must produce pleadings and judgment of Suit 1 to prove identity of cause of action & issues.',
    evidenceRequired: ['Certified copies of Plaint, WS, Issues & Judgment in Suit 1'],
    availableDefences: ['If Suit 2 rests on a genuinely NEW subsequent cause of action (e.g., fresh dispossession after Suit 1), neither bar applies'],
    exceptions: ['Sec. 11 requires former suit to be heard & finally decided on merits (dismissal for default u/O.IX R.8 is NOT Res Judicata, though R.9 bars fresh suit!)'],
    judicialInterpretation: 'Nawab Hussain (1977) enforces finality of litigation against piecemeal attacks.',
    possibleFindings: [
      { condition: 'Same parties, same cause of action, gift deed existed during Suit 1', finding: 'Barred by Sec. 11 Expl. IV & O.II R.2', consequenceAndRemedy: 'Dismiss Suit 2 on preliminary/trial issue of Res Judicata.' }
    ]
  },
  {
    id: 'cpc-dt-ws-commercial',
    title: 'Judge Scenario 3: Written Statement Filed on Day 135 — Ordinary vs Commercial Suit',
    materialFacts:
      'Defendant enters appearance in a ₹25 lakh commercial supply dispute governed by the Commercial Courts Act, 2015, and seeks condonation to file Written Statement on Day 135 citing advocate illness and invoking Sec. 151 CPC.',
    legalIssue: 'Can the Commercial Court condone delay beyond 120 days using Kailash v. Nanhku or Sec. 151 CPC?',
    applicableProvision: 'Order VIII Rule 1 Proviso (Commercial Courts Act 2015) · SCG Contracts (2019)',
    statutorySourceUrl: INDIA_CODE_CPC,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'In Commercial Suits, 120-day limit from service of summons is STRICTLY MANDATORY',
      'Right to file WS forfeits automatically upon expiry of 120 days',
      'Sec. 151 inherent power CANNOT override an express statutory prohibition (SCG Contracts 2019; Manohar Lal Chopra)'
    ],
    burdenOfProof: 'Court verifies exact date of summons service.',
    evidenceRequired: ['Summons service endorsement / Bailiff report'],
    availableDefences: ['In an ORDINARY non-commercial suit, 90-day cap IS directory (Kailash v. Nanhku) and court could extend with costs'],
    exceptions: ['None in Commercial Suits once valid summons service + 120 days elapsed'],
    judicialInterpretation: 'SCG Contracts (2019) drew a sharp line between ordinary civil suits (Kailash v. Nanhku) and commercial suits.',
    possibleFindings: [
      { condition: 'Commercial Suit & 135 days elapsed since valid summons service', finding: 'Zero jurisdiction to accept WS', consequenceAndRemedy: 'Reject belated WS; forfeit right to file WS and proceed with plaintiff\'s evidence.' }
    ]
  },
  {
    id: 'cpc-dt-compromise',
    title: 'Judge Scenario 4: Fresh Suit Filed to Set Aside Fraudulent Compromise Decree (O.XXIII R.3A)',
    materialFacts:
      'Party A signs a Lok Adalat / O.XXIII R.3 compromise decree in Suit 1. Six months later, Party A files Suit 2 in another Civil Court seeking declaration that the compromise decree in Suit 1 is void for coercion/fraud.',
    legalIssue: 'Is Suit 2 maintainable before another Civil Court to challenge a compromise decree?',
    applicableProvision: 'Order XXIII Rules 3 & 3A · Sec. 96(3) CPC · Triloki Nath Singh v. Anirudh Singh (2020)',
    statutorySourceUrl: INDIA_CODE_CPC,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'O.XXIII R.3A expressly BARS any separate suit to set aside a decree on the ground that the compromise was not lawful',
      'Sec. 96(3) bars First Appeal against a consent decree',
      'Sole remedy for a party (or stranger claiming through party) is an application before the SAME court that recorded the compromise!'
    ],
    burdenOfProof: 'Defendant points out O.XXIII R.3A express bar.',
    evidenceRequired: ['Compromise memo & decree in Suit 1'],
    availableDefences: ['Recall application before the original court u/O.XXIII R.3 Proviso & Sec. 151 CPC remains open'],
    exceptions: ['Lok Adalat award u/s 21 LSA Act is challengeable ONLY via Writ Petition u/Art. 226/227 in High Court (State of Punjab v. Jalour Singh 2008)!'],
    judicialInterpretation: 'Triloki Nath Singh (2020) reaffirmed absolute finality of O.XXIII R.3A bar against independent suits.',
    possibleFindings: [
      { condition: 'Separate Suit 2 challenges lawfulness of Suit 1 compromise decree', finding: 'Expressly barred u/O.XXIII R.3A', consequenceAndRemedy: 'Reject plaint u/O.VII R.11(d) with liberty to move recall application in Suit 1 court (or Art. 227 if Lok Adalat award).' }
    ]
  },
  {
    id: 'cpc-dt-sec80',
    title: 'Judge Scenario 5: Urgent Injunction Suit Against State Government Without 2-Month Sec. 80 Notice',
    materialFacts:
      'State highway authorities arrive to demolish Plaintiff\'s compound wall tomorrow without acquisition. Plaintiff files suit today for urgent temporary injunction along with an IA u/s 80(2) CPC seeking leave to dispense with 2-month notice.',
    legalIssue: 'Must the Civil Judge dismiss the suit for lack of Sec. 80 notice, or can urgent leave be granted u/s 80(2)?',
    applicableProvision: 'Sec. 80(1) & Sec. 80(2) CPC · Bihari Chowdhary (1984)',
    statutorySourceUrl: INDIA_CODE_CPC,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 80(1) 2-month notice is mandatory in ordinary suits against Government/Public Officer',
      'Sec. 80(2) carves out an URGENT/IMMEDIATE RELIEF exception allowing institution with Court\'s leave',
      'CRITICAL PROVISO to Sec. 80(2): Court SHALL NOT grant interim relief ex parte without giving Government/Public Officer a reasonable opportunity of showing cause!'
    ],
    burdenOfProof: 'Plaintiff must establish genuine urgency warranting immediate relief.',
    evidenceRequired: ['Sec. 80(2) leave application + urgency proof (demolition notice/photos)', 'Notice served on Government Pleader'],
    availableDefences: ['If no real urgency exists, Court MUST return plaint for compliance with 2-month notice u/s 80(2) Proviso'],
    exceptions: ['Sec. 80(2) cannot bypass hearing the Government Pleader before granting interim injunction'],
    judicialInterpretation: 'Bihari Chowdhary (1984) enforced Sec. 80(1) strictly while Sec. 80(2) protects citizens facing imminent irreparable harm.',
    possibleFindings: [
      { condition: 'Genuine imminent demolition proved + Sec. 80(2) leave sought', finding: 'Grant leave u/s 80(2) & serve urgent notice on Govt Pleader', consequenceAndRemedy: 'Hear Govt Pleader on interim injunction u/O.XXXIX (never ex parte without notice u/s 80(2) Proviso!).' }
    ]
  }
];

export const CPC_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-cpc-ev',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-trial-decree-exec',
    fromLabel: 'CPC Issues, Affidavit Chief & Documentary Trial (O.XIV, O.XVIII, O.XIII)',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-g-documentary',
    toLabel: 'BSA Documentary Proof, Burden of Proof & Witness Examination',
    legalExplanation:
      'Issues framed u/O.XIV CPC fix the burden of proof u/s 104–105 BSA; documents produced u/O.XIII CPC must satisfy BSA primary/secondary & Sec. 63 electronic proof.',
    sourceReference: 'Orders XIII, XIV & XVIII CPC r/w Secs. 57–63, 104–105 BSA 2023'
  },
  {
    id: 'edge-cpc-lim',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-pleadings',
    fromLabel: 'O.VII R.11(d) Rejection, O.IX R.13 (30d) & Abatement (90d)',
    relation: 'depends_on',
    toSubjectId: 'limitation',
    toNodeId: 'lim-a-prelim',
    toLabel: 'Limitation Act Sec. 3 Bar & Arts. 120, 121, 123, 124, 131',
    legalExplanation:
      'A suit clearly barred by Sec. 3 Limitation Act on face of plaint is rejected u/O.VII R.11(d) CPC; CPC applications follow Schedule III Articles (90d LR Art. 120, 30d R.13 Art. 123).',
    sourceReference: 'O.VII R.11(d), O.IX R.13, O.XXII CPC r/w Limitation Act 1963'
  },
  {
    id: 'edge-cpc-sra',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-interim-summary',
    fromLabel: 'Temporary Injunction (O.XXXIX CPC) & Execution of Specific Performance (O.XXI R.32/34)',
    relation: 'procedure_under',
    toSubjectId: 'sra',
    toNodeId: 'sra-h-injunctions',
    toLabel: 'Specific Relief Act Sec. 37(1) Temporary Injunctions & Sec. 28 Rescission',
    legalExplanation:
      'Sec. 37(1) SRA expressly routes all temporary injunctions to O.XXXIX CPC; decrees for specific performance & injunctions are executed u/O.XXI R.32 & R.34 CPC.',
    sourceReference: 'O.XXI R.32/34 & O.XXXIX CPC r/w Secs. 28 & 37 SRA 1963'
  },
  {
    id: 'edge-cpc-tnt',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-sec9',
    fromLabel: 'Sec. 9 CPC Express Statutory Bar & O.XII R.6 Admissions',
    relation: 'exception_to',
    toSubjectId: 'tn-tenancy',
    toNodeId: 'tnt-h-hierarchy',
    toLabel: 'TNRRRLT Act Sec. 40 Civil Court Bar & Sec. 36 Rent Court Summary Procedure',
    legalExplanation:
      'Sec. 40 TNRRRLT Act expressly bars Civil Courts u/s 9 CPC for covered Tamil Nadu tenancies; Civil Courts retain jurisdiction only for Sec. 3 exempt premises & post-2019 oral tenancies.',
    sourceReference: 'Sec. 9 CPC · Secs. 3, 36 & 40 TNRRRLT Act 2017'
  },
  {
    id: 'edge-cpc-ica',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-jurisdiction',
    fromLabel: 'Sec. 20(c) Cause of Action Jurisdiction & O.XXXVII Summary Suits',
    relation: 'procedure_under',
    toSubjectId: 'contract',
    toNodeId: 'ica-a-formation',
    toLabel: 'Indian Contract Act Sec. 4 Formation (Bhagwandas Kedia) & Liquidated Debts',
    legalExplanation:
      'Where contract acceptance completes u/s 4 ICA fixes Sec. 20(c) CPC territorial jurisdiction; written liquidated-debt contracts qualify for O.XXXVII CPC Summary Suits.',
    sourceReference: 'Sec. 20(c) & O.XXXVII CPC r/w Sec. 4 ICA 1872'
  }
];

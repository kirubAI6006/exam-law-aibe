import type { VisualSubjectPackage, LegalConnectivityEdge } from '../../types/visualLearning';

const INDIA_CODE_CPC = 'https://www.indiacode.nic.in/handle/123456789/2191';
const REVIEW_DATE = '2026-12-31';

export const CPC_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'cpc',
  name: 'Code of Civil Procedure, 1908',
  shortName: 'CPC',
  tnCjSubjectId: 'tn-cj-cpc',
  aibeSubjectId: 'cpc',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete procedural architecture of Indian civil litigation from institution of plaint and jurisdictional bars to trial, decree, execution, and appellate/revisional remedies.',
  overviewMindMap: {
    id: 'cpc-root',
    title: 'Code of Civil Procedure, 1908',
    level: 'subject',
    shortExplanation: 'Procedural code governing all civil courts in India (158 Sections + 51 Orders).',
    detailedExplanation:
      'Sections lay down substantive jurisdictional and appellate principles (amendable by Legislature); First Schedule Orders & Rules prescribe step-by-step procedure (amendable by High Courts u/s 122).',
    statutory: {
      actName: 'Code of Civil Procedure, 1908',
      provision: 'Sec. 1–158 & Orders I–LI',
      lawVersion: 'CPC 1908 (Current)',
      sourceUrl: INDIA_CODE_CPC,
      verificationStatus: 'Verified',
      lastReviewedDate: REVIEW_DATE
    },
    examImportance: 'Critical',
    difficulty: 'Moderate',
    noteLinkTab: 'memory-tips',
    children: [
      {
        id: 'cpc-jurisdiction',
        title: 'Jurisdiction, Place of Suing & Bars',
        level: 'chapter',
        shortExplanation: 'Sec. 9 Civil Nature · Sec. 10 Res Sub Judice · Sec. 11 Res Judicata · Sec. 15–20 Forum.',
        detailedExplanation:
          'Civil courts try all suits of civil nature unless expressly or impliedly barred (Sec. 9). Suit must be instituted in lowest competent court (Sec. 15) according to situs of immovable property (Sec. 16) or residence/cause of action (Sec. 20).',
        statutory: {
          actName: 'Code of Civil Procedure, 1908',
          provision: 'Sec. 9, 10, 11, 15–21A',
          lawVersion: 'CPC 1908 (Current)',
          sourceUrl: INDIA_CODE_CPC,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Sec. 9: Suit of civil nature + no express/implied statutory bar',
          'Sec. 11: Same matter directly & substantially in issue + same parties/title + competent former court + heard & finally decided',
          'Sec. 15–20: Lowest pecuniary court; immovable property situs (16); defendant residence or cause of action (20)'
        ],
        exceptions: [
          'Sec. 10 stays TRIAL only, never bars institution or interim orders (O.39)',
          'Sec. 21: Territorial/pecuniary objection waived unless raised at earliest opportunity + failure of justice shown'
        ],
        caseLawPrinciples: [
          'Dhulabhai v. State of M.P. (1969): 7 principles determining implied exclusion of civil court jurisdiction',
          'Daryao v. State of U.P. (1961): Res Judicata applies to writ petitions (except Habeas Corpus)'
        ],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Res Judicata',
        children: [
          {
            id: 'cpc-sec9',
            title: 'Sec. 9 – Courts to Try All Civil Suits',
            level: 'provision',
            shortExplanation: 'Presumption in favour of civil court jurisdiction unless expressly/impliedly barred.',
            detailedExplanation:
              'Explanation I clarifies that a suit in which right to property or office is contested is of civil nature even if it depends on religious rites/ceremonies.',
            statutory: {
              actName: 'Code of Civil Procedure, 1908',
              provision: 'Section 9',
              lawVersion: 'CPC 1908 (Current)',
              sourceUrl: INDIA_CODE_CPC,
              verificationStatus: 'Verified',
              lastReviewedDate: REVIEW_DATE
            },
            examImportance: 'Critical',
            difficulty: 'Easy',
            mcqKeyword: 'Section 9'
          },
          {
            id: 'cpc-sec11',
            title: 'Sec. 11 – Res Judicata & Constructive Res Judicata',
            level: 'provision',
            shortExplanation: 'Bars re-litigation of issues finally decided; Expl. IV covers "might and ought" pleas.',
            detailedExplanation:
              'Contains 8 Explanations: Expl. IV (Constructive Res Judicata), Expl. VI (Representative suits), Expl. VII (Applies to Execution), Expl. VIII (Limited-jurisdiction court decisions bind).',
            statutory: {
              actName: 'Code of Civil Procedure, 1908',
              provision: 'Section 11 (Expl. I–VIII)',
              lawVersion: 'CPC 1908 (Current)',
              sourceUrl: INDIA_CODE_CPC,
              verificationStatus: 'Verified',
              lastReviewedDate: REVIEW_DATE
            },
            examImportance: 'Critical',
            difficulty: 'Moderate',
            mcqKeyword: 'Res Judicata'
          }
        ]
      },
      {
        id: 'cpc-pleadings',
        title: 'Pleadings, Plaint Rejection & Written Statement',
        level: 'chapter',
        shortExplanation: 'Order VI (Pleadings) · Order VII R.11 (Rejection) · Order VIII (WS, Set-off, Counter-claim).',
        detailedExplanation:
          'Pleadings state material facts, not evidence or law (O.VI R.2). Plaint is rejected on 6 statutory grounds (O.VII R.11) looking ONLY at plaint averments. Written statement due within 30 days (extendable to 90 days in non-commercial suits; strict 120 days in commercial suits).',
        statutory: {
          actName: 'Code of Civil Procedure, 1908',
          provision: 'Orders VI, VII, VIII',
          lawVersion: 'CPC 1908 (Current)',
          sourceUrl: INDIA_CODE_CPC,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'O.VII R.11(a)–(f): No cause of action, undervaluation, insufficient stamp, barred by law, non-duplicate, non-compliance with R.9',
          'O.VIII R.1: 30 days (+ up to 90 days directory in ordinary suits: Salem Advocate Bar Assn.)',
          'O.VIII R.6A: Counter-claim treated as cross-suit; survives even if plaintiff’s suit is dismissed'
        ],
        exceptions: [
          'O.VII R.13: Rejection of plaint does NOT bar filing a fresh plaint on the same cause of action',
          'Commercial Courts Act 2015: 120-day WS cap is MANDATORY (SCG Contracts v. K.S. Chamankar 2019)'
        ],
        consequences: ['Rejection of plaint is a DECREE u/s 2(2) CPC — appealable u/s 96, NOT revision!'],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Order VII'
      },
      {
        id: 'cpc-interim-summary',
        title: 'Temporary Injunctions (O.39) & Summary Suits (O.37)',
        level: 'chapter',
        shortExplanation: 'O.39 3-Test Injunction · O.37 Fast-Track Liquidated Debt Suits (10-Day Leave to Defend).',
        detailedExplanation:
          'Order XXXIX grants interim injunctions to preserve status quo; Order XXXVII applies to bills of exchange, hundis, promissory notes, and written liquidated contracts where defendant has NO automatic right to defend without leave within 10 days.',
        statutory: {
          actName: 'Code of Civil Procedure, 1908',
          provision: 'Orders XXXVII & XXXIX',
          lawVersion: 'CPC 1908 (Current)',
          sourceUrl: INDIA_CODE_CPC,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'O.39 Triple Test: (1) Prima Facie Case, (2) Balance of Convenience, (3) Irreparable Injury',
          'O.37: Defendant must enter appearance within 10 days of summons and apply for Leave to Defend'
        ],
        remedies: ['Disobedience of O.39 injunction: attachment of property or up to 3 months civil prison (O.39 R.2A)'],
        examImportance: 'High',
        difficulty: 'Moderate',
        mcqKeyword: 'Injunction'
      },
      {
        id: 'cpc-trial-decree-exec',
        title: 'Issues (O.14), Judgment/Decree (O.20) & Execution (O.21)',
        level: 'chapter',
        shortExplanation: 'Sec. 89 ADR · O.14 Issues · O.20 Decree · Sec. 38–74 & O.21 Execution.',
        detailedExplanation:
          'Court frames issues of fact & law (O.14), explores ADR (Sec. 89), pronounces judgment (O.20) deciding every issue (O.20 R.5), and executes decrees under Sec. 38–74 & O.21 (106 rules). Executing court cannot go behind the decree.',
        statutory: {
          actName: 'Code of Civil Procedure, 1908',
          provision: 'Sec. 2(2), 38–74, 89 · Orders XIV, XX, XXI',
          lawVersion: 'CPC 1908 (Current)',
          sourceUrl: INDIA_CODE_CPC,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Sec. 47: All questions between parties relating to execution, discharge or satisfaction decided by executing court (no separate suit)',
          'Sec. 60(1)(i) & (ia): Salary attachment limit — 1/3rd exempt (2/3rd attachable) for maintenance; first ₹1,000 + 2/3rd exempt for other decrees'
        ],
        exceptions: ['Sec. 56: Prohibition of arrest or detention of WOMEN in execution of a decree for payment of money'],
        examImportance: 'Critical',
        difficulty: 'Difficult',
        mcqKeyword: 'Execution'
      },
      {
        id: 'cpc-appeals',
        title: 'Appeals, Reference, Review & Revision',
        level: 'chapter',
        shortExplanation: '1st Appeal (96) · 2nd Appeal (100) · Misc. Appeal (104/O.43) · Ref (113) · Review (114) · Revision (115).',
        detailedExplanation:
          'First Appeal (Sec. 96) lies on fact & law as of right (except consent decree u/s 96(3) or petty suits ≤ ₹10,000 u/s 96(4)). Second Appeal (Sec. 100) lies to High Court ONLY on a "Substantial Question of Law". Revision (Sec. 115) lies to High Court strictly for jurisdictional error where NO appeal lies.',
        statutory: {
          actName: 'Code of Civil Procedure, 1908',
          provision: 'Sec. 96, 100, 104, 113, 114, 115 · Orders XLI–XLVII',
          lawVersion: 'CPC 1908 (Current)',
          sourceUrl: INDIA_CODE_CPC,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Appeal'
      }
    ]
  },
  flowcharts: [
    {
      id: 'cpc-suit-flow',
      title: 'Civil Suit Institution, Plaint Scrutiny & Trial Flowchart',
      subtitle: 'Step-by-step procedural flow with branching decisions for Return vs Rejection of Plaint & Ex-Parte vs Contested Trial',
      localRuleNote: 'Pecuniary jurisdiction limits of District Munsif / Sub-Judge / District Judge vary by State Civil Courts Act (check Tamil Nadu Civil Courts Act amendments).',
      verificationStatus: 'Verified',
      sourceUrl: INDIA_CODE_CPC,
      steps: [
        {
          id: 'cpc-f1',
          shape: 'terminator',
          title: 'START: Presentation of Plaint',
          statutoryRef: 'Sec. 26 · Order IV & VII CPC',
          description: 'Plaintiff institutes suit by presenting plaint in duplicate with court fee & documents.',
          nextStepId: 'cpc-f2'
        },
        {
          id: 'cpc-f2',
          shape: 'decision',
          title: 'Does Court Have Territorial & Pecuniary Jurisdiction?',
          statutoryRef: 'Sec. 9, 15–20 · Order VII Rule 10',
          description: 'Check civil nature (Sec. 9), lowest competent court (Sec. 15), and territorial situs/residence (Sec. 16–20).',
          localRuleWarning: 'Tamil Nadu pecuniary slabs are governed by TN Civil Courts Act (verify latest state gazette notification).',
          branches: [
            { label: 'NO → Return Plaint (O.VII R.10)', targetStepId: 'cpc-f2-no', tone: 'negative' },
            { label: 'YES → Scrutinize O.VII R.11 Grounds', targetStepId: 'cpc-f3', tone: 'positive' }
          ]
        },
        {
          id: 'cpc-f2-no',
          shape: 'exception',
          title: 'Return of Plaint for Proper Court',
          statutoryRef: 'Order VII Rule 10 & 10A',
          description: 'Plaint returned with endorsement for presentation before competent court. Appealable as Order under O.43 R.1(a).',
          remedyOrAppeal: 'Misc. Appeal u/O.43 R.1(a) CPC'
        },
        {
          id: 'cpc-f3',
          shape: 'decision',
          title: 'Is Plaint Hit by Any of 6 Grounds u/O.VII R.11?',
          statutoryRef: 'Order VII Rule 11(a)–(f)',
          description: 'Check plaint averments ONLY: no cause of action, barred by limitation/statute, undervaluation, insufficient stamp.',
          branches: [
            { label: 'YES → Reject Plaint (Decree u/s 2(2))', targetStepId: 'cpc-f3-yes', tone: 'negative' },
            { label: 'NO → Issue Summons (O.V)', targetStepId: 'cpc-f4', tone: 'positive' }
          ]
        },
        {
          id: 'cpc-f3-yes',
          shape: 'outcome',
          title: 'OUTCOME: Plaint Rejected (Deemed Decree)',
          statutoryRef: 'Sec. 2(2) · O.VII R.11 & R.13',
          description: 'Rejection amounts to a decree appealable u/s 96. Fresh suit on same cause of action is NOT barred (O.VII R.13).',
          remedyOrAppeal: 'First Appeal u/s 96 CPC (or fresh plaint u/O.VII R.13)'
        },
        {
          id: 'cpc-f4',
          shape: 'document',
          title: 'Summons & Written Statement',
          statutoryRef: 'Order V · Order VIII Rule 1',
          description: 'Defendant files Written Statement (+ Set-off/Counter-claim u/O.VIII R.6/6A).',
          timeLimit: '30 days (extendable to 90 days ordinary; strict 120 days commercial)',
          courtDiscretion: 'Court may proceed Ex-Parte (O.IX R.6) if defendant defaults after due service.',
          nextStepId: 'cpc-f5'
        },
        {
          id: 'cpc-f5',
          shape: 'process',
          title: 'ADR Screening, Framing of Issues & Trial',
          statutoryRef: 'Sec. 89 · Orders XIV, XVI–XVIII',
          description: 'Explore ADR (Sec. 89); frame issues of fact & law (O.14); record Plaintiff & Defendant evidence + arguments.',
          nextStepId: 'cpc-f6'
        },
        {
          id: 'cpc-f6',
          shape: 'outcome',
          title: 'END: Judgment, Decree, Execution & Appeals',
          statutoryRef: 'Order XX · Order XXI · Sec. 96, 100, 114, 115',
          description: 'Pronounce judgment on all issues (O.20 R.5), draw decree, execute u/O.21, or challenge via Appeal/Review/Revision.',
          remedyOrAppeal: '1st Appeal (Sec. 96) → 2nd Appeal on Substantial Question of Law (Sec. 100)'
        }
      ]
    }
  ],
  decisionTrees: [
    {
      id: 'cpc-dt-o7r11',
      title: 'Judicial Decision Tree: Application for Rejection of Plaint (Order VII Rule 11)',
      materialFacts:
        'Defendant files an IA under Order VII Rule 11(a) & (d) seeking rejection of a suit for declaration and possession, arguing the suit is barred by limitation and discloses no cause of action, attaching sale deeds in defence.',
      legalIssue:
        'Whether the trial court can examine the Written Statement or defendant’s documents while deciding an Order VII Rule 11 application, and whether limitation bars the plaint at the threshold.',
      applicableProvision: 'Order VII Rule 11(a) & (d) read with Section 2(2) & Order VII Rule 13 CPC',
      statutorySourceUrl: INDIA_CODE_CPC,
      verificationStatus: 'Verified',
      essentialIngredients: [
        'Court must read the plaint as a whole in a meaningful (not formal) manner',
        'Averments in the plaint are assumed to be true at this stage',
        'Bar of law (e.g., Limitation Act / Sec. 9 bar) must appear EX FACIE from statements in the plaint itself'
      ],
      burdenOfProof: 'Applicant-Defendant must demonstrate from plaint averments alone that the suit is manifestly vexatious or barred by law.',
      evidenceRequired: [
        'Plaint averments read in entirety',
        'Documents explicitly annexed to and relied upon in the plaint (part of plaint)'
      ],
      availableDefences: [
        'Limitation is a mixed question of law and fact requiring trial evidence',
        'Clever drafting cannot create an illusory cause of action (T. Arivandandam)'
      ],
      exceptions: [
        'Partial rejection of a plaint is NOT permissible — plaint must be rejected as a whole or not at all (Sejal Glass Ltd. 2019)'
      ],
      judicialInterpretation:
        'Supreme Court in Dahiben v. Arvindbhai Kalyanji Bhanusali (2020) and Saleem Bhai v. State of Maharashtra (2003) held that Written Statement and defence documents are wholly irrelevant at O.VII R.11 stage; however, sham/time-barred plaints must be nipped in the bud.',
      academicNote: 'Distinguish O.VII R.11 rejection (threshold scrutiny of plaint) from O.XIV R.2 preliminary issue (decided after pleadings).',
      possibleFindings: [
        {
          condition: 'Plaint ex facie barred by limitation or discloses zero cause of action',
          finding: 'Allow IA; reject plaint as a whole under O.VII R.11(a)/(d).',
          consequenceAndRemedy: 'Order is a deemed Decree u/s 2(2) CPC → Plaintiff’s remedy is First Appeal u/s 96 (NOT Revision u/s 115).'
        },
        {
          condition: 'Limitation requires factual evidence (e.g., date of knowledge of fraud)',
          finding: 'Dismiss IA; direct issue of limitation to be tried along with other issues.',
          consequenceAndRemedy: 'Defendant may challenge dismissal via Revision u/s 115 CPC (if allowing IA would have disposed of suit).'
        }
      ]
    }
  ],
  quickRevisionPoints: [
    'Sec. 10 stays TRIAL only; Sec. 11 bars SUIT/ISSUE completely (8 Explanations).',
    'Order VII Rule 10 (Return = Appealable Order O.43) vs Order VII Rule 11 (Rejection = Deemed Decree u/s 2(2), Appeal u/s 96).',
    'Sec. 56 prohibits arrest/detention of women in execution of money decrees.',
    'Sec. 100 Second Appeal lies ONLY on a Substantial Question of Law.'
  ]
};

export const CPC_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-cpc-ev-1',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-trial-decree-exec',
    fromLabel: 'CPC Order XVIII (Trial & Recording Evidence)',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-relevancy',
    toLabel: 'IEA/BSA Relevancy, Proof & Examination of Witnesses',
    legalExplanation: 'Facts pleaded under CPC Orders VI–VIII must be proved strictly through admissible oral/documentary/electronic evidence under IEA/BSA.',
    sourceReference: 'Order XVIII CPC r/w Sec. 5, 59–65B IEA / Sec. 3, 54–63 BSA'
  },
  {
    id: 'edge-cpc-const-1',
    fromSubjectId: 'cpc',
    fromNodeId: 'cpc-sec11',
    fromLabel: 'CPC Sec. 11 (Res Judicata)',
    relation: 'cross_reference',
    toSubjectId: 'constitution',
    toNodeId: 'const-writs',
    toLabel: 'Art. 32 & 226 Writ Jurisdiction',
    legalExplanation: 'Principles of Res Judicata apply to Art. 32 petitions after dismissal of Art. 226 petition on merits, EXCEPT Habeas Corpus (Daryao v. State of U.P.).',
    sourceReference: 'Sec. 11 CPC & Art. 32/226 Constitution (Daryao 1961)'
  }
];

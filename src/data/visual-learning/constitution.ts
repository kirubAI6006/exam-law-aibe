import type { VisualSubjectPackage, LegalConnectivityEdge } from '../../types/visualLearning';

const INDIA_CODE_CONST = 'https://www.indiacode.nic.in/handle/123456789/15240';
const REVIEW_DATE = '2026-12-31';

export const CONSTITUTION_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'constitution',
  name: 'Constitution of India',
  shortName: 'Constitution',
  tnCjSubjectId: 'tn-cj-constitution',
  aibeSubjectId: 'constitutional-law',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Supreme law of India: Fundamental Rights, Golden Triangle (Arts. 14, 19, 21), Writs (Arts. 32 & 226), Basic Structure Doctrine, Federalism, Judiciary, and Emergency Powers.',
  overviewMindMap: {
    id: 'const-root',
    title: 'Constitution of India, 1950',
    level: 'subject',
    shortExplanation: 'Supremacy of Constitution, Judicial Review, Federal Structure & Fundamental Rights.',
    detailedExplanation:
      'Governs distribution of legislative, executive, and judicial powers between Union and States while guaranteeing enforceable Fundamental Rights in Part III.',
    statutory: {
      actName: 'Constitution of India',
      provision: 'Preamble, Parts I–XXII & Schedules 1–12',
      lawVersion: 'Constitution of India (Current)',
      sourceUrl: INDIA_CODE_CONST,
      verificationStatus: 'Verified',
      lastReviewedDate: REVIEW_DATE
    },
    examImportance: 'Critical',
    difficulty: 'Moderate',
    noteLinkTab: 'quick-ref',
    children: [
      {
        id: 'const-fr',
        title: 'Part III – Fundamental Rights & Golden Triangle',
        level: 'chapter',
        shortExplanation: 'Art. 12 State · Art. 13 Judicial Review · Art. 14 Equality · Art. 19 Freedoms · Art. 21 Life & Liberty.',
        detailedExplanation:
          'Articles 14, 19, and 21 are not isolated silos — any law depriving personal liberty must satisfy all three (Maneka Gandhi 1978). Art. 13 voids pre- and post-constitutional laws inconsistent with Part III.',
        statutory: {
          actName: 'Constitution of India',
          provision: 'Articles 12–35',
          lawVersion: 'Constitution of India (Current)',
          sourceUrl: INDIA_CODE_CONST,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Art. 14: Reasonable classification (Intelligible Differentia + Rational Nexus) + Non-Arbitrariness (E.P. Royappa)',
          'Art. 19(1)(a)–(g): Available ONLY to Citizens; subject to reasonable restrictions in Art. 19(2)–(6)',
          'Art. 21: Fair, just & reasonable procedure; includes Privacy (Puttaswamy 2017) & Dignity'
        ],
        exceptions: [
          'Art. 15, 16, 19, 29, 30 apply ONLY to Citizens; Art. 14, 20, 21, 21A, 22, 25–28 apply to ALL Persons',
          'Art. 20 & 21 can NEVER be suspended even during National Emergency (44th Amendment, Art. 359)'
        ],
        caseLawPrinciples: [
          'Maneka Gandhi v. UOI (1978): Golden Triangle (14–19–21) + substantive due process',
          'Justice K.S. Puttaswamy v. UOI (2017): 9-judge bench held Privacy is a Fundamental Right u/A 21'
        ],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Article 21'
      },
      {
        id: 'const-writs',
        title: 'Constitutional Remedies & Writs (Art. 32 vs Art. 226)',
        level: 'chapter',
        shortExplanation: '5 Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.',
        detailedExplanation:
          'Art. 32 is itself a Fundamental Right (SC cannot refuse for FR violation). Art. 226 is broader: High Courts enforce BOTH Fundamental Rights AND any other legal right.',
        statutory: {
          actName: 'Constitution of India',
          provision: 'Articles 32 & 226',
          lawVersion: 'Constitution of India (Current)',
          sourceUrl: INDIA_CODE_CONST,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Habeas Corpus: Against illegal detention (public or private)',
          'Mandamus: Command to perform public duty (not against President/Governor)',
          'Prohibition (pending proceeding) vs Certiorari (quash completed order)',
          'Quo Warranto: Challenge usurpation of public office (no strict locus standi)'
        ],
        examImportance: 'Critical',
        difficulty: 'Easy',
        mcqKeyword: 'Writ'
      },
      {
        id: 'const-amendment',
        title: 'Constitutional Amendments & Basic Structure (Art. 368)',
        level: 'chapter',
        shortExplanation: 'Kesavananda Bharati (1973) · Minerva Mills (1980) · I.R. Coelho (2007).',
        detailedExplanation:
          'Parliament can amend any part of the Constitution under Art. 368, including Fundamental Rights, provided the Basic Structure (supremacy of Constitution, secularism, federalism, judicial review, separation of powers) is not destroyed.',
        statutory: {
          actName: 'Constitution of India',
          provision: 'Article 368 & Ninth Schedule',
          lawVersion: 'Constitution of India (Current)',
          sourceUrl: INDIA_CODE_CONST,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        caseLawPrinciples: [
          'Kesavananda Bharati (1973): 13-judge bench established Basic Structure Doctrine',
          'I.R. Coelho (2007): Laws placed in 9th Schedule after 24 April 1973 open to Basic Structure review'
        ],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Basic Structure'
      },
      {
        id: 'const-federal-emerg',
        title: 'Federalism, Judiciary & Emergency Provisions',
        level: 'chapter',
        shortExplanation: 'Art. 245–254 Legislative Lists · Art. 124/136/141/142 SC · Art. 352/356/360 Emergency.',
        detailedExplanation:
          'Seventh Schedule divides powers into Union, State, and Concurrent Lists (Art. 246; Pith & Substance; Repugnancy Art. 254). Emergency: Art. 352 (National — Armed Rebellion post-44th Amend.), Art. 356 (President’s Rule — justiciable per S.R. Bommai 1994), Art. 360 (Financial — never proclaimed).',
        statutory: {
          actName: 'Constitution of India',
          provision: 'Articles 124–147, 245–254, 352–360',
          lawVersion: 'Constitution of India (Current)',
          sourceUrl: INDIA_CODE_CONST,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        examImportance: 'High',
        difficulty: 'Moderate',
        mcqKeyword: 'Emergency'
      }
    ]
  },
  flowcharts: [
    {
      id: 'const-writ-flow',
      title: 'Constitutional Validity & Writ Remedy Decision Flowchart',
      subtitle: 'How a Court tests State action under Art. 12/13 and selects Art. 32 vs Art. 226',
      verificationStatus: 'Verified',
      sourceUrl: INDIA_CODE_CONST,
      steps: [
        {
          id: 'c-f1',
          shape: 'terminator',
          title: 'START: Challenge to Statute or Executive Action',
          statutoryRef: 'Articles 12, 13, 32, 226',
          description: 'Petitioner challenges an Act, Rule, Notification, or administrative order.',
          nextStepId: 'c-f2'
        },
        {
          id: 'c-f2',
          shape: 'decision',
          title: 'Is Respondent "State" u/A 12 (or performing public duty)?',
          statutoryRef: 'Article 12 (Ajay Hasia Test)',
          description: 'Check deep & pervasive State control, financial funding, or statutory public duty.',
          branches: [
            { label: 'NO → Ordinary Civil Suit (except Habeas Corpus / Art. 17/23/24)', targetStepId: 'c-f2-no', tone: 'negative' },
            { label: 'YES → Check Right Infringed', targetStepId: 'c-f3', tone: 'positive' }
          ]
        },
        {
          id: 'c-f2-no',
          shape: 'exception',
          title: 'Private Dispute — Civil/Statutory Remedy',
          statutoryRef: 'Sec. 9 CPC',
          description: 'Writ generally does not lie against purely private bodies except Habeas Corpus or horizontal FRs (Arts. 17, 23, 24).'
        },
        {
          id: 'c-f3',
          shape: 'decision',
          title: 'Is a Fundamental Right (Part III) Infringed?',
          statutoryRef: 'Articles 14–32 vs Legal Rights',
          description: 'Distinguish Part III Fundamental Rights from ordinary statutory/contractual rights.',
          branches: [
            { label: 'YES (FR) → SC (Art. 32) OR HC (Art. 226)', targetStepId: 'c-f4', tone: 'positive' },
            { label: 'NO (Legal Right Only) → HC Only (Art. 226)', targetStepId: 'c-f3-hc', tone: 'neutral' }
          ]
        },
        {
          id: 'c-f3-hc',
          shape: 'process',
          title: 'High Court Writ u/A 226 (Subject to Alternative Remedy Rule)',
          statutoryRef: 'Article 226',
          description: 'HC exercises discretionary jurisdiction; usually expects exhaustion of statutory appeal unless violation of natural justice or lack of jurisdiction (Whirlpool Corp. 1998).'
        },
        {
          id: 'c-f4',
          shape: 'outcome',
          title: 'END: Constitutional Scrutiny & Writ Relief',
          statutoryRef: 'Art. 13 (Severability / Eclipse) · Art. 32/226',
          description: 'Apply Golden Triangle (14–19–21) & Proportionality Test; strike down unconstitutional portion (Doctrine of Severability) and issue appropriate Writ.'
        }
      ]
    }
  ],
  decisionTrees: [
    {
      id: 'const-dt-art21',
      title: 'Judicial Decision Tree: Testing State Infringement of Art. 21 Privacy / Personal Liberty',
      materialFacts:
        'State issues an executive circular mandating biometric tracking of citizens for availing a public subsidy without enacting a parent statute.',
      legalIssue:
        'Whether an executive order without legislative backing can restrict the Fundamental Right to Privacy under Article 21.',
      applicableProvision: 'Articles 14, 19, 21 & 13(2) Constitution of India',
      statutorySourceUrl: INDIA_CODE_CONST,
      verificationStatus: 'Verified',
      essentialIngredients: [
        '1. Legality: Must be backed by a valid enacted LAW (executive circular alone fails!)',
        '2. Legitimate State Aim: Rational nexus to a legitimate public goal',
        '3. Proportionality: Least intrusive means; balance between right and State goal',
        '4. Procedural Safeguards: Protection against abuse of State power'
      ],
      burdenOfProof: 'Once petitioner shows prima facie infringement of Art. 21, burden shifts to the State to justify restriction under the 4-fold test.',
      evidenceRequired: [
        'Text of impugned executive circular / statute',
        'Data showing necessity and absence of less intrusive alternatives'
      ],
      availableDefences: ['Compelling public interest / national security / statutory welfare delivery'],
      exceptions: ['Reasonable, proportionate statutory restrictions passed by competent Legislature'],
      judicialInterpretation:
        'Justice K.S. Puttaswamy v. Union of India (2017, 9-Judge Bench) established the 3/4-fold proportionality standard for any invasion of privacy under Art. 21.',
      possibleFindings: [
        {
          condition: 'No enacted statute authorizes the restriction (mere executive circular)',
          finding: 'Fails Prong 1 (Legality) immediately.',
          consequenceAndRemedy: 'Quash executive circular as unconstitutional under Art. 21 r/w Art. 13(2).'
        },
        {
          condition: 'Valid statute exists and satisfies aim, necessity & proportionality',
          finding: 'Restriction upheld as constitutionally valid.',
          consequenceAndRemedy: 'Dismiss challenge; direct strict adherence to statutory privacy safeguards.'
        }
      ]
    }
  ],
  quickRevisionPoints: [
    'Art. 14 + 19 + 21 = Golden Triangle (Maneka Gandhi 1978).',
    'Art. 226 (HC) is WIDER than Art. 32 (SC) — covers FRs + Legal Rights.',
    'Art. 20 & 21 can NEVER be suspended even in National Emergency (44th Amend.).',
    'Basic Structure applies to post-24 April 1973 Ninth Schedule laws (I.R. Coelho 2007).'
  ]
};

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
    legalExplanation: 'Art. 20(3) bars testimonial compulsion (narco-analysis/polygraph without consent — Selvi v. State of Karnataka 2010), while Sec. 27 IEA / 23 BSA remains valid for non-compelled discovery facts (State of Bombay v. Kathi Kalu Oghad).',
    sourceReference: 'Art. 20(3) Constitution r/w Sec. 27 IEA / Sec. 23 BSA 2023'
  }
];

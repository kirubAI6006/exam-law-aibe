import type { VisualSubjectPackage, LegalConnectivityEdge } from '../../types/visualLearning';

const INDIA_CODE_BSA = 'https://www.indiacode.nic.in/handle/123456789/20063';
const REVIEW_DATE = '2026-12-31';

export const EVIDENCE_BSA_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'evidence-bsa',
  name: 'Evidence Law (IEA 1872 & BSA 2023)',
  shortName: 'Evidence / BSA',
  tnCjSubjectId: 'tn-cj-evidence',
  aibeSubjectId: 'evidence-act',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Dual-version Evidence map keeping Indian Evidence Act, 1872 (Historical) and Bharatiya Sakshya Adhiniyam, 2023 (Current) strictly distinct: Relevancy, Confessions, Dying Declarations, Electronic Records, and Burden of Proof.',
  overviewMindMap: {
    id: 'ev-root',
    title: 'Evidence Law: IEA 1872 (Historical) & BSA 2023 (Current)',
    level: 'subject',
    shortExplanation: 'Relevancy → Admissibility → Proof → Evidentiary Weight (Lex Fori).',
    detailedExplanation:
      'BSA 2023 replaced IEA 1872 effective 1 July 2024 (170 Sections replacing 167). Both versions are maintained separately below to prevent section-numbering confusion.',
    statutory: {
      actName: 'Bharatiya Sakshya Adhiniyam, 2023 (replacing IEA 1872)',
      provision: 'Sec. 1–170 BSA 2023 / Sec. 1–167 IEA 1872',
      lawVersion: 'BSA 2023 (Current) & IEA 1872 (Historical)',
      sourceUrl: INDIA_CODE_BSA,
      verificationStatus: 'Verified',
      lastReviewedDate: REVIEW_DATE
    },
    examImportance: 'Critical',
    difficulty: 'Moderate',
    noteLinkTab: 'memory-tips',
    children: [
      {
        id: 'ev-relevancy',
        title: 'Relevancy of Facts & Res Gestae',
        level: 'chapter',
        shortExplanation: 'Sec. 5–11 IEA ↔ Sec. 3–9 BSA · Res Gestae (6 IEA / 4 BSA) · TIP (9 IEA / 7 BSA) · Alibi (11 IEA / 9 BSA).',
        detailedExplanation:
          'Evidence may be given ONLY of facts in issue and legally relevant facts. All admissible facts are relevant, but not all logically relevant facts are legally admissible.',
        statutory: {
          actName: 'Bharatiya Sakshya Adhiniyam, 2023',
          provision: 'Sec. 3–9 BSA (Historical: Sec. 5–11 IEA)',
          lawVersion: 'BSA 2023 (Current)',
          sourceUrl: INDIA_CODE_BSA,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Res Gestae (Sec. 4 BSA / 6 IEA): Spontaneous acts/statements forming part of same transaction',
          'Test Identification Parade (Sec. 7 BSA / 9 IEA): Corroborative only, NOT substantive evidence',
          'Plea of Alibi (Sec. 9 BSA / 11 IEA): Burden strictly on accused'
        ],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Res Gestae'
      },
      {
        id: 'ev-confession',
        title: 'Admissions & Confessions (Police Bar & Discovery)',
        level: 'chapter',
        shortExplanation: 'Police Bar (25–26 IEA / 23(1)-(2) BSA) · Discovery Proviso (27 IEA / 23 Proviso BSA).',
        detailedExplanation:
          'Confession to a police officer or in police custody (without Magistrate) is inadmissible, EXCEPT so much of the information as distinctly relates to a fact thereby discovered.',
        statutory: {
          actName: 'Bharatiya Sakshya Adhiniyam, 2023',
          provision: 'Sec. 22–24 BSA (Historical: Sec. 24–30 IEA)',
          lawVersion: 'BSA 2023 (Current)',
          sourceUrl: INDIA_CODE_BSA,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        ingredients: [
          'Sec. 22 BSA (24, 28, 29 IEA): Inducement/threat/promise vitiates confession',
          'Sec. 23(1)-(2) BSA (25–26 IEA): Confession to police or in custody inadmissible',
          'Sec. 23 Proviso BSA (27 IEA): Distinctly discovered fact is admissible (Pulukuri Kottaya 1947)'
        ],
        exceptions: ['Confession of co-accused (Sec. 24 BSA / 30 IEA) is NOT substantive evidence — only corroborative (Kashmira Singh 1952)'],
        examImportance: 'Critical',
        difficulty: 'Moderate',
        mcqKeyword: 'Confession'
      },
      {
        id: 'ev-dying-decl',
        title: 'Dying Declaration & Hearsay Exceptions',
        level: 'chapter',
        shortExplanation: 'Sec. 32(1) IEA ↔ Sec. 26(a) BSA · Sole basis of conviction if truthful & voluntary.',
        detailedExplanation:
          'Statement of a person who is dead as to cause of death or circumstances of transaction resulting in death (Pakala Narayana Swami 1939). Under Indian law, expectation of imminent death is NOT required (unlike English law).',
        statutory: {
          actName: 'Bharatiya Sakshya Adhiniyam, 2023',
          provision: 'Sec. 26(a) BSA (Historical: Sec. 32(1) IEA)',
          lawVersion: 'BSA 2023 (Current)',
          sourceUrl: INDIA_CODE_BSA,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        caseLawPrinciples: [
          'Khushal Rao v. State of Bombay (1958): Truthful dying declaration can be sole basis of conviction without corroboration',
          'Laxman v. State of Maharashtra (2002): Doctor’s fitness certificate is rule of caution, not mandatory if recorder satisfied'
        ],
        examImportance: 'Critical',
        difficulty: 'Easy',
        mcqKeyword: 'Dying Declaration'
      },
      {
        id: 'ev-electronic',
        title: 'Documentary & Electronic Evidence (Sec. 65B IEA ↔ Sec. 63 BSA)',
        level: 'chapter',
        shortExplanation: 'BSA Sec. 57 Expl. 4–7 expands Primary Electronic Records · Sec. 63 BSA requires Schedule Certificate.',
        detailedExplanation:
          'Original electronic device/primary record needs no certificate; secondary electronic output (printout/pendrive/CD) strictly requires a certificate (Sec. 65B(4) IEA / Sec. 63(4) BSA + Hash Value in BSA Schedule).',
        statutory: {
          actName: 'Bharatiya Sakshya Adhiniyam, 2023',
          provision: 'Sec. 57, 61, 63 BSA (Historical: Sec. 62, 65A, 65B IEA)',
          lawVersion: 'BSA 2023 (Current)',
          sourceUrl: INDIA_CODE_BSA,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        caseLawPrinciples: [
          'Arjun Panditrao Khotkar v. Kailash Kushanrao (2020): Sec. 65B(4) certificate mandatory for secondary electronic evidence'
        ],
        examImportance: 'Critical',
        difficulty: 'Difficult',
        mcqKeyword: '65B'
      },
      {
        id: 'ev-burden',
        title: 'Burden of Proof, Presumptions & Estoppel',
        level: 'chapter',
        shortExplanation: 'Sec. 101–114A IEA ↔ Sec. 104–120 BSA · Estoppel (115 IEA / 121 BSA).',
        detailedExplanation:
          'Burden of Proof (Sec. 104 BSA / 101 IEA) never shifts; Onus of Proof (Sec. 105 BSA / 102 IEA) shifts continuously. Criminal exception burden lies on accused (Sec. 108 BSA / 105 IEA — preponderance of probabilities).',
        statutory: {
          actName: 'Bharatiya Sakshya Adhiniyam, 2023',
          provision: 'Sec. 104–121 BSA (Historical: Sec. 101–115 IEA)',
          lawVersion: 'BSA 2023 (Current)',
          sourceUrl: INDIA_CODE_BSA,
          verificationStatus: 'Verified',
          lastReviewedDate: REVIEW_DATE
        },
        examImportance: 'High',
        difficulty: 'Moderate',
        mcqKeyword: 'Burden of Proof'
      }
    ]
  },
  flowcharts: [
    {
      id: 'ev-electronic-flow',
      title: 'Electronic Evidence Admissibility Flowchart (Sec. 65B IEA / Sec. 63 BSA)',
      subtitle: 'Primary Device vs Secondary Output Certificate Decision Path (Arjun Panditrao Khotkar + BSA 2023)',
      verificationStatus: 'Verified',
      sourceUrl: INDIA_CODE_BSA,
      steps: [
        {
          id: 'ev-f1',
          shape: 'terminator',
          title: 'START: Party Tenders Electronic Record',
          statutoryRef: 'Sec. 61 & 63 BSA / Sec. 65A & 65B IEA',
          description: 'CCTV footage, WhatsApp chat, email, call detail record, or server log tendered in evidence.',
          nextStepId: 'ev-f2'
        },
        {
          id: 'ev-f2',
          shape: 'decision',
          title: 'Is Original Primary Electronic Device/Record Produced in Court?',
          statutoryRef: 'Sec. 57 Expl. 4–7 BSA / Sec. 62 IEA',
          description: 'Check if original phone/hard-drive/server or BSA primary electronic copy (proper custody/automated storage) is produced.',
          branches: [
            { label: 'YES (Primary) → No Certificate Needed', targetStepId: 'ev-f2-yes', tone: 'positive' },
            { label: 'NO (Secondary Copy: CD/Pendrive/Printout) → Check Certificate', targetStepId: 'ev-f3', tone: 'neutral' }
          ]
        },
        {
          id: 'ev-f2-yes',
          shape: 'outcome',
          title: 'ADMISSIBLE as Primary Electronic Evidence',
          statutoryRef: 'Sec. 57 BSA (Arjun Panditrao Khotkar 2020)',
          description: 'Admissible directly upon proof of ownership/authorship without Sec. 65B(4) / Sec. 63(4) certificate.'
        },
        {
          id: 'ev-f3',
          shape: 'decision',
          title: 'Is Valid Certificate (Sec. 63(4) BSA / 65B(4) IEA) Attached?',
          statutoryRef: 'Sec. 63(4) + Schedule BSA / Sec. 65B(4) IEA',
          description: 'BSA requires Part A (person in control) + Part B (expert) with Hash Value; IEA requires signed certificate by person in lawful control.',
          branches: [
            { label: 'YES → Admissible (Test Authenticity & Weight)', targetStepId: 'ev-f4-ok', tone: 'positive' },
            { label: 'NO (Party Tried & Refused by Custodian) → Court Summons', targetStepId: 'ev-f3-summons', tone: 'neutral' },
            { label: 'NO (Unexplained Omission) → INADMISSIBLE', targetStepId: 'ev-f4-bar', tone: 'negative' }
          ]
        },
        {
          id: 'ev-f3-summons',
          shape: 'exception',
          title: 'Court Order Directing Custodian to Produce Certificate',
          statutoryRef: 'Sec. 168 BSA / Sec. 165 IEA · Sec. 94 BNSS / 91 CrPC',
          description: 'If party made all efforts but custodian refused, court may summon certificate under Arjun Panditrao Khotkar directions.'
        },
        {
          id: 'ev-f4-ok',
          shape: 'outcome',
          title: 'ADMISSIBLE: Evaluate Probative Weight & Tampering',
          statutoryRef: 'Sec. 63 BSA / Sec. 65B IEA',
          description: 'Record enters evidence; court still evaluates reliability, chain of custody, and integrity.'
        },
        {
          id: 'ev-f4-bar',
          shape: 'outcome',
          title: 'INADMISSIBLE: Excluded from Consideration',
          statutoryRef: 'Anvar P.V. (2014) & Arjun Panditrao (2020)',
          description: 'Oral evidence cannot substitute mandatory electronic certificate for secondary electronic copies.'
        }
      ]
    }
  ],
  decisionTrees: [
    {
      id: 'ev-dt-sec27',
      title: 'Judicial Decision Tree: Admissibility of Discovery Statement (Sec. 27 IEA / Sec. 23 Proviso BSA)',
      materialFacts:
        'Accused in police custody states: "I murdered X with a knife and hid the knife under the banyan tree behind my house." Police recover a blood-stained knife from that spot.',
      legalIssue:
        'Which portion of the custodial statement is admissible and which portion must be excised?',
      applicableProvision: 'Section 23 Proviso BSA 2023 (Historical: Section 27 IEA 1872)',
      statutorySourceUrl: INDIA_CODE_BSA,
      verificationStatus: 'Verified',
      essentialIngredients: [
        '1. Maker must be accused of an offence',
        '2. Must be in custody of a police officer',
        '3. Fact must be discovered in consequence of information received',
        '4. Only the portion DISTINCTLY relating to the discovered fact is admissible'
      ],
      burdenOfProof: 'Prosecution must prove disclosure statement (panchnama), recovery from concealed place not already known to police, and link to crime.',
      evidenceRequired: [
        'Disclosure memo attested by independent panchas',
        'Recovery mahazar + FSL report linking blood group/weapon to crime'
      ],
      availableDefences: [
        'Place of recovery was an open public spot accessible to all',
        'Police already knew the location before the statement (no fresh discovery)'
      ],
      exceptions: ['Incriminating confession of past user ("I murdered X with it") is STRICTLY INADMISSIBLE'],
      judicialInterpretation:
        'Pulukuri Kottaya v. King Emperor (1947 PC): "Fact discovered" is NOT merely the physical object — it embraces the place from which the object is produced and the accused’s knowledge of it; past history of the crime must be severed.',
      possibleFindings: [
        {
          condition: 'Knife recovered from concealed spot known only to accused',
          finding: 'Admit ONLY "I hid the knife under the banyan tree"; excise "I murdered X".',
          consequenceAndRemedy: 'Forms one link in circumstantial evidence chain (must still satisfy Sharad Birdhichand Sarda 5 Panchsheel rules).'
        },
        {
          condition: 'Recovery from open place or police had prior knowledge',
          finding: 'Discovery fails Sec. 23 Proviso BSA / Sec. 27 IEA.',
          consequenceAndRemedy: 'Exclude recovery statement; cannot rely on it to convict.'
        }
      ]
    }
  ],
  actComparisons: [
    { topic: 'Res Gestae', historicalAct: 'IEA 1872', historicalSection: 'Sec. 6', currentAct: 'BSA 2023', currentSection: 'Sec. 4', keyChange: 'Renumbered; substance retained.', verificationStatus: 'Verified' },
    { topic: 'Confession to Police & Discovery', historicalAct: 'IEA 1872', historicalSection: 'Sec. 25, 26, 27', currentAct: 'BSA 2023', currentSection: 'Sec. 23(1), 23(2) & Proviso', keyChange: 'Merged into single Sec. 23 with Proviso.', verificationStatus: 'Verified' },
    { topic: 'Dying Declaration', historicalAct: 'IEA 1872', historicalSection: 'Sec. 32(1)', currentAct: 'BSA 2023', currentSection: 'Sec. 26(a)', keyChange: 'Renumbered; principles unchanged.', verificationStatus: 'Verified' },
    { topic: 'Primary Electronic Evidence', historicalAct: 'IEA 1872', historicalSection: 'Sec. 62 (no expl.)', currentAct: 'BSA 2023', currentSection: 'Sec. 57 Expl. 4–7', keyChange: 'Explicitly classifies electronic files, automated storage & proper custody copies as Primary Evidence.', verificationStatus: 'Verified' },
    { topic: 'Electronic Evidence Certificate', historicalAct: 'IEA 1872', historicalSection: 'Sec. 65B(4)', currentAct: 'BSA 2023', currentSection: 'Sec. 63(4) + Schedule', keyChange: 'Adds statutory Schedule format (Part A + Part B expert + Hash value).', verificationStatus: 'Verified' },
    { topic: 'Burden of Proof', historicalAct: 'IEA 1872', historicalSection: 'Sec. 101–105', currentAct: 'BSA 2023', currentSection: 'Sec. 104–108', keyChange: 'Shifted by +3 section numbers.', verificationStatus: 'Verified' },
    { topic: 'Legitimacy Presumption', historicalAct: 'IEA 1872', historicalSection: 'Sec. 112', currentAct: 'BSA 2023', currentSection: 'Sec. 116', keyChange: '280-day conclusive proof rule retained.', verificationStatus: 'Verified' },
    { topic: 'Estoppel', historicalAct: 'IEA 1872', historicalSection: 'Sec. 115', currentAct: 'BSA 2023', currentSection: 'Sec. 121', keyChange: 'Renumbered; doctrine unchanged.', verificationStatus: 'Verified' }
  ],
  quickRevisionPoints: [
    'Never confuse IEA 1872 vs BSA 2023 numbering: Sec. 27 IEA = Sec. 23 Proviso BSA; Sec. 65B IEA = Sec. 63 BSA.',
    'Sec. 32(1) IEA / Sec. 26(a) BSA Dying Declaration needs NO expectation of imminent death in India.',
    'Burden of proof (Sec. 104 BSA) never shifts; Onus of proof (Sec. 105 BSA) shifts.',
    'Secondary electronic evidence without certificate is INADMISSIBLE (Arjun Panditrao Khotkar 2020).'
  ]
};

export const EVIDENCE_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-ev-cpc-1',
    fromSubjectId: 'evidence-bsa',
    fromNodeId: 'ev-burden',
    fromLabel: 'Sec. 104–105 BSA / 101–102 IEA (Burden of Proof)',
    relation: 'procedure_under',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-trial-decree-exec',
    toLabel: 'Order XVIII Rule 1 CPC (Right to Begin)',
    legalExplanation: 'The party on whom the burden of proof lies under Sec. 104–105 BSA / 101–102 IEA has the statutory right to begin leading evidence under Order XVIII Rule 1 CPC.',
    sourceReference: 'Order XVIII Rule 1 CPC r/w Sec. 104–105 BSA 2023'
  }
];

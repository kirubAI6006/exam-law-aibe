import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { INDIA_GOV_URL, TN_GOV_URL, PIB_URL, RBI_URL } from './gkMindMaps';

export const GK_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'gk-fc-ca-verify',
    title: '1. Current Affairs Verification & Static-Link Pipeline',
    subtitle: 'Preventing stale/unverified facts for TNPSC Civil Judge 2027',
    localRuleNote: 'For rolling 2025–2027 appointments, Union/Tamil Nadu Budgets, Padma/Nobel awards and sports, verify directly on PIB (pib.gov.in), TN Govt (tn.gov.in) & Supreme Court (sci.gov.in) portals 30 days before exam.',
    verificationStatus: 'Verified',
    sourceUrl: PIB_URL,
    steps: [
      {
        id: 'ca-1',
        shape: 'terminator',
        title: 'New National / Tamil Nadu / Judicial Event Reported',
        statutoryRef: 'Official Source Priority Protocol',
        description: 'Classify into: Constitutional/SC Judgment, New Statute/Amendment, TN Govt Scheme/Policy, Economy/RBI, Science/ISRO, or International.',
        nextStepId: 'ca-2'
      },
      {
        id: 'ca-2',
        shape: 'decision',
        title: 'Verified Against Primary Official Portal (SCI / PIB / TN.gov / India Code / RBI)?',
        statutoryRef: 'Tier-1 Primary Source Check',
        description: 'Never memorise dates, appointments or rankings from unverified social-media compilations.',
        branches: [
          { label: 'YES — OFFICIALLY VERIFIED', targetStepId: 'ca-3', tone: 'positive' },
          { label: 'NO — FLAG FOR VERIFICATION', targetStepId: 'ca-flag', tone: 'negative' }
        ]
      },
      {
        id: 'ca-3',
        shape: 'outcome',
        title: 'Link to Static Root (Constitution / History / TN GK) & Add to Monthly Revision',
        statutoryRef: 'Static + Dynamic Integration',
        description: 'Example: New ECI appointment → link to Art. 324 & 2023 ECI Act; New Ramsar wetland in TN → link to Ramsar Convention 1971 & TN Biosphere Reserves.'
      },
      {
        id: 'ca-flag',
        shape: 'terminator',
        title: 'Hold Until Official Gazette / Press Release Confirms',
        statutoryRef: 'Editorial Review Guard',
        description: 'Prevents negative-marking traps from premature or inaccurate secondary reporting.'
      }
    ]
  },
  {
    id: 'gk-fc-economy',
    title: '2. Monetary Policy (RBI) vs Fiscal Policy (Govt) Cause-Effect Flow',
    subtitle: 'Inflation control vs Growth stimulus — evergreen Economy MCQ logic',
    verificationStatus: 'Verified',
    sourceUrl: RBI_URL,
    steps: [
      {
        id: 'ec-1',
        shape: 'decision',
        title: 'Macroeconomic Problem: High Inflation or Economic Slowdown?',
        statutoryRef: 'RBI Act 1934 (MPC 4% ±2% CPI) · Art. 112 Union Budget',
        description: 'Identify whether economy needs contraction (absorb liquidity) or expansion (inject liquidity).',
        branches: [
          { label: 'HIGH INFLATION → TIGHT / HAWKISH POLICY', targetStepId: 'ec-inf', tone: 'negative' },
          { label: 'SLOWDOWN → EASY / DOVISH POLICY', targetStepId: 'ec-grow', tone: 'positive' }
        ]
      },
      {
        id: 'ec-inf',
        shape: 'outcome',
        title: 'RBI Hikes Repo Rate & CRR / Govt Curbs Deficit → Liquidity Drops → Inflation Cools',
        statutoryRef: 'Contractionary Monetary & Fiscal Tools',
        description: 'Higher Repo/CRR makes bank loans costlier, reducing money supply and aggregate demand.'
      },
      {
        id: 'ec-grow',
        shape: 'outcome',
        title: 'RBI Cuts Repo Rate / Govt Raises Capital Expenditure → Liquidity Rises → Growth Picks Up',
        statutoryRef: 'Expansionary Monetary & Fiscal Tools',
        description: 'Cheaper credit + infrastructure spending boost investment and employment.'
      }
    ]
  },
  {
    id: 'gk-fc-geo',
    title: '3. Indian & Tamil Nadu Monsoon + River Classification Flow',
    subtitle: 'Solving West-Flowing Rivers & Tamil Nadu NE Monsoon Traps',
    verificationStatus: 'Verified',
    sourceUrl: TN_GOV_URL,
    steps: [
      {
        id: 'ge-1',
        shape: 'decision',
        title: 'Question Category: Monsoon Pattern or River System?',
        statutoryRef: 'Indian & Tamil Nadu Physical Geography',
        description: 'Separate pan-India defaults from Tamil Nadu geographical exceptions.',
        branches: [
          { label: 'MONSOON (PAN-INDIA vs TAMIL NADU)', targetStepId: 'ge-mon', tone: 'positive' },
          { label: 'RIVERS (HIMALAYAN vs PENINSULAR vs TN)', targetStepId: 'ge-riv', tone: 'neutral' }
        ]
      },
      {
        id: 'ge-mon',
        shape: 'outcome',
        title: 'Rest of India = SW Monsoon (June–Sept) · Tamil Nadu = NE Monsoon (Oct–Dec, ~48%)',
        statutoryRef: 'Western Ghats Rain-Shadow Effect',
        description: 'Coromandel coast (Tamil Nadu) receives bulk rain from retreating North-East Monsoon winds picking up moisture over Bay of Bengal.'
      },
      {
        id: 'ge-riv',
        shape: 'outcome',
        title: 'East-Flowing (Godavari/Krishna/Cauvery) vs West-Flowing (Narmada/Tapti) · TN Perennial = Thamirabarani',
        statutoryRef: 'Indian & TN Drainage Systems',
        description: 'Narmada & Tapti flow west through rift valleys (estuaries, no deltas); Thamirabarani (originating Pothigai hills) is Tamil Nadu\'s ONLY perennial river.'
      }
    ]
  },
  {
    id: 'gk-fc-bodies',
    title: '4. Constitutional vs Statutory vs Executive Body Identifier',
    subtitle: 'Eliminates the #1 Indian Polity MCQ trap in 3 seconds',
    verificationStatus: 'Verified',
    sourceUrl: INDIA_GOV_URL,
    steps: [
      {
        id: 'bd-1',
        shape: 'decision',
        title: 'Is the Body Explicitly Created by an Article of the Constitution of India?',
        statutoryRef: 'Constitution of India',
        description: 'Check direct constitutional anchor.',
        branches: [
          { label: 'YES → CONSTITUTIONAL BODY', targetStepId: 'bd-const', tone: 'positive' },
          { label: 'NO → CHECK ACT OF PARLIAMENT', targetStepId: 'bd-2', tone: 'neutral' }
        ]
      },
      {
        id: 'bd-const',
        shape: 'outcome',
        title: 'Constitutional Body: ECI (324), CAG (148), UPSC/TNPSC (315), Finance Comm. (280), GST Council (279A), NCSC/NCST/NCBC',
        statutoryRef: 'Arts. 148, 279A, 280, 315, 324, 338–338B',
        description: 'Requires Constitutional Amendment to abolish or alter core mandate.'
      },
      {
        id: 'bd-2',
        shape: 'decision',
        title: 'Created by an Act of Parliament/State Legislature?',
        statutoryRef: 'Statutory vs Executive Resolution',
        description: 'Distinguish statutory bodies from executive think-tanks.',
        branches: [
          { label: 'YES → STATUTORY BODY', targetStepId: 'bd-stat', tone: 'positive' },
          { label: 'NO (CABINET RESOLUTION) → EXECUTIVE BODY', targetStepId: 'bd-exec', tone: 'negative' }
        ]
      },
      {
        id: 'bd-stat',
        shape: 'outcome',
        title: 'Statutory Bodies: NHRC (1993), SEBI (1992), NGT (2010), Lokpal (2013), CIC (RTI 2005), RBI (1934)',
        statutoryRef: 'Acts of Parliament',
        description: 'Derive powers directly from parliamentary statutes.'
      },
      {
        id: 'bd-exec',
        shape: 'outcome',
        title: 'Executive / Non-Statutory Bodies: NITI Aayog (1 Jan 2015), Law Commission of India',
        statutoryRef: 'Union Cabinet Resolution',
        description: 'TRAP: Neither NITI Aayog nor the Law Commission of India is a constitutional or statutory body!'
      }
    ]
  }
];

export const GK_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'gk-dt-1',
    title: 'Analytical Drill 1: Multi-Statement Polity & Bodies Trap (NITI Aayog vs Finance Commission vs GST Council)',
    materialFacts:
      'Prelims MCQ asks: "Which of the following are Constitutional Bodies? (1) Finance Commission, (2) GST Council, (3) NITI Aayog, (4) National Human Rights Commission."',
    legalIssue: 'Separating Constitutional, Statutory and Executive bodies accurately under negative marking (-0.25).',
    applicableProvision: 'Arts. 279A & 280 Constitution · Protection of Human Rights Act 1993 · Cabinet Resolution 2015',
    statutorySourceUrl: INDIA_GOV_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Finance Commission = Constitutional (Art. 280)',
      'GST Council = Constitutional (Art. 279A, inserted by 101st Amendment 2016)',
      'NITI Aayog = Executive / Non-Statutory (Cabinet Resolution, 1 Jan 2015)',
      'NHRC = Statutory (Protection of Human Rights Act, 1993)'
    ],
    burdenOfProof: 'Verify specific Constitutional Article before marking any body "Constitutional".',
    evidenceRequired: ['Constitution of India text (Arts. 148, 279A, 280, 315, 324, 338–338B)'],
    availableDefences: ['Common trap: assuming NITI Aayog or NHRC is constitutional because of high national profile'],
    exceptions: ['NCBC became Constitutional only after 102nd Amendment 2018 (Art. 338B)'],
    judicialInterpretation: 'Constitutional status confers entrenched independence and removal safeguards.',
    possibleFindings: [
      { condition: 'Statements (1) and (2) selected', finding: 'Correct — ONLY Finance Commission & GST Council are Constitutional', consequenceAndRemedy: 'Avoid -0.25 negative marking by eliminating (3) Executive and (4) Statutory.' }
    ]
  },
  {
    id: 'gk-dt-2',
    title: 'Analytical Drill 2: Tamil Nadu Geography, Heritage & Administration Check',
    materialFacts:
      'TNPSC Civil Judge MCQ pairs: (a) Only perennial river of TN, (b) Dominant monsoon of TN, (c) Sangam archaeological site on Vaigai river, (d) Year Madras State was renamed Tamil Nadu.',
    legalIssue: 'High-accuracy recall of core Tamil Nadu state-specific GK facts.',
    applicableProvision: 'Tamil Nadu Official Geography, Archaeology & Legislative History',
    statutorySourceUrl: TN_GOV_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Only perennial river of TN = Thamirabarani (Pothigai hills → Gulf of Mannar)',
      'Dominant monsoon = North-East Monsoon (Oct–Dec)',
      'Vaigai basin Sangam archaeological site = Keezhadi (Sivaganga district)',
      'Madras State renamed Tamil Nadu = 14 January 1969 (CM C.N. Annadurai)'
    ],
    burdenOfProof: 'Anchor each Tamil Nadu fact to official TN Govt & Archaeological Dept. publications.',
    evidenceRequired: ['TN Govt Portal (tn.gov.in)', 'TN Dept. of Archaeology Keezhadi reports'],
    availableDefences: ['Common trap: confusing Cauvery (inter-state, seasonal flow) with Thamirabarani (TN\'s only perennial river)'],
    exceptions: ['None — all 4 are settled static facts'],
    judicialInterpretation: 'TNPSC consistently weights Tamil Nadu-specific history, geography and welfare schemes heavily in Civil Judge Prelims.',
    possibleFindings: [
      { condition: 'All 4 pairings verified accurately', finding: 'Full marks secured on high-weightage TN GK', consequenceAndRemedy: 'Pair with TN Biosphere Reserves (Nilgiri, Gulf of Mannar, Agasthyamalai) & 38 districts.' }
    ]
  },
  {
    id: 'gk-dt-3',
    title: 'Analytical Drill 3: Judicial Current Affairs — 2023–2024 Supreme Court Constitution Benches',
    materialFacts:
      'Mains / Prelims question asks to match recent Constitution Bench verdicts: Electoral Bonds, Davinder Singh, Property Owners Association, and M.K. Ranjitsinh to their exact constitutional Articles.',
    legalIssue: 'Connecting landmark 2024 SC verdicts accurately to constitutional provisions.',
    applicableProvision: 'Arts. 14, 19(1)(a), 21, 39(b) & 341 Constitution of India',
    statutorySourceUrl: 'https://www.sci.gov.in',
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Electoral Bonds (Feb 2024, 5-J CB) → Art. 19(1)(a) Right to Information & Art. 14',
      'State of Punjab v. Davinder Singh (Aug 2024, 7-J CB) → Sub-classification of SCs u/Arts. 14, 15, 16 & 341',
      'Property Owners Association (Nov 2024, 9-J CB) → Art. 39(b) "material resources of the community"',
      'M.K. Ranjitsinh (Mar 2024, 3-J) → Arts. 14 & 21 Right to be free from adverse effects of climate change'
    ],
    burdenOfProof: 'Verify exact Bench strength & holding from Supreme Court official judgments portal (sci.gov.in).',
    evidenceRequired: ['Official SCI neutral citations (2024 INSC 113, 280, 562, 835, 856)'],
    availableDefences: ['Trap: confusing 7-Judge Davinder Singh (SC sub-classification) with 9-Judge Property Owners Association (Art. 39(b))'],
    exceptions: ['Check 2025–2027 SCI Constitution Bench updates before 2027 exam'],
    judicialInterpretation: 'Judicial Current Affairs bridges GK directly with Constitutional Law paper.',
    possibleFindings: [
      { condition: 'Exact Bench strength + Article mapping recalled', finding: 'High-scoring Mains & Prelims precision', consequenceAndRemedy: 'Cross-link directly to Constitution of India Visual Learning module.' }
    ]
  }
];

export const GK_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-gk-const',
    fromSubjectId: 'gk',
    fromNodeId: 'gk-c-polity',
    fromLabel: 'Indian Polity, Constitutional Bodies & 2023–2024 SC Constitution Benches',
    relation: 'cross_reference',
    toSubjectId: 'constitution',
    toNodeId: 'const-p-bodies',
    toLabel: 'Constitution of India: ECI, CAG, UPSC, Finance Comm., Amendments & FRs',
    legalExplanation:
      'GK Branch C (Polity) & Branch J (Judicial Current Affairs) directly reinforce the Constitution module: 106th Amendment, Electoral Bonds (Art. 19(1)(a)), Davinder Singh (Art. 341) & Property Owners Assn (Art. 39(b)).',
    sourceReference: 'Constitution of India · SCI Constitution Benches 2023–2024'
  },
  {
    id: 'edge-gk-penal',
    fromSubjectId: 'gk',
    fromNodeId: 'gk-j-current',
    fromLabel: '1 July 2024 Criminal Law Overhaul Milestone (BNS 2023)',
    relation: 'cross_reference',
    toSubjectId: 'ipc-bns',
    toNodeId: 'penal-root',
    toLabel: 'Bharatiya Nyaya Sanhita, 2023 (Replacing IPC 1860)',
    legalExplanation:
      'Commencement of BNS, BNSS & BSA on 1 July 2024 is both a top Current Affairs milestone and a core substantive law subject.',
    sourceReference: 'Ministry of Home Affairs / PIB Notification (01.07.2024)'
  },
  {
    id: 'edge-gk-crpc',
    fromSubjectId: 'gk',
    fromNodeId: 'gk-j-current',
    fromLabel: 'e-Courts Phase III & Digital Criminal Trials (Sec. 530 BNSS)',
    relation: 'cross_reference',
    toSubjectId: 'crpc-bnss',
    toNodeId: 'proc-j-evidence',
    toLabel: 'BNSS Electronic Proceedings, Zero FIR & Mandatory Forensics',
    legalExplanation:
      'e-Courts Phase III digital judiciary reforms directly power BNSS electronic summons, video-conference witness examination & online judgment upload.',
    sourceReference: 'Dept. of Justice e-Courts Phase III · Sec. 530 BNSS'
  },
  {
    id: 'edge-gk-tntenancy',
    fromSubjectId: 'gk',
    fromNodeId: 'gk-e-tn-geo',
    fromLabel: 'Tamil Nadu State Administration, 38 Districts & Madras HC Framework',
    relation: 'cross_reference',
    toSubjectId: 'tn-tenancy',
    toNodeId: 'tnt-h-hierarchy',
    toLabel: 'Tamil Nadu Special Tribunals & Madras High Court Jurisdiction',
    legalExplanation:
      'Understanding Tamil Nadu\'s 38-district administrative structure (Deputy Collector Rent Authorities, District Judges, Madras HC & Madurai Bench) anchors state-specific legal modules.',
    sourceReference: 'Tamil Nadu Government Portal (tn.gov.in) · Madras HC'
  }
];

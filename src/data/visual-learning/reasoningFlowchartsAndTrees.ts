import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { TNPSC_URL } from './reasoningMindMaps';

export const REASONING_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'reas-fc-syllogism',
    title: '1. Syllogism & Venn Diagram Solving Flowchart',
    subtitle: 'Definite Conclusion vs Possibility vs Either-Or Complementary Rule',
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL,
    steps: [
      {
        id: 'sy-1',
        shape: 'process',
        title: 'Draw Minimal Venn Diagram Strictly From Given Statements',
        statutoryRef: 'Step 1: Ignore Real-World Assumptions',
        description: 'Represent All (nested circle), Some (minimal overlap), No (disjoint with cross line).',
        nextStepId: 'sy-2'
      },
      {
        id: 'sy-2',
        shape: 'decision',
        title: 'Does Conclusion Hold in Minimal Diagram AND All Valid Counter-Diagrams?',
        statutoryRef: 'Step 2: Universal Validity Check',
        description: 'A definite conclusion MUST hold in every possible valid diagram; a possibility conclusion only needs ONE valid diagram.',
        branches: [
          { label: 'YES — HOLDS IN ALL DIAGRAMS', targetStepId: 'sy-true', tone: 'positive' },
          { label: 'FAILS IN AT LEAST ONE DIAGRAM', targetStepId: 'sy-3', tone: 'neutral' }
        ]
      },
      {
        id: 'sy-true',
        shape: 'outcome',
        title: 'Conclusion DEFINITELY FOLLOWS',
        statutoryRef: 'Valid Deductive Conclusion',
        description: 'Mark conclusion TRUE.'
      },
      {
        id: 'sy-3',
        shape: 'decision',
        title: 'Check EITHER-OR: Two Individually False Conclusions With Same Subject & Predicate?',
        statutoryRef: 'Complementary Pair Rule',
        description: 'Check if pair is (Some + No) or (Some + Some Not) — note (All + No) is NEVER Either-Or!',
        branches: [
          { label: 'YES — COMPLEMENTARY PAIR', targetStepId: 'sy-eo', tone: 'positive' },
          { label: 'NO — NEITHER FOLLOWS', targetStepId: 'sy-false', tone: 'negative' }
        ]
      },
      {
        id: 'sy-eo',
        shape: 'outcome',
        title: 'Mark EITHER Conclusion I OR II Follows',
        statutoryRef: 'Complementary Pair Result',
        description: 'Both cannot be false simultaneously.'
      },
      {
        id: 'sy-false',
        shape: 'terminator',
        title: 'Conclusion Does NOT Follow',
        statutoryRef: 'Invalid Deduction',
        description: 'Eliminate option.'
      }
    ]
  },
  {
    id: 'reas-fc-seating',
    title: '2. Seating & Floor Puzzle Solving Flowchart',
    subtitle: 'Anchor-First Method to Solve 5-Question Puzzle Sets Without Restarting',
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL,
    steps: [
      {
        id: 'st-1',
        shape: 'process',
        title: 'Step 1: Identify Geometry & Facing Direction (Linear / Circular / Floors)',
        statutoryRef: 'Setup Grid',
        description: 'Draw exact slots; mark Left/Right arrows explicitly for Facing Centre vs Facing Outside (or North vs South).',
        nextStepId: 'st-2'
      },
      {
        id: 'st-2',
        shape: 'process',
        title: 'Step 2: Lock Definite Direct Clues First (Anchor Person / Floor)',
        statutoryRef: 'Definite Constraints',
        description: 'Place fixed positions ("A sits at extreme left", "D is on Floor 4", "A is opposite D") before touching relative clues.',
        nextStepId: 'st-3'
      },
      {
        id: 'st-3',
        shape: 'decision',
        title: 'Step 3: Branch 2 Parallel Cases for Binary Clues & Eliminate Contradiction',
        statutoryRef: 'Parallel Case Elimination',
        description: 'Never erase mid-way — keep Case 1 & Case 2 side by side; discard whichever violates a negative clue ("C is not next to A").',
        branches: [
          { label: 'ALL CONDITIONS VERIFIED → LOCK GRID', targetStepId: 'st-done', tone: 'positive' },
          { label: 'CONFLICT → PRUNE INVALID BRANCH', targetStepId: 'st-2', tone: 'negative' }
        ]
      },
      {
        id: 'st-done',
        shape: 'outcome',
        title: 'Final Grid Verified Against EVERY Condition — Answer All Sub-Questions',
        statutoryRef: 'Zero-Error Verification',
        description: 'Re-read every negative condition once to guarantee 100% accuracy across the entire puzzle set.'
      }
    ]
  },
  {
    id: 'reas-fc-series',
    title: '3. Number & Letter Series Pattern Identifier',
    subtitle: 'Systematic 4-Layer Scan (Beats Random Guessing in 15 Seconds)',
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL,
    steps: [
      {
        id: 'sr-1',
        shape: 'decision',
        title: 'Is the Series Smoothly Growing or Rapidly Jumping?',
        statutoryRef: 'Growth-Rate Diagnostic',
        description: 'Smooth growth → Addition/Subtraction/Difference; Rapid jump → Multiplication/Squares/Cubes; Up-Down → Alternating Dual Series.',
        branches: [
          { label: 'SMOOTH → TAKE 1ST & 2ND DIFFERENCES', targetStepId: 'sr-diff', tone: 'positive' },
          { label: 'RAPID → CHECK ×n±k, n²±k, n³±k, PRIMES', targetStepId: 'sr-mult', tone: 'neutral' },
          { label: 'LETTERS → CONVERT VIA EJOTY (5-10-15-20-25)', targetStepId: 'sr-let', tone: 'positive' }
        ]
      },
      {
        id: 'sr-diff',
        shape: 'outcome',
        title: 'Difference / Double-Difference / Alternating Dual Series Solved',
        statutoryRef: 'Additive Pattern',
        description: 'Verify rule on at least 3 consecutive transitions before marking answer.'
      },
      {
        id: 'sr-mult',
        shape: 'outcome',
        title: 'Multiplicative / Square-Cube / Prime Pattern Solved',
        statutoryRef: 'Geometric & Power Pattern',
        description: 'Check ×2+1, ×2−1, n²+n, n³−1, Fibonacci (a+b=c).'
      },
      {
        id: 'sr-let',
        shape: 'outcome',
        title: 'Letter Shift / Opposite Pair (Sum = 27) Pattern Solved',
        statutoryRef: 'Alphabet Numerical Encoding',
        description: 'Convert letters to 1–26 positions (A=1..Z=26); check constant shift (+2, +3), progressive shift (+1,+2,+3), or opposite pairs (A↔Z, B↔Y).'
      }
    ]
  },
  {
    id: 'reas-fc-dice',
    title: '4. Cubes & Dice Opposite-Face Deterministic Solver',
    subtitle: 'Count Common Faces Between Two Views → Instant Answer',
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL,
    steps: [
      {
        id: 'dc-1',
        shape: 'decision',
        title: 'How Many Faces Are Common Between the Two Given Dice Views?',
        statutoryRef: 'Dice View Classification',
        description: 'Count matching numbers/symbols across the two views.',
        branches: [
          { label: '2 COMMON FACES', targetStepId: 'dc-2', tone: 'positive' },
          { label: '1 COMMON FACE', targetStepId: 'dc-1c', tone: 'positive' },
          { label: '0 COMMON FACES', targetStepId: 'dc-0', tone: 'neutral' }
        ]
      },
      {
        id: 'dc-2',
        shape: 'outcome',
        title: 'Remaining Two Uncommon Faces Are Directly Opposite Each Other!',
        statutoryRef: '2-Common-Face Rule',
        description: 'Example: Views (2,3,5) & (2,3,6) → 5 is opposite 6.'
      },
      {
        id: 'dc-1c',
        shape: 'outcome',
        title: 'List Clockwise From Common Face in Both Views → Columns Pair Opposites!',
        statutoryRef: '1-Common-Face Clockwise Rule',
        description: 'Missing 6th face is opposite the common face.'
      },
      {
        id: 'dc-0',
        shape: 'outcome',
        title: 'Check Standard Dice (Adjacent Sum ≠ 7 → Opposites Sum to 7)',
        statutoryRef: 'Standard vs Ordinary Dice Check',
        description: 'If no two adjacent visible faces sum to 7, treat as Standard Dice (1↔6, 2↔5, 3↔4).'
      }
    ]
  },
  {
    id: 'reas-fc-di',
    title: '5. Data Interpretation (DI) Speed-Accuracy Pipeline',
    subtitle: 'Tables, Bar/Line Graphs & Pie Charts Under Exam Time Pressure',
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL,
    steps: [
      {
        id: 'di-1',
        shape: 'process',
        title: 'Step 1: Read Title, Axis Units (Lakhs/Crores/%) & Legends First',
        statutoryRef: 'Unit-Trap Shield',
        description: '90% of careless DI errors happen from misreading units or reversing "A is what % of B" vs "% more than B".',
        nextStepId: 'di-2'
      },
      {
        id: 'di-2',
        shape: 'decision',
        title: 'Check Option Spread: Wide (>5% apart) or Tight (<1% apart)?',
        statutoryRef: 'Approximation Decision',
        description: 'Save 30–40 seconds per question when options are widely spaced.',
        branches: [
          { label: 'WIDE SPREAD → SAFE APPROXIMATION', targetStepId: 'di-done', tone: 'positive' },
          { label: 'TIGHT SPREAD → EXACT CALCULATION', targetStepId: 'di-done', tone: 'neutral' }
        ]
      },
      {
        id: 'di-done',
        shape: 'outcome',
        title: 'Verify Base Denominator ("Of" / "Than" Goes in Denominator!) & Mark Answer',
        statutoryRef: 'Percentage Base Rule',
        description: '% change = [(New − Old) / Old] × 100; Pie chart: 1% = 3.6°, 10% = 36°, 25% = 90°.'
      }
    ]
  }
];

export const REASONING_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'reas-dt-1',
    title: 'Reasoning Drill 1: Syllogism Either-Or vs Neither Trap',
    materialFacts:
      'Statements: Some Books are Pens. Some Pens are Pencils. Conclusions: (I) Some Books are Pencils. (II) No Book is a Pencil.',
    legalIssue: 'Should candidate mark "Neither I nor II" or "Either I or II"?',
    applicableProvision: 'Deductive Logic — Complementary Pair (Either-Or) Rule',
    statutorySourceUrl: TNPSC_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Both Conclusion I and Conclusion II are individually FALSE (no direct link between Books & Pencils)',
      'Both share exact same Subject (Books) and Predicate (Pencils)',
      'Pair is (Some + No) — a valid complementary pair where one MUST be true in every possible universe!'
    ],
    burdenOfProof: 'Verify all 3 Either-Or conditions before choosing Either-Or.',
    evidenceRequired: ['Minimal disjoint diagram (makes II true)', 'Overlapping counter-diagram (makes I true)'],
    availableDefences: ['Trap: marking "Neither" without checking complementary pair (Some + No)'],
    exceptions: ['(All + No) is NOT a valid Either-Or pair — both can be simultaneously false when "Some are and Some are not"!'],
    judicialInterpretation: 'Strict formal logic rule eliminates -0.25 errors.',
    possibleFindings: [
      { condition: 'All 3 Either-Or criteria satisfied', finding: 'EITHER I OR II follows', consequenceAndRemedy: 'Select Either-Or option confidently.' }
    ]
  },
  {
    id: 'reas-dt-2',
    title: 'Reasoning Drill 2: Neutral Constraint-Based Decision Making (Eligibility Screening)',
    materialFacts:
      'Recruitment criteria for Scholarship: (1) ≥70% marks, (2) Family income ≤₹5 lakh, (3) Age ≤25 yrs. Exception: If (1) fails but marks ≥65% AND national sports medalist → refer to Selection Committee. Candidate Priya has 67% marks, income ₹4 lakh, age 23, and holds a national athletics silver medal.',
    legalIssue: 'Should Priya be Selected, Rejected, or Referred to the Selection Committee?',
    applicableProvision: 'Analytical Decision Making — Strict Rule Application',
    statutorySourceUrl: TNPSC_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Check mandatory rules sequentially: (2) Income ₹4L ≤ ₹5L (PASS); (3) Age 23 ≤ 25 (PASS)',
      '(1) Marks 67% < 70% (FAIL) → Immediately check Exception clause!',
      'Exception met: 67% ≥ 65% AND national sports medalist → Refer to Selection Committee'
    ],
    burdenOfProof: 'Evaluate strictly on stated facts — never assume unstated data ("Data Inadequate" if a mandatory criterion is missing).',
    evidenceRequired: ['Rule-by-rule checklist table'],
    availableDefences: ['Trap: rejecting Priya immediately after seeing 67% < 70% without reading the Exception clause'],
    exceptions: ['If income or age were unstated, answer would be "Data Inadequate"'],
    judicialInterpretation: 'Neutral rule-application discipline transfers directly to statutory-ingredient checking.',
    possibleFindings: [
      { condition: 'All base rules except (1) met + Exception triggered', finding: 'Refer to Selection Committee', consequenceAndRemedy: 'Mark "Refer to Committee" — neither outright Select nor Reject.' }
    ]
  },
  {
    id: 'reas-dt-3',
    title: 'Reasoning Drill 3: Quantitative Trap — Equal-Distance Average Speed & 2-Yr CI−SI',
    materialFacts:
      'Part A: A car travels Chennai→Vellore at 60 km/h and returns along the same route at 40 km/h. Find average speed. Part B: Find the difference between Compound Interest and Simple Interest on ₹10,000 at 10% p.a. for 2 years.',
    legalIssue: 'Avoiding arithmetic-mean trap in speed and multi-step expansion in 2-yr CI−SI.',
    applicableProvision: 'Harmonic Mean 2xy/(x+y) & 2-Yr Difference Formula P(R/100)²',
    statutorySourceUrl: TNPSC_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Equal distance legs → Average Speed = 2(60)(40)/(60+40) = 4800/100 = 48 km/h (NOT 50 km/h!)',
      '2-Year CI − SI = P(R/100)² = 10,000 × (10/100)² = 10,000 × 0.01 = ₹100'
    ],
    burdenOfProof: 'Verify equal-distance condition before using 2xy/(x+y) and 2-year annual compounding before using P(R/100)².',
    evidenceRequired: ['Direct substitution check: SI=₹2,000; CI=₹2,100 → Diff=₹100'],
    availableDefences: ['Trap: averaging 60 and 40 to get 50 km/h'],
    exceptions: ['For 3-Year CI − SI, use P(R/100)² × (3 + R/100)'],
    judicialInterpretation: 'Exact formula shortcuts save 60+ seconds while eliminating careless arithmetic errors.',
    possibleFindings: [
      { condition: 'Formulas verified on boundary conditions', finding: 'Part A = 48 km/h · Part B = ₹100', consequenceAndRemedy: 'Lock both answers in under 25 seconds.' }
    ]
  }
];

export const REASONING_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-reas-lim',
    fromSubjectId: 'reasoning',
    fromNodeId: 'reas-b-analytical',
    fromLabel: 'Calendar Odd-Days, Leap-Year 400 Rule & Date Arithmetic',
    relation: 'cross_reference',
    toSubjectId: 'limitation',
    toNodeId: 'lim-b-computation',
    toLabel: 'Limitation Act Computation & Interactive Date Calculator (Secs. 4, 12–15)',
    legalExplanation:
      'Exact leap-year and calendar-date computation skills directly reinforce Limitation Act expiry and exclusion-day calculations.',
    sourceReference: 'Calendar Arithmetic · Secs. 4 & 12–15 Limitation Act'
  },
  {
    id: 'edge-reas-gk',
    fromSubjectId: 'reasoning',
    fromNodeId: 'reas-f-di',
    fromLabel: 'Data Interpretation (Percentages, Ratios, Pie Charts & Growth Rates)',
    relation: 'cross_reference',
    toSubjectId: 'gk',
    toNodeId: 'gk-f-economy',
    toLabel: 'Indian Economy, Union/TN Budgets, GDP & Inflation Metrics',
    legalExplanation:
      'Percentage change, ratio and pie-chart interpretation directly support Economy, Budget and Economic Survey GK questions.',
    sourceReference: 'Data Interpretation · Indian & TN Economy GK'
  },
  {
    id: 'edge-reas-cpc',
    fromSubjectId: 'reasoning',
    fromNodeId: 'reas-g-decision',
    fromLabel: 'Constraint-Based Decision Making & Deductive Logic',
    relation: 'cross_reference',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-root',
    toLabel: 'Judicial Issue Framing & Statutory Ingredient Analysis',
    legalExplanation:
      'Systematic rule-based elimination and checking every mandatory condition mirrors judicial analysis of statutory ingredients in civil and criminal trials.',
    sourceReference: 'Deductive Logic · Judicial Decision Method'
  }
];

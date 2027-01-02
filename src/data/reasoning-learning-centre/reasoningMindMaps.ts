import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Reasoning & Mental Ability (TNPSC Civil Judge 2027 Syllabus)',
    provision,
    lawVersion: 'Verified Mathematical & Logical Reference (2027)',
    sourceUrl: 'https://www.tnpsc.gov.in/',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-02'
  };
}

function leaf(
  id: string,
  title: string,
  provision: string,
  shortExplanation: string,
  examImportance: 'Critical' | 'High' | 'Medium' = 'High'
): VisualMindNode {
  return {
    id,
    title,
    level: 'concept',
    shortExplanation,
    detailedExplanation: shortExplanation,
    statutory: stat(provision),
    examImportance,
    difficulty: 'Moderate'
  };
}

function makeMap(
  id: string,
  title: string,
  cpcProvisions: string,
  relatedExplainerId: string,
  relatedPracticeTopicId: string,
  revisionNotes: string[],
  rootTitle: string,
  rootSub: string,
  children: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes,
    rootNode: {
      id: `${id}-root`,
      title: rootTitle,
      level: 'chapter',
      shortExplanation: rootSub,
      detailedExplanation: rootSub,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children
    }
  };
}

export const REASONING_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('rea-mm-01', '1. Reasoning at a Glance', 'Verbal, Analytical, Quant, DI & Non-Verbal', 'rea-exp-16', 'rea-pm-14', ['Two-pass exam strategy: <45s Pass 1 → Puzzles & DI Pass 2'], 'Reasoning & Mental Ability', 'Complete 5-Pillar TN Civil Judge Aptitude Map', [
    leaf('rea-m1-1', 'Verbal & Critical Logic', 'Analogy, Coding, Series, Syllogism', 'High-speed Pass-1 scoring questions (<40 sec each).', 'Critical'),
    leaf('rea-m1-2', 'Analytical Puzzles', 'Seating, Floors, Scheduling, Grouping', 'Backbone grid + binary branching + negative-clue elimination.', 'Critical'),
    leaf('rea-m1-3', 'Quantitative Aptitude', 'Number System, %, Profit, Ratio, Time-Work', 'Base-100, LCM Total-Work, Alligation, 5/18 speed shortcuts.', 'Critical'),
    leaf('rea-m1-4', 'DI & Non-Verbal', 'Tables, Pie 3.6°, Mirror/Water, Cubes', 'Exact mathematical verification + spatial symmetry rules.', 'High')
  ]),
  makeMap('rea-mm-02', '2. Verbal Reasoning', 'Analogy, Classification, Alphabet & Word Order', 'rea-exp-01', 'rea-pm-01', ['Numeric hierarchy: Prime > Square/Cube > Factor > Digit-Sum'], 'Verbal Reasoning', 'Semantic, Structural & Relational Patterns', [
    leaf('rea-m2-1', 'Analogy & Direction', 'A : B :: C : D', 'Check exact left-to-right direction (Cause→Effect, Tool→Worker).', 'High'),
    leaf('rea-m2-2', 'Classification / Odd One Out', '3 Share Rule, 1 Breaks', 'Test prime numbers and squares before superficial similarities.', 'Critical'),
    leaf('rea-m2-3', 'Dictionary & Logical Word Order', 'Lexicographical / Sequence', 'Compare letter-by-letter left-to-right; process-order from smallest to largest.', 'High'),
    leaf('rea-m2-4', 'Word Formation', 'Prefix/Suffix & Letter Reuse', 'Check whether letters can be repeated or used only once.', 'Medium')
  ]),
  makeMap('rea-mm-03', '3. Coding and Decoding', 'EJOTY (5,10,15,20,25) & 27-Complement', 'rea-exp-02', 'rea-pm-01', ['Opposite letter pos = 27 − pos; decode 1st & last letters first'], 'Coding & Decoding', 'Shift, Reversal, Positional & Substitution Codes', [
    leaf('rea-m3-1', 'Letter Shift (+k / −k)', 'EJOTY Anchor', 'Write A=1..Z=26 positions to reveal constant or progressive shifts.', 'Critical'),
    leaf('rea-m3-2', 'Opposite Pair Coding', 'Sum = 27', 'A↔Z, B↔Y, C↔X, ..., M↔N (sum of positions = 27).', 'Critical'),
    leaf('rea-m3-3', 'Number & Symbol Coding', 'Sum / Product / Vowel-Consonant', 'Check letter-sum, reverse-sum, or letter count × constant.', 'High'),
    leaf('rea-m3-4', 'Substitution Coding', '"Is Called" vs "Means"', '"Red is called Blue" → pick Blue; "Red means Blue" → reverse!', 'Critical')
  ]),
  makeMap('rea-mm-04', '4. Series and Patterns', 'AP, GP, 2nd-Order Diff & Alternating', 'rea-exp-03', 'rea-pm-02', ['Steep jump = multiply/power; oscillation = alternating dual series'], 'Series & Patterns', 'Number, Letter & Alpha-Numeric Sequences', [
    leaf('rea-m4-1', 'Difference Trees', '1st & 2nd Differences', 'Constant 2nd diff = quadratic; prime diff = +2,+3,+5,+7,+11.', 'Critical'),
    leaf('rea-m4-2', 'Squares & Cubes', 'n²±1, n³±n', 'Memorise squares 1–30 and cubes 1–15 for instant spotting.', 'Critical'),
    leaf('rea-m4-3', 'Multiplication Hybrid', '×k ± c', 'Steep growth indicates ×2+1, ×3−2, or ×n+n.', 'High'),
    leaf('rea-m4-4', 'Alternating & Wrong-Term', 'Odd vs Even Indices', 'Split oscillating sequences into two independent interleaved series.', 'High')
  ]),
  makeMap('rea-mm-05', '5. Blood Relations', 'Generation Levels & Zero-Assumption Gender', 'rea-exp-04', 'rea-pm-03', ['Never assume gender from a name; trace pointing puzzles from "my"'], 'Blood Relations', 'Family Tree & Coded Relation Algebra', [
    leaf('rea-m5-1', 'Vertical Generation Tree', '3–4 Levels', 'Grandparents ↑ Parents ↑ Self/Siblings ↓ Children; = for spouse.', 'Critical'),
    leaf('rea-m5-2', 'Pointing / Dialogue Puzzles', 'Start from "My"', 'Break clause-by-clause backwards from the speaker ("my").', 'Critical'),
    leaf('rea-m5-3', 'Coded Blood Relations', 'A + B, A × B', 'Check direction (A is father of B vs B is father of A) & eliminate by gender first.', 'High'),
    leaf('rea-m5-4', 'Final Question Check', 'A to B vs B to A', 'Always re-read whose relationship to whom is asked before clicking.', 'Critical')
  ]),
  makeMap('rea-mm-06', '6. Direction Sense', 'Cardinal Axes, Pythagoras & Shadows', 'rea-exp-05', 'rea-pm-03', ['Δx (E−W) & Δy (N−S); Distance = √(Δx²+Δy²); Sunrise shadow = West'], 'Direction Sense', 'Displacement, Turns & Shadow Compass', [
    leaf('rea-m6-1', 'Coordinate Cancellation', 'Δx & Δy Net', 'Cancel North vs South and East vs West before applying Pythagoras.', 'Critical'),
    leaf('rea-m6-2', 'Pythagorean Triplets', '(3,4,5), (5,12,13), (8,15,17)', 'Spot hypotenuse instantly without square-root arithmetic.', 'High'),
    leaf('rea-m6-3', 'Angular Turns', 'CW vs ACW', 'Right = 90° CW, Left = 90° ACW; sum CW − ACW for net rotation.', 'High'),
    leaf('rea-m6-4', 'Sunrise & Sunset Shadows', 'East/West Sun', 'Morning shadow falls West (Left if facing North); evening shadow falls East.', 'Critical')
  ]),
  makeMap('rea-mm-07', '7. Seating Arrangements', 'Linear, Circular, Square & Ranking', 'rea-exp-06', 'rea-pm-04', ['Inward circle: Right = Anti-clockwise; "Who" = 2nd person, "And" = 1st'], 'Seating & Ranking', 'Linear Rows, Circles, Squares & Rank Formulas', [
    leaf('rea-m7-1', 'Linear Ranking Formulas', 'Total = L + R − 1', 'Interchange & overlapping vs non-overlapping between-count.', 'Critical'),
    leaf('rea-m7-2', 'Circular Facing Inward/Outward', 'Symmetry', 'Inward: Right = ACW; Outward: Right = CW. Anchor most-constrained person.', 'Critical'),
    leaf('rea-m7-3', 'Parallel Rows & Square Tables', 'Opposite / Diagonal', 'South-facing row reverses Left/Right relative to North-facing row.', 'High'),
    leaf('rea-m7-4', 'Clause Binding Trap', '"Who" vs "And"', '"A is left of B who faces C" → B faces C; "...and faces C" → A faces C.', 'Critical')
  ]),
  makeMap('rea-mm-08', '8. Syllogism', 'A/E/I/O Venn Diagrams & Either-Or', 'rea-exp-08', 'rea-pm-06', ['Definite = ALL diagrams; Possibility = ≥1 diagram; All+No ≠ Either-Or'], 'Syllogism', 'Deductive Categorical Logic', [
    leaf('rea-m8-1', '4 Propositions', 'All, No, Some, Some Not', 'Ignore real-world truth; treat premises as 100% absolute.', 'Critical'),
    leaf('rea-m8-2', 'Minimal-Overlap Venn', 'Definite Test', 'A definite conclusion fails if even ONE valid diagram breaks it.', 'Critical'),
    leaf('rea-m8-3', 'Only & Only a Few', 'Modern Exam Traps', '"Only A are B" = All B are A; "Only a few A are B" = Some + Some Not.', 'Critical'),
    leaf('rea-m8-4', 'Either-Or Checklist', '3 Mandatory Rules', 'Both individually false + same terms + complementary (Some+No or Some+Some Not).', 'Critical')
  ]),
  makeMap('rea-mm-09', '9. Statement and Conclusion', 'Assumptions, Arguments, Assertion & Cause', 'rea-exp-09', 'rea-pm-06', ['Negation Test for Assumptions; reject "only/always/never" extremes'], 'Critical Reasoning', 'Strict Textual Scope & Evaluation', [
    leaf('rea-m9-1', 'Statement & Conclusion', 'Direct Consequence', 'Must follow strictly from text without external assumptions.', 'Critical'),
    leaf('rea-m9-2', 'Statement & Assumption', 'Negation Test', 'Unstated prerequisite: negating it destroys the statement’s logic.', 'Critical'),
    leaf('rea-m9-3', 'Arguments & Course of Action', 'Strong vs Practical', 'Strong = factual & proportional; Course of Action = lawful & feasible.', 'High'),
    leaf('rea-m9-4', 'Assertion-Reason & Cause-Effect', 'Causal Link', 'Verify truth of A and R separately first, then test "because" link.', 'High')
  ]),
  makeMap('rea-mm-10', '10. Analytical Reasoning', 'Floors, Boxes, Scheduling & Data Sufficiency', 'rea-exp-07', 'rea-pm-05', ['Gap of k = position difference k+1; branch early on binary clues'], 'Analytical Reasoning', 'Multi-Variable Constraint Puzzles', [
    leaf('rea-m10-1', 'Floor & Box Puzzles', 'Fixed Backbone', 'Number floors bottom-to-top (1..N); keep negative clues outside grid.', 'Critical'),
    leaf('rea-m10-2', 'Scheduling & Distribution', 'Days / Attributes', 'Fix days (Mon–Sun) as anchor column; map people & subjects across.', 'High'),
    leaf('rea-m10-3', 'Conditional Grouping', 'If-Then Rules', 'Translate "If A then B" (contrapositive: If not B then not A).', 'High'),
    leaf('rea-m10-4', 'Data Sufficiency', 'Uniqueness Check', 'Check Stmt I alone, Stmt II alone, then combined; definite "No" IS sufficient.', 'Critical')
  ]),
  makeMap('rea-mm-11', '11. Number System', 'Primes, Divisibility, HCF/LCM & BODMAS', 'rea-exp-10', 'rea-pm-07', ['HCF×LCM = a×b (2 numbers); 2 is only even prime; 1 is neither'], 'Number System', 'Foundations of Quantitative Aptitude', [
    leaf('rea-m11-1', 'Classification & Primes', '25 Primes ≤ 100', 'Natural, Whole, Integer, Rational, Irrational; co-primes have HCF = 1.', 'High'),
    leaf('rea-m11-2', 'Divisibility Rules (2–11)', 'Quick Factor Checks', '3/9 = digit sum; 4/8 = last 2/3 digits; 11 = alternating digit sum.', 'Critical'),
    leaf('rea-m11-3', 'HCF & LCM Applications', 'Bells, Remainders, Tiles', 'Fraction HCF = HCF(N)/LCM(D); LCM = LCM(N)/HCF(D).', 'Critical'),
    leaf('rea-m11-4', 'Unit Digit & BODMAS', 'Cyclicity of 4', 'VBODMAS strict precedence; unit digits cycle every 4th power.', 'High')
  ]),
  makeMap('rea-mm-12', '12. Arithmetic Formulas', 'Ages, Calendar, Clock, Algebra, Mensuration & Prob', 'rea-exp-14', 'rea-pm-11', ['Clock |30H−5.5M|; 1900 ≠ leap year; P(at least 1) = 1 − P(none)'], 'Applied Arithmetic', 'High-Yield Exam Formulas & Identities', [
    leaf('rea-m12-1', 'Ages & Linear Equations', 'Constant Difference', 'Age difference between two people stays invariant across all years.', 'High'),
    leaf('rea-m12-2', 'Calendar & Clock', 'Odd Days & 5.5°/min', '400y = 0 odd days; hands coincide 22 times/day, 90° 44 times/day.', 'Critical'),
    leaf('rea-m12-3', 'Geometry & Mensuration', '2D & 3D Volumes', 'Polygon sum (n−2)180°; Cone = 1/3 Cylinder; Sphere = 4/3 πr³.', 'High'),
    leaf('rea-m12-4', 'P&C & Probability', 'nPr, nCr & P(E)', 'Order matters → nPr; selection → nCr; 0 ≤ P(E) ≤ 1.', 'High')
  ]),
  makeMap('rea-mm-13', '13. Percentage and Ratio', 'Profit-Loss, SI/CI, Average, Partnership & Mixtures', 'rea-exp-11', 'rea-pm-08', ['Successive: a+b+ab/100; 2-yr CI−SI = P(R/100)²; Alligation cross'], 'Percentage & Ratio', 'Commercial & Proportional Arithmetic', [
    leaf('rea-m13-1', 'Percentage & Successive', 'Fraction Multipliers', '12.5%=1/8, 16.67%=1/6, 25%=1/4; +x% & −x% = −x²/100%.', 'Critical'),
    leaf('rea-m13-2', 'Profit, Loss & Discount', 'CP vs MP Base', 'MP/CP = (100+P%)/(100−D%); same SP at ±x% = always loss x²/100%.', 'Critical'),
    leaf('rea-m13-3', 'SI & CI', '2-Yr & 3-Yr Difference', 'CI−SI (2y) = P(R/100)²; half-yearly halves R and doubles T.', 'Critical'),
    leaf('rea-m13-4', 'Ratio, Partnership & Mixtures', 'Alligation & Weights', 'Profit ∝ Capital × Time; Alligation (D−M):(M−C).', 'High')
  ]),
  makeMap('rea-mm-14', '14. Time, Work and Distance', 'LCM Work, Pipes, Trains & Boats', 'rea-exp-13', 'rea-pm-10', ['LCM Total-Work; km/h × 5/18 = m/s; Equal-distance avg = 2xy/(x+y)'], 'Time, Work & Distance', 'Rate, Efficiency & Relative Motion', [
    leaf('rea-m14-1', 'Time & Work (LCM Method)', 'Integer Units/Day', 'Total Work = LCM(days); M₁D₁H₁/W₁ = M₂D₂H₂/W₂.', 'Critical'),
    leaf('rea-m14-2', 'Pipes & Cisterns', 'Signed Efficiency', 'Inlet = positive units/hr; Outlet/leak = negative units/hr.', 'High'),
    leaf('rea-m14-3', 'Trains & Relative Speed', '5/18 Conversion', 'Opposite = s₁+s₂; Same = |s₁−s₂|; Platform crossing adds both lengths.', 'Critical'),
    leaf('rea-m14-4', 'Boats & Streams', 'D = u+v, U = u−v', 'Still-water u = (D+U)/2; Stream speed v = (D−U)/2.', 'High')
  ]),
  makeMap('rea-mm-15', '15. Data Interpretation', 'Tables, Bar/Line/Pie Charts & Caselets', 'rea-exp-15', 'rea-pm-12', ['1% = 3.6° in Pie Chart; "% more than B" uses B in denominator'], 'Data Interpretation', 'Fast Extraction, Ratios & Approximation', [
    leaf('rea-m15-1', 'Tables & Caselets', 'Structured Extraction', 'Convert paragraph caselets into a compact row-column table first.', 'Critical'),
    leaf('rea-m15-2', 'Bar & Line Graphs', 'Slope & Growth', 'Read scale/units (lakhs/crores) before comparing heights or slopes.', 'High'),
    leaf('rea-m15-3', 'Pie Charts', '360° = 100%', '1% = 3.6°, 10% = 36°, 25% = 90°; compare % directly when totals match.', 'Critical'),
    leaf('rea-m15-4', 'Ratio, Average & Elimination', 'Fast Estimation', 'Round cleanly when options are widely spaced; compute exact when close.', 'High')
  ])
];

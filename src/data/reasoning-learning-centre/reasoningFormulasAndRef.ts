import type {
  CpcBareActProvision,
  CpcCaseLaw,
  CpcMainsQuestion
} from '../cpc-learning-centre/types';
import type { ConstitutionPartEntry } from '../constitution-learning-centre';

export interface ReasoningFormulaEntry {
  id: string;
  category:
    | 'Percentage'
    | 'Profit & Loss'
    | 'Interest'
    | 'Ratio & Proportion'
    | 'Average'
    | 'Time & Work'
    | 'Speed & Distance'
    | 'Probability'
    | 'Permutation & Combination'
    | 'Geometry'
    | 'Mensuration'
    | 'Calendar'
    | 'Clock';
  title: string;
  formula: string;
  variables: string;
  explanation: string;
  workedExample: string;
  commonMistake: string;
}

export const REASONING_FORMULAS_LIBRARY: ReasoningFormulaEntry[] = [
  {
    id: 'rf-01',
    category: 'Percentage',
    title: 'Successive Percentage Change',
    formula: 'Net % Change = a + b + (a × b) / 100',
    variables: 'a = first % change (+ for increase, − for decrease); b = second % change',
    explanation: 'Computes compounded net change when two percentage shifts apply sequentially to the same base.',
    workedExample: '+20% then −20% → 20 + (−20) + (20 × −20)/100 = −4% (net 4% decrease).',
    commonMistake: 'Assuming +x% followed by −x% cancels out to 0%.'
  },
  {
    id: 'rf-02',
    category: 'Profit & Loss',
    title: 'Profit, Loss & Markup-Discount Relation',
    formula: 'SP = CP × (100 ± P/L)/100;  MP / CP = (100 + Profit%) / (100 − Discount%)',
    variables: 'CP = Cost Price, SP = Selling Price, MP = Marked Price',
    explanation: 'Profit/Loss is always calculated on CP, while Discount is always calculated on MP.',
    workedExample: '20% discount still yields 20% profit → MP/CP = 120/80 = 3/2 (50% markup above CP).',
    commonMistake: 'Calculating discount on CP or profit on SP.'
  },
  {
    id: 'rf-03',
    category: 'Interest',
    title: 'SI, CI & 2-Year CI − SI Difference',
    formula: 'SI = (P × R × T)/100;  CI − SI (2 yrs) = P × (R / 100)²',
    variables: 'P = Principal, R = Annual Rate %, T = Time in years',
    explanation: 'For 2 years compounded annually, CI exceeds SI strictly by interest earned on Year-1 interest.',
    workedExample: 'P = ₹5,000, R = 10%, T = 2 yrs → CI − SI = 5000 × (0.1)² = ₹50.',
    commonMistake: 'Using annual rate R when compounding is half-yearly (must halve R and double T).'
  },
  {
    id: 'rf-04',
    category: 'Ratio & Proportion',
    title: 'Alligation & Partnership Share',
    formula: 'Qty(Cheaper) / Qty(Dearer) = (D − M) / (M − C);  Profit ∝ Capital × Time',
    variables: 'C = Cheaper unit value, D = Dearer unit value, M = Mean mixture value',
    explanation: 'Cross-subtraction yields the exact mixing ratio needed to achieve target mean M.',
    workedExample: 'Mix ₹50/kg and ₹80/kg rice to get ₹60/kg → Ratio = (80−60):(60−50) = 20:10 = 2:1.',
    commonMistake: 'Mixing SP with CP inside Alligation without converting SP to CP first.'
  },
  {
    id: 'rf-05',
    category: 'Average',
    title: 'Weighted Average & Equal-Distance Average Speed',
    formula: 'Avg = Σx / n;  Equal-Distance Avg Speed = 2xy / (x + y)',
    variables: 'x, y = speeds for two equal-length legs; n = count of observations',
    explanation: 'Harmonic mean applies when distances are equal; arithmetic mean applies only when times are equal.',
    workedExample: 'Go at 40 km/h, return at 60 km/h → Avg speed = (2 × 40 × 60)/(40 + 60) = 48 km/h.',
    commonMistake: 'Taking (40 + 60)/2 = 50 km/h for an equal-distance round trip.'
  },
  {
    id: 'rf-06',
    category: 'Time & Work',
    title: 'Combined Work & MDH Chain Rule',
    formula: 'Together = (a × b) / (a + b);  (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂',
    variables: 'a, b = individual days; M = workers, D = days, H = hours/day, W = work units',
    explanation: 'Work done is directly proportional to workers, days, and hours per day.',
    workedExample: 'A takes 10d, B takes 15d → Together = (10 × 15)/(10 + 15) = 150/25 = 6 days.',
    commonMistake: 'Averaging days (12.5 days) instead of adding daily work rates.'
  },
  {
    id: 'rf-07',
    category: 'Speed & Distance',
    title: 'Unit Conversion, Trains & Boats',
    formula: 'km/h × (5/18) = m/s;  Boat u = (D + U)/2,  Stream v = (D − U)/2',
    variables: 'D = Downstream speed (u + v), U = Upstream speed (u − v)',
    explanation: 'Relative speed adds in opposite directions and subtracts in the same direction.',
    workedExample: '72 km/h = 72 × 5/18 = 20 m/s. A 180 m train crosses a pole in 180/20 = 9 seconds.',
    commonMistake: 'Using 18/5 instead of 5/18 when converting km/h to m/s.'
  },
  {
    id: 'rf-08',
    category: 'Probability',
    title: 'Classical Probability & Complement Rule',
    formula: 'P(E) = n(E) / n(S);  P(at least one) = 1 − P(none)',
    variables: 'n(E) = favourable outcomes, n(S) = total equally likely sample space outcomes',
    explanation: 'Using the complement rule drastically simplifies "at least one" coin, dice, and card problems.',
    workedExample: 'Two dice rolled: P(sum = 7) = 6/36 = 1/6.',
    commonMistake: 'Double-counting overlapping events without subtracting P(A ∩ B).'
  },
  {
    id: 'rf-09',
    category: 'Permutation & Combination',
    title: 'Arrangements vs Selections',
    formula: 'nPr = n! / (n − r)!;  nCr = n! / [r!(n − r)!];  Circular = (n − 1)!',
    variables: 'n = total distinct items, r = items chosen/arranged',
    explanation: 'Use nPr when order matters (seating, ranks, PINs); use nCr when order does not matter (committees, teams).',
    workedExample: 'Committee of 3 from 6 judges = 6C3 = (6×5×4)/(3×2×1) = 20.',
    commonMistake: 'Using nPr for committee selection or forgetting (n−1)! for circular tables.'
  },
  {
    id: 'rf-10',
    category: 'Geometry',
    title: 'Triangles, Polygons & Circles',
    formula: 'Polygon interior sum = (n − 2) × 180°;  Diagonals = n(n − 3)/2;  Circle Area = πr²',
    variables: 'n = number of polygon sides, r = radius',
    explanation: 'Applies to all convex n-sided polygons; exterior angles of any convex polygon always sum to 360°.',
    workedExample: 'Hexagon (n = 6): interior sum = 4 × 180° = 720°; diagonals = 6 × 3 / 2 = 9.',
    commonMistake: 'Confusing interior angle sum with each interior angle (divide by n for regular polygon).'
  },
  {
    id: 'rf-11',
    category: 'Mensuration',
    title: '3D Volumes & Surface Areas',
    formula: 'Cube V = a³;  Cylinder V = πr²h;  Cone V = (1/3)πr²h;  Sphere V = (4/3)πr³',
    variables: 'a = side, r = radius, h = height',
    explanation: 'A cone has exactly 1/3rd the volume of a cylinder sharing the same radius and height.',
    workedExample: 'Cylinder r = 7 cm, h = 10 cm → V = (22/7) × 49 × 10 = 1,540 cm³.',
    commonMistake: 'Using diameter instead of radius in πr²h.'
  },
  {
    id: 'rf-12',
    category: 'Calendar',
    title: 'Odd Days & Century Leap Year Rule',
    formula: 'Odd days = Total days mod 7;  100y=5, 200y=3, 300y=1, 400y=0',
    variables: 'Ordinary year = 365d (1 odd day); Leap year = 366d (2 odd days)',
    explanation: 'Day of week shifts forward by the remainder of total days divided by 7.',
    workedExample: 'If 1 Jan 2025 is Wednesday, 1 Jan 2026 is Thursday (+1 odd day, since 2025 is non-leap).',
    commonMistake: 'Treating century years like 1900 or 2100 as leap years (must be divisible by 400).'
  },
  {
    id: 'rf-13',
    category: 'Clock',
    title: 'Angle Between Hour & Minute Hands',
    formula: 'θ = |30H − 5.5M|  (Smaller angle = min(θ, 360° − θ))',
    variables: 'H = hour (1–12), M = minutes (0–59)',
    explanation: 'Hour hand moves 0.5°/min (30°/hr); minute hand moves 6°/min → relative speed = 5.5°/min.',
    workedExample: 'At 4:30 → θ = |30(4) − 5.5(30)| = |120 − 165| = 45°.',
    commonMistake: 'Forgetting to subtract θ from 360° when the question asks for the acute/smaller angle and θ > 180°.'
  }
];

export const REASONING_CHAPTERS: ConstitutionPartEntry[] = [
  { part: 'Domain 01', title: 'Analogy, Classification & Odd One Out', articles: 'Verbal Relations', status: 'Active', summary: 'Semantic, functional, numerical (prime/square/cube), and alphabetical analogies and outliers.', relatedBareActIds: ['rea-ba-01'], relatedExplainerIds: ['rea-exp-01'] },
  { part: 'Domain 02', title: 'Coding-Decoding, Alphabet & Dictionary Order', articles: 'EJOTY & 27-Pairs', status: 'Active', summary: 'Letter shift, opposite pairs, positional sums, substitution codes, and logical word order.', relatedBareActIds: ['rea-ba-15'], relatedExplainerIds: ['rea-exp-02'] },
  { part: 'Domain 03', title: 'Number & Letter Series Patterns', articles: 'AP, GP, Squares & Cubes', status: 'Active', summary: 'Difference trees, hybrid multiplication series, alternating series, and wrong-term detection.', relatedBareActIds: ['rea-ba-01'], relatedExplainerIds: ['rea-exp-03'] },
  { part: 'Domain 04', title: 'Blood Relations & Family Trees', articles: 'Generation Mapping', status: 'Active', summary: 'Pointing, dialogue, and coded blood relations with strict gender-neutrality safeguards.', relatedBareActIds: ['rea-ba-16'], relatedExplainerIds: ['rea-exp-04'] },
  { part: 'Domain 05', title: 'Direction Sense & Shadows', articles: 'Pythagoras & Compass', status: 'Active', summary: 'Coordinate Δx/Δy cancellation, angular turns, shortest distance, and sunrise/sunset shadows.', relatedBareActIds: ['rea-ba-16'], relatedExplainerIds: ['rea-exp-05'] },
  { part: 'Domain 06', title: 'Ranking, Order & Seating Arrangements', articles: 'Linear, Circular & Square', status: 'Active', summary: 'Rank-interchange formulas, overlapping cases, and inward/outward seating deductions.', relatedBareActIds: ['rea-ba-16'], relatedExplainerIds: ['rea-exp-06'] },
  { part: 'Domain 07', title: 'Analytical Puzzles (Floor, Box, Scheduling & Grouping)', articles: 'Constraint Grids', status: 'Active', summary: 'Multi-variable tabular puzzles, conditional grouping, and parallel 2-case branching.', relatedBareActIds: ['rea-ba-16'], relatedExplainerIds: ['rea-exp-07'] },
  { part: 'Domain 08', title: 'Syllogism & Venn Diagrams', articles: 'A/E/I/O Logic', status: 'Active', summary: 'Minimal-overlap Venn diagrams, Possibility rules, Only/Only a few, and Either-Or conditions.', relatedBareActIds: ['rea-ba-14'], relatedExplainerIds: ['rea-exp-08'] },
  { part: 'Domain 09', title: 'Critical Reasoning (Conclusion, Assumption, Argument, Assertion)', articles: 'Textual Scope', status: 'Active', summary: 'Negation test for assumptions, strong vs weak arguments, courses of action, and cause-effect.', relatedBareActIds: ['rea-ba-14'], relatedExplainerIds: ['rea-exp-09'] },
  { part: 'Domain 10', title: 'Number System, Divisibility, HCF/LCM & Simplification', articles: 'BODMAS & Factors', status: 'Active', summary: 'Primes, divisibility (2–11), HCF×LCM=ab, fraction HCF/LCM, and remainder patterns.', relatedBareActIds: ['rea-ba-01', 'rea-ba-02'], relatedExplainerIds: ['rea-exp-10'] },
  { part: 'Domain 11', title: 'Percentage, Profit-Loss, Discount & SI/CI', articles: 'Commercial Math', status: 'Active', summary: 'Fraction equivalents, successive change, markup-discount relation, and 2/3-year CI−SI.', relatedBareActIds: ['rea-ba-03', 'rea-ba-04', 'rea-ba-05'], relatedExplainerIds: ['rea-exp-11'] },
  { part: 'Domain 12', title: 'Ratio, Proportion, Average, Partnership & Mixtures', articles: 'Alligation & Weights', status: 'Active', summary: 'Ratio chaining, weighted averages, Capital×Time shares, and Alligation cross.', relatedBareActIds: ['rea-ba-06', 'rea-ba-07'], relatedExplainerIds: ['rea-exp-12'] },
  { part: 'Domain 13', title: 'Time & Work, Pipes, Speed-Distance, Trains & Boats', articles: 'LCM & 5/18 Rules', status: 'Active', summary: 'LCM work units, MDH chain rule, relative speed, platform crossing, and stream velocities.', relatedBareActIds: ['rea-ba-08', 'rea-ba-09'], relatedExplainerIds: ['rea-exp-13'] },
  { part: 'Domain 14', title: 'Ages, Calendar, Clock, Algebra, Mensuration, P&C & Probability', articles: 'Applied Aptitude', status: 'Active', summary: 'Odd-day calendar, |30H−5.5M| clock angles, polygons, 3D volumes, nPr/nCr, and P(E).', relatedBareActIds: ['rea-ba-10', 'rea-ba-11', 'rea-ba-12', 'rea-ba-13'], relatedExplainerIds: ['rea-exp-14'] },
  { part: 'Domain 15', title: 'Data Interpretation & Non-Verbal Spatial Reasoning', articles: 'Charts, Cubes & SVG', status: 'Active', summary: 'Tables, bar/line/pie charts (1%=3.6°), Data Sufficiency, mirror/water, dice, and cube cuts.', relatedBareActIds: ['rea-ba-17', 'rea-ba-18'], relatedExplainerIds: ['rea-exp-15', 'rea-exp-16'] }
];

function makeFormulaRef(
  id: string,
  number: string,
  heading: string,
  statutoryText: string,
  explanation: string,
  connectedTopicIds: string[],
  relatedPracticeTopicId: string
): CpcBareActProvision {
  return {
    id,
    number,
    heading,
    category: 'Section',
    statuteVersion: 'Verified Mathematical & Logical Reference (2027)',
    statutoryText,
    explanation,
    connectedTopicIds,
    relevantCaseIds: ['rea-cl-01'],
    relatedPracticeTopicId,
    verificationStatus: 'Verified Against Primary Source'
  };
}

export const REASONING_BARE_ACT_PROVISIONS: CpcBareActProvision[] = [
  makeFormulaRef('rea-ba-01', 'Rule 01', 'Divisibility & Prime Tests', '2 (even), 3/9 (digit sum), 4/8 (last 2/3 digits), 5 (0/5), 6 (2&3), 11 (|odd-pos sum − even-pos sum| = 0 or 11k).', 'Verify divisibility before long division; 25 primes exist between 1 and 100.', ['rea-exp-10'], 'rea-pm-07'),
  makeFormulaRef('rea-ba-02', 'Rule 02', 'HCF & LCM Identities', 'HCF(a,b) × LCM(a,b) = a × b. Fractions: HCF = HCF(N)/LCM(D); LCM = LCM(N)/HCF(D).', 'Holds strictly for two positive integers; for bells/runners meeting again, compute LCM.', ['rea-exp-10'], 'rea-pm-07'),
  makeFormulaRef('rea-ba-03', 'Rule 03', 'Percentage & Successive Change', 'Net % = a + b + (ab/100). If A is x% more than B, B is [x/(100+x)]×100 % less than A.', 'Convert common percentages to fractions: 12.5%=1/8, 16.67%=1/6, 33.33%=1/3.', ['rea-exp-11'], 'rea-pm-08'),
  makeFormulaRef('rea-ba-04', 'Rule 04', 'Profit, Loss & Discount', 'Profit% = (P/CP)×100; Discount% = (D/MP)×100; MP/CP = (100+P%)/(100−D%).', 'Same SP with +x% profit & −x% loss always produces x²/100 % net loss.', ['rea-exp-11'], 'rea-pm-08'),
  makeFormulaRef('rea-ba-05', 'Rule 05', 'Simple & Compound Interest', 'SI = PRT/100; A = P(1+R/100)^T; 2-yr CI − SI = P(R/100)²; 3-yr CI − SI = P(R/100)²(3+R/100).', 'Half-yearly compounding uses rate R/2 and 2T periods.', ['rea-exp-11'], 'rea-pm-08'),
  makeFormulaRef('rea-ba-06', 'Rule 06', 'Ratio, Proportion & Partnership', 'Mean proportional = √(ab); Third proportional = b²/a; Partnership profit ∝ Capital × Time.', 'To combine A:B and B:C, equalize B via LCM.', ['rea-exp-12'], 'rea-pm-09'),
  makeFormulaRef('rea-ba-07', 'Rule 07', 'Average & Alligation Cross', 'Alligation: Qty(C)/Qty(D) = (D−M)/(M−C). Equal-distance avg speed = 2xy/(x+y).', 'When a new member replaces an old one, New = Old ± n × (ΔAverage).', ['rea-exp-12'], 'rea-pm-09'),
  makeFormulaRef('rea-ba-08', 'Rule 08', 'Time & Work + Pipes', 'Together = ab/(a+b); M₁D₁H₁/W₁ = M₂D₂H₂/W₂. Outlet pipe efficiency is negative.', 'Use LCM(individual days) as Total Work to avoid fractions completely.', ['rea-exp-13'], 'rea-pm-10'),
  makeFormulaRef('rea-ba-09', 'Rule 09', 'Speed, Trains & Boats', 'km/h × 5/18 = m/s; Opposite rel. speed = s₁+s₂; Same = |s₁−s₂|; Boat u=(D+U)/2, Stream v=(D−U)/2.', 'Platform crossing distance = Train length + Platform length.', ['rea-exp-13'], 'rea-pm-10'),
  makeFormulaRef('rea-ba-10', 'Rule 10', 'Permutation, Combination & Probability', 'nPr = n!/(n−r)!; nCr = n!/[r!(n−r)!]; P(E) = n(E)/n(S); P(at least 1) = 1 − P(none).', 'Order matters → nPr; selection only → nCr.', ['rea-exp-14'], 'rea-pm-11'),
  makeFormulaRef('rea-ba-11', 'Rule 11', 'Geometry & Mensuration', 'Polygon sum = (n−2)×180°; Cube V=a³; Cylinder πr²h; Cone (1/3)πr²h; Sphere (4/3)πr³.', 'Always verify radius vs diameter before squaring.', ['rea-exp-14'], 'rea-pm-11'),
  makeFormulaRef('rea-ba-12', 'Rule 12', 'Calendar Odd Days', 'Ordinary yr = 1 odd day; Leap yr = 2 odd days; 100y=5, 200y=3, 300y=1, 400y=0.', 'Century year is leap ONLY if divisible by 400.', ['rea-exp-14'], 'rea-pm-11'),
  makeFormulaRef('rea-ba-13', 'Rule 13', 'Clock Angle & Coincidence', 'θ = |30H − 5.5M|. Hands coincide 22 times/day, oppose 22 times/day, form 90° 44 times/day.', 'Smaller angle = min(θ, 360° − θ).', ['rea-exp-14'], 'rea-pm-11'),
  makeFormulaRef('rea-ba-14', 'Rule 14', 'Syllogism & Critical Logic', 'Definite = true in ALL Venn diagrams; Either-Or = both false + same terms + (I+E or I+O).', 'Negation Test proves implicit assumptions; reject extreme absolutes ("only/always").', ['rea-exp-08', 'rea-exp-09'], 'rea-pm-06'),
  makeFormulaRef('rea-ba-15', 'Rule 15', 'Coding EJOTY & 27-Complement', 'E=5, J=10, O=15, T=20, Y=25. Opposite letter position = 27 − pos.', 'Map first & last letters first to eliminate options rapidly.', ['rea-exp-02'], 'rea-pm-01'),
  makeFormulaRef('rea-ba-16', 'Rule 16', 'Ranking, Seating & Direction', 'Total = L + R − 1; Inward circle Right = Anti-clockwise; Distance = √(Δx² + Δy²).', '"Who" = immediate antecedent; "And" = first subject.', ['rea-exp-04', 'rea-exp-05', 'rea-exp-06'], 'rea-pm-04'),
  makeFormulaRef('rea-ba-17', 'Rule 17', 'Non-Verbal: Dice, Cube Cuts & Mirrors', 'Mirror L↔R; Water T↔B; Standard Dice opp. sum = 7; Cube cuts: 8, 12(N−2), 6(N−2)², (N−2)³.', 'n×n grid squares = n(n+1)(2n+1)/6; rectangles = [n(n+1)/2]².', ['rea-exp-16'], 'rea-pm-13'),
  makeFormulaRef('rea-ba-18', 'Rule 18', 'Data Interpretation & Sufficiency', 'Pie chart: 100% = 360° → 1% = 3.6°. % more than B = [(A−B)/B]×100.', 'Data Sufficiency tests uniqueness of answer, not whether Yes/No is positive.', ['rea-exp-15'], 'rea-pm-12')
];

function makeStrategyCase(
  id: string,
  caseName: string,
  court: string,
  judgmentDate: string,
  legalIssue: string,
  materialFacts: string,
  decision: string,
  ratioDecidendi: string,
  cpcProvisions: string[],
  examRelevance: string
): CpcCaseLaw {
  return {
    id,
    caseName,
    court,
    citation: 'Verified Reasoning Strategy Guide',
    judgmentDate,
    legalIssue,
    materialFacts,
    decision,
    ratioDecidendi,
    cpcProvisions,
    subsequentTreatment: 'Standard TNPSC Civil Judge Prelims Mental Ability Method',
    examRelevance,
    verificationStatus: 'Verified Against Primary Source'
  };
}

export const REASONING_CASE_LAWS: CpcCaseLaw[] = [
  makeStrategyCase('rea-cl-01', 'Strategy 01: Elimination & Numeric Priority Hierarchy', 'Logical Strategy Centre', 'Verbal & Numeric', 'How to avoid ambiguous analogy/outlier traps', 'Options often look both thematically and numerically related.', 'Always test Prime → Square/Cube → Multiple → Digit-Sum before alphabetical links.', 'Structured priority removes guesswork and cuts solving time to <25 seconds.', ['Rule 01'], 'High-frequency Prelims Verbal Reasoning'),
  makeStrategyCase('rea-cl-02', 'Strategy 02: First-and-Last Letter Coding Shortcut', 'Logical Strategy Centre', 'Coding-Decoding', 'Solving 8-letter word codes in under 15 seconds', 'Full decoding of long words wastes precious exam minutes.', 'Decode only 1st and last letters (or unique middle letter) using EJOTY and eliminate 3 options immediately.', 'Fails only when two options share identical boundary letters — then check 2nd letter.', ['Rule 15'], 'Saves 30–40 seconds per coding MCQ'),
  makeStrategyCase('rea-cl-03', 'Strategy 03: Two-Level Difference Tree for Series', 'Logical Strategy Centre', 'Series & Patterns', 'Identifying hidden quadratic/cubic number series', 'First differences appear irregular at a glance.', 'Compute second differences; constant 2nd difference proves quadratic n²+an+b pattern.', 'If values oscillate, immediately separate odd-index and even-index sub-series.', ['Rule 01'], 'Core Prelims Number Series'),
  makeStrategyCase('rea-cl-04', 'Strategy 04: Zero-Assumption Family Tree', 'Logical Strategy Centre', 'Blood Relations', 'Avoiding hidden gender-assumption traps', 'Names or phrasing like "B is A’s child" hide gender.', 'Never mark + or − without explicit marital/gender evidence; start pointing puzzles from "my".', 'Prevents the #1 negative-marking trap in Blood Relations ("Cannot be determined" vs Son/Daughter).', ['Rule 16'], 'Direct Prelims Blood Relation MCQs'),
  makeStrategyCase('rea-cl-05', 'Strategy 05: Coordinate Cancellation for Direction Sense', 'Logical Strategy Centre', 'Spatial Reasoning', 'Avoiding messy hand-drawn zig-zag sketches', 'Multi-turn paths cause scale distortion on rough paper.', 'Sum North/South (Δy) and East/West (Δx) algebraically, then apply √(Δx²+Δy²).', 'Guaranteed exact shortest distance and exact quadrant direction.', ['Rule 16'], 'High-accuracy Direction Sense'),
  makeStrategyCase('rea-cl-06', 'Strategy 06: Anchor-First Seating & "Who vs And" Rule', 'Logical Strategy Centre', 'Analytical Reasoning', 'Preventing mislinked relative clauses in seating', 'Clues like "A sits 2nd right of B, who faces C" are frequently misread.', '"Who/Which" binds to B (immediate antecedent); "And/But" binds to A (first subject).', 'Eliminates 80% of seating-arrangement diagram errors.', ['Rule 16'], 'Essential for 3–5 mark puzzle sets'),
  makeStrategyCase('rea-cl-07', 'Strategy 07: Backbone Grid & Binary Branching', 'Logical Strategy Centre', 'Floor & Box Puzzles', 'Handling uncertain mid-puzzle clues cleanly', 'Erasing and redrawing a single grid wastes 3+ minutes.', 'Draw two lightweight parallel columns on first binary clue; invalid branch self-destructs within 2 clues.', 'Cuts complex floor/scheduling puzzle time by half.', ['Rule 16'], 'High-scoring Analytical Puzzles'),
  makeStrategyCase('rea-cl-08', 'Strategy 08: Minimal-Overlap Venn & Either-Or Guard', 'Logical Strategy Centre', 'Syllogism', 'Preventing false positives in definite conclusions', 'Drawing overly overlapping circles creates accidental truths.', 'Draw minimum overlap; definite conclusion must survive EVERY valid diagram. All + No is NEVER Either-Or.', '100% deterministic accuracy on Syllogisms.', ['Rule 14'], 'Repeated TNPSC Prelims Syllogisms'),
  makeStrategyCase('rea-cl-09', 'Strategy 09: Negation Test for Assumptions', 'Logical Strategy Centre', 'Critical Reasoning', 'Distinguishing implicit assumptions from inferences', 'Options sound reasonable in real life yet fail as assumptions.', 'Negate the candidate assumption: if the original statement becomes absurd or collapses, the assumption IS implicit.', 'Separates genuine presuppositions from outside opinions.', ['Rule 14'], 'Critical Reasoning Prelims'),
  makeStrategyCase('rea-cl-10', 'Strategy 10: Reverse Solving & Option Testing', 'Logical Strategy Centre', 'Quantitative Aptitude', 'Bypassing lengthy quadratic/age equations', 'Problems on ages, digits, and fractions often have 4 clean integer options.', 'Plug Option B or C back into conditions first; eliminate > or < branches instantly.', 'Fails when question asks for a derived value (e.g., "sum of digits") instead of the root variable.', ['Rule 01'], 'Fastest Quant shortcut'),
  makeStrategyCase('rea-cl-11', 'Strategy 11: Base-100 & Fraction Multipliers', 'Logical Strategy Centre', 'Percentage & Profit', 'Eliminating decimal errors in successive changes', 'Using x for unknown CP/Price creates messy fractions.', 'Assume CP or Base = 100 (or LCM of denominators like 24/60) and scale cleanly.', 'Mental calculation in under 20 seconds with zero rounding drift.', ['Rule 03', 'Rule 04'], 'Core Commercial Arithmetic'),
  makeStrategyCase('rea-cl-12', 'Strategy 12: Alligation Cross & Deviation Average', 'Logical Strategy Centre', 'Mixtures & Averages', 'Avoiding simultaneous equations in mixtures', 'Two-equation algebra for mixtures takes 90+ seconds.', 'Place C, D, M in an X-cross and take |D−M| : |M−C|.', 'Instant ratio for mixtures, weighted averages, and split-rate SI problems.', ['Rule 07'], 'High-speed Quant'),
  makeStrategyCase('rea-cl-13', 'Strategy 13: LCM Total-Work Unit Method', 'Logical Strategy Centre', 'Time & Work / Pipes', 'Eliminating 1/a + 1/b fraction mistakes', 'Fractional reciprocals cause careless errors when workers join/leave mid-task.', 'Set Total Work = LCM(days), compute integer units/day, and add/subtract cleanly.', 'Handles alternating days, leaving mid-way, and leak pipes effortlessly.', ['Rule 08'], 'Top TNPSC Quant Topic'),
  makeStrategyCase('rea-cl-14', 'Strategy 14: Odd-Day Modulo-7 & Clock 5.5° Rule', 'Logical Strategy Centre', 'Calendar & Clock', 'Preventing leap-year and reflex-angle blunders', 'Century years (1900) and >180° clock angles trap rushed candidates.', 'Check mod-400 for century leap years; always apply min(θ, 360°−θ) for smaller clock angle.', 'Guaranteed 100% precision on Calendar/Clock MCQs.', ['Rule 12', 'Rule 13'], 'Classic Mental Ability MCQs'),
  makeStrategyCase('rea-cl-15', 'Strategy 15: Accuracy-vs-Speed Two-Pass Allocation', 'Logical Strategy Centre', 'Time Management', 'Maximising net score under negative marking', 'Spending 4 minutes on one hard puzzle sacrifices 5 easy MCQs.', 'Pass 1: Solve all <45s questions (Arithmetic, Series, Coding, Syllogism). Pass 2: Tackle puzzles & DI. Never guess blindly.', 'Protects accuracy above 80% and eliminates negative-marking bleed.', ['Rule 18'], 'Exam-Day Execution Strategy')
];

export const REASONING_MAINS_QUESTIONS: CpcMainsQuestion[] = [
  {
    id: 'rea-mq-01',
    title: 'Analytical Deduction: 6-Floor Judicial Officers Residential Puzzle',
    marks: 10,
    question: 'Six officers (A, B, C, D, E, F) live on floors 1 to 6 (1 = ground). A lives on an even floor above 3. Two floors lie between A and B. C lives immediately above D. E lives below F but not on floor 1. Determine the exact floor of each officer.',
    cpcProvisions: ['Floor Backbone Grid', 'Gap = k+1 Rule', 'Binary Branching'],
    issueFraming: ['Anchor A on floor 4 or 6', 'Apply gap-of-2 rule (|A−B|=3)', 'Place adjacent C-above-D block & verify E < F'],
    modelPoints: ['Case 1 (A=4 → B=1): Remaining {2,3,5,6}. C above D fits (6,5) or (3,2); since E ≠ 1 and E < F, verify unique valid assignment.', 'Case 2 (A=6 → B=3): Remaining {1,2,4,5}. C above D fits (5,4) or (2,1). E ≠ 1 & E < F gives clean solution.', 'Always verify all 5 constraints against the final table.'],
    leadingCases: ['Strategy 07: Backbone Grid & Binary Branching'],
    relatedExplainerId: 'rea-exp-07'
  },
  {
    id: 'rea-mq-02',
    title: 'Data Interpretation: District Court Disposal Table Analysis',
    marks: 10,
    question: 'Given District Court disposals across 4 quarters (Q1: 120, Q2: 150, Q3: 180, Q4: 150), compute: (a) Average quarterly disposal, (b) % increase from Q1 to Q3, (c) Ratio of first-half to second-half disposals, and (d) Pie-chart central angle for Q2.',
    cpcProvisions: ['Average', '% Change', 'Pie 1% = 3.6°'],
    issueFraming: ['Total = 600 cases', 'Apply exact denominator Q1=120 for % increase', 'Convert Q2 share (150/600 = 25%) to degrees'],
    modelPoints: ['(a) Average = 600 / 4 = 150 cases/quarter.', '(b) % increase Q1→Q3 = [(180−120)/120]×100 = 50%.', '(c) H1:H2 = (120+150):(180+150) = 270:330 = 9:11.', '(d) Q2 central angle = (150/600)×360° = 90°.'],
    leadingCases: ['Strategy 15: Pie 3.6° Rule'],
    relatedExplainerId: 'rea-exp-15'
  },
  {
    id: 'rea-mq-03',
    title: 'Quantitative Multi-Step: CI − SI Difference & Partnership Ratio',
    marks: 10,
    question: 'A and B invest ₹40,000 and ₹60,000 respectively. After 6 months, A adds ₹20,000 while B withdraws ₹20,000. Find their annual profit ratio. Also compute the difference between CI and SI on ₹20,000 at 10% p.a. for 2 years.',
    cpcProvisions: ['Partnership Capital × Time', '2-Yr CI − SI Formula'],
    issueFraming: ['Compute effective capital-months for A and B', 'Apply P(R/100)² for 2-year CI − SI'],
    modelPoints: ['A = 40000×6 + 60000×6 = 600,000; B = 60000×6 + 40000×6 = 600,000 → Profit ratio = 1 : 1.', 'CI − SI = 20000 × (10/100)² = 20000 × 0.01 = ₹200.'],
    leadingCases: ['Strategy 11 & 12'],
    relatedExplainerId: 'rea-exp-11'
  },
  {
    id: 'rea-mq-04',
    title: 'Syllogism & Logical Deduction: Minimal Overlap & Either-Or Verification',
    marks: 10,
    question: 'Premises: (1) All advocates are graduates. (2) Some graduates are judges. (3) No judge is a minor. Evaluate: (I) Some advocates are judges. (II) No advocate is a judge. (III) Some graduates are not minors.',
    cpcProvisions: ['Minimal-Overlap Venn', 'Either-Or Complementarity'],
    issueFraming: ['Test each conclusion across all valid Venn diagrams', 'Check if I & II form a valid Either-Or pair'],
    modelPoints: ['(III) DEFINITELY FOLLOWS: the graduates who are judges cannot be minors.', '(I) and (II) are individually FALSE, share identical terms (advocates, judges), and form a complementary Some + No (I + E) pair → Either (I) or (II) follows.', 'Final Answer: (III) AND Either (I) or (II) follow.'],
    leadingCases: ['Strategy 08: Minimal-Overlap Venn & Either-Or Guard'],
    relatedExplainerId: 'rea-exp-08'
  },
  {
    id: 'rea-mq-05',
    title: 'Time, Work & Relative Speed Combined Application',
    marks: 10,
    question: 'Pipe A fills a tank in 15 hrs, Pipe B in 20 hrs, and Leak C empties it in 30 hrs. If all three open together, how long to fill the tank? Separately, two trains (140 m and 160 m) run in opposite directions at 54 km/h and 36 km/h. Find crossing time.',
    cpcProvisions: ['LCM Work-Unit Method', '5/18 m/s Conversion', 'Relative Speed'],
    issueFraming: ['Take LCM(15,20,30) = 60 units', 'Compute relative speed in m/s and sum both train lengths'],
    modelPoints: ['Tank: A = +4, B = +3, C = −2 → Net = +5 units/hr → Time = 60/5 = 12 hours.', 'Trains: Total distance = 140 + 160 = 300 m; Relative speed = (54+36)×5/18 = 90×5/18 = 25 m/s → Time = 300/25 = 12 seconds.'],
    leadingCases: ['Strategy 13: LCM Work-Unit & 5/18 Train Conversion'],
    relatedExplainerId: 'rea-exp-13'
  },
  {
    id: 'rea-mq-06',
    title: 'Spatial & Non-Verbal Analysis: Painted Cube Cuts & Clock Angle',
    marks: 10,
    question: 'A 5×5×5 cm cube is painted red on all six faces and cut into 125 unit cubes (1×1×1 cm). Find the exact count of cubes with 3, 2, 1, and 0 painted faces and verify total = 125. Also find the smaller angle between clock hands at 7:20.',
    cpcProvisions: ['Cube Cut Formulas', 'Clock Angle |30H − 5.5M|'],
    issueFraming: ['Substitute N = 5 into corner/edge/face/core formulas', 'Compute |30(7) − 5.5(20)|'],
    modelPoints: ['3-face = 8; 2-face = 12(5−2) = 36; 1-face = 6(5−2)² = 54; 0-face = (5−2)³ = 27. Check: 8 + 36 + 54 + 27 = 125.', 'Clock at 7:20: θ = |210 − 110| = 100° (already < 180°, so smaller angle = 100°).'],
    leadingCases: ['Strategy 14 & 15'],
    relatedExplainerId: 'rea-exp-16'
  }
];

export const REASONING_REVISION_CHEATSHEET = {
  timelines: [
    { item: 'Analogy / Coding / Series MCQ', limit: '25–35 sec target (Pass 1)' },
    { item: 'Blood Relations / Direction / Ranking', limit: '35–45 sec target (Pass 1)' },
    { item: 'Syllogism / Critical Reasoning', limit: '40–50 sec target (Pass 1)' },
    { item: 'Arithmetic (%, Profit, Ratio, Time/Work)', limit: '45–60 sec target (Pass 1)' },
    { item: 'Seating / Floor Puzzle Set (3–5 Qs)', limit: '2.5–3.5 min total (Pass 2)' },
    { item: 'Data Interpretation Table/Chart Set', limit: '3–4 min for 5 Qs (Pass 2)' }
  ],
  pecuniaryCaps: [
    { provision: 'Clock Angle θ', amount: '|30H − 5.5M| (22 coincidences/day)' },
    { provision: '2-Year CI − SI', amount: 'P × (R / 100)²' },
    { provision: 'Equal-Distance Avg Speed', amount: '2xy / (x + y) — NOT (x+y)/2' },
    { provision: 'Pie Chart Conversion', amount: '1% = 3.6° (100% = 360°)' },
    { provision: 'km/h → m/s Conversion', amount: 'Multiply by 5/18 (reverse: 18/5)' },
    { provision: 'Painted N×N×N Cube Cuts', amount: '8 / 12(N−2) / 6(N−2)² / (N−2)³' }
  ]
};

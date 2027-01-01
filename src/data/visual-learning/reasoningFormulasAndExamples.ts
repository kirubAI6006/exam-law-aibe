import type { ActComparisonRow, VisualDoctrineNode, VisualCaseNode } from '../../types/visualLearning';
import { TNPSC_URL } from './reasoningMindMaps';

export const REASONING_COMPARISONS: ActComparisonRow[] = [
  { topic: '1. Assumption vs Conclusion vs Inference', historicalAct: 'Assumption (Implicit Premise)', historicalSection: 'Unstated belief BEFORE statement', currentAct: 'Conclusion / Inference', currentSection: 'Direct logical deduction AFTER statement', keyChange: 'Test: Negate an assumption — if the original statement collapses, the assumption is VALID.', verificationStatus: 'Verified' },
  { topic: '2. Mirror Image vs Water Image', historicalAct: 'Mirror Image (Vertical Plane)', historicalSection: 'Left ↔ Right flips; Top/Bottom fixed', currentAct: 'Water Image (Horizontal Plane)', currentSection: 'Top ↔ Bottom flips; Left/Right fixed', keyChange: 'Symmetric letters: Mirror (A,H,I,M,O,T,U,V,W,X,Y); Water (B,C,D,E,H,I,K,O,X).', verificationStatus: 'Verified' },
  { topic: '3. Simple Interest vs Compound Interest', historicalAct: 'Simple Interest (SI)', historicalSection: 'PRT / 100 (constant principal)', currentAct: 'Compound Interest (CI)', currentSection: 'P[(1 + R/100)^n − 1] (interest on interest)', keyChange: 'For Year 1 (annual), SI = CI; for 2 years, CI − SI = P(R/100)²!', verificationStatus: 'Verified' },
  { topic: '4. HCF vs LCM', historicalAct: 'HCF (Greatest Common Divisor)', historicalSection: 'Divides all given numbers (≤ smallest)', currentAct: 'LCM (Least Common Multiple)', currentSection: 'Divisible by all given numbers (≥ largest)', keyChange: 'For any two numbers a, b: HCF(a,b) × LCM(a,b) = a × b (does NOT extend directly to 3 numbers!).', verificationStatus: 'Verified' },
  { topic: '5. Relative Speed: Opposite vs Same Direction', historicalAct: 'Opposite Directions', historicalSection: 'Relative Speed = u + v (faster crossing)', currentAct: 'Same Direction', currentSection: 'Relative Speed = |u − v| (slower overtaking)', keyChange: 'In BOTH train cases, total distance to cross = Length₁ + Length₂!', verificationStatus: 'Verified' },
  { topic: '6. Boats: Downstream vs Upstream', historicalAct: 'Downstream (With Current)', historicalSection: 'D = b + s', currentAct: 'Upstream (Against Current)', currentSection: 'U = b − s', keyChange: 'Shortcut: Still-water boat speed b = (D + U)/2; Stream speed s = (D − U)/2.', verificationStatus: 'Verified' },
  { topic: '7. Standard Dice vs Ordinary Dice', historicalAct: 'Standard Dice', historicalSection: 'Opposite faces ALWAYS sum to 7 (1-6, 2-5, 3-4)', currentAct: 'Ordinary / Non-Standard Dice', currentSection: 'Adjacent faces may sum to 7', keyChange: 'Check adjacent faces first — if ANY two visible adjacent faces sum to 7, it is NOT a Standard Dice!', verificationStatus: 'Verified' },
  { topic: '8. Average Speed: Equal Distance vs Equal Time', historicalAct: 'Equal Distance Legs', historicalSection: 'Harmonic Mean: 2xy / (x + y)', currentAct: 'Equal Time Intervals', currentSection: 'Arithmetic Mean: (x + y) / 2', keyChange: 'Top quant trap: 60 km/h going & 40 km/h returning = 48 km/h, NOT 50 km/h!', verificationStatus: 'Verified' },
  { topic: '9. Percentage More vs Less Trap', historicalAct: 'A is x% MORE than B', historicalSection: 'B is [x / (100+x)] × 100% LESS than A', currentAct: 'A is x% LESS than B', currentSection: 'B is [x / (100−x)] × 100% MORE than A', keyChange: 'If A is 25% more than B, B is 20% less than A (NOT 25% less!).', verificationStatus: 'Verified' },
  { topic: '10. Seating: Facing Centre vs Facing Outside', historicalAct: 'Facing Centre (Circle)', historicalSection: 'Left = Clockwise · Right = Anti-clockwise', currentAct: 'Facing Outside (Circle)', currentSection: 'Left = Anti-clockwise · Right = Clockwise', keyChange: 'Always note facing direction before placing left/right clues.', verificationStatus: 'Verified' }
];

export const REASONING_DOCTRINES: VisualDoctrineNode[] = [
  {
    id: 'reas-doc-syllogism',
    name: 'Syllogism Venn Diagram & Either-Or Rule',
    constitutionalBasis: 'Deductive Logic (Categorical Syllogisms)',
    meaning: 'Draw the minimal (basic) Venn diagram from premises; a definite conclusion follows ONLY if it holds in ALL valid diagrams. "Either-Or" applies when BOTH conclusions are individually false, share the same subject & predicate, and form a complementary pair (Some + No, or Some + Some Not).',
    whenApplies: 'All 2-statement & 3-statement Syllogism MCQs.',
    legalTest: 'Check: (1) Basic diagram, (2) Possibility counter-diagram, (3) Complementary Either-Or pair.',
    keyCases: ['All A are B → Some B are A (valid), NOT All B are A'],
    hypotheticalExample: 'All Judges are Lawyers; Some Lawyers are Authors → "Some Judges are Authors" is FALSE (only a possibility!).',
    relatedProvisions: ['Minimal Venn', 'Counter-Example', 'Either-Or Pair'],
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL
  },
  {
    id: 'reas-doc-lcm-work',
    name: 'LCM Efficiency Method (Time & Work / Pipes & Cisterns)',
    constitutionalBasis: 'Quantitative Aptitude Shortcut Framework',
    meaning: 'Assume Total Work = LCM of individual times → Efficiency = Total Work / Time → Combined Time = Total Work / Sum of Efficiencies (outlet pipes take negative efficiency).',
    whenApplies: 'Time & Work, alternating-day work, leaving mid-way, Pipes & Cisterns.',
    legalTest: 'Eliminates 1/x + 1/y fraction errors completely and cuts solving time in half.',
    keyCases: ['Total Work = LCM(days) → Units/day = Work ÷ Days'],
    hypotheticalExample: 'Pipe A fills in 10h (+6 u/h), Pipe B empties in 15h (−4 u/h) → LCM=60 → Net = +2 u/h → Fills in 30h.',
    relatedProvisions: ['LCM Total Work', 'Negative Outlet Rate'],
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL
  },
  {
    id: 'reas-doc-calendar',
    name: 'Calendar Odd-Days & Century Leap-Year Rule',
    constitutionalBasis: 'Gregorian Calendar Arithmetic (Mod 7)',
    meaning: 'Ordinary year (365d) = 1 odd day; Leap year (366d) = 2 odd days; 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0 odd days. Day codes: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.',
    whenApplies: 'Finding day of week for any historical/future date or calendar repetition.',
    legalTest: 'Century year is leap ONLY if divisible by 400 (1900 = ordinary; 2000 = leap).',
    keyCases: ['15 Aug 1947 = 1 + 1 + 3 = 5 odd days = Friday'],
    hypotheticalExample: '26 Jan 1950: 1900 (1) + 49 yrs (12 leap + 37 ord = 61 ≡ 5) + 26 Jan (≡ 5) = 11 ≡ 4 → Thursday!',
    relatedProvisions: ['Mod-7 Odd Days', '400-Yr Century Rule'],
    verificationStatus: 'Verified',
    sourceUrl: TNPSC_URL
  }
];

export const REASONING_WORKED_EXAMPLES: VisualCaseNode[] = [
  { id: 'rwe-syllogism', name: 'Worked Example 1: Syllogism (Definite vs Possibility)', year: 2027, articles: 'Logical Reasoning · Venn Diagram Method · Est. 35s', factsBrief: 'Premises: (1) All Magistrates are Graduates. (2) No Graduate is Unemployed. Conclusions: (I) No Magistrate is Unemployed. (II) Some Graduates are Magistrates.', constitutionalIssue: 'Which conclusion(s) logically follow?', principle: 'Draw Magistrate circle inside Graduate circle, completely disjoint from Unemployed. (I) Follows necessarily (inside Graduate → cannot touch Unemployed). (II) Follows necessarily (All A are B ⇒ Some B are A). Answer: BOTH (I) and (II) follow.', significance: 'Eliminates intuition errors.', connectedDoctrines: ['Syllogism Method'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-seating', name: 'Worked Example 2: Circular Seating (6 Persons Facing Centre)', year: 2027, articles: 'Analytical Reasoning · Constraint Grid · Est. 60s', factsBrief: 'A, B, C, D, E, F sit in a circle facing centre. A is opposite D. B is immediate right of A. E is immediate left of D. C is not next to A.', constitutionalIssue: 'Who sits to the immediate left of A?', principle: 'Place A at bottom (6 o\'clock) → D opposite at 12 o\'clock → B immediate right of A (4 o\'clock) → E immediate left of D (2 o\'clock, facing centre!). Remaining slots: 8 & 10 o\'clock for C & F; since C is not next to A, C takes 10 o\'clock and F takes 8 o\'clock (immediate left of A). Answer: F.', significance: 'Demonstrates anchor-first seating method.', connectedDoctrines: ['Puzzle Solving'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-blood', name: 'Worked Example 3: Pointing Blood Relation (Reverse-Decode)', year: 2027, articles: 'Analytical Reasoning · Family Tree · Est. 30s', factsBrief: 'Pointing to a photograph, Arun says: "She is the daughter of the only son of my grandfather."', constitutionalIssue: 'How is the girl in the photograph related to Arun?', principle: 'Decode backwards from "my": "My grandfather\'s only son" = Arun\'s Father. "Daughter of Arun\'s father" = Arun\'s Sister. Answer: Sister.', significance: 'Backwards-from-"my" shortcut.', connectedDoctrines: ['Puzzle Solving'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-clock', name: 'Worked Example 4: Clock Angle at 3:40', year: 2027, articles: 'Analytical Reasoning · Formula θ = |30H − 5.5M| · Est. 20s', factsBrief: 'Find the acute/smaller angle between the hour hand and minute hand at 3:40.', constitutionalIssue: 'Exact angle computation without drawing.', principle: 'Substitute H = 3, M = 40 into θ = |30(3) − 5.5(40)| = |90 − 220| = 130°. (Since 130° < 180°, it is the smaller angle; reflex = 230°). Answer: 130°.', significance: '20-second deterministic formula.', connectedDoctrines: ['Calendar & Clock'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-calendar', name: 'Worked Example 5: Day of Week for 15 August 1947', year: 2027, articles: 'Analytical Reasoning · Odd-Days Mod-7 · Est. 45s', factsBrief: 'Determine the exact day of the week on 15 August 1947.', constitutionalIssue: 'Historical date computation.', principle: '1900 yrs = 1 odd day (1600→0, 300→1). 46 completed yrs (1901–1946) = 11 leap + 35 ord = 22+35 = 57 ≡ 1 odd day. 1947 Jan–Jul (3+0+3+2+3+2+3 = 16) + 15 Aug = 31 ≡ 3 odd days. Total = 1+1+3 = 5 → Friday! Answer: Friday.', significance: 'Tests 100/400 odd-day decomposition.', connectedDoctrines: ['Calendar & Clock'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-discount', name: 'Worked Example 6: Successive Discounts (20% and 10%)', year: 2027, articles: 'Quantitative Aptitude · Successive Formula · Est. 20s', factsBrief: 'A shopkeeper offers two successive discounts of 20% and 10%. Find the single equivalent discount.', constitutionalIssue: 'Avoiding the additive 30% trap.', principle: 'Equivalent discount = a + b − (ab/100) = 20 + 10 − (20×10)/100 = 30 − 2 = 28%. Verification on MP ₹100: 100 → 80 → 72 → Discount = ₹28 (28%). Answer: 28%.', significance: 'Prevents classic additive trap.', connectedDoctrines: ['LCM Efficiency'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-work', name: 'Worked Example 7: Time & Work (LCM Efficiency Method)', year: 2027, articles: 'Quantitative Aptitude · LCM Method · Est. 25s', factsBrief: 'A completes a task in 12 days and B in 15 days. How many days do they take working together?', constitutionalIssue: 'Fast fraction-free computation.', principle: 'LCM(12, 15) = 60 units total work. A\'s rate = 60/12 = 5 u/day; B\'s rate = 60/15 = 4 u/day. Combined rate = 9 u/day. Time = 60/9 = 20/3 = 6⅔ days. Answer: 6⅔ days.', significance: 'Zero-fraction speed method.', connectedDoctrines: ['LCM Efficiency'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-trains', name: 'Worked Example 8: Two Trains Crossing in Opposite Directions', year: 2027, articles: 'Quantitative Aptitude · Relative Speed · Est. 30s', factsBrief: 'Two trains of lengths 150 m and 250 m run in opposite directions at 54 km/h and 36 km/h. Find crossing time.', constitutionalIssue: 'Unit conversion + relative speed.', principle: 'Total distance = 150 + 250 = 400 m. Relative speed = 54 + 36 = 90 km/h = 90 × (5/18) = 25 m/s. Time = 400 / 25 = 16 seconds. Answer: 16 seconds.', significance: 'Tests 5/18 conversion + sum of lengths.', connectedDoctrines: ['LCM Efficiency'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-pie', name: 'Worked Example 9: Pie Chart Budget Interpretation', year: 2027, articles: 'Data Interpretation · Degree-to-Value · Est. 20s', factsBrief: 'A district allocation pie chart totals ₹72,000 crore. Education occupies a 90° sector and Health occupies 20%. Find Education\'s amount and the ratio of Education to Health.', constitutionalIssue: 'Converting degrees & percentages seamlessly.', principle: 'Education = (90°/360°) × 72,000 = 25% × 72,000 = ₹18,000 crore. Health = 20%. Ratio Education : Health = 25 : 20 = 5 : 4. Answer: ₹18,000 cr & 5:4.', significance: '1% = 3.6° instant conversion.', connectedDoctrines: ['LCM Efficiency'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL },
  { id: 'rwe-dice', name: 'Worked Example 10: Cubes & Dice (1-Common-Face Clockwise Rule)', year: 2027, articles: 'Non-Verbal Reasoning · Spatial Dice · Est. 20s', factsBrief: 'Two views of a dice show faces (2, 4, 6) and (2, 5, 1) respectively, where 2 is on top in both and 4→6 & 5→1 go clockwise.', constitutionalIssue: 'Find the face opposite to 4 and opposite to 2.', principle: 'Common face = 2. List clockwise from 2: View 1 → 2, 4, 6; View 2 → 2, 5, 1. Align columns: 4 is opposite 5; 6 is opposite 1; missing face 3 is opposite 2! Answer: Opposite 4 = 5; Opposite 2 = 3.', significance: '100% deterministic dice rule.', connectedDoctrines: ['Puzzle Solving'], verificationStatus: 'Verified', sourceUrl: TNPSC_URL }
];

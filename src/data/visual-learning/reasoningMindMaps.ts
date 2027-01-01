import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const TNPSC_URL = 'https://www.tnpsc.gov.in';
export const REASONING_REVIEW_DATE = '2026-12-31';

const rMeta = (
  actName: string,
  provision: string,
  lawVersion = 'TNPSC Civil Judge Aptitude & Reasoning Curriculum'
): StatutoryMeta => ({
  actName,
  provision,
  lawVersion,
  sourceUrl: TNPSC_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: REASONING_REVIEW_DATE
});

export const REASONING_OVERVIEW_MAP: VisualMindNode = {
  id: 'reas-root',
  title: 'Reasoning & Mental Ability — TN Civil Judge 2027 (7-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–G Master Map: Logical Reasoning · Analytical Puzzles · Verbal Reasoning · Non-Verbal Spatial · Quantitative Aptitude & Formulas · Data Interpretation · Decision Making.',
  detailedExplanation:
    'Structured around the Concept → Rules → Solving Method → Worked Example → Common Traps → Timed Practice sequence to maximise accuracy under -0.25 negative marking.',
  statutory: rMeta('Reasoning & Mental Ability', '7 Core Branches · 30/45/25 Difficulty Balanced Bank'),
  examImportance: 'High',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'reas-a-logical',
      title: 'A. Logical Reasoning (Syllogisms, Assumptions, Conclusions & Arguments)',
      level: 'chapter',
      shortExplanation:
        'Syllogisms & Venn Diagrams (All/Some/No/Some Not + Either-Or rule) · Statements vs Conclusions vs Assumptions vs Inferences · Strong vs Weak Arguments · Courses of Action · Cause & Effect · Assertion & Reason.',
      detailedExplanation:
        'Never assume outside real-world knowledge in Syllogisms — accept premises as 100% true and test conclusions on ALL possible Venn diagrams. Assumption = hidden unstated premise BEFORE statement; Conclusion = direct logical result AFTER statement.',
      statutory: rMeta('Logical Reasoning', 'Deductive & Critical Reasoning Rules'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Syllogism'
    },
    {
      id: 'reas-b-analytical',
      title: 'B. Analytical Reasoning (Seating, Blood Relations, Directions, Clocks & Calendars)',
      level: 'chapter',
      shortExplanation:
        'Linear & Circular Seating (Facing Centre vs Outside!) · Floor/Box Puzzles · Ranking (Total = L+R−1) · Blood Relations (Tree symbols) · Directions (NESW + Pythagoras) · Calendars (Odd Days & 400-Yr Leap Rule) · Clocks (θ = |30H − 5.5M|).',
      detailedExplanation:
        'Always anchor seating puzzles with definite positional clues first, then branch conditional clues and verify every single condition before selecting an option.',
      statutory: rMeta('Analytical Reasoning', 'Puzzles, Relations, Directions, Clocks & Calendars'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Arrangement'
    },
    {
      id: 'reas-c-verbal',
      title: 'C. Verbal Reasoning (Coding-Decoding, Series, Analogies & Alphabet Test)',
      level: 'chapter',
      shortExplanation:
        'EJOTY (5-10-15-20-25) & Opposite Letter Pairs (A↔Z sum=27) · Coding-Decoding (Shift/Reverse/Number/Substitution) · Number Series (Difference, Double-Diff, Squares/Cubes, Alternating) · Analogies · Odd One Out · Dictionary Order.',
      detailedExplanation:
        'In number series, always compute first differences, then second differences, then check squares (n²±1), cubes (n³±1), primes, and alternating dual series.',
      statutory: rMeta('Verbal Reasoning', 'Coding, Series, Analogies & Sequences'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Coding'
    },
    {
      id: 'reas-d-nonverbal',
      title: 'D. Non-Verbal & Spatial Reasoning (Mirror/Water Images, Dice, Paper Folding)',
      level: 'chapter',
      shortExplanation:
        'Mirror Image (Left↔Right flip; Top/Bottom unchanged) vs Water Image (Top↔Bottom flip; Left/Right unchanged) · Cubes & Dice (Standard Dice opposite sum=7; 1-Common-Face Clockwise Rule) · Paper Folding/Cutting · Figure Series & Counting.',
      detailedExplanation:
        'In 2-dice problems with ONE common face, list faces clockwise from the common face in both views — corresponding positions are opposite faces; the missing number is opposite the common face!',
      statutory: rMeta('Non-Verbal & Spatial Reasoning', 'Images, Dice, Folding, Rotation & Counting'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Dice'
    },
    {
      id: 'reas-e-quant',
      title: 'E. Mathematical & Numerical Ability (Formulas, Shortcuts & Error Traps)',
      level: 'chapter',
      shortExplanation:
        'BODMAS · HCF×LCM = a×b · Ratio & Percentage (Successive a+b+ab/100) · Average · Profit/Loss · SI (PRT/100) & CI · Time & Work (LCM Efficiency Method) · Speed (km/h × 5/18 = m/s) · Trains & Boats · Mixtures/Alligation · Mensuration.',
      detailedExplanation:
        'Use LCM Unit Method for Time & Work / Pipes to eliminate fraction errors. Remember Average Speed for equal distances = 2xy/(x+y), NEVER (x+y)/2!',
      statutory: rMeta('Quantitative Aptitude', 'Core Arithmetic, Algebra & Mensuration Formulas'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Percentage'
    },
    {
      id: 'reas-f-di',
      title: 'F. Data Interpretation (Tables, Bar/Line Graphs, Pie Charts & Caselets)',
      level: 'chapter',
      shortExplanation:
        'Pie Chart Conversion (100% = 360° → 1% = 3.6°; 25% = 90°) · Percentage Change [(New−Old)/Old × 100] · Ratio & Trend Analysis · Approximation Technique for Timed Tests.',
      detailedExplanation:
        'Read chart titles, units (lakhs vs thousands!), and legends FIRST before calculating; check option spread to decide whether exact calculation or 5% approximation is safe.',
      statutory: rMeta('Data Interpretation', 'Tables, Graphs, Pie Charts & Caselets'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Data'
    },
    {
      id: 'reas-g-decision',
      title: 'G. Mental Ability & Practical Decision Making (Neutral Constraints)',
      level: 'chapter',
      shortExplanation:
        'Situational Judgement · Constraint-Based Eligibility Decisions · Logical Prioritisation · Filtering Relevant vs Irrelevant Facts · Sequential Reasoning.',
      detailedExplanation:
        'Keep general mental-ability decision making strictly fact-and-rule bound (evaluate candidate/case strictly against the stated eligibility rules, NOT external legal presumptions).',
      statutory: rMeta('Mental Ability & Decision Making', 'Situational Judgement & Constraint Evaluation'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Decision'
    }
  ]
};

export const REASONING_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'reas-topic-formulas',
    title: 'Topic Map 1: Complete Quantitative Formula & Shortcut Sheet (With Traps)',
    level: 'chapter',
    shortExplanation: 'High-speed arithmetic formulas + explicit shortcut limits to prevent -0.25 errors.',
    detailedExplanation: 'All high-frequency TNPSC quantitative formulas grouped by topic with exact boundary conditions.',
    statutory: rMeta('Quantitative Formula Sheet', 'Arithmetic, Speed, Interest & Mensuration'),
    examImportance: 'Critical',
    difficulty: 'Easy',
    children: [
      {
        id: 'reas-fm-pct',
        title: '1. Percentage, Profit-Loss & Interest Formulas',
        level: 'concept',
        shortExplanation: 'Successive % = a + b + (ab/100) · Profit% = (P/CP)×100 · Discount% = (D/MP)×100 · SI = PRT/100 · CI = P[(1+R/100)^n − 1] · 2-Yr CI−SI = P(R/100)².',
        detailedExplanation: 'TRAP: Profit/Loss is ALWAYS on Cost Price (CP) unless explicitly stated on SP; Discount is ALWAYS on Marked Price (MP)!',
        statutory: rMeta('Percentage, Profit-Loss & Interest', 'Core Formula Pack'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'reas-fm-speed',
        title: '2. Time-Work, Speed-Distance, Trains & Boats',
        level: 'concept',
        shortExplanation: 'km/h × (5/18) = m/s · m/s × (18/5) = km/h · Equal-Distance Avg Speed = 2xy/(x+y) · Relative Speed: Opposite = u+v, Same = |u−v| · Downstream = b+s, Upstream = b−s.',
        detailedExplanation: 'LIMITATION: 2xy/(x+y) applies ONLY when BOTH legs cover EQUAL distance — if times are equal, use (x+y)/2!',
        statutory: rMeta('Speed, Work, Trains & Boats', 'Motion & Efficiency Pack'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      }
    ]
  },
  {
    id: 'reas-topic-puzzles',
    title: 'Topic Map 2: Analytical Puzzle Rules (Clocks, Calendars, Dice & Ranking)',
    level: 'chapter',
    shortExplanation: 'Exact deterministic rules for Clocks, Calendars, Cubes/Dice & Seating Arrangements.',
    detailedExplanation: 'Replaces guesswork with deterministic formulas that solve analytical questions in under 30 seconds.',
    statutory: rMeta('Analytical Puzzle Playbook', 'Clocks · Calendars · Dice · Ranking'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      {
        id: 'reas-pz-clock',
        title: '1. Clocks & Calendars Exact Rules',
        level: 'concept',
        shortExplanation: 'Clock Angle θ = |30H − 5.5M| (reflex = 360−θ) · Hands coincide 11 times in 12h (22 in 24h); Right angle 22 times in 12h (44 in 24h) · Century Leap Year MUST be divisible by 400 (1900 NOT leap; 2000 IS leap!) · Odd Days: 100y=5, 200y=3, 300y=1, 400y=0.',
        detailedExplanation: 'TRAP: 1900 and 2100 are NOT leap years because century years require divisibility by 400!',
        statutory: rMeta('Clocks & Calendars', 'Exact Angle & Odd-Days Formula'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'reas-pz-dice',
        title: '2. Dice, Ranking & Blood Relation Symbols',
        level: 'concept',
        shortExplanation: 'Standard Dice opposite sum = 7 · 1 Common Face → rotate clockwise to pair opposites · 2 Common Faces → remaining two faces are opposite · Ranking Total = (Left + Right − 1) · Blood Tree: (+) Male, (−) Female, (=) Married, (—) Siblings, (↓) Generation.',
        detailedExplanation: 'Never assume a dice is Standard unless opposite-face sum = 7 is verified (adjacent faces must NOT sum to 7).',
        statutory: rMeta('Dice, Ranking & Blood Relations', 'Deterministic Rules'),
        examImportance: 'High',
        difficulty: 'Easy'
      }
    ]
  }
];

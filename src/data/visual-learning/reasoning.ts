import type { VisualSubjectPackage } from '../../types/visualLearning';
import { REASONING_OVERVIEW_MAP, REASONING_TOPIC_MAPS } from './reasoningMindMaps';
import {
  REASONING_COMPARISONS,
  REASONING_DOCTRINES,
  REASONING_WORKED_EXAMPLES
} from './reasoningFormulasAndExamples';
import {
  REASONING_FLOWCHARTS,
  REASONING_DECISION_TREES,
  REASONING_CONNECTIVITY_EDGES
} from './reasoningFlowchartsAndTrees';

export const REASONING_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'reasoning',
  name: 'Reasoning & Mental Ability (Logical, Analytical, Quant & DI)',
  shortName: 'Reasoning',
  tnCjSubjectId: 'tn-cj-reasoning',
  phase: 5,
  status: 'complete',
  priority: 'Medium',
  overviewSummary:
    'Complete TN Civil Judge Reasoning & Mental Ability learning system: 7-Branch Overview (Logical, Analytical, Verbal, Non-Verbal, Quant, DI & Decision Making), Formula Sheet & Puzzle Playbook, 10 Rule Comparisons, 5 Solving Flowcharts, 3 Drills, 10 Verified Worked Examples & 100 Balanced (30/45/25) Live MCQs.',
  overviewMindMap: REASONING_OVERVIEW_MAP,
  topicMindMaps: REASONING_TOPIC_MAPS,
  flowcharts: REASONING_FLOWCHARTS,
  decisionTrees: REASONING_DECISION_TREES,
  doctrines: REASONING_DOCTRINES,
  landmarkCases: REASONING_WORKED_EXAMPLES,
  actComparisons: REASONING_COMPARISONS,
  quickRevisionPoints: [
    'Syllogism & Logic: Ignore real-world knowledge; definite conclusion must hold in ALL Venn diagrams; Either-Or needs 2 false conclusions + same subject/predicate + (Some+No) or (Some+Some Not) — NEVER (All+No)!',
    'Clocks, Calendars & Dice: Angle θ = |30H − 5.5M| · Century leap year divisible by 400 (1900 NOT leap; 2000 IS leap) · 100/200/300/400 yrs = 5/3/1/0 odd days · 1-common-face dice → clockwise pairing!',
    'Quant Speed Formulas: Equal-distance Avg Speed = 2xy/(x+y) (NOT (x+y)/2!) · km/h × 5/18 = m/s · Successive % = a+b+ab/100 · 2-Yr CI−SI = P(R/100)² · Time & Work = LCM Efficiency Method.',
    'Coding, Ranking & DI: EJOTY (5-10-15-20-25), Opposite letters sum = 27 · Ranking Total = L+R−1 · Pie Chart 1% = 3.6° (90° = 25%) · Mirror flips L↔R; Water flips Top↔Bottom.'
  ]
};

export { REASONING_CONNECTIVITY_EDGES };

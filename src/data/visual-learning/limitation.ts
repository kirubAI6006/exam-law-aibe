import type { VisualSubjectPackage } from '../../types/visualLearning';
import { LIMITATION_OVERVIEW_MAP, LIMITATION_TOPIC_MAPS } from './limitationMindMaps';
import {
  LIMITATION_COMPARISONS,
  LIMITATION_DOCTRINES,
  LIMITATION_LANDMARK_CASES
} from './limitationCasesAndComparisons';
import {
  LIMITATION_FLOWCHARTS,
  LIMITATION_DECISION_TREES,
  LIMITATION_CONNECTIVITY_EDGES
} from './limitationFlowchartsAndTrees';

export const LIMITATION_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'limitation',
  name: 'Limitation Act, 1963',
  shortName: 'Limitation Act',
  tnCjSubjectId: 'tn-cj-limitation',
  phase: 3,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete Limitation Act computation & visual system: 6-Branch Overview (A–F), Schedule Articles Map, Interactive Leap-Year Date Calculator, 10 Comparison Pairs, 8 Judicial Flowcharts, 5 Judge Decision Trees & 14 Deduplicated SC Cases.',
  overviewMindMap: LIMITATION_OVERVIEW_MAP,
  topicMindMaps: LIMITATION_TOPIC_MAPS,
  flowcharts: LIMITATION_FLOWCHARTS,
  decisionTrees: LIMITATION_DECISION_TREES,
  doctrines: LIMITATION_DOCTRINES,
  landmarkCases: LIMITATION_LANDMARK_CASES,
  actComparisons: LIMITATION_COMPARISONS,
  quickRevisionPoints: [
    'Sec. 3 is MANDATORY (court must dismiss time-barred suit even if unpleaded); Sec. 5 Condonation NEVER applies to original suits or O.21 execution!',
    'Sec. 18 Acknowledgment MUST be written, signed & BEFORE expiry (Sampuran Singh); post-expiry needs fresh express promise u/s 25(3) Contract Act.',
    'Sec. 27 is the ONLY section that extinguishes substantive TITLE (12 yrs adverse possession u/Art. 65); otherwise limitation bars remedy only.',
    'Sec. 8 caps post-minority extension at 3 years; Sec. 9 bars pausing clock once started; Art. 112 (30 yrs) applies ONLY to Central/State Govt., NOT municipalities!'
  ]
};

export { LIMITATION_CONNECTIVITY_EDGES };

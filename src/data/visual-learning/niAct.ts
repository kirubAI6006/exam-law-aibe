import type { VisualSubjectPackage } from '../../types/visualLearning';
import { NI_OVERVIEW_MAP, NI_TOPIC_MAPS } from './niActMindMaps';
import {
  NI_QUICK_REF_TABLE,
  NI_DOCTRINES,
  NI_LANDMARK_CASES
} from './niActCasesAndComparisons';
import {
  NI_FLOWCHARTS,
  NI_DECISION_TREES,
  NI_CONNECTIVITY_EDGES
} from './niActFlowchartsAndTrees';

export const NI_ACT_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'ni-act',
  name: 'Negotiable Instruments Act, 1881',
  shortName: 'NI Act',
  tnCjSubjectId: 'tn-cj-ni-act',
  aibeSubjectId: 'contract-property-ni',
  phase: 3,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete NI Act visual system: 7-Branch Overview (A–G), Chapter XVII (Secs. 138–148) & Crossing/Endorsement Maps, Interactive Sec. 138 Statutory Timeline, 4 Flowcharts (138, 139, 141, Presentment), 4 Judge Scenarios & 18 Verified SC Cases.',
  overviewMindMap: NI_OVERVIEW_MAP,
  topicMindMaps: NI_TOPIC_MAPS,
  flowcharts: NI_FLOWCHARTS,
  decisionTrees: NI_DECISION_TREES,
  doctrines: NI_DOCTRINES,
  landmarkCases: NI_LANDMARK_CASES,
  actComparisons: NI_QUICK_REF_TABLE,
  quickRevisionPoints: [
    'Sec. 138 Clock: 3 Months (RBI validity) → 30 Days written demand notice (non-condonable!) → 15 Clear Days grace (premature complaint barred!) → 1 Month complaint (+ Sec. 142 condonation).',
    'Sec. 139 Presumption covers legally enforceable debt (Rangappa 2010), rebuttable on preponderance of probabilities even via cross-examination alone (Basalingappa 2019).',
    'Sec. 141 Company Liability: Company MUST be arrayed as accused (Aneeta Hada 2012); IBC Sec. 14 moratorium stays company ONLY, NOT natural-person directors (P. Mohanraj 2021).',
    'Sec. 143A (Trial, MAX 20%, DISCRETIONARY — Rakesh Ranjan 2024) vs Sec. 148 (Appeal, MIN 20%, ordinarily mandatory — Jamboo Bhandari 2023).'
  ]
};

export { NI_CONNECTIVITY_EDGES };

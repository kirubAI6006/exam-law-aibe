import type { VisualSubjectPackage } from '../../types/visualLearning';
import { SRA_OVERVIEW_MAP, SRA_TOPIC_MAPS } from './sraMindMaps';
import {
  SRA_2018_COMPARISONS,
  SRA_DOCTRINES,
  SRA_LANDMARK_CASES
} from './sraAmendmentAndCases';
import {
  SRA_FLOWCHARTS,
  SRA_DECISION_TREES,
  SRA_CONNECTIVITY_EDGES
} from './sraFlowchartsAndTrees';

export const SRA_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'sra',
  name: 'Specific Relief Act, 1963',
  shortName: 'Specific Relief',
  tnCjSubjectId: 'tn-cj-sra',
  aibeSubjectId: 'contract-property-ni',
  phase: 3,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete post-2018 Specific Relief Act visual system: 8-Branch Overview (A–H), 2 Deep Topic Maps, 10-Section Pre/Post-2018 Amendment Matrix, 4 Comparison Doctrines, 5 Critical Flowcharts, 10 Judge Problem-Solving Scenarios & 17 Landmark SC Cases.',
  overviewMindMap: SRA_OVERVIEW_MAP,
  topicMindMaps: SRA_TOPIC_MAPS,
  flowcharts: SRA_FLOWCHARTS,
  decisionTrees: SRA_DECISION_TREES,
  doctrines: SRA_DOCTRINES,
  landmarkCases: SRA_LANDMARK_CASES,
  actComparisons: SRA_2018_COMPARISONS,
  quickRevisionPoints: [
    '2018 Amendment: Sec. 10 makes Specific Performance the RULE ("shall"), NOT unconditional — Sec. 11(2), 14 & 16(c) Readiness & Willingness STILL apply (B. Santoshamma 2020).',
    'Sec. 6 Dispossession: Strictly 6 months, NO title inquiry, NO suit vs Govt., NO appeal & NO review (only HC Revision u/s 115 CPC).',
    'Sec. 34 Proviso: Bare Declaration suit fails if plaintiff omits available consequential relief (Venkataraja; Anathula Sudhakar).',
    'Sec. 20 Substituted Performance (30-day notice) BARS Specific Performance; Sec. 20A & 41(ha) bar injunctions delaying infrastructure projects.'
  ]
};

export { SRA_CONNECTIVITY_EDGES };

import type { VisualSubjectPackage } from '../../types/visualLearning';
import { TPA_OVERVIEW_MAP, TPA_TOPIC_MAPS } from './tpaMindMaps';
import {
  TPA_DOCTRINES,
  TPA_MORTGAGE_COMPARISONS,
  TPA_LANDMARK_CASES
} from './tpaDoctrinesAndCases';
import {
  TPA_FLOWCHARTS,
  TPA_DECISION_TREES,
  TPA_CONNECTIVITY_EDGES
} from './tpaFlowchartsAndTrees';

export const TPA_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'tpa',
  name: 'Transfer of Property Act, 1882',
  shortName: 'TPA',
  tnCjSubjectId: 'tn-cj-tpa',
  aibeSubjectId: 'contract-property-ni',
  phase: 3,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete 9-part Transfer of Property Act visual system: Overview Map (A–I), 3 Deep Topic Maps (General Principles 5–37, Mortgages 58–104, Lease/Gift/Actionable Claims), 8 Doctrines, 6-Type Mortgage Matrix, 6 Flowcharts, 5 Judge Decision Trees & 13 Landmark Cases.',
  overviewMindMap: TPA_OVERVIEW_MAP,
  topicMindMaps: TPA_TOPIC_MAPS,
  flowcharts: TPA_FLOWCHARTS,
  decisionTrees: TPA_DECISION_TREES,
  doctrines: TPA_DOCTRINES,
  landmarkCases: TPA_LANDMARK_CASES,
  actComparisons: TPA_MORTGAGE_COMPARISONS,
  quickRevisionPoints: [
    'Sec. 54 Contract for Sale creates NO title/charge (Suraj Lamp 2011); Sec. 53A Part Performance is a SHIELD only (needs registered deed post-2001).',
    '6 Mortgages (S-C-U-E-T-A): Conditional Sale = Foreclosure ONLY (same deed!); Simple/Title Deeds = Sale ONLY; Usufructuary = Possession ONLY.',
    'Sec. 52 Lis Pendens: Transfer during suit is NOT void — merely subservient to decree (Jayaram Mudaliar).',
    'Sec. 123 Immovable Gift of ANY value needs Registration + 2 Witnesses (possession not needed — Renikuntla Rajamma); Sec. 129 exempts Muslim Hiba.'
  ]
};

export { TPA_CONNECTIVITY_EDGES };

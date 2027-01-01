import type { VisualSubjectPackage } from '../../types/visualLearning';
import { CONSTITUTION_OVERVIEW_MAP, CONSTITUTION_TOPIC_MAPS } from './constitutionMindMaps';
import { CONSTITUTION_DOCTRINES, CONSTITUTION_LANDMARK_CASES } from './constitutionDoctrinesAndCases';
import {
  CONSTITUTION_FLOWCHARTS,
  CONSTITUTION_DECISION_TREES,
  CONSTITUTION_CONNECTIVITY_EDGES
} from './constitutionFlowchartsAndTrees';

export const CONSTITUTION_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'constitution',
  name: 'Constitution of India',
  shortName: 'Constitution',
  tnCjSubjectId: 'tn-cj-constitution',
  aibeSubjectId: 'constitutional-law',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete 19-part Constitution visual system: Overview Map (A–S), Detailed Fundamental Rights (Arts. 12–35) & Authorities Maps, 16 Doctrines, 8 Procedural Flowcharts, 14 Landmark SC Cases, and 4 Judge-Oriented Decision Trees.',
  overviewMindMap: CONSTITUTION_OVERVIEW_MAP,
  topicMindMaps: CONSTITUTION_TOPIC_MAPS,
  flowcharts: CONSTITUTION_FLOWCHARTS,
  decisionTrees: CONSTITUTION_DECISION_TREES,
  doctrines: CONSTITUTION_DOCTRINES,
  landmarkCases: CONSTITUTION_LANDMARK_CASES,
  quickRevisionPoints: [
    'Golden Triangle = Art. 14 + 19 + 21 (Maneka Gandhi 1978); Privacy = Art. 21 (Puttaswamy 2017).',
    'Art. 226 (HC) is WIDER than Art. 32 (SC) — covers FRs + Legal Rights; Judicial Review is Basic Structure (L. Chandra Kumar).',
    'Art. 20 & 21 can NEVER be suspended even during National Emergency (44th Amend., Art. 359).',
    'Art. 368: NO Joint Sitting, Mandatory Presidential Assent (24th Amend.), Basic Structure Cap (Kesavananda 1973; I.R. Coelho 2007).'
  ]
};

export { CONSTITUTION_CONNECTIVITY_EDGES };

import type { VisualSubjectPackage } from '../../types/visualLearning';
import { EVIDENCE_OVERVIEW_MAP, EVIDENCE_TOPIC_MAPS } from './evidenceMindMaps';
import {
  EVIDENCE_ACT_COMPARISONS,
  EVIDENCE_DOCTRINES,
  EVIDENCE_LANDMARK_CASES
} from './evidenceComparisonsAndCases';
import {
  EVIDENCE_FLOWCHARTS,
  EVIDENCE_DECISION_TREES,
  EVIDENCE_CONNECTIVITY_EDGES
} from './evidenceFlowchartsAndTrees';

export const EVIDENCE_BSA_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'evidence-bsa',
  name: 'Evidence Law (IEA 1872 & BSA 2023)',
  shortName: 'Evidence / BSA',
  tnCjSubjectId: 'tn-cj-evidence',
  aibeSubjectId: 'evidence-act',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete dual-version Evidence system keeping IEA 1872 & BSA 2023 distinct: 14-Part Overview (A–N), 4 Deep Topic Maps, 4 Procedural Flowcharts, 6 Judge Decision Trees, 15 IEA↔BSA Comparisons, 4 Core Doctrines, and 11 Landmark SC Cases.',
  overviewMindMap: EVIDENCE_OVERVIEW_MAP,
  topicMindMaps: EVIDENCE_TOPIC_MAPS,
  flowcharts: EVIDENCE_FLOWCHARTS,
  decisionTrees: EVIDENCE_DECISION_TREES,
  doctrines: EVIDENCE_DOCTRINES,
  landmarkCases: EVIDENCE_LANDMARK_CASES,
  actComparisons: EVIDENCE_ACT_COMPARISONS,
  quickRevisionPoints: [
    'Transition Rule (Sec. 170(2) BSA): Pending trials/inquiries before 1 July 2024 stay on IEA 1872; fresh proceedings on/after 1 July 2024 apply BSA 2023.',
    'Every confession is an admission, not vice versa (Pakala Narayana Swami); Police discovery u/s 23 Proviso BSA (27 IEA) admits ONLY discovered-fact portion (Pulukuri Kottaya).',
    'Electronic Evidence: Hash proves integrity, NOT automatic admissibility! Secondary copies strictly need Sec. 63(4) BSA Schedule certificate (Arjun Panditrao Khotkar 2020).',
    'Dying Declaration (Sec. 26(a) BSA / 32(1) IEA): Doctor’s fitness certificate is caution, NOT mandatory (Laxman 2002); truthful DD can be sole basis of conviction (Khushal Rao 1958).'
  ]
};

export { EVIDENCE_CONNECTIVITY_EDGES };

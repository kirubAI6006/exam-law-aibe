import type { VisualSubjectPackage } from '../../types/visualLearning';
import { CONTRACT_OVERVIEW_MAP, CONTRACT_TOPIC_MAPS } from './contractMindMaps';
import {
  CONTRACT_COMPARISONS,
  CONTRACT_DOCTRINES,
  CONTRACT_LANDMARK_CASES
} from './contractCasesAndComparisons';
import {
  CONTRACT_FLOWCHARTS,
  CONTRACT_DECISION_TREES,
  CONTRACT_CONNECTIVITY_EDGES
} from './contractFlowchartsAndTrees';

export const CONTRACT_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'contract',
  name: 'Indian Contract Act, 1872',
  shortName: 'Contract Act',
  tnCjSubjectId: 'tn-cj-contract',
  aibeSubjectId: 'contract-property-ni',
  phase: 3,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete Indian Contract Act visual system: 10-Branch Overview (Formation, Consideration, Capacity, Free Consent, Void Agreements, Contingent/Quasi, Performance/Frustration, Damages 73–75, Indemnity/Guarantee & Bailment/Pledge/Agency), Damages & Special Contracts Maps, 10 Comparisons, 6 Flowcharts, 5 Judge Scenarios & 16 Verified Cases.',
  overviewMindMap: CONTRACT_OVERVIEW_MAP,
  topicMindMaps: CONTRACT_TOPIC_MAPS,
  flowcharts: CONTRACT_FLOWCHARTS,
  decisionTrees: CONTRACT_DECISION_TREES,
  doctrines: CONTRACT_DOCTRINES,
  landmarkCases: CONTRACT_LANDMARK_CASES,
  actComparisons: CONTRACT_COMPARISONS,
  quickRevisionPoints: [
    'Minor\'s Agreement (Sec. 11 — Mohori Bibee): VOID AB INITIO (not voidable!), no ratification on majority, no estoppel; Sec. 68 necessaries paid ONLY out of minor\'s estate.',
    'Indian vs English Traps: Past consideration & stranger to consideration VALID (Sec. 2(d) — Chinnaya v. Ramayya Mad HC); Post-employment non-compete VOID u/s 27 (Golikari); Wagering is VOID u/s 30, NOT illegal (Gherulal Parakh).',
    'Frustration & Damages: Commercial price rise ≠ Frustration u/s 56 (Energy Watchdog); Sec. 74 abolishes penalty distinction — court awards reasonable compensation ≤ named sum (Fateh Chand; Kailash Nath).',
    'Special Contracts & Limitation: Sec. 25(3) revives debt AFTER expiry vs Sec. 18 Limitation BEFORE expiry; Surety liability co-extensive (128 — Bank of Bihar); General Lien u/s 171 ONLY for 5 classes!'
  ]
};

export { CONTRACT_CONNECTIVITY_EDGES };

import type { VisualSubjectPackage } from '../../types/visualLearning';
import { CRPC_BNSS_OVERVIEW_MAP, CRPC_BNSS_TOPIC_MAPS } from './crpcBnssMindMaps';
import {
  CRPC_BNSS_COMPARISONS,
  CRPC_BNSS_DOCTRINES,
  CRPC_BNSS_LANDMARK_CASES
} from './crpcBnssCasesAndComparisons';
import {
  CRPC_BNSS_FLOWCHARTS,
  CRPC_BNSS_DECISION_TREES,
  CRPC_BNSS_CONNECTIVITY_EDGES
} from './crpcBnssFlowchartsAndTrees';

export const CRPC_BNSS_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'crpc-bnss',
  name: 'CrPC 1973 & Bharatiya Nagarik Suraksha Sanhita, 2023',
  shortName: 'CrPC / BNSS',
  tnCjSubjectId: 'tn-cj-crpc-bnss',
  aibeSubjectId: 'crpc',
  phase: 4,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete Criminal Procedure visual system (CrPC 1973 & BNSS 2023): 14-Branch Overview (A–N), Sec. 531 Temporal Transition & Trial Matrix Maps, 16 CrPC↔BNSS Comparisons, 8 Procedural Flowcharts, 5 Judge Scenarios & 20 Verified SC Cases.',
  overviewMindMap: CRPC_BNSS_OVERVIEW_MAP,
  topicMindMaps: CRPC_BNSS_TOPIC_MAPS,
  flowcharts: CRPC_BNSS_FLOWCHARTS,
  decisionTrees: CRPC_BNSS_DECISION_TREES,
  doctrines: CRPC_BNSS_DOCTRINES,
  landmarkCases: CRPC_BNSS_LANDMARK_CASES,
  actComparisons: CRPC_BNSS_COMPARISONS,
  quickRevisionPoints: [
    'Sec. 531 BNSS Temporal Rule: Pending investigation/inquiry/trial/appeal before 1 July 2024 → CrPC 1973; fresh FIR/complaint ON/AFTER 1 July 2024 → BNSS 2023 (even if offence pre-July 2024, where IPC stays substantive!).',
    'Major BNSS Structural Shifts: Metropolitan Magistrates & Asst. Sessions Judges ABOLISHED; JMFC fine raised ₹10k→₹50k + Community Service; Mandatory Forensics ≥7 yrs (176(3)); Audio-Video Search/Seizure (105).',
    'Top BNSS Exam Traps: Private Complaint Accused Hearing BEFORE cognizance (223(1) Proviso); 15d Police Custody in parts within 40d/60d (187(2)); First-time Undertrial Bail at 1/3rd term (479); Trial in Absentia (356); Judgment within 45d (392).',
    'Core Renumbering: FIR 154→173; Arrest/Notice 41/41A→35; 161/164→180/183; Remand/Default Bail 167→187; Maintenance 125→144; Cognizance 190→210; Sec. 313→351; Sec. 319→358; Anticipatory Bail 438→482; Inherent Power 482→528.'
  ]
};

export { CRPC_BNSS_CONNECTIVITY_EDGES };

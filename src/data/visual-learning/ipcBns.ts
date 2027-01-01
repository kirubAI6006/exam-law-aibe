import type { VisualSubjectPackage } from '../../types/visualLearning';
import { IPC_BNS_OVERVIEW_MAP, IPC_BNS_TOPIC_MAPS } from './ipcBnsMindMaps';
import {
  IPC_BNS_COMPARISONS,
  IPC_BNS_DOCTRINES,
  IPC_BNS_LANDMARK_CASES
} from './ipcBnsCasesAndComparisons';
import {
  IPC_BNS_FLOWCHARTS,
  IPC_BNS_DECISION_TREES,
  IPC_BNS_CONNECTIVITY_EDGES
} from './ipcBnsFlowchartsAndTrees';

export const IPC_BNS_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'ipc-bns',
  name: 'IPC 1860 & Bharatiya Nyaya Sanhita, 2023',
  shortName: 'IPC / BNS',
  aibeSubjectId: 'ipc',
  phase: 4,
  status: 'complete',
  priority: 'Critical',
  interactiveMapPath: 'maps/bns-2023-mindmap.html',
  overviewSummary:
    'Complete dual-version Penal Law visual system (IPC 1860 & BNS 2023): 10-Branch Overview (A–J), General Exceptions & Temporal Transition Maps, 16 IPC↔BNS Comparisons, 7 Judicial Flowcharts, 4 Judge Scenarios, 24 Verified Cases & Interactive Radial SVG Map.',
  overviewMindMap: IPC_BNS_OVERVIEW_MAP,
  topicMindMaps: IPC_BNS_TOPIC_MAPS,
  flowcharts: IPC_BNS_FLOWCHARTS,
  decisionTrees: IPC_BNS_DECISION_TREES,
  doctrines: IPC_BNS_DOCTRINES,
  landmarkCases: IPC_BNS_LANDMARK_CASES,
  actComparisons: IPC_BNS_COMPARISONS,
  quickRevisionPoints: [
    'Temporal Rule (Sec. 358 BNS + Art. 20(1)): Offences BEFORE 1 July 2024 → IPC 1860 substantive charges; ON/AFTER 1 July 2024 → BNS 2023.',
    'Genuinely NEW BNS: Community Service (4(f)), Deceitful Sex (69), Mob Lynching (103(2)), Organised Crime (111–112), Terrorist Act (113), Snatching (304).',
    'Major Renumbering Traps: Murder 302→103; Cheating 420→318; Rape 376→64; Cruelty 498A→85; Grievous Hurt 20d→15d (116(h)); Kidnapping 16M/18F→<18 ALL (137).',
    'Omitted IPC: Adultery (497 — Joseph Shine), Unnatural Offences (377 — Navtej), General Suicide Attempt (309, only Sec. 226 retained).'
  ]
};

export { IPC_BNS_CONNECTIVITY_EDGES };

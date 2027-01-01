import type { VisualSubjectPackage } from '../../types/visualLearning';
import { FAMILY_LAW_OVERVIEW_MAP, FAMILY_LAW_TOPIC_MAPS } from './familyLawMindMaps';
import {
  FAMILY_LAW_COMPARISONS,
  FAMILY_LAW_DOCTRINES,
  FAMILY_LAW_LANDMARK_CASES
} from './familyLawCasesAndComparisons';
import {
  FAMILY_LAW_FLOWCHARTS,
  FAMILY_LAW_DECISION_TREES,
  FAMILY_LAW_CONNECTIVITY_EDGES
} from './familyLawFlowchartsAndTrees';

export const FAMILY_LAW_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'family-law',
  name: 'Family Laws (Hindu, Muslim, Christian, SMA, Custody & Succession)',
  shortName: 'Family Laws',
  aibeSubjectId: 'family-law',
  phase: 5,
  status: 'complete',
  priority: 'High',
  interactiveMapPath: 'maps/family-law-mindmap.html',
  overviewSummary:
    'Complete Personal & Family Law visual system: 10-Branch Overview (HMA, HSA, HAMA, HMGA, Muslim Law, SMA, Christian IDA, GWA, Family Courts & Maintenance), Hindu/Muslim Succession Maps, 10 Comparisons, 7 Flowcharts, 5 Judge Scenarios, 28 Verified SC Cases & Interactive Radial SVG Map.',
  overviewMindMap: FAMILY_LAW_OVERVIEW_MAP,
  topicMindMaps: FAMILY_LAW_TOPIC_MAPS,
  flowcharts: FAMILY_LAW_FLOWCHARTS,
  decisionTrees: FAMILY_LAW_DECISION_TREES,
  doctrines: FAMILY_LAW_DOCTRINES,
  landmarkCases: FAMILY_LAW_LANDMARK_CASES,
  actComparisons: FAMILY_LAW_COMPARISONS,
  quickRevisionPoints: [
    'Hindu Succession Trap (Vineeta Sharma 2020 CB): Daughter is coparcener BY BIRTH u/s 6 even if father died pre-2005 (Prakash v. Phulavati OVERRULED!); Childless female intestate u/s 15(2) follows source-reversion rule!',
    'Mutual Consent & Breakdown: Sec. 13B(2) 6-month waiver is directory, NOT automatic (Amardeep Singh); consent must continue till 2nd Motion (Sureshta Devi); ONLY Supreme Court u/Art. 142 can grant irretrievable-breakdown divorce (Shilpa Sailesh 2023 CB)!',
    'Muslim Law & Maintenance: Talaq-e-Biddat VOID & offence (Shayara Bano + 2019 Act); Divorced Muslim woman can claim maintenance beyond iddat u/s 144 BNSS / MWA 1986 (Shah Bano; Danial Latifi; Shabana Bano); Rajnesh v. Neha mandates Disclosure Affidavit + Set-Off + From Date of Application.',
    'Guardianship, Conversion & Family Courts: Mother natural guardian "in absence of" father (Githa Hariharan); Child <5 yrs ordinarily with mother (Roxann Sharma); Conversion never dissolves Hindu marriage (Sarla Mudgal / Lily Thomas); FCA Sec. 19 appeal to HC DB in 30 days.'
  ]
};

export { FAMILY_LAW_CONNECTIVITY_EDGES };

import type { VisualSubjectPackage } from '../../types/visualLearning';
import { GK_OVERVIEW_MAP, GK_TOPIC_MAPS } from './gkMindMaps';
import {
  GK_COMPARISONS,
  GK_DOCTRINES,
  GK_JUDICIAL_CURRENT_AFFAIRS
} from './gkCasesAndComparisons';
import {
  GK_FLOWCHARTS,
  GK_DECISION_TREES,
  GK_CONNECTIVITY_EDGES
} from './gkFlowchartsAndTrees';

export const GK_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'gk',
  name: 'General Knowledge & Current Affairs (India + Tamil Nadu)',
  shortName: 'General Knowledge',
  tnCjSubjectId: 'tn-cj-gk',
  phase: 5,
  status: 'complete',
  priority: 'Medium',
  overviewSummary:
    'Complete TN Civil Judge GK & Current Affairs visual system: 10-Branch Overview (Indian & TN History/Culture, Polity, Indian & TN Geography, Economy, Science/ISRO, Environment, International Orgs & Judicial Current Affairs), TN Special & Chronology Maps, 10 Comparisons, 4 Flowcharts, 3 Analytical Drills & 12 Verified Judicial/Legal Milestones.',
  overviewMindMap: GK_OVERVIEW_MAP,
  topicMindMaps: GK_TOPIC_MAPS,
  flowcharts: GK_FLOWCHARTS,
  decisionTrees: GK_DECISION_TREES,
  doctrines: GK_DOCTRINES,
  landmarkCases: GK_JUDICIAL_CURRENT_AFFAIRS,
  actComparisons: GK_COMPARISONS,
  quickRevisionPoints: [
    'Tamil Nadu High-Yield GK: 38 Districts · Unicameral Assembly (234) · Renamed Tamil Nadu on 14 Jan 1969 · Only Perennial River = Thamirabarani · Dominant Rain = NE Monsoon (Oct–Dec) · Keezhadi (Vaigai basin, Sivaganga) · 3 Biosphere Reserves (Nilgiri, Gulf of Mannar, Agasthyamalai).',
    'Polity & Economy Traps: NITI Aayog = Executive (NOT constitutional/statutory!); GST Council = Constitutional (Art. 279A); RBI hikes Repo/CRR to cool inflation; India is member of ICJ (UN), NOT party to ICC Rome Statute.',
    'Science & Environment Milestones: National Space Day = 23 August (Chandrayaan-3 Shiv Shakti Point); M.K. Ranjitsinh (2024 SC) recognised Art. 21 Right to be free from adverse climate change.',
    '2023–2024 Verified Legal Milestones: BNS/BNSS/BSA (1 July 2024), 106th Women\'s Reservation Amendment, e-Courts Phase III, Electoral Bonds (5-J), Davinder Singh SC Sub-Classification (7-J), Property Owners Assn Art. 39(b) (9-J), AMU Art. 30 (7-J). Check PIB/SCI/TN.gov for rolling 2025–2027 updates!'
  ]
};

export { GK_CONNECTIVITY_EDGES };

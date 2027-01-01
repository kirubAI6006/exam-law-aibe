import type { VisualSubjectPackage } from '../../types/visualLearning';
import { TN_TENANCY_OVERVIEW_MAP, TN_TENANCY_TOPIC_MAPS } from './tnTenancyMindMaps';
import {
  TN_TENANCY_COMPARISONS,
  TN_TENANCY_DOCTRINES,
  TN_TENANCY_LANDMARK_CASES
} from './tnTenancyCasesAndComparisons';
import {
  TN_TENANCY_FLOWCHARTS,
  TN_TENANCY_DECISION_TREES,
  TN_TENANCY_CONNECTIVITY_EDGES
} from './tnTenancyFlowchartsAndTrees';

export const TN_TENANCY_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'tn-tenancy',
  name: 'Tamil Nadu Tenancy Laws (TNRRRLT Act, 2017 & Rules, 2019)',
  shortName: 'TN Tenancy',
  tnCjSubjectId: 'tn-cj-rent-law',
  phase: 5,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete Tamil Nadu Tenancy visual system: 10-Branch Map (TNRRRLT Act 2017 & 2019 Rules + Separate Historical 1960 Act Branch), Forum Jurisdiction & Lifecycle Maps, 10 Historical↔Current Comparisons, 6 Flowcharts, 5 Judge Scenarios & 13 Verified SC/Madras HC Cases.',
  overviewMindMap: TN_TENANCY_OVERVIEW_MAP,
  topicMindMaps: TN_TENANCY_TOPIC_MAPS,
  flowcharts: TN_TENANCY_FLOWCHARTS,
  decisionTrees: TN_TENANCY_DECISION_TREES,
  doctrines: TN_TENANCY_DOCTRINES,
  landmarkCases: TN_TENANCY_LANDMARK_CASES,
  actComparisons: TN_TENANCY_COMPARISONS,
  quickRevisionPoints: [
    'Commencement & Repeal: TNRRRLT Act 2017 & Rules 2019 came into force on 22 February 2019; Sec. 47 repealed 1960 Rent Control Act (ONLY pre-22.02.2019 pending cases saved u/s 47(2)!).',
    'No "Fair Rent" & No "Wilful Default": Rent is strictly contract-agreed (Sec. 8); 2 consecutive months unpaid rent triggers eviction u/s 21(2)(b); Security deposit capped at max 3× monthly rent (Sec. 11).',
    'Top Madras HC Precedents: S. Muruganandam v. J. Joseph (2022) — Pre-2019 oral tenancy → Rent Court u/s 21(2)(a), Post-2019 oral tenancy → Civil Court under TPA (Sec. 4A bar); J. Thennarasu (2022) — cross-exam u/s 36 NOT automatic!',
    '3-Tier Hierarchy & Bar: Rent Authority (Registration, Rent Deposit 14, Essential Services 20) → Rent Court (Eviction 21, 2x/4x Compensation 23, Execution 39) → Rent Tribunal (Final 30d Appeal 38; only Art. 227 HC); Civil Court barred u/s 40.'
  ]
};

export { TN_TENANCY_CONNECTIVITY_EDGES };

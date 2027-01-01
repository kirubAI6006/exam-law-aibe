import type { VisualSubjectPackage } from '../../types/visualLearning';
import { CRIMINAL_MINOR_OVERVIEW_MAP, CRIMINAL_MINOR_TOPIC_MAPS } from './criminalMinorMindMaps';
import {
  CRIMINAL_MINOR_COMPARISONS,
  CRIMINAL_MINOR_DOCTRINES,
  CRIMINAL_MINOR_LANDMARK_CASES
} from './criminalMinorCasesAndComparisons';
import {
  CRIMINAL_MINOR_FLOWCHARTS,
  CRIMINAL_MINOR_DECISION_TREES,
  CRIMINAL_MINOR_CONNECTIVITY_EDGES
} from './criminalMinorFlowchartsAndTrees';

export const CRIMINAL_MINOR_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'criminal-minor',
  name: 'Criminal Minor Acts & Tamil Nadu Special Legislation',
  shortName: 'Minor Acts',
  tnCjSubjectId: 'tn-cj-criminal-minor',
  phase: 4,
  status: 'complete',
  priority: 'High',
  overviewSummary:
    'Complete Special Criminal Legislation visual system: 10-Branch Overview (POCSO, Dowry, PWDVA, SC/ST, PC Act 2018, IT Act, JJ Act, NDPS, UAPA & Tamil Nadu Special Acts), Bail/Presumption & TN Topic Maps, 12 Comparisons, 7 Flowcharts, 5 Judge Scenarios & 23 Verified SC Cases.',
  overviewMindMap: CRIMINAL_MINOR_OVERVIEW_MAP,
  topicMindMaps: CRIMINAL_MINOR_TOPIC_MAPS,
  flowcharts: CRIMINAL_MINOR_FLOWCHARTS,
  decisionTrees: CRIMINAL_MINOR_DECISION_TREES,
  doctrines: CRIMINAL_MINOR_DOCTRINES,
  landmarkCases: CRIMINAL_MINOR_LANDMARK_CASES,
  actComparisons: CRIMINAL_MINOR_COMPARISONS,
  quickRevisionPoints: [
    'POCSO 2012: Child <18 biological age (Eera); NO skin-to-skin rule (AG v. Satish); downloading/viewing CSAM punishable u/s 15 & IT 67B (Just Rights 2024); Reverse presumptions 29–30; Higher punishment u/s 42.',
    'PWDVA 2005 is CIVIL remedial (Secs. 12, 18–23) — criminal offence ONLY on breach of Protection Order (Sec. 31)! Female relatives can be respondents (Hiral P. Harsora); in-laws\' house = shared household (Satish Chander Ahuja).',
    'Bail Bars vs Rights: NDPS Sec. 37 twin bar (Commercial Qty) & Sec. 67 confession INADMISSIBLE (Tofan Singh); SC/ST Sec. 18/18A bars Anticipatory Bail except no prima facie case (Prathvi Raj Chauhan); UAPA 43D(5) vs Art. 21 (K.A. Najeeb); JJ Act Sec. 12 = Bail as of RIGHT.',
    'PC Act 2018 & IT Act: "Undue advantage", Sec. 17A pre-probe approval, Sec. 19 sanction covers RETIRED servants, circumstantial demand proof (Neeraj Dutta CB); IT Act Sec. 66A is VOID (Shreya Singhal); TN Acts: TNPHW 1998, TNPPDL 1992, POA 1958.'
  ]
};

export { CRIMINAL_MINOR_CONNECTIVITY_EDGES };

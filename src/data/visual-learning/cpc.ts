import type { VisualSubjectPackage } from '../../types/visualLearning';
import { CPC_OVERVIEW_MAP, CPC_TOPIC_MAPS } from './cpcMindMaps';
import {
  CPC_COMPARISONS,
  CPC_DOCTRINES,
  CPC_LANDMARK_CASES
} from './cpcCasesAndComparisons';
import {
  CPC_FLOWCHARTS,
  CPC_DECISION_TREES,
  CPC_CONNECTIVITY_EDGES
} from './cpcFlowchartsAndTrees';

export const CPC_VISUAL_PACKAGE: VisualSubjectPackage = {
  id: 'cpc',
  name: 'Code of Civil Procedure, 1908',
  shortName: 'CPC',
  tnCjSubjectId: 'tn-cj-cpc',
  aibeSubjectId: 'cpc',
  phase: 2,
  status: 'complete',
  priority: 'Critical',
  overviewSummary:
    'Complete CPC 1908 civil litigation visual system: 14-Branch Overview (A–N: Jurisdiction, Parties, Pleadings, O.IX Ex Parte, Discovery, Trial, Decree, O.37–40 Interim, Abatement/Compromise, Special Suits Sec. 80/88/89, Execution O.XXI, Appeals, Review/Revision, Caveat & Sec. 151), 2 Topic Maps, 10 Comparisons, 6 Flowcharts, 5 Judge Scenarios & 16 Verified SC Cases.',
  overviewMindMap: CPC_OVERVIEW_MAP,
  topicMindMaps: CPC_TOPIC_MAPS,
  flowcharts: CPC_FLOWCHARTS,
  decisionTrees: CPC_DECISION_TREES,
  doctrines: CPC_DOCTRINES,
  landmarkCases: CPC_LANDMARK_CASES,
  actComparisons: CPC_COMPARISONS,
  quickRevisionPoints: [
    'Jurisdiction & Bars: Sec. 9 plenary (Dhulabhai 7 tests); Sec. 10 stays TRIAL only; Sec. 11 Expl. IV Constructive Res Judicata; O.VII R.11 looks ONLY at plaint averments (Saleem Bhai) & is a deemed DECREE!',
    'Deadlines & Traps: Ordinary WS = 30/90d directory (Kailash v. Nanhku) vs Commercial WS = STRICT 120d mandatory (SCG Contracts 2019); Caveat Sec. 148A = 90 days; Ex parte R.13 = 30 days (Art. 123); Sec. 80 Govt Notice = 2 months.',
    'Execution & Compromise: Sec. 47 & O.XXI R.97–103 bar separate suits (6-month disposal target: Rahul S. Shah 2021); Sec. 56 bars arresting women for money decrees; O.XXIII R.3A bars separate suit against compromise decree!',
    'Appellate/Inherent Traps: Second Appeal (100) = Substantial Question of Law ONLY; Civil Revision (115) = HC ONLY with 2002 final-disposal proviso (Art. 227 intact: Surya Dev Rai); Sec. 151 inherent power belongs to EVERY Civil Court (unlike BNSS 528 HC-only).'
  ]
};

export { CPC_CONNECTIVITY_EDGES };

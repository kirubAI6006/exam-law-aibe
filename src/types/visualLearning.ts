export type VerificationStatus =
  | 'Verified'
  | 'Needs legal review'
  | 'Historical provision'
  | 'Amendment check required';

export type ExamImportance = 'Critical' | 'High' | 'Medium';
export type DifficultyLevel = 'Easy' | 'Moderate' | 'Difficult';

export type LegalRelationType =
  | 'parent_of'
  | 'child_of'
  | 'depends_on'
  | 'exception_to'
  | 'remedy_for'
  | 'procedure_under'
  | 'evidence_for'
  | 'interpreted_by'
  | 'compared_with'
  | 'cross_reference'
  | 'constitutional_basis'
  | 'limited_by'
  | 'connected_to'
  | 'applied_in'
  | 'distinguished_from'
  | 'amended_by'
  | 'admissibility_for'
  | 'proves'
  | 'contradicts'
  | 'corroborates'
  | 'shifts_burden_to'
  | 'presumed_under'
  | 'governed_by'
  | 'cross_references'
  | 'transfers_under'
  | 'secured_by'
  | 'redeemed_under'
  | 'determined_under'
  | 'restricted_by'
  | 'enforceable_through'
  | 'governed_also_by';

export interface StatutoryMeta {
  actName: string;
  provision: string;
  lawVersion: string; // e.g., "CPC 1908 (Current)", "IEA 1872 (Historical)", "BSA 2023 (Current)"
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastReviewedDate: string; // YYYY-MM-DD
}

export interface VisualMindNode {
  id: string;
  title: string;
  level: 'subject' | 'chapter' | 'concept' | 'provision' | 'ingredient';
  shortExplanation: string;
  detailedExplanation: string;
  statutory: StatutoryMeta;
  ingredients?: string[];
  exceptions?: string[];
  conditions?: string[];
  consequences?: string[];
  remedies?: string[];
  caseLawPrinciples?: string[];
  examImportance: ExamImportance;
  difficulty: DifficultyLevel;
  mcqKeyword?: string;
  noteLinkTab?: 'quick-ref' | 'memory-tips' | 'judgements' | 'writing';
  children?: VisualMindNode[];
}

export type FlowchartNodeShape =
  | 'terminator'
  | 'process'
  | 'decision'
  | 'document'
  | 'exception'
  | 'outcome';

export interface FlowchartBranch {
  label: string; // Explicit: "YES", "NO", "APPLICABLE", "NOT APPLICABLE", or statutory condition
  targetStepId: string;
  tone?: 'positive' | 'negative' | 'neutral';
}

export interface FlowchartStep {
  id: string;
  shape: FlowchartNodeShape;
  title: string;
  statutoryRef: string;
  description: string;
  timeLimit?: string;
  courtDiscretion?: string;
  remedyOrAppeal?: string;
  localRuleWarning?: string;
  branches?: FlowchartBranch[];
  nextStepId?: string;
}

export interface VisualFlowchart {
  id: string;
  title: string;
  subtitle: string;
  localRuleNote?: string;
  verificationStatus: VerificationStatus;
  sourceUrl: string;
  steps: FlowchartStep[];
}

export interface LegalConnectivityEdge {
  id: string;
  fromSubjectId: string;
  fromNodeId: string;
  fromLabel: string;
  relation: LegalRelationType;
  toSubjectId: string;
  toNodeId?: string;
  toLabel: string;
  legalExplanation: string;
  sourceReference: string;
}

export interface JudicialDecisionTree {
  id: string;
  title: string;
  materialFacts: string;
  legalIssue: string;
  applicableProvision: string;
  statutorySourceUrl: string;
  verificationStatus: VerificationStatus;
  essentialIngredients: string[];
  burdenOfProof: string;
  evidenceRequired: string[];
  availableDefences: string[];
  exceptions: string[];
  judicialInterpretation: string; // Clearly separated from statute
  academicNote?: string;
  possibleFindings: {
    condition: string;
    finding: string;
    consequenceAndRemedy: string;
  }[];
}

export interface ActComparisonRow {
  topic: string;
  historicalAct: string;
  historicalSection: string;
  currentAct: string;
  currentSection: string;
  keyChange: string;
  verificationStatus: VerificationStatus;
}

export interface VisualDoctrineNode {
  id: string;
  name: string;
  constitutionalBasis: string;
  meaning: string;
  whenApplies: string;
  legalTest: string;
  keyCases: string[];
  hypotheticalExample: string;
  relatedProvisions: string[];
  verificationStatus: VerificationStatus;
  sourceUrl: string;
}

export interface VisualCaseNode {
  id: string;
  name: string;
  year: number;
  articles: string;
  factsBrief: string;
  constitutionalIssue: string;
  principle: string;
  significance: string;
  connectedDoctrines: string[];
  verificationStatus: VerificationStatus;
  sourceUrl: string;
}

export interface VisualSubjectPackage {
  id: string; // Visual module slug, e.g., 'cpc', 'constitution', 'evidence-bsa'
  name: string;
  shortName: string;
  tnCjSubjectId?: string; // Matches TN_CJ_SUBJECTS[].id for live MCQ linkage
  aibeSubjectId?: string; // Matches OFFICIAL_SUBJECTS[].id for live MCQ linkage
  phase: 2 | 3 | 4 | 5;
  status: 'complete' | 'planned';
  priority: ExamImportance;
  overviewSummary: string;
  overviewMindMap?: VisualMindNode;
  topicMindMaps?: VisualMindNode[];
  flowcharts?: VisualFlowchart[];
  decisionTrees?: JudicialDecisionTree[];
  doctrines?: VisualDoctrineNode[];
  landmarkCases?: VisualCaseNode[];
  actComparisons?: ActComparisonRow[];
  quickRevisionPoints?: string[];
  interactiveMapPath?: string;
}

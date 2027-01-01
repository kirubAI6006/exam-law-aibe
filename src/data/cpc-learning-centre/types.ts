import type { VisualMindNode } from '../../types/visualLearning';

export type CpcVerificationStatus =
  | 'Verified Against Primary Source'
  | 'Requires Legal Review'
  | 'Editorial Review Required'
  | 'Source Not Retrieved'
  | 'Outdated or Superseded';

/**
 * Internal source provenance record (hidden from student-facing navigation;
 * available only in internal metadata / admin provenance drawer).
 */
export interface CpcProvenance {
  sourceWebsite: 'LegalRepublic Student Corner';
  sourceUrl: string;
  sourceTitle: string;
  subject: 'Code of Civil Procedure, 1908';
  topic: string;
  extractionDate: string;
  contentAuthorship: 'Independently Authored (Original)';
  licenceStatus: 'Original educational content; zero third-party copyrighted body copied';
  legalVerificationStatus: CpcVerificationStatus;
  lastReviewedDate: string;
}

export interface CpcExplainer {
  id: string;
  kind: 'statutory' | 'concept';
  title: string;
  shortDefinition: string;
  detailedExplanation: string;
  relevantProvision: string;
  essentialIngredients: string[];
  conditionsForApplication: string[];
  exceptions: string[];
  importantDistinctions: string[];
  relevantCaseLaw: string[];
  practicalExample: string;
  commonExamMistakes: string[];
  prelimsPoints: string[];
  mainsPoints: string[];
  relatedTopicIds: string[];
  relatedBareActIds: string[];
  relatedCaseIds: string[];
  relatedMindMapId?: string;
  relatedPracticeTopicId?: string;
  sourceReferences: string[];
  verificationStatus: CpcVerificationStatus;
  provenance: CpcProvenance;
}

export interface CpcBareActProvision {
  id: string;
  number: string;
  heading: string;
  category: 'Section' | 'Order' | 'Schedule';
  statuteVersion: string;
  statutoryText: string;
  explanation: string;
  connectedTopicIds: string[];
  relevantCaseIds: string[];
  relatedPracticeTopicId?: string;
  verificationStatus: CpcVerificationStatus;
}

export interface CpcCaseLaw {
  id: string;
  caseName: string;
  court: string;
  citation: string;
  judgmentDate: string;
  legalIssue: string;
  materialFacts: string;
  decision: string;
  ratioDecidendi: string;
  cpcProvisions: string[];
  subsequentTreatment: string;
  examRelevance: string;
  verificationStatus: CpcVerificationStatus;
}

export interface CpcPracticeQuestion {
  id: string;
  topicId: string;
  topicTitle: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  optionAnalysis: { A: string; B: string; C: string; D: string };
  statutoryProvision: string;
  caseLawReference?: string;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  verificationStatus: CpcVerificationStatus;
}

export interface CpcPracticeModule {
  id: string;
  title: string;
  cpcProvisions: string;
  relatedExplainerId: string;
  relatedMindMapId?: string;
  keywords: string[];
  defaultQuestionCount: number;
  defaultMinutes: number;
}

export interface CpcMindMapEntry {
  id: string;
  title: string;
  cpcProvisions: string;
  relatedExplainerId: string;
  relatedPracticeTopicId?: string;
  revisionNotes: string[];
  rootNode: VisualMindNode;
}

export interface CpcMainsQuestion {
  id: string;
  title: string;
  marks: number;
  question: string;
  cpcProvisions: string[];
  issueFraming: string[];
  modelPoints: string[];
  leadingCases: string[];
  relatedExplainerId: string;
}

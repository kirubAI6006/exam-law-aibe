import constitutionCases from './judgements-const-01-constitution.json';
import adminLawCases from './judgements-const-02-admin-law.json';
import cpcCases from './judgements-proc-01-cpc.json';
import evidenceCases from './judgements-proc-02-evidence.json';
import limitationCases from './judgements-proc-03-limitation.json';
import crpcCases from './judgements-crim-01-crpc.json';
import ipcCases from './judgements-crim-02-ipc.json';
import contractCases from './judgements-civil-01-contract.json';
import tortsCases from './judgements-civil-02-torts.json';
import tpaCases from './judgements-civil-03-tpa.json';
import sraCases from './judgements-civil-04-sra.json';
import niActCases from './judgements-civil-05-ni-act.json';
import arbitrationCases from './judgements-civil-06-arbitration.json';
import saleOfGoodsCases from './judgements-civil-07-sale-of-goods.json';
import partnershipCases from './judgements-civil-08-partnership.json';
import hinduLawCases from './judgements-family-01-hindu-law.json';
import muslimLawCases from './judgements-family-02-muslim-law.json';

export interface LandmarkJudgement {
  id: string;
  caseName: string;
  year?: number;
  subjectId: string;
  subjectName: string;
  category: string;
  topic: string;
  holding: string;
  sourceFile: string;
}

export type LandmarkCategoryId =
  | 'constitutional-public'
  | 'criminal-law'
  | 'civil-procedure-evidence'
  | 'civil-commercial'
  | 'family-law';

export interface LandmarkCategory {
  id: LandmarkCategoryId;
  name: string;
  shortName: string;
  description: string;
  count: number;
}

export interface LandmarkSubjectSummary {
  id: string;
  name: string;
  shortName: string;
  category: string;
  categoryId: LandmarkCategoryId;
  count: number;
}

const CATEGORY_META: Record<LandmarkCategoryId, { name: string; shortName: string; description: string }> = {
  'constitutional-public': {
    name: 'Constitutional & Public Law',
    shortName: 'Constitutional & Public',
    description: 'Constitution of India & Administrative Law'
  },
  'civil-procedure-evidence': {
    name: 'Civil Procedure & Evidence',
    shortName: 'CPC, Evidence & Limitation',
    description: 'CPC, Indian Evidence Act & Limitation Act'
  },
  'criminal-law': {
    name: 'Criminal Law & Procedure',
    shortName: 'Criminal Law',
    description: 'IPC & Code of Criminal Procedure (CrPC)'
  },
  'civil-commercial': {
    name: 'Civil, Property & Commercial',
    shortName: 'Civil & Commercial',
    description: 'Contract, Torts, TPA, Specific Relief, NI Act, Arbitration, Sale of Goods & Partnership'
  },
  'family-law': {
    name: 'Family & Personal Laws',
    shortName: 'Family Law',
    description: 'Hindu Law & Muslim Law'
  }
};

const SUBJECT_BUNDLES: {
  id: string;
  name: string;
  shortName: string;
  category: string;
  categoryId: LandmarkCategoryId;
  cases: LandmarkJudgement[];
}[] = [
  { id: 'constitution', name: 'Constitution of India', shortName: 'Constitution', category: 'Constitutional & Public Law', categoryId: 'constitutional-public', cases: constitutionCases as LandmarkJudgement[] },
  { id: 'admin-law', name: 'Administrative Law', shortName: 'Admin Law', category: 'Constitutional & Public Law', categoryId: 'constitutional-public', cases: adminLawCases as LandmarkJudgement[] },
  { id: 'cpc', name: 'Code of Civil Procedure (CPC)', shortName: 'CPC', category: 'Civil Procedure & Evidence', categoryId: 'civil-procedure-evidence', cases: cpcCases as LandmarkJudgement[] },
  { id: 'evidence', name: 'Indian Evidence Act', shortName: 'Evidence Act', category: 'Civil Procedure & Evidence', categoryId: 'civil-procedure-evidence', cases: evidenceCases as LandmarkJudgement[] },
  { id: 'limitation', name: 'Limitation Act, 1963', shortName: 'Limitation Act', category: 'Civil Procedure & Evidence', categoryId: 'civil-procedure-evidence', cases: limitationCases as LandmarkJudgement[] },
  { id: 'crpc', name: 'Code of Criminal Procedure (CrPC)', shortName: 'CrPC', category: 'Criminal Law & Procedure', categoryId: 'criminal-law', cases: crpcCases as LandmarkJudgement[] },
  { id: 'ipc', name: 'Indian Penal Code (IPC)', shortName: 'IPC', category: 'Criminal Law & Procedure', categoryId: 'criminal-law', cases: ipcCases as LandmarkJudgement[] },
  { id: 'contract', name: 'Indian Contract Act', shortName: 'Contract Act', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: contractCases as LandmarkJudgement[] },
  { id: 'torts', name: 'Law of Torts', shortName: 'Torts', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: tortsCases as LandmarkJudgement[] },
  { id: 'tpa', name: 'Transfer of Property Act', shortName: 'TPA', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: tpaCases as LandmarkJudgement[] },
  { id: 'sra', name: 'Specific Relief Act', shortName: 'Specific Relief', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: sraCases as LandmarkJudgement[] },
  { id: 'ni-act', name: 'Negotiable Instruments Act', shortName: 'NI Act', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: niActCases as LandmarkJudgement[] },
  { id: 'arbitration', name: 'Arbitration & Conciliation Act', shortName: 'Arbitration', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: arbitrationCases as LandmarkJudgement[] },
  { id: 'sale-of-goods', name: 'Sale of Goods Act', shortName: 'Sale of Goods', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: saleOfGoodsCases as LandmarkJudgement[] },
  { id: 'partnership', name: 'Indian Partnership Act', shortName: 'Partnership Act', category: 'Civil, Property & Commercial', categoryId: 'civil-commercial', cases: partnershipCases as LandmarkJudgement[] },
  { id: 'hindu-law', name: 'Hindu Law', shortName: 'Hindu Law', category: 'Family & Personal Laws', categoryId: 'family-law', cases: hinduLawCases as LandmarkJudgement[] },
  { id: 'muslim-law', name: 'Muslim Law', shortName: 'Muslim Law', category: 'Family & Personal Laws', categoryId: 'family-law', cases: muslimLawCases as LandmarkJudgement[] },
];

export const LANDMARK_SUBJECTS: LandmarkSubjectSummary[] = SUBJECT_BUNDLES.map(b => ({
  id: b.id,
  name: b.name,
  shortName: b.shortName,
  category: b.category,
  categoryId: b.categoryId,
  count: b.cases.length,
}));

export const LANDMARK_CATEGORIES: LandmarkCategory[] = (Object.keys(CATEGORY_META) as LandmarkCategoryId[]).map(catId => ({
  id: catId,
  ...CATEGORY_META[catId],
  count: SUBJECT_BUNDLES.filter(b => b.categoryId === catId).reduce((acc, b) => acc + b.cases.length, 0),
}));

export const LANDMARK_JUDGEMENTS: LandmarkJudgement[] = SUBJECT_BUNDLES.flatMap(b =>
  b.cases.map(c => ({ ...c, category: b.category }))
);

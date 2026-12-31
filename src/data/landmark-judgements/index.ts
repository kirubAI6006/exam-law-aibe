import constitutionCases from './constitution.json';
import cpcCases from './cpc.json';
import crpcCases from './crpc.json';
import evidenceCases from './evidence.json';
import ipcCases from './ipc.json';
import contractCases from './contract.json';
import limitationCases from './limitation.json';
import tpaCases from './tpa.json';
import sraCases from './sra.json';
import niActCases from './ni-act.json';
import adminLawCases from './admin-law.json';
import tortsCases from './torts.json';
import arbitrationCases from './arbitration.json';
import saleOfGoodsCases from './sale-of-goods.json';
import partnershipCases from './partnership.json';
import hinduLawCases from './hindu-law.json';
import muslimLawCases from './muslim-law.json';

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

export interface LandmarkSubjectSummary {
  id: string;
  name: string;
  shortName: string;
  category: string;
  count: number;
}

const SUBJECT_BUNDLES: { id: string; name: string; shortName: string; category: string; cases: LandmarkJudgement[] }[] = [
  { id: 'constitution', name: 'Constitution of India', shortName: 'Constitution', category: 'Core Law', cases: constitutionCases as LandmarkJudgement[] },
  { id: 'cpc', name: 'Code of Civil Procedure (CPC)', shortName: 'CPC', category: 'Civil & Procedural', cases: cpcCases as LandmarkJudgement[] },
  { id: 'crpc', name: 'Code of Criminal Procedure (CrPC)', shortName: 'CrPC', category: 'Criminal & Procedural', cases: crpcCases as LandmarkJudgement[] },
  { id: 'evidence', name: 'Indian Evidence Act', shortName: 'Evidence Act', category: 'Procedural Law', cases: evidenceCases as LandmarkJudgement[] },
  { id: 'ipc', name: 'Indian Penal Code (IPC)', shortName: 'IPC', category: 'Criminal Law', cases: ipcCases as LandmarkJudgement[] },
  { id: 'contract', name: 'Indian Contract Act', shortName: 'Contract Act', category: 'Civil & Commercial', cases: contractCases as LandmarkJudgement[] },
  { id: 'limitation', name: 'Limitation Act, 1963', shortName: 'Limitation Act', category: 'Procedural Law', cases: limitationCases as LandmarkJudgement[] },
  { id: 'tpa', name: 'Transfer of Property Act', shortName: 'TPA', category: 'Civil & Property', cases: tpaCases as LandmarkJudgement[] },
  { id: 'sra', name: 'Specific Relief Act', shortName: 'Specific Relief', category: 'Civil Law', cases: sraCases as LandmarkJudgement[] },
  { id: 'ni-act', name: 'Negotiable Instruments Act', shortName: 'NI Act', category: 'Commercial & Criminal', cases: niActCases as LandmarkJudgement[] },
  { id: 'admin-law', name: 'Administrative Law', shortName: 'Admin Law', category: 'Public Law', cases: adminLawCases as LandmarkJudgement[] },
  { id: 'torts', name: 'Law of Torts', shortName: 'Torts', category: 'Civil Law', cases: tortsCases as LandmarkJudgement[] },
  { id: 'arbitration', name: 'Arbitration & Conciliation Act', shortName: 'Arbitration', category: 'ADR & Commercial', cases: arbitrationCases as LandmarkJudgement[] },
  { id: 'sale-of-goods', name: 'Sale of Goods Act', shortName: 'Sale of Goods', category: 'Commercial Law', cases: saleOfGoodsCases as LandmarkJudgement[] },
  { id: 'partnership', name: 'Indian Partnership Act', shortName: 'Partnership Act', category: 'Commercial Law', cases: partnershipCases as LandmarkJudgement[] },
  { id: 'hindu-law', name: 'Hindu Law', shortName: 'Hindu Law', category: 'Family Law', cases: hinduLawCases as LandmarkJudgement[] },
  { id: 'muslim-law', name: 'Muslim Law', shortName: 'Muslim Law', category: 'Family Law', cases: muslimLawCases as LandmarkJudgement[] },
];

export const LANDMARK_SUBJECTS: LandmarkSubjectSummary[] = SUBJECT_BUNDLES.map(b => ({
  id: b.id,
  name: b.name,
  shortName: b.shortName,
  category: b.category,
  count: b.cases.length,
}));

export const LANDMARK_JUDGEMENTS: LandmarkJudgement[] = SUBJECT_BUNDLES.flatMap(b => b.cases);

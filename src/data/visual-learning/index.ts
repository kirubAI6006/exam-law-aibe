import type { VisualSubjectPackage, LegalConnectivityEdge } from '../../types/visualLearning';
import { CPC_VISUAL_PACKAGE, CPC_CONNECTIVITY_EDGES } from './cpc';
import { CONSTITUTION_VISUAL_PACKAGE, CONSTITUTION_CONNECTIVITY_EDGES } from './constitution';
import { EVIDENCE_BSA_VISUAL_PACKAGE, EVIDENCE_CONNECTIVITY_EDGES } from './evidenceBsa';

// Remaining 12 subjects queued for Phases 3–5 (honestly marked status: 'planned' — never falsely marked complete)
const PLANNED_SUBJECTS: VisualSubjectPackage[] = [
  { id: 'contract', name: 'Indian Contract Act, 1872', shortName: 'Contract Act', tnCjSubjectId: 'tn-cj-contract', aibeSubjectId: 'contract-property-ni', phase: 3, status: 'planned', priority: 'Critical', overviewSummary: 'Phase 3: Offer, acceptance, consideration, capacity, free consent, void agreements, breach, damages, indemnity, guarantee, bailment, pledge & agency.' },
  { id: 'tpa', name: 'Transfer of Property Act, 1882', shortName: 'TPA', tnCjSubjectId: 'tn-cj-tpa', aibeSubjectId: 'contract-property-ni', phase: 3, status: 'planned', priority: 'High', overviewSummary: 'Phase 3: Transfer restrictions, Lis Pendens, Part Performance, Sale, 6 Mortgages, Lease, Gift, Exchange & Actionable Claims.' },
  { id: 'sra', name: 'Specific Relief Act, 1963', shortName: 'Specific Relief', tnCjSubjectId: 'tn-cj-sra', aibeSubjectId: 'contract-property-ni', phase: 3, status: 'planned', priority: 'High', overviewSummary: 'Phase 3: Specific performance (2018 Amendment), injunctions, declaratory decrees, rescission & rectification.' },
  { id: 'limitation', name: 'Limitation Act, 1963', shortName: 'Limitation Act', tnCjSubjectId: 'tn-cj-limitation', phase: 3, status: 'planned', priority: 'High', overviewSummary: 'Phase 3: Computation, exclusion (Sec. 12–15), acknowledgment (Sec. 18–19), disability, continuing wrong & condonation (Sec. 5).' },
  { id: 'ni-act', name: 'Negotiable Instruments Act, 1881', shortName: 'NI Act', tnCjSubjectId: 'tn-cj-ni-act', aibeSubjectId: 'contract-property-ni', phase: 3, status: 'planned', priority: 'High', overviewSummary: 'Phase 3: Endorsement, Holder in Due Course, Sec. 138 cheque dishonour clock, Sec. 139/118 presumptions & Sec. 141 company liability.' },
  { id: 'ipc-bns', name: 'IPC 1860 & Bharatiya Nyaya Sanhita 2023', shortName: 'IPC / BNS', aibeSubjectId: 'ipc', phase: 4, status: 'planned', priority: 'Critical', overviewSummary: 'Interactive 8-Branch BNS 2023 Radial Mindmap (358 Sections, 2 Flowcharts, 14 SC Cases, BNS vs IPC Shifts) live below; full Phase 4 structured decision trees scheduled.', interactiveMapPath: 'maps/bns-2023-mindmap.html' },
  { id: 'crpc-bnss', name: 'CrPC 1973 & BNSS 2023', shortName: 'CrPC / BNSS', tnCjSubjectId: 'tn-cj-crpc-bnss', aibeSubjectId: 'crpc', phase: 4, status: 'planned', priority: 'Critical', overviewSummary: 'Phase 4: Separate CrPC vs BNSS numbering — FIR, investigation, arrest, remand, default & anticipatory bail, cognizance, charge, trial, appeal & revision.' },
  { id: 'criminal-minor', name: 'Criminal Minor Acts', shortName: 'Minor Acts', tnCjSubjectId: 'tn-cj-criminal-minor', phase: 4, status: 'planned', priority: 'High', overviewSummary: 'Phase 4: POCSO, JJ Act, DV Act, Dowry Prohibition, POSH Act, SC/ST Atrocities Act & Prevention of Corruption Act.' },
  { id: 'tn-tenancy', name: 'Tamil Nadu Tenancy Laws (TN RRLT Act 2017)', shortName: 'TN Tenancy', tnCjSubjectId: 'tn-cj-rent-law', phase: 5, status: 'planned', priority: 'High', overviewSummary: 'Phase 5: Mandatory written agreements, Rent Authority, Rent Court eviction grounds, rent revision, security deposits, appeals & Sec. 40 bar.' },
  { id: 'family-law', name: 'Family Laws (Hindu, Muslim, SMA & Custody)', shortName: 'Family Laws', aibeSubjectId: 'family-law', phase: 5, status: 'planned', priority: 'High', overviewSummary: 'Interactive 7-Branch Family Law Mindmap & Flowchart Hybrid (4 Process Flowcharts, 14 SC Cases, 15-Min Revision) live below; full Phase 5 structured decision trees scheduled.', interactiveMapPath: 'maps/family-law-mindmap.html' },
  { id: 'gk', name: 'General Knowledge & Current Affairs', shortName: 'General Knowledge', tnCjSubjectId: 'tn-cj-gk', phase: 5, status: 'planned', priority: 'Medium', overviewSummary: 'Phase 5: Indian polity, Tamil Nadu administration, history, geography, economy, science, environment & institutional structure.' },
  { id: 'reasoning', name: 'Reasoning & Mental Ability', shortName: 'Reasoning', tnCjSubjectId: 'tn-cj-reasoning', phase: 5, status: 'planned', priority: 'Medium', overviewSummary: 'Phase 5: Series, analogy, coding, syllogism, directions, ranking, arrangements & data interpretation.' }
];

export const VISUAL_SUBJECT_PACKAGES: VisualSubjectPackage[] = [
  CPC_VISUAL_PACKAGE,
  CONSTITUTION_VISUAL_PACKAGE,
  EVIDENCE_BSA_VISUAL_PACKAGE,
  ...PLANNED_SUBJECTS
];

export const LEGAL_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  ...CPC_CONNECTIVITY_EDGES,
  ...CONSTITUTION_CONNECTIVITY_EDGES,
  ...EVIDENCE_CONNECTIVITY_EDGES
];

export function getVisualSubjectById(id: string): VisualSubjectPackage | undefined {
  return VISUAL_SUBJECT_PACKAGES.find(s => s.id === id);
}

export function getVisualSubjectByAppSubjectId(appSubjectId: string): VisualSubjectPackage | undefined {
  return VISUAL_SUBJECT_PACKAGES.find(
    s => s.tnCjSubjectId === appSubjectId || s.aibeSubjectId === appSubjectId
  );
}

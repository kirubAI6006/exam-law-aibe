import { ExamEngine } from './examEngine';
import { StorageService } from './storageService';
import { TN_CJ_EXAMS, TN_CJ_QUESTIONS } from '../data/tnpsc-civil-judge-pyq';
import type { CpcBareActProvision, CpcCaseLaw, CpcMainsQuestion } from '../data/cpc-learning-centre/types';
import { CPC_BARE_ACT_PROVISIONS, CPC_CASE_LAWS, CPC_MAINS_QUESTIONS } from '../data/cpc-learning-centre';
import { CONSTITUTION_BARE_ACT_PROVISIONS, CONSTITUTION_CASE_LAWS, CONSTITUTION_MAINS_QUESTIONS } from '../data/constitution-learning-centre';
import { EVIDENCE_BARE_ACT_PROVISIONS, EVIDENCE_CASE_LAWS, EVIDENCE_MAINS_QUESTIONS } from '../data/evidence-learning-centre';
import { CONTRACT_BARE_ACT_PROVISIONS, CONTRACT_CASE_LAWS, CONTRACT_MAINS_QUESTIONS } from '../data/contract-learning-centre';
import { TPA_BARE_ACT_PROVISIONS, TPA_CASE_LAWS, TPA_MAINS_QUESTIONS } from '../data/tpa-learning-centre';
import { SRA_BARE_ACT_PROVISIONS, SRA_CASE_LAWS, SRA_MAINS_QUESTIONS } from '../data/sra-learning-centre';
import { LIMITATION_BARE_ACT_PROVISIONS, LIMITATION_CASE_LAWS, LIMITATION_MAINS_QUESTIONS } from '../data/limitation-learning-centre';
import { NI_BARE_ACT_PROVISIONS, NI_CASE_LAWS, NI_MAINS_QUESTIONS } from '../data/ni-learning-centre';
import { BNS_BARE_ACT_PROVISIONS, BNS_CASE_LAWS, BNS_MAINS_QUESTIONS } from '../data/bns-learning-centre';
import { BNSS_BARE_ACT_PROVISIONS, BNSS_CASE_LAWS, BNSS_MAINS_QUESTIONS } from '../data/bnss-learning-centre';
import { CMA_BARE_ACT_PROVISIONS, CMA_CASE_LAWS, CMA_MAINS_QUESTIONS } from '../data/cma-learning-centre';
import { TENANCY_BARE_ACT_PROVISIONS, TENANCY_CASE_LAWS, TENANCY_MAINS_QUESTIONS } from '../data/tenancy-learning-centre';
import { FAMILY_BARE_ACT_PROVISIONS, FAMILY_CASE_LAWS, FAMILY_MAINS_QUESTIONS } from '../data/family-learning-centre';
import {
  GK_BARE_ACT_PROVISIONS,
  GK_CASE_LAWS,
  GK_MAINS_QUESTIONS
} from '../data/gk-learning-centre';
import {
  REASONING_BARE_ACT_PROVISIONS,
  REASONING_CASE_LAWS,
  REASONING_MAINS_QUESTIONS
} from '../data/reasoning-learning-centre';

export type ReadinessBand = 'Not Started' | 'Critical' | 'High Priority' | 'Moderate' | 'Good' | 'Strong';

export interface MasterSubjectMeta {
  number: number;
  subjectId: string;
  visualId: string;
  centreKey:
    | 'cpc'
    | 'constitution'
    | 'evidence'
    | 'contract'
    | 'tpa'
    | 'sra'
    | 'limitation'
    | 'ni-act'
    | 'bns'
    | 'bnss'
    | 'cma'
    | 'tenancy'
    | 'family'
    | 'gk'
    | 'reasoning';
  storageKey: string;
  title: string;
  shortTitle: string;
  group: 'Civil' | 'Criminal' | 'General';
  lawStatusNote: string;
}

export const MASTER_15_SUBJECTS: MasterSubjectMeta[] = [
  { number: 1, subjectId: 'tn-cj-cpc', visualId: 'cpc', centreKey: 'cpc', storageKey: 'cpc_lc_v1', title: 'Code of Civil Procedure, 1908', shortTitle: 'CPC', group: 'Civil', lawStatusNote: 'Active Central Code (1908, as amended)' },
  { number: 2, subjectId: 'tn-cj-constitution', visualId: 'constitution', centreKey: 'constitution', storageKey: 'con_lc_v1', title: 'Constitution of India', shortTitle: 'Constitution', group: 'Civil', lawStatusNote: 'Active Supreme Law (incl. 106th Amend. 2023)' },
  { number: 3, subjectId: 'tn-cj-evidence-bsa', visualId: 'evidence-bsa', centreKey: 'evidence', storageKey: 'evi_lc_v1', title: 'Indian Evidence Act, 1872 / BSA, 2023', shortTitle: 'Evidence / BSA', group: 'Criminal', lawStatusNote: 'BSA 2023 active w.e.f. 1 July 2024; IEA 1872 saved for prior proceedings' },
  { number: 4, subjectId: 'tn-cj-contract', visualId: 'contract', centreKey: 'contract', storageKey: 'cnt_lc_v1', title: 'Indian Contract Act, 1872', shortTitle: 'Contract Act', group: 'Civil', lawStatusNote: 'Active Central Statute (1872)' },
  { number: 5, subjectId: 'tn-cj-tpa', visualId: 'tpa', centreKey: 'tpa', storageKey: 'tpa_lc_v1', title: 'Transfer of Property Act, 1882', shortTitle: 'TPA 1882', group: 'Civil', lawStatusNote: 'Active Central Statute (1882)' },
  { number: 6, subjectId: 'tn-cj-sra', visualId: 'sra', centreKey: 'sra', storageKey: 'sra_lc_v1', title: 'Specific Relief Act, 1963', shortTitle: 'Specific Relief', group: 'Civil', lawStatusNote: 'Active (amended 2018 — mandatory specific performance)' },
  { number: 7, subjectId: 'tn-cj-limitation', visualId: 'limitation', centreKey: 'limitation', storageKey: 'lim_lc_v1', title: 'Limitation Act, 1963', shortTitle: 'Limitation Act', group: 'Civil', lawStatusNote: 'Active Central Statute (1963)' },
  { number: 8, subjectId: 'tn-cj-ni-act', visualId: 'ni-act', centreKey: 'ni-act', storageKey: 'ni_lc_v1', title: 'Negotiable Instruments Act, 1881', shortTitle: 'NI Act 1881', group: 'Criminal', lawStatusNote: 'Active (Secs. 138–148 amended 2018)' },
  { number: 9, subjectId: 'tn-cj-ipc-bns', visualId: 'ipc-bns', centreKey: 'bns', storageKey: 'bns_lc_v1', title: 'IPC, 1860 / Bharatiya Nyaya Sanhita, 2023', shortTitle: 'IPC / BNS', group: 'Criminal', lawStatusNote: 'BNS 2023 active w.e.f. 1 July 2024; IPC saved u/s 358 BNS' },
  { number: 10, subjectId: 'tn-cj-crpc-bnss', visualId: 'crpc-bnss', centreKey: 'bnss', storageKey: 'bnss_lc_v1', title: 'CrPC, 1973 / BNSS, 2023', shortTitle: 'CrPC / BNSS', group: 'Criminal', lawStatusNote: 'BNSS 2023 active w.e.f. 1 July 2024; CrPC saved u/s 531 BNSS' },
  { number: 11, subjectId: 'tn-cj-criminal-minor', visualId: 'criminal-minor', centreKey: 'cma', storageKey: 'cma_lc_v1', title: 'Criminal Minor Acts (Central & TN)', shortTitle: 'Criminal Minor Acts', group: 'Criminal', lawStatusNote: '16 Active Special Statutes (POCSO, PC Act, SC/ST, NDPS, JJ, IT, TN Acts)' },
  { number: 12, subjectId: 'tn-cj-rent-law', visualId: 'tn-tenancy', centreKey: 'tenancy', storageKey: 'ten_lc_v1', title: 'Tamil Nadu Tenancy Laws (2017 Act)', shortTitle: 'TN Tenancy', group: 'Civil', lawStatusNote: 'TNRRRLT Act 2017 active w.e.f. 22 Feb 2019; 1960 Act repealed u/s 47' },
  { number: 13, subjectId: 'tn-cj-family-law', visualId: 'family-law', centreKey: 'family', storageKey: 'fam_lc_v1', title: 'Family Laws (Hindu, Muslim, Christian & Secular)', shortTitle: 'Family Laws', group: 'Civil', lawStatusNote: 'Active Personal & Secular Codes (incl. TN Sec. 7-A HMA)' },
  { number: 14, subjectId: 'tn-cj-gk', visualId: 'gk', centreKey: 'gk', storageKey: 'gk_lc_v1', title: 'General Knowledge & Current Affairs', shortTitle: 'GK & Current Affairs', group: 'General', lawStatusNote: 'Verified 2023–2025 Legal, TN & National Updates' },
  { number: 15, subjectId: 'tn-cj-reasoning', visualId: 'reasoning', centreKey: 'reasoning', storageKey: 'rea_lc_v1', title: 'Reasoning & Mental Ability', shortTitle: 'Reasoning & Aptitude', group: 'General', lawStatusNote: '510 Verified MCQs • Verbal, Analytical, Quant, DI & Non-Verbal' }
];

export function classifyReadiness(accuracyPct: number | null): ReadinessBand {
  if (accuracyPct === null) return 'Not Started';
  if (accuracyPct < 40) return 'Critical';
  if (accuracyPct < 60) return 'High Priority';
  if (accuracyPct < 75) return 'Moderate';
  if (accuracyPct < 90) return 'Good';
  return 'Strong';
}

export interface SubjectAnalyticsRow {
  meta: MasterSubjectMeta;
  totalBankMcqs: number;
  attemptedQuestions: number;
  correctCount: number;
  wrongCount: number;
  accuracyPct: number | null;
  readiness: ReadinessBand;
  completedExplainers: number;
  mainsDraftsSubmitted: number;
}

export interface MasterAnalyticsSnapshot {
  overallPreparationPct: number;
  subjectCompletionPct: number;
  totalQuestionsAttempted: number;
  overallAccuracyPct: number | null;
  averageTestScorePct: number | null;
  totalCompletedTests: number;
  prelimsReadiness: ReadinessBand;
  mainsReadiness: ReadinessBand;
  isConsistent: boolean;
  mainsDraftCount: number;
  mainsEvaluatedCount: number;
  revisionCompletedItems: number;
  weakSubjects: SubjectAnalyticsRow[];
  pendingSubjects: SubjectAnalyticsRow[];
  subjectRows: SubjectAnalyticsRow[];
}

export interface MasterMainsItem extends CpcMainsQuestion {
  subjectNumber: number;
  subjectId: string;
  subjectTitle: string;
  classification: 'Problem-Based' | 'Analytical / Essay' | 'Statutory & Case-Law';
  suggestedLength: string;
  commonMistakes: string[];
}

export interface MainsEvaluationCriterion {
  criterion: string;
  scoreOutOf10: number;
  feedback: string;
}

export interface MainsDraftRecord {
  questionId: string;
  subjectId: string;
  answerText: string;
  wordCount: number;
  updatedAt: string;
  submitted: boolean;
  automatedScorePct?: number;
  criteria?: MainsEvaluationCriterion[];
}

export interface MasterBareActItem extends CpcBareActProvision {
  subjectNumber: number;
  subjectId: string;
  subjectTitle: string;
  lawEra: 'Current' | 'Historical / Transitional';
}

export interface MasterCaseLawItem extends CpcCaseLaw {
  subjectNumber: number;
  subjectId: string;
  subjectTitle: string;
  courtLevel: 'Supreme Court' | 'Madras High Court' | 'Privy Council / Other';
}

export interface MistakeMetaRecord {
  questionId: string;
  category: 'Statutory Trap' | 'Case-Law Mix-up' | 'Conceptual Gap' | 'Time Pressure' | 'Silly Mistake';
  personalNote: string;
  bookmarked: boolean;
  resolved: boolean;
  updatedAt: string;
}

export interface AdminExamConfig {
  examTitle: string;
  prelimsQuestions: number;
  prelimsDurationMinutes: number;
  negativeMarkingEnabled: boolean;
  negativeMarkValue: number;
  notificationVerifiedDate: string;
  notificationNote: string;
}

export interface AdminAuditEntry {
  id: string;
  timestamp: string;
  actor: 'Administrator';
  action: string;
  details: string;
}

const MAINS_DRAFTS_KEY = 'master_prep_mains_drafts_v1';
const MISTAKE_META_KEY = 'master_prep_mistake_meta_v1';
const PLANNER_HOURS_KEY = 'master_prep_planner_hours_v1';
const ADMIN_CONFIG_KEY = 'master_prep_admin_config_v1';
const ADMIN_AUDIT_KEY = 'master_prep_admin_audit_v1';

const DEFAULT_ADMIN_CONFIG: AdminExamConfig = {
  examTitle: 'Tamil Nadu Civil Judge Examination 2027 (Preliminary)',
  prelimsQuestions: 100,
  prelimsDurationMinutes: 180,
  negativeMarkingEnabled: true,
  negativeMarkValue: 0.25,
  notificationVerifiedDate: 'Pending Official TNPSC 2027 Notification',
  notificationNote:
    'Default configuration reflects prior TNPSC Civil Judge Prelims structure (100 Qs / 3 hrs). Administrators must verify the official 2027 TNPSC Notification before final exam-pattern lock.'
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function countCompletedInStorage(storageKey: string): number {
  const arr = readJson<string[]>(`${storageKey}_completed`, []);
  return Array.isArray(arr) ? arr.length : 0;
}

export function getMainsDrafts(): Record<string, MainsDraftRecord> {
  return readJson<Record<string, MainsDraftRecord>>(MAINS_DRAFTS_KEY, {});
}

export function saveMainsDraft(record: MainsDraftRecord): Record<string, MainsDraftRecord> {
  const all = getMainsDrafts();
  all[record.questionId] = record;
  writeJson(MAINS_DRAFTS_KEY, all);
  return all;
}

export function evaluateDescriptiveDraft(
  item: MasterMainsItem,
  answerText: string
): { automatedScorePct: number; criteria: MainsEvaluationCriterion[] } {
  const clean = answerText.trim();
  const lower = clean.toLowerCase();
  const words = clean ? clean.split(/\s+/).length : 0;

  // Match provisions, cases, and model keywords
  const provHits = item.cpcProvisions.filter(p => {
    const token = p.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).find(w => w.length >= 3 && /\d/.test(w)) || p.toLowerCase().slice(0, 8);
    return token && lower.includes(token);
  }).length;
  const caseHits = item.leadingCases.filter(c => {
    const firstWord = c.split(/\s+/)[0]?.toLowerCase() || '';
    return firstWord.length >= 3 && lower.includes(firstWord);
  }).length;
  const pointHits = item.modelPoints.filter(mp => {
    const tokens = mp.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5);
    return tokens.slice(0, 3).some(t => lower.includes(t));
  }).length;
  const issueHits = item.issueFraming.filter(iss => {
    const tokens = iss.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5);
    return tokens.slice(0, 3).some(t => lower.includes(t));
  }).length;

  const hasStructure = /(introduction|issue|analysis|held|conclusion|therefore|hence)/i.test(clean);
  const hasLegalTerms = /(section|article|order|rule|proviso|court|statute|doctrine|jurisdiction|decree|offence|evidence)/i.test(clean);

  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n)));
  const lengthFactor = words >= 180 ? 1 : words / 180;

  const criteria: MainsEvaluationCriterion[] = [
    {
      criterion: 'Legal accuracy',
      scoreOutOf10: clamp((pointHits / Math.max(1, item.modelPoints.length)) * 8 + (hasLegalTerms ? 2 : 0)),
      feedback: `Matched ${pointHits}/${item.modelPoints.length} core legal points from the model rubric.`
    },
    {
      criterion: 'Statutory knowledge',
      scoreOutOf10: clamp((provHits / Math.max(1, item.cpcProvisions.length)) * 10),
      feedback: `Referenced ${provHits}/${item.cpcProvisions.length} key statutory provisions (${item.cpcProvisions.join(', ')}).`
    },
    {
      criterion: 'Case-law application',
      scoreOutOf10: clamp(item.leadingCases.length === 0 ? 7 : (caseHits / item.leadingCases.length) * 10),
      feedback: `Cited ${caseHits}/${item.leadingCases.length} leading judgments (${item.leadingCases.join('; ')}).`
    },
    {
      criterion: 'Issue identification',
      scoreOutOf10: clamp((issueHits / Math.max(1, item.issueFraming.length)) * 10),
      feedback: `Addressed ${issueHits}/${item.issueFraming.length} framed legal issues.`
    },
    {
      criterion: 'Logical reasoning',
      scoreOutOf10: clamp(lengthFactor * 6 + (pointHits > 0 ? 4 : 0)),
      feedback: words < 100 ? 'Expand analytical reasoning with step-by-step statutory application.' : 'Reasonable analytical length; verify counter-arguments and exceptions.'
    },
    {
      criterion: 'Structure',
      scoreOutOf10: clamp((hasStructure ? 6 : 2) + (clean.includes('\n') ? 4 : 1)),
      feedback: hasStructure ? 'Uses clear legal headings/transitions (Introduction → Analysis → Conclusion).' : 'Add explicit headings: Issues, Statutory Provisions, Case Law, Conclusion.'
    },
    {
      criterion: 'Language',
      scoreOutOf10: clamp((hasLegalTerms ? 7 : 3) + (words >= 80 ? 3 : 1)),
      feedback: hasLegalTerms ? 'Uses appropriate statutory and judicial terminology.' : 'Incorporate precise bare-act terminology.'
    },
    {
      criterion: 'Completeness',
      scoreOutOf10: clamp(lengthFactor * 5 + ((pointHits + provHits) / Math.max(1, item.modelPoints.length + item.cpcProvisions.length)) * 5),
      feedback: `Draft length: ${words} words (target ~200–350 words for 10–15 mark Mains answers).`
    }
  ];

  const total = criteria.reduce((acc, c) => acc + c.scoreOutOf10, 0);
  const automatedScorePct = Math.round((total / 80) * 100);
  return { automatedScorePct, criteria };
}

export function computeMasterAnalytics(): MasterAnalyticsSnapshot {
  const attempts = StorageService.getAttempts();
  const perfMap = StorageService.getPerformanceMap();
  const drafts = getMainsDrafts();

  const subjectRows: SubjectAnalyticsRow[] = MASTER_15_SUBJECTS.map(meta => {
    const bankQs = ExamEngine.getQuestionsBySubject(meta.subjectId, undefined, 'tn-civil-judge');
    let attempted = 0;
    let correct = 0;
    let wrong = 0;

    for (const q of bankQs) {
      const p = perfMap[q.id];
      if (p && p.attempts > 0) {
        attempted += 1;
        correct += p.correct;
        wrong += p.wrong;
      }
    }

    const totalResponses = correct + wrong;
    const accuracyPct = totalResponses > 0 ? Math.round((correct / totalResponses) * 100) : null;
    const completedExplainers = countCompletedInStorage(meta.storageKey);
    const mainsDraftsSubmitted = Object.values(drafts).filter(d => d.subjectId === meta.subjectId && d.submitted).length;

    return {
      meta,
      totalBankMcqs: bankQs.length,
      attemptedQuestions: attempted,
      correctCount: correct,
      wrongCount: wrong,
      accuracyPct,
      readiness: classifyReadiness(accuracyPct),
      completedExplainers,
      mainsDraftsSubmitted
    };
  });

  const totalQuestionsAttempted = subjectRows.reduce((s, r) => s + r.attemptedQuestions, 0);
  const totalCorrect = subjectRows.reduce((s, r) => s + r.correctCount, 0);
  const totalWrong = subjectRows.reduce((s, r) => s + r.wrongCount, 0);
  const totalResponses = totalCorrect + totalWrong;
  const overallAccuracyPct = totalResponses > 0 ? Math.round((totalCorrect / totalResponses) * 100) : null;

  const cjAttempts = attempts.filter(a => Boolean(a.completedAt));
  let avgScoreSum = 0;
  let scoredCount = 0;
  for (const att of cjAttempts) {
    const res = ExamEngine.calculateResult(att.questionIds, att.answers);
    if (res.scorableTotal > 0) {
      avgScoreSum += Math.round((res.correct / res.scorableTotal) * 100);
      scoredCount += 1;
    }
  }
  const averageTestScorePct = scoredCount > 0 ? Math.round(avgScoreSum / scoredCount) : null;

  const activeSubjectsCount = subjectRows.filter(r => r.attemptedQuestions > 0 || r.completedExplainers > 0 || r.mainsDraftsSubmitted > 0).length;
  const subjectCompletionPct = Math.round((activeSubjectsCount / MASTER_15_SUBJECTS.length) * 100);

  const revisionCompletedItems = subjectRows.reduce((s, r) => s + r.completedExplainers, 0);
  const allDrafts = Object.values(drafts);
  const mainsEvaluated = allDrafts.filter(d => d.submitted && typeof d.automatedScorePct === 'number');
  const avgMainsPct =
    mainsEvaluated.length > 0
      ? Math.round(mainsEvaluated.reduce((s, d) => s + (d.automatedScorePct || 0), 0) / mainsEvaluated.length)
      : null;

  const totalBankSize = subjectRows.reduce((s, r) => s + r.totalBankMcqs, 0);
  const mcqCoveragePct = totalBankSize > 0 ? Math.min(100, Math.round((totalQuestionsAttempted / totalBankSize) * 100)) : 0;
  const overallPreparationPct = Math.round(mcqCoveragePct * 0.5 + subjectCompletionPct * 0.35 + Math.min(100, mainsEvaluated.length * 5) * 0.15);

  const weakSubjects = subjectRows
    .filter(r => r.accuracyPct !== null && r.accuracyPct < 60)
    .sort((a, b) => (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0));

  const pendingSubjects = subjectRows.filter(r => r.attemptedQuestions === 0 && r.completedExplainers === 0);

  return {
    overallPreparationPct,
    subjectCompletionPct,
    totalQuestionsAttempted,
    overallAccuracyPct,
    averageTestScorePct,
    totalCompletedTests: scoredCount,
    prelimsReadiness: classifyReadiness(overallAccuracyPct),
    mainsReadiness: classifyReadiness(avgMainsPct),
    isConsistent: scoredCount >= 2 && totalQuestionsAttempted >= 20,
    mainsDraftCount: allDrafts.length,
    mainsEvaluatedCount: mainsEvaluated.length,
    revisionCompletedItems,
    weakSubjects,
    pendingSubjects,
    subjectRows
  };
}

let cachedMains: MasterMainsItem[] | null = null;
export function getAllMasterMainsQuestions(): MasterMainsItem[] {
  if (cachedMains) return cachedMains;
  const groups: [number, string, string, CpcMainsQuestion[]][] = [
    [1, 'tn-cj-cpc', 'Code of Civil Procedure', CPC_MAINS_QUESTIONS],
    [2, 'tn-cj-constitution', 'Constitution of India', CONSTITUTION_MAINS_QUESTIONS],
    [3, 'tn-cj-evidence-bsa', 'Evidence Act / BSA', EVIDENCE_MAINS_QUESTIONS],
    [4, 'tn-cj-contract', 'Indian Contract Act', CONTRACT_MAINS_QUESTIONS],
    [5, 'tn-cj-tpa', 'Transfer of Property Act', TPA_MAINS_QUESTIONS],
    [6, 'tn-cj-sra', 'Specific Relief Act', SRA_MAINS_QUESTIONS],
    [7, 'tn-cj-limitation', 'Limitation Act', LIMITATION_MAINS_QUESTIONS],
    [8, 'tn-cj-ni-act', 'Negotiable Instruments Act', NI_MAINS_QUESTIONS],
    [9, 'tn-cj-ipc-bns', 'IPC / BNS 2023', BNS_MAINS_QUESTIONS],
    [10, 'tn-cj-crpc-bnss', 'CrPC / BNSS 2023', BNSS_MAINS_QUESTIONS],
    [11, 'tn-cj-criminal-minor', 'Criminal Minor Acts', CMA_MAINS_QUESTIONS],
    [12, 'tn-cj-rent-law', 'Tamil Nadu Tenancy Laws', TENANCY_MAINS_QUESTIONS],
    [13, 'tn-cj-family-law', 'Family Laws', FAMILY_MAINS_QUESTIONS],
    [14, 'tn-cj-gk', 'GK & Legal Current Affairs', GK_MAINS_QUESTIONS],
    [15, 'tn-cj-reasoning', 'Reasoning & Mental Ability', REASONING_MAINS_QUESTIONS]
  ];

  cachedMains = groups.flatMap(([num, subjId, subjTitle, list]) =>
    list.map(q => ({
      ...q,
      subjectNumber: num,
      subjectId: subjId,
      subjectTitle: subjTitle,
      classification: /problem|fact|hypothetical|decide|a files|x /i.test(q.question)
        ? 'Problem-Based'
        : q.marks >= 15
        ? 'Analytical / Essay'
        : 'Statutory & Case-Law',
      suggestedLength: q.marks >= 15 ? '300–450 words (structured headings)' : '200–300 words (concise issue + ratio)',
      commonMistakes: [
        'Omitting exact section/article numbers or failing to distinguish historical vs current 2023/2024 statutory provisions.',
        'Stating conclusions without framing issues or applying leading Supreme Court / Madras HC ratio.'
      ]
    }))
  );
  return cachedMains;
}

let cachedBareActs: MasterBareActItem[] | null = null;
export function getAllMasterBareActProvisions(): MasterBareActItem[] {
  if (cachedBareActs) return cachedBareActs;
  const groups: [number, string, string, CpcBareActProvision[]][] = [
    [1, 'tn-cj-cpc', 'CPC 1908', CPC_BARE_ACT_PROVISIONS],
    [2, 'tn-cj-constitution', 'Constitution', CONSTITUTION_BARE_ACT_PROVISIONS],
    [3, 'tn-cj-evidence-bsa', 'Evidence / BSA', EVIDENCE_BARE_ACT_PROVISIONS],
    [4, 'tn-cj-contract', 'Contract Act', CONTRACT_BARE_ACT_PROVISIONS],
    [5, 'tn-cj-tpa', 'TPA 1882', TPA_BARE_ACT_PROVISIONS],
    [6, 'tn-cj-sra', 'SRA 1963', SRA_BARE_ACT_PROVISIONS],
    [7, 'tn-cj-limitation', 'Limitation Act', LIMITATION_BARE_ACT_PROVISIONS],
    [8, 'tn-cj-ni-act', 'NI Act 1881', NI_BARE_ACT_PROVISIONS],
    [9, 'tn-cj-ipc-bns', 'IPC / BNS', BNS_BARE_ACT_PROVISIONS],
    [10, 'tn-cj-crpc-bnss', 'CrPC / BNSS', BNSS_BARE_ACT_PROVISIONS],
    [11, 'tn-cj-criminal-minor', 'Criminal Minor Acts', CMA_BARE_ACT_PROVISIONS],
    [12, 'tn-cj-rent-law', 'TN Tenancy 2017', TENANCY_BARE_ACT_PROVISIONS],
    [13, 'tn-cj-family-law', 'Family Laws', FAMILY_BARE_ACT_PROVISIONS],
    [14, 'tn-cj-gk', 'GK & Current Affairs', GK_BARE_ACT_PROVISIONS],
    [15, 'tn-cj-reasoning', 'Reasoning & Formulas', REASONING_BARE_ACT_PROVISIONS]
  ];

  cachedBareActs = groups.flatMap(([num, subjId, subjTitle, list]) =>
    list.map(p => ({
      ...p,
      subjectNumber: num,
      subjectId: subjId,
      subjectTitle: subjTitle,
      lawEra: /repeal|1960|ipc|crpc|iea|historical/i.test(`${p.number} ${p.heading} ${p.statuteVersion}`) ? 'Historical / Transitional' : 'Current'
    }))
  );
  return cachedBareActs;
}

let cachedCases: MasterCaseLawItem[] | null = null;
export function getAllMasterCaseLaws(): MasterCaseLawItem[] {
  if (cachedCases) return cachedCases;
  const groups: [number, string, string, CpcCaseLaw[]][] = [
    [1, 'tn-cj-cpc', 'CPC 1908', CPC_CASE_LAWS],
    [2, 'tn-cj-constitution', 'Constitution', CONSTITUTION_CASE_LAWS],
    [3, 'tn-cj-evidence-bsa', 'Evidence / BSA', EVIDENCE_CASE_LAWS],
    [4, 'tn-cj-contract', 'Contract Act', CONTRACT_CASE_LAWS],
    [5, 'tn-cj-tpa', 'TPA 1882', TPA_CASE_LAWS],
    [6, 'tn-cj-sra', 'SRA 1963', SRA_CASE_LAWS],
    [7, 'tn-cj-limitation', 'Limitation Act', LIMITATION_CASE_LAWS],
    [8, 'tn-cj-ni-act', 'NI Act 1881', NI_CASE_LAWS],
    [9, 'tn-cj-ipc-bns', 'IPC / BNS', BNS_CASE_LAWS],
    [10, 'tn-cj-crpc-bnss', 'CrPC / BNSS', BNSS_CASE_LAWS],
    [11, 'tn-cj-criminal-minor', 'Criminal Minor Acts', CMA_CASE_LAWS],
    [12, 'tn-cj-rent-law', 'TN Tenancy 2017', TENANCY_CASE_LAWS],
    [13, 'tn-cj-family-law', 'Family Laws', FAMILY_CASE_LAWS],
    [14, 'tn-cj-gk', 'GK & Current Affairs', GK_CASE_LAWS],
    [15, 'tn-cj-reasoning', 'Reasoning Strategies', REASONING_CASE_LAWS]
  ];

  cachedCases = groups.flatMap(([num, subjId, subjTitle, list]) =>
    list.map(c => ({
      ...c,
      subjectNumber: num,
      subjectId: subjId,
      subjectTitle: subjTitle,
      courtLevel: /madras/i.test(c.court)
        ? 'Madras High Court'
        : /supreme/i.test(c.court)
        ? 'Supreme Court'
        : 'Privy Council / Other'
    }))
  );
  return cachedCases;
}

export interface PyqTrendRow {
  subjectId: string;
  subjectTitle: string;
  questionCount: number;
  sharePct: number;
  papersAnalysed: number;
  yearsCovered: string;
  confidence: 'High' | 'Moderate' | 'Low';
  statutoryTransitionFlag: string | null;
}

export function computeExamTrends(): {
  papersAnalysed: number;
  totalQuestionsAnalysed: number;
  yearsCovered: string;
  rows: PyqTrendRow[];
} {
  const papersAnalysed = TN_CJ_EXAMS.length;
  const totalQuestionsAnalysed = TN_CJ_QUESTIONS.length;
  const years = Array.from(new Set(TN_CJ_EXAMS.map(e => e.year))).sort();
  const yearsCovered = years.length > 0 ? `${years[0]}–${years[years.length - 1]}` : 'Verified Bank';

  const countMap = new Map<string, number>();
  for (const q of TN_CJ_QUESTIONS) {
    countMap.set(q.subjectId, (countMap.get(q.subjectId) || 0) + 1);
  }

  const rows: PyqTrendRow[] = MASTER_15_SUBJECTS.map(meta => {
    const count = countMap.get(meta.subjectId) || 0;
    const sharePct = totalQuestionsAnalysed > 0 ? Number(((count / totalQuestionsAnalysed) * 100).toFixed(1)) : 0;
    const confidence: 'High' | 'Moderate' | 'Low' = count >= 80 ? 'High' : count >= 40 ? 'Moderate' : 'Low';
    const statutoryTransitionFlag =
      meta.subjectId === 'tn-cj-ipc-bns'
        ? 'IPC 1860 → BNS 2023 (w.e.f. 1 July 2024)'
        : meta.subjectId === 'tn-cj-crpc-bnss'
        ? 'CrPC 1973 → BNSS 2023 (w.e.f. 1 July 2024)'
        : meta.subjectId === 'tn-cj-evidence-bsa'
        ? 'IEA 1872 → BSA 2023 (w.e.f. 1 July 2024)'
        : meta.subjectId === 'tn-cj-rent-law'
        ? 'TN 1960 Rent Act → TNRRRLT Act 2017'
        : null;
    return {
      subjectId: meta.subjectId,
      subjectTitle: meta.title,
      questionCount: count,
      sharePct,
      papersAnalysed,
      yearsCovered,
      confidence,
      statutoryTransitionFlag
    };
  }).sort((a, b) => b.questionCount - a.questionCount);

  return { papersAnalysed, totalQuestionsAnalysed, yearsCovered, rows };
}

export function getMistakeMetaMap(): Record<string, MistakeMetaRecord> {
  return readJson<Record<string, MistakeMetaRecord>>(MISTAKE_META_KEY, {});
}

export function saveMistakeMeta(rec: MistakeMetaRecord): Record<string, MistakeMetaRecord> {
  const map = getMistakeMetaMap();
  map[rec.questionId] = rec;
  writeJson(MISTAKE_META_KEY, map);
  return map;
}

export function getPlannerDailyHours(): number {
  const val = readJson<number>(PLANNER_HOURS_KEY, 4);
  return Math.max(1, Math.min(12, Number(val) || 4));
}

export function setPlannerDailyHours(hours: number): number {
  const clamped = Math.max(1, Math.min(12, Math.round(hours)));
  writeJson(PLANNER_HOURS_KEY, clamped);
  return clamped;
}

export function getAdminConfig(): AdminExamConfig {
  return readJson<AdminExamConfig>(ADMIN_CONFIG_KEY, DEFAULT_ADMIN_CONFIG);
}

export function getAdminAuditLog(): AdminAuditEntry[] {
  return readJson<AdminAuditEntry[]>(ADMIN_AUDIT_KEY, []);
}

export function saveAdminConfig(config: AdminExamConfig, changeSummary: string): AdminAuditEntry[] {
  writeJson(ADMIN_CONFIG_KEY, config);
  const logs = getAdminAuditLog();
  const entry: AdminAuditEntry = {
    id: `aud-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor: 'Administrator',
    action: 'Updated Examination Pattern Configuration',
    details: changeSummary
  };
  const next = [entry, ...logs].slice(0, 50);
  writeJson(ADMIN_AUDIT_KEY, next);
  return next;
}

export function detectDuplicateQuestions(): { duplicateGroups: number; totalDuplicateItems: number; samples: string[] } {
  const seen = new Map<string, number>();
  const samples: string[] = [];
  for (const q of TN_CJ_QUESTIONS) {
    const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
    const next = (seen.get(norm) || 0) + 1;
    seen.set(norm, next);
    if (next === 2 && samples.length < 5) {
      samples.push(q.question.slice(0, 110));
    }
  }
  let duplicateGroups = 0;
  let totalDuplicateItems = 0;
  for (const count of seen.values()) {
    if (count > 1) {
      duplicateGroups += 1;
      totalDuplicateItems += count - 1;
    }
  }
  return { duplicateGroups, totalDuplicateItems, samples };
}

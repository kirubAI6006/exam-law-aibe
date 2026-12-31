import type { Question, Exam } from '../../types';
import { TN_CJ_SUBJECTS } from './subjects';

import cpcQuestions from './mcq-01-cpc.json';
import crpcBnssQuestions from './mcq-02-crpc-bnss.json';
import evidenceQuestions from './mcq-03-evidence-law.json';
import constitutionQuestions from './mcq-04-constitution.json';
import contractQuestions from './mcq-05-contract-act.json';
import tpaQuestions from './mcq-06-transfer-of-property-act.json';
import sraQuestions from './mcq-07-specific-relief-act.json';
import niActQuestions from './mcq-08-negotiable-instruments-act.json';
import rentLawQuestions from './mcq-09-tamil-nadu-rent-law.json';
import criminalMinorQuestions from './mcq-10-criminal-minor-acts.json';
import limitationQuestions from './mcq-11-limitation-act.json';
import gkQuestions from './mcq-12-general-knowledge.json';
import reasoningQuestions from './mcq-13-reasoning-mental-ability.json';

export { TN_CJ_SUBJECTS };

export const TN_CJ_SUBJECT_FILES: Record<string, Question[]> = {
  'tn-cj-cpc': cpcQuestions as Question[],
  'tn-cj-crpc-bnss': crpcBnssQuestions as Question[],
  'tn-cj-evidence': evidenceQuestions as Question[],
  'tn-cj-constitution': constitutionQuestions as Question[],
  'tn-cj-contract': contractQuestions as Question[],
  'tn-cj-tpa': tpaQuestions as Question[],
  'tn-cj-sra': sraQuestions as Question[],
  'tn-cj-ni-act': niActQuestions as Question[],
  'tn-cj-rent-law': rentLawQuestions as Question[],
  'tn-cj-criminal-minor': criminalMinorQuestions as Question[],
  'tn-cj-limitation': limitationQuestions as Question[],
  'tn-cj-gk': gkQuestions as Question[],
  'tn-cj-reasoning': reasoningQuestions as Question[],
};

export const TN_CJ_QUESTIONS: Question[] = Object.values(TN_CJ_SUBJECT_FILES).flat();

// Build per-set Exam definitions preserving all 14 source JSON sets
const examGroups = new Map<string, Question[]>();
for (const q of TN_CJ_QUESTIONS) {
  const existing = examGroups.get(q.examId) || [];
  existing.push(q);
  examGroups.set(q.examId, existing);
}

export const TN_CJ_EXAMS: Exam[] = Array.from(examGroups.entries()).map(([examId, qs]) => {
  const first = qs[0];
  const durationMinutes = qs.length >= 100 ? 120 : Math.max(25, Math.ceil(qs.length * 1.5));
  return {
    id: examId,
    name: first.examName,
    year: first.year,
    set: first.set,
    examTrack: 'tn-civil-judge',
    subjectId: first.subjectId,
    questionIds: qs.map(q => q.id),
    durationMinutes,
    totalQuestions: qs.length,
    scorableQuestions: qs.length,
    withdrawnQuestions: 0,
    marksPerQuestion: 1,
    negativeMarking: true,
    passPercentage: 40,
    verificationNote: 'Practice & PYQ-Pattern Bank (Editorial Review Required)'
  };
});

export const TN_CJ_METADATA = {
  packageName: 'TN Civil Judge Preliminary Practice & PYQ Bank',
  stage: 'Preliminary',
  totalSourceFiles: 14,
  totalQuestions: TN_CJ_QUESTIONS.length,
  totalSubjects: TN_CJ_SUBJECTS.length,
  knownGaps: [
    'Dedicated IPC/BNS question set pending addition.',
    'CPC (20Q) and CrPC/BNSS (20Q) sets scheduled for expansion.',
    'Practice bank under editorial verification; cross-check against official Bare Acts.'
  ]
};

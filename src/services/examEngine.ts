import type { Question, Answer, ExamResult, Subject, Exam, OptionKey, ExamTrack, MockQuestionCount } from '../types';
import { QUESTIONS_BANK } from '../data/questions';
import { OFFICIAL_EXAMS } from '../data/exams';
import { OFFICIAL_SUBJECTS } from '../data/subjects';
import { TN_CJ_QUESTIONS, TN_CJ_EXAMS, TN_CJ_SUBJECTS } from '../data/tnpsc-civil-judge-pyq';

const ALL_QUESTIONS: Question[] = [...QUESTIONS_BANK, ...TN_CJ_QUESTIONS];
const ALL_EXAMS: Exam[] = [...OFFICIAL_EXAMS, ...TN_CJ_EXAMS];

function getBankByTrack(track?: ExamTrack): Question[] {
  if (track === 'tn-civil-judge') return TN_CJ_QUESTIONS;
  return QUESTIONS_BANK;
}

export const ExamEngine = {
  // Query Helpers according to Section 4
  getAllExams(track?: ExamTrack): Exam[] {
    if (track === 'tn-civil-judge') return TN_CJ_EXAMS;
    return OFFICIAL_EXAMS;
  },

  getExamById(id: string): Exam | undefined {
    return ALL_EXAMS.find(e => e.id === id);
  },

  getQuestionsByIds(ids: string[]): Question[] {
    const questionMap = new Map<string, Question>();
    ALL_QUESTIONS.forEach(q => questionMap.set(q.id, q));
    return ids.map(id => questionMap.get(id)).filter((q): q is Question => Boolean(q));
  },

  getQuestionsByExam(examId: string): Question[] {
    return ALL_QUESTIONS.filter(q => q.examId === examId);
  },

  getQuestionsBySubject(subjectId: string, limit?: number, track?: ExamTrack): Question[] {
    const pool = track ? getBankByTrack(track) : ALL_QUESTIONS;
    const filtered = pool.filter(q => q.subjectId === subjectId);
    if (limit && limit > 0) {
      return filtered.slice(0, limit);
    }
    return filtered;
  },

  getQuestionsByTopic(topicId: string): Question[] {
    return ALL_QUESTIONS.filter(q => q.topicId === topicId);
  },

  getQuestionsByQuestionType(type: string): Question[] {
    return ALL_QUESTIONS.filter(q => q.questionType?.toLowerCase() === type.toLowerCase());
  },

  getQuestionById(id: string): Question | undefined {
    return ALL_QUESTIONS.find(q => q.id === id);
  },

  getWithdrawnQuestions(examId?: string): Question[] {
    return QUESTIONS_BANK.filter(q => {
      const isWithdrawn = q.status === 'withdrawn' || q.scorable === false;
      return examId ? isWithdrawn && q.examId === examId : isWithdrawn;
    });
  },

  getAvailableSubjects(track?: ExamTrack): Subject[] {
    if (track === 'tn-civil-judge') return TN_CJ_SUBJECTS;
    return OFFICIAL_SUBJECTS;
  },

  // Multiple-answer checker helper
  isAnswerCorrect(userAns: Answer, officialAns: OptionKey | OptionKey[] | null): boolean {
    if (!officialAns || !userAns) return false;

    if (Array.isArray(officialAns)) {
      if (Array.isArray(userAns)) {
        if (userAns.length !== officialAns.length) return false;
        return userAns.every(a => officialAns.includes(a));
      } else {
        // If official answer accepted multiple options (e.g. A or C) or user picked one valid
        return officialAns.includes(userAns as OptionKey);
      }
    } else {
      if (Array.isArray(userAns)) {
        return userAns.length === 1 && userAns[0] === officialAns;
      }
      return userAns === officialAns;
    }
  },

  // Scoring engine adhering strictly to Section 5: Withdrawn questions must NOT be counted in score or unanswered
  // AIBE default: negativeMarkPerWrong = 0. TN Civil Judge supports negative marking (e.g. 0.25 per wrong).
  calculateResult(
    questionIds: string[],
    answers: Record<string, Answer>,
    passPercentage: number = 45,
    negativeMarkPerWrong: number = 0
  ): ExamResult {
    const questions = this.getQuestionsByIds(questionIds);
    const total = questions.length;
    let withdrawn = 0;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach(q => {
      // Check if withdrawn
      if (q.status === 'withdrawn' || q.scorable === false) {
        withdrawn += 1;
        return; // Withdrawn questions are excluded from scoring and unanswered count
      }

      const selected = answers[q.id];
      if (!selected || (Array.isArray(selected) && selected.length === 0)) {
        unanswered += 1;
      } else if (this.isAnswerCorrect(selected, q.correctAnswer)) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const scorableTotal = total - withdrawn;
    const attempted = correct + wrong;
    const rawScore = correct;
    const negativeMarks = negativeMarkPerWrong > 0
      ? Number((wrong * negativeMarkPerWrong).toFixed(2))
      : 0;
    const score = negativeMarkPerWrong > 0
      ? Number(Math.max(0, rawScore - negativeMarks).toFixed(2))
      : rawScore;
    const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;
    const completionRate = scorableTotal > 0 ? (attempted / scorableTotal) * 100 : 0;
    const scorePercentage = scorableTotal > 0 ? (score / scorableTotal) * 100 : 0;
    const passed = scorePercentage >= passPercentage;

    return {
      total,
      scorableTotal,
      withdrawn,
      attempted,
      correct,
      wrong,
      unanswered,
      score,
      rawScore,
      negativeMarks,
      negativeMarkPerWrong,
      accuracy,
      completionRate,
      passed
    };
  },

  shuffle<T>(items: T[]): T[] {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  generateOptionOrders(questionIds: string[]): Record<string, OptionKey[]> {
    const orders: Record<string, OptionKey[]> = {};
    for (const id of questionIds) {
      orders[id] = this.shuffle<OptionKey>(['A', 'B', 'C', 'D']);
    }
    return orders;
  },

  getPerformanceBreakdown(
    questions: Question[],
    answers: Record<string, Answer>
  ): {
    bySubject: { name: string; total: number; attempted: number; correct: number; wrong: number; accuracy: number }[];
    byTopic: { subject: string; topic: string; total: number; attempted: number; correct: number; wrong: number; accuracy: number }[];
  } {
    const subjectMap = new Map<string, { name: string; total: number; attempted: number; correct: number; wrong: number }>();
    const topicMap = new Map<string, { subject: string; topic: string; total: number; attempted: number; correct: number; wrong: number }>();

    for (const q of questions) {
      if (q.status === 'withdrawn' || q.scorable === false) continue;

      const subjName = q.subjectName || q.subjectId;
      const subjEntry = subjectMap.get(subjName) || { name: subjName, total: 0, attempted: 0, correct: 0, wrong: 0 };
      subjEntry.total += 1;

      const selected = answers[q.id];
      const isUnanswered = !selected || (Array.isArray(selected) && selected.length === 0);
      const isCorrect = !isUnanswered && this.isAnswerCorrect(selected, q.correctAnswer);

      if (!isUnanswered) {
        subjEntry.attempted += 1;
        if (isCorrect) subjEntry.correct += 1;
        else subjEntry.wrong += 1;
      }
      subjectMap.set(subjName, subjEntry);

      if (q.topicId) {
        const tKey = `${subjName}::${q.topicId}`;
        const tEntry = topicMap.get(tKey) || { subject: subjName, topic: q.topicId, total: 0, attempted: 0, correct: 0, wrong: 0 };
        tEntry.total += 1;
        if (!isUnanswered) {
          tEntry.attempted += 1;
          if (isCorrect) tEntry.correct += 1;
          else tEntry.wrong += 1;
        }
        topicMap.set(tKey, tEntry);
      }
    }

    const bySubject = Array.from(subjectMap.values()).map(s => ({
      ...s,
      accuracy: s.attempted > 0 ? (s.correct / s.attempted) * 100 : 0
    }));

    const byTopic = Array.from(topicMap.values()).map(t => ({
      ...t,
      accuracy: t.attempted > 0 ? (t.correct / t.attempted) * 100 : 0
    }));

    return { bySubject, byTopic };
  },

  generateMock(
    subjects: Subject[],
    requestedCount: MockQuestionCount,
    selectedSubjectIds?: string[],
    options?: {
      track?: ExamTrack;
      difficulty?: string;
      deduplicate?: boolean;
    }
  ): Question[] {
    const eligibleSubjects = selectedSubjectIds && selectedSubjectIds.length > 0
      ? subjects.filter(s => selectedSubjectIds.includes(s.id))
      : subjects;

    const pool = options?.track ? getBankByTrack(options.track) : ALL_QUESTIONS;

    let availablePool = pool.filter(q =>
      (q.status !== 'withdrawn') && eligibleSubjects.some(s => s.id === q.subjectId)
    );

    if (options?.difficulty && options.difficulty !== 'all') {
      availablePool = availablePool.filter(
        q => (q.difficulty || '').toLowerCase() === options.difficulty!.toLowerCase()
      );
    }

    // Shuffle pool with unbiased Fisher-Yates
    const shuffled = this.shuffle(availablePool);

    // Deduplicate by normalized question text (prevents repeated questions across sets in same mock)
    const shouldDedupe = options?.deduplicate !== false;
    if (!shouldDedupe) {
      return shuffled.slice(0, Math.min(requestedCount, shuffled.length));
    }

    const seenTexts = new Set<string>();
    const unique: Question[] = [];
    for (const q of shuffled) {
      const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
      if (!seenTexts.has(norm)) {
        seenTexts.add(norm);
        unique.push(q);
        if (unique.length >= requestedCount) break;
      }
    }
    return unique;
  },

  getSubjectAccuracy(
    subjectId: string,
    attempts: { questionIds: string[]; answers: Record<string, Answer> }[]
  ): { totalAttempted: number; correct: number; percentage: number } {
    let totalAttempted = 0;
    let correct = 0;

    const subjectQuestions = new Set(
      ALL_QUESTIONS.filter(q => q.subjectId === subjectId && q.status !== 'withdrawn').map(q => q.id)
    );
    const questionMap = new Map<string, Question>();
    ALL_QUESTIONS.forEach(q => questionMap.set(q.id, q));

    attempts.forEach(att => {
      att.questionIds.forEach(qid => {
        if (subjectQuestions.has(qid)) {
          const ans = att.answers[qid];
          const q = questionMap.get(qid);
          if (ans && q) {
            totalAttempted += 1;
            if (this.isAnswerCorrect(ans, q.correctAnswer)) {
              correct += 1;
            }
          }
        }
      });
    });

    const percentage = totalAttempted > 0 ? (correct / totalAttempted) * 100 : 0;
    return { totalAttempted, correct, percentage };
  }
};

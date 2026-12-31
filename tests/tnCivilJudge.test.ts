import { describe, it, expect } from 'vitest';
import { TN_CJ_QUESTIONS, TN_CJ_SUBJECTS, TN_CJ_EXAMS } from '../src/data/tnpsc-civil-judge-pyq';
import { ExamEngine } from '../src/services/examEngine';

describe('TN Civil Judge (TNPSC) Question Bank & Engine', () => {
  it('loads all 1,240 normalized questions across 13 subjects and 14 sets', () => {
    expect(TN_CJ_QUESTIONS.length).toBe(1240);
    expect(TN_CJ_SUBJECTS.length).toBe(13);
    expect(TN_CJ_EXAMS.length).toBe(14);
  });

  it('preserves unique IDs, A-D options, optionAnalysis, verificationStatus, and source traceability', () => {
    const ids = new Set<string>();
    const subjectIds = new Set(TN_CJ_SUBJECTS.map(s => s.id));
    let withOptionAnalysis = 0;

    for (const q of TN_CJ_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(subjectIds.has(q.subjectId)).toBe(true);
      expect(q.options.A.trim().length).toBeGreaterThan(0);
      expect(q.options.B.trim().length).toBeGreaterThan(0);
      expect(q.options.C.trim().length).toBeGreaterThan(0);
      expect(q.options.D.trim().length).toBeGreaterThan(0);
      expect(['A', 'B', 'C', 'D']).toContain(q.correctAnswer);
      expect(q.sourceFile).toBeTruthy();
      expect(q.sourceQuestionId).toBeTruthy();
      expect(q.verificationStatus).toBeTruthy();
      if (q.optionAnalysis) withOptionAnalysis += 1;
    }

    expect(withOptionAnalysis).toBeGreaterThan(1000);
  });

  it('retrieves TN Civil Judge questions by subject via ExamEngine', () => {
    const cpc = ExamEngine.getQuestionsBySubject('tn-cj-cpc', undefined, 'tn-civil-judge');
    expect(cpc.length).toBe(20);

    const limitation = ExamEngine.getQuestionsBySubject('tn-cj-limitation', undefined, 'tn-civil-judge');
    expect(limitation.length).toBe(200);
  });

  it('supports 10, 20, 25, 50, and 100-question deduplicated mocks with difficulty filter', () => {
    for (const count of [10, 20, 25, 50, 100] as const) {
      const mock = ExamEngine.generateMock(TN_CJ_SUBJECTS, count, undefined, {
        track: 'tn-civil-judge',
        deduplicate: true
      });
      expect(mock.length).toBe(count);
      const normalizedTexts = new Set(mock.map(q => q.question.trim().toLowerCase().replace(/\s+/g, ' ')));
      expect(normalizedTexts.size).toBe(count);
    }

    for (const diff of ['Easy', 'Moderate', 'Difficult'] as const) {
      const filtered = ExamEngine.generateMock(TN_CJ_SUBJECTS, 20, undefined, {
        track: 'tn-civil-judge',
        difficulty: diff,
        deduplicate: true
      });
      expect(filtered.length).toBe(20);
      expect(filtered.every(q => q.difficulty === diff)).toBe(true);
    }
  });

  it('generates valid A-D option shuffle permutations per question', () => {
    const sampleIds = TN_CJ_QUESTIONS.slice(0, 10).map(q => q.id);
    const orders = ExamEngine.generateOptionOrders(sampleIds);

    for (const id of sampleIds) {
      expect(orders[id]).toHaveLength(4);
      expect([...orders[id]].sort()).toEqual(['A', 'B', 'C', 'D']);
    }
  });

  it('calculates negative marking (-0.25) for TN Civil Judge without affecting AIBE default scoring', () => {
    const sample = TN_CJ_QUESTIONS.slice(0, 10);
    const answers: Record<string, 'A' | 'B' | 'C' | 'D'> = {};
    sample.forEach((q, idx) => {
      if (idx < 6) {
        answers[q.id] = q.correctAnswer as 'A' | 'B' | 'C' | 'D';
      } else if (idx < 8) {
        answers[q.id] = q.correctAnswer === 'A' ? 'B' : 'A';
      }
    });

    // TN Civil Judge with -0.25 negative marking: 6 correct, 2 wrong -> 6 - 0.5 = 5.5
    const cjResult = ExamEngine.calculateResult(sample.map(q => q.id), answers, 40, 0.25);
    expect(cjResult.total).toBe(10);
    expect(cjResult.correct).toBe(6);
    expect(cjResult.wrong).toBe(2);
    expect(cjResult.unanswered).toBe(2);
    expect(cjResult.rawScore).toBe(6);
    expect(cjResult.negativeMarks).toBe(0.5);
    expect(cjResult.score).toBe(5.5);
    expect(cjResult.passed).toBe(true);

    // Default (AIBE) scoring remains 0 negative marking
    const defaultResult = ExamEngine.calculateResult(sample.map(q => q.id), answers);
    expect(defaultResult.negativeMarks).toBe(0);
    expect(defaultResult.score).toBe(6);
  });

  it('computes subject-wise and topic-wise performance breakdown', () => {
    const sample = TN_CJ_QUESTIONS.slice(0, 5);
    const answers: Record<string, 'A' | 'B' | 'C' | 'D'> = {};
    sample.forEach((q, idx) => {
      answers[q.id] = idx < 3
        ? (q.correctAnswer as 'A' | 'B' | 'C' | 'D')
        : (q.correctAnswer === 'A' ? 'B' : 'A');
    });

    const breakdown = ExamEngine.getPerformanceBreakdown(sample, answers);
    expect(breakdown.bySubject.length).toBeGreaterThan(0);
    expect(breakdown.bySubject[0].correct).toBe(3);
    expect(breakdown.bySubject[0].wrong).toBe(2);
    expect(breakdown.byTopic.length).toBeGreaterThan(0);
  });
});

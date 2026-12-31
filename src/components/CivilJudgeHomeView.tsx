import React, { useMemo } from 'react';
import type { Subject, Exam, Question, ExamTrack, MockQuestionCount } from '../types';
import { TN_CJ_METADATA } from '../data/tnpsc-civil-judge-pyq';
import {
  Gavel,
  ArrowRight,
  Sparkles,
  FileText,
  Layers,
  Search,
  AlertCircle,
  Play,
  BookOpen,
  RotateCcw,
  PenTool,
  Scale,
  HelpCircle
} from 'lucide-react';

interface CivilJudgeHomeViewProps {
  subjects: Subject[];
  exams: Exam[];
  questions: Question[];
  onNavigate: (tab: string, initialTabSub?: string) => void;
  onSelectTrack: (track: ExamTrack) => void;
  onStartExam: (exam: Exam) => void;
  onStartSubjectPractice: (subjectId: string, limit?: number) => void;
  onStartMock: (count: MockQuestionCount, selectedSubjectIds?: string[], difficulty?: string) => void;
  onPracticeMistakes: () => void;
  mistakesCount: number;
}

export const CivilJudgeHomeView: React.FC<CivilJudgeHomeViewProps> = ({
  subjects,
  exams,
  questions,
  onNavigate,
  onSelectTrack,
  onStartExam,
  onStartSubjectPractice,
  onStartMock,
  onPracticeMistakes,
  mistakesCount
}) => {
  const questionCountBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    questions.forEach(q => {
      map[q.subjectId] = (map[q.subjectId] || 0) + 1;
    });
    return map;
  }, [questions]);

  const difficultyCounts = useMemo(() => {
    const counts = { Easy: 0, Moderate: 0, Difficult: 0 };
    questions.forEach(q => {
      if (q.difficulty === 'Easy') counts.Easy += 1;
      else if (q.difficulty === 'Difficult') counts.Difficult += 1;
      else counts.Moderate += 1;
    });
    return counts;
  }, [questions]);

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-6 sm:space-y-10 font-sans">
      {/* Master Hero Section */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 sm:p-10 shadow-[0_2px_12px_rgba(26,54,93,0.04)] space-y-5 sm:space-y-6">
        <div className="max-w-4xl space-y-3.5 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A365D]/5 border border-[#1A365D]/15 text-[#1A365D] text-[11px] sm:text-xs font-mono font-medium">
            <Gavel className="w-3.5 h-3.5 text-[#C05621] shrink-0" />
            <span>Tamil Nadu Judicial Service · TNPSC Prelims</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#1A365D] leading-[1.15]">
            Civil Judge (TN)
            <span className="block text-base sm:text-2xl font-serif font-normal text-[#C05621] mt-1.5">
              Subject-Wise Question Bank & Preliminary Mock Engine
            </span>
          </h1>

          <p className="text-xs sm:text-base text-[#4A5568] font-serif leading-relaxed max-w-3xl">
            Complete Civil Judge preparation: 1,240 Preliminary MCQs across 13 subjects, 10 Judgment Writing models, 11 English Grammar & Writing modules, 10 Legal Essays, and 933 Landmark Judgements.
          </p>

          {/* 5 Core Study Categories Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="p-3 rounded-xl bg-[#1A365D] text-white text-left hover:bg-[#2B6CB0] transition-colors shadow-xs"
            >
              <div className="flex items-center justify-between">
                <Sparkles className="w-4 h-4 text-[#D69E2E]" />
                <span className="text-[10px] font-mono bg-white/15 px-1.5 py-0.2 rounded">1,240 Qs</span>
              </div>
              <span className="block font-serif font-bold text-xs sm:text-sm mt-2">MCQ Practice</span>
              <span className="block text-[10px] text-slate-200 mt-0.5">Prelims Mocks & Sets</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('writing', 'judgment-writing')}
              className="p-3 rounded-xl bg-[#FAF8F5] hover:bg-white border border-[#E8E2DA] hover:border-[#1A365D]/40 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <Gavel className="w-4 h-4 text-[#C05621]" />
                <span className="text-[10px] font-mono text-[#718096]">10 Models</span>
              </div>
              <span className="block font-serif font-bold text-xs sm:text-sm text-[#1A365D] mt-2">Judgment Writing</span>
              <span className="block text-[10px] text-[#718096] mt-0.5">Criminal & Civil Suits</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('writing', 'english-writing')}
              className="p-3 rounded-xl bg-[#FAF8F5] hover:bg-white border border-[#E8E2DA] hover:border-[#1A365D]/40 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <BookOpen className="w-4 h-4 text-[#2B6CB0]" />
                <span className="text-[10px] font-mono text-[#718096]">11 Modules</span>
              </div>
              <span className="block font-serif font-bold text-xs sm:text-sm text-[#1A365D] mt-2">English Writing</span>
              <span className="block text-[10px] text-[#718096] mt-0.5">Grammar, Voices & Vocab</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('writing', 'essay')}
              className="p-3 rounded-xl bg-[#FAF8F5] hover:bg-white border border-[#E8E2DA] hover:border-[#1A365D]/40 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <PenTool className="w-4 h-4 text-[#22543D]" />
                <span className="text-[10px] font-mono text-[#718096]">10 Essays</span>
              </div>
              <span className="block font-serif font-bold text-xs sm:text-sm text-[#1A365D] mt-2">Essay Writing</span>
              <span className="block text-[10px] text-[#718096] mt-0.5">Constitutional & Legal</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('judgements')}
              className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-[#FAF8F5] hover:bg-white border border-[#E8E2DA] hover:border-[#1A365D]/40 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <Scale className="w-4 h-4 text-[#1A365D]" />
                <span className="text-[10px] font-mono text-[#718096]">933 Cases</span>
              </div>
              <span className="block font-serif font-bold text-xs sm:text-sm text-[#1A365D] mt-2">Landmark Cases</span>
              <span className="block text-[10px] text-[#718096] mt-0.5">17 Laws · 5 Categories</span>
            </button>
          </div>

          {/* Dual Quick Hub: Subject-Wise Practice + PYQ/Practice Sets */}
          <div className="pt-2 space-y-4">
            {/* Section A: Subject-Wise Quick Launch */}
            <div className="space-y-2.5 p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#1A365D] uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#1A365D]" />
                  <span>Subject-Wise Question Bank ({subjects.length} Subjects):</span>
                </span>
                <button
                  onClick={() => onNavigate('subjects')}
                  className="text-xs font-semibold text-[#C05621] hover:underline flex items-center gap-1 font-mono"
                >
                  <span>All Subjects</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {subjects.map(sub => {
                  const count = questionCountBySubject[sub.id] || 0;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#1A365D] hover:text-white text-[#1A365D] text-xs font-medium border border-[#CBD5E1] transition-all flex items-center gap-1.5 group"
                      title={`${sub.name} — Practice 25Q (${count} total)`}
                    >
                      <span>{sub.shortName || sub.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#FAF8F5] text-[#4A5568] group-hover:bg-white/20 group-hover:text-white">
                        {count}Q
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section B: Question Sets & Instant Mock Launch */}
            <div className="space-y-2.5 p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#1A365D] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#C05621]" />
                  <span>Quick Mock Tests & PYQ Sets ({exams.length} Sets):</span>
                </span>
                <button
                  onClick={() => onNavigate('papers')}
                  className="text-xs font-semibold text-[#C05621] hover:underline flex items-center gap-1 font-mono"
                >
                  <span>View All 14 Sets</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onStartMock(100)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1A365D] hover:bg-[#2B6CB0] text-white font-mono text-xs font-bold shadow-xs flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-[#D69E2E]" />
                  <span>100Q Prelims Mock</span>
                </button>
                {([50, 25, 20, 10] as const).map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => onStartMock(cnt)}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#1A365D] hover:text-white text-[#1A365D] font-mono text-xs font-bold border border-[#CBD5E1] transition-colors"
                  >
                    {cnt}Q Mock
                  </button>
                ))}
                <button
                  onClick={() => onStartMock(25, undefined, 'Difficult')}
                  className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-[#C05621] hover:text-white text-[#C05621] font-mono text-xs font-bold border border-amber-200 transition-colors"
                >
                  25Q Difficult ({difficultyCounts.Difficult})
                </button>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => onNavigate('mock')}
              className="px-4 py-2.5 rounded-xl bg-[#1A365D] hover:bg-[#2B6CB0] text-white font-medium text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D69E2E] shrink-0" />
              <span>Mock Builder</span>
            </button>
            <button
              onClick={() => onNavigate('papers')}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#1A365D] font-medium text-xs border border-[#E8E2DA] transition-colors flex items-center justify-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C05621] shrink-0" />
              <span>14 Question Sets</span>
            </button>
            <button
              onClick={() => onNavigate('help')}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#1A365D] font-medium text-xs border border-[#E8E2DA] transition-colors flex items-center justify-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#22543D] shrink-0" />
              <span>Help & Guide</span>
            </button>
            <button
              onClick={() => onNavigate('search')}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#1A365D] font-medium text-xs border border-[#E8E2DA] transition-colors flex items-center justify-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5 text-[#2B6CB0] shrink-0" />
              <span>Search Bank</span>
            </button>
            {mistakesCount > 0 && (
              <button
                onClick={onPracticeMistakes}
                className="px-4 py-2.5 rounded-xl bg-[#C05621] hover:bg-[#9C4221] text-white font-medium text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Mistakes ({mistakesCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Data Counter Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E8E2DA]">
          <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#1A365D]">
              {questions.length.toLocaleString()}
            </span>
            <span className="text-xs text-[#718096] mt-0.5 block">Total Practice MCQs</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#1A365D]">
              {subjects.length}
            </span>
            <span className="text-xs text-[#718096] mt-0.5 block">TN Civil Judge Subjects</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#1A365D]">
              {exams.length}
            </span>
            <span className="text-xs text-[#718096] mt-0.5 block">Structured Question Sets</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA]">
            <span className="block text-lg sm:text-xl font-mono font-bold text-[#22543D] pt-1">
              {difficultyCounts.Easy}E · {difficultyCounts.Moderate}M · {difficultyCounts.Difficult}D
            </span>
            <span className="text-xs text-[#718096] mt-1 block">Difficulty Distribution</span>
          </div>
        </div>
      </div>

      {/* Subject-Wise Practice Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1A365D]">
              Subject-Wise Practice Modules
            </h2>
            <p className="text-xs text-[#718096] mt-0.5">
              Organized directly from <code className="font-mono text-[#C05621]">tnpsc-civil-judge-pyq</code> subject JSON packs
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map(sub => {
            const count = questionCountBySubject[sub.id] || 0;
            const matchingExams = exams.filter(e => e.subjectId === sub.id);
            return (
              <div
                key={sub.id}
                className="bg-white rounded-xl border border-[#E8E2DA] p-5 flex flex-col justify-between gap-4 hover:border-[#1A365D]/40 hover:shadow-sm transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF8F5] text-[#4A5568] border border-[#E8E2DA]">
                      {sub.category || 'TN Civil Judge'}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#1A365D] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {count} Qs
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#1A365D] leading-snug">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    {sub.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0ECE6] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-[#1A365D] hover:bg-[#2B6CB0] text-white text-xs font-medium transition-colors"
                  >
                    Practice {Math.min(25, count)}Q
                  </button>
                  {matchingExams.length === 1 ? (
                    <button
                      onClick={() => onStartExam(matchingExams[0])}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] text-[#1A365D] text-xs font-medium border border-[#E8E2DA] transition-colors"
                    >
                      Full Set ({count}Q)
                    </button>
                  ) : (
                    <button
                      onClick={() => onStartSubjectPractice(sub.id)}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] text-[#1A365D] text-xs font-medium border border-[#E8E2DA] transition-colors"
                    >
                      All {count}Q ({matchingExams.length} Sets)
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Status & Coverage Note */}
      <div className="bg-amber-50/70 rounded-xl border border-amber-200 p-4 sm:p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#C05621] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-[#4A5568]">
          <p className="font-bold text-[#1A365D]">
            Practice Content & Editorial Verification Notice
          </p>
          <p>
            This TN Civil Judge module contains <strong>{TN_CJ_METADATA.totalQuestions}</strong> structured practice questions from 14 JSON packs. Mock generation automatically deduplicates repeated questions across sets.
          </p>
          <ul className="list-disc pl-4 space-y-0.5 pt-1 text-[11px] text-[#5F6368]">
            {TN_CJ_METADATA.knownGaps.map((gap, i) => (
              <li key={i}>{gap}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

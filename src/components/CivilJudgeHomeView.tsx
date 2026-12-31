import React, { useMemo, useState } from 'react';
import type { Subject, Exam, Question, ExamTrack, MockQuestionCount } from '../types';
import { TN_CJ_METADATA } from '../data/tnpsc-civil-judge-pyq';
import {
  Gavel,
  Scale,
  ArrowRight,
  Sparkles,
  FileText,
  BookOpen,
  RotateCcw,
  PenTool,
  HelpCircle,
  LayoutGrid,
  List,
  AlertCircle,
  Compass
} from 'lucide-react';

interface CivilJudgeHomeViewProps {
  subjects: Subject[];
  exams: Exam[];
  questions: Question[];
  onNavigate: (tab: string, initialTabSub?: string) => void;
  onSelectTrack?: (track: ExamTrack) => void;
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
  onStartExam,
  onStartSubjectPractice,
  onStartMock,
  onPracticeMistakes,
  mistakesCount
}) => {
  const [syllabusView, setSyllabusView] = useState<'card' | 'list'>('card');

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
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-10 sm:space-y-14 font-sans">
      {/* 1. Master Hero Section (Cloned from AIBE HomeView in Green & Yellow Palette) */}
      <div className="bg-white rounded-2xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-6 sm:p-12 shadow-sm relative overflow-hidden">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#166534] bg-[#E6F4EA] px-2 py-0.5 rounded border border-[#166534]/20">
              01 · TNPSC JUDICIARY
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] text-xs font-mono font-semibold border border-[#F59E0B]/30">
              <Gavel className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Tamil Nadu Civil Judge Prep • Free & Offline Capable</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#202124] leading-[1.15]">
            Civil Judge (TN) Preparation
            <span className="block text-xl sm:text-2xl font-serif font-normal text-[#166534] mt-2">
              Prepare Smarter. Master Prelims & Mains.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-[#5F6368] font-serif leading-relaxed max-w-2xl">
            A focused environment to practice 1,240 TNPSC Civil Judge Preliminary MCQs across 13 subjects, master Judgment, English & Essay Writing, and revise 933 Landmark Judgements.
          </p>

          {/* Dual Navigation Hub: Section A (Mock & Question Sets) & Section B (Subjects, Writing & Cases) */}
          <div className="pt-2 space-y-4">
            {/* Section A: Quick Mock Tests & 14 Question Sets */}
            <div className="space-y-2.5 p-4 rounded-xl bg-[#F8F9FA] border border-[#DADCE0]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#202124] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#166534]" />
                  <span>Quick Mocks & Question Sets ({exams.length} Sets):</span>
                </span>
                <button
                  onClick={() => onNavigate('papers')}
                  className="text-xs font-semibold text-[#166534] hover:underline flex items-center gap-1 font-mono shrink-0"
                >
                  <span>View All Sets</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => onStartMock(100)}
                  className="px-2.5 py-1.5 rounded-lg font-mono text-xs transition-all border bg-[#166534] text-white font-bold border-[#166534] shadow-xs hover:bg-[#14532D]"
                >
                  100Q Prelims Mock
                </button>
                {([50, 25, 20, 10] as const).map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => onStartMock(cnt)}
                    className="px-2.5 py-1.5 rounded-lg font-mono text-xs transition-all border bg-[#FEF7E0] hover:bg-[#FBBC05] text-[#92400E] hover:text-[#202124] font-bold border-[#F59E0B]/40"
                  >
                    {cnt}Q Mock
                  </button>
                ))}
                <button
                  onClick={() => onStartMock(25, undefined, 'Difficult')}
                  className="px-2.5 py-1.5 rounded-lg font-mono text-xs transition-all border bg-[#E6F4EA] hover:bg-[#166534] text-[#166534] hover:text-white font-bold border-[#166534]/30"
                >
                  Difficult ({difficultyCounts.Difficult})
                </button>
                {exams.slice(0, 6).map(ex => (
                  <button
                    key={ex.id}
                    onClick={() => onStartExam(ex)}
                    className="px-2.5 py-1.5 rounded-lg font-mono text-xs transition-all border bg-white hover:bg-[#E6F4EA] text-[#202124] font-medium border-[#DADCE0]"
                    title={`${ex.name} - ${ex.totalQuestions} Questions`}
                  >
                    {ex.name.replace(/^TN Civil Judge — /, '').replace(/ \(Set \d\)/, '')}
                    <span className="text-[10px] ml-1 opacity-70">({ex.totalQuestions}Q)</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Section B: Subject-Wise Practice & Mains Writing Hub */}
            <div className="space-y-2.5 p-4 rounded-xl bg-[#F8F9FA] border border-[#DADCE0]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#202124] uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>Subjects, Mains Writing & Cases ({subjects.length} Subjects):</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/30">
                    Prelims + Mains
                  </span>
                </div>
                <button
                  onClick={() => onNavigate('writing', 'judgment-writing')}
                  className="text-xs font-semibold text-[#166534] hover:underline flex items-center gap-1 font-mono shrink-0"
                >
                  <span>Writing Hub</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => onNavigate('writing', 'judgment-writing')}
                  className="px-2.5 py-1.5 rounded-lg text-xs transition-all border flex items-center gap-1.5 bg-[#166534] text-white font-bold border-[#166534] shadow-xs hover:bg-[#14532D]"
                >
                  <span>Judgment Writing</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">10</span>
                </button>
                <button
                  onClick={() => onNavigate('writing', 'english-writing')}
                  className="px-2.5 py-1.5 rounded-lg text-xs transition-all border flex items-center gap-1.5 bg-[#166534] text-white font-bold border-[#166534] shadow-xs hover:bg-[#14532D]"
                >
                  <span>English Writing</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">11</span>
                </button>
                <button
                  onClick={() => onNavigate('writing', 'essay')}
                  className="px-2.5 py-1.5 rounded-lg text-xs transition-all border flex items-center gap-1.5 bg-[#166534] text-white font-bold border-[#166534] shadow-xs hover:bg-[#14532D]"
                >
                  <span>Essay Writing</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">10</span>
                </button>
                <button
                  onClick={() => onNavigate('judgements')}
                  className="px-2.5 py-1.5 rounded-lg text-xs transition-all border flex items-center gap-1.5 bg-[#FBBC05] text-[#202124] font-bold border-[#F59E0B] shadow-xs hover:bg-[#F59E0B]"
                >
                  <span>Landmark Cases</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-white/80 text-[#166534] font-bold">933</span>
                </button>

                {subjects.map(sub => {
                  const count = questionCountBySubject[sub.id] || 0;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="px-2.5 py-1.5 rounded-lg text-xs transition-all border flex items-center gap-1.5 bg-white hover:bg-[#E6F4EA] text-[#202124] font-medium border-[#DADCE0] hover:border-[#166534]/40"
                      title={`${sub.name} (${count} Qs) — Start 25Q Subject Drill`}
                    >
                      <span>{sub.shortName || sub.name}</span>
                      <span className="text-[10px] px-1 py-0.2 rounded font-mono bg-[#F1F3F4] text-[#5F6368]">
                        {count}Q
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('mock')}
              className="px-5 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-xs shadow-xs transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Custom Mock Builder</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FBBC05] text-[#202124]">10–100Q</span>
            </button>

            <button
              onClick={() => onNavigate('writing', 'judgment-writing')}
              className="px-5 py-2.5 rounded-xl bg-[#FBBC05] hover:bg-[#F59E0B] text-[#202124] font-bold text-xs shadow-xs transition-colors flex items-center gap-2"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Judgment, English & Essays</span>
            </button>

            <button
              onClick={() => onNavigate('judgements')}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold text-xs border border-[#166534]/30 transition-colors flex items-center gap-1.5"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>933 Landmark Cases</span>
            </button>

            <button
              onClick={() => onNavigate('help')}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#FEF7E0] text-[#202124] font-semibold text-xs border border-[#DADCE0] transition-colors flex items-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#166534]" />
              <span>Help & Study Guide</span>
            </button>
          </div>
        </div>

        {/* Live Data Derived Counter Bar (Exact 4-Card Structure in Green & Yellow) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-10 border-t border-[#DADCE0] text-left">
          <div className="p-4 bg-[#F8F9FA] rounded-xl border border-[#DADCE0] border-l-4 border-l-[#166534]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#166534]">
              {questions.length.toLocaleString()}+
            </span>
            <span className="text-xs text-[#5F6368] mt-0.5 block font-sans">Prelims Practice MCQs</span>
          </div>

          <div className="p-4 bg-[#F8F9FA] rounded-xl border border-[#DADCE0] border-l-4 border-l-[#FBBC05]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#B45309]">
              {exams.length}
            </span>
            <span className="text-xs text-[#5F6368] mt-0.5 block font-sans">Structured Question Sets</span>
          </div>

          <div className="p-4 bg-[#F8F9FA] rounded-xl border border-[#DADCE0] border-l-4 border-l-[#22C55E]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#15803D]">
              933
            </span>
            <span className="text-xs text-[#5F6368] mt-0.5 block font-sans">Landmark Judgements</span>
          </div>

          <div className="p-4 bg-[#F8F9FA] rounded-xl border border-[#DADCE0] border-l-4 border-l-[#D97706]">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#92400E]">
              31
            </span>
            <span className="text-xs text-[#5F6368] mt-0.5 block font-sans">Mains Writing Modules</span>
          </div>
        </div>
      </div>

      {/* Practice Mistakes Callout */}
      {mistakesCount > 0 && (
        <div className="bg-[#FEF7E0] rounded-xl border border-[#F59E0B]/40 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-serif font-bold text-[#92400E]">
              Review your {mistakesCount} flagged question{mistakesCount > 1 ? 's' : ''}
            </h3>
            <p className="text-xs text-[#78350F] mt-0.5 font-serif">
              Negative marking (−0.25) rewards accuracy. Revise missed questions and option analyses before your next timed mock.
            </p>
          </div>

          <button
            onClick={onPracticeMistakes}
            className="px-4 py-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold rounded-lg shadow-xs flex items-center gap-2 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Practice Mistakes ({mistakesCount})</span>
          </button>
        </div>
      )}

      {/* 2. TN Civil Judge Exam Pattern Section (Cloned 5-Card Grid) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#718096]">TNPSC Judicial Service Structure</div>
            <h2 className="text-2xl font-serif font-bold text-[#166534]">Civil Judge (TN) Exam Pattern</h2>
          </div>
          <span className="text-xs font-mono text-[#166534] bg-[#E6F4EA] px-2.5 py-1 rounded-full border border-[#166534]/20">
            Prelims + Mains Pattern
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-xl border border-[#E8E2DA] shadow-[0_1px_4px_rgba(0,0,0,0.02)] space-y-1">
            <span className="text-[11px] font-mono text-[#718096] uppercase block">Prelims MCQs</span>
            <span className="text-2xl font-serif font-bold text-[#166534] block">100</span>
            <span className="text-[11px] text-[#4A5568]">1 Mark Each</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#E8E2DA] shadow-[0_1px_4px_rgba(0,0,0,0.02)] space-y-1">
            <span className="text-[11px] font-mono text-[#718096] uppercase block">Duration</span>
            <span className="text-2xl font-serif font-bold text-[#166534] block">2–3 Hrs</span>
            <span className="text-[11px] text-[#4A5568]">Timed Countdown</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#E8E2DA] shadow-[0_1px_4px_rgba(0,0,0,0.02)] space-y-1">
            <span className="text-[11px] font-mono text-[#718096] uppercase block">Stages</span>
            <span className="text-2xl font-serif font-bold text-[#166534] block">3 Stages</span>
            <span className="text-[11px] text-[#4A5568]">Prelims · Mains · Viva</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#F59E0B]/40 bg-[#FEF7E0]/40 shadow-[0_1px_4px_rgba(0,0,0,0.02)] space-y-1">
            <span className="text-[11px] font-mono text-[#B45309] uppercase block">Negative Mark</span>
            <span className="text-2xl font-serif font-bold text-[#B45309] block">−0.25</span>
            <span className="text-[11px] text-[#78350F]">Per Wrong Answer</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#E8E2DA] shadow-[0_1px_4px_rgba(0,0,0,0.02)] space-y-1">
            <span className="text-[11px] font-mono text-[#166534] uppercase block">Difficulty Mix</span>
            <span className="text-xl font-mono font-bold text-[#166534] block pt-0.5">
              {difficultyCounts.Easy}E · {difficultyCounts.Moderate}M · {difficultyCounts.Difficult}D
            </span>
            <span className="text-[11px] text-[#4A5568]">Filterable in Mocks</span>
          </div>
        </div>
      </div>

      {/* 3. Current TN Civil Judge Syllabus Section (13 Subjects with Card / List Toggle) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#718096]">TNPSC Preliminary Blueprint</div>
            <h2 className="text-2xl font-serif font-bold text-[#166534]">Civil Judge Subject Bank & Coverage</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#E8E2DA]">
              <button
                onClick={() => setSyllabusView('card')}
                className={`p-1.5 rounded ${syllabusView === 'card' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                title="Card View"
                aria-label="Card View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSyllabusView('list')}
                className={`p-1.5 rounded ${syllabusView === 'list' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                title="List View"
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => onNavigate('subjects')}
              className="text-xs font-semibold text-[#166534] hover:underline flex items-center gap-1"
            >
              <span>All Subjects</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {syllabusView === 'card' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map(sub => {
              const count = questionCountBySubject[sub.id] || 0;
              return (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl border border-[#E8E2DA] p-4 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#166534]/50 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                          sub.priority === 'Critical'
                            ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
                            : sub.priority === 'High'
                            ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                            : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0]'
                        }`}
                      >
                        {sub.priority}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#166534] bg-[#E6F4EA]/60 px-2 py-0.5 rounded border border-[#166534]/20">
                        {count} Questions
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[#202124] leading-snug">
                      {sub.name}
                    </h3>
                    <p className="text-xs text-[#5F6368] line-clamp-2">{sub.description}</p>
                  </div>

                  <div className="pt-3 border-t border-[#F0ECE6] mt-3 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-mono text-[#718096]">
                      {sub.category || 'TN Civil Judge'}
                    </span>
                    <button
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="text-xs font-semibold text-[#166534] hover:text-[#14532D] flex items-center gap-1"
                    >
                      <span>Practice {Math.min(25, count)}Q</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#E8E2DA] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#4A5568]">
                <thead className="bg-[#E6F4EA]/60 text-[#166534] font-mono uppercase text-[11px] border-b border-[#E8E2DA]">
                  <tr>
                    <th className="px-4 py-3">Subject Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-center">Priority</th>
                    <th className="px-4 py-3 text-center">Bank MCQs</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE6] font-serif">
                  {subjects.map(sub => {
                    const count = questionCountBySubject[sub.id] || 0;
                    return (
                      <tr key={sub.id} className="hover:bg-[#FAF8F5] transition-colors">
                        <td className="px-4 py-3 font-bold text-[#202124]">{sub.name}</td>
                        <td className="px-4 py-3 font-mono text-[11px] text-[#5F6368]">{sub.category}</td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                              sub.priority === 'Critical'
                                ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
                                : sub.priority === 'High'
                                ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                                : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0]'
                            }`}
                          >
                            {sub.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-mono font-bold text-[#166534]">{count}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                            className="px-2.5 py-1 rounded bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white border border-[#166534]/20 font-mono text-[11px] transition-colors"
                          >
                            Practice
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[#FEF7E0]/60 font-bold text-[#166534] font-mono">
                    <td className="px-4 py-3">Total Civil Judge Bank</td>
                    <td className="px-4 py-3">13 Subjects · 14 Sets</td>
                    <td className="px-4 py-3 text-center">-</td>
                    <td className="px-4 py-3 text-center">{questions.length}</td>
                    <td className="px-4 py-3 text-right">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* 4. Mains Writing & Landmark Cases Quick Modules (Cloned 4-Card Strategy Grid) */}
      <div className="space-y-6">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#718096]">Mains & Case Law Modules</div>
          <h2 className="text-2xl font-serif font-bold text-[#166534]">Judgment, English, Essays & Cases</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => onNavigate('writing', 'judgment-writing')}
            className="p-5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#166534] shadow-[0_1px_4px_rgba(0,0,0,0.02)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-mono text-[#166534] uppercase font-bold">10 Model Judgments</span>
              <h3 className="text-base font-serif font-bold text-[#202124] mt-1 group-hover:text-[#166534] transition-colors">
                Judgment Writing
              </h3>
              <p className="text-xs text-[#4A5568] mt-2 font-serif">
                5 Criminal & 5 Civil Law suits with Court Cause Titles, Issues & Final Orders.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0ECE6] mt-4 flex items-center justify-between text-xs font-semibold text-[#166534]">
              <span>Open Templates</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('writing', 'english-writing')}
            className="p-5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#D97706] shadow-[0_1px_4px_rgba(0,0,0,0.02)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-mono text-[#B45309] uppercase font-bold">11 Grammar Modules</span>
              <h3 className="text-base font-serif font-bold text-[#202124] mt-1 group-hover:text-[#B45309] transition-colors">
                English Writing
              </h3>
              <p className="text-xs text-[#4A5568] mt-2 font-serif">
                Tenses, Voices, Modals, Idioms, One-Word Substitution, Antonyms & Synonyms.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0ECE6] mt-4 flex items-center justify-between text-xs font-semibold text-[#B45309]">
              <span>Study English</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('writing', 'essay')}
            className="p-5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#166534] shadow-[0_1px_4px_rgba(0,0,0,0.02)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-mono text-[#166534] uppercase font-bold">10 Model Essays</span>
              <h3 className="text-base font-serif font-bold text-[#202124] mt-1 group-hover:text-[#166534] transition-colors">
                Essay Writing
              </h3>
              <p className="text-xs text-[#4A5568] mt-2 font-serif">
                Privacy, Media Trial, Secularism, Federalism, UCC, PIL & Judicial Activism.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0ECE6] mt-4 flex items-center justify-between text-xs font-semibold text-[#166534]">
              <span>Read Essays</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('judgements')}
            className="p-5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#D97706] shadow-[0_1px_4px_rgba(0,0,0,0.02)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-mono text-[#B45309] uppercase font-bold">933 Cases · 5 Categories</span>
              <h3 className="text-base font-serif font-bold text-[#202124] mt-1 group-hover:text-[#B45309] transition-colors">
                Landmark Judgements
              </h3>
              <p className="text-xs text-[#4A5568] mt-2 font-serif">
                Topic-wise Supreme Court & High Court ratios across 17 Indian law subjects.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0ECE6] mt-4 flex items-center justify-between text-xs font-semibold text-[#B45309]">
              <span>Browse Library</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Status & Coverage Notice */}
      <div className="bg-[#FEF7E0]/70 rounded-xl border border-[#F59E0B]/40 p-4 sm:p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-[#4A5568]">
          <p className="font-bold text-[#166534] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Practice Content & Editorial Verification Notice</span>
          </p>
          <p>
            This TN Civil Judge module contains <strong>{TN_CJ_METADATA.totalQuestions}</strong> structured practice questions from 14 JSON packs. Mock generation automatically deduplicates repeated questions and shuffles options.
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

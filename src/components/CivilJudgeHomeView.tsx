import React, { useMemo, useState } from 'react';
import type { Subject, Exam, Question, ExamTrack, MockQuestionCount } from '../types';
import { TN_CJ_METADATA } from '../data/tnpsc-civil-judge-pyq';
import {
  Gavel,
  Scale,
  ArrowRight,
  Sparkles,
  FileText,
  RotateCcw,
  PenTool,
  HelpCircle,
  LayoutGrid,
  List,
  AlertCircle,
  Compass,
  Brain,
  GitBranch,
  Network,
  Library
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
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-5 sm:space-y-6 font-sans">
      {/* 1. Master Hero Section (Compact Single-View Density in Green & Yellow) */}
      <div className="bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 sm:p-6 shadow-xs relative overflow-hidden">
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto sm:overflow-visible pb-1.5 sm:pb-0 -mx-1 px-1 [&>button]:shrink-0 [&>button]:whitespace-nowrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#166534] bg-[#E6F4EA] px-2 py-0.5 rounded border border-[#166534]/20">
                01 · TNPSC JUDICIARY
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] text-[11px] font-mono font-semibold border border-[#F59E0B]/30">
                <Gavel className="w-3 h-3 text-[#D97706]" />
                <span>Tamil Nadu Civil Judge • Free & Offline</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => onNavigate('learning-library')}
                className="px-3 py-1.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Library className="w-3.5 h-3.5 text-[#FBBC05]" />
                <span>Learning Library</span>
              </button>
              <button
                onClick={() => onNavigate('master-prep')}
                className="px-3 py-1.5 rounded-lg bg-[#1A365D] hover:bg-[#2A4A7F] text-white font-semibold text-xs shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-[#FBBC05]" />
                <span>Master Prep 2027</span>
              </button>
              <button
                onClick={() => onNavigate('visual-learning')}
                className="px-3 py-1.5 rounded-lg bg-[#E6F4EA] hover:bg-[#166534] text-[#166534] hover:text-white font-semibold text-xs border border-[#166534]/30 transition-colors flex items-center gap-1"
              >
                <Network className="w-3 h-3" />
                <span>Visual Learning</span>
              </button>
              <button
                onClick={() => onNavigate('mindmaps')}
                className="px-3 py-1.5 rounded-lg bg-[#FEF7E0] hover:bg-[#FBBC05] text-[#92400E] hover:text-[#202124] font-semibold text-xs border border-[#F59E0B]/40 transition-colors flex items-center gap-1"
              >
                <GitBranch className="w-3 h-3" />
                <span>Mind Maps &amp; Flowcharts</span>
              </button>
              <button
                onClick={() => onNavigate('mock')}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold text-xs border border-[#166534]/30 transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Mock Builder</span>
              </button>
              <button
                onClick={() => onNavigate('writing', 'judgment-writing')}
                className="px-3 py-1.5 rounded-lg bg-[#FBBC05] hover:bg-[#F59E0B] text-[#202124] font-bold text-xs shadow-xs transition-colors flex items-center gap-1"
              >
                <PenTool className="w-3 h-3" />
                <span>Writing Hub</span>
              </button>
              <button
                onClick={() => onNavigate('judgements')}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold text-xs border border-[#DADCE0] transition-colors flex items-center gap-1"
              >
                <Scale className="w-3 h-3" />
                <span>933 Cases</span>
              </button>
              <button
                onClick={() => onNavigate('memory-tips')}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold text-xs border border-[#DADCE0] transition-colors flex items-center gap-1"
              >
                <Brain className="w-3 h-3" />
                <span>Memory Tips</span>
              </button>
              <button
                onClick={() => onNavigate('quick-ref')}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold text-xs border border-[#DADCE0] transition-colors flex items-center gap-1"
              >
                <Compass className="w-3 h-3" />
                <span>Quick Ref</span>
              </button>
              <button
                onClick={() => onNavigate('help')}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FEF7E0] text-[#202124] font-semibold text-xs border border-[#DADCE0] transition-colors flex items-center gap-1"
              >
                <HelpCircle className="w-3 h-3 text-[#166534]" />
                <span>Help</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#202124] leading-tight">
              Civil Judge (TN) Preparation
              <span className="text-sm sm:text-base font-serif font-normal text-[#166534] ml-2">
                — Prepare Smarter. Master Prelims & Mains.
              </span>
            </h1>
          </div>

          {/* Dual Navigation Hub: Side-by-Side on Desktop for Single-View Visibility */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Section A: Quick Mock Tests & 14 Question Sets */}
            <div className="space-y-2 p-3 rounded-xl bg-[#F8F9FA] border border-[#DADCE0]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-[#202124] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#166534]" />
                  <span>Mocks & Question Sets ({exams.length}):</span>
                </span>
                <button
                  onClick={() => onNavigate('papers')}
                  className="text-[11px] font-semibold text-[#166534] hover:underline flex items-center gap-1 font-mono shrink-0"
                >
                  <span>All Sets</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  onClick={() => onStartMock(100)}
                  className="px-2 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
                >
                  100Q Mock
                </button>
                {([50, 25, 20, 10] as const).map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => onStartMock(cnt)}
                    className="px-2 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#FEF7E0] hover:bg-[#FBBC05] text-[#92400E] hover:text-[#202124] font-bold border-[#F59E0B]/40"
                  >
                    {cnt}Q
                  </button>
                ))}
                <button
                  onClick={() => onStartMock(25, undefined, 'Difficult')}
                  className="px-2 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#E6F4EA] hover:bg-[#166534] text-[#166534] hover:text-white font-bold border-[#166534]/30"
                >
                  Difficult ({difficultyCounts.Difficult})
                </button>
                {exams.slice(0, 6).map(ex => (
                  <button
                    key={ex.id}
                    onClick={() => onStartExam(ex)}
                    className="px-2 py-1 rounded-md font-mono text-[11px] transition-all border bg-white hover:bg-[#E6F4EA] text-[#202124] font-medium border-[#DADCE0]"
                    title={`${ex.name} - ${ex.totalQuestions} Questions`}
                  >
                    {ex.name.replace(/^TN Civil Judge — /, '').replace(/ \(Set \d\)/, '')}
                    <span className="text-[10px] ml-0.5 opacity-70">({ex.totalQuestions}Q)</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Section B: Subject-Wise Practice & Mains Writing Hub */}
            <div className="space-y-2 p-3 rounded-xl bg-[#F8F9FA] border border-[#DADCE0]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-[#202124] uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Writing, Cases & {subjects.length} Subjects:</span>
                </span>
                <button
                  onClick={() => onNavigate('writing', 'judgment-writing')}
                  className="text-[11px] font-semibold text-[#166534] hover:underline flex items-center gap-1 font-mono shrink-0"
                >
                  <span>Writing Hub</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  onClick={() => onNavigate('writing', 'judgment-writing')}
                  className="px-2 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
                >
                  <span>Judgment</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">10</span>
                </button>
                <button
                  onClick={() => onNavigate('writing', 'english-writing')}
                  className="px-2 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
                >
                  <span>English</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">11</span>
                </button>
                <button
                  onClick={() => onNavigate('writing', 'essay')}
                  className="px-2 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
                >
                  <span>Essays</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-[#FBBC05] text-[#202124] font-bold">10</span>
                </button>
                <button
                  onClick={() => onNavigate('judgements')}
                  className="px-2 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 bg-[#FBBC05] text-[#202124] font-bold border-[#F59E0B] hover:bg-[#F59E0B]"
                >
                  <span>Cases</span>
                  <span className="text-[10px] px-1 rounded font-mono bg-white/80 text-[#166534] font-bold">933</span>
                </button>

                {subjects.map(sub => {
                  const count = questionCountBySubject[sub.id] || 0;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="px-2 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 bg-white hover:bg-[#E6F4EA] text-[#202124] font-medium border-[#DADCE0] hover:border-[#166534]/40"
                      title={`${sub.name} (${count} Qs) — Start 25Q Subject Drill`}
                    >
                      <span>{sub.shortName || sub.name}</span>
                      <span className="text-[10px] px-1 rounded font-mono bg-[#F1F3F4] text-[#5F6368]">
                        {count}Q
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section C: Visual Learning, Mindmaps & Memory Tools Quick Strip (Mobile-Friendly 2-Col Grid) */}
          <div className="space-y-2 p-3 rounded-xl bg-[#E6F4EA]/40 border border-[#166534]/25 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold text-[#166534] uppercase tracking-wider flex items-center gap-1.5">
                <Network className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                <span>Visual Learning, Mind Maps &amp; Flowcharts:</span>
              </span>
              <button
                onClick={() => onNavigate('visual-learning')}
                className="text-[11px] font-semibold text-[#166534] hover:underline flex items-center gap-1 font-mono shrink-0"
              >
                <span>Open Visual Hub</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-1.5 pt-1 [&>button]:text-center [&>button]:sm:text-left [&>button]:leading-tight [&>button]:py-1.5 [&>button]:sm:py-1">
              <button
                onClick={() => onNavigate('visual-learning', 'constitution')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Constitution Full Map (19 Parts)
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'cpc')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                CPC Mindmap &amp; Flow
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'evidence-bsa')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Evidence / BSA Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'tpa')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                TPA 1882 Full Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'sra')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                SRA 1963 Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'limitation')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Limitation + Calc
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'ni-act')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                NI Act + 138 Clock
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'ipc-bns')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#FBBC05] text-[#202124] font-bold border-[#D97706] hover:bg-[#F59E0B]"
              >
                BNS 2023 Radial Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'crpc-bnss')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                CrPC / BNSS Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'criminal-minor')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Minor Acts Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'tn-tenancy')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                TN Tenancy Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'gk')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                GK &amp; CA Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'reasoning')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Reasoning Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'contract')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#166534] text-white font-bold border-[#166534] hover:bg-[#14532D]"
              >
                Contract Act Map
              </button>
              <button
                onClick={() => onNavigate('visual-learning', 'family-law')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-[#FBBC05] text-[#202124] font-bold border-[#D97706] hover:bg-[#F59E0B]"
              >
                Family Law Radial Map
              </button>
              <button
                onClick={() => onNavigate('memory-tips')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-white hover:bg-[#E6F4EA] text-[#166534] font-semibold border-[#166534]/30"
              >
                Memory Tips (17)
              </button>
              <button
                onClick={() => onNavigate('mindmaps')}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] transition-all border bg-white hover:bg-[#FEF7E0] text-[#92400E] font-semibold border-[#F59E0B]/40"
              >
                12 Flowcharts &amp; 6 Chains
              </button>
            </div>
          </div>
        </div>

        {/* Live Data Derived Counter Bar (Compact 4-Card Row) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 mt-4 border-t border-[#DADCE0] text-left">
          <div className="px-3 py-2 bg-[#F8F9FA] rounded-lg border border-[#DADCE0] border-l-4 border-l-[#166534] flex items-baseline justify-between gap-2">
            <span className="text-xl sm:text-2xl font-serif font-bold text-[#166534]">
              {questions.length.toLocaleString()}+
            </span>
            <span className="text-[11px] text-[#5F6368] font-sans truncate">Prelims MCQs</span>
          </div>

          <div className="px-3 py-2 bg-[#F8F9FA] rounded-lg border border-[#DADCE0] border-l-4 border-l-[#FBBC05] flex items-baseline justify-between gap-2">
            <span className="text-xl sm:text-2xl font-serif font-bold text-[#B45309]">
              {exams.length}
            </span>
            <span className="text-[11px] text-[#5F6368] font-sans truncate">Question Sets</span>
          </div>

          <div className="px-3 py-2 bg-[#F8F9FA] rounded-lg border border-[#DADCE0] border-l-4 border-l-[#22C55E] flex items-baseline justify-between gap-2">
            <span className="text-xl sm:text-2xl font-serif font-bold text-[#15803D]">
              933
            </span>
            <span className="text-[11px] text-[#5F6368] font-sans truncate">Landmark Cases</span>
          </div>

          <div className="px-3 py-2 bg-[#F8F9FA] rounded-lg border border-[#DADCE0] border-l-4 border-l-[#D97706] flex items-baseline justify-between gap-2">
            <span className="text-xl sm:text-2xl font-serif font-bold text-[#92400E]">
              31
            </span>
            <span className="text-[11px] text-[#5F6368] font-sans truncate">Writing Modules</span>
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

      {/* 2. TN Civil Judge Exam Pattern Section (Compact 5-Card Grid) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#166534]">Civil Judge (TN) Exam Pattern</h2>
          <span className="text-[11px] font-mono text-[#166534] bg-[#E6F4EA] px-2 py-0.5 rounded-full border border-[#166534]/20">
            Prelims + Mains
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
          <div className="bg-white p-3 rounded-xl border border-[#E8E2DA] space-y-0.5">
            <span className="text-[10px] font-mono text-[#718096] uppercase block">Prelims MCQs</span>
            <span className="text-xl font-serif font-bold text-[#166534] block">100</span>
            <span className="text-[11px] text-[#4A5568]">1 Mark Each</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#E8E2DA] space-y-0.5">
            <span className="text-[10px] font-mono text-[#718096] uppercase block">Duration</span>
            <span className="text-xl font-serif font-bold text-[#166534] block">2–3 Hrs</span>
            <span className="text-[11px] text-[#4A5568]">Timed Countdown</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#E8E2DA] space-y-0.5">
            <span className="text-[10px] font-mono text-[#718096] uppercase block">Stages</span>
            <span className="text-xl font-serif font-bold text-[#166534] block">3 Stages</span>
            <span className="text-[11px] text-[#4A5568]">Prelims · Mains · Viva</span>
          </div>

          <div className="bg-[#FEF7E0]/40 p-3 rounded-xl border border-[#F59E0B]/40 space-y-0.5">
            <span className="text-[10px] font-mono text-[#B45309] uppercase block">Negative Mark</span>
            <span className="text-xl font-serif font-bold text-[#B45309] block">−0.25</span>
            <span className="text-[11px] text-[#78350F]">Per Wrong Answer</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#E8E2DA] space-y-0.5 col-span-2 md:col-span-1">
            <span className="text-[10px] font-mono text-[#166534] uppercase block">Difficulty Mix</span>
            <span className="text-base font-mono font-bold text-[#166534] block pt-0.5">
              {difficultyCounts.Easy}E · {difficultyCounts.Moderate}M · {difficultyCounts.Difficult}D
            </span>
            <span className="text-[11px] text-[#4A5568]">Filterable in Mocks</span>
          </div>
        </div>
      </div>

      {/* 3. Current TN Civil Judge Syllabus Section (Compact 4-Column Grid) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#166534]">Civil Judge Subject Bank ({subjects.length} Subjects)</h2>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 bg-white p-0.5 rounded-lg border border-[#E8E2DA]">
              <button
                onClick={() => setSyllabusView('card')}
                className={`p-1 rounded ${syllabusView === 'card' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                title="Card View"
                aria-label="Card View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setSyllabusView('list')}
                className={`p-1 rounded ${syllabusView === 'list' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                title="List View"
                aria-label="List View"
              >
                <List className="w-3.5 h-3.5" />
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {subjects.map(sub => {
              const count = questionCountBySubject[sub.id] || 0;
              return (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl border border-[#E8E2DA] p-3 flex flex-col justify-between hover:border-[#166534]/50 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded-full border ${
                          sub.priority === 'Critical'
                            ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
                            : sub.priority === 'High'
                            ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                            : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0]'
                        }`}
                      >
                        {sub.priority}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#166534] bg-[#E6F4EA]/60 px-1.5 py-0.2 rounded border border-[#166534]/20">
                        {count}Q
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xs sm:text-sm text-[#202124] leading-snug">
                      {sub.name}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-[#F0ECE6] mt-2 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#718096] truncate">
                      {sub.category?.replace(/^Part [A-C] · /, '') || 'Civil Judge'}
                    </span>
                    <button
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="font-semibold text-[#166534] hover:text-[#14532D] flex items-center gap-0.5 shrink-0"
                    >
                      <span>Practice</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#E8E2DA] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#4A5568]">
                <thead className="bg-[#E6F4EA]/60 text-[#166534] font-mono uppercase text-[10px] border-b border-[#E8E2DA]">
                  <tr>
                    <th className="px-3 py-2">Subject Name</th>
                    <th className="px-3 py-2">Category</th>
                    <th className="px-3 py-2 text-center">Priority</th>
                    <th className="px-3 py-2 text-center">MCQs</th>
                    <th className="px-3 py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE6] font-serif">
                  {subjects.map(sub => {
                    const count = questionCountBySubject[sub.id] || 0;
                    return (
                      <tr key={sub.id} className="hover:bg-[#FAF8F5] transition-colors">
                        <td className="px-3 py-2 font-bold text-[#202124]">{sub.name}</td>
                        <td className="px-3 py-2 font-mono text-[11px] text-[#5F6368]">{sub.category}</td>
                        <td className="px-3 py-2 text-center">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded-full border ${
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
                        <td className="px-3 py-2 text-center font-mono font-bold text-[#166534]">{count}</td>
                        <td className="px-3 py-2 text-right">
                          <button
                            onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                            className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white border border-[#166534]/20 font-mono text-[10px] transition-colors"
                          >
                            Practice
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[#FEF7E0]/60 font-bold text-[#166534] font-mono">
                    <td className="px-3 py-2">Total Civil Judge Bank</td>
                    <td className="px-3 py-2">13 Subjects · 14 Sets</td>
                    <td className="px-3 py-2 text-center">-</td>
                    <td className="px-3 py-2 text-center">{questions.length}</td>
                    <td className="px-3 py-2 text-right">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* 4. Mains Writing & Landmark Cases Quick Modules (Compact 4-Card Row) */}
      <div className="space-y-3">
        <h2 className="text-lg sm:text-xl font-serif font-bold text-[#166534]">Judgment, English, Essays & Cases</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div
            onClick={() => onNavigate('writing', 'judgment-writing')}
            className="p-3.5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#166534] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono text-[#166534] uppercase font-bold">10 Models</span>
              <h3 className="text-sm font-serif font-bold text-[#202124] mt-0.5 group-hover:text-[#166534]">
                Judgment Writing
              </h3>
              <p className="text-[11px] text-[#4A5568] mt-1 font-serif line-clamp-2">
                5 Criminal & 5 Civil Law suits with Cause Titles, Issues & Orders.
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE6] mt-2 flex items-center justify-between text-[11px] font-semibold text-[#166534]">
              <span>Open Templates</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('writing', 'english-writing')}
            className="p-3.5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#D97706] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono text-[#B45309] uppercase font-bold">11 Modules</span>
              <h3 className="text-sm font-serif font-bold text-[#202124] mt-0.5 group-hover:text-[#B45309]">
                English Writing
              </h3>
              <p className="text-[11px] text-[#4A5568] mt-1 font-serif line-clamp-2">
                Tenses, Voices, Modals, Idioms, Substitutions & Vocabulary.
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE6] mt-2 flex items-center justify-between text-[11px] font-semibold text-[#B45309]">
              <span>Study English</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('writing', 'essay')}
            className="p-3.5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#166534] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono text-[#166534] uppercase font-bold">10 Essays</span>
              <h3 className="text-sm font-serif font-bold text-[#202124] mt-0.5 group-hover:text-[#166534]">
                Essay Writing
              </h3>
              <p className="text-[11px] text-[#4A5568] mt-1 font-serif line-clamp-2">
                Privacy, Media Trial, Secularism, Federalism, UCC & PIL.
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE6] mt-2 flex items-center justify-between text-[11px] font-semibold text-[#166534]">
              <span>Read Essays</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          <div
            onClick={() => onNavigate('judgements')}
            className="p-3.5 rounded-xl bg-white border border-[#E8E2DA] hover:border-[#D97706] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono text-[#B45309] uppercase font-bold">933 Cases</span>
              <h3 className="text-sm font-serif font-bold text-[#202124] mt-0.5 group-hover:text-[#B45309]">
                Landmark Judgements
              </h3>
              <p className="text-[11px] text-[#4A5568] mt-1 font-serif line-clamp-2">
                Topic-wise SC/HC ratios across 17 laws & 5 categories.
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE6] mt-2 flex items-center justify-between text-[11px] font-semibold text-[#B45309]">
              <span>Browse Library</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Status & Coverage Notice (Compact) */}
      <div className="bg-[#FEF7E0]/70 rounded-xl border border-[#F59E0B]/40 p-3 flex items-start gap-2.5 text-[11px] text-[#4A5568]">
        <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#166534]">Practice & Editorial Notice:</strong> {TN_CJ_METADATA.totalQuestions} structured MCQs from 14 packs (deduplicated & shuffled in mocks). {TN_CJ_METADATA.knownGaps.join(' ')}
        </div>
      </div>
    </div>
  );
};

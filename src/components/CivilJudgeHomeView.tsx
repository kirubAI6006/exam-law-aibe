import React, { useMemo, useState } from 'react';
import type { Subject, Exam, Question, ExamTrack, MockQuestionCount } from '../types';
import { TN_CJ_METADATA } from '../data/tnpsc-civil-judge-pyq';
import { CollapsibleSectionCard } from './ui/CollapsibleSectionCard';
import {
  Gavel,
  Scale,
  ArrowRight,
  Sparkles,
  FileText,
  RotateCcw,
  PenTool,
  LayoutGrid,
  List,
  AlertCircle,
  Compass,
  Brain,
  GitBranch,
  Network,
  Library,
  BookOpen,
  ChevronsUpDown,
  Award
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

const VISUAL_SUBJECT_PILLS: { id: string; label: string; highlight?: boolean }[] = [
  { id: 'constitution', label: 'Constitution (19 Parts)' },
  { id: 'cpc', label: 'CPC Mindmap & Flow' },
  { id: 'evidence-bsa', label: 'Evidence / BSA Map' },
  { id: 'contract', label: 'Contract Act Map' },
  { id: 'tpa', label: 'TPA 1882 Full Map' },
  { id: 'sra', label: 'SRA 1963 Map' },
  { id: 'limitation', label: 'Limitation + Calc' },
  { id: 'ni-act', label: 'NI Act + 138 Clock' },
  { id: 'ipc-bns', label: 'BNS 2023 Radial Map', highlight: true },
  { id: 'crpc-bnss', label: 'CrPC / BNSS Map' },
  { id: 'criminal-minor', label: 'Minor Acts Map' },
  { id: 'tn-tenancy', label: 'TN Tenancy Map' },
  { id: 'family-law', label: 'Family Law Radial Map', highlight: true },
  { id: 'gk', label: 'GK & CA Map' },
  { id: 'reasoning', label: 'Reasoning Map' }
];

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
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({
    mocks: true,
    visual: true,
    mains: true,
    syllabus: false,
    pattern: false
  });

  const allExpanded = Object.values(openCards).every(Boolean);
  const toggleAllCards = () => {
    const next = !allExpanded;
    setOpenCards({ mocks: next, visual: next, mains: next, syllabus: next, pattern: next });
  };

  const setCardOpen = (key: string, val: boolean) =>
    setOpenCards(prev => ({ ...prev, [key]: val }));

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
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* SECTION 1: EXECUTIVE JUDICIAL COMMAND HERO */}
      <section className="bg-gradient-to-br from-[#0F3D24] via-[#166534] to-[#14532D] text-white rounded-2xl p-4 sm:p-6 shadow-sm border border-[#14532D] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBBC05] text-[#1F2937] text-[10px] font-mono font-extrabold uppercase tracking-wider">
                <Gavel className="w-3 h-3" />
                TNPSC Civil Judge 2027
              </span>
              <span className="text-[11px] font-mono text-white/85">
                All 15 Subjects · Prelims + Mains + Viva · 100% In-App
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              Tamil Nadu Civil Judge Preparation Centre
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              Structured like a judicial bench workbook: master Bare Acts &amp; explainers in the Learning Library, practise negative-marked Prelims mocks, and draft Mains answers &amp; judgments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartMock(100)}
              className="px-4 py-2.5 rounded-xl bg-[#FBBC05] hover:bg-[#F59E0B] text-[#1F2937] font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start 100Q Prelims Mock</span>
            </button>
            <button
              type="button"
              onClick={toggleAllCards}
              className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs border border-white/25 transition-colors flex items-center gap-1.5"
            >
              <ChevronsUpDown className="w-3.5 h-3.5" />
              <span>{allExpanded ? 'Collapse All Cards' : 'Expand All Cards'}</span>
            </button>
          </div>
        </div>

        {/* 4 Primary Action Pillar Cards (Clean, Uncluttered First Screen) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            {
              title: 'Learning Library',
              meta: 'All 15 Subjects · 100% In-App',
              desc: 'Explainers, Bare Acts, Cases, Formulas & Topic Practice',
              icon: Library,
              action: () => onNavigate('learning-library'),
              accent: 'bg-white text-[#166534] border-white'
            },
            {
              title: 'Master Prep 2027',
              meta: 'Dashboard · Mains Lab · Analytics',
              desc: 'Unified 15-subject readiness, PYQ trends & study planner',
              icon: Award,
              action: () => onNavigate('master-prep'),
              accent: 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            },
            {
              title: 'Visual Learning & Maps',
              meta: 'Mind Maps · Flowcharts · Trees',
              desc: 'Interactive chapter trees, procedural flows & decision trees',
              icon: Network,
              action: () => onNavigate('visual-learning'),
              accent: 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            },
            {
              title: 'Mains & Writing Hub',
              meta: '31 Templates · 933 SC/HC Cases',
              desc: 'Criminal/Civil judgments, English grammar & model essays',
              icon: PenTool,
              action: () => onNavigate('writing', 'judgment-writing'),
              accent: 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }
          ].map(card => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 group ${card.accent}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider opacity-80">{card.meta}</div>
                    <div className="font-serif font-bold text-sm sm:text-base mt-0.5">{card.title}</div>
                  </div>
                  <Icon className="w-5 h-5 shrink-0 opacity-90" />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] opacity-85">
                  <span className="line-clamp-1">{card.desc}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {/* 4-Metric Readiness Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/15 text-xs">
          <div className="px-3 py-2 rounded-xl bg-black/15 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#FBBC05]">
              {questions.length.toLocaleString()}+
            </span>
            <span className="text-[11px] text-white/85 truncate">Prelims MCQs</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/15 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-white">15</span>
            <span className="text-[11px] text-white/85 truncate">Full Subjects</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/15 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#86EFAC]">933</span>
            <span className="text-[11px] text-white/85 truncate">Landmark Cases</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/15 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#FDE68A]">31</span>
            <span className="text-[11px] text-white/85 truncate">Writing Modules</span>
          </div>
        </div>
      </section>

      {/* Flagged Mistakes Callout */}
      {mistakesCount > 0 && (
        <div className="bg-[#FEF7E0] rounded-2xl border border-[#F59E0B]/40 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-serif font-bold text-[#92400E]">
              Review {mistakesCount} flagged mistake{mistakesCount > 1 ? 's' : ''} before your next mock
            </h3>
            <p className="text-xs text-[#78350F] mt-0.5">
              Negative marking (−0.25) rewards precision. Revise missed questions and option analyses now.
            </p>
          </div>
          <button
            type="button"
            onClick={onPracticeMistakes}
            className="px-4 py-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold rounded-xl flex items-center gap-2 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Practice Mistakes ({mistakesCount})</span>
          </button>
        </div>
      )}

      {/* CARD 1: QUICK PRELIMS MOCKS & QUESTION SETS */}
      <CollapsibleSectionCard
        title="Prelims Mocks & Question Sets"
        subtitle="Launch timed tests with −0.25 negative marking or jump directly into verified subject packs"
        badge={`${exams.length} Sets`}
        icon={<FileText className="w-4 h-4" />}
        tone="emerald"
        open={openCards.mocks}
        onToggle={v => setCardOpen('mocks', v)}
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('papers')}
            className="text-xs font-semibold text-[#166534] hover:underline flex items-center gap-1"
          >
            <span className="hidden sm:inline">All Sets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onStartMock(100)}
              className="px-3 py-1.5 rounded-lg font-mono text-xs bg-[#166534] text-white font-bold hover:bg-[#14532D]"
            >
              100Q Full Mock
            </button>
            {([50, 25, 20, 10] as const).map(cnt => (
              <button
                key={cnt}
                type="button"
                onClick={() => onStartMock(cnt)}
                className="px-2.5 py-1.5 rounded-lg font-mono text-xs bg-[#FEF7E0] hover:bg-[#FBBC05] text-[#92400E] hover:text-[#202124] font-bold border border-[#F59E0B]/40"
              >
                {cnt}Q Timed
              </button>
            ))}
            <button
              type="button"
              onClick={() => onStartMock(25, undefined, 'Difficult')}
              className="px-2.5 py-1.5 rounded-lg font-mono text-xs bg-[#E6F4EA] hover:bg-[#166534] text-[#166534] hover:text-white font-bold border border-[#166534]/30"
            >
              Difficult ({difficultyCounts.Difficult})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-white hover:bg-[#FAF8F5] text-[#1A365D] font-semibold border border-[#DADCE0]"
            >
              Custom Mock Builder →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {exams.slice(0, 6).map(ex => (
              <button
                key={ex.id}
                type="button"
                onClick={() => onStartExam(ex)}
                className="p-2.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:bg-[#E6F4EA]/60 hover:border-[#166534]/40 text-left flex items-center justify-between gap-2 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-serif font-bold text-xs text-[#202124] truncate">
                    {ex.name.replace(/^TN Civil Judge — /, '')}
                  </div>
                  <div className="text-[10px] font-mono text-[#5F6368]">{ex.totalQuestions} Questions · Timed</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#166534] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </CollapsibleSectionCard>

      {/* CARD 2: VISUAL LEARNING, MIND MAPS & FLOWCHARTS */}
      <CollapsibleSectionCard
        title="Visual Learning, Mind Maps & Flowcharts"
        subtitle="15 interactive subject mind maps, procedural flowcharts, decision trees & memory hooks"
        badge="15 Subjects"
        icon={<Network className="w-4 h-4" />}
        tone="navy"
        open={openCards.visual}
        onToggle={v => setCardOpen('visual', v)}
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('visual-learning')}
            className="text-xs font-semibold text-[#1A365D] hover:underline flex items-center gap-1"
          >
            <span className="hidden sm:inline">Visual Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
            {VISUAL_SUBJECT_PILLS.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('visual-learning', item.id)}
                className={`px-2.5 py-2 sm:py-1.5 rounded-lg font-mono text-[11px] font-bold border transition-colors text-center sm:text-left leading-tight ${
                  item.highlight
                    ? 'bg-[#FBBC05] text-[#202124] border-[#D97706] hover:bg-[#F59E0B]'
                    : 'bg-[#166534] text-white border-[#166534] hover:bg-[#14532D]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0ECE6]">
            <button
              type="button"
              onClick={() => onNavigate('mindmaps')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 hover:bg-[#FBBC05] flex items-center gap-1.5"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>12 Flowcharts &amp; 6 Case Chains</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('memory-tips')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E6F4EA] text-[#166534] border border-[#166534]/30 hover:bg-[#166534] hover:text-white flex items-center gap-1.5"
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Memory Tips &amp; Tricks (17)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quick-ref')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] text-[#1A365D] border border-[#DADCE0] hover:bg-white flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Legal Quick Reference</span>
            </button>
          </div>
        </div>
      </CollapsibleSectionCard>

      {/* CARD 3: MAINS WRITING HUB & LANDMARK CASES */}
      <CollapsibleSectionCard
        title="Judgment Writing, English, Essays & Landmark Cases"
        subtitle="Structured Mains templates, model judgments, legal essays & 933 SC/HC case ratios"
        badge="Mains + Cases"
        icon={<PenTool className="w-4 h-4" />}
        tone="amber"
        open={openCards.mains}
        onToggle={v => setCardOpen('mains', v)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            {
              badge: '10 Models',
              title: 'Judgment Writing',
              desc: '5 Criminal & 5 Civil Law suits with Cause Titles, Issues & Orders.',
              cta: 'Open Templates',
              onClick: () => onNavigate('writing', 'judgment-writing')
            },
            {
              badge: '11 Modules',
              title: 'English Writing',
              desc: 'Tenses, Voices, Modals, Idioms, Legal Substitutions & Vocabulary.',
              cta: 'Study English',
              onClick: () => onNavigate('writing', 'english-writing')
            },
            {
              badge: '10 Essays',
              title: 'Essay Writing',
              desc: 'Privacy, Media Trial, Secularism, Federalism, UCC & PIL.',
              cta: 'Read Essays',
              onClick: () => onNavigate('writing', 'essay')
            },
            {
              badge: '933 Cases',
              title: 'Landmark Judgements',
              desc: 'Topic-wise SC/HC ratios across 17 laws & 5 categories.',
              cta: 'Browse Library',
              onClick: () => onNavigate('judgements')
            }
          ].map(m => (
            <button
              key={m.title}
              type="button"
              onClick={m.onClick}
              className="text-left p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] hover:bg-white hover:border-[#166534] transition-all flex flex-col justify-between gap-2 group"
            >
              <div>
                <span className="text-[10px] font-mono text-[#166534] uppercase font-bold">{m.badge}</span>
                <h3 className="text-sm font-serif font-bold text-[#202124] mt-0.5 group-hover:text-[#166534]">
                  {m.title}
                </h3>
                <p className="text-[11px] text-[#4A5568] mt-1 leading-relaxed">{m.desc}</p>
              </div>
              <div className="pt-2 border-t border-[#EAE5DD] flex items-center justify-between text-[11px] font-semibold text-[#166534]">
                <span>{m.cta}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </CollapsibleSectionCard>

      {/* CARD 4: CIVIL JUDGE SUBJECT BANK (COLLAPSIBLE) */}
      <CollapsibleSectionCard
        title={`Civil Judge Subject Bank (${subjects.length} Core Packs)`}
        subtitle="Direct MCQ practice per subject pack with priority weightage indicators"
        badge={`${questions.length} MCQs`}
        icon={<BookOpen className="w-4 h-4" />}
        tone="emerald"
        open={openCards.syllabus}
        onToggle={v => setCardOpen('syllabus', v)}
        headerAction={
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 bg-white p-0.5 rounded-lg border border-[#E8E2DA]">
              <button
                type="button"
                onClick={() => setSyllabusView('card')}
                className={`p-1 rounded ${syllabusView === 'card' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                aria-label="Card View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSyllabusView('list')}
                className={`p-1 rounded ${syllabusView === 'list' ? 'bg-[#166534] text-white' : 'text-[#718096]'}`}
                aria-label="List View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        }
      >
        {syllabusView === 'card' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {subjects.map(sub => {
              const count = questionCountBySubject[sub.id] || 0;
              return (
                <div
                  key={sub.id}
                  className="bg-[#FAF8F5] rounded-xl border border-[#E8E2DA] p-3 flex flex-col justify-between hover:bg-white hover:border-[#166534]/50 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-full border ${
                          sub.priority === 'Critical'
                            ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
                            : sub.priority === 'High'
                            ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                            : 'bg-white text-[#4A5568] border-[#DADCE0]'
                        }`}
                      >
                        {sub.priority}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#166534] bg-[#E6F4EA] px-1.5 py-0.5 rounded">
                        {count}Q
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xs sm:text-sm text-[#202124] leading-snug">
                      {sub.name}
                    </h3>
                  </div>
                  <div className="pt-2 border-t border-[#EAE5DD] mt-2 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#718096] truncate">
                      {sub.category?.replace(/^Part [A-C] · /, '') || 'Civil Judge'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                      className="font-semibold text-[#166534] hover:underline flex items-center gap-0.5 shrink-0"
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
                    <tr key={sub.id} className="hover:bg-[#FAF8F5]">
                      <td className="px-3 py-2 font-bold text-[#202124]">{sub.name}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-[#5F6368]">{sub.category}</td>
                      <td className="px-3 py-2 text-center font-mono text-[10px] font-bold">{sub.priority}</td>
                      <td className="px-3 py-2 text-center font-mono font-bold text-[#166534]">{count}</td>
                      <td className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => onStartSubjectPractice(sub.id, Math.min(25, count))}
                          className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white font-mono text-[10px]"
                        >
                          Practice
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CollapsibleSectionCard>

      {/* CARD 5: TNPSC CIVIL JUDGE EXAM PATTERN (COLLAPSIBLE) */}
      <CollapsibleSectionCard
        title="Civil Judge (TN) Exam Pattern & Marking Scheme"
        subtitle="3-stage judicial selection blueprint — Prelims, Mains & Viva Voce"
        badge="Prelims + Mains"
        icon={<Scale className="w-4 h-4" />}
        tone="navy"
        open={openCards.pattern}
        onToggle={v => setCardOpen('pattern', v)}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA]">
              <span className="text-[10px] font-mono text-[#718096] uppercase block">Prelims MCQs</span>
              <span className="text-xl font-serif font-bold text-[#166534] block">100</span>
              <span className="text-[11px] text-[#4A5568]">1 Mark Each</span>
            </div>
            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA]">
              <span className="text-[10px] font-mono text-[#718096] uppercase block">Duration</span>
              <span className="text-xl font-serif font-bold text-[#166534] block">2–3 Hrs</span>
              <span className="text-[11px] text-[#4A5568]">Timed Countdown</span>
            </div>
            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA]">
              <span className="text-[10px] font-mono text-[#718096] uppercase block">Stages</span>
              <span className="text-xl font-serif font-bold text-[#166534] block">3 Stages</span>
              <span className="text-[11px] text-[#4A5568]">Prelims · Mains · Viva</span>
            </div>
            <div className="bg-[#FEF7E0]/60 p-3 rounded-xl border border-[#F59E0B]/40">
              <span className="text-[10px] font-mono text-[#B45309] uppercase block">Negative Mark</span>
              <span className="text-xl font-serif font-bold text-[#B45309] block">−0.25</span>
              <span className="text-[11px] text-[#78350F]">Per Wrong Answer</span>
            </div>
            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA] col-span-2 md:col-span-1">
              <span className="text-[10px] font-mono text-[#166534] uppercase block">Difficulty Mix</span>
              <span className="text-sm font-mono font-bold text-[#166534] block pt-1">
                {difficultyCounts.Easy}E · {difficultyCounts.Moderate}M · {difficultyCounts.Difficult}D
              </span>
              <span className="text-[11px] text-[#4A5568]">Filterable in Mocks</span>
            </div>
          </div>

          <div className="bg-[#FEF7E0]/70 rounded-xl border border-[#F59E0B]/40 p-3 flex items-start gap-2 text-[11px] text-[#4A5568]">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#166534]">Editorial Notice:</strong> {TN_CJ_METADATA.totalQuestions} structured MCQs from 14 packs (deduplicated &amp; shuffled). {TN_CJ_METADATA.knownGaps.join(' ')}
            </div>
          </div>
        </div>
      </CollapsibleSectionCard>
    </div>
  );
};

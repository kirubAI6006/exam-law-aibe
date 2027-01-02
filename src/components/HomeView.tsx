import React, { useState } from 'react';
import type { Subject, Exam, Question, AibeStatistic, ExamTrack } from '../types';
import statisticsData from '../data/aibeStatistics.json';
import { QUICK_REF } from '../data/quick-reference';
import { CollapsibleSectionCard } from './ui/CollapsibleSectionCard';
import {
  Sparkles,
  ArrowRight,
  Scale,
  RotateCcw,
  FileText,
  LayoutGrid,
  List,
  Compass,
  Brain,
  GitBranch,
  Network,
  Library,
  BookOpen,
  ChevronsUpDown,
  BarChart2
} from 'lucide-react';

interface HomeViewProps {
  subjects: Subject[];
  exams: Exam[];
  questions: Question[];
  onNavigate: (tab: string, initialTabSub?: string) => void;
  onSelectTrack?: (track: ExamTrack) => void;
  onStartExam: (exam: Exam) => void;
  onPracticeMistakes: () => void;
  mistakesCount: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  subjects,
  exams,
  questions,
  onNavigate,
  onStartExam,
  onPracticeMistakes,
  mistakesCount
}) => {
  const [syllabusView, setSyllabusView] = useState<'card' | 'list'>('card');
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({
    papers: true,
    quickRef: true,
    visual: true,
    syllabus: false,
    stats: false,
    strategy: false
  });

  const allExpanded = Object.values(openCards).every(Boolean);
  const toggleAllCards = () => {
    const next = !allExpanded;
    setOpenCards({ papers: next, quickRef: next, visual: next, syllabus: next, stats: next, strategy: next });
  };

  const setCardOpen = (key: string, val: boolean) =>
    setOpenCards(prev => ({ ...prev, [key]: val }));

  const stats: AibeStatistic[] = statisticsData as AibeStatistic[];
  const syllabusSubjects = subjects.filter(s => s.id !== 'general-law');

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* SECTION 1: EXECUTIVE AIBE COMMAND HERO */}
      <section className="bg-gradient-to-br from-[#7F1D1D] via-[#9B1C31] to-[#1A365D] text-white rounded-2xl p-4 sm:p-6 shadow-sm border border-[#7F1D1D] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBBC05] text-[#1F2937] text-[10px] font-mono font-extrabold uppercase tracking-wider">
                <Scale className="w-3 h-3" />
                Bar Council of India · AIBE
              </span>
              <span className="text-[11px] font-mono text-white/85">
                18 Official Papers (IV–XXI) · Zero Negative Marking · Free &amp; Offline
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              AIBE Legal Examination Preparation Centre
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              Built for rapid Bare-Act mastery: solve official AIBE IV–XXI papers, revise high-weightage subjects in the Learning Library, and lock in 45%+ qualifying accuracy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {exams[0] && (
              <button
                type="button"
                onClick={() => onStartExam(exams[0])}
                className="px-4 py-2.5 rounded-xl bg-[#FBBC05] hover:bg-[#F59E0B] text-[#1F2937] font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4" />
                <span>Start Latest ({exams[0].name.replace(/ \(\d{4}\)/, '')})</span>
              </button>
            )}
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

        {/* 4 Primary Action Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            {
              title: 'Learning Library',
              meta: 'Explainers · Bare Acts · Practice',
              desc: 'In-app subject centres, case briefs & rapid revision',
              icon: Library,
              action: () => onNavigate('learning-library'),
              accent: 'bg-white text-[#9B1C31] border-white'
            },
            {
              title: 'Previous Year Papers',
              meta: `${exams.length} Official AIBE Sets`,
              desc: 'Timed 100-question simulations with withdrawn Q tracking',
              icon: FileText,
              action: () => onNavigate('papers'),
              accent: 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            },
            {
              title: 'Legal Quick Reference',
              meta: 'Mind Maps · 5-Part Case Briefs',
              desc: 'Section connectors, traps & 15-minute revision paths',
              icon: Compass,
              action: () => onNavigate('quick-ref', 'constitutional-law'),
              accent: 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            },
            {
              title: 'Strategy & Priority Matrix',
              meta: '7 / 15 / 30-Day Study Plans',
              desc: 'Critical 66-mark subjects & most-repeated AIBE concepts',
              icon: Sparkles,
              action: () => onNavigate('strategy-overview'),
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

        {/* 4-Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/15 text-xs">
          <div className="px-3 py-2 rounded-xl bg-black/20 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#FBBC05]">{questions.length}+</span>
            <span className="text-[11px] text-white/85 truncate">Official PYQs</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/20 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-white">{exams.length}</span>
            <span className="text-[11px] text-white/85 truncate">AIBE IV–XXI</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/20 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#86EFAC]">100</span>
            <span className="text-[11px] text-white/85 truncate">Qs / Exam</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/20 flex items-baseline justify-between gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#FDE68A]">45%</span>
            <span className="text-[11px] text-white/85 truncate">Pass Cutoff</span>
          </div>
        </div>
      </section>

      {/* Flagged Mistakes Callout */}
      {mistakesCount > 0 && (
        <div className="bg-[#FFF5F5] rounded-2xl border border-[#FEB2B2] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-serif font-bold text-[#9B2C2C]">
              Review {mistakesCount} flagged question{mistakesCount > 1 ? 's' : ''}
            </h3>
            <p className="text-xs text-[#742A2A] mt-0.5">
              Reinforce statutory sections on missed questions before your next 100-question AIBE paper.
            </p>
          </div>
          <button
            type="button"
            onClick={onPracticeMistakes}
            className="px-4 py-2 bg-[#C53030] hover:bg-[#9B2C2C] text-white text-xs font-semibold rounded-xl flex items-center gap-2 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Practice Mistakes ({mistakesCount})</span>
          </button>
        </div>
      )}

      {/* CARD 1: AIBE PREVIOUS YEAR PAPERS */}
      <CollapsibleSectionCard
        title={`AIBE Exam Papers (${exams.length} Official Sets)`}
        subtitle="Launch any AIBE IV–XXI paper in full 3-hour exam mode with official answer keys"
        badge="IV – XXI"
        icon={<FileText className="w-4 h-4" />}
        tone="crimson"
        open={openCards.papers}
        onToggle={v => setCardOpen('papers', v)}
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('papers')}
            className="text-xs font-semibold text-[#C70234] hover:underline flex items-center gap-1"
          >
            <span className="hidden sm:inline">All Papers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
          {exams.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => onStartExam(ex)}
              className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-all border text-center sm:text-left ${
                idx === 0
                  ? 'bg-[#C70234] text-white font-bold border-[#C70234] hover:bg-[#B6263A]'
                  : idx < 4
                  ? 'bg-[#E8F0FE] hover:bg-[#1A73E8] hover:text-white text-[#1A73E8] font-bold border-[#1A73E8]/30'
                  : 'bg-[#FAF8F5] hover:bg-white text-[#202124] font-medium border-[#DADCE0]'
              }`}
              title={`${ex.name} - 100 Questions`}
            >
              {ex.name.replace(/ \(\d{4}\)/, '')}
              <span className="text-[10px] ml-0.5 opacity-75">({ex.year})</span>
            </button>
          ))}
        </div>
      </CollapsibleSectionCard>

      {/* CARD 2: LEGAL QUICK REFERENCE PER SUBJECT */}
      <CollapsibleSectionCard
        title={`Legal Quick Reference (${syllabusSubjects.length} BCI Subjects)`}
        subtitle="Rapid revision maps, statutory sections, exceptions & leading cases per subject"
        badge="Quick Ref"
        icon={<Compass className="w-4 h-4" />}
        tone="navy"
        open={openCards.quickRef}
        onToggle={v => setCardOpen('quickRef', v)}
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('quick-ref')}
            className="text-xs font-semibold text-[#1A365D] hover:underline flex items-center gap-1"
          >
            <span className="hidden sm:inline">Quick Ref Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
          {syllabusSubjects.map(sub => {
            const hasQuickRef = Boolean(QUICK_REF[sub.id]);
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onNavigate('quick-ref', sub.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] transition-all border flex items-center justify-between sm:justify-start gap-1.5 ${
                  hasQuickRef
                    ? 'bg-[#1A365D] text-white font-bold border-[#1A365D] hover:bg-[#2A4A7F]'
                    : 'bg-[#FAF8F5] hover:bg-white text-[#202124] font-medium border-[#DADCE0]'
                }`}
              >
                <span className="truncate">{sub.shortName || sub.name}</span>
                <span
                  className={`text-[10px] px-1 rounded font-mono shrink-0 ${
                    hasQuickRef ? 'bg-white/20 text-white font-bold' : 'bg-[#EFECE6] text-[#5F6368]'
                  }`}
                >
                  {sub.weightageQuestions}Q
                </span>
              </button>
            );
          })}
        </div>
      </CollapsibleSectionCard>

      {/* CARD 3: VISUAL LEARNING, RADIAL MIND MAPS & FLOWCHARTS */}
      <CollapsibleSectionCard
        title="Visual Learning, Radial Mind Maps & Flowcharts"
        subtitle="Interactive chapter trees, BNS/BNSS/BSA comparison maps & memory tricks"
        badge="Visual Hub"
        icon={<Network className="w-4 h-4" />}
        tone="crimson"
        open={openCards.visual}
        onToggle={v => setCardOpen('visual', v)}
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('visual-learning')}
            className="text-xs font-semibold text-[#C70234] hover:underline flex items-center gap-1"
          >
            <span className="hidden sm:inline">Visual Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
            {[
              { id: 'constitution', label: 'Constitution Full Map', cls: 'bg-[#C70234] text-white border-[#C70234]' },
              { id: 'cpc', label: 'CPC Mindmap', cls: 'bg-[#1A73E8] text-white border-[#1A73E8]' },
              { id: 'evidence-bsa', label: 'Evidence / BSA Map', cls: 'bg-[#1A73E8] text-white border-[#1A73E8]' },
              { id: 'ipc-bns', label: 'BNS 2023 Radial Map', cls: 'bg-[#FBBC05] text-[#202124] border-[#D97706]' },
              { id: 'crpc-bnss', label: 'CrPC / BNSS Map', cls: 'bg-[#1A73E8] text-white border-[#1A73E8]' },
              { id: 'family-law', label: 'Family Law Radial Map', cls: 'bg-[#FBBC05] text-[#202124] border-[#D97706]' }
            ].map(m => (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate('visual-learning', m.id)}
                className={`px-2.5 py-2 sm:py-1.5 rounded-lg font-mono text-[11px] font-bold border text-center sm:text-left leading-tight ${m.cls}`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0ECE6]">
            <button
              type="button"
              onClick={() => onNavigate('mindmaps')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E8F0FE] text-[#1A73E8] border border-[#1A73E8]/30 flex items-center gap-1.5"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Mind Maps &amp; Flowcharts</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('memory-tips')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FCE8EF] text-[#C70234] border border-[#C70234]/25 flex items-center gap-1.5"
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Memory Tips &amp; Tricks</span>
            </button>
          </div>
        </div>
      </CollapsibleSectionCard>

      {/* CARD 4: CURRENT AIBE SYLLABUS & 19-SUBJECT WEIGHTAGE (COLLAPSIBLE) */}
      <CollapsibleSectionCard
        title="Current AIBE Syllabus & 19-Subject Weightage"
        subtitle="Official BCI 100-question blueprint sorted by priority tier"
        badge="100 Marks"
        icon={<BookOpen className="w-4 h-4" />}
        tone="navy"
        open={openCards.syllabus}
        onToggle={v => setCardOpen('syllabus', v)}
        headerAction={
          <div className="flex items-center gap-0.5 bg-white p-0.5 rounded-lg border border-[#E8E2DA]">
            <button
              type="button"
              onClick={() => setSyllabusView('card')}
              className={`p-1 rounded ${syllabusView === 'card' ? 'bg-[#1A365D] text-white' : 'text-[#718096]'}`}
              aria-label="Card View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSyllabusView('list')}
              className={`p-1 rounded ${syllabusView === 'list' ? 'bg-[#1A365D] text-white' : 'text-[#718096]'}`}
              aria-label="List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        }
      >
        {syllabusView === 'card' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {syllabusSubjects.map(sub => (
              <div
                key={sub.id}
                className="bg-[#FAF8F5] rounded-xl border border-[#E8E2DA] p-3 flex flex-col justify-between hover:bg-white hover:border-[#1A365D]/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        sub.priority === 'Critical'
                          ? 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]'
                          : sub.priority === 'High'
                          ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                          : 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]'
                      }`}
                    >
                      {sub.priority}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#1A365D] bg-white px-2 py-0.5 rounded border border-[#E8E2DA]">
                      {sub.officialWeightage}Q
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#1A365D] leading-snug">{sub.name}</h3>
                </div>
                <div className="pt-2.5 border-t border-[#EAE5DD] mt-2.5 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-[#718096]">{sub.questionCount} in Bank</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('subjects')}
                    className="text-xs font-semibold text-[#1A365D] hover:underline flex items-center gap-1"
                  >
                    <span>Practice</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#4A5568]">
              <thead className="bg-[#FAF8F5] text-[#1A365D] font-mono uppercase text-[10px] border-b border-[#E8E2DA]">
                <tr>
                  <th className="px-3 py-2">Subject</th>
                  <th className="px-3 py-2 text-center">Weightage</th>
                  <th className="px-3 py-2 text-center">Priority</th>
                  <th className="px-3 py-2 text-center">Bank</th>
                  <th className="px-3 py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE6] font-serif">
                {syllabusSubjects.map(sub => (
                  <tr key={sub.id} className="hover:bg-[#FAF8F5]">
                    <td className="px-3 py-2 font-bold text-[#1A365D]">{sub.name}</td>
                    <td className="px-3 py-2 text-center font-mono font-bold text-[#1A365D]">{sub.officialWeightage}</td>
                    <td className="px-3 py-2 text-center font-mono text-[10px] font-bold">{sub.priority}</td>
                    <td className="px-3 py-2 text-center font-mono">{sub.questionCount}</td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate('subjects')}
                        className="px-2 py-0.5 rounded bg-[#E8F0FE] text-[#1A365D] hover:bg-[#1A365D] hover:text-white font-mono text-[10px]"
                      >
                        Practice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CollapsibleSectionCard>

      {/* CARD 5: AIBE EXAM PATTERN & OFFICIAL PASS STATISTICS (COLLAPSIBLE) */}
      <CollapsibleSectionCard
        title="AIBE Exam Pattern & Historical Pass Statistics"
        subtitle="Official BCI structure (100 Qs, 3 hrs, no negative marking) & candidate turnout records"
        badge="BCI Records"
        icon={<BarChart2 className="w-4 h-4" />}
        tone="amber"
        open={openCards.stats}
        onToggle={v => setCardOpen('stats', v)}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
            {[
              { label: 'Questions', value: '100', sub: '1 Mark Each' },
              { label: 'Duration', value: '3 Hours', sub: '180 Minutes' },
              { label: 'Format', value: 'MCQ', sub: 'Offline / OMR' },
              { label: 'Negative Mark', value: 'None', sub: 'Attempt All 100' },
              { label: 'Qualifying', value: '45%', sub: '40% for SC/ST' }
            ].map(item => (
              <div key={item.label} className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA]">
                <span className="text-[10px] font-mono text-[#718096] uppercase block">{item.label}</span>
                <span className="text-xl font-serif font-bold text-[#1A365D] block">{item.value}</span>
                <span className="text-[11px] text-[#4A5568]">{item.sub}</span>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto border border-[#E8E2DA] rounded-xl">
            <table className="w-full text-left text-xs text-[#4A5568]">
              <thead className="bg-[#FAF8F5] text-[#1A365D] font-mono uppercase text-[10px] border-b border-[#E8E2DA]">
                <tr>
                  <th className="px-3 py-2.5">Examination</th>
                  <th className="px-3 py-2.5">Date</th>
                  <th className="px-3 py-2.5 text-right">Appeared</th>
                  <th className="px-3 py-2.5 text-right">Passed</th>
                  <th className="px-3 py-2.5 text-right">Pass %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE6] font-mono">
                {stats.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF8F5]">
                    <td className="px-3 py-2.5 font-serif font-bold text-[#1A365D]">{row.examName}</td>
                    <td className="px-3 py-2.5 text-[#718096]">{row.examDate}</td>
                    <td className="px-3 py-2.5 text-right font-semibold text-[#1A365D]">
                      {typeof row.appeared === 'number' ? row.appeared.toLocaleString('en-IN') : row.appeared}
                    </td>
                    <td className="px-3 py-2.5 text-right font-semibold text-[#22543D]">
                      {typeof row.passed === 'number' ? row.passed.toLocaleString('en-IN') : row.passed}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {row.passPercentage ? (
                        <span className="px-2 py-0.5 rounded font-bold bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0]">
                          {row.passPercentage}%
                        </span>
                      ) : (
                        <span className="text-[#A0AEC0] italic text-[11px]">N/A</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CollapsibleSectionCard>

      {/* CARD 6: PREPARATION STRATEGY MODULES (COLLAPSIBLE) */}
      <CollapsibleSectionCard
        title="AIBE Preparation Strategy & Study Timelines"
        subtitle="Priority matrix, repeat-topic tracker, 7/15/30-day plans & mistake review"
        badge="Strategy"
        icon={<Sparkles className="w-4 h-4" />}
        tone="crimson"
        open={openCards.strategy}
        onToggle={v => setCardOpen('strategy', v)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { tag: 'Focus Areas', title: 'Subject Priority Matrix', desc: 'Critical (66 Qs), High (26 Qs) & Medium breakdown.', cta: 'View Priority', tab: 'strategy-priority' },
            { tag: 'Past Trends', title: 'What Repeats Most', desc: 'Arts. 14/19/21, Res Judicata, Default Bail & landmark cases.', cta: 'Explore Repeats', tab: 'strategy-repeats' },
            { tag: 'Study Plans', title: '7, 15 & 30-Day Plans', desc: 'Day-by-day calendars for crash revision or mastery.', cta: 'Select Plan', tab: 'strategy-plans' },
            { tag: 'Weak Spots', title: 'Practice My Mistakes', desc: 'Automatically review previously missed questions.', cta: `${mistakesCount} Flagged`, tab: 'mistakes' }
          ].map(card => (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="text-left p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] hover:bg-white hover:border-[#C70234] transition-all flex flex-col justify-between gap-2 group"
            >
              <div>
                <span className="text-[10px] font-mono text-[#C70234] uppercase font-bold">{card.tag}</span>
                <h3 className="text-sm font-serif font-bold text-[#1A365D] mt-0.5">{card.title}</h3>
                <p className="text-[11px] text-[#4A5568] mt-1">{card.desc}</p>
              </div>
              <div className="pt-2 border-t border-[#EAE5DD] flex items-center justify-between text-xs font-semibold text-[#C70234]">
                <span>{card.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </CollapsibleSectionCard>
    </div>
  );
};

import React, { useState, useMemo, useEffect } from 'react';
import {
  JUDGMENT_WRITING_MODULES,
  ENGLISH_WRITING_MODULES,
  ESSAY_MODULES,
  type WritingCategoryType,
  type WritingModule
} from '../data/judiciary-writing';
import { formatWritingModule, type StructuredStep } from '../utils/writingFormatter';
import {
  Gavel,
  BookOpen,
  FileText,
  PenTool,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Scale,
  ListChecks,
  Printer
} from 'lucide-react';

interface JudiciaryWritingViewProps {
  initialCategory?: WritingCategoryType;
  onNavigate?: (tab: string) => void;
}

export const JudiciaryWritingView: React.FC<JudiciaryWritingViewProps> = ({
  initialCategory = 'judgment-writing',
  onNavigate
}) => {
  const [activeCategory, setActiveCategory] = useState<WritingCategoryType>(initialCategory);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModule, setActiveModule] = useState<WritingModule | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  useEffect(() => {
    setActiveCategory(initialCategory);
    setSelectedSubCategory('all');
  }, [initialCategory]);

  const currentPool = useMemo(() => {
    if (activeCategory === 'judgment-writing') return JUDGMENT_WRITING_MODULES;
    if (activeCategory === 'english-writing') return ENGLISH_WRITING_MODULES;
    return ESSAY_MODULES;
  }, [activeCategory]);

  const subCategories = useMemo(
    () => Array.from(new Set(currentPool.map(m => m.category))),
    [currentPool]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentPool.filter(m => {
      if (selectedSubCategory !== 'all' && m.category !== selectedSubCategory) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.content.toLowerCase().includes(q)
      );
    });
  }, [currentPool, selectedSubCategory, searchQuery]);

  const structuredSteps = useMemo<StructuredStep[]>(() => {
    if (!activeModule) return [];
    return formatWritingModule(activeModule);
  }, [activeModule]);

  useEffect(() => {
    if (!activeModule) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModule(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModule]);

  const activeIdx = activeModule ? filtered.findIndex(m => m.id === activeModule.id) : -1;

  const scrollToStep = (stepId: string) => {
    const el = document.getElementById(stepId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const categoryTabs: {
    id: WritingCategoryType;
    label: string;
    shortLabel: string;
    count: number;
    desc: string;
    templateHint: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'judgment-writing',
      label: 'Judgment Writing',
      shortLabel: 'Judgment Writing',
      count: JUDGMENT_WRITING_MODULES.length,
      desc: '5 Criminal + 5 Civil model judgments',
      templateHint: 'Facts → Cause Title → Submissions → Issues → Final Order',
      icon: Gavel
    },
    {
      id: 'english-writing',
      label: 'English Writing & Grammar',
      shortLabel: 'English Writing',
      count: ENGLISH_WRITING_MODULES.length,
      desc: 'Grammar, idioms, voices & vocabulary',
      templateHint: 'Rule Cards & Structured Practice Sets',
      icon: BookOpen
    },
    {
      id: 'essay',
      label: 'Essay Writing',
      shortLabel: 'Essay Writing',
      count: ESSAY_MODULES.length,
      desc: '10 constitutional & legal essays',
      templateHint: 'Intro → Legal Framework → Analysis → Way Forward',
      icon: PenTool
    }
  ];

  const textScaleClass =
    fontSize === 'large'
      ? 'text-[16px] sm:text-[17px] leading-[1.85]'
      : 'text-[14px] sm:text-[15px] leading-[1.75]';

  const renderStepCard = (step: StructuredStep) => {
    // 1. Authentic Indian Court Cause Title Template
    if (step.kind === 'court-header') {
      return (
        <section
          key={step.id}
          id={step.id}
          className="rounded-2xl border-2 border-[#1A365D]/25 bg-[#FAF8F5] p-5 sm:p-7 space-y-4 scroll-mt-4"
        >
          <div className="flex items-center justify-between border-b border-[#E8E2DA] pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#1A365D]">
              <Scale className="w-3.5 h-3.5 text-[#C05621]" />
              Step {String(step.stepNumber).padStart(2, '0')} · {step.label}
            </span>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#1A365D] text-white">
              Court Format
            </span>
          </div>

          <div className="text-center space-y-1.5 py-2">
            {step.paragraphs.map((line, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-serif font-extrabold text-base sm:text-lg tracking-wide text-[#1A365D] uppercase'
                    : 'font-serif font-semibold text-sm sm:text-base text-[#2D3748]'
                }
              >
                {line}
              </p>
            ))}
          </div>

          {step.keyValues && step.keyValues.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#E8E2DA]">
              {step.keyValues.map((kv, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg border border-[#E8E2DA] px-3 py-2 text-xs flex flex-col"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#718096] font-bold">
                    {kv.key}
                  </span>
                  <span className="font-serif text-sm text-[#1A365D] font-semibold mt-0.5">
                    {kv.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    // 2. Structured Q&A / Vocabulary Practice Bank Grid (English)
    if (step.kind === 'qa-list' && step.qaItems) {
      return (
        <section
          key={step.id}
          id={step.id}
          className="rounded-2xl border border-[#E8E2DA] bg-white p-5 sm:p-6 space-y-4 scroll-mt-4"
        >
          <div className="flex items-center justify-between border-b border-[#F0ECE6] pb-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1A365D]">
              Step {String(step.stepNumber).padStart(2, '0')} · {step.label}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {step.qaItems.map((item, idx) => (
              <div
                key={`${step.id}-${idx}`}
                className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5"
              >
                <div className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-[#1A365D] text-white font-mono text-[10px] font-bold shrink-0 mt-0.5">
                    #{item.num}
                  </span>
                  <p className="font-serif font-semibold text-sm text-[#1A365D] leading-snug">
                    {item.prompt}
                  </p>
                </div>
                {item.details && item.details.length > 0 && (
                  <div className="pl-7 text-xs text-[#5F6368] space-y-0.5">
                    {item.details.map((d, j) => (
                      <p key={j}>{d}</p>
                    ))}
                  </div>
                )}
                {item.answer && (
                  <div className="pl-7 pt-1">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#22543D] text-xs font-semibold">
                      Ans: {item.answer}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    }

    // 3. Standard / Facts / Issues / Final Order / Grammar Rule Step Card
    const stylesByKind: Record<
      string,
      { wrap: string; badge: string; titleColor: string }
    > = {
      facts: {
        wrap: 'bg-amber-50/50 border-amber-200/80 border-l-4 border-l-[#C05621]',
        badge: 'bg-amber-100 text-[#C05621]',
        titleColor: 'text-[#1A365D]'
      },
      issues: {
        wrap: 'bg-blue-50/40 border-blue-200/80 border-l-4 border-l-[#2B6CB0]',
        badge: 'bg-blue-100 text-[#1A365D]',
        titleColor: 'text-[#1A365D]'
      },
      order: {
        wrap: 'bg-emerald-50/50 border-emerald-200/80 border-l-4 border-l-[#22543D]',
        badge: 'bg-emerald-100 text-[#22543D]',
        titleColor: 'text-[#22543D]'
      },
      rule: {
        wrap: 'bg-white border-[#E8E2DA] border-l-4 border-l-[#1A365D]',
        badge: 'bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA]',
        titleColor: 'text-[#1A365D]'
      },
      section: {
        wrap: 'bg-white border-[#E8E2DA]',
        badge: 'bg-[#FAF8F5] text-[#4A5568] border border-[#E8E2DA]',
        titleColor: 'text-[#1A365D]'
      }
    };

    const st = stylesByKind[step.kind] || stylesByKind.section;

    return (
      <section
        key={step.id}
        id={step.id}
        className={`rounded-2xl border p-5 sm:p-6 space-y-3.5 scroll-mt-4 ${st.wrap}`}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/5">
          <div className="flex items-center gap-2.5">
            <span className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-bold ${st.badge}`}>
              STEP {String(step.stepNumber).padStart(2, '0')}
            </span>
            <h3 className={`font-serif font-bold text-base sm:text-lg ${st.titleColor}`}>
              {step.label}
            </h3>
          </div>
          {step.kind === 'order' && <CheckCircle2 className="w-4 h-4 text-[#22543D] shrink-0" />}
          {step.kind === 'issues' && <ListChecks className="w-4 h-4 text-[#2B6CB0] shrink-0" />}
        </div>

        {step.paragraphs.length > 0 && (
          <div className={`space-y-3 font-serif text-[#2D3748] ${textScaleClass}`}>
            {step.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        )}

        {step.bullets && step.bullets.length > 0 && (
          <ul className={`space-y-2 pt-1 font-serif text-[#2D3748] ${textScaleClass}`}>
            {step.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C05621] mt-2.5 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 sm:p-8 shadow-[0_2px_10px_rgba(26,54,93,0.04)] space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A365D]/5 border border-[#1A365D]/15 text-[#1A365D] text-[11px] font-mono font-semibold">
              <PenTool className="w-3.5 h-3.5 text-[#C05621]" />
              <span>Structured Judicial Mains & Language Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1A365D]">
              Judgment, English & Essay Writing
            </h1>
            <p className="text-xs sm:text-sm text-[#5F6368] font-serif max-w-2xl">
              Step-by-step templates with court cause titles, issues for determination, grammar rule cards, and structured legal essays — designed for clean reading on phone, tablet, and desktop.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="px-4 py-2.5 rounded-xl bg-[#1A365D] hover:bg-[#2B6CB0] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D69E2E]" />
              <span>Switch to MCQ Practice (1,240 Qs)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 3 Primary Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#F0ECE6]">
          {categoryTabs.map(tab => {
            const Icon = tab.icon;
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.id);
                  setSelectedSubCategory('all');
                }}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  active
                    ? 'bg-[#1A365D] text-white border-[#1A365D] shadow-sm'
                    : 'bg-[#FAF8F5] text-[#1A365D] border-[#E8E2DA] hover:bg-white'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active ? 'bg-white/15 text-[#D69E2E]' : 'bg-white text-[#1A365D] border border-[#E8E2DA]'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm">{tab.shortLabel}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                        active ? 'bg-[#D69E2E] text-[#1A365D]' : 'bg-white text-[#4A5568] border border-[#E8E2DA]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </div>
                  <span className={`block text-[11px] mt-0.5 ${active ? 'text-slate-200' : 'text-[#718096]'}`}>
                    {tab.desc}
                  </span>
                  <span className={`block text-[10px] font-mono mt-1.5 truncate ${active ? 'text-amber-300' : 'text-[#C05621]'}`}>
                    {tab.templateHint}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search + Sub-Category Filter */}
      <div className="bg-white p-3.5 rounded-xl border border-[#E8E2DA] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={`Search inside ${categoryTabs.find(t => t.id === activeCategory)?.label}...`}
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#E8E2DA] rounded-lg text-xs text-[#191919] placeholder-[#718096] focus:outline-hidden focus:bg-white focus:border-[#1A365D]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSubCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              selectedSubCategory === 'all'
                ? 'bg-[#C05621] text-white border-[#C05621]'
                : 'bg-[#FAF8F5] text-[#4A5568] border-[#E8E2DA] hover:text-[#1A365D]'
            }`}
          >
            All ({currentPool.length})
          </button>
          {subCategories.map(sc => (
            <button
              key={sc}
              type="button"
              onClick={() => setSelectedSubCategory(sc)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                selectedSubCategory === sc
                  ? 'bg-[#C05621] text-white border-[#C05621] font-semibold'
                  : 'bg-white text-[#2D3748] border-[#E8E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              {sc}
            </button>
          ))}
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((mod, idx) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => {
              setActiveModule(mod);
              setIsExpanded(true);
            }}
            className="text-left bg-white rounded-xl border border-[#E8E2DA] hover:border-[#1A365D]/40 p-5 flex flex-col justify-between gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.02)] hover:shadow-md transition-all group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] font-semibold">
                  {String(idx + 1).padStart(2, '0')} · {mod.category}
                </span>
                <span className="text-[#718096]">{mod.wordCount.toLocaleString()} words</span>
              </div>
              <h2 className="font-serif font-bold text-base text-[#1A365D] group-hover:text-[#C05621] transition-colors leading-snug">
                {mod.title}
              </h2>
              <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-3 font-serif">
                {mod.summary}
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#F0ECE6] flex items-center justify-between text-[11px] font-mono text-[#718096]">
              <span>Structured Step View</span>
              <span className="text-[#C05621] font-semibold">Read Template →</span>
            </div>
          </button>
        ))}
      </div>

      {/* Expanded Step-by-Step Judicial Reader Modal */}
      {activeModule && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModule.title}
          className={`fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center ${
            isExpanded ? 'p-0 sm:p-3' : 'p-0 sm:p-6'
          }`}
          onClick={() => setActiveModule(null)}
        >
          <div
            className={`bg-[#FAF8F5] w-full border border-[#E8E2DA] shadow-2xl flex flex-col overflow-hidden transition-all ${
              isExpanded
                ? 'h-full sm:h-[96vh] sm:max-w-6xl sm:rounded-2xl'
                : 'max-h-[88vh] sm:max-w-3xl rounded-t-2xl sm:rounded-2xl'
            }`}
            onClick={e => e.stopPropagation()}
          >
            {/* Top Reader Toolbar */}
            <div className="px-4 sm:px-6 py-4 border-b border-[#E8E2DA] bg-white flex items-start justify-between gap-3 shrink-0">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#1A365D] text-white font-semibold">
                    {activeModule.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] text-[#4A5568]">
                    {structuredSteps.length} Steps · {activeModule.wordCount.toLocaleString()} words
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#1A365D] leading-snug">
                  {activeModule.title}
                </h2>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setFontSize(f => (f === 'normal' ? 'large' : 'normal'))}
                  className="px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] border border-[#E8E2DA] text-xs font-mono font-bold text-[#1A365D]"
                  title="Toggle comfortable reading font size"
                >
                  {fontSize === 'normal' ? 'A+' : 'A−'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] border border-[#E8E2DA] text-[#1A365D]"
                  title="Print"
                  aria-label="Print"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded(e => !e)}
                  className="hidden sm:inline-flex p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] border border-[#E8E2DA] text-[#1A365D]"
                  title={isExpanded ? 'Compact view' : 'Expand full screen'}
                  aria-label="Toggle expanded view"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule(null)}
                  className="p-1.5 rounded-lg text-[#4A5568] hover:bg-[#FAF8F5] border border-transparent hover:border-[#E8E2DA]"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Horizontal Step Jump Strip */}
            {structuredSteps.length > 1 && (
              <div className="lg:hidden px-4 py-2.5 bg-white border-b border-[#E8E2DA] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                {structuredSteps.map(step => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(step.id)}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#1A365D] hover:text-white border border-[#E8E2DA] text-[11px] font-mono font-semibold text-[#1A365D] shrink-0 transition-colors"
                  >
                    {String(step.stepNumber).padStart(2, '0')} · {step.label}
                  </button>
                ))}
              </div>
            )}

            {/* Main Body: Left Step Navigator (Desktop Expanded) + Structured Step Cards */}
            <div className="flex-1 flex overflow-hidden">
              {isExpanded && structuredSteps.length > 1 && (
                <aside className="hidden lg:flex flex-col w-64 border-r border-[#E8E2DA] bg-white p-4 overflow-y-auto shrink-0 space-y-1.5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096] px-2 pb-1">
                    Step Outline ({structuredSteps.length})
                  </div>
                  {structuredSteps.map(step => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => scrollToStep(step.id)}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF8F5] text-xs text-[#2D3748] hover:text-[#1A365D] transition-colors flex items-start gap-2"
                    >
                      <span className="font-mono text-[10px] font-bold text-[#C05621] mt-0.5 shrink-0">
                        {String(step.stepNumber).padStart(2, '0')}
                      </span>
                      <span className="font-medium leading-snug">{step.label}</span>
                    </button>
                  ))}
                </aside>
              )}

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <div className="max-w-3xl mx-auto space-y-5">
                  {structuredSteps.map(step => renderStepCard(step))}

                  <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-[#718096]">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>Source PDF: {activeModule.sourceFile} ({activeModule.pageRange})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Prev / Next Bar */}
            <div className="px-4 sm:px-6 py-3 border-t border-[#E8E2DA] bg-white flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setActiveModule(filtered[activeIdx - 1])}
                className="px-3.5 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] border border-[#E8E2DA] text-xs font-semibold text-[#1A365D] disabled:opacity-40 flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="text-[11px] font-mono text-[#718096]">
                {activeIdx + 1} / {filtered.length}
              </span>
              <button
                type="button"
                disabled={activeIdx < 0 || activeIdx >= filtered.length - 1}
                onClick={() =>
                  activeIdx >= 0 && activeIdx < filtered.length - 1 && setActiveModule(filtered[activeIdx + 1])
                }
                className="px-3.5 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#E8E2DA] border border-[#E8E2DA] text-xs font-semibold text-[#1A365D] disabled:opacity-40 flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

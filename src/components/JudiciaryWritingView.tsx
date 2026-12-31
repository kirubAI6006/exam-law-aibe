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
      ? 'text-[15px] sm:text-[16px] leading-[1.75]'
      : 'text-[13.5px] sm:text-[14.5px] leading-[1.68]';

  const renderStepCard = (step: StructuredStep) => {
    // 1. Authentic Indian Court Cause Title Template (Green & Yellow Accent)
    if (step.kind === 'court-header') {
      return (
        <section
          key={step.id}
          id={step.id}
          className="rounded-xl border border-[#166534]/30 bg-[#E6F4EA]/35 p-3.5 sm:p-4 space-y-3 scroll-mt-3"
        >
          <div className="flex items-center justify-between border-b border-[#166534]/15 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#166534]">
              <Scale className="w-3.5 h-3.5 text-[#B45309]" />
              Step {String(step.stepNumber).padStart(2, '0')} · {step.label}
            </span>
            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#166534] text-[#FBBC05]">
              Court Format
            </span>
          </div>

          <div className="text-center space-y-1 py-1">
            {step.paragraphs.map((line, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-serif font-extrabold text-sm sm:text-base tracking-wide text-[#166534] uppercase'
                    : 'font-serif font-semibold text-xs sm:text-sm text-[#202124]'
                }
              >
                {line}
              </p>
            ))}
          </div>

          {step.keyValues && step.keyValues.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-2 border-t border-[#166534]/15">
              {step.keyValues.map((kv, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg border border-[#DADCE0] px-2.5 py-1.5 text-xs flex flex-col"
                >
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#5F6368] font-bold">
                    {kv.key}
                  </span>
                  <span className="font-serif text-xs sm:text-sm text-[#166534] font-semibold mt-0.5">
                    {kv.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    // 2. Structured Q&A / Vocabulary Practice Bank Grid (English — Compact 2–3 Cols)
    if (step.kind === 'qa-list' && step.qaItems) {
      return (
        <section
          key={step.id}
          id={step.id}
          className="rounded-xl border border-[#DADCE0] bg-white p-3.5 sm:p-4 space-y-3 scroll-mt-3"
        >
          <div className="flex items-center justify-between border-b border-[#F0ECE6] pb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#166534]">
              Step {String(step.stepNumber).padStart(2, '0')} · {step.label}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {step.qaItems.map((item, idx) => (
              <div
                key={`${step.id}-${idx}`}
                className="p-2.5 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA] space-y-1"
              >
                <div className="flex items-start gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-[#166534] text-[#FBBC05] font-mono text-[10px] font-bold shrink-0 mt-0.5">
                    #{item.num}
                  </span>
                  <p className="font-serif font-semibold text-xs sm:text-sm text-[#202124] leading-snug">
                    {item.prompt}
                  </p>
                </div>
                {item.details && item.details.length > 0 && (
                  <div className="pl-6 text-[11px] text-[#5F6368] space-y-0.5 leading-snug">
                    {item.details.map((d, j) => (
                      <p key={j}>{d}</p>
                    ))}
                  </div>
                )}
                {item.answer && (
                  <div className="pl-6 pt-0.5">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#E6F4EA] border border-[#166534]/25 text-[#166534] text-[11px] font-semibold">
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

    // 3. Standard / Facts / Issues / Final Order / Grammar Rule Step Card (Green & Yellow Theme)
    const stylesByKind: Record<
      string,
      { wrap: string; badge: string; titleColor: string }
    > = {
      facts: {
        wrap: 'bg-[#FEF7E0]/55 border-[#F59E0B]/40 border-l-4 border-l-[#D97706]',
        badge: 'bg-[#FBBC05] text-[#202124]',
        titleColor: 'text-[#92400E]'
      },
      issues: {
        wrap: 'bg-[#E6F4EA]/35 border-[#166534]/25 border-l-4 border-l-[#15803D]',
        badge: 'bg-[#E6F4EA] text-[#166534] border border-[#166534]/25',
        titleColor: 'text-[#166534]'
      },
      order: {
        wrap: 'bg-[#E6F4EA]/65 border-[#166534]/35 border-l-4 border-l-[#166534]',
        badge: 'bg-[#166534] text-[#FBBC05]',
        titleColor: 'text-[#166534]'
      },
      rule: {
        wrap: 'bg-white border-[#DADCE0] border-l-4 border-l-[#166534]',
        badge: 'bg-[#E6F4EA] text-[#166534] border border-[#166534]/20',
        titleColor: 'text-[#166534]'
      },
      section: {
        wrap: 'bg-white border-[#DADCE0]',
        badge: 'bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/30',
        titleColor: 'text-[#202124]'
      }
    };

    const st = stylesByKind[step.kind] || stylesByKind.section;

    return (
      <section
        key={step.id}
        id={step.id}
        className={`rounded-xl border p-3.5 sm:p-4 space-y-2.5 scroll-mt-3 ${st.wrap}`}
      >
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-black/5">
          <div className="flex items-center gap-2">
            <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${st.badge}`}>
              {String(step.stepNumber).padStart(2, '0')}
            </span>
            <h3 className={`font-serif font-bold text-sm sm:text-base ${st.titleColor}`}>
              {step.label}
            </h3>
          </div>
          {step.kind === 'order' && <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0" />}
          {step.kind === 'issues' && <ListChecks className="w-4 h-4 text-[#166534] shrink-0" />}
        </div>

        {step.paragraphs.length > 0 && (
          <div className={`space-y-2 font-serif text-[#202124] ${textScaleClass}`}>
            {step.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        )}

        {step.bullets && step.bullets.length > 0 && (
          <ul className={`space-y-1.5 pt-0.5 font-serif text-[#202124] ${textScaleClass}`}>
            {step.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#166534] mt-2 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-3.5 font-sans">
      {/* Header */}
      <div className="bg-white rounded-xl border border-[#E8E2DA] p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E6F4EA] border border-[#166534]/20 text-[#166534] text-[10px] font-mono font-semibold">
              <PenTool className="w-3 h-3 text-[#166534]" />
              <span>Structured Judicial Mains & Language Hub</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#202124]">
              Judgment, English & Essay Writing
            </h1>
            <p className="text-xs text-[#5F6368] font-serif max-w-2xl">
              Step-by-step templates with court cause titles, issues, grammar rule cards, and model essays.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="px-3.5 py-2 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>MCQ Practice (1,240 Qs)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 3 Primary Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[#F0ECE6]">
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
                className={`p-3 rounded-xl border text-left transition-all flex items-start gap-2.5 ${
                  active
                    ? 'bg-[#166534] text-white border-[#166534] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#202124] border-[#E8E2DA] hover:bg-white'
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
        {filtered.map((mod, idx) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => {
              setActiveModule(mod);
              setIsExpanded(true);
            }}
            className="text-left bg-white rounded-xl border border-[#E8E2DA] hover:border-[#166534]/50 p-3.5 flex flex-col justify-between gap-2 shadow-2xs hover:shadow-sm transition-all group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] font-semibold">
                  {String(idx + 1).padStart(2, '0')} · {mod.category}
                </span>
                <span className="text-[#718096]">{mod.wordCount.toLocaleString()} words</span>
              </div>
              <h2 className="font-serif font-bold text-sm sm:text-base text-[#202124] group-hover:text-[#166534] transition-colors leading-snug">
                {mod.title}
              </h2>
              <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-3 font-serif">
                {mod.summary}
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE6] flex items-center justify-between text-[11px] font-mono text-[#718096]">
              <span>Structured Steps</span>
              <span className="text-[#166534] font-semibold">Read →</span>
            </div>
          </button>
        ))}
      </div>

      {/* Compact Green-Yellow Step-by-Step Judicial Reader Modal */}
      {activeModule && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModule.title}
          className={`fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center ${
            isExpanded ? 'p-0 sm:p-2.5' : 'p-0 sm:p-5'
          }`}
          onClick={() => setActiveModule(null)}
        >
          <div
            className={`bg-[#F8F9FA] w-full border border-[#DADCE0] border-t-4 border-t-[#166534] shadow-2xl flex flex-col overflow-hidden transition-all ${
              isExpanded
                ? 'h-full sm:h-[95vh] sm:max-w-6xl sm:rounded-xl'
                : 'max-h-[88vh] sm:max-w-3xl rounded-t-xl sm:rounded-xl'
            }`}
            onClick={e => e.stopPropagation()}
          >
            {/* Compact Top Reader Toolbar */}
            <div className="px-3.5 sm:px-5 py-2.5 border-b border-[#DADCE0] bg-white flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0 flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded bg-[#166534] text-[#FBBC05] font-mono text-[10px] font-bold uppercase shrink-0">
                  {activeModule.category}
                </span>
                <h2 className="font-serif text-sm sm:text-lg font-bold text-[#202124] truncate">
                  {activeModule.title}
                </h2>
                <span className="hidden md:inline-block px-2 py-0.5 rounded bg-[#FEF7E0] border border-[#F59E0B]/30 text-[#92400E] font-mono text-[10px] font-semibold shrink-0">
                  {structuredSteps.length} Steps · {activeModule.wordCount.toLocaleString()} words
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setFontSize(f => (f === 'normal' ? 'large' : 'normal'))}
                  className="px-2 py-1 rounded-md bg-[#E6F4EA] hover:bg-[#166534] hover:text-white border border-[#166534]/20 text-[11px] font-mono font-bold text-[#166534] transition-colors"
                  title="Toggle reading font size"
                >
                  {fontSize === 'normal' ? 'A+' : 'A−'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex p-1.5 rounded-md bg-[#F8F9FA] hover:bg-[#E6F4EA] border border-[#DADCE0] text-[#166534]"
                  title="Print"
                  aria-label="Print"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded(e => !e)}
                  className="hidden sm:inline-flex p-1.5 rounded-md bg-[#F8F9FA] hover:bg-[#E6F4EA] border border-[#DADCE0] text-[#166534]"
                  title={isExpanded ? 'Compact view' : 'Expand full screen'}
                  aria-label="Toggle expanded view"
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule(null)}
                  className="p-1.5 rounded-md text-[#5F6368] hover:bg-[#FEF7E0] hover:text-[#202124]"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile Horizontal Step Jump Strip */}
            {structuredSteps.length > 1 && (
              <div className="lg:hidden px-3 py-1.5 bg-white border-b border-[#DADCE0] flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0">
                {structuredSteps.map(step => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(step.id)}
                    className="px-2 py-1 rounded-md bg-[#E6F4EA]/70 hover:bg-[#166534] hover:text-white border border-[#166534]/20 text-[10px] font-mono font-semibold text-[#166534] shrink-0 transition-colors"
                  >
                    {String(step.stepNumber).padStart(2, '0')} · {step.label}
                  </button>
                ))}
              </div>
            )}

            {/* Main Body: Compact Left Step Navigator + Dense Readable Step Cards */}
            <div className="flex-1 flex overflow-hidden">
              {isExpanded && structuredSteps.length > 1 && (
                <aside className="hidden lg:flex flex-col w-52 border-r border-[#DADCE0] bg-white p-2.5 overflow-y-auto shrink-0 space-y-0.5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#166534] px-2 pb-1 border-b border-[#F0ECE6] mb-1">
                    Outline ({structuredSteps.length})
                  </div>
                  {structuredSteps.map(step => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => scrollToStep(step.id)}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-[#E6F4EA]/70 text-[11px] text-[#202124] hover:text-[#166534] transition-colors flex items-start gap-1.5"
                    >
                      <span className="font-mono text-[10px] font-bold text-[#B45309] mt-0.5 shrink-0">
                        {String(step.stepNumber).padStart(2, '0')}
                      </span>
                      <span className="font-medium leading-snug">{step.label}</span>
                    </button>
                  ))}
                </aside>
              )}

              <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-5">
                <div className="max-w-4xl mx-auto space-y-3">
                  {structuredSteps.map(step => renderStepCard(step))}

                  <div className="pt-1 flex items-center gap-1.5 text-[10px] font-mono text-[#718096]">
                    <FileText className="w-3 h-3 shrink-0" />
                    <span>Source: {activeModule.sourceFile} ({activeModule.pageRange})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Bottom Prev / Next Bar */}
            <div className="px-3.5 sm:px-5 py-2 border-t border-[#DADCE0] bg-white flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setActiveModule(filtered[activeIdx - 1])}
                className="px-3 py-1 rounded-md bg-[#E6F4EA] hover:bg-[#166534] hover:text-white border border-[#166534]/20 text-xs font-semibold text-[#166534] disabled:opacity-40 flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <span className="text-[11px] font-mono font-semibold text-[#5F6368]">
                {activeIdx + 1} / {filtered.length}
              </span>
              <button
                type="button"
                disabled={activeIdx < 0 || activeIdx >= filtered.length - 1}
                onClick={() =>
                  activeIdx >= 0 && activeIdx < filtered.length - 1 && setActiveModule(filtered[activeIdx + 1])
                }
                className="px-3 py-1 rounded-md bg-[#FBBC05] hover:bg-[#F59E0B] text-xs font-bold text-[#202124] disabled:opacity-40 flex items-center gap-1 transition-colors"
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

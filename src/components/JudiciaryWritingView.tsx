import React, { useState, useMemo, useEffect } from 'react';
import {
  JUDGMENT_WRITING_MODULES,
  ENGLISH_WRITING_MODULES,
  ESSAY_MODULES,
  type WritingCategoryType,
  type WritingModule
} from '../data/judiciary-writing';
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
  ArrowRight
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

  useEffect(() => {
    if (!activeModule) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModule(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModule]);

  const activeIdx = activeModule ? filtered.findIndex(m => m.id === activeModule.id) : -1;

  const categoryTabs: {
    id: WritingCategoryType;
    label: string;
    shortLabel: string;
    count: number;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'judgment-writing',
      label: 'Judgment Writing',
      shortLabel: 'Judgment Writing',
      count: JUDGMENT_WRITING_MODULES.length,
      desc: '5 Criminal + 5 Civil model judgments',
      icon: Gavel
    },
    {
      id: 'english-writing',
      label: 'English Writing & Grammar',
      shortLabel: 'English Writing',
      count: ENGLISH_WRITING_MODULES.length,
      desc: 'Grammar, idioms, voices & vocabulary',
      icon: BookOpen
    },
    {
      id: 'essay',
      label: 'Essay Writing',
      shortLabel: 'Essay Writing',
      count: ESSAY_MODULES.length,
      desc: '10 constitutional & legal essays',
      icon: PenTool
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 sm:p-8 shadow-[0_2px_10px_rgba(26,54,93,0.04)] space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A365D]/5 border border-[#1A365D]/15 text-[#1A365D] text-[11px] font-mono font-semibold">
              <PenTool className="w-3.5 h-3.5 text-[#C05621]" />
              <span>Civil Judge Mains & Language Preparation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1A365D]">
              Judgment, English & Essay Writing
            </h1>
            <p className="text-xs sm:text-sm text-[#5F6368] font-serif max-w-2xl">
              Model Criminal & Civil judgments, judiciary English grammar/vocabulary modules, and constitutional essays extracted for fast Mains revision.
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
        {filtered.map(mod => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setActiveModule(mod)}
            className="text-left bg-white rounded-xl border border-[#E8E2DA] hover:border-[#1A365D]/40 p-5 flex flex-col justify-between gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.02)] hover:shadow-md transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] font-semibold">
                  {mod.category}
                </span>
                <span className="text-[#718096]">{mod.pageRange} · {mod.wordCount.toLocaleString()} words</span>
              </div>
              <h2 className="font-serif font-bold text-base text-[#1A365D] group-hover:text-[#C05621] transition-colors leading-snug">
                {mod.title}
              </h2>
              <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-4 font-serif">
                {mod.summary}
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#F0ECE6] flex items-center justify-between text-[11px] font-mono text-[#718096]">
              <span>{mod.sourceFile}</span>
              <span className="text-[#C05621] font-semibold">Open Reader →</span>
            </div>
          </button>
        ))}
      </div>

      {/* Full In-Page Reader Modal */}
      {activeModule && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModule.title}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveModule(null)}
        >
          <div
            className="bg-white w-full sm:max-w-3xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl border border-[#E8E2DA] shadow-2xl flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-5 border-b border-[#E8E2DA] flex items-start justify-between gap-3 bg-[#FAF8F5]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#1A365D] text-white font-semibold">
                    {activeModule.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-[#E8E2DA] text-[#4A5568]">
                    {activeModule.pageRange} · {activeModule.wordCount.toLocaleString()} words
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A365D] leading-snug">
                  {activeModule.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule(null)}
                className="p-1.5 rounded-lg text-[#4A5568] hover:bg-white border border-transparent hover:border-[#E8E2DA]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
              <div className="text-sm sm:text-[15px] text-[#2D3748] font-serif leading-relaxed whitespace-pre-line">
                {activeModule.content}
              </div>

              <div className="pt-3 border-t border-[#F0ECE6] flex items-center gap-2 text-[11px] font-mono text-[#718096]">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Source PDF: {activeModule.sourceFile} ({activeModule.pageRange})</span>
              </div>
            </div>

            <div className="p-3.5 border-t border-[#E8E2DA] bg-[#FAF8F5] flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setActiveModule(filtered[activeIdx - 1])}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E8E2DA] text-xs font-semibold text-[#1A365D] disabled:opacity-40 flex items-center gap-1"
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
                onClick={() => activeIdx >= 0 && activeIdx < filtered.length - 1 && setActiveModule(filtered[activeIdx + 1])}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E8E2DA] text-xs font-semibold text-[#1A365D] disabled:opacity-40 flex items-center gap-1"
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

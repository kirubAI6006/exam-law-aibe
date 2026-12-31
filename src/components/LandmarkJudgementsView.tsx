import React, { useState, useMemo, useEffect } from 'react';
import {
  LANDMARK_JUDGEMENTS,
  LANDMARK_SUBJECTS,
  LANDMARK_CATEGORIES,
  type LandmarkJudgement,
  type LandmarkCategoryId
} from '../data/landmark-judgements';
import {
  Scale,
  Search,
  BookOpen,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Filter,
  FileText
} from 'lucide-react';

const PAGE_SIZE = 30;

export const LandmarkJudgementsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | LandmarkCategoryId>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [recentOnly, setRecentOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [activeCase, setActiveCase] = useState<LandmarkJudgement | null>(null);

  const visibleSubjects = useMemo(() => {
    if (selectedCategory === 'all') return LANDMARK_SUBJECTS;
    return LANDMARK_SUBJECTS.filter(s => s.categoryId === selectedCategory);
  }, [selectedCategory]);

  const subjectIdsInCategory = useMemo(
    () => new Set(visibleSubjects.map(s => s.id)),
    [visibleSubjects]
  );

  // Available topics for currently selected category/subject
  const availableTopics = useMemo(() => {
    const base = LANDMARK_JUDGEMENTS.filter(c => {
      if (selectedSubject !== 'all') return c.subjectId === selectedSubject;
      if (selectedCategory !== 'all') return subjectIdsInCategory.has(c.subjectId);
      return true;
    });
    return Array.from(new Set(base.map(c => c.topic))).sort();
  }, [selectedCategory, selectedSubject, subjectIdsInCategory]);

  // Filtered judgements
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LANDMARK_JUDGEMENTS.filter(c => {
      if (selectedSubject !== 'all' && c.subjectId !== selectedSubject) return false;
      if (selectedSubject === 'all' && selectedCategory !== 'all' && !subjectIdsInCategory.has(c.subjectId)) return false;
      if (selectedTopic !== 'all' && c.topic !== selectedTopic) return false;
      if (recentOnly && (!c.year || c.year < 2020)) return false;
      if (!q) return true;
      return (
        c.caseName.toLowerCase().includes(q) ||
        c.holding.toLowerCase().includes(q) ||
        c.topic.toLowerCase().includes(q) ||
        c.subjectName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.year && String(c.year).includes(q))
      );
    });
  }, [selectedCategory, selectedSubject, subjectIdsInCategory, selectedTopic, recentOnly, searchQuery]);

  const visibleCases = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  // Close modal on Escape
  useEffect(() => {
    if (!activeCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCase]);

  const activeIdx = activeCase ? filtered.findIndex(c => c.id === activeCase.id) : -1;

  const handleSelectCategory = (catId: 'all' | LandmarkCategoryId) => {
    setSelectedCategory(catId);
    setSelectedSubject('all');
    setSelectedTopic('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectSubject = (subjId: string) => {
    setSelectedSubject(subjId);
    setSelectedTopic('all');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 font-sans">
      {/* Hero Header */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 sm:p-8 shadow-[0_2px_10px_rgba(26,54,93,0.04)] space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A365D]/5 border border-[#1A365D]/15 text-[#1A365D] text-[11px] font-mono font-semibold">
              <Scale className="w-3.5 h-3.5 text-[#C05621]" />
              <span>Judiciary & AIBE Case Law Library</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1A365D]">
              Landmark Judgements
            </h1>
            <p className="text-xs sm:text-sm text-[#5F6368] font-serif max-w-2xl">
              {LANDMARK_JUDGEMENTS.length.toLocaleString()} topic-wise landmark cases across {LANDMARK_SUBJECTS.length} Indian law subjects — extracted for fast judiciary & bar exam revision. Tap any case to read its full ratio in-place.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-center">
              <span className="block font-serif text-lg sm:text-xl font-bold text-[#1A365D]">
                {LANDMARK_JUDGEMENTS.length}
              </span>
              <span className="text-[10px] font-mono text-[#718096] uppercase">Cases</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-center">
              <span className="block font-serif text-lg sm:text-xl font-bold text-[#1A365D]">
                {LANDMARK_SUBJECTS.length}
              </span>
              <span className="text-[10px] font-mono text-[#718096] uppercase">Subjects</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-center">
              <span className="block font-serif text-lg sm:text-xl font-bold text-[#C05621]">
                {filtered.length}
              </span>
              <span className="text-[10px] font-mono text-[#718096] uppercase">Showing</span>
            </div>
          </div>
        </div>

        {/* Level 1: Student Legal Category Tabs (5 Clean Groups) */}
        <div className="space-y-2 pt-2 border-t border-[#F0ECE6]">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
            1. Browse by Legal Category
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#1A365D] text-white border-[#1A365D] shadow-xs'
                  : 'bg-[#FAF8F5] text-[#1A365D] border-[#E8E2DA] hover:bg-white'
              }`}
            >
              <span className="block text-xs font-bold leading-tight">All Categories</span>
              <span className={`block text-[10px] font-mono mt-0.5 ${selectedCategory === 'all' ? 'text-amber-300' : 'text-[#718096]'}`}>
                {LANDMARK_JUDGEMENTS.length} cases · 17 laws
              </span>
            </button>
            {LANDMARK_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#1A365D] text-white border-[#1A365D] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#1A365D] border-[#E8E2DA] hover:bg-white'
                }`}
              >
                <span className="block text-xs font-bold leading-tight truncate">{cat.shortName}</span>
                <span className={`block text-[10px] font-mono mt-0.5 ${selectedCategory === cat.id ? 'text-amber-300' : 'text-[#718096]'}`}>
                  {cat.count} cases
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Level 2: Subject Pills within Selected Category */}
        <div className="space-y-2 pt-2 border-t border-[#F0ECE6]">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
            2. Filter by Subject ({visibleSubjects.length} {visibleSubjects.length === 1 ? 'Subject' : 'Subjects'})
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectSubject('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                selectedSubject === 'all'
                  ? 'bg-[#C05621] text-white border-[#C05621]'
                  : 'bg-[#FAF8F5] text-[#4A5568] border-[#E8E2DA] hover:text-[#1A365D]'
              }`}
            >
              All in Category
            </button>
            {visibleSubjects.map(sub => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSubject(sub.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                  selectedSubject === sub.id
                    ? 'bg-[#C05621] text-white border-[#C05621] font-semibold'
                    : 'bg-white text-[#2D3748] border-[#E8E2DA] hover:bg-[#FAF8F5]'
                }`}
              >
                <span>{sub.shortName}</span>
                <span
                  className={`text-[10px] font-mono px-1 rounded ${
                    selectedSubject === sub.id ? 'bg-white/20 text-white' : 'bg-[#FAF8F5] text-[#718096]'
                  }`}
                >
                  {sub.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search, Topic & View Controls */}
      <div className="bg-white p-3.5 rounded-xl border border-[#E8E2DA] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search case name, citation, year, section, or principle..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#E8E2DA] rounded-lg text-xs text-[#191919] placeholder-[#718096] focus:outline-hidden focus:bg-white focus:border-[#1A365D]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 flex-1 sm:flex-initial">
            <Filter className="w-3.5 h-3.5 text-[#718096] shrink-0" />
            <select
              value={selectedTopic}
              onChange={e => {
                setSelectedTopic(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by topic"
              className="w-full sm:w-48 px-2.5 py-2 bg-[#FAF8F5] border border-[#E8E2DA] rounded-lg text-xs text-[#1A365D] focus:outline-hidden"
            >
              <option value="all">All Topics ({availableTopics.length})</option>
              {availableTopics.map(t => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setRecentOnly(!recentOnly);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors ${
              recentOnly
                ? 'bg-[#C05621] text-white border-[#C05621]'
                : 'bg-[#FAF8F5] text-[#4A5568] border-[#E8E2DA] hover:text-[#1A365D]'
            }`}
          >
            2020+ Recent
          </button>

          <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-lg border border-[#E8E2DA]">
            <button
              type="button"
              onClick={() => setViewMode('card')}
              className={`p-1.5 rounded ${viewMode === 'card' ? 'bg-[#1A365D] text-white' : 'text-[#718096]'}`}
              title="Card View"
              aria-label="Card View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-[#1A365D] text-white' : 'text-[#718096]'}`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Cases Grid / List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E8E2DA] p-12 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-[#A0AEC0] mx-auto" />
          <p className="font-serif text-base font-bold text-[#1A365D]">No matching judgements found</p>
          <p className="text-xs text-[#718096]">Try clearing filters or searching another keyword.</p>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCases.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveCase(item)}
              className="text-left bg-white rounded-xl border border-[#E8E2DA] hover:border-[#1A365D]/40 p-5 flex flex-col justify-between gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.02)] hover:shadow-md transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] font-semibold truncate">
                    {item.subjectName}
                  </span>
                  {item.year && (
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-[#C05621] border border-amber-200 font-bold shrink-0">
                      {item.year}
                    </span>
                  )}
                </div>

                <h2 className="font-serif font-bold text-sm sm:text-base text-[#1A365D] group-hover:text-[#C05621] transition-colors leading-snug line-clamp-2">
                  {item.caseName}
                </h2>

                <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-4 font-serif">
                  {item.holding}
                </p>
              </div>

              <div className="pt-2.5 border-t border-[#F0ECE6] flex items-center justify-between text-[11px] font-mono text-[#718096]">
                <span className="truncate max-w-[70%]">{item.topic}</span>
                <span className="text-[#C05621] font-semibold shrink-0">Read Full →</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#E8E2DA] divide-y divide-[#F0ECE6] overflow-hidden">
          {visibleCases.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveCase(item)}
              className="w-full text-left p-4 hover:bg-[#FAF8F5] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                  <span className="font-bold text-[#1A365D]">{item.subjectName}</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="text-[#718096]">{item.topic}</span>
                  {item.year && (
                    <span className="px-1.5 py-0.2 rounded bg-amber-50 text-[#C05621] border border-amber-200 font-bold">
                      {item.year}
                    </span>
                  )}
                </div>
                <p className="font-serif font-bold text-sm text-[#1A365D]">{item.caseName}</p>
                <p className="text-xs text-[#4A5568] line-clamp-2 font-serif">{item.holding}</p>
              </div>
              <span className="text-xs font-mono font-semibold text-[#C05621] shrink-0">View →</span>
            </button>
          ))}
        </div>
      )}

      {/* Load More */}
      {visibleCount < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
            className="px-6 py-2.5 rounded-xl bg-[#1A365D] hover:bg-[#2B6CB0] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            Load More ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* In-Page Case Detail Modal */}
      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCase.caseName}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="bg-white w-full sm:max-w-2xl max-h-[88vh] rounded-t-2xl sm:rounded-2xl border border-[#E8E2DA] shadow-2xl flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E8E2DA] flex items-start justify-between gap-3 bg-[#FAF8F5]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#1A365D] text-white font-semibold">
                    {activeCase.subjectName}
                  </span>
                  {activeCase.year && (
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-[#C05621] font-bold">
                      {activeCase.year}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-white border border-[#E8E2DA] text-[#4A5568]">
                    {activeCase.topic}
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A365D] leading-snug">
                  {activeCase.caseName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="p-1.5 rounded-lg text-[#4A5568] hover:bg-white border border-transparent hover:border-[#E8E2DA]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C05621]">
                  Ratio Decidendi & Legal Principle
                </span>
                <p className="text-sm sm:text-base text-[#2D3748] font-serif leading-relaxed whitespace-pre-line">
                  {activeCase.holding}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F0ECE6] flex items-center gap-2 text-[11px] font-mono text-[#718096]">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Source PDF: {activeCase.sourceFile}</span>
              </div>
            </div>

            {/* Modal Footer Prev/Next */}
            <div className="p-3.5 border-t border-[#E8E2DA] bg-[#FAF8F5] flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setActiveCase(filtered[activeIdx - 1])}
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
                onClick={() => activeIdx >= 0 && activeIdx < filtered.length - 1 && setActiveCase(filtered[activeIdx + 1])}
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

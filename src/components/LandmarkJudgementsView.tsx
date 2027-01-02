import React, { useState, useMemo, useEffect } from 'react';
import {
  LANDMARK_JUDGEMENTS,
  LANDMARK_SUBJECTS,
  LANDMARK_CATEGORIES,
  type LandmarkJudgement,
  type LandmarkCategoryId,
  type JudgementSourceLink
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
  FileText,
  BadgeCheck,
  ExternalLink,
  Landmark,
  HelpCircle,
  BookMarked,
  Gavel,
  Sparkles
} from 'lucide-react';

const PAGE_SIZE = 30;

function getSourceChipStyle(label: JudgementSourceLink['label']): string {
  switch (label) {
    case 'IndianKanoon':
      return 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/30 hover:bg-[#DBEAFE]';
    case 'SCI eSCR':
    case 'eCourts (Govt)':
    case 'India Code (Govt)':
      return 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/45 hover:bg-[#FDE68A]/60';
    case 'SC Observer':
      return 'bg-[#FFF1F2] text-[#BE123C] border-[#E11D48]/30 hover:bg-[#FFE4E6]';
    case 'BAILII (UK)':
      return 'bg-[#EEF2FF] text-[#3730A3] border-[#6366F1]/30 hover:bg-[#E0E7FF]';
    default:
      return 'bg-[#FAF8F5] text-[#1E3A8A] border-[#E8E2DA] hover:bg-white';
  }
}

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
        c.cleanCaseName.toLowerCase().includes(q) ||
        c.citation.toLowerCase().includes(q) ||
        c.court.toLowerCase().includes(q) ||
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
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* Common Screen Hero Header (Yellow + Blue + Rose Theme) */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] border-t-4 border-t-[#E11D48] p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#F59E0B]/50 text-[#92400E] text-[10px] font-mono font-bold">
                <Scale className="w-3 h-3 text-[#E11D48]" />
                <span>Judiciary &amp; AIBE Case Law Library</span>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] font-mono font-bold">
                <BadgeCheck className="w-3 h-3 text-emerald-600" />
                <span>Verified Citations · 3 Sources / Case</span>
              </div>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#1E3A8A]">
              Landmark Judgements
            </h1>
            <p className="text-xs text-[#5F6368] font-serif max-w-2xl">
              {LANDMARK_JUDGEMENTS.length.toLocaleString()} topic-wise verified cases across {LANDMARK_SUBJECTS.length} laws with official citations &amp; source links (IndianKanoon, SCI eSCR, SC Observer, India Code). Tap any card for full ratio.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 shrink-0">
            <div className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8]/20 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#1D4ED8]">
                {LANDMARK_JUDGEMENTS.length}
              </span>
              <span className="text-[10px] font-mono text-[#1E3A8A] uppercase">Cases</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-[#FFF1F2] border border-[#E11D48]/20 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#E11D48]">
                {LANDMARK_SUBJECTS.length}
              </span>
              <span className="text-[10px] font-mono text-[#9F1239] uppercase">Subjects</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF7E0] border border-[#F59E0B]/40 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#B45309]">
                {filtered.length}
              </span>
              <span className="text-[10px] font-mono text-[#92400E] uppercase">Showing</span>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
          {visibleCases.map(item => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setActiveCase(item)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveCase(item);
                }
              }}
              className="text-left bg-white rounded-xl border border-[#E8E2DA] hover:border-[#1D4ED8]/50 p-3.5 flex flex-col justify-between gap-2.5 shadow-2xs hover:shadow-sm transition-all group cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1E3A8A] border border-[#1D4ED8]/20 font-semibold truncate">
                    {item.subjectName}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.verified && (
                      <span
                        title="Verified Citation & Sources"
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold"
                      >
                        <BadgeCheck className="w-3 h-3 text-emerald-600" />
                        <span>Verified</span>
                      </span>
                    )}
                    {item.year && (
                      <span className="px-1.5 py-0.5 rounded bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 font-bold">
                        {item.year}
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="font-serif font-bold text-sm sm:text-[15px] text-[#1E3A8A] group-hover:text-[#E11D48] transition-colors leading-snug line-clamp-2">
                  {item.cleanCaseName}
                </h2>

                <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                  <span className="px-1.5 py-0.5 rounded bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA] font-semibold truncate max-w-full">
                    {item.citation}
                  </span>
                </div>

                <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-3 font-serif">
                  {item.brief.summary[0]}
                </p>

                <div className="flex flex-wrap items-center gap-1 text-[9px] font-mono text-[#5F6368]">
                  <span className="px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#1E3A8A]">Facts</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#FEF7E0] text-[#92400E]">Issues</span>
                  <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800">Provisions</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800">Application</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#FFF1F2] text-[#BE123C]">Summary</span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#F0ECE6]">
                <div className="flex flex-wrap items-center gap-1">
                  {item.sources.map(src => (
                    <a
                      key={src.label}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      title={`${src.label} (${src.citationRef || item.citation})`}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[10px] font-mono font-semibold transition-colors ${getSourceChipStyle(src.label)}`}
                    >
                      <BadgeCheck className="w-2.5 h-2.5 shrink-0 text-emerald-600" />
                      <span>{src.label}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#718096]">
                  <span className="truncate max-w-[68%]">{item.topic}</span>
                  <span className="text-[#E11D48] font-semibold shrink-0">Read Full →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#E8E2DA] divide-y divide-[#F0ECE6] overflow-hidden">
          {visibleCases.map(item => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setActiveCase(item)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveCase(item);
                }
              }}
              className="w-full text-left p-3.5 sm:p-4 hover:bg-[#FAF8F5] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                  <span className="font-bold text-[#1E3A8A]">{item.subjectName}</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="text-[#718096]">{item.topic}</span>
                  {item.verified && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                      <BadgeCheck className="w-2.5 h-2.5 text-emerald-600" />
                      <span>Verified</span>
                    </span>
                  )}
                  <span className="px-1.5 py-0.5 rounded bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA] font-semibold">
                    {item.citation}
                  </span>
                </div>
                <p className="font-serif font-bold text-sm text-[#1E3A8A]">{item.cleanCaseName}</p>
                <p className="text-xs text-[#4A5568] line-clamp-2 font-serif">{item.holding}</p>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {item.sources.map(src => (
                    <a
                      key={src.label}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-mono font-semibold transition-colors ${getSourceChipStyle(src.label)}`}
                    >
                      <BadgeCheck className="w-2.5 h-2.5 shrink-0 text-emerald-600" />
                      <span>{src.label}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
              <span className="text-xs font-mono font-semibold text-[#E11D48] shrink-0">View →</span>
            </div>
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
            <div className="p-4 sm:p-5 border-b border-[#E8E2DA] flex items-start justify-between gap-3 bg-[#FAF8F5]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#1E3A8A] text-white font-semibold">
                    {activeCase.subjectName}
                  </span>
                  {activeCase.verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Verified</span>
                    </span>
                  )}
                  {activeCase.year && (
                    <span className="px-2 py-0.5 rounded bg-[#FEF7E0] border border-[#F59E0B]/40 text-[#92400E] font-bold">
                      {activeCase.year}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-white border border-[#E8E2DA] text-[#4A5568]">
                    {activeCase.topic}
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1E3A8A] leading-snug">
                  {activeCase.cleanCaseName}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#4A5568]">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#E8E2DA] font-bold text-[#1E3A8A]">
                    <Scale className="w-3 h-3 text-[#E11D48]" />
                    <span>Citation: {activeCase.citation}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#EFF6FF] border border-[#1D4ED8]/20 text-[#1D4ED8] font-semibold">
                    <Landmark className="w-3 h-3" />
                    <span>{activeCase.court}</span>
                  </span>
                </div>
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

            {/* Modal Body — 5-Section Structured Bullet Brief */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
              {/* 1. Facts */}
              <section className="p-3 rounded-xl bg-[#EFF6FF]/60 border border-[#1D4ED8]/20 space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#1E3A8A]">
                  <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>1. Facts &amp; Background</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
                  {activeCase.brief.facts.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              {/* 2. Issues */}
              <section className="p-3 rounded-xl bg-[#FEF7E0]/70 border border-[#F59E0B]/35 space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#92400E]">
                  <HelpCircle className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>2. Issues Framed</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
                  {activeCase.brief.issues.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              {/* 3. Legal Provisions */}
              <section className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200/80 space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-900">
                  <BookMarked className="w-3.5 h-3.5 text-indigo-600" />
                  <span>3. Legal Provisions</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
                  {activeCase.brief.legalProvisions.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              {/* 4. Application & Reasoning */}
              <section className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-900">
                  <Gavel className="w-3.5 h-3.5 text-emerald-700" />
                  <span>4. Application &amp; Judicial Reasoning</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
                  {activeCase.brief.application.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              {/* 5. Quick Summary */}
              <section className="p-3 rounded-xl bg-[#FFF1F2]/75 border border-[#E11D48]/25 space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#9F1239]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>5. Quick Summary (Rapid Revision)</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
                  {activeCase.brief.summary.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              {/* Verified Official & Legal Research Sources */}
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#1E3A8A]">
                    <BadgeCheck className="w-4 h-4 text-emerald-600" />
                    <span>Verified Authoritative Sources ({activeCase.sources.length})</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                    Authentic Portals Only
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeCase.sources.map(src => (
                    <a
                      key={src.label}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold transition-all shadow-2xs ${getSourceChipStyle(src.label)}`}
                    >
                      <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                      <span>{src.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
                    </a>
                  ))}
                </div>
                <p className="text-[11px] font-serif text-[#5F6368]">
                  {activeCase.brief.authenticSourceNote}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F0ECE6] flex items-center gap-2 text-[11px] font-mono text-[#718096]">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Source Compendium: {activeCase.sourceFile}</span>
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

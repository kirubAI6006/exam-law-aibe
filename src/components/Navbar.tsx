import React, { useState, useEffect, useRef } from 'react';
import type { ExamTrack } from '../types';
import {
  Scale,
  Search,
  ChevronDown,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Compass,
  FileText,
  Layers,
  BarChart2,
  Info,
  Sparkles,
  Menu,
  X,
  Gavel,
  Home,
  HelpCircle,
  PenTool,
  Brain,
  GitBranch,
  Network,
  Library,
  Clapperboard
} from 'lucide-react';

interface NavCounts {
  aibeExams: number;
  aibeQuestions: number;
  aibeSubjects: number;
  cjSets: number;
  cjQuestions: number;
  cjSubjects: number;
}

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string, subTab?: string) => void;
  examTrack?: ExamTrack;
  onSelectTrack?: (track: ExamTrack) => void;
  activeExamTitle?: string | null;
  counts?: NavCounts;
}

const DEFAULT_COUNTS: NavCounts = {
  aibeExams: 18,
  aibeQuestions: 1800,
  aibeSubjects: 19,
  cjSets: 14,
  cjQuestions: 1240,
  cjSubjects: 13
};

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  examTrack = 'tn-civil-judge',
  onSelectTrack,
  activeExamTitle,
  counts = DEFAULT_COUNTS
}) => {
  const [openMenu, setOpenMenu] = useState<'practice' | 'study' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const isCJ = examTrack === 'tn-civil-judge';

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleTabClick = (tab: string, subTab?: string) => {
    onSelectTab(tab, subTab);
    setOpenMenu(null);
    setMobileMenuOpen(false);
  };

  const handleTrackSwitch = (track: ExamTrack) => {
    if (onSelectTrack) {
      onSelectTrack(track);
    }
    setOpenMenu(null);
    setMobileMenuOpen(false);
  };

  const isPracticeActive = ['papers', 'subjects', 'mock', 'mistakes'].includes(currentTab);
  const isStudyActive =
    currentTab === 'quick-ref' ||
    currentTab === 'judgements' ||
    currentTab === 'writing' ||
    currentTab === 'memory-tips' ||
    currentTab === 'mindmaps' ||
    currentTab === 'master-prep' ||
    currentTab === 'help' ||
    currentTab.startsWith('strategy') ||
    currentTab === 'about';

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E2DA] print:hidden"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 lg:h-14 gap-2 sm:gap-3">
            {/* Left: Clean Brand Mark */}
            <button
              type="button"
              onClick={() => handleTabClick('home')}
              className="flex items-center gap-2.5 text-left group shrink-0 focus:outline-hidden"
            >
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-xs transition-colors ${
                  isCJ ? 'bg-[#166534]' : 'bg-[#C70234]'
                }`}
              >
                {isCJ ? (
                  <Gavel className="w-4 h-4 text-[#FBBC05]" />
                ) : (
                  <Scale className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="leading-none">
                <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#202124] block">
                  Law Exam <span className={isCJ ? 'text-[#166534]' : 'text-[#C70234]'}>Prep</span>
                </span>
                <span className="text-[10px] text-[#718096] hidden sm:block mt-0.5 font-sans">
                  {isCJ ? 'TN Civil Judge · TNPSC' : 'AIBE · Bar Council of India'}
                </span>
              </div>
            </button>

            {/* Center: Clean Segmented Exam Switcher */}
            {!activeExamTitle && onSelectTrack && (
              <div
                role="tablist"
                aria-label="Exam track selector"
                className="flex items-center bg-[#F4F1EC] p-0.5 sm:p-1 rounded-xl border border-[#E8E2DA] shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isCJ}
                  onClick={() => handleTrackSwitch('tn-civil-judge')}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all whitespace-nowrap ${
                    isCJ
                      ? 'bg-[#166534] text-white shadow-xs ring-1 ring-[#FBBC05]/50'
                      : 'text-[#4A5568] hover:text-[#166534]'
                  }`}
                >
                  <span className="sm:hidden">Civil Judge</span>
                  <span className="hidden sm:inline">Civil Judge (TN)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isCJ}
                  onClick={() => handleTrackSwitch('aibe')}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all whitespace-nowrap ${
                    !isCJ
                      ? 'bg-[#C70234] text-white shadow-xs'
                      : 'text-[#4A5568] hover:text-[#1A365D]'
                  }`}
                >
                  AIBE
                </button>
              </div>
            )}

            {/* Right: Active Exam Status OR Clean Desktop Navigation */}
            {activeExamTitle ? (
              <div className="flex items-center gap-2 px-3 py-1 bg-[#FEF7E0] text-[#B06000] border border-[#FBBC05]/40 rounded-full text-xs font-semibold max-w-[200px] sm:max-w-xs truncate">
                <span className="w-2 h-2 rounded-full bg-[#FBBC05] animate-pulse shrink-0" />
                <span className="truncate">{activeExamTitle}</span>
              </div>
            ) : (
              <>
                <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
                  <button
                    type="button"
                    onClick={() => handleTabClick('home')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      currentTab === 'home'
                        ? 'bg-[#1A365D]/8 text-[#1A365D]'
                        : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    Home
                  </button>

                  {/* Promoted Top-Header Priority Item: Learning Library */}
                  <button
                    type="button"
                    onClick={() => handleTabClick('learning-library')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                      currentTab === 'learning-library'
                        ? isCJ
                          ? 'bg-[#166534] text-white shadow-xs'
                          : 'bg-[#C70234] text-white shadow-xs'
                        : isCJ
                        ? 'bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white'
                        : 'bg-[#FCE8EF] text-[#C70234] hover:bg-[#C70234] hover:text-white'
                    }`}
                  >
                    <Library className="w-3.5 h-3.5 shrink-0" />
                    <span>Learning Library</span>
                  </button>

                  {/* Promoted Top-Header Priority Item: Animated Stories (86) */}
                  <button
                    type="button"
                    onClick={() => handleTabClick('animated-stories')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                      currentTab === 'animated-stories'
                        ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-xs'
                        : 'bg-[#FFF1F2] text-[#BE123C] border-[#E11D48]/30 hover:bg-[#E11D48] hover:text-white'
                    }`}
                  >
                    <Clapperboard className="w-3.5 h-3.5 shrink-0" />
                    <span>Animated Stories</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        currentTab === 'animated-stories'
                          ? 'bg-white/20 text-[#FEF08A]'
                          : 'bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40'
                      }`}
                    >
                      86
                    </span>
                  </button>

                  {/* Promoted Top-Header Priority Item: Visual Learning */}
                  <button
                    type="button"
                    onClick={() => handleTabClick('visual-learning')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      currentTab === 'visual-learning'
                        ? 'bg-[#1A365D] text-white shadow-xs'
                        : 'text-[#1A365D] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <Network className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                    <span>Visual Learning</span>
                  </button>

                  {/* Practice Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenu(openMenu === 'practice' ? null : 'practice')}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                        isPracticeActive
                          ? 'bg-[#1A365D]/8 text-[#1A365D]'
                          : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span>Practice</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                          openMenu === 'practice' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openMenu === 'practice' && (
                      <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-[#E8E2DA] shadow-lg py-1.5 z-50">
                        <button
                          type="button"
                          onClick={() => handleTabClick('papers')}
                          className="w-full text-left px-3.5 py-2.5 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <FileText className="w-4 h-4 text-[#1A365D] shrink-0" />
                          <div>
                            <span className="block font-semibold">
                              {isCJ ? 'PYQ & Subject Sets' : 'Previous Year Papers'}
                            </span>
                            <span className="text-[11px] text-[#718096]">
                              {isCJ
                                ? `${counts.cjSets} sets · ${counts.cjQuestions.toLocaleString()} MCQs`
                                : `${counts.aibeExams} papers · AIBE IV–XXI`}
                            </span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('subjects')}
                          className="w-full text-left px-3.5 py-2.5 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Layers className="w-4 h-4 text-[#2B6CB0] shrink-0" />
                          <div>
                            <span className="block font-semibold">Subject-Wise Practice</span>
                            <span className="text-[11px] text-[#718096]">
                              {isCJ
                                ? `${counts.cjSubjects} Civil Judge subjects`
                                : `${counts.aibeSubjects} official BCI subjects`}
                            </span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('mock')}
                          className="w-full text-left px-3.5 py-2.5 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Sparkles className="w-4 h-4 text-[#C05621] shrink-0" />
                          <div>
                            <span className="block font-semibold">Mock Test Engine</span>
                            <span className="text-[11px] text-[#718096]">
                              {isCJ ? '10–100 Qs · −0.25 neg. mark' : '25, 50, 100 Qs simulation'}
                            </span>
                          </div>
                        </button>
                        <div className="border-t border-[#F0ECE6] my-1" />
                        <button
                          type="button"
                          onClick={() => handleTabClick('mistakes')}
                          className="w-full text-left px-3.5 py-2.5 text-xs text-[#C05621] hover:bg-[#FFFBEB] flex items-center gap-2.5 font-semibold"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Revise My Mistakes</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Study / Reference Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenu(openMenu === 'study' ? null : 'study')}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                        isStudyActive
                          ? 'bg-[#1A365D]/8 text-[#1A365D]'
                          : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span>Study</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                          openMenu === 'study' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openMenu === 'study' && (
                      <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#E8E2DA] shadow-lg py-2 z-50">
                        <div className="px-3.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
                          Master Prep &amp; Visual Revision
                        </div>
                        <button
                          type="button"
                          onClick={() => handleTabClick('master-prep')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] bg-[#E6F4EA]/50 hover:bg-[#E6F4EA] flex items-center gap-2.5"
                        >
                          <Sparkles className="w-4 h-4 text-[#166534] shrink-0" />
                          <div>
                            <span className="block font-bold text-[#166534]">Master Exam Prep Centre (2027)</span>
                            <span className="text-[11px] text-[#5F6368]">All 15 subjects, Mains Lab &amp; Analytics</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('mindmaps')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <GitBranch className="w-4 h-4 text-[#B45309] shrink-0" />
                          <div>
                            <span className="block font-semibold">Mind Maps &amp; Flowcharts</span>
                            <span className="text-[11px] text-[#718096]">Subject lifecycles &amp; case chains</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('quick-ref')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Compass className="w-4 h-4 text-[#C05621] shrink-0" />
                          <div>
                            <span className="block font-semibold">Legal Quick Reference</span>
                            <span className="text-[11px] text-[#718096]">Rapid briefs &amp; section connectors</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('memory-tips')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Brain className="w-4 h-4 text-[#166534] shrink-0" />
                          <div>
                            <span className="block font-semibold">Memory Tips &amp; Tricks</span>
                            <span className="text-[11px] text-[#718096]">Mnemonics, formulas &amp; case hooks</span>
                          </div>
                        </button>

                        <div className="border-t border-[#F0ECE6] my-1.5" />
                        <div className="px-3.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
                          Cases &amp; Mains Writing
                        </div>
                        <button
                          type="button"
                          onClick={() => handleTabClick('judgements')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Scale className="w-4 h-4 text-[#1A365D] shrink-0" />
                          <div>
                            <span className="block font-semibold">Landmark Judgements</span>
                            <span className="text-[11px] text-[#718096]">933 cases · 5 categories</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('writing', 'judgment-writing')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <Gavel className="w-4 h-4 text-[#C05621] shrink-0" />
                          <div>
                            <span className="block font-semibold">Judgment Writing</span>
                            <span className="text-[11px] text-[#718096]">10 Criminal &amp; Civil models</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('writing', 'english-writing')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <BookOpen className="w-4 h-4 text-[#2B6CB0] shrink-0" />
                          <div>
                            <span className="block font-semibold">English Writing</span>
                            <span className="text-[11px] text-[#718096]">11 grammar &amp; vocab modules</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('writing', 'essay')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <PenTool className="w-4 h-4 text-[#22543D] shrink-0" />
                          <div>
                            <span className="block font-semibold">Essay Writing</span>
                            <span className="text-[11px] text-[#718096]">10 judiciary model essays</span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabClick('help')}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                        >
                          <HelpCircle className="w-4 h-4 text-[#22543D] shrink-0" />
                          <div>
                            <span className="block font-semibold">Help & Study Guide</span>
                            <span className="text-[11px] text-[#718096]">How to study & use app</span>
                          </div>
                        </button>
                        {!isCJ && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleTabClick('strategy-overview')}
                              className="w-full text-left px-3.5 py-2.5 text-xs text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                            >
                              <Lightbulb className="w-4 h-4 text-[#D69E2E] shrink-0" />
                              <div>
                                <span className="block font-semibold">Strategy & Plans</span>
                                <span className="text-[11px] text-[#718096]">Priority, repeats & 7/15/30d</span>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleTabClick('about')}
                              className="w-full text-left px-3.5 py-2 text-xs text-[#4A5568] hover:bg-[#FAF8F5] flex items-center gap-2.5"
                            >
                              <Info className="w-4 h-4 text-[#718096] shrink-0" />
                              <span>About AIBE</span>
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTabClick('performance')}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      currentTab === 'performance'
                        ? 'bg-[#1A365D]/8 text-[#1A365D]'
                        : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    Progress
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabClick('search')}
                    className={`p-2 rounded-lg transition-colors ml-0.5 ${
                      currentTab === 'search'
                        ? 'bg-[#1A365D] text-white'
                        : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#FAF8F5]'
                    }`}
                    title={
                      isCJ
                        ? `Search ${counts.cjQuestions.toLocaleString()} TN Civil Judge Questions`
                        : `Search ${counts.aibeQuestions.toLocaleString()} AIBE Questions`
                    }
                    aria-label="Search Question Bank"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </nav>

                {/* Mobile Right Actions: Stats + Search + More Drawer */}
                <div className="flex lg:hidden items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTabClick('performance')}
                    className={`p-2 rounded-lg transition-colors ${
                      currentTab === 'performance'
                        ? 'bg-[#1A365D] text-white'
                        : 'text-[#4A5568] hover:bg-[#FAF8F5]'
                    }`}
                    aria-label="Progress & Stats"
                    title="Progress"
                  >
                    <BarChart2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabClick('search')}
                    className={`p-2 rounded-lg transition-colors ${
                      currentTab === 'search'
                        ? 'bg-[#1A365D] text-white'
                        : 'text-[#4A5568] hover:bg-[#FAF8F5]'
                    }`}
                    aria-label="Search"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 text-[#1A365D] hover:bg-[#FAF8F5] rounded-lg"
                    aria-label="More options"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Clean Mobile Slide-Down Drawer (Sectioned for Readability) */}
        {mobileMenuOpen && !activeExamTitle && (
          <div className="lg:hidden border-t border-[#E8E2DA] bg-white px-4 py-3 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="px-2 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#166534]">
              Core Learning &amp; Visual Revision
            </div>
            <button
              type="button"
              onClick={() => handleTabClick('learning-library')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold flex items-center gap-3 ${
                currentTab === 'learning-library' ? 'bg-[#166534] text-white' : 'bg-[#E6F4EA] text-[#166534]'
              }`}
            >
              <Library className="w-4 h-4" />
              <span>Learning Library (All 15 Subjects)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('animated-stories')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold flex items-center justify-between gap-2 ${
                currentTab === 'animated-stories'
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-[#FFF1F2] text-[#BE123C] border border-[#E11D48]/25'
              }`}
            >
              <span className="flex items-center gap-3">
                <Clapperboard className="w-4 h-4" />
                <span>Animated Stories (All 15 Subjects)</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E]">
                86
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('master-prep')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 ${
                currentTab === 'master-prep' ? 'bg-[#1A365D] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#166534]" />
              <span>Master Exam Prep Centre (2027)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('visual-learning')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'visual-learning' ? 'bg-[#166534] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <Network className="w-4 h-4 text-[#166534]" />
              <span>Visual Learning (15 Subjects)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('mindmaps')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'mindmaps' ? 'bg-[#166534] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <GitBranch className="w-4 h-4 text-[#B45309]" />
              <span>Mind Maps &amp; Flowcharts</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('quick-ref')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'quick-ref' ? 'bg-[#1A365D] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <Compass className="w-4 h-4 text-[#C05621]" />
              <span>Legal Quick Reference</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('memory-tips')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'memory-tips' ? 'bg-[#166534] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <Brain className="w-4 h-4 text-[#166534]" />
              <span>Memory Tips &amp; Tricks</span>
            </button>

            <div className="border-t border-[#F0ECE6] my-1.5" />
            <div className="px-2 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
              Cases &amp; Mains Writing
            </div>
            <button
              type="button"
              onClick={() => handleTabClick('judgements')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'judgements' ? 'bg-[#1A365D] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <Scale className="w-4 h-4 text-[#1A365D]" />
              <span>Landmark Judgements (933)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('writing', 'judgment-writing')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-3"
            >
              <Gavel className="w-4 h-4 text-[#C05621]" />
              <span>Judgment Writing (10 Models)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('writing', 'english-writing')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-3"
            >
              <BookOpen className="w-4 h-4 text-[#2B6CB0]" />
              <span>English Writing &amp; Grammar (11)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('writing', 'essay')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#1A365D] hover:bg-[#FAF8F5] flex items-center gap-3"
            >
              <PenTool className="w-4 h-4 text-[#22543D]" />
              <span>Essay Writing (10 Essays)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('help')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                currentTab === 'help' ? 'bg-[#1A365D] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-[#22543D]" />
              <span>Help & Study Guide</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('mistakes')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#C05621] hover:bg-[#FFFBEB] flex items-center gap-3"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Revise My Mistakes</span>
            </button>
            {!isCJ && (
              <>
                <button
                  type="button"
                  onClick={() => handleTabClick('strategy-overview')}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                    currentTab.startsWith('strategy') ? 'bg-[#1A365D] text-white' : 'text-[#1A365D] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <Lightbulb className="w-4 h-4 text-[#D69E2E]" />
                  <span>AIBE Strategy & Study Plans</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabClick('about')}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 ${
                    currentTab === 'about' ? 'bg-[#1A365D] text-white' : 'text-[#4A5568] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <Info className="w-4 h-4" />
                  <span>About AIBE</span>
                </button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Native-App-Style Mobile Bottom Navigation Bar */}
      {!activeExamTitle && (
        <nav
          aria-label="Mobile bottom navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E2DA] shadow-[0_-2px_10px_rgba(26,54,93,0.06)] safe-bottom print:hidden"
        >
          <div className="grid grid-cols-5 h-14 max-w-lg mx-auto px-1">
            {(isCJ
              ? [
                  { id: 'home', label: 'Home', icon: Home },
                  { id: 'learning-library', label: 'Library', icon: Library },
                  { id: 'animated-stories', label: 'Stories', icon: Clapperboard },
                  { id: 'mock', label: 'MCQs', icon: Sparkles },
                  { id: 'writing', label: 'Writing', icon: PenTool }
                ]
              : [
                  { id: 'home', label: 'Home', icon: Home },
                  { id: 'learning-library', label: 'Library', icon: Library },
                  { id: 'animated-stories', label: 'Stories', icon: Clapperboard },
                  { id: 'mock', label: 'Mock', icon: Sparkles },
                  { id: 'quick-ref', label: 'Quick Ref', icon: Compass }
                ]
            ).map(item => {
              const Icon = item.icon;
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl mx-0.5 my-1 transition-colors ${
                    active
                      ? isCJ
                        ? 'text-[#166534] bg-[#E6F4EA] font-bold'
                        : 'text-[#C70234] bg-[#FCE8EF]/70 font-bold'
                      : 'text-[#718096] hover:text-[#166534]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};

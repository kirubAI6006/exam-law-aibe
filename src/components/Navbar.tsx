import React, { useState } from 'react';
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
  Gavel
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  examTrack?: ExamTrack;
  onSelectTrack?: (track: ExamTrack) => void;
  activeExamTitle?: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  examTrack = 'aibe',
  onSelectTrack,
  activeExamTitle
}) => {
  const [practiceDropdownOpen, setPracticeDropdownOpen] = useState(false);
  const [strategyDropdownOpen, setStrategyDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCJ = examTrack === 'tn-civil-judge';

  const handleTabClick = (tab: string) => {
    onSelectTab(tab);
    setPracticeDropdownOpen(false);
    setStrategyDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleTrackSwitch = (track: ExamTrack) => {
    if (onSelectTrack) {
      onSelectTrack(track);
    }
    setPracticeDropdownOpen(false);
    setStrategyDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const isPracticeActive = ['papers', 'subjects', 'mock', 'mistakes'].includes(currentTab);
  const isStrategyActive = currentTab.startsWith('strategy');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DADCE0] shadow-[0_1px_3px_rgba(60,64,67,0.06)]">
      {/* Top Accent Strip */}
      <div className={`h-1 w-full ${isCJ ? 'bg-gradient-to-r from-[#1A365D] via-[#22543D] to-[#D69E2E]' : 'bg-gradient-to-r from-[#C70234] via-[#EA4335] to-[#FBBC05]'}`} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo / Brand + Exam Track Switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              onClick={() => handleTabClick('home')}
              className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm transition-all ${isCJ ? 'bg-[#1A365D] group-hover:bg-[#22543D]' : 'bg-[#C70234] group-hover:bg-[#B6263A]'}`}>
                {isCJ ? <Gavel className="w-4.5 h-4.5 text-[#D69E2E]" /> : <Scale className="w-4.5 h-4.5 text-white" />}
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#202124]">
                    LAW EXAM <span className={isCJ ? 'text-[#1A365D]' : 'text-[#C70234]'}>PREP</span>
                  </span>
                </div>
                <p className="text-[10px] text-[#5F6368] hidden md:block font-sans">
                  {isCJ ? 'TN Civil Judge (TNPSC) Preliminary' : 'All India Bar Examination (AIBE)'}
                </p>
              </div>
            </div>

            {/* Track Switcher Pill (Desktop/Tablet) */}
            {!activeExamTitle && onSelectTrack && (
              <div className="hidden sm:flex items-center bg-[#FAF8F5] p-1 rounded-xl border border-[#E8E2DA] shrink-0">
                <button
                  onClick={() => handleTrackSwitch('aibe')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                    !isCJ
                      ? 'bg-[#C70234] text-white shadow-xs'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  AIBE
                </button>
                <button
                  onClick={() => handleTrackSwitch('tn-civil-judge')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all flex items-center gap-1 ${
                    isCJ
                      ? 'bg-[#1A365D] text-white shadow-xs'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  <span>Civil Judge (TN)</span>
                  <span className={`text-[9px] px-1 rounded ${isCJ ? 'bg-[#D69E2E] text-[#1A365D]' : 'bg-emerald-100 text-emerald-800'}`}>
                    NEW
                  </span>
                </button>
              </div>
            )}
          </div>

          {activeExamTitle ? (
            <div className="flex items-center gap-2 px-3 py-1 bg-[#FEF7E0] text-[#B06000] border border-[#FBBC05]/40 rounded-full text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#FBBC05] animate-pulse" />
              <span>Exam in progress: {activeExamTitle}</span>
            </div>
          ) : (
            /* Desktop Navigation */
            <nav className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => handleTabClick('home')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${currentTab === 'home'
                    ? 'bg-[#E8F0FE] text-[#1A73E8] font-bold shadow-xs'
                    : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                  }`}
              >
                Home
              </button>

              {/* Practice Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setPracticeDropdownOpen(!practiceDropdownOpen);
                    setStrategyDropdownOpen(false);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${isPracticeActive
                      ? 'bg-[#E8F0FE] text-[#1A73E8] font-bold shadow-xs'
                      : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                    }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${practiceDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {practiceDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-56 rounded-xl bg-white border border-[#DADCE0] shadow-xl py-2 z-50">
                    <button
                      onClick={() => handleTabClick('papers')}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#202124] hover:bg-[#F1F3F4] flex items-center gap-2 font-medium"
                    >
                      <FileText className="w-4 h-4 text-[#1A73E8]" />
                      <div>
                        <span className="block font-semibold">{isCJ ? 'PYQ & Practice Sets' : 'Full Exams'}</span>
                        <span className="text-[10px] text-[#5F6368]">
                          {isCJ ? '14 Subject Sets (1,240 Qs)' : '18 Previous Papers (AIBE IV - XXI)'}
                        </span>
                      </div>
                    </button>
                    <button
                      onClick={() => handleTabClick('subjects')}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#2D3748] hover:bg-[#F1F3F7] flex items-center gap-2 font-medium"
                    >
                      <Layers className="w-4 h-4 text-[#2B6CB0]" />
                      <div>
                        <span className="block font-semibold">Subject Practice</span>
                        <span className="text-[10px] text-[#718096]">
                          {isCJ ? '13 Civil Judge Subjects' : '19 Official Syllabus Subjects'}
                        </span>
                      </div>
                    </button>
                    <button
                      onClick={() => handleTabClick('mock')}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#2D3748] hover:bg-[#F1F3F7] flex items-center gap-2 font-medium"
                    >
                      <Sparkles className="w-4 h-4 text-[#C05621]" />
                      <div>
                        <span className="block font-semibold">Mock Test</span>
                        <span className="text-[10px] text-[#718096]">25, 50, 100 Qs Simulation</span>
                      </div>
                    </button>
                    <div className="border-t border-[#E2E8F0] my-1" />
                    <button
                      onClick={() => handleTabClick('mistakes')}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#C05621] hover:bg-[#FEEBC8]/50 flex items-center gap-2 font-semibold"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C05621]" />
                      <div>
                        <span className="block">Practice My Mistakes</span>
                        <span className="text-[10px] text-[#A0AEC0]">Targeted Revision Loop</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Legal Quick Reference Button */}
              <button
                onClick={() => handleTabClick('quick-ref')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentTab === 'quick-ref'
                    ? 'bg-[#1A365D] text-white shadow-xs'
                    : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#F1F3F7]'
                  }`}
              >
                <Compass className="w-3.5 h-3.5 text-[#C05621]" />
                <span>Quick Reference</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-200">Pilot</span>
              </button>

              {/* Strategy & Tips Dropdown (AIBE Track) */}
              {!isCJ && (
                <div className="relative">
                  <button
                    onClick={() => {
                      setStrategyDropdownOpen(!strategyDropdownOpen);
                      setPracticeDropdownOpen(false);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${isStrategyActive
                        ? 'bg-[#1A365D] text-white shadow-xs'
                        : 'text-[#4A5568] hover:text-[#1A365D] hover:bg-[#F1F3F7]'
                      }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#D69E2E]" />
                    <span>Strategy & Tips</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${strategyDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {strategyDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 rounded-xl bg-white border border-[#E2E8F0] shadow-xl py-2 z-50">
                      <button
                        onClick={() => handleTabClick('strategy-overview')}
                        className="w-full text-left px-4 py-2 text-xs text-[#2D3748] hover:bg-[#F1F3F7] font-semibold"
                      >
                        How to Prepare
                      </button>
                      <button
                        onClick={() => handleTabClick('strategy-priority')}
                        className="w-full text-left px-4 py-2 text-xs text-[#2D3748] hover:bg-[#F1F3F7] font-medium"
                      >
                        Subject Priority (Critical / High / Med)
                      </button>
                      <button
                        onClick={() => handleTabClick('strategy-repeats')}
                        className="w-full text-left px-4 py-2 text-xs text-[#2D3748] hover:bg-[#F1F3F7] font-medium"
                      >
                        What Repeats (Provisions & Patterns)
                      </button>
                      <button
                        onClick={() => handleTabClick('strategy-question-types')}
                        className="w-full text-left px-4 py-2 text-xs text-[#2D3748] hover:bg-[#F1F3F7] font-medium"
                      >
                        Question-Type Strategy
                      </button>
                      <button
                        onClick={() => handleTabClick('strategy-plans')}
                        className="w-full text-left px-4 py-2 text-xs text-[#2D3748] hover:bg-[#F1F3F7] font-medium"
                      >
                        Preparation Plans (7 / 15 / 30 Days)
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={() => handleTabClick('performance')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentTab === 'performance'
                    ? 'bg-[#E8F0FE] text-[#1A73E8] font-bold shadow-xs'
                    : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                  }`}
              >
                <BarChart2 className="w-3.5 h-3.5 text-[#34A853]" />
                <span>My Performance</span>
              </button>

              {!isCJ && (
                <button
                  onClick={() => handleTabClick('about')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentTab === 'about'
                      ? 'bg-[#E8F0FE] text-[#1A73E8] font-bold shadow-xs'
                      : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                    }`}
                >
                  <Info className="w-3.5 h-3.5 text-[#5F6368]" />
                  <span>About</span>
                </button>
              )}

              <button
                onClick={() => handleTabClick('search')}
                className={`p-2 rounded-lg text-xs transition-colors ml-1 ${currentTab === 'search'
                    ? 'bg-[#E8F0FE] text-[#1A73E8] font-bold shadow-xs'
                    : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                  }`}
                title={isCJ ? 'Search 1,240 TN Civil Judge Questions' : 'Search 1,800 AIBE Questions'}
                aria-label="Search Question Bank"
              >
                <Search className="w-4 h-4 text-[#1A73E8]" />
              </button>
            </nav>
          )}

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleTabClick('search')}
              className="p-2 text-[#4A5568] hover:bg-[#F1F3F7] rounded-lg"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1A365D] hover:bg-[#F1F3F7] rounded-lg"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-2">
          {onSelectTrack && (
            <div className="grid grid-cols-2 gap-2 pb-3 mb-2 border-b border-[#E2E8F0]">
              <button
                onClick={() => handleTrackSwitch('aibe')}
                className={`py-2 px-3 rounded-lg text-xs font-mono font-bold border ${
                  !isCJ ? 'bg-[#C70234] text-white border-[#C70234]' : 'bg-[#FAF8F5] text-[#2D3748] border-[#E8E2DA]'
                }`}
              >
                AIBE (1,800 Qs)
              </button>
              <button
                onClick={() => handleTrackSwitch('tn-civil-judge')}
                className={`py-2 px-3 rounded-lg text-xs font-mono font-bold border ${
                  isCJ ? 'bg-[#1A365D] text-white border-[#1A365D]' : 'bg-[#FAF8F5] text-[#2D3748] border-[#E8E2DA]'
                }`}
              >
                Civil Judge TN (1,240 Qs)
              </button>
            </div>
          )}
          <button
            onClick={() => handleTabClick('home')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${currentTab === 'home' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            Home
          </button>

          <div className="pt-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-[#718096] px-3">
            Practice
          </div>
          <button
            onClick={() => handleTabClick('papers')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab === 'papers' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            {isCJ ? 'PYQ & Practice Sets (14 Sets)' : 'Full Exams (18 Papers)'}
          </button>
          <button
            onClick={() => handleTabClick('subjects')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab === 'subjects' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            {isCJ ? 'Subject Practice (13 Subjects)' : 'Subject Practice (19 Subjects)'}
          </button>
          <button
            onClick={() => handleTabClick('mock')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab === 'mock' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            Mock Test Simulation
          </button>
          <button
            onClick={() => handleTabClick('mistakes')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-[#C05621] ${currentTab === 'mistakes' ? 'bg-[#FEEBC8]' : ''
              }`}
          >
            Practice My Mistakes
          </button>

          <button
            onClick={() => handleTabClick('quick-ref')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold flex items-center justify-between ${currentTab === 'quick-ref' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            <span>Legal Quick Reference</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">Pilot</span>
          </button>

          <div className="pt-3 pb-1 text-[11px] font-mono uppercase tracking-wider text-[#718096] px-3">
            Strategy & Tips
          </div>
          <button
            onClick={() => handleTabClick('strategy-overview')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab.startsWith('strategy') ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            Strategy & Preparation Plans
          </button>

          <button
            onClick={() => handleTabClick('performance')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab === 'performance' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            My Performance
          </button>
          <button
            onClick={() => handleTabClick('about')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${currentTab === 'about' ? 'bg-[#1A365D] text-white' : 'text-[#2D3748]'
              }`}
          >
            About AIBE
          </button>
        </div>
      )}
    </header>
  );
};

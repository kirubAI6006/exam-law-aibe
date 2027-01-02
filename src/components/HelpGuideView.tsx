import React, { useState } from 'react';
import type { ExamTrack } from '../types';
import {
  BookOpen,
  Gavel,
  Scale,
  Smartphone,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Sparkles,
  RotateCcw,
  Compass,
  BarChart2,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface HelpGuideViewProps {
  examTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  onNavigate: (tab: string) => void;
}

export const HelpGuideView: React.FC<HelpGuideViewProps> = ({
  examTrack,
  onSelectTrack,
  onNavigate
}) => {
  const [section, setSection] = useState<'study' | 'app'>('study');
  const isCJ = examTrack === 'tn-civil-judge';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* Common Screen Header (Yellow + Blue + Rose Theme) + Inline Exam Track Switcher */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] border-t-4 border-t-[#E11D48] p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#F59E0B]/50 text-[#92400E] text-[11px] font-mono font-bold">
              <HelpCircle className="w-3.5 h-3.5 text-[#E11D48]" />
              <span>Help &amp; Preparation Guide</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E3A8A]">
              How to Study &amp; Use Law Exam Prep
            </h1>
            <p className="text-xs sm:text-sm text-[#5F6368] font-serif max-w-2xl">
              Switch your active exam track below to view tailored preparation rules, scoring strategies, and step-by-step app workflows.
            </p>
          </div>

          {/* Inline Switch Between Civil Judge (TN) and AIBE */}
          <div className="flex flex-col gap-1.5 shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#718096]">
              Active Exam Track
            </span>
            <div
              role="tablist"
              aria-label="Switch exam track in Help Guide"
              className="inline-flex items-center bg-[#F4F1EC] p-1 rounded-xl border border-[#E8E2DA]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isCJ}
                onClick={() => onSelectTrack('tn-civil-judge')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isCJ
                    ? 'bg-[#166534] text-white shadow-xs ring-1 ring-[#FBBC05]/50'
                    : 'text-[#4A5568] hover:text-[#166534]'
                }`}
              >
                <Gavel className="w-3.5 h-3.5 text-[#FBBC05]" />
                <span>Civil Judge (TN)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isCJ}
                onClick={() => onSelectTrack('aibe')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  !isCJ
                    ? 'bg-[#C70234] text-white shadow-xs'
                    : 'text-[#4A5568] hover:text-[#1A365D]'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>AIBE</span>
              </button>
            </div>
          </div>
        </div>

        {/* Guide Section Tabs */}
        <div className="flex items-center gap-2 pt-3 border-t border-[#F0ECE6]">
          <button
            type="button"
            onClick={() => setSection('study')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              section === 'study'
                ? 'bg-[#1A365D] text-white'
                : 'bg-[#FAF8F5] text-[#4A5568] border border-[#E8E2DA] hover:text-[#1A365D]'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>How to Study ({isCJ ? 'Civil Judge TN' : 'AIBE'})</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('app')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              section === 'app'
                ? 'bg-[#1A365D] text-white'
                : 'bg-[#FAF8F5] text-[#4A5568] border border-[#E8E2DA] hover:text-[#1A365D]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>How to Use This Web App</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: HOW TO STUDY */}
      {section === 'study' && (
        <div className="space-y-6">
          {isCJ ? (
            <>
              {/* TN Civil Judge Study Blueprint */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <AlertTriangle className="w-4 h-4 text-[#C05621]" />
                    <span>1. Respect −0.25 Negative Marking</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    Every wrong answer deducts <strong>0.25 marks</strong>. Attempt only when certain or after eliminating 2 options using a Bare Act rule. Leave pure guesses blank (0 penalty).
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <BookOpen className="w-4 h-4 text-[#2B6CB0]" />
                    <span>2. Bare Act + Local Law Priority</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    Master <strong>CPC, CrPC/BNSS, Evidence/BSA, Constitution, Contract, TPA, Specific Relief, NI Act, Limitation Act</strong>, and <strong>Tamil Nadu Tenancy & Rent Laws</strong>. Keep historical IPC/CrPC/IEA provisions distinct from BNS/BNSS/BSA.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <Clock className="w-4 h-4 text-[#22543D]" />
                    <span>3. Daily 3-Step Loop</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    <strong>60m Bare Act</strong> (1 chapter) → <strong>25Q Subject Drill</strong> (timed, shuffled options) → <strong>15m Mistake & Option Analysis Review</strong>. Repeat daily.
                  </p>
                </div>
              </div>

              {/* Study Schedule for TN Civil Judge */}
              <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A365D]">
                  Recommended TN Civil Judge Preliminary Study Plans
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5">
                    <span className="font-mono font-bold text-[#C05621] uppercase text-[11px]">15-Day Sprint</span>
                    <p className="font-semibold text-[#1A365D]">Rapid Revision & Mock Conditioning</p>
                    <p className="text-[#4A5568] leading-relaxed">
                      Complete 1 subject set (100Q) per day, take a 25Q mixed mock each evening, and finish with two 100Q full-length Prelims mocks on weekends.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5">
                    <span className="font-mono font-bold text-[#1A365D] uppercase text-[11px]">30-Day Structured Plan</span>
                    <p className="font-semibold text-[#1A365D]">Balanced Coverage (All 13 Subjects)</p>
                    <p className="text-[#4A5568] leading-relaxed">
                      Weeks 1–2: Part A Civil Laws (CPC, Contract, TPA, SRA, Limitation, TN Rent). Week 3: Part B Criminal & NI Act + Minor Acts. Week 4: GK, Reasoning & 5 timed 100Q mocks.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5">
                    <span className="font-mono font-bold text-[#22543D] uppercase text-[11px]">Difficulty Ladder</span>
                    <p className="font-semibold text-[#1A365D]">Easy → Moderate → Difficult</p>
                    <p className="text-[#4A5568] leading-relaxed">
                      Start with <strong>Easy (459 Qs)</strong> for statutory recall, move to <strong>Moderate (513 Qs)</strong> for application, and finish with <strong>Difficult (268 Qs)</strong> to sharpen exceptions.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* AIBE Study Blueprint */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <CheckCircle2 className="w-4 h-4 text-[#22543D]" />
                    <span>1. Qualifying Exam · 0 Negative Marks</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    AIBE requires <strong>45% (Gen/OBC)</strong> or <strong>40% (SC/ST)</strong> on scorable questions with <strong>no negative marking</strong>. Never leave any question unanswered.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <BookOpen className="w-4 h-4 text-[#C70234]" />
                    <span>2. Bare Act Index Speed</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    Bring BCI-permitted Bare Acts without notes. Practice locating sections in under 45 seconds across the <strong>Critical 66-mark subjects</strong> (Constitution, CPC, CrPC/BNSS, IPC/BNS, Evidence/BSA, Contract, Family).
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#E8E2DA] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
                    <Compass className="w-4 h-4 text-[#C05621]" />
                    <span>3. Quick Reference + PYQ Loop</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    Revise landmark judgments via <strong>Legal Quick Reference</strong> (15-Minute Mode + 5-part case briefs), then solve recent papers (<strong>AIBE XXI → XVI</strong>) under 3-hour timing.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* SECTION 2: HOW TO USE THIS WEB APP */}
      {section === 'app' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              icon: Gavel,
              title: '1. Switch Exam Track Anytime',
              desc: 'Use the top header switcher (Civil Judge (TN) | AIBE) or the switcher above to toggle seamlessly. All question banks, mocks, and stats adapt to your active exam without losing progress.'
            },
            {
              icon: Layers,
              title: '2. Subject-Wise & Set Practice',
              desc: 'Tap Subjects to drill a single statute (e.g., Limitation Act, CPC, TN Rent Law, Constitution) or open Sets / Papers to simulate full question sets with countdown timers.'
            },
            {
              icon: Sparkles,
              title: '3. Custom Mock Builder (10–100 Qs)',
              desc: 'Pick 10, 20, 25, 50, or 100 questions, choose all or specific subjects, and filter by Easy / Moderate / Difficult. Mock tests automatically remove duplicate questions and shuffle options.'
            },
            {
              icon: BarChart2,
              title: '4. Review Analytics & Option Analysis',
              desc: 'After submitting, inspect your net score (including −0.25 negative marks for Civil Judge), subject-wise and topic-wise accuracy bars, statutory provisions, and full Option Analysis.'
            },
            {
              icon: BookOpen,
              title: '5. Judgment, English & Essay Writing Hub',
              desc: 'Open Writing from the Home screen, Study menu, or mobile bottom bar to read 10 Criminal/Civil Judgment Writing models, 11 English Grammar & Vocabulary modules, and 10 Constitutional/Legal Essays.'
            },
            {
              icon: Scale,
              title: '6. 933 Landmark Judgements Library',
              desc: 'Browse 933 topic-wise landmark cases organized under 5 student legal categories (Constitutional & Public, CPC/Evidence/Limitation, Criminal, Civil & Commercial, Family Law) with in-page full ratio modals.'
            },
            {
              icon: RotateCcw,
              title: '7. Practice Mistakes Loop',
              desc: 'Every incorrect answer is saved privately in your browser (localStorage). Click Practice Mistakes on the Result screen or Progress page to re-drill only your weak questions.'
            },
            {
              icon: Smartphone,
              title: '8. Install as Mobile Web App (PWA)',
              desc: 'On phones, use the fixed bottom navigation bar for 1-tap access. Tap your browser menu → "Add to Home Screen" to install Law Exam Prep as a standalone offline-ready app.'
            }
          ].map(card => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white rounded-xl border border-[#E8E2DA] p-5 flex items-start gap-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.02)]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-[#1A365D]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-sm sm:text-base text-[#1A365D]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#4A5568] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Action Bar */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-xs text-[#4A5568]">
          <span className="font-bold text-[#1A365D] block text-sm font-serif">
            Ready to start practicing {isCJ ? 'Civil Judge (TN)' : 'AIBE'}?
          </span>
          Jump directly into a timed mock, subject drill, or Legal Quick Reference.
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#1A365D] hover:bg-[#2B6CB0] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <span>Mock Builder</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D69E2E]" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#E8E2DA] text-[#1A365D] text-xs font-semibold border border-[#E8E2DA]"
          >
            Subjects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('writing')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#E8E2DA] text-[#1A365D] text-xs font-semibold border border-[#E8E2DA]"
          >
            Writing Hub
          </button>
          <button
            type="button"
            onClick={() => onNavigate('judgements')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#E8E2DA] text-[#C05621] text-xs font-semibold border border-[#E8E2DA]"
          >
            933 Cases
          </button>
        </div>
      </div>
    </div>
  );
};

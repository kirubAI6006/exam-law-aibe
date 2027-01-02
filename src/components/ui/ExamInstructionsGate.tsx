import React, { useState } from 'react';
import type { ExamTrack } from '../../types';
import { getTrackTheme } from '../../utils/themeTokens';
import {
  CheckCircle2,
  Clock,
  FileText,
  Play,
  ShieldAlert,
  ArrowLeft,
  Flag,
  Scale
} from 'lucide-react';

interface ExamInstructionsGateProps {
  title: string;
  subtitle?: string;
  examTrack?: ExamTrack;
  totalQuestions: number;
  durationMinutes?: number;
  negativeMarkPerWrong?: number;
  passNote?: string;
  onBegin: () => void;
  onCancel?: () => void;
  compact?: boolean;
}

export const ExamInstructionsGate: React.FC<ExamInstructionsGateProps> = ({
  title,
  subtitle,
  examTrack = 'tn-civil-judge',
  totalQuestions,
  durationMinutes,
  negativeMarkPerWrong = 0,
  passNote,
  onBegin,
  onCancel,
  compact = false
}) => {
  const [verified, setVerified] = useState(false);
  const isCJ = examTrack === 'tn-civil-judge';
  const theme = getTrackTheme(examTrack);

  return (
    <div className={compact ? 'space-y-4 font-sans' : 'max-w-4xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6 font-sans'}>
      <div className={`bg-white rounded-2xl border border-[#E2DDD5] border-t-4 ${theme.borderTop} shadow-sm overflow-hidden`}>
        {/* Instruction Header */}
        <div className={`${theme.heroGradient} p-4 sm:p-6 space-y-1.5`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FBBC05] text-[#1F2937] text-[10px] font-mono font-extrabold uppercase tracking-wider">
              <Scale className="w-3 h-3" />
              {isCJ ? 'TN Civil Judge (Prelims)' : 'Bar Council of India (AIBE)'}
            </span>
            <span className="text-[11px] font-mono text-white/85">
              Pre-Test Instructions &amp; Marking Scheme
            </span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
            {title}
          </h1>
          {subtitle && <p className="text-xs text-white/85">{subtitle}</p>}
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Exam Pattern & Marking Scheme Strip */}
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F6368] mb-2.5">
              Examination Pattern &amp; Marking Scheme
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <span className="text-[10px] font-mono uppercase text-[#718096] flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  Questions
                </span>
                <span className={`text-xl font-serif font-bold block mt-0.5 ${theme.primaryText}`}>
                  {totalQuestions}
                </span>
                <span className="text-[11px] text-[#5F6368]">+1 Mark Each</span>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <span className="text-[10px] font-mono uppercase text-[#718096] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Duration
                </span>
                <span className={`text-xl font-serif font-bold block mt-0.5 ${theme.primaryText}`}>
                  {durationMinutes ? `${durationMinutes} min` : 'Untimed'}
                </span>
                <span className="text-[11px] text-[#5F6368]">
                  {durationMinutes ? 'Countdown timer' : 'Self-paced'}
                </span>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  negativeMarkPerWrong > 0
                    ? 'bg-[#FEF7E0]/70 border-[#F59E0B]/50'
                    : 'bg-[#E6F4EA]/60 border-[#166534]/25'
                }`}
              >
                <span className="text-[10px] font-mono uppercase text-[#718096] block">
                  Negative Mark
                </span>
                <span
                  className={`text-xl font-serif font-bold block mt-0.5 ${
                    negativeMarkPerWrong > 0 ? 'text-[#B45309]' : 'text-[#166534]'
                  }`}
                >
                  {negativeMarkPerWrong > 0 ? `−${negativeMarkPerWrong}` : 'None'}
                </span>
                <span className="text-[11px] text-[#5F6368]">
                  {negativeMarkPerWrong > 0 ? 'Per wrong answer' : 'Attempt all Qs'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <span className="text-[10px] font-mono uppercase text-[#718096] block">
                  Qualifying / Stage
                </span>
                <span className={`text-lg font-serif font-bold block mt-0.5 ${theme.primaryText}`}>
                  {passNote || (isCJ ? 'Prelims MCQ' : '45% Cutoff')}
                </span>
                <span className="text-[11px] text-[#5F6368]">
                  {isCJ ? 'Prelims · Mains · Viva' : '40% for SC/ST'}
                </span>
              </div>
            </div>
          </div>

          {/* General Candidate Instructions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
              <div className="font-bold text-[#1A365D] flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${theme.primaryText}`} />
                <span>General Test Instructions</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-[#2D3748] leading-relaxed">
                <li>Each question carries <strong>+1 mark</strong> for a correct answer and <strong>0</strong> for unanswered questions.</li>
                <li>
                  {negativeMarkPerWrong > 0
                    ? `Negative marking of −${negativeMarkPerWrong} applies to every incorrect response. Skip uncertain guesses.`
                    : 'There is NO negative marking in this test. Attempt every question.'}
                </li>
                <li>The countdown timer starts only after you click <strong>Begin Test</strong> and auto-submits when time expires.</li>
                <li>You may clear your choice, jump to any question via the Question Palette, or flag questions for review.</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2.5">
              <div className="font-bold text-[#1A365D] flex items-center gap-1.5">
                <Flag className="w-4 h-4 text-[#D97706]" />
                <span>Question Palette Legend</span>
              </div>
              <div className="space-y-2 text-[11px] text-[#2D3748]">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#166534] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span><strong>Answered</strong> — Response saved and included in scoring.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#FBBC05] text-[#1F2937] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span><strong>Marked for Review</strong> — Flagged to revisit before final submission.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-white border border-[#DADCE0] text-[#5F6368] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span><strong>Not Answered</strong> — Zero marks deducted.</span>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#FEF7E0] border border-[#F59E0B]/40 text-[11px] text-[#78350F] flex items-start gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" />
                <span>Detailed statutory explanations &amp; subject breakdown appear immediately after submission.</span>
              </div>
            </div>
          </div>

          {/* Candidate Verification Checkbox + Actions */}
          <div className="pt-3 border-t border-[#E8E2DA] space-y-3">
            <label className="flex items-start gap-2.5 cursor-pointer select-none p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:bg-white transition-colors">
              <input
                type="checkbox"
                checked={verified}
                onChange={e => setVerified(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded accent-[#166534]"
              />
              <span className="text-xs text-[#202124] leading-relaxed">
                I have read and verified the examination pattern, marking scheme ({negativeMarkPerWrong > 0 ? `+1 / −${negativeMarkPerWrong}` : '+1 / No Negative Marking'}), and test instructions, and I am ready to begin.
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2.5 rounded-xl border border-[#DADCE0] bg-white hover:bg-[#FAF8F5] text-xs font-semibold text-[#4A5568] inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                disabled={!verified}
                onClick={onBegin}
                className={`ml-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-xs inline-flex items-center gap-2 transition-colors disabled:bg-[#E2DDD5] disabled:text-[#80868B] disabled:cursor-not-allowed ${theme.primaryBg} ${theme.primaryHover}`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Begin Test ({totalQuestions} Questions)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

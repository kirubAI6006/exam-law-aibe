import React from 'react';
import type { ExamTrack } from '../types';
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Brain,
  GitBranch,
  Play
} from 'lucide-react';
import { OFFICIAL_SUBJECTS } from '../data/subjects';
import { TN_CJ_SUBJECTS } from '../data/tnpsc-civil-judge-pyq';
import { QUICK_REF } from '../data/quick-reference';

interface QuickReferenceViewProps {
  examTrack?: ExamTrack;
  onSelectSubject: (subjectId: string) => void;
  onStartPractice?: (subjectId: string, limit?: number) => void;
  onNavigate?: (tab: string) => void;
}

export const QuickReferenceView: React.FC<QuickReferenceViewProps> = ({
  examTrack = 'tn-civil-judge',
  onSelectSubject,
  onStartPractice,
  onNavigate
}) => {
  const isCJ = examTrack === 'tn-civil-judge';
  const subjectsList = isCJ
    ? TN_CJ_SUBJECTS
    : OFFICIAL_SUBJECTS.filter(s => s.id !== 'general-law');

  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentHover = isCJ ? 'hover:bg-[#14532D]' : 'hover:bg-[#B6263A]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentSoft = isCJ
    ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/20'
    : 'bg-[#FCE8EF] text-[#C70234] border-[#C70234]/20';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-5 font-sans">
      {/* Compact Track-Aware Hero Header */}
      <div className={`bg-white rounded-xl border border-[#DADCE0] border-t-4 ${accentBorderTop} p-4 sm:p-5 shadow-xs space-y-3`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${accentSoft}`}>
              <Sparkles className="w-3 h-3" />
              <span>{isCJ ? 'Civil Judge (TN) · Visual Revision Hub' : 'AIBE · Visual Legal Knowledge Map'}</span>
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#202124] leading-tight">
              Legal Quick Reference
            </h1>
            <p className="text-xs sm:text-sm text-[#5F6368] max-w-2xl">
              Connect chapters, statutory articles, landmark rulings, and exam traps in one compact revision hub — plus 1-click access to Memory Tips & Subject Flowcharts.
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('memory-tips')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-colors ${accentSoft}`}
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Memory Tips (17 Subjects)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mindmaps')}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40 hover:bg-[#FBBC05] hover:text-[#202124] flex items-center gap-1.5 transition-colors"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Flowcharts & Chains</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA] text-[#202124]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />
            15-Minute Rapid Exam Scan
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA] text-[#202124]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
            Articles, Rules & Trap Alerts
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA] text-[#202124]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#1A73E8]" />
            5-Part Landmark Case Popups
          </span>
        </div>
      </div>

      {/* Featured Interactive Pilot Card */}
      {QUICK_REF['constitutional-law'] && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className={`font-serif text-lg sm:text-xl font-bold flex items-center gap-2 ${accentText}`}>
              <ShieldCheck className="w-5 h-5" />
              <span>Interactive Knowledge Map (Full Pilot)</span>
            </h2>
            <span className="text-[11px] font-mono text-[#5F6368]">7 Branches · 15 Case Briefs</span>
          </div>

          <div className={`bg-white rounded-xl border-2 ${isCJ ? 'border-[#166534]/50' : 'border-[#C70234]/40'} p-4 sm:p-5 shadow-xs hover:shadow-md transition-all`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${accentSoft}`}>
                    Critical Priority
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40">
                    High Yield · AIBE & Civil Judge
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#E6F4EA] text-[#166534]">
                    7-Branch Interactive Map
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#202124]">
                  Constitutional Law of India
                </h3>

                <p className="text-xs sm:text-sm text-[#4A5568] max-w-3xl leading-relaxed">
                  Fundamental Rights (Arts. 12–35), Golden Triangle (14, 19, 21), Writs (32 vs 226), Basic Structure Doctrine (Kesavananda, Minerva Mills), Emergency Powers, and Judicial Review.
                </p>

                <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-mono text-[#5F6368]">
                  <span>• 7 Structural Chapters</span>
                  <span>• 22 Key Articles</span>
                  <span>• 15 5-Part Case Briefs</span>
                  <span>• 15-Min Revision Mode</span>
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectSubject('constitutional-law')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ${accentBg} ${accentHover} text-white font-semibold text-xs sm:text-sm transition-all shadow-xs`}
                >
                  <span>Open Knowledge Map</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Track Subject Quick-Launch Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#E8E2DA]">
          <div>
            <h3 className={`font-serif text-base sm:text-lg font-bold flex items-center gap-2 ${accentText}`}>
              <BookOpen className="w-4 h-4" />
              <span>
                {isCJ
                  ? `Civil Judge (TN) Subjects (${subjectsList.length})`
                  : `AIBE Official Syllabus (${subjectsList.length} Subjects)`}
              </span>
            </h3>
            <p className="text-[11px] text-[#5F6368]">
              Open interactive mind map where available, or jump directly into Memory Tips, Flowcharts, or MCQ Practice.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {subjectsList.map(subj => {
            const hasPilot = Boolean(QUICK_REF[subj.id]) || subj.id === 'tn-cj-constitution';
            const pilotTarget = subj.id === 'tn-cj-constitution' ? 'constitutional-law' : subj.id;

            return (
              <div
                key={subj.id}
                className={`rounded-xl border p-3.5 transition-all flex flex-col justify-between ${
                  hasPilot
                    ? isCJ
                      ? 'bg-[#E6F4EA]/40 border-[#166534]/40 shadow-xs'
                      : 'bg-[#FCE8EF]/40 border-[#C70234]/30 shadow-xs'
                    : 'bg-white border-[#E8E2DA] hover:border-[#166534]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${
                        subj.priority === 'Critical'
                          ? accentSoft
                          : subj.priority === 'High'
                          ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                          : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0]'
                      }`}
                    >
                      {subj.priority}
                    </span>
                    <span className={`text-[11px] font-mono font-bold ${accentText}`}>
                      {isCJ ? `${subj.questionCount} MCQs` : `${subj.weightageQuestions} Qs`}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-[#202124] text-sm mt-2 leading-snug">
                    {subj.name}
                  </h4>
                  <p className="text-[11px] text-[#5F6368] mt-1 line-clamp-2">
                    {subj.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#F0ECE6] flex flex-wrap items-center justify-between gap-2">
                  {hasPilot ? (
                    <button
                      type="button"
                      onClick={() => onSelectSubject(pilotTarget)}
                      className={`inline-flex items-center gap-1 text-xs font-bold ${accentText} hover:underline`}
                    >
                      <span>Open Mind Map</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : onNavigate ? (
                    <div className="flex items-center gap-2 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => onNavigate('memory-tips')}
                        className="text-[#166534] hover:underline flex items-center gap-0.5"
                      >
                        <Brain className="w-3 h-3" />
                        <span>Tips</span>
                      </button>
                      <span className="text-[#DADCE0]">·</span>
                      <button
                        type="button"
                        onClick={() => onNavigate('mindmaps')}
                        className="text-[#B45309] hover:underline flex items-center gap-0.5"
                      >
                        <GitBranch className="w-3 h-3" />
                        <span>Flow</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-[#718096]">Syllabus subject</span>
                  )}

                  {onStartPractice && (
                    <button
                      type="button"
                      onClick={() => onStartPractice(subj.id, 10)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F8F9FA] hover:bg-[#166534] text-[#202124] hover:text-white border border-[#DADCE0] text-[11px] font-mono font-semibold transition-colors"
                    >
                      <Play className="w-2.5 h-2.5" />
                      <span>10Q</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

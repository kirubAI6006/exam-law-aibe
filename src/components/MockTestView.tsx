import React, { useState } from 'react';
import type { Subject, Question, ExamTrack, MockQuestionCount } from '../types';
import { getTrackTheme } from '../utils/themeTokens';
import { Sparkles, Play, ShieldAlert, CheckSquare, Square } from 'lucide-react';

interface MockTestViewProps {
  subjects: Subject[];
  questions: Question[];
  examTrack?: ExamTrack;
  onStartMock: (count: MockQuestionCount, selectedSubjectIds?: string[], difficulty?: string) => void;
}

export const MockTestView: React.FC<MockTestViewProps> = ({
  subjects,
  questions,
  examTrack = 'aibe',
  onStartMock
}) => {
  const [questionCount, setQuestionCount] = useState<MockQuestionCount>(25);
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<"all" | "custom">("all");
  const [difficulty, setDifficulty] = useState<string>("all");

  const isCJ = examTrack === 'tn-civil-judge';
  const theme = getTrackTheme(examTrack);
  const countOptions: MockQuestionCount[] = isCJ ? [10, 20, 25, 50, 100] : [25, 50, 100];

  const toggleSubject = (id: string) => {
    setSelectedSubjectIds(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedSubjectIds(subjects.map(s => s.id));
  };

  const handleClearAll = () => {
    setSelectedSubjectIds([]);
  };

  const totalEligibleQuestions = questions.filter(q => {
    const matchesSubject = filterMode === "all" || selectedSubjectIds.includes(q.subjectId);
    const matchesDiff = !isCJ || difficulty === "all" || (q.difficulty || '').toLowerCase() === difficulty.toLowerCase();
    return matchesSubject && matchesDiff;
  }).length;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* Header */}
      <div className="pb-3.5 border-b border-[#E8E2DA]">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-bold mb-1.5 ${theme.accentBadge}`}>
          <Sparkles className="w-3 h-3" />
          <span>{isCJ ? 'TN Civil Judge Preliminary Simulation' : 'AIBE Practice Simulation'}</span>
        </div>
        <h1 className={`text-xl sm:text-2xl font-serif font-bold tracking-tight ${theme.primaryText}`}>
          {isCJ ? 'TN Civil Judge Mock Test Engine' : 'AIBE Practice Mock Test Engine'}
        </h1>
        <p className="text-xs text-[#5C5852] mt-0.5 font-serif leading-relaxed max-w-2xl">
          {isCJ
            ? 'Generate a deduplicated, randomized TNPSC Civil Judge Preliminary mock test filtered by subject and difficulty.'
            : 'Generate a randomized mock test across official syllabus topics to simulate exam conditions.'}
        </p>
      </div>

      {/* Configuration Card */}
      <div className={`bg-white rounded-2xl border border-[#E8E2DA] border-t-4 ${theme.borderTop} p-4 sm:p-5 space-y-4 shadow-xs`}>
        {/* Step 1: Question Count */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-3">
            1. Select Volume
          </label>
          <div className={`grid gap-3 ${isCJ ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-3'}`}>
            {countOptions.map(count => (
              <button
                key={count}
                type="button"
                onClick={() => setQuestionCount(count)}
                className={`py-3 px-3 rounded-xl border text-center transition-all ${
                  questionCount === count
                    ? `${theme.softBg} ${theme.softBorder} ${theme.primaryText} font-bold ring-1`
                    : 'bg-[#FAF8F5] border-[#E8E2DA] text-[#5C5852] hover:bg-white'
                }`}
              >
                <span className="block text-base font-serif text-[#191919]">{count} Qs</span>
                <span className="block text-[11px] font-mono text-[#78716C] mt-0.5">
                  ~{count === 10 ? '12 mins' : count === 20 ? '24 mins' : count === 25 ? '30 mins' : count === 50 ? '1 hour' : isCJ ? '2 hours' : '3.5 hours'}
                </span>
              </button>
            ))}
          </div>
          {isCJ && (
            <p className="text-[11px] font-mono text-[#5F6368] mt-2">
              Scoring: +1 per correct, −0.25 negative mark per wrong answer · Questions & options shuffled · Duplicates removed.
            </p>
          )}
        </div>

        {/* Difficulty Filter for TN Civil Judge */}
        {isCJ && (
          <div className="pt-4 border-t border-[#F0ECE6]">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-3">
              Difficulty Filter
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'Easy', 'Moderate', 'Difficult'] as const).map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    difficulty === level
                      ? theme.pillActive
                      : 'bg-white border-[#E8E2DA] text-[#5C5852] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {level === 'all' ? 'All Difficulties' : level}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Subject Scope */}
        <div className="pt-4 border-t border-[#F0ECE6]">
          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-3">
            2. Subject Distribution
          </label>
          
          <div className="flex items-center gap-2.5 mb-4">
            <button
              onClick={() => {
                setFilterMode("all");
                setSelectedSubjectIds([]);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                filterMode === "all"
                  ? theme.pillActive
                  : 'bg-white border-[#E8E2DA] text-[#5C5852] hover:bg-[#FAF8F5]'
              }`}
            >
              All {subjects.length} {isCJ ? 'Civil Judge Subjects' : 'Official Subjects'}
            </button>
            <button
              onClick={() => {
                setFilterMode("custom");
                if (selectedSubjectIds.length === 0) {
                  setSelectedSubjectIds([subjects[0].id, subjects[1].id]);
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                filterMode === "custom"
                  ? theme.pillActive
                  : 'bg-white border-[#E8E2DA] text-[#5C5852] hover:bg-[#FAF8F5]'
              }`}
            >
              Custom Selection
            </button>
          </div>

          {filterMode === "custom" && (
            <div className="space-y-3 p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA]">
              <div className="flex items-center justify-between pb-2 border-b border-[#E8E2DA] text-xs">
                <span className="font-medium text-[#2A2825]">Choose subjects:</span>
                <div className="flex gap-2 font-mono text-[11px]">
                  <button onClick={handleSelectAll} className="text-[#CC785C] hover:underline">Select All</button>
                  <span className="text-[#D5CDC2]">•</span>
                  <button onClick={handleClearAll} className="text-[#78716C] hover:underline">Clear</button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                {subjects.map(sub => {
                  const isChecked = selectedSubjectIds.includes(sub.id);
                  return (
                    <div
                      key={sub.id}
                      onClick={() => toggleSubject(sub.id)}
                      className="flex items-center gap-2 p-2 rounded-lg bg-white border border-[#E8E2DA] text-xs cursor-pointer hover:bg-[#FAF8F5] select-none"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-[#CC785C] shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#A8A29E] shrink-0" />
                      )}
                      <span className="text-[#191919] font-sans truncate">{sub.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="p-4 rounded-xl bg-[#FBF4F0] border border-[#F0D5C9] flex items-start gap-3 text-xs text-[#8A5B4C]">
          <ShieldAlert className="w-4 h-4 text-[#CC785C] shrink-0 mt-0.5" />
          <p>
            <strong>Practice Simulation:</strong>{' '}
            {isCJ
              ? 'Deduplicated questions drawn from the TN Civil Judge practice bank (1,240 MCQs across 13 subjects). Editorial review in progress.'
              : 'Randomly generated from verified previous AIBE questions. Designed for personal evaluation and self-practice.'}
          </p>
        </div>

        {/* Start Button */}
        <div className="pt-2">
          <button
            onClick={() => onStartMock(questionCount, filterMode === "custom" ? selectedSubjectIds : undefined, isCJ ? difficulty : undefined)}
            disabled={totalEligibleQuestions === 0}
            className={`w-full py-3 ${theme.primaryBg} ${theme.primaryHover} text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 disabled:bg-[#E8E2DA] disabled:text-[#A8A29E] disabled:cursor-not-allowed`}
          >
            <Play className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
            <span>Generate & Start Mock ({Math.min(questionCount, totalEligibleQuestions)} Questions)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

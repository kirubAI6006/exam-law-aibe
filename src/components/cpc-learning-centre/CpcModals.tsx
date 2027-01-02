import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Bookmark,
  CheckCircle2,
  Play,
  Network,
  Scale,
  AlertTriangle,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  Printer,
  BookOpen,
  Gavel,
  RotateCcw
} from 'lucide-react';
import type {
  CpcExplainer,
  CpcBareActProvision,
  CpcCaseLaw,
  CpcMindMapEntry,
  CpcPracticeModule,
  CpcPracticeQuestion
} from '../../data/cpc-learning-centre';
import { getQuestionsForCpcModule } from '../../data/cpc-learning-centre';
import { ExamInstructionsGate } from '../ui/ExamInstructionsGate';
import { MindMapViewer } from '../visual-learning/MindMapViewer';
import type { VisualMindNode } from '../../types/visualLearning';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  badge?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

const ModalShell: React.FC<ModalShellProps> = ({
  title,
  subtitle,
  badge,
  onClose,
  children,
  maxWidthClass = 'max-w-4xl'
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidthClass} bg-white rounded-2xl border border-[#E8E2DA] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden`}
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#E8E2DA] bg-[#FAF8F5] flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            {badge && (
              <span className="inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold mb-1">
                {badge}
              </span>
            )}
            <h2 className="font-serif text-base sm:text-lg font-bold text-[#1A365D] leading-snug">
              {title}
            </h2>
            {subtitle && <p className="text-[11px] font-mono text-[#5F6368] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white border border-[#E8E2DA] text-[#5F6368] hover:text-[#1A365D] shrink-0"
            aria-label="Close popup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4">{children}</div>
      </div>
    </div>
  );
};

/* ==================== 1. EXPLAINER POPUP MODAL ==================== */
interface ExplainerModalProps {
  explainer: CpcExplainer;
  isBookmarked: boolean;
  isCompleted: boolean;
  onToggleBookmark: () => void;
  onToggleComplete: () => void;
  onOpenExplainerById: (id: string) => void;
  onOpenBareActById: (id: string) => void;
  onOpenCaseById: (id: string) => void;
  onOpenMindMapById: (id: string) => void;
  onOpenPracticeById: (id: string) => void;
  onClose: () => void;
}

export const ExplainerPopupModal: React.FC<ExplainerModalProps> = ({
  explainer,
  isBookmarked,
  isCompleted,
  onToggleBookmark,
  onToggleComplete,
  onOpenExplainerById,
  onOpenBareActById,
  onOpenCaseById,
  onOpenMindMapById,
  onOpenPracticeById,
  onClose
}) => {
  return (
    <ModalShell
      title={explainer.title}
      subtitle={`${explainer.relevantProvision} • ${explainer.verificationStatus}`}
      badge={explainer.kind === 'statutory' ? 'Statutory Provision Explainer' : 'Legal Concept Explainer'}
      onClose={onClose}
    >
      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#F0ECE6]">
        <button
          type="button"
          onClick={onToggleComplete}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
            isCompleted
              ? 'bg-[#166534] border-[#166534] text-white'
              : 'bg-white border-[#E8E2DA] text-[#166534] hover:bg-[#E6F4EA]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
        </button>
        <button
          type="button"
          onClick={onToggleBookmark}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
            isBookmarked
              ? 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]'
              : 'bg-white border-[#E8E2DA] text-[#5F6368] hover:text-[#1A365D]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
        </button>
        {explainer.relatedPracticeTopicId && (
          <button
            type="button"
            onClick={() => onOpenPracticeById(explainer.relatedPracticeTopicId!)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1A365D] text-white hover:bg-[#2A4A7F] flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Practice MCQs</span>
          </button>
        )}
        {explainer.relatedMindMapId && (
          <button
            type="button"
            onClick={() => onOpenMindMapById(explainer.relatedMindMapId!)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white flex items-center gap-1.5"
          >
            <Network className="w-3.5 h-3.5" />
            <span>Open Mind Map</span>
          </button>
        )}
      </div>

      {/* Definition & Detailed Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1">
            Short Definition
          </h3>
          <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">{explainer.shortDefinition}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#166534] mb-1">
            Academic Explanation
          </h3>
          <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">{explainer.detailedExplanation}</p>
        </div>
      </div>

      {/* Ingredients & Conditions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1.5">
            Essential Ingredients
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748]">
            {explainer.essentialIngredients.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="p-3.5 rounded-xl border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1.5">
            Conditions &amp; Exceptions
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748]">
            {explainer.conditionsForApplication.map((x, i) => (
              <li key={`c-${i}`}>{x}</li>
            ))}
            {explainer.exceptions.map((x, i) => (
              <li key={`e-${i}`} className="text-[#92400E]">{x}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Distinctions & Case Law */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FEF7E0]/40 border border-[#F59E0B]/30">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#92400E] mb-1.5">
            Important Distinctions
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748]">
            {explainer.importantDistinctions.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FEF7E0]/40 border border-[#F59E0B]/30">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#92400E] mb-1.5">
            Judicial Interpretation &amp; Leading Cases
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs text-[#1A365D] font-medium">
            {explainer.relevantCaseLaw.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          {explainer.relatedCaseIds.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {explainer.relatedCaseIds.map(cid => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => onOpenCaseById(cid)}
                  className="px-2 py-1 rounded-lg bg-white border border-[#F59E0B]/40 text-[11px] font-semibold text-[#92400E] hover:bg-[#FEF7E0]"
                >
                  Open Case Brief
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Practical Example & Common Exam Mistakes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#E6F4EA]/40 border border-[#166534]/20">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#166534] mb-1">
            Illustrative Example
          </h3>
          <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">{explainer.practicalExample}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FCE8EF]/40 border border-[#C70234]/20">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#C70234] mb-1 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Common Exam Mistakes</span>
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#2D3748]">
            {explainer.commonExamMistakes.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Prelims & Mains Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Prelims Quick Points</span>
          <ul className="list-disc pl-4 space-y-0.5 text-[#4A5568]">
            {explainer.prelimsPoints.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Mains / Judgment Writing Points</span>
          <ul className="list-disc pl-4 space-y-0.5 text-[#4A5568]">
            {explainer.mainsPoints.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Internal Cross-Links (Zero External Redirects) */}
      <div className="pt-3 border-t border-[#F0ECE6] space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold uppercase text-[#5F6368]">Bare Act:</span>
          {explainer.relatedBareActIds.map(bid => (
            <button
              key={bid}
              type="button"
              onClick={() => onOpenBareActById(bid)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#E6F4EA] hover:text-[#166534]"
            >
              View Provision ({bid.replace('ba-', '').toUpperCase()})
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold uppercase text-[#5F6368]">Related Topics:</span>
          {explainer.relatedTopicIds.map(tid => (
            <button
              key={tid}
              type="button"
              onClick={() => onOpenExplainerById(tid)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-[#E8E2DA] text-[#1A365D] hover:border-[#166534]"
            >
              {tid.replace(/-/g, ' ')}
            </button>
          ))}
        </div>
        <div className="text-[10px] font-mono text-[#718096] pt-1">
          Sources: {explainer.sourceReferences.join(' • ')} | Status: {explainer.verificationStatus}
        </div>
      </div>
    </ModalShell>
  );
};

/* ==================== 2. BARE ACT PROVISION POPUP MODAL ==================== */
interface BareActModalProps {
  provision: CpcBareActProvision;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onOpenExplainerById: (id: string) => void;
  onOpenCaseById: (id: string) => void;
  onOpenPracticeById: (id: string) => void;
  onClose: () => void;
}

export const BareActPopupModal: React.FC<BareActModalProps> = ({
  provision,
  isBookmarked,
  onToggleBookmark,
  onOpenExplainerById,
  onOpenCaseById,
  onOpenPracticeById,
  onClose
}) => {
  return (
    <ModalShell
      title={`${provision.number}: ${provision.heading}`}
      subtitle={provision.statuteVersion}
      badge={`Bare Act ${provision.category} • ${provision.verificationStatus}`}
      onClose={onClose}
    >
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#F0ECE6]">
        <button
          type="button"
          onClick={onToggleBookmark}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
            isBookmarked
              ? 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]'
              : 'bg-white border-[#E8E2DA] text-[#5F6368]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{isBookmarked ? 'Provision Bookmarked' : 'Bookmark Provision'}</span>
        </button>
        {provision.relatedPracticeTopicId && (
          <button
            type="button"
            onClick={() => onOpenPracticeById(provision.relatedPracticeTopicId!)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1A365D] text-white flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Practice Related MCQs</span>
          </button>
        )}
      </div>

      <div className="p-4 rounded-xl bg-[#FAF8F5] border-l-4 border-[#166534] border-y border-r border-[#E8E2DA]">
        <h3 className="text-[11px] font-mono font-bold uppercase text-[#166534] mb-1.5 flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5" />
          <span>Verified Statutory Text / Provision</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#1A365D] leading-relaxed font-serif">
          {provision.statutoryText}
        </p>
      </div>

      <div className="p-3.5 rounded-xl bg-white border border-[#E8E2DA]">
        <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1">
          Judicial &amp; Exam Explanation
        </h3>
        <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">{provision.explanation}</p>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0ECE6]">
        {provision.connectedTopicIds.map(tid => (
          <button
            key={tid}
            type="button"
            onClick={() => onOpenExplainerById(tid)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Explainer: {tid.replace(/-/g, ' ')}</span>
          </button>
        ))}
        {provision.relevantCaseIds.map(cid => (
          <button
            key={cid}
            type="button"
            onClick={() => onOpenCaseById(cid)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FEF7E0] text-[#92400E] hover:bg-[#F59E0B] hover:text-white flex items-center gap-1"
          >
            <Gavel className="w-3.5 h-3.5" />
            <span>Open Case Law</span>
          </button>
        ))}
      </div>
    </ModalShell>
  );
};

/* ==================== 3. MCQ PRACTICE TEST POPUP MODAL ==================== */
interface McqModalProps {
  module: CpcPracticeModule;
  subjectLabel?: string;
  getQuestions?: (moduleId: string, count: number) => CpcPracticeQuestion[];
  onCompleteAttempt: (moduleId: string, correct: number, total: number, netScore: number) => void;
  onOpenExplainerById: (id: string) => void;
  onClose: () => void;
}

export const McqTestPopupModal: React.FC<McqModalProps> = ({
  module,
  subjectLabel = 'CPC',
  getQuestions = getQuestionsForCpcModule,
  onCompleteAttempt,
  onOpenExplainerById,
  onClose
}) => {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [questionCount, setQuestionCount] = useState<number>(module.defaultQuestionCount);
  const [negativeMarking, setNegativeMarking] = useState<boolean>(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(module.defaultMinutes * 60);
  const [submitted, setSubmitted] = useState(false);

  const questions: CpcPracticeQuestion[] = useMemo(
    () => getQuestions(module.id, questionCount),
    [getQuestions, module.id, questionCount]
  );

  useEffect(() => {
    if (!hasStarted || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [hasStarted, submitted]);

  const result = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (!a) continue;
      if (a === q.correctAnswer) correct++;
      else wrong++;
    }
    const unanswered = questions.length - correct - wrong;
    const net = negativeMarking ? Number((correct - wrong * 0.25).toFixed(2)) : correct;
    return { correct, wrong, unanswered, net };
  }, [questions, answers, negativeMarking]);

  const handleSubmit = () => {
    setSubmitted(true);
    onCompleteAttempt(module.id, result.correct, questions.length, result.net);
  };

  const handleReset = (newCount = questionCount) => {
    setQuestionCount(newCount);
    setCurrentIdx(0);
    setAnswers({});
    setMarkedReview({});
    setSecondsLeft(newCount * 60);
    setSubmitted(false);
  };

  const currentQ = questions[currentIdx] || questions[0];

  return (
    <ModalShell
      title={`${subjectLabel} Practice Test: ${module.title}`}
      subtitle={`${module.cpcProvisions} • Configurable Format (+1 / ${negativeMarking ? '-0.25' : '0'} / 0)`}
      badge="In-App Timed Practice Test"
      onClose={onClose}
      maxWidthClass="max-w-5xl"
    >
      {!hasStarted ? (
        <ExamInstructionsGate
          title={`${subjectLabel}: ${module.title}`}
          subtitle={module.cpcProvisions}
          examTrack="tn-civil-judge"
          totalQuestions={questions.length}
          durationMinutes={Math.max(1, Math.round(secondsLeft / 60))}
          negativeMarkPerWrong={negativeMarking ? 0.25 : 0}
          onBegin={() => setHasStarted(true)}
          onCancel={onClose}
          compact
        />
      ) : (
        <>
          {/* Top Control & Timer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0ECE6] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A365D] text-white font-mono font-bold">
            <Clock className="w-3.5 h-3.5 text-[#FBBC05]" />
            {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
          </span>
          {!submitted && (
            <>
              <select
                value={questionCount}
                onChange={e => handleReset(Number(e.target.value))}
                aria-label="Question count"
                className="px-2 py-1 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] text-xs font-mono"
              >
                <option value={10}>10 Qs (10m)</option>
                <option value={20}>20 Qs (20m)</option>
              </select>
              <label className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] cursor-pointer">
                <input
                  type="checkbox"
                  checked={negativeMarking}
                  onChange={e => setNegativeMarking(e.target.checked)}
                />
                <span>-0.25 Negative</span>
              </label>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => onOpenExplainerById(module.relatedExplainerId)}
          className="px-2.5 py-1 rounded-lg bg-[#E6F4EA] text-[#166534] font-semibold"
        >
          Read Topic Explainer
        </button>
      </div>

      {!submitted ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#5F6368]">
              <span className="font-bold text-[#1A365D]">
                Question {currentIdx + 1} of {questions.length} ({currentQ.id})
              </span>
              <span className="px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA]">
                {currentQ.difficulty} • {currentQ.statutoryProvision}
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold text-[#1A365D] leading-relaxed">
              {currentQ.question}
            </p>

            <div className="space-y-2">
              {(['A', 'B', 'C', 'D'] as const).map(opt => {
                const selected = answers[currentQ.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers(prev => ({ ...prev, [currentQ.id]: opt }))}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all ${
                      selected
                        ? 'bg-[#166534] border-[#166534] text-white font-semibold'
                        : 'bg-white border-[#E8E2DA] text-[#2D3748] hover:border-[#166534]'
                    }`}
                  >
                    <span className="font-mono font-bold mr-2">{opt}.</span>
                    {currentQ.options[opt]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0ECE6]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(i => Math.max(0, i - 1))}
                className="px-3 py-1.5 rounded-xl border border-[#E8E2DA] text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setMarkedReview(prev => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 ${
                  markedReview[currentQ.id]
                    ? 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]'
                    : 'bg-white border-[#E8E2DA] text-[#5F6368]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {markedReview[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
              </button>
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx(i => Math.min(questions.length - 1, i + 1))}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1A365D] text-white text-xs font-semibold flex items-center gap-1"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-1.5 rounded-xl bg-[#166534] text-white text-xs font-semibold"
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>

          {/* Question Palette */}
          <div className="lg:col-span-4 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D]">
              Question Palette ({Object.keys(answers).length}/{questions.length})
            </h3>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((q, idx) => {
                const isAns = Boolean(answers[q.id]);
                const isRev = Boolean(markedReview[q.id]);
                const isCurr = idx === currentIdx;
                let cls = 'bg-white border-[#E8E2DA] text-[#4A5568]';
                if (isRev) cls = 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]';
                else if (isAns) cls = 'bg-[#E6F4EA] border-[#166534] text-[#166534]';
                if (isCurr) cls += ' ring-2 ring-[#1A365D]';
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg border text-xs font-mono font-bold ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2 rounded-xl bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D]"
            >
              Submit Test Now
            </button>
          </div>
        </div>
      ) : (
        /* Result Summary & Full Answer Review */
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#E6F4EA] border border-[#166534]/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-[#166534]">
              <span>Net Score: {result.net} / {questions.length}</span>
              <span>Correct: {result.correct}</span>
              <span className="text-[#C70234]">Wrong: {result.wrong}</span>
              <span className="text-[#5F6368]">Skipped: {result.unanswered}</span>
            </div>
            <button
              type="button"
              onClick={() => handleReset(questionCount)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#166534] text-[#166534] text-xs font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Test
            </button>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const chosen = answers[q.id];
              const ok = chosen === q.correctAnswer;
              return (
                <div key={q.id} className="p-3.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]/50 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold text-[#1A365D]">Q{idx + 1}. {q.id}</span>
                    <span className={ok ? 'text-[#166534] font-bold' : chosen ? 'text-[#C70234] font-bold' : 'text-[#718096]'}>
                      {ok ? 'Correct (+1)' : chosen ? `Wrong (${negativeMarking ? '-0.25' : '0'}) • Your Answer: ${chosen}` : 'Unanswered (0)'}
                    </span>
                  </div>
                  <p className="font-semibold text-[#1A365D]">{q.question}</p>
                  <p className="text-[#166534] font-semibold">
                    Correct Answer: {q.correctAnswer}. {q.options[q.correctAnswer]}
                  </p>
                  <p className="text-[#2D3748]">{q.explanation}</p>
                  <div className="text-[11px] text-[#5F6368] grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
                    <div><strong>A:</strong> {q.optionAnalysis.A}</div>
                    <div><strong>B:</strong> {q.optionAnalysis.B}</div>
                    <div><strong>C:</strong> {q.optionAnalysis.C}</div>
                    <div><strong>D:</strong> {q.optionAnalysis.D}</div>
                  </div>
                  <div className="text-[10px] font-mono text-[#1A365D] pt-1 border-t border-[#E8E2DA]">
                    Provision: {q.statutoryProvision}{q.caseLawReference ? ` | Case: ${q.caseLawReference}` : ''}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
        </>
      )}
    </ModalShell>
  );
};

/* ==================== 4. MIND MAP POPUP MODAL ==================== */
interface MindMapModalProps {
  mindMap: CpcMindMapEntry;
  subjectLabel?: string;
  onOpenExplainerById: (id: string) => void;
  onOpenPracticeById: (id: string) => void;
  onClose: () => void;
}

export const MindMapPopupModal: React.FC<MindMapModalProps> = ({
  mindMap,
  subjectLabel = 'CPC',
  onOpenExplainerById,
  onOpenPracticeById,
  onClose
}) => {
  const [selectedNode, setSelectedNode] = useState<VisualMindNode>(mindMap.rootNode);

  return (
    <ModalShell
      title={`${subjectLabel} Mind Map: ${mindMap.title}`}
      subtitle={mindMap.cpcProvisions}
      badge="Interactive In-App Mind Map"
      onClose={onClose}
      maxWidthClass="max-w-5xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#F0ECE6]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenExplainerById(mindMap.relatedExplainerId)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#E6F4EA] text-[#166534] flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Full Explainer</span>
          </button>
          {mindMap.relatedPracticeTopicId && (
            <button
              type="button"
              onClick={() => onOpenPracticeById(mindMap.relatedPracticeTopicId!)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1A365D] text-white flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Practice Topic MCQs</span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] flex items-center gap-1 print:hidden"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Map</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8">
          <MindMapViewer
            rootNode={mindMap.rootNode}
            selectedNodeId={selectedNode.id}
            onSelectNode={setSelectedNode}
          />
        </div>
        <div className="lg:col-span-4 space-y-3">
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <span className="text-[10px] font-mono uppercase text-[#166534] font-bold">
              Selected Node Detail
            </span>
            <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-0.5">
              {selectedNode.title}
            </h3>
            <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">
              {selectedNode.statutory.provision} • {selectedNode.statutory.lawVersion}
            </div>
            <p className="text-xs text-[#2D3748] mt-2 leading-relaxed">
              {selectedNode.detailedExplanation || selectedNode.shortExplanation}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FEF7E0]/40 border border-[#F59E0B]/30">
            <h4 className="text-[11px] font-mono font-bold uppercase text-[#92400E] mb-1.5">
              Exam Revision Notes
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-xs text-[#2D3748]">
              {mindMap.revisionNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* ==================== 5. CASE LAW POPUP MODAL ==================== */
interface CaseLawModalProps {
  caseLaw: CpcCaseLaw;
  onClose: () => void;
}

export const CaseLawPopupModal: React.FC<CaseLawModalProps> = ({ caseLaw, onClose }) => {
  return (
    <ModalShell
      title={caseLaw.caseName}
      subtitle={`${caseLaw.court} • ${caseLaw.citation} • Decided: ${caseLaw.judgmentDate}`}
      badge={`Verified CPC Precedent • ${caseLaw.verificationStatus}`}
      onClose={onClose}
    >
      <div className="flex flex-wrap gap-1.5">
        {caseLaw.cpcProvisions.map(p => (
          <span
            key={p}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#E6F4EA] text-[#166534] font-semibold"
          >
            {p}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1">Legal Issue</h3>
          <p className="text-[#2D3748] leading-relaxed">{caseLaw.legalIssue}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
          <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1">Material Facts</h3>
          <p className="text-[#2D3748] leading-relaxed">{caseLaw.materialFacts}</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#E6F4EA]/50 border border-[#166534]/30">
        <h3 className="text-[11px] font-mono font-bold uppercase text-[#166534] mb-1">
          Ratio Decidendi &amp; Holding
        </h3>
        <p className="text-xs sm:text-sm text-[#1A365D] font-medium leading-relaxed">
          {caseLaw.ratioDecidendi}
        </p>
        <p className="text-xs text-[#2D3748] mt-1.5">
          <strong>Decision:</strong> {caseLaw.decision}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-[#E8E2DA]">
          <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Subsequent Treatment</span>
          <p className="text-[#4A5568]">{caseLaw.subsequentTreatment}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#FEF7E0]/40 border border-[#F59E0B]/30">
          <span className="font-mono font-bold uppercase text-[#92400E] block mb-1">Exam Relevance</span>
          <p className="text-[#2D3748]">{caseLaw.examRelevance}</p>
        </div>
      </div>
    </ModalShell>
  );
};

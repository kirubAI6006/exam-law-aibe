import React, { useState, useEffect } from 'react';
import type { LegalStoryAnimation } from '../../data/story-animations';
import { StorySvgStage } from './StorySvgStage';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Scale,
  CheckCircle2,
  XCircle,
  FlaskConical,
  Award,
} from 'lucide-react';

interface StoryAnimationPlayerProps {
  stories: LegalStoryAnimation[];
  subjectTitle: string;
}

export const StoryAnimationPlayer: React.FC<StoryAnimationPlayerProps> = ({
  stories,
  subjectTitle,
}) => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0); // 0..3
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [whatIfActive, setWhatIfActive] = useState(false);

  const story = stories[activeStoryIndex] || stories[0];
  const currentStep = story?.steps[stepIndex];

  const activelyPlaying = isPlaying && stepIndex < 2;

  // Auto-play timer: stops at Step 3 (Predict Gate) so active recall isn't bypassed!
  useEffect(() => {
    if (!activelyPlaying) return;
    const timer = window.setTimeout(() => {
      setStepIndex(s => {
        const next = Math.min(3, s + 1);
        if (next >= 2) setIsPlaying(false);
        return next;
      });
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [activelyPlaying, stepIndex]);

  if (!story || !currentStep) return null;

  const selectStory = (idx: number) => {
    setActiveStoryIndex(idx);
    setStepIndex(0);
    setIsPlaying(false);
    setSelectedOptionId(null);
    setWhatIfActive(false);
  };

  const handleReplay = () => {
    setStepIndex(0);
    setSelectedOptionId(null);
    setWhatIfActive(false);
    setIsPlaying(true);
  };

  const isStep4 = stepIndex === 3;
  const activeSpatial = isStep4 && whatIfActive && story.whatIf.spatial ? story.whatIf.spatial : currentStep.spatial;
  const activeEscalation = isStep4 && whatIfActive && story.whatIf.escalation ? story.whatIf.escalation : currentStep.escalation;
  const activeDecision = isStep4 && whatIfActive && story.whatIf.decision ? story.whatIf.decision : currentStep.decision;
  const activeTimeline = isStep4 && whatIfActive && story.whatIf.timeline ? story.whatIf.timeline : currentStep.timeline;

  const activeHeadline = isStep4 && whatIfActive ? story.whatIf.mutatedHeadline : currentStep.headline;
  const activeNarration = isStep4 && whatIfActive ? story.whatIf.mutatedNarration : currentStep.narration;

  const verdictStamp = isStep4
    ? whatIfActive
      ? { label: story.whatIf.mutatedVerdict, tone: story.whatIf.mutatedTone }
      : { label: story.verdictLabel, tone: story.verdictTone }
    : null;

  const chosenOption = story.predict.options.find(o => o.id === selectedOptionId);

  return (
    <div className="space-y-4 font-sans overflow-x-hidden">
      {/* Header + Story Selector Strip */}
      <div className="bg-white rounded-xl border border-[#DADCE0] p-3.5 sm:p-4 space-y-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#F59E0B]/50 text-[#92400E] text-[10px] font-mono font-bold">
              <Sparkles className="w-3 h-3 text-[#E11D48]" />
              <span>Interactive Statutory Illustration Stories · {stories.length} Stories</span>
            </div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-[#1E3A8A] mt-1">
              {subjectTitle} — Animated Storyboard Lab
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#5F6368] bg-[#FAF8F5] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
            Story {story.number} / {stories.length}
          </span>
        </div>

        {/* 2-col Mobile / 5-col Desktop Story Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
          {stories.map((st, idx) => {
            const active = idx === activeStoryIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => selectStory(idx)}
                className={`p-2 rounded-lg border text-left transition-all ${
                  active
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#1E3A8A] border-[#E8E2DA] hover:bg-white'
                }`}
              >
                <span className={`block text-[10px] font-mono font-bold ${active ? 'text-[#FDE047]' : 'text-[#E11D48]'}`}>
                  #{st.number} · {st.currentSection}
                </span>
                <span className="block text-[11px] font-semibold leading-tight line-clamp-2 mt-0.5">
                  {st.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Story Stage Card */}
      <div className="bg-white rounded-2xl border border-[#DADCE0] border-t-4 border-t-[#1D4ED8] p-3.5 sm:p-5 space-y-4 shadow-xs">
        {/* Story Title & Dual Statutory Provision Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <h3 className="text-base sm:text-xl font-serif font-bold text-[#1E3A8A]">
              {story.number}. {story.title}
            </h3>
            <p className="text-xs text-[#5F6368] font-serif">{story.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono shrink-0">
            <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] border border-[#1D4ED8]/25 font-bold">
              {isStep4 && whatIfActive ? story.whatIf.mutatedSection : story.currentSection}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#FAF8F5] text-[#5F6368] border border-[#E8E2DA]">
              Old: {story.oldSection}
            </span>
          </div>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="grid grid-cols-4 gap-1.5">
          {story.steps.map((st, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <button
                key={st.stepNumber}
                type="button"
                onClick={() => {
                  setStepIndex(idx);
                  setIsPlaying(false);
                  if (idx < 3) setWhatIfActive(false);
                }}
                className={`px-2 py-1.5 rounded-lg border text-left transition-all ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : done
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-[#FAF8F5] text-[#64748B] border-[#E8E2DA]'
                }`}
              >
                <span className="block text-[9px] font-mono font-bold uppercase opacity-80">
                  Step {st.stepNumber}
                </span>
                <span className="block text-[10px] sm:text-xs font-semibold truncate">
                  {st.phaseLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Animated SVG Stage */}
        <StorySvgStage
          archetype={story.archetype}
          spatial={activeSpatial}
          escalation={activeEscalation}
          decision={activeDecision}
          timeline={activeTimeline}
          verdictStamp={verdictStamp}
        />

        {/* Narration & Statutory Ingredient Pills */}
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
          <p className="text-sm sm:text-base font-serif font-bold text-[#1E3A8A]">
            {activeHeadline}
          </p>
          <p className="text-xs sm:text-sm text-[#2D3748] font-serif leading-relaxed">
            {activeNarration}
          </p>
          {currentStep.ingredients && !whatIfActive && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {currentStep.ingredients.map(ing => (
                <span
                  key={ing.label}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${
                    ing.met === true
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : ing.met === false
                      ? 'bg-[#FFF1F2] text-[#9F1239] border-[#E11D48]/30'
                      : 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                  }`}
                >
                  {ing.met === true ? '✓' : ing.met === false ? '✗' : '…'} {ing.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* STEP 3: Active-Recall Predict-Before-Reveal Gate */}
        {stepIndex === 2 && (
          <div className="p-3.5 rounded-xl bg-[#FEF7E0]/70 border border-[#F59E0B]/45 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#92400E]">
              <Scale className="w-4 h-4 text-[#D97706]" />
              <span>PREDICT BEFORE REVEAL — TEST YOUR RECALL</span>
            </div>
            <p className="text-xs sm:text-sm font-serif font-bold text-[#1E3A8A]">
              {story.predict.prompt}
            </p>
            <div className="space-y-1.5">
              {story.predict.options.map(opt => {
                const picked = selectedOptionId === opt.id;
                const style = !selectedOptionId
                  ? 'bg-white border-[#E8E2DA] hover:border-[#1D4ED8] text-[#1E3A8A]'
                  : opt.isCorrect
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold'
                  : picked
                  ? 'bg-[#FFF1F2] border-[#E11D48] text-[#9F1239]'
                  : 'bg-white/60 border-[#E8E2DA] text-[#64748B] opacity-75';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOptionId(opt.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${style}`}
                  >
                    <span>{opt.label}</span>
                    {selectedOptionId && opt.isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    {selectedOptionId && picked && !opt.isCorrect && <XCircle className="w-4 h-4 text-[#E11D48] shrink-0" />}
                  </button>
                );
              })}
            </div>
            {chosenOption && (
              <div className="p-2.5 rounded-lg bg-white border border-[#E8E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-xs text-[#2D3748] font-serif">{chosenOption.feedback}</p>
                <button
                  type="button"
                  onClick={() => setStepIndex(3)}
                  className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold shrink-0"
                >
                  See Verdict &amp; What-If →
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Live "What-If" Fact Mutator + Exam Trap + Landmark Case */}
        {isStep4 && (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setWhatIfActive(v => !v)}
              className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                whatIfActive
                  ? 'bg-[#FFF1F2] border-[#E11D48] text-[#9F1239]'
                  : 'bg-[#EFF6FF] border-[#1D4ED8]/35 text-[#1E3A8A] hover:bg-[#DBEAFE]/60'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FlaskConical className={`w-4 h-4 shrink-0 ${whatIfActive ? 'text-[#E11D48]' : 'text-[#1D4ED8]'}`} />
                <span className="text-xs sm:text-sm font-semibold">{story.whatIf.toggleLabel}</span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold shrink-0 ${
                  whatIfActive ? 'bg-[#E11D48] text-white' : 'bg-[#1D4ED8] text-white'
                }`}
              >
                {whatIfActive ? 'MUTATED · RESET' : 'FLIP FACT →'}
              </span>
            </button>

            <div className="p-3 rounded-xl bg-[#FEF7E0]/75 border border-[#F59E0B]/40 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <div className="text-xs text-[#78350F] font-serif leading-relaxed">
                <strong className="font-mono uppercase text-[10px] text-[#92400E] mr-1.5">Exam Trap:</strong>
                {story.examTrap}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] flex items-center gap-2 text-xs text-[#1E3A8A] font-serif">
              <Award className="w-4 h-4 text-[#E11D48] shrink-0" />
              <span>
                <strong className="font-mono text-[10px] uppercase text-[#5F6368] mr-1">Landmark Authority:</strong>
                {story.landmarkCase}
              </span>
            </div>
          </div>
        )}

        {/* Bottom Sticky Playback Controls */}
        <div className="pt-2 border-t border-[#F0ECE6] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => {
                setIsPlaying(false);
                setWhatIfActive(false);
                setStepIndex(s => Math.max(0, s - 1));
              }}
              className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] text-xs font-semibold text-[#1E3A8A] disabled:opacity-40 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (stepIndex >= 2) {
                  handleReplay();
                } else {
                  setIsPlaying(p => !p);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold inline-flex items-center gap-1"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : stepIndex >= 2 ? 'Replay' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] text-[#475569] hover:text-[#1E3A8A]"
              title="Restart story"
              aria-label="Restart story"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {stepIndex < 3 ? (
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(s => Math.min(3, s + 1));
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <span>{stepIndex === 2 ? 'Reveal Verdict' : 'Next Step'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => selectStory((activeStoryIndex + 1) % stories.length)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <span>Next Story ({((activeStoryIndex + 1) % stories.length) + 1}/{stories.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

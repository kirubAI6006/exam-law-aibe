/**
 * V2 Legal Story-Illustration Animation Schema
 * 4 Visual Archetypes: spatial-scene | escalation-meter | statutory-timeline | decision-gate
 */

export type StoryArchetype =
  | 'spatial-scene'
  | 'escalation-meter'
  | 'statutory-timeline'
  | 'decision-gate';

export interface SpatialActor {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  tone: 'blue' | 'rose' | 'emerald' | 'amber' | 'slate';
  shape: 'person' | 'officer' | 'prop' | 'hazard' | 'zone';
  pulse?: boolean;
}

export interface SpatialBarrier {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  blocked: boolean;
}

export interface SpatialArrow {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  dashed?: boolean;
  tone?: 'blue' | 'rose' | 'emerald' | 'amber';
}

export interface SpatialSceneState {
  zoneLabel?: string;
  zoneTone?: 'safe' | 'danger' | 'neutral';
  actors: SpatialActor[];
  barriers?: SpatialBarrier[];
  arrows?: SpatialArrow[];
  callout?: { x: number; y: number; text: string };
}

export interface EscalationStage {
  label: string;
  section: string;
  detail: string;
  tone: 'blue' | 'amber' | 'orange' | 'rose' | 'emerald';
}

export interface EscalationMeterState {
  title: string;
  stages: EscalationStage[];
  activeIndex: number; // 0-based active stage
  metricLabel?: string;
  metricValue?: string;
  thresholdNote?: string;
}

export interface DecisionGateItem {
  label: string;
  sublabel: string;
  status: 'pending' | 'pass' | 'fail';
}

export interface DecisionGateState {
  inputLabel: string;
  gates: DecisionGateItem[];
  outputLabel: string;
  outputTone: 'neutral' | 'emerald' | 'rose' | 'amber';
}

export interface TimelineNode {
  label: string;
  sublabel: string;
  status: 'done' | 'active' | 'pending' | 'blocked';
}

export interface StatutoryTimelineState {
  title: string;
  nodes: TimelineNode[];
  highlightBadge?: string;
}

export interface StoryStep {
  stepNumber: 1 | 2 | 3 | 4;
  phaseLabel: 'Facts & Setup' | 'Trigger / Action' | 'Predict Verdict' | 'Verdict & What-If';
  headline: string;
  narration: string;
  ingredients?: { label: string; met: boolean | 'pending' }[];
  spatial?: SpatialSceneState;
  escalation?: EscalationMeterState;
  decision?: DecisionGateState;
  timeline?: StatutoryTimelineState;
}

export interface PredictQuestion {
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface WhatIfMutation {
  toggleLabel: string;
  mutatedHeadline: string;
  mutatedNarration: string;
  mutatedVerdict: string;
  mutatedSection: string;
  mutatedTone: 'emerald' | 'rose' | 'amber';
  spatial?: SpatialSceneState;
  escalation?: EscalationMeterState;
  decision?: DecisionGateState;
  timeline?: StatutoryTimelineState;
}

export interface LegalStoryAnimation {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  subtitle: string;
  archetype: StoryArchetype;
  currentSection: string;
  oldSection: string;
  verdictLabel: string;
  verdictTone: 'emerald' | 'rose' | 'amber';
  examTrap: string;
  landmarkCase: string;
  steps: [StoryStep, StoryStep, StoryStep, StoryStep];
  predict: PredictQuestion;
  whatIf: WhatIfMutation;
}

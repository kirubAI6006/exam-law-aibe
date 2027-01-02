import { describe, it, expect } from 'vitest';
import {
  ALL_STORY_ANIMATIONS,
  BNS_STORY_ANIMATIONS,
  CPC_STORY_ANIMATIONS,
  CONSTITUTION_STORY_ANIMATIONS,
  EVIDENCE_STORY_ANIMATIONS,
  BNSS_STORY_ANIMATIONS,
  getStoriesForSubject,
} from '../src/data/story-animations';

describe('Legal Story-Illustration Animations (Wave 1 BNS + Wave 2 Core Subjects)', () => {
  it('registers all 34 stories across 5 core subjects (BNS, CPC, Constitution, Evidence/BSA, BNSS)', () => {
    expect(getStoriesForSubject('ipc-bns')).toEqual(BNS_STORY_ANIMATIONS);
    expect(getStoriesForSubject('cpc')).toEqual(CPC_STORY_ANIMATIONS);
    expect(getStoriesForSubject('constitution')).toEqual(CONSTITUTION_STORY_ANIMATIONS);
    expect(getStoriesForSubject('evidence-bsa')).toEqual(EVIDENCE_STORY_ANIMATIONS);
    expect(getStoriesForSubject('crpc-bnss')).toEqual(BNSS_STORY_ANIMATIONS);

    expect(BNS_STORY_ANIMATIONS.length).toBe(10);
    expect(CPC_STORY_ANIMATIONS.length).toBe(6);
    expect(CONSTITUTION_STORY_ANIMATIONS.length).toBe(6);
    expect(EVIDENCE_STORY_ANIMATIONS.length).toBe(6);
    expect(BNSS_STORY_ANIMATIONS.length).toBe(6);
    expect(ALL_STORY_ANIMATIONS.length).toBe(34);
  });

  it('every story has unique ID, 4 steps, valid Predict-Before-Reveal gate, and live What-If visual mutation', () => {
    const ids = new Set<string>();
    for (const story of ALL_STORY_ANIMATIONS) {
      expect(ids.has(story.id)).toBe(false);
      ids.add(story.id);
      expect(story.steps.length).toBe(4);
      expect(story.currentSection.trim().length).toBeGreaterThan(2);
      expect(story.examTrap.trim().length).toBeGreaterThan(20);
      expect(story.landmarkCase.trim().length).toBeGreaterThan(10);

      // Predict gate must have >= 2 options and exactly 1 correct answer
      expect(story.predict.options.length).toBeGreaterThanOrEqual(2);
      const correctCount = story.predict.options.filter(o => o.isCorrect).length;
      expect(correctCount).toBe(1);

      // What-If mutation must mutate the verdict and supply visual state
      expect(story.whatIf.toggleLabel.trim().length).toBeGreaterThan(10);
      expect(story.whatIf.mutatedVerdict.trim().length).toBeGreaterThan(5);
      const hasMutatedVisual = Boolean(
        story.whatIf.spatial ||
          story.whatIf.escalation ||
          story.whatIf.decision ||
          story.whatIf.timeline
      );
      expect(hasMutatedVisual).toBe(true);
    }
  });
});

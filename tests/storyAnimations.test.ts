import { describe, it, expect } from 'vitest';
import {
  BNS_STORY_ANIMATIONS,
  getStoriesForSubject,
} from '../src/data/story-animations';

describe('BNS 2023 Story-Illustration Animations Pilot', () => {
  it('registers all 10 BNS statutory illustration stories under ipc-bns', () => {
    const bns = getStoriesForSubject('ipc-bns');
    expect(bns.length).toBe(10);
    expect(bns).toEqual(BNS_STORY_ANIMATIONS);
  });

  it('every story has 4 steps, a valid Predict-Before-Reveal gate, and a live What-If mutation', () => {
    const ids = new Set<string>();
    for (const story of BNS_STORY_ANIMATIONS) {
      expect(ids.has(story.id)).toBe(false);
      ids.add(story.id);
      expect(story.steps.length).toBe(4);
      expect(story.currentSection).toContain('BNS');
      expect(story.oldSection).toContain('IPC');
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

import { describe, it, expect } from 'vitest';
import {
  ALL_STORY_ANIMATIONS,
  STORY_ANIMATIONS_BY_SUBJECT,
  BNS_STORY_ANIMATIONS,
  CPC_STORY_ANIMATIONS,
  CONSTITUTION_STORY_ANIMATIONS,
  EVIDENCE_STORY_ANIMATIONS,
  BNSS_STORY_ANIMATIONS,
  CONTRACT_STORY_ANIMATIONS,
  TPA_STORY_ANIMATIONS,
  SRA_STORY_ANIMATIONS,
  LIMITATION_STORY_ANIMATIONS,
  NI_ACT_STORY_ANIMATIONS,
  CMA_STORY_ANIMATIONS,
  TN_TENANCY_STORY_ANIMATIONS,
  FAMILY_LAW_STORY_ANIMATIONS,
  GK_STORY_ANIMATIONS,
  REASONING_STORY_ANIMATIONS,
  getStoriesForSubject,
} from '../src/data/story-animations';

describe('Legal Story-Illustration Animations (All 15/15 Subjects — 86 Stories)', () => {
  it('registers all 86 stories across all 15 Civil Judge / AIBE subjects', () => {
    expect(Object.keys(STORY_ANIMATIONS_BY_SUBJECT).length).toBe(15);

    expect(getStoriesForSubject('ipc-bns')).toEqual(BNS_STORY_ANIMATIONS);
    expect(getStoriesForSubject('cpc')).toEqual(CPC_STORY_ANIMATIONS);
    expect(getStoriesForSubject('constitution')).toEqual(CONSTITUTION_STORY_ANIMATIONS);
    expect(getStoriesForSubject('evidence-bsa')).toEqual(EVIDENCE_STORY_ANIMATIONS);
    expect(getStoriesForSubject('crpc-bnss')).toEqual(BNSS_STORY_ANIMATIONS);
    expect(getStoriesForSubject('contract')).toEqual(CONTRACT_STORY_ANIMATIONS);
    expect(getStoriesForSubject('tpa')).toEqual(TPA_STORY_ANIMATIONS);
    expect(getStoriesForSubject('sra')).toEqual(SRA_STORY_ANIMATIONS);
    expect(getStoriesForSubject('limitation')).toEqual(LIMITATION_STORY_ANIMATIONS);
    expect(getStoriesForSubject('ni-act')).toEqual(NI_ACT_STORY_ANIMATIONS);
    expect(getStoriesForSubject('criminal-minor')).toEqual(CMA_STORY_ANIMATIONS);
    expect(getStoriesForSubject('tn-tenancy')).toEqual(TN_TENANCY_STORY_ANIMATIONS);
    expect(getStoriesForSubject('family-law')).toEqual(FAMILY_LAW_STORY_ANIMATIONS);
    expect(getStoriesForSubject('gk')).toEqual(GK_STORY_ANIMATIONS);
    expect(getStoriesForSubject('reasoning')).toEqual(REASONING_STORY_ANIMATIONS);

    expect(ALL_STORY_ANIMATIONS.length).toBe(86);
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

      expect(story.predict.options.length).toBeGreaterThanOrEqual(2);
      const correctCount = story.predict.options.filter(o => o.isCorrect).length;
      expect(correctCount).toBe(1);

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

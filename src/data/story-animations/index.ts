import { BNS_STORY_ANIMATIONS } from './bnsStories';
import type { LegalStoryAnimation } from './types';

export * from './types';
export { BNS_STORY_ANIMATIONS };

export const STORY_ANIMATIONS_BY_SUBJECT: Record<string, LegalStoryAnimation[]> = {
  'ipc-bns': BNS_STORY_ANIMATIONS,
};

export function getStoriesForSubject(subjectId: string): LegalStoryAnimation[] {
  return STORY_ANIMATIONS_BY_SUBJECT[subjectId] || [];
}

export const ALL_STORY_ANIMATIONS: LegalStoryAnimation[] = Object.values(
  STORY_ANIMATIONS_BY_SUBJECT
).flat();

import { BNS_STORY_ANIMATIONS } from './bnsStories';
import { CPC_STORY_ANIMATIONS } from './cpcStories';
import { CONSTITUTION_STORY_ANIMATIONS } from './constitutionStories';
import { EVIDENCE_STORY_ANIMATIONS } from './evidenceStories';
import { BNSS_STORY_ANIMATIONS } from './bnssStories';
import type { LegalStoryAnimation } from './types';

export * from './types';
export {
  BNS_STORY_ANIMATIONS,
  CPC_STORY_ANIMATIONS,
  CONSTITUTION_STORY_ANIMATIONS,
  EVIDENCE_STORY_ANIMATIONS,
  BNSS_STORY_ANIMATIONS,
};

export const STORY_ANIMATIONS_BY_SUBJECT: Record<string, LegalStoryAnimation[]> = {
  'ipc-bns': BNS_STORY_ANIMATIONS,
  cpc: CPC_STORY_ANIMATIONS,
  constitution: CONSTITUTION_STORY_ANIMATIONS,
  'evidence-bsa': EVIDENCE_STORY_ANIMATIONS,
  'crpc-bnss': BNSS_STORY_ANIMATIONS,
};

export function getStoriesForSubject(subjectId: string): LegalStoryAnimation[] {
  return STORY_ANIMATIONS_BY_SUBJECT[subjectId] || [];
}

export const ALL_STORY_ANIMATIONS: LegalStoryAnimation[] = Object.values(
  STORY_ANIMATIONS_BY_SUBJECT
).flat();

import { BNS_STORY_ANIMATIONS } from './bnsStories';
import { CPC_STORY_ANIMATIONS } from './cpcStories';
import { CONSTITUTION_STORY_ANIMATIONS } from './constitutionStories';
import { EVIDENCE_STORY_ANIMATIONS } from './evidenceStories';
import { BNSS_STORY_ANIMATIONS } from './bnssStories';
import { CONTRACT_STORY_ANIMATIONS } from './contractStories';
import { TPA_STORY_ANIMATIONS } from './tpaStories';
import { SRA_STORY_ANIMATIONS } from './sraStories';
import { LIMITATION_STORY_ANIMATIONS } from './limitationStories';
import { NI_ACT_STORY_ANIMATIONS } from './niActStories';
import { CMA_STORY_ANIMATIONS } from './cmaStories';
import { TN_TENANCY_STORY_ANIMATIONS } from './tnTenancyStories';
import { FAMILY_LAW_STORY_ANIMATIONS } from './familyLawStories';
import { GK_STORY_ANIMATIONS } from './gkStories';
import { REASONING_STORY_ANIMATIONS } from './reasoningStories';
import type { LegalStoryAnimation } from './types';

export * from './types';
export {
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
};

export const STORY_ANIMATIONS_BY_SUBJECT: Record<string, LegalStoryAnimation[]> = {
  'ipc-bns': BNS_STORY_ANIMATIONS,
  cpc: CPC_STORY_ANIMATIONS,
  constitution: CONSTITUTION_STORY_ANIMATIONS,
  'evidence-bsa': EVIDENCE_STORY_ANIMATIONS,
  'crpc-bnss': BNSS_STORY_ANIMATIONS,
  contract: CONTRACT_STORY_ANIMATIONS,
  tpa: TPA_STORY_ANIMATIONS,
  sra: SRA_STORY_ANIMATIONS,
  limitation: LIMITATION_STORY_ANIMATIONS,
  'ni-act': NI_ACT_STORY_ANIMATIONS,
  'criminal-minor': CMA_STORY_ANIMATIONS,
  'tn-tenancy': TN_TENANCY_STORY_ANIMATIONS,
  'family-law': FAMILY_LAW_STORY_ANIMATIONS,
  gk: GK_STORY_ANIMATIONS,
  reasoning: REASONING_STORY_ANIMATIONS,
};

export function getStoriesForSubject(subjectId: string): LegalStoryAnimation[] {
  return STORY_ANIMATIONS_BY_SUBJECT[subjectId] || [];
}

export const ALL_STORY_ANIMATIONS: LegalStoryAnimation[] = Object.values(
  STORY_ANIMATIONS_BY_SUBJECT
).flat();

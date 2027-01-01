import { CONSTITUTION_EXPLAINERS as BASE_EXPLAINERS } from './constitutionExplainers';
import { CONSTITUTION_EXTRA_DOCTRINES, CONSTITUTION_PARTS, type ConstitutionPartEntry } from './constitutionDoctrinesExtra';

export const CONSTITUTION_EXPLAINERS = [...BASE_EXPLAINERS, ...CONSTITUTION_EXTRA_DOCTRINES];
export { CONSTITUTION_PARTS, type ConstitutionPartEntry };
export {
  CONSTITUTION_BARE_ACT_PROVISIONS,
  CONSTITUTION_CASE_LAWS,
  CONSTITUTION_MAINS_QUESTIONS,
  CONSTITUTION_REVISION_CHEATSHEET
} from './constitutionBareActAndCases';
export { CONSTITUTION_MIND_MAPS } from './constitutionMindMaps';
export {
  CONSTITUTION_PRACTICE_MODULES,
  CONSTITUTION_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForConstitutionModule
} from './constitutionPracticeBank';

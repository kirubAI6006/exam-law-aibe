import essaysData from './writing-legal-essays.json';
import judgmentsData from './writing-judgment-models.json';
import englishData from './writing-english-grammar.json';

export type WritingCategoryType = 'judgment-writing' | 'english-writing' | 'essay';

export interface WritingModule {
  id: string;
  title: string;
  category: string;
  type: WritingCategoryType;
  pageRange: string;
  wordCount: number;
  summary: string;
  content: string;
  sourceFile: string;
}

export const JUDGMENT_WRITING_MODULES: WritingModule[] = judgmentsData as WritingModule[];
export const ENGLISH_WRITING_MODULES: WritingModule[] = englishData as WritingModule[];
export const ESSAY_MODULES: WritingModule[] = essaysData as WritingModule[];

export const ALL_WRITING_MODULES: WritingModule[] = [
  ...JUDGMENT_WRITING_MODULES,
  ...ENGLISH_WRITING_MODULES,
  ...ESSAY_MODULES,
];

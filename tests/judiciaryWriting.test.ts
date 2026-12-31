import { describe, it, expect } from 'vitest';
import {
  JUDGMENT_WRITING_MODULES,
  ENGLISH_WRITING_MODULES,
  ESSAY_MODULES,
  ALL_WRITING_MODULES
} from '../src/data/judiciary-writing';
import { formatWritingModule } from '../src/utils/writingFormatter';

describe('Judiciary Mains & Writing Modules (Judgment, English, Essay)', () => {
  it('loads all 10 Judgment Writing, 11 English Writing, and 10 Essay modules', () => {
    expect(JUDGMENT_WRITING_MODULES.length).toBe(10);
    expect(ENGLISH_WRITING_MODULES.length).toBe(11);
    expect(ESSAY_MODULES.length).toBe(10);
    expect(ALL_WRITING_MODULES.length).toBe(31);
  });

  it('has unique IDs and non-empty content/word counts', () => {
    const ids = new Set<string>();
    for (const m of ALL_WRITING_MODULES) {
      expect(ids.has(m.id)).toBe(false);
      ids.add(m.id);
      expect(m.title.trim().length).toBeGreaterThan(3);
      expect(m.content.trim().length).toBeGreaterThan(100);
      expect(m.wordCount).toBeGreaterThan(20);
      expect(m.sourceFile).toBeTruthy();
    }
  });

  it('formats Judgment, Essay, and English modules into clean structured steps', () => {
    const jwSteps = formatWritingModule(JUDGMENT_WRITING_MODULES[0]);
    expect(jwSteps.length).toBeGreaterThanOrEqual(3);
    expect(jwSteps.some(s => s.kind === 'court-header')).toBe(true);

    const essaySteps = formatWritingModule(ESSAY_MODULES[0]);
    expect(essaySteps.length).toBeGreaterThanOrEqual(2);

    const engSteps = formatWritingModule(ENGLISH_WRITING_MODULES[0]);
    expect(engSteps.length).toBeGreaterThanOrEqual(1);
  });
});

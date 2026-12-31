import { describe, it, expect } from 'vitest';
import { LANDMARK_JUDGEMENTS, LANDMARK_SUBJECTS } from '../src/data/landmark-judgements';

describe('Landmark Judgements Dataset', () => {
  it('loads all 17 law subjects with cases', () => {
    expect(LANDMARK_SUBJECTS.length).toBe(17);
    expect(LANDMARK_JUDGEMENTS.length).toBeGreaterThanOrEqual(900);
    for (const sub of LANDMARK_SUBJECTS) {
      expect(sub.count).toBeGreaterThan(0);
    }
  });

  it('has unique IDs, non-empty caseName, holding, and sourceFile', () => {
    const ids = new Set<string>();
    for (const item of LANDMARK_JUDGEMENTS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.caseName.trim().length).toBeGreaterThan(3);
      expect(item.holding.trim().length).toBeGreaterThanOrEqual(20);
      expect(item.sourceFile).toBeTruthy();
    }
  });
});

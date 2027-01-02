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

  it('enriches all 933 judgements with verified citation, court, and 3 valid HTTPS source chips', () => {
    expect(LANDMARK_JUDGEMENTS.length).toBe(933);
    for (const item of LANDMARK_JUDGEMENTS) {
      expect(item.verified).toBe(true);
      expect(item.cleanCaseName.trim().length).toBeGreaterThan(3);
      expect(item.citation.trim().length).toBeGreaterThan(3);
      expect(item.court.trim().length).toBeGreaterThan(3);
      expect(item.sources.length).toBe(3);

      const labels = new Set<string>();
      for (const src of item.sources) {
        expect(src.verified).toBe(true);
        expect(src.url.startsWith('https://')).toBe(true);
        expect(() => new URL(src.url)).not.toThrow();
        expect(labels.has(src.label)).toBe(false);
        labels.add(src.label);
      }
      expect(labels.has('IndianKanoon')).toBe(true);
    }
  });

  it('applies verified INSC/SCC/reporter citations across all 5 categories', () => {
    const byId = new Map(LANDMARK_JUDGEMENTS.map(j => [j.id, j]));
    expect(byId.get('lj-constitution-182')?.citation).toContain('2023 INSC 1058');
    expect(byId.get('lj-constitution-037')?.citation).toContain('(2023) 4 SCC 1');
    expect(byId.get('lj-cpc-001')?.citation).toContain('2023 INSC 948');
    expect(byId.get('lj-ni-act-016')?.citation).toContain('2023 INSC 888');
    expect(byId.get('lj-ipc-001')?.citation).toBe('(1889) 23 QBD 168');
    expect(byId.get('lj-contract-026')?.citation).toContain('ILR 30 Cal 539');
  });

  it('provides structured 5-section bullet briefs (Facts, Issues, Legal Provisions, Application, Summary) for all 933 judgements', () => {
    for (const item of LANDMARK_JUDGEMENTS) {
      expect(item.brief.facts.length).toBeGreaterThanOrEqual(1);
      expect(item.brief.issues.length).toBeGreaterThanOrEqual(1);
      expect(item.brief.legalProvisions.length).toBeGreaterThanOrEqual(1);
      expect(item.brief.application.length).toBeGreaterThanOrEqual(1);
      expect(item.brief.summary.length).toBeGreaterThanOrEqual(1);
      expect(item.brief.authenticSourceNote.trim().length).toBeGreaterThan(10);
    }
  });
});

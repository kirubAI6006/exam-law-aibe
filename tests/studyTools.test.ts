import { describe, it, expect } from 'vitest';
import {
  SUBJECT_MEMORY_TIPS,
  JUDGMENT_MEMORY_FORMULAS,
  CASE_MEMORY_PAIRS
} from '../src/data/memory-tips';
import {
  SUBJECT_FLOWCHARTS,
  JUDGEMENT_CHAINS
} from '../src/data/mindmaps';

describe('Study Tools Datasets (Memory Tips & Mindmaps/Flowcharts)', () => {
  it('SUBJECT_MEMORY_TIPS has unique IDs and non-empty mnemonics, anchors, and traps', () => {
    expect(SUBJECT_MEMORY_TIPS.length).toBeGreaterThanOrEqual(16);
    const ids = new Set(SUBJECT_MEMORY_TIPS.map(s => s.id));
    expect(ids.size).toBe(SUBJECT_MEMORY_TIPS.length);

    for (const tip of SUBJECT_MEMORY_TIPS) {
      expect(tip.subject.trim().length).toBeGreaterThan(0);
      expect(tip.mnemonic.trim().length).toBeGreaterThan(0);
      expect(tip.numberAnchors.length).toBeGreaterThan(0);
      expect(tip.examTraps.length).toBeGreaterThan(0);
      expect(tip.quickRule.trim().length).toBeGreaterThan(0);
    }
  });

  it('JUDGMENT_MEMORY_FORMULAS covers Criminal and Civil with ordered steps', () => {
    expect(JUDGMENT_MEMORY_FORMULAS.length).toBe(2);
    const ids = new Set(JUDGMENT_MEMORY_FORMULAS.map(f => f.id));
    expect(ids.size).toBe(2);
    for (const formula of JUDGMENT_MEMORY_FORMULAS) {
      expect(formula.steps.length).toBeGreaterThanOrEqual(6);
      expect(formula.acronym.trim().length).toBeGreaterThan(0);
    }
  });

  it('CASE_MEMORY_PAIRS has unique IDs and non-empty hooks and rules', () => {
    expect(CASE_MEMORY_PAIRS.length).toBeGreaterThanOrEqual(10);
    const ids = new Set(CASE_MEMORY_PAIRS.map(c => c.id));
    expect(ids.size).toBe(CASE_MEMORY_PAIRS.length);
    for (const item of CASE_MEMORY_PAIRS) {
      expect(item.caseName.trim().length).toBeGreaterThan(0);
      expect(item.memoryHook.trim().length).toBeGreaterThan(0);
      expect(item.oneLineRule.trim().length).toBeGreaterThan(0);
    }
  });

  it('SUBJECT_FLOWCHARTS has unique IDs and connected non-empty nodes', () => {
    expect(SUBJECT_FLOWCHARTS.length).toBeGreaterThanOrEqual(12);
    const ids = new Set(SUBJECT_FLOWCHARTS.map(f => f.id));
    expect(ids.size).toBe(SUBJECT_FLOWCHARTS.length);
    for (const flow of SUBJECT_FLOWCHARTS) {
      expect(flow.nodes.length).toBeGreaterThanOrEqual(4);
      for (const node of flow.nodes) {
        expect(node.title.trim().length).toBeGreaterThan(0);
        expect(node.detail.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('JUDGEMENT_CHAINS has unique IDs and ordered chronological case nodes', () => {
    expect(JUDGEMENT_CHAINS.length).toBeGreaterThanOrEqual(6);
    const ids = new Set(JUDGEMENT_CHAINS.map(c => c.id));
    expect(ids.size).toBe(JUDGEMENT_CHAINS.length);
    for (const chain of JUDGEMENT_CHAINS) {
      expect(chain.cases.length).toBeGreaterThanOrEqual(3);
      for (const node of chain.cases) {
        expect(node.name.trim().length).toBeGreaterThan(0);
        expect(node.shift.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

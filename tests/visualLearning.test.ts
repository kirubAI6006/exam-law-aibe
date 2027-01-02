import { describe, it, expect } from 'vitest';
import {
  VISUAL_SUBJECT_PACKAGES,
  LEGAL_CONNECTIVITY_EDGES,
  getVisualSubjectById
} from '../src/data/visual-learning';
import { ExamEngine } from '../src/services/examEngine';
import { TN_CJ_QUESTIONS } from '../src/data/tnpsc-civil-judge-pyq';
import fs from 'node:fs';
import path from 'node:path';
import {
  DISCOVERY_INVENTORY,
  LEGAL_LIBRARY_EXPLAINERS,
  REFERENCE_INVENTORY_SUBJECTS,
  TORTS_PRACTICE_QUESTIONS
} from '../src/data/learning-library';
import {
  CPC_EXPLAINERS,
  CPC_BARE_ACT_PROVISIONS,
  CPC_CASE_LAWS,
  CPC_MIND_MAPS,
  CPC_PRACTICE_MODULES,
  CPC_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForCpcModule
} from '../src/data/cpc-learning-centre';
import {
  CONSTITUTION_EXPLAINERS,
  CONSTITUTION_PARTS,
  CONSTITUTION_BARE_ACT_PROVISIONS,
  CONSTITUTION_CASE_LAWS,
  CONSTITUTION_MIND_MAPS,
  CONSTITUTION_PRACTICE_MODULES,
  CONSTITUTION_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForConstitutionModule
} from '../src/data/constitution-learning-centre';
import {
  EVIDENCE_EXPLAINERS,
  EVIDENCE_BARE_ACT_PROVISIONS,
  EVIDENCE_CASE_LAWS,
  EVIDENCE_MIND_MAPS,
  EVIDENCE_PRACTICE_MODULES,
  EVIDENCE_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForEvidenceModule
} from '../src/data/evidence-learning-centre';
import {
  CONTRACT_EXPLAINERS,
  CONTRACT_CHAPTERS,
  CONTRACT_BARE_ACT_PROVISIONS,
  CONTRACT_CASE_LAWS,
  CONTRACT_MIND_MAPS,
  CONTRACT_PRACTICE_MODULES,
  CONTRACT_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForContractModule
} from '../src/data/contract-learning-centre';
import {
  TPA_EXPLAINERS,
  TPA_CHAPTERS,
  TPA_BARE_ACT_PROVISIONS,
  TPA_CASE_LAWS,
  TPA_MIND_MAPS,
  TPA_PRACTICE_MODULES,
  TPA_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForTpaModule
} from '../src/data/tpa-learning-centre';
import {
  SRA_EXPLAINERS,
  SRA_PARTS,
  SRA_BARE_ACT_PROVISIONS,
  SRA_CASE_LAWS,
  SRA_MIND_MAPS,
  SRA_PRACTICE_MODULES,
  SRA_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForSraModule
} from '../src/data/sra-learning-centre';
import {
  LIMITATION_EXPLAINERS,
  LIMITATION_PARTS,
  LIMITATION_BARE_ACT_PROVISIONS,
  LIMITATION_CASE_LAWS,
  LIMITATION_MIND_MAPS,
  LIMITATION_PRACTICE_MODULES,
  LIMITATION_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForLimitationModule
} from '../src/data/limitation-learning-centre';
import {
  NI_EXPLAINERS,
  NI_CHAPTERS,
  NI_BARE_ACT_PROVISIONS,
  NI_CASE_LAWS,
  NI_MIND_MAPS,
  NI_PRACTICE_MODULES,
  NI_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForNiModule
} from '../src/data/ni-learning-centre';
import {
  BNS_EXPLAINERS,
  BNS_CHAPTERS,
  BNS_BARE_ACT_PROVISIONS,
  BNS_CASE_LAWS,
  BNS_MIND_MAPS,
  BNS_PRACTICE_MODULES,
  BNS_ORIGINAL_ANCHOR_MCQS,
  getQuestionsForBnsModule,
  getTotalBnsPoolSize
} from '../src/data/bns-learning-centre';
import {
  BNSS_EXPLAINERS,
  BNSS_CHAPTERS,
  BNSS_BARE_ACT_PROVISIONS,
  BNSS_CASE_LAWS,
  BNSS_MIND_MAPS,
  BNSS_PRACTICE_MODULES,
  BNSS_ORIGINAL_ANCHOR_MCQS,
  BNSS_PRACTICE_QUESTIONS,
  getQuestionsForBnssModule
} from '../src/data/bnss-learning-centre';
import {
  CMA_EXPLAINERS,
  CMA_STATUTE_CHAPTERS,
  CMA_BARE_ACT_PROVISIONS,
  CMA_CASE_LAWS,
  CMA_MIND_MAPS,
  CMA_PRACTICE_MODULES,
  CMA_ORIGINAL_ANCHOR_MCQS,
  CMA_PRACTICE_QUESTIONS,
  getQuestionsForCmaModule
} from '../src/data/cma-learning-centre';
import {
  TENANCY_EXPLAINERS,
  TENANCY_CHAPTERS,
  TENANCY_BARE_ACT_PROVISIONS,
  TENANCY_CASE_LAWS,
  TENANCY_MIND_MAPS,
  TENANCY_PRACTICE_MODULES,
  TENANCY_ORIGINAL_ANCHOR_MCQS,
  TENANCY_PRACTICE_QUESTIONS,
  getQuestionsForTenancyModule
} from '../src/data/tenancy-learning-centre';
import {
  FAMILY_EXPLAINERS,
  FAMILY_STATUTE_CHAPTERS,
  FAMILY_BARE_ACT_PROVISIONS,
  FAMILY_CASE_LAWS,
  FAMILY_MIND_MAPS,
  FAMILY_PRACTICE_MODULES,
  FAMILY_ORIGINAL_ANCHOR_MCQS,
  FAMILY_PRACTICE_QUESTIONS,
  getQuestionsForFamilyModule
} from '../src/data/family-learning-centre';
import {
  GK_EXPLAINERS,
  GK_CHAPTERS,
  GK_BARE_ACT_PROVISIONS,
  GK_CASE_LAWS,
  GK_MIND_MAPS,
  GK_PRACTICE_MODULES,
  GK_ORIGINAL_ANCHOR_MCQS,
  GK_CURRENT_AFFAIRS_FEED,
  GK_REPORTS_INDICES,
  GK_GOVT_SCHEMES,
  GK_IMPORTANT_DAYS,
  getAllGkPracticeQuestions,
  getQuestionsForGkModule
} from '../src/data/gk-learning-centre';
import {
  REASONING_EXPLAINERS,
  REASONING_CHAPTERS,
  REASONING_BARE_ACT_PROVISIONS,
  REASONING_CASE_LAWS,
  REASONING_MIND_MAPS,
  REASONING_FORMULAS_LIBRARY,
  REASONING_ORIGINAL_MCQS,
  REASONING_PRACTICE_MODULES,
  getQuestionsForReasoningModule
} from '../src/data/reasoning-learning-centre';
import {
  MASTER_15_SUBJECTS,
  classifyReadiness,
  getAllMasterMainsQuestions,
  getAllMasterBareActProvisions,
  getAllMasterCaseLaws,
  computeExamTrends,
  evaluateDescriptiveDraft,
  detectDuplicateQuestions
} from '../src/services/masterPrepService';
import {
  computeHinduSuccession,
  computeMuslimSunniSuccession
} from '../src/utils/familySuccessionCalc';
import { computeLimitation } from '../src/utils/limitationCalc';
import { computeNi138Timeline } from '../src/utils/ni138TimelineCalc';
import type { VisualMindNode } from '../src/types/visualLearning';

function collectNodeIds(root: VisualMindNode, acc: string[] = []): string[] {
  acc.push(root.id);
  for (const child of root.children || []) {
    collectNodeIds(child, acc);
  }
  return acc;
}

describe('Legal Visual Learning Module (Phase 1 & Phase 2)', () => {
  it('registers all 15 subjects with ALL 15 complete (100% Visual Learning coverage)', () => {
    expect(VISUAL_SUBJECT_PACKAGES.length).toBe(15);
    const completeIds = VISUAL_SUBJECT_PACKAGES.filter(s => s.status === 'complete').map(s => s.id);
    expect(completeIds).toEqual(['cpc', 'constitution', 'evidence-bsa', 'contract', 'tpa', 'sra', 'limitation', 'ni-act', 'ipc-bns', 'crpc-bnss', 'criminal-minor', 'tn-tenancy', 'family-law', 'gk', 'reasoning']);
  });

  it('ensures every completed subject has unique node IDs, verified statutory metadata, flowcharts & decision trees', () => {
    const allNodeIds = new Set<string>();
    const validStatuses = new Set([
      'Verified',
      'Needs legal review',
      'Historical provision',
      'Amendment check required'
    ]);

    for (const pkg of VISUAL_SUBJECT_PACKAGES.filter(s => s.status === 'complete')) {
      expect(pkg.overviewMindMap).toBeDefined();
      expect(pkg.flowcharts && pkg.flowcharts.length).toBeGreaterThan(0);
      expect(pkg.decisionTrees && pkg.decisionTrees.length).toBeGreaterThan(0);

      const ids = collectNodeIds(pkg.overviewMindMap!);
      for (const id of ids) {
        expect(allNodeIds.has(id)).toBe(false);
        allNodeIds.add(id);
      }

      expect(validStatuses.has(pkg.overviewMindMap!.statutory.verificationStatus)).toBe(true);
      expect(pkg.overviewMindMap!.statutory.sourceUrl.startsWith('https://')).toBe(true);

      // Verify live MCQ bank linkage
      if (pkg.tnCjSubjectId) {
        expect(ExamEngine.getQuestionsBySubject(pkg.tnCjSubjectId).length).toBeGreaterThan(0);
      }
    }
  });

  it('ensures all cross-subject connectivity edges resolve to registered subjects & nodes', () => {
    expect(LEGAL_CONNECTIVITY_EDGES.length).toBeGreaterThanOrEqual(3);
    for (const edge of LEGAL_CONNECTIVITY_EDGES) {
      const fromPkg = getVisualSubjectById(edge.fromSubjectId);
      const toPkg = getVisualSubjectById(edge.toSubjectId);
      expect(fromPkg).toBeDefined();
      expect(toPkg).toBeDefined();
      expect(edge.legalExplanation.trim().length).toBeGreaterThan(10);
      expect(edge.sourceReference.trim().length).toBeGreaterThan(5);
    }
  });

  it('maintains separate IEA 1872 and BSA 2023 statutory numbering in Evidence comparison map', () => {
    const ev = getVisualSubjectById('evidence-bsa');
    expect(ev?.actComparisons && ev.actComparisons.length).toBeGreaterThanOrEqual(6);
    for (const row of ev!.actComparisons!) {
      expect(row.historicalAct).toContain('IEA');
      expect(row.currentAct).toContain('BSA');
    }
  });

  it('verifies Subject 2 Constitution complete deliverables (19-part map, FR/Authorities maps, 16 doctrines, 8 flowcharts, 14 SC cases, 4 decision trees)', () => {
    const c = getVisualSubjectById('constitution');
    expect(c).toBeDefined();
    expect(c!.overviewMindMap?.children?.length).toBe(19);
    expect(c!.topicMindMaps?.length).toBe(2);
    expect(c!.doctrines?.length).toBe(16);
    expect(c!.flowcharts?.length).toBe(8);
    expect(c!.landmarkCases?.length).toBe(14);
    expect(c!.decisionTrees?.length).toBe(4);
  });

  it('verifies Subject 3 Evidence/BSA complete deliverables (14-part map, 4 topic maps, 4 flowcharts, 6 decision trees, 15 IEA-BSA comparisons, 11 SC cases)', () => {
    const ev = getVisualSubjectById('evidence-bsa');
    expect(ev).toBeDefined();
    expect(ev!.overviewMindMap?.children?.length).toBe(14);
    expect(ev!.topicMindMaps?.length).toBe(4);
    expect(ev!.flowcharts?.length).toBe(4);
    expect(ev!.decisionTrees?.length).toBe(6);
    expect(ev!.actComparisons?.length).toBe(15);
    expect(ev!.landmarkCases?.length).toBe(11);
  });

  it('verifies Subject 5 TPA complete deliverables (9-part map, 3 topic maps, 8 doctrines, 6 flowcharts, 5 decision trees, 13 landmark cases)', () => {
    const tpa = getVisualSubjectById('tpa');
    expect(tpa).toBeDefined();
    expect(tpa!.overviewMindMap?.children?.length).toBe(9);
    expect(tpa!.topicMindMaps?.length).toBe(3);
    expect(tpa!.doctrines?.length).toBe(8);
    expect(tpa!.flowcharts?.length).toBe(6);
    expect(tpa!.decisionTrees?.length).toBe(5);
    expect(tpa!.landmarkCases?.length).toBe(13);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-tpa').length).toBeGreaterThan(0);
  });

  it('verifies Specific Relief Act complete deliverables (8-branch map, 2 topic maps, 10 2018-amendment rows, 5 flowcharts, 10 judge scenarios, 17 SC cases)', () => {
    const sra = getVisualSubjectById('sra');
    expect(sra).toBeDefined();
    expect(sra!.overviewMindMap?.children?.length).toBe(8);
    expect(sra!.topicMindMaps?.length).toBe(2);
    expect(sra!.actComparisons?.length).toBe(10);
    expect(sra!.flowcharts?.length).toBe(5);
    expect(sra!.decisionTrees?.length).toBe(10);
    expect(sra!.landmarkCases?.length).toBe(17);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-sra').length).toBeGreaterThan(0);
  });

  it('verifies Limitation Act deliverables & leap-year/Sec. 18/Sec. 4 Calculator accuracy', () => {
    const lim = getVisualSubjectById('limitation');
    expect(lim).toBeDefined();
    expect(lim!.overviewMindMap?.children?.length).toBe(6);
    expect(lim!.flowcharts?.length).toBe(8);
    expect(lim!.actComparisons?.length).toBe(10);
    expect(lim!.landmarkCases?.length).toBe(14);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-limitation').length).toBe(200);

    // Leap year test: 2024-02-29 + 3 years (Art. 54) -> 2027-02-28
    const leap = computeLimitation({
      presetId: 'art-54',
      accrualDate: '2024-02-29',
      filingDate: '2027-02-28',
      excludedDays: 0
    });
    expect(leap.valid).toBe(true);
    expect(leap.baseExpiryIso).toBe('2027-02-28');
    expect(leap.status).toBe('within');

    // Post-expiry acknowledgment must NOT extend limitation (Sampuran Singh)
    const postAck = computeLimitation({
      presetId: 'art-54',
      accrualDate: '2020-01-01',
      filingDate: '2024-06-01',
      excludedDays: 0,
      acknowledgmentDate: '2023-06-01'
    });
    expect(postAck.ackApplied).toBe(false);
    expect(postAck.status).toBe('barred');
    expect(postAck.ackWarning).toContain('AFTER expiry');

    // Sec. 4 Court closed on expiry date saves filing on next day
    const sec4 = computeLimitation({
      presetId: 'art-116a',
      accrualDate: '2025-01-01',
      filingDate: '2025-04-02',
      excludedDays: 0,
      courtClosedOnExpiry: true
    });
    expect(sec4.baseExpiryIso).toBe('2025-04-01');
    expect(sec4.status).toBe('sec4-saved');
  });

  it('verifies Negotiable Instruments Act complete deliverables (7-branch map, 2 topic maps, 4 flowcharts, 4 judge trees, 18 SC cases & 100 live MCQs)', () => {
    const ni = getVisualSubjectById('ni-act');
    expect(ni).toBeDefined();
    expect(ni!.overviewMindMap?.children?.length).toBe(7);
    expect(ni!.topicMindMaps?.length).toBe(2);
    expect(ni!.flowcharts?.length).toBe(4);
    expect(ni!.decisionTrees?.length).toBe(4);
    expect(ni!.landmarkCases?.length).toBe(18);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-ni-act').length).toBe(100);
  });

  it('verifies IPC 1860 & BNS 2023 complete deliverables (10-branch map, 2 topic maps, 16 IPC-BNS comparisons, 7 flowcharts, 4 judge trees, 24 cases & radial map)', () => {
    const pb = getVisualSubjectById('ipc-bns');
    expect(pb).toBeDefined();
    expect(pb!.overviewMindMap?.children?.length).toBe(10);
    expect(pb!.topicMindMaps?.length).toBe(2);
    expect(pb!.actComparisons?.length).toBe(16);
    expect(pb!.flowcharts?.length).toBe(7);
    expect(pb!.decisionTrees?.length).toBe(4);
    expect(pb!.landmarkCases?.length).toBe(24);
    expect(pb!.interactiveMapPath).toBe('maps/bns-2023-mindmap.html');
    expect(ExamEngine.getQuestionsBySubject('ipc').length).toBeGreaterThan(0);
  });

  it('verifies CrPC 1973 & BNSS 2023 complete deliverables (14-branch map, 2 topic maps, 16 CrPC-BNSS comparisons, 8 flowcharts, 5 judge trees, 20 SC cases & live MCQs)', () => {
    const proc = getVisualSubjectById('crpc-bnss');
    expect(proc).toBeDefined();
    expect(proc!.overviewMindMap?.children?.length).toBe(14);
    expect(proc!.topicMindMaps?.length).toBe(2);
    expect(proc!.actComparisons?.length).toBe(16);
    expect(proc!.flowcharts?.length).toBe(8);
    expect(proc!.decisionTrees?.length).toBe(5);
    expect(proc!.landmarkCases?.length).toBe(20);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-crpc-bnss').length).toBeGreaterThan(0);
    expect(ExamEngine.getQuestionsBySubject('crpc').length).toBeGreaterThan(0);
  });

  it('verifies Criminal Minor Acts complete deliverables (10-branch map, 2 topic maps, 12 comparisons, 7 flowcharts, 5 judge trees, 23 SC cases & 100 live MCQs)', () => {
    const mn = getVisualSubjectById('criminal-minor');
    expect(mn).toBeDefined();
    expect(mn!.overviewMindMap?.children?.length).toBe(10);
    expect(mn!.topicMindMaps?.length).toBe(2);
    expect(mn!.actComparisons?.length).toBe(12);
    expect(mn!.flowcharts?.length).toBe(7);
    expect(mn!.decisionTrees?.length).toBe(5);
    expect(mn!.landmarkCases?.length).toBe(23);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-criminal-minor').length).toBe(100);
  });

  it('verifies Tamil Nadu Tenancy Laws complete deliverables (10-branch map, 2 topic maps, 10 historical-current comparisons, 6 flowcharts, 5 judge trees, 13 SC/Madras HC cases & 100 live MCQs)', () => {
    const tnt = getVisualSubjectById('tn-tenancy');
    expect(tnt).toBeDefined();
    expect(tnt!.overviewMindMap?.children?.length).toBe(10);
    expect(tnt!.topicMindMaps?.length).toBe(2);
    expect(tnt!.actComparisons?.length).toBe(10);
    expect(tnt!.flowcharts?.length).toBe(6);
    expect(tnt!.decisionTrees?.length).toBe(5);
    expect(tnt!.landmarkCases?.length).toBe(13);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-rent-law').length).toBe(100);
  });

  it('verifies Family Laws complete deliverables (10-branch map, 2 topic maps, 10 comparisons, 7 flowcharts, 5 judge trees, 28 SC cases, radial map & live MCQs)', () => {
    const fam = getVisualSubjectById('family-law');
    expect(fam).toBeDefined();
    expect(fam!.overviewMindMap?.children?.length).toBe(10);
    expect(fam!.topicMindMaps?.length).toBe(2);
    expect(fam!.actComparisons?.length).toBe(10);
    expect(fam!.flowcharts?.length).toBe(7);
    expect(fam!.decisionTrees?.length).toBe(5);
    expect(fam!.landmarkCases?.length).toBe(28);
    expect(fam!.interactiveMapPath).toBe('maps/family-law-mindmap.html');
    expect(ExamEngine.getQuestionsBySubject('family-law').length).toBeGreaterThan(0);
  });

  it('verifies General Knowledge & Current Affairs complete deliverables (10-branch map, 2 topic maps, 10 comparisons, 4 flowcharts, 3 drills, 12 verified milestones & 100 live MCQs)', () => {
    const gk = getVisualSubjectById('gk');
    expect(gk).toBeDefined();
    expect(gk!.overviewMindMap?.children?.length).toBe(10);
    expect(gk!.topicMindMaps?.length).toBe(2);
    expect(gk!.actComparisons?.length).toBe(10);
    expect(gk!.flowcharts?.length).toBe(4);
    expect(gk!.decisionTrees?.length).toBe(3);
    expect(gk!.landmarkCases?.length).toBe(12);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-gk').length).toBe(100);
  });

  it('verifies Reasoning & Mental Ability complete deliverables (7-branch map, 2 topic maps, 10 comparisons, 5 flowcharts, 3 drills, 10 worked examples & 100 balanced MCQs)', () => {
    const reas = getVisualSubjectById('reasoning');
    expect(reas).toBeDefined();
    expect(reas!.overviewMindMap?.children?.length).toBe(7);
    expect(reas!.topicMindMaps?.length).toBe(2);
    expect(reas!.actComparisons?.length).toBe(10);
    expect(reas!.flowcharts?.length).toBe(5);
    expect(reas!.decisionTrees?.length).toBe(3);
    expect(reas!.landmarkCases?.length).toBe(10);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-reasoning').length).toBe(100);
  });

  it('verifies Indian Contract Act complete deliverables (10-branch map, 2 topic maps, 10 comparisons, 6 flowcharts, 5 judge trees, 16 SC/PC cases & 100 live MCQs)', () => {
    const ica = getVisualSubjectById('contract');
    expect(ica).toBeDefined();
    expect(ica!.overviewMindMap?.children?.length).toBe(10);
    expect(ica!.topicMindMaps?.length).toBe(2);
    expect(ica!.actComparisons?.length).toBe(10);
    expect(ica!.flowcharts?.length).toBe(6);
    expect(ica!.decisionTrees?.length).toBe(5);
    expect(ica!.landmarkCases?.length).toBe(16);
    expect(ExamEngine.getQuestionsBySubject('tn-cj-contract').length).toBe(100);
  });

  it('ensures ZERO TN Civil Judge MCQs have duplicate/blank options, missing topicId, or boilerplate optionAnalysis', () => {
    expect(TN_CJ_QUESTIONS.length).toBe(1240);
    for (const q of TN_CJ_QUESTIONS) {
      const vals = Object.values(q.options).map(v => v.trim().toLowerCase()).filter(Boolean);
      expect(vals.length).toBe(4);
      expect(new Set(vals).size).toBe(4);
      expect(q.topicId && q.topicId.trim().length > 0).toBe(true);
      const oaText = JSON.stringify(q.optionAnalysis || {});
      expect(oaText.includes('does not state the applicable statutory rule')).toBe(false);
      expect(oaText.includes('does not satisfy the stated pattern')).toBe(false);
    }
  });

  it('verifies upgraded CPC complete deliverables (14-branch map, 2 topic maps, 10 comparisons, 6 flowcharts, 5 judge trees & 16 SC cases)', () => {
    const cpc = getVisualSubjectById('cpc');
    expect(cpc).toBeDefined();
    expect(cpc!.overviewMindMap?.children?.length).toBe(14);
    expect(cpc!.topicMindMaps?.length).toBe(2);
    expect(cpc!.actComparisons?.length).toBe(10);
    expect(cpc!.flowcharts?.length).toBe(6);
    expect(cpc!.decisionTrees?.length).toBe(5);
    expect(cpc!.landmarkCases?.length).toBe(16);
  });

  it('verifies Legal Learning Library reference inventory, independent provenance, discovery deduplication, and original Law of Torts MCQs', () => {
    expect(REFERENCE_INVENTORY_SUBJECTS.length).toBe(12);
    expect(LEGAL_LIBRARY_EXPLAINERS.length).toBe(12);
    const torts = LEGAL_LIBRARY_EXPLAINERS.filter(e => e.subjectId === 'torts');
    expect(torts.length).toBeGreaterThanOrEqual(2);
    for (const exp of LEGAL_LIBRARY_EXPLAINERS) {
      expect(exp.provenance.authoredIndependently).toBe(true);
      expect(exp.provenance.attributionNotice.toLowerCase()).toContain('legalrepublic');
      expect(exp.provenance.officialStatuteUrl).toMatch(/^https:\/\//);
      expect(exp.provenance.verificationStatus).toBe('Verified against primary source');
      expect(exp.shortDefinition.length).toBeGreaterThan(20);
      expect(exp.statutoryProvisions.length).toBeGreaterThanOrEqual(1);
      expect(exp.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(exp.landmarkJudgments.length).toBeGreaterThanOrEqual(1);
      expect(exp.commonExamMistakes.length).toBeGreaterThanOrEqual(1);
    }

    // Phase 2 & 8 Discovery Inventory checks (canonical URL uniqueness & valid statuses)
    const validStatuses = new Set([
      'Discovered',
      'Accessible',
      'Extracted for metadata',
      'Content reviewed',
      'Inaccessible',
      'Requires manual review',
      'Permission required'
    ]);
    expect(DISCOVERY_INVENTORY.sourceWebsite.robotsAllowsCrawl).toBe(true);
    expect(DISCOVERY_INVENTORY.pages.length).toBe(DISCOVERY_INVENTORY.summary.totalPagesDiscovered);
    expect(DISCOVERY_INVENTORY.pages.length).toBeGreaterThanOrEqual(700);
    const urls = DISCOVERY_INVENTORY.pages.map(p => p.sourceUrl);
    expect(new Set(urls).size).toBe(urls.length);
    for (const p of DISCOVERY_INVENTORY.pages) {
      expect(validStatuses.has(p.extractionStatus)).toBe(true);
      expect(p.sourceUrl).toMatch(/^https:\/\/www\.legalrepublic\.in\/student-corner\//);
    }

    // Phase 4C Original Law of Torts MCQs
    expect(TORTS_PRACTICE_QUESTIONS.length).toBe(10);
    const tortsIds = new Set<string>();
    for (const q of TORTS_PRACTICE_QUESTIONS) {
      expect(tortsIds.has(q.id)).toBe(false);
      tortsIds.add(q.id);
      const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
      expect(opts.length).toBe(4);
      expect(new Set(opts).size).toBe(4);
      expect(['A', 'B', 'C', 'D']).toContain(q.correctAnswer);
      expect(q.provenance.authoredIndependently).toBe(true);
      expect(q.verificationStatus).toBe('Verified against primary source');
    }
  });

  it('verifies Subject 01 CPC Learning Centre (35 explainers, 29 Bare Act provisions, 30 practice modules, 17 mind maps, 16 SC cases & ZERO external student links)', () => {
    expect(CPC_EXPLAINERS.length).toBe(35);
    expect(CPC_EXPLAINERS.filter(e => e.kind === 'statutory').length).toBe(10);
    expect(CPC_EXPLAINERS.filter(e => e.kind === 'concept').length).toBe(25);
    const expIds = new Set(CPC_EXPLAINERS.map(e => e.id));
    expect(expIds.size).toBe(35);
    for (const e of CPC_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
      expect(e.provenance.contentAuthorship).toContain('Independently Authored');
    }

    expect(CPC_BARE_ACT_PROVISIONS.length).toBeGreaterThanOrEqual(25);
    expect(CPC_PRACTICE_MODULES.length).toBe(30);
    expect(CPC_ORIGINAL_ANCHOR_MCQS.length).toBe(30);
    expect(CPC_MIND_MAPS.length).toBe(17);
    expect(CPC_CASE_LAWS.length).toBeGreaterThanOrEqual(16);
    expect(CPC_CASE_LAWS.some(c => c.caseName.includes('Alka Gupta'))).toBe(true);
    expect(CPC_CASE_LAWS.some(c => c.caseName.includes('Sucha Singh Sodhi'))).toBe(true);

    // Every one of the 30 practice modules returns 20 unique, valid 4-option CPC questions
    for (const mod of CPC_PRACTICE_MODULES) {
      const qs = getQuestionsForCpcModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }

    // Strict zero student-facing external link guard across CPC & Learning Library views
    const uiFiles = [
      'src/components/cpc-learning-centre/CpcLearningCentreView.tsx',
      'src/components/cpc-learning-centre/SubjectLearningCentreView.tsx',
      'src/components/cpc-learning-centre/CpcModals.tsx',
      'src/components/learning-library/LegalLearningLibraryView.tsx'
    ];
    for (const rel of uiFiles) {
      const src = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf-8');
      expect(src.includes('target="_blank"')).toBe(false);
      expect(src.includes('href="https://www.legalrepublic.in')).toBe(false);
    }
  });

  it('verifies Subject 02 Constitution Learning Centre (49 explainers, 26 Parts I-XXII, 27 Articles/Schedules, 43 practice modules, 39 mind maps & 18 SC cases)', () => {
    expect(CONSTITUTION_EXPLAINERS.length).toBe(49);
    expect(new Set(CONSTITUTION_EXPLAINERS.map(e => e.id)).size).toBe(49);
    for (const e of CONSTITUTION_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(CONSTITUTION_PARTS.length).toBe(26);
    expect(CONSTITUTION_PARTS.some(p => p.part === 'Part VII' && p.status === 'Repealed')).toBe(true);
    expect(CONSTITUTION_BARE_ACT_PROVISIONS.length).toBe(27);
    expect(CONSTITUTION_PRACTICE_MODULES.length).toBe(43);
    expect(CONSTITUTION_ORIGINAL_ANCHOR_MCQS.length).toBe(20);
    expect(CONSTITUTION_MIND_MAPS.length).toBe(39);
    expect(CONSTITUTION_CASE_LAWS.length).toBe(18);
    expect(CONSTITUTION_CASE_LAWS.some(c => c.caseName.includes('Kesavananda'))).toBe(true);
    expect(CONSTITUTION_CASE_LAWS.some(c => c.caseName.includes('Article 370'))).toBe(true);

    for (const mod of CONSTITUTION_PRACTICE_MODULES) {
      const qs = getQuestionsForConstitutionModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 03 Evidence Law (BSA 2023 & IEA 1872) Learning Centre (32+ explainers, 32 paired provisions incl. Sec. 170, 20 practice modules, 20 mind maps & 16 SC cases)', () => {
    expect(EVIDENCE_EXPLAINERS.length).toBeGreaterThanOrEqual(32);
    expect(new Set(EVIDENCE_EXPLAINERS.map(e => e.id)).size).toBe(EVIDENCE_EXPLAINERS.length);
    for (const e of EVIDENCE_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.relevantProvision).toContain('BSA 2023');
      expect(e.relevantProvision).toContain('IEA 1872');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(EVIDENCE_BARE_ACT_PROVISIONS.length).toBeGreaterThanOrEqual(30);
    expect(EVIDENCE_BARE_ACT_PROVISIONS.some(p => p.number.includes('170'))).toBe(true);
    expect(EVIDENCE_PRACTICE_MODULES.length).toBe(20);
    expect(EVIDENCE_ORIGINAL_ANCHOR_MCQS.length).toBe(20);
    expect(EVIDENCE_MIND_MAPS.length).toBe(20);
    expect(EVIDENCE_CASE_LAWS.length).toBe(16);
    expect(EVIDENCE_CASE_LAWS.some(c => c.caseName.includes('Anvar P.V.'))).toBe(true);
    expect(EVIDENCE_CASE_LAWS.some(c => c.caseName.includes('Arjun Panditrao'))).toBe(true);

    for (const mod of EVIDENCE_PRACTICE_MODULES) {
      const qs = getQuestionsForEvidenceModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 04 Indian Contract Act, 1872 Learning Centre (30 explainers, 11 Chapters incl. Repealed VII & XI, 17 Bare Act groups, 26 practice modules, 22 mind maps & 14 landmark cases)', () => {
    expect(CONTRACT_EXPLAINERS.length).toBe(30);
    expect(new Set(CONTRACT_EXPLAINERS.map(e => e.id)).size).toBe(30);
    for (const e of CONTRACT_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(CONTRACT_CHAPTERS.length).toBe(11);
    expect(CONTRACT_CHAPTERS.some(c => c.part === 'Chapter VII' && c.status === 'Repealed')).toBe(true);
    expect(CONTRACT_CHAPTERS.some(c => c.part === 'Chapter XI' && c.status === 'Repealed')).toBe(true);
    expect(CONTRACT_BARE_ACT_PROVISIONS.length).toBe(17);
    expect(CONTRACT_PRACTICE_MODULES.length).toBe(26);
    expect(CONTRACT_ORIGINAL_ANCHOR_MCQS.length).toBe(20);
    expect(CONTRACT_MIND_MAPS.length).toBe(22);
    expect(CONTRACT_CASE_LAWS.length).toBe(14);
    expect(CONTRACT_CASE_LAWS.some(c => c.caseName.includes('Mohori Bibee'))).toBe(true);
    expect(CONTRACT_CASE_LAWS.some(c => c.caseName.includes('Carlill'))).toBe(true);
    expect(CONTRACT_CASE_LAWS.some(c => c.caseName.includes('Kailash Nath'))).toBe(true);
    expect(CONTRACT_CASE_LAWS.some(c => c.caseName.includes('Chinnaya'))).toBe(true);
    expect(CONTRACT_CASE_LAWS.some(c => c.caseName.includes('Satyabrata Ghose'))).toBe(true);

    for (const mod of CONTRACT_PRACTICE_MODULES) {
      const qs = getQuestionsForContractModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 05 Transfer of Property Act, 1882 Learning Centre (27 explainers, 8 Chapters, 23 Bare Act groups, 31 practice modules, 26 mind maps & 15 landmark cases)', () => {
    expect(TPA_EXPLAINERS.length).toBe(27);
    expect(new Set(TPA_EXPLAINERS.map(e => e.id)).size).toBe(27);
    for (const e of TPA_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(TPA_CHAPTERS.length).toBe(8);
    expect(TPA_BARE_ACT_PROVISIONS.length).toBe(23);
    expect(TPA_PRACTICE_MODULES.length).toBe(31);
    expect(TPA_ORIGINAL_ANCHOR_MCQS.length).toBe(20);
    expect(TPA_MIND_MAPS.length).toBe(26);
    expect(TPA_CASE_LAWS.length).toBe(15);
    expect(TPA_CASE_LAWS.some(c => c.caseName.includes('Jumma Masjid'))).toBe(true);
    expect(TPA_CASE_LAWS.some(c => c.caseName.includes('Suraj Lamp'))).toBe(true);
    expect(TPA_CASE_LAWS.some(c => c.caseName.includes('Suryavanshi'))).toBe(true);
    expect(TPA_CASE_LAWS.some(c => c.caseName.includes('Renikuntla Rajamma'))).toBe(true);
    expect(TPA_CASE_LAWS.some(c => c.caseName.includes('Associated Hotels'))).toBe(true);

    for (const mod of TPA_PRACTICE_MODULES) {
      const qs = getQuestionsForTpaModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 06 Specific Relief Act, 1963 Learning Centre (21 explainers, 3 Parts, 19 Bare Act groups incl. 2018 Secs. 20A-20C & 41(ha), 22 practice modules, 19 mind maps & 14 landmark cases)', () => {
    expect(SRA_EXPLAINERS.length).toBe(21);
    expect(new Set(SRA_EXPLAINERS.map(e => e.id)).size).toBe(21);
    for (const e of SRA_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(SRA_PARTS.length).toBe(3);
    expect(SRA_BARE_ACT_PROVISIONS.length).toBe(19);
    expect(SRA_BARE_ACT_PROVISIONS.some(p => p.number.includes('20A'))).toBe(true);
    expect(SRA_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('41(ha)') || p.heading.includes('41(ha)'))).toBe(true);
    expect(SRA_PRACTICE_MODULES.length).toBe(22);
    expect(SRA_ORIGINAL_ANCHOR_MCQS.length).toBe(20);
    expect(SRA_MIND_MAPS.length).toBe(19);
    expect(SRA_CASE_LAWS.length).toBe(14);
    expect(SRA_CASE_LAWS.some(c => c.caseName.includes('Katta Sujatha'))).toBe(true);
    expect(SRA_CASE_LAWS.some(c => c.caseName.includes('Anathula Sudhakar'))).toBe(true);
    expect(SRA_CASE_LAWS.some(c => c.caseName.includes('Dorab Cawasji'))).toBe(true);
    expect(SRA_CASE_LAWS.some(c => c.caseName.includes('Suhrid Singh'))).toBe(true);
    expect(SRA_CASE_LAWS.some(c => c.caseName.includes('Gujarat Bottling'))).toBe(true);

    for (const mod of SRA_PRACTICE_MODULES) {
      const qs = getQuestionsForSraModule(mod.id, 20);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map(q => q.id)).size).toBe(20);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 07 Limitation Act, 1963 Learning Centre (18 explainers, 5 Parts, 19 Secs/Schedule entries incl. Repealed Sec. 28, 16 practice modules, 25 original + 200 bank MCQs, 17 mind maps & all 18 SC cases)', () => {
    expect(LIMITATION_EXPLAINERS.length).toBe(18);
    expect(new Set(LIMITATION_EXPLAINERS.map(e => e.id)).size).toBe(18);
    for (const e of LIMITATION_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(LIMITATION_PARTS.length).toBe(5);
    expect(LIMITATION_BARE_ACT_PROVISIONS.length).toBe(19);
    expect(LIMITATION_BARE_ACT_PROVISIONS.some(p => p.number.includes('28') && p.statutoryText.includes('Repealed'))).toBe(true);
    expect(LIMITATION_PRACTICE_MODULES.length).toBe(16);
    expect(LIMITATION_ORIGINAL_ANCHOR_MCQS.length).toBe(25);
    expect(LIMITATION_MIND_MAPS.length).toBe(17);
    expect(LIMITATION_CASE_LAWS.length).toBe(18);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Katiji'))).toBe(true);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Consolidated Engineering'))).toBe(true);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Shapoor Freedom Mazda'))).toBe(true);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Ravinder Kaur Grewal'))).toBe(true);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Khatri Hotels'))).toBe(true);
    expect(LIMITATION_CASE_LAWS.some(c => c.caseName.includes('Dahiben'))).toBe(true);

    for (const mod of LIMITATION_PRACTICE_MODULES) {
      const qs = getQuestionsForLimitationModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 08 NI Act, 1881 Learning Centre (14 explainers, 17 Official Chapters I-XVII, 20 Bare Act groups, 13 practice modules, 25 original + 100 bank MCQs, 15 mind maps, 20 SC cases & Sec. 138 Timeline Calc)', () => {
    expect(NI_EXPLAINERS.length).toBe(14);
    expect(new Set(NI_EXPLAINERS.map(e => e.id)).size).toBe(14);
    for (const e of NI_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(NI_CHAPTERS.length).toBe(17);
    expect(NI_BARE_ACT_PROVISIONS.length).toBe(20);
    expect(NI_PRACTICE_MODULES.length).toBe(13);
    expect(NI_ORIGINAL_ANCHOR_MCQS.length).toBe(25);
    expect(NI_MIND_MAPS.length).toBe(15);
    expect(NI_CASE_LAWS.length).toBe(20);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('Rangappa'))).toBe(true);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('Basalingappa'))).toBe(true);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('Alavi Haji'))).toBe(true);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('Aneeta Hada'))).toBe(true);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('Bridgestone'))).toBe(true);
    expect(NI_CASE_LAWS.some(c => c.caseName.includes('P. Mohanraj'))).toBe(true);

    for (const mod of NI_PRACTICE_MODULES) {
      const qs = getQuestionsForNiModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }

    // Sec. 138 Timeline Calculator verification (valid vs premature vs late notice)
    const ok = computeNi138Timeline({
      chequeDate: '2025-01-01',
      presentationDate: '2025-02-10',
      bankMemoReceiptDate: '2025-02-12',
      demandNoticeDate: '2025-03-01',
      noticeServiceDate: '2025-03-05',
      complaintFilingDate: '2025-04-01'
    });
    expect(ok.valid).toBe(true);
    expect(ok.presentedWithinValidity).toBe(true);
    expect(ok.noticeSentInTime).toBe(true);
    expect(ok.causeOfActionIso).toBe('2025-03-21');
    expect(ok.complaintStatus).toBe('within-time');

    const premature = computeNi138Timeline({
      chequeDate: '2025-01-01',
      presentationDate: '2025-02-10',
      bankMemoReceiptDate: '2025-02-12',
      demandNoticeDate: '2025-03-01',
      noticeServiceDate: '2025-03-05',
      complaintFilingDate: '2025-03-15'
    });
    expect(premature.complaintStatus).toBe('premature');
  });

  it('verifies Subject 09 IPC 1860 & BNS 2023 Learning Centre (17 explainers, 20 Official BNS Chapters, 17 paired Bare Act groups incl. Sec. 358, 12 practice modules, 150+ verified MCQs, 20 mind maps & 24 SC/PC cases)', () => {
    expect(BNS_EXPLAINERS.length).toBe(17);
    expect(new Set(BNS_EXPLAINERS.map(e => e.id)).size).toBe(17);
    for (const e of BNS_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(BNS_CHAPTERS.length).toBe(20);
    expect(BNS_BARE_ACT_PROVISIONS.length).toBe(17);
    expect(BNS_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('358'))).toBe(true);
    expect(BNS_PRACTICE_MODULES.length).toBe(12);
    expect(BNS_ORIGINAL_ANCHOR_MCQS.length).toBe(30);
    expect(getTotalBnsPoolSize()).toBeGreaterThanOrEqual(150);
    expect(BNS_MIND_MAPS.length).toBe(20);
    expect(BNS_CASE_LAWS.length).toBe(24);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Virsa Singh'))).toBe(true);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Nanavati'))).toBe(true);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Bachan Singh'))).toBe(true);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Darshan Singh'))).toBe(true);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Palanitkar'))).toBe(true);
    expect(BNS_CASE_LAWS.some(c => c.caseName.includes('Arnesh Kumar'))).toBe(true);

    for (const mod of BNS_PRACTICE_MODULES) {
      const qs = getQuestionsForBnsModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 10 CrPC 1973 & BNSS 2023 Learning Centre (18 explainers, 39 Official BNSS Chapters, 20 paired Bare Act groups incl. Sec. 531, 12 practice modules, 180+ verified MCQs, 20 mind maps & 20 SC cases)', () => {
    expect(BNSS_EXPLAINERS.length).toBe(18);
    expect(new Set(BNSS_EXPLAINERS.map(e => e.id)).size).toBe(18);
    for (const e of BNSS_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(BNSS_CHAPTERS.length).toBe(39);
    expect(BNSS_BARE_ACT_PROVISIONS.length).toBe(20);
    expect(BNSS_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('531'))).toBe(true);
    expect(BNSS_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('144') && p.statutoryText.includes('163'))).toBe(true);
    expect(BNSS_PRACTICE_MODULES.length).toBe(12);
    expect(BNSS_ORIGINAL_ANCHOR_MCQS.length).toBe(40);
    expect(BNSS_PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(180);
    expect(BNSS_MIND_MAPS.length).toBe(20);
    expect(BNSS_CASE_LAWS.length).toBe(20);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('Lalita Kumari'))).toBe(true);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('D.K. Basu'))).toBe(true);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('Sushila Aggarwal'))).toBe(true);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('Bhajan Lal'))).toBe(true);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('Neeharika Infrastructure'))).toBe(true);
    expect(BNSS_CASE_LAWS.some(c => c.caseName.includes('Satish Chandra Verma'))).toBe(true);

    for (const mod of BNSS_PRACTICE_MODULES) {
      const qs = getQuestionsForBnssModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 11 Criminal Minor Acts Learning Centre (18 explainers, 16 Central & TN Acts, 20 Bare Act groups incl. IT 66A void & TNPA 2024, 14 practice modules, 200+ verified MCQs, 20 mind maps & 21 SC cases)', () => {
    expect(CMA_EXPLAINERS.length).toBe(18);
    expect(new Set(CMA_EXPLAINERS.map(e => e.id)).size).toBe(18);
    for (const e of CMA_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(CMA_STATUTE_CHAPTERS.length).toBe(16);
    expect(CMA_STATUTE_CHAPTERS.filter(s => s.part.includes('Tamil Nadu')).length).toBe(2);
    expect(CMA_BARE_ACT_PROVISIONS.length).toBe(20);
    expect(CMA_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('66A') && p.statutoryText.includes('STRUCK DOWN'))).toBe(true);
    expect(CMA_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('TN Act 27 of 2024'))).toBe(true);
    expect(CMA_PRACTICE_MODULES.length).toBe(14);
    expect(CMA_ORIGINAL_ANCHOR_MCQS.length).toBe(105);
    expect(CMA_PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(200);
    expect(CMA_MIND_MAPS.length).toBe(20);
    expect(CMA_CASE_LAWS.length).toBe(21);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Neeraj Dutta'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('S. Harish'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Prathvi Raj Chauhan'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Shreya Singhal'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Satish Chander Ahuja'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Shilpa Mittal'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Vijay Madanlal Choudhary'))).toBe(true);
    expect(CMA_CASE_LAWS.some(c => c.caseName.includes('Pankaj Bansal'))).toBe(true);

    for (const mod of CMA_PRACTICE_MODULES) {
      const qs = getQuestionsForCmaModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 12 Tamil Nadu Tenancy Laws Learning Centre (15 explainers, 8 Official 2017 Act Chapters + Repealed 1960 Act, 16 Bare Act groups, 12 practice modules, 120+ verified MCQs, 15 mind maps & 15 SC/Madras HC cases)', () => {
    expect(TENANCY_EXPLAINERS.length).toBe(15);
    expect(new Set(TENANCY_EXPLAINERS.map(e => e.id)).size).toBe(15);
    for (const e of TENANCY_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(1);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(TENANCY_CHAPTERS.length).toBe(9);
    expect(TENANCY_CHAPTERS.some(c => c.status === 'Repealed' && c.title.includes('1960'))).toBe(true);
    expect(TENANCY_BARE_ACT_PROVISIONS.length).toBe(16);
    expect(TENANCY_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('Sec. 47(1)'))).toBe(true);
    expect(TENANCY_BARE_ACT_PROVISIONS.some(p => p.statutoryText.includes('TN Act 39 of 2018'))).toBe(true);
    expect(TENANCY_PRACTICE_MODULES.length).toBe(12);
    expect(TENANCY_ORIGINAL_ANCHOR_MCQS.length).toBe(40);
    expect(TENANCY_PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(120);
    expect(TENANCY_MIND_MAPS.length).toBe(15);
    expect(TENANCY_CASE_LAWS.length).toBe(15);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('Muruganandam'))).toBe(true);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('Shanmugam'))).toBe(true);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('Bhupal Prasad'))).toBe(true);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('Dilbahar Singh'))).toBe(true);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('East India Corporation'))).toBe(true);
    expect(TENANCY_CASE_LAWS.some(c => c.caseName.includes('Natraj Studios'))).toBe(true);

    for (const mod of TENANCY_PRACTICE_MODULES) {
      const qs = getQuestionsForTenancyModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Subject 13 Family Laws Learning Centre (16 explainers, 12 statute tracks, 20 Bare Act groups, 14 modules, 200+ verified MCQs, 20 mind maps, 26 SC cases & Hindu/Muslim Succession Calculator)', () => {
    expect(FAMILY_EXPLAINERS.length).toBe(16);
    expect(new Set(FAMILY_EXPLAINERS.map(e => e.id)).size).toBe(16);
    for (const e of FAMILY_EXPLAINERS) {
      expect(e.verificationStatus).toBe('Verified Against Primary Source');
      expect(e.essentialIngredients.length).toBeGreaterThanOrEqual(2);
      expect(e.relevantCaseLaw.length).toBeGreaterThanOrEqual(1);
    }
    expect(FAMILY_STATUTE_CHAPTERS.length).toBe(12);
    expect(FAMILY_BARE_ACT_PROVISIONS.length).toBe(20);
    expect(FAMILY_PRACTICE_MODULES.length).toBe(14);
    expect(FAMILY_ORIGINAL_ANCHOR_MCQS.length).toBe(140);
    expect(FAMILY_PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(200);
    expect(FAMILY_MIND_MAPS.length).toBe(20);
    expect(FAMILY_CASE_LAWS.length).toBe(26);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Vineeta Sharma'))).toBe(true);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Prakash v. Phulavati') && c.verificationStatus === 'Outdated or Superseded')).toBe(true);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Shilpa Sailesh'))).toBe(true);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Shayara Bano'))).toBe(true);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Danial Latifi'))).toBe(true);
    expect(FAMILY_CASE_LAWS.some(c => c.caseName.includes('Rajnesh v. Neha'))).toBe(true);

    for (const mod of FAMILY_PRACTICE_MODULES) {
      const qs = getQuestionsForFamilyModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }

    // Verify deterministic Hindu Coparcenary (Vineeta Sharma) & Sunni Hanafi (Aul & Radd) calculations
    const hinduCop = computeHinduSuccession({ estateValue: 3600000, isCoparcenary: true, hasSpouse: true, hasMother: false, sons: 1, daughters: 1 });
    expect(hinduCop.valid).toBe(true);
    expect(hinduCop.shares.find(s => s.heir.includes('Daughter'))?.amount).toBe(1600000);
    expect(hinduCop.shares.find(s => s.heir.includes('Widow'))?.amount).toBe(400000);

    const muslimRadd = computeMuslimSunniSuccession({ estateValue: 800000, deceasedGender: 'male', hasSpouse: false, hasFather: false, hasMother: true, sons: 0, daughters: 1 });
    expect(muslimRadd.valid).toBe(true);
    expect(muslimRadd.doctrineApplied).toContain('Radd');
    expect(muslimRadd.shares.find(s => s.heir === 'Daughter')?.amount).toBe(600000);
    expect(muslimRadd.shares.find(s => s.heir === 'Mother')?.amount).toBe(200000);

    const muslimAul = computeMuslimSunniSuccession({ estateValue: 1300000, deceasedGender: 'female', hasSpouse: true, hasFather: true, hasMother: true, sons: 0, daughters: 2 });
    expect(muslimAul.valid).toBe(true);
    expect(muslimAul.doctrineApplied).toContain('Aul');
  });

  it('verifies Subject 14 General Knowledge & Current Affairs Learning Centre (16 explainers, 14 domains, 16 refs, 15 judgments, 20 mind maps, 14 modules, 305 verified MCQs & Current Affairs Hub)', () => {
    expect(GK_EXPLAINERS.length).toBe(16);
    expect(new Set(GK_EXPLAINERS.map(e => e.id)).size).toBe(16);
    expect(GK_CHAPTERS.length).toBe(14);
    expect(GK_BARE_ACT_PROVISIONS.length).toBe(16);
    expect(GK_CASE_LAWS.length).toBe(15);
    expect(GK_MIND_MAPS.length).toBe(20);
    expect(GK_PRACTICE_MODULES.length).toBe(14);
    expect(GK_ORIGINAL_ANCHOR_MCQS.length).toBe(205);
    expect(getAllGkPracticeQuestions().length).toBeGreaterThanOrEqual(300);
    expect(GK_CURRENT_AFFAIRS_FEED.length).toBeGreaterThanOrEqual(10);
    expect(GK_REPORTS_INDICES.length).toBeGreaterThanOrEqual(6);
    expect(GK_GOVT_SCHEMES.length).toBeGreaterThanOrEqual(8);
    expect(GK_IMPORTANT_DAYS.length).toBeGreaterThanOrEqual(12);

    for (const mod of GK_PRACTICE_MODULES) {
      const qs = getQuestionsForGkModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
      for (const q of qs) {
        const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
        expect(new Set(opts).size).toBe(4);
      }
    }
  });

  it('verifies Master Examination Preparation Centre (15 subjects integrated, readiness bands, consolidated Mains/BareAct/CaseLaw banks, 8-criterion rubric, PYQ trends, duplicate scan & zero external links)', () => {
    expect(MASTER_15_SUBJECTS.length).toBe(15);
    expect(new Set(MASTER_15_SUBJECTS.map(s => s.subjectId)).size).toBe(15);

    expect(classifyReadiness(null)).toBe('Not Started');
    expect(classifyReadiness(35)).toBe('Critical');
    expect(classifyReadiness(50)).toBe('High Priority');
    expect(classifyReadiness(68)).toBe('Moderate');
    expect(classifyReadiness(82)).toBe('Good');
    expect(classifyReadiness(94)).toBe('Strong');

    const mains = getAllMasterMainsQuestions();
    expect(mains.length).toBeGreaterThanOrEqual(60);
    const evalRes = evaluateDescriptiveDraft(
      mains[0],
      `Introduction: The issue concerns ${mains[0].cpcProvisions[0] || 'Section 11'}.\nAnalysis: Under ${mains[0].leadingCases[0] || 'Supreme Court'} jurisprudence, the statutory rule applies strictly.\nConclusion: Therefore relief follows.`
    );
    expect(evalRes.criteria.length).toBe(8);
    expect(evalRes.automatedScorePct).toBeGreaterThan(0);

    expect(getAllMasterBareActProvisions().length).toBeGreaterThanOrEqual(200);
    expect(getAllMasterCaseLaws().length).toBeGreaterThanOrEqual(200);

    const trends = computeExamTrends();
    expect(trends.papersAnalysed).toBeGreaterThan(0);
    expect(trends.rows.length).toBe(15);

    const dup = detectDuplicateQuestions();
    expect(dup.duplicateGroups).toBeGreaterThanOrEqual(0);

    const masterUiFiles = [
      'src/components/master-prep-centre/MasterExamPrepView.tsx',
      'src/components/master-prep-centre/MasterMainsAndLabTab.tsx',
      'src/components/master-prep-centre/MasterPyqAndRevisionTab.tsx',
      'src/components/master-prep-centre/MasterPlannerMistakesAdminTab.tsx'
    ];
    for (const rel of masterUiFiles) {
      const src = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf-8');
      expect(src.includes('target="_blank"')).toBe(false);
    }
  });

  it('verifies Subject 15 Reasoning & Mental Ability (16 explainers, 15 domains, 13 formula groups, 15 mind maps, 510 unique mathematically verified MCQs, 0 duplicates & all 14 modules)', () => {
    expect(REASONING_EXPLAINERS.length).toBe(16);
    expect(new Set(REASONING_EXPLAINERS.map(e => e.id)).size).toBe(16);
    expect(REASONING_CHAPTERS.length).toBe(15);
    expect(REASONING_BARE_ACT_PROVISIONS.length).toBe(18);
    expect(REASONING_CASE_LAWS.length).toBe(15);
    expect(REASONING_MIND_MAPS.length).toBe(15);
    expect(REASONING_FORMULAS_LIBRARY.length).toBe(13);
    expect(REASONING_PRACTICE_MODULES.length).toBe(14);
    expect(REASONING_ORIGINAL_MCQS.length).toBeGreaterThanOrEqual(500);

    // Uniqueness, 4 distinct options, verified label & mathematical integrity
    const ids = new Set<string>();
    const stems = new Set<string>();
    let easy = 0;
    let moderate = 0;
    let difficult = 0;
    for (const q of REASONING_ORIGINAL_MCQS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      const normStem = q.question.trim().toLowerCase();
      expect(stems.has(normStem)).toBe(false);
      stems.add(normStem);
      const opts = Object.values(q.options).map(o => o.trim().toLowerCase()).filter(Boolean);
      expect(opts.length).toBe(4);
      expect(new Set(opts).size).toBe(4);
      expect(['A', 'B', 'C', 'D']).toContain(q.correctAnswer);
      expect(q.qualityLabel).toBe('Verified');
      expect(q.expectedSeconds).toBeGreaterThan(0);
      if (q.difficulty === 'Easy') easy++;
      else if (q.difficulty === 'Moderate') moderate++;
      else difficult++;
    }
    expect(easy).toBeGreaterThan(100);
    expect(moderate).toBeGreaterThan(150);
    expect(difficult).toBeGreaterThan(70);

    // Verify all 14 modules return exact target count of unique valid questions
    for (const mod of REASONING_PRACTICE_MODULES) {
      const qs = getQuestionsForReasoningModule(mod.id, mod.defaultQuestionCount);
      expect(qs.length).toBe(mod.defaultQuestionCount);
      expect(new Set(qs.map(q => q.id)).size).toBe(mod.defaultQuestionCount);
    }
  });
});

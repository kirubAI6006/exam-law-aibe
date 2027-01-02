import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Scale,
  Play,
  Network,
  Gavel,
  PenTool,
  RotateCcw,
  Layers,
  Search,
  CheckCircle2,
  Bookmark,
  Award,
  ArrowLeft
} from 'lucide-react';
import type {
  CpcExplainer,
  CpcBareActProvision,
  CpcCaseLaw,
  CpcMindMapEntry,
  CpcPracticeModule,
  CpcPracticeQuestion,
  CpcMainsQuestion
} from '../../data/cpc-learning-centre/types';
import {
  ExplainerPopupModal,
  BareActPopupModal,
  McqTestPopupModal,
  MindMapPopupModal,
  CaseLawPopupModal
} from './CpcModals';
import {
  CONSTITUTION_EXPLAINERS,
  CONSTITUTION_PARTS,
  CONSTITUTION_BARE_ACT_PROVISIONS,
  CONSTITUTION_CASE_LAWS,
  CONSTITUTION_MIND_MAPS,
  CONSTITUTION_PRACTICE_MODULES,
  CONSTITUTION_MAINS_QUESTIONS,
  CONSTITUTION_REVISION_CHEATSHEET,
  getQuestionsForConstitutionModule,
  type ConstitutionPartEntry
} from '../../data/constitution-learning-centre';
import {
  EVIDENCE_EXPLAINERS,
  EVIDENCE_BARE_ACT_PROVISIONS,
  EVIDENCE_CASE_LAWS,
  EVIDENCE_MIND_MAPS,
  EVIDENCE_PRACTICE_MODULES,
  EVIDENCE_MAINS_QUESTIONS,
  EVIDENCE_REVISION_CHEATSHEET,
  getQuestionsForEvidenceModule
} from '../../data/evidence-learning-centre';
import {
  CONTRACT_EXPLAINERS,
  CONTRACT_CHAPTERS,
  CONTRACT_BARE_ACT_PROVISIONS,
  CONTRACT_CASE_LAWS,
  CONTRACT_MIND_MAPS,
  CONTRACT_PRACTICE_MODULES,
  CONTRACT_MAINS_QUESTIONS,
  CONTRACT_REVISION_CHEATSHEET,
  getQuestionsForContractModule
} from '../../data/contract-learning-centre';
import {
  TPA_EXPLAINERS,
  TPA_CHAPTERS,
  TPA_BARE_ACT_PROVISIONS,
  TPA_CASE_LAWS,
  TPA_MIND_MAPS,
  TPA_PRACTICE_MODULES,
  TPA_MAINS_QUESTIONS,
  TPA_REVISION_CHEATSHEET,
  getQuestionsForTpaModule
} from '../../data/tpa-learning-centre';
import {
  SRA_EXPLAINERS,
  SRA_PARTS,
  SRA_BARE_ACT_PROVISIONS,
  SRA_CASE_LAWS,
  SRA_MIND_MAPS,
  SRA_PRACTICE_MODULES,
  SRA_MAINS_QUESTIONS,
  SRA_REVISION_CHEATSHEET,
  getQuestionsForSraModule
} from '../../data/sra-learning-centre';
import {
  LIMITATION_EXPLAINERS,
  LIMITATION_PARTS,
  LIMITATION_BARE_ACT_PROVISIONS,
  LIMITATION_CASE_LAWS,
  LIMITATION_MIND_MAPS,
  LIMITATION_PRACTICE_MODULES,
  LIMITATION_MAINS_QUESTIONS,
  LIMITATION_REVISION_CHEATSHEET,
  getQuestionsForLimitationModule
} from '../../data/limitation-learning-centre';
import {
  NI_EXPLAINERS,
  NI_CHAPTERS,
  NI_BARE_ACT_PROVISIONS,
  NI_CASE_LAWS,
  NI_MIND_MAPS,
  NI_PRACTICE_MODULES,
  NI_MAINS_QUESTIONS,
  NI_REVISION_CHEATSHEET,
  getQuestionsForNiModule
} from '../../data/ni-learning-centre';
import {
  BNS_EXPLAINERS,
  BNS_CHAPTERS,
  BNS_BARE_ACT_PROVISIONS,
  BNS_CASE_LAWS,
  BNS_MIND_MAPS,
  BNS_PRACTICE_MODULES,
  BNS_MAINS_QUESTIONS,
  BNS_REVISION_CHEATSHEET,
  getQuestionsForBnsModule
} from '../../data/bns-learning-centre';
import {
  BNSS_EXPLAINERS,
  BNSS_CHAPTERS,
  BNSS_BARE_ACT_PROVISIONS,
  BNSS_CASE_LAWS,
  BNSS_MIND_MAPS,
  BNSS_PRACTICE_MODULES,
  BNSS_MAINS_QUESTIONS,
  BNSS_REVISION_CHEATSHEET,
  getQuestionsForBnssModule
} from '../../data/bnss-learning-centre';
import {
  CMA_EXPLAINERS,
  CMA_STATUTE_CHAPTERS,
  CMA_BARE_ACT_PROVISIONS,
  CMA_CASE_LAWS,
  CMA_MIND_MAPS,
  CMA_PRACTICE_MODULES,
  CMA_MAINS_QUESTIONS,
  CMA_REVISION_CHEATSHEET,
  getQuestionsForCmaModule
} from '../../data/cma-learning-centre';
import {
  TENANCY_EXPLAINERS,
  TENANCY_CHAPTERS,
  TENANCY_BARE_ACT_PROVISIONS,
  TENANCY_CASE_LAWS,
  TENANCY_MIND_MAPS,
  TENANCY_PRACTICE_MODULES,
  TENANCY_MAINS_QUESTIONS,
  TENANCY_REVISION_CHEATSHEET,
  getQuestionsForTenancyModule
} from '../../data/tenancy-learning-centre';
import {
  FAMILY_EXPLAINERS,
  FAMILY_STATUTE_CHAPTERS,
  FAMILY_BARE_ACT_PROVISIONS,
  FAMILY_CASE_LAWS,
  FAMILY_MIND_MAPS,
  FAMILY_PRACTICE_MODULES,
  FAMILY_MAINS_QUESTIONS,
  FAMILY_REVISION_CHEATSHEET,
  getQuestionsForFamilyModule
} from '../../data/family-learning-centre';
import {
  GK_EXPLAINERS,
  GK_CHAPTERS,
  GK_BARE_ACT_PROVISIONS,
  GK_CASE_LAWS,
  GK_MIND_MAPS,
  GK_PRACTICE_MODULES,
  GK_MAINS_QUESTIONS,
  GK_REVISION_CHEATSHEET,
  GK_CURRENT_AFFAIRS_FEED,
  GK_REPORTS_INDICES,
  GK_GOVT_SCHEMES,
  GK_IMPORTANT_DAYS,
  getQuestionsForGkModule,
  type CurrentAffairsCategory
} from '../../data/gk-learning-centre';
import {
  REASONING_EXPLAINERS,
  REASONING_CHAPTERS,
  REASONING_BARE_ACT_PROVISIONS,
  REASONING_CASE_LAWS,
  REASONING_MIND_MAPS,
  REASONING_PRACTICE_MODULES,
  REASONING_MAINS_QUESTIONS,
  REASONING_REVISION_CHEATSHEET,
  REASONING_FORMULAS_LIBRARY,
  getQuestionsForReasoningModule
} from '../../data/reasoning-learning-centre';
import {
  computeHinduSuccession,
  computeMuslimSunniSuccession
} from '../../utils/familySuccessionCalc';
import { SCHEDULE_PRESETS, computeLimitation } from '../../utils/limitationCalc';
import { computeNi138Timeline } from '../../utils/ni138TimelineCalc';

export interface StatuteApplicabilityMode {
  id: string;
  label: string;
  badge: string;
  guidance: string;
  example: string;
}

export interface SubjectLearningCentreConfig {
  storageKey: string;
  breadcrumb: string;
  title: string;
  shortLabel: string;
  bareActLabel: string;
  statutoryLabel: string;
  revisionLeftTitle: string;
  revisionRightTitle: string;
  partsTabLabel?: string;
  parts?: ConstitutionPartEntry[];
  applicabilityModes?: StatuteApplicabilityMode[];
  explainers: CpcExplainer[];
  bareActProvisions: CpcBareActProvision[];
  caseLaws: CpcCaseLaw[];
  mindMaps: CpcMindMapEntry[];
  practiceModules: CpcPracticeModule[];
  mainsQuestions: CpcMainsQuestion[];
  revisionCheatsheet: {
    timelines: { item: string; limit: string }[];
    pecuniaryCaps: { provision: string; amount: string }[];
  };
  getQuestionsForModule: (moduleId: string, limit?: number) => CpcPracticeQuestion[];
}

interface ProgressState {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  bookmarkedProvisionIds: string[];
  recentActivity: { label: string; kind: string; id: string }[];
  attempts: Record<string, { correct: number; total: number; netScore: number }>;
}

function loadProgress(key: string): ProgressState {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as ProgressState;
  } catch {
    // ignore
  }
  return {
    completedTopicIds: [],
    bookmarkedTopicIds: [],
    bookmarkedProvisionIds: [],
    recentActivity: [],
    attempts: {}
  };
}

type SectionId =
  | 'concept-library'
  | 'parts'
  | 'bare-act'
  | 'explainers'
  | 'practice'
  | 'mind-maps'
  | 'case-laws'
  | 'mains'
  | 'revision';

export const SubjectLearningCentreView: React.FC<{
  config: SubjectLearningCentreConfig;
  onBack?: () => void;
}> = ({ config, onBack }) => {
  const [activeSection, setActiveSection] = useState<SectionId>('concept-library');
  const [activeApplicabilityId, setActiveApplicabilityId] = useState<string>(
    config.applicabilityModes?.[0]?.id || ''
  );
  const [search, setSearch] = useState('');
  const [explainerKind, setExplainerKind] = useState<'all' | 'statutory' | 'concept'>('all');
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress(config.storageKey));

  const [activeExplainerId, setActiveExplainerId] = useState<string | null>(null);
  const [activeBareActId, setActiveBareActId] = useState<string | null>(null);
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);
  const [activeMindMapId, setActiveMindMapId] = useState<string | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);

  const saveProgress = (updater: (prev: ProgressState) => ProgressState) => {
    setProgress(prev => {
      const next = updater(prev);
      try {
        localStorage.setItem(config.storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const recordActivity = (label: string, kind: string, id: string) => {
    saveProgress(prev => ({
      ...prev,
      recentActivity: [{ label, kind, id }, ...prev.recentActivity.filter(x => x.id !== id)].slice(0, 6)
    }));
  };

  const closeAll = () => {
    setActiveExplainerId(null);
    setActiveBareActId(null);
    setActivePracticeId(null);
    setActiveMindMapId(null);
    setActiveCaseId(null);
  };

  const openExplainer = (id: string) => {
    const found = config.explainers.find(e => e.id === id);
    if (!found) return;
    closeAll();
    setActiveExplainerId(found.id);
    recordActivity(found.title, 'explainer', found.id);
  };

  const openBareAct = (id: string) => {
    const found = config.bareActProvisions.find(b => b.id === id);
    if (!found) return;
    closeAll();
    setActiveBareActId(found.id);
    recordActivity(`${found.number}: ${found.heading}`, 'bare-act', found.id);
  };

  const openPractice = (id: string) => {
    const found = config.practiceModules.find(m => m.id === id);
    if (!found) return;
    closeAll();
    setActivePracticeId(found.id);
    recordActivity(found.title, 'practice', found.id);
  };

  const openMindMap = (id: string) => {
    const found = config.mindMaps.find(m => m.id === id);
    if (!found) return;
    closeAll();
    setActiveMindMapId(found.id);
    recordActivity(found.title, 'mind-map', found.id);
  };

  const openCase = (id: string) => {
    const found = config.caseLaws.find(c => c.id === id);
    if (!found) return;
    closeAll();
    setActiveCaseId(found.id);
    recordActivity(found.caseName, 'case-law', found.id);
  };

  const stats = useMemo(() => {
    const totalTopics = config.explainers.length;
    const completed = progress.completedTopicIds.length;
    const attemptValues = Object.values(progress.attempts);
    const totalMcqsAttempted = attemptValues.reduce((acc, a) => acc + a.total, 0);
    const totalMcqsCorrect = attemptValues.reduce((acc, a) => acc + a.correct, 0);
    const accuracy = totalMcqsAttempted > 0 ? Math.round((totalMcqsCorrect / totalMcqsAttempted) * 100) : 0;
    const avgScore =
      attemptValues.length > 0
        ? (attemptValues.reduce((acc, a) => acc + a.netScore, 0) / attemptValues.length).toFixed(1)
        : '0.0';
    return {
      totalTopics,
      completed,
      pending: totalTopics - completed,
      totalMcqsAttempted,
      accuracy,
      avgScore,
      bookmarkedCount: progress.bookmarkedTopicIds.length + progress.bookmarkedProvisionIds.length
    };
  }, [config.explainers.length, progress]);

  const q = search.trim().toLowerCase();
  const statutoryCount = config.explainers.filter(e => e.kind === 'statutory').length;
  const conceptCount = config.explainers.filter(e => e.kind === 'concept').length;

  const filteredExplainers = useMemo(
    () =>
      config.explainers.filter(e => {
        if (explainerKind !== 'all' && e.kind !== explainerKind) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.relevantProvision.toLowerCase().includes(q) ||
          e.shortDefinition.toLowerCase().includes(q)
        );
      }),
    [config.explainers, explainerKind, q]
  );

  const filteredBareAct = useMemo(
    () =>
      config.bareActProvisions.filter(
        b => !q || b.number.toLowerCase().includes(q) || b.heading.toLowerCase().includes(q) || b.statutoryText.toLowerCase().includes(q)
      ),
    [config.bareActProvisions, q]
  );

  const filteredPractice = useMemo(
    () => config.practiceModules.filter(m => !q || m.title.toLowerCase().includes(q) || m.cpcProvisions.toLowerCase().includes(q)),
    [config.practiceModules, q]
  );

  const filteredMindMaps = useMemo(
    () => config.mindMaps.filter(m => !q || m.title.toLowerCase().includes(q) || m.cpcProvisions.toLowerCase().includes(q)),
    [config.mindMaps, q]
  );

  const filteredCases = useMemo(
    () =>
      config.caseLaws.filter(
        c =>
          !q ||
          c.caseName.toLowerCase().includes(q) ||
          c.citation.toLowerCase().includes(q) ||
          c.cpcProvisions.some(p => p.toLowerCase().includes(q)) ||
          c.ratioDecidendi.toLowerCase().includes(q)
      ),
    [config.caseLaws, q]
  );

  const activeExplainer = activeExplainerId ? config.explainers.find(e => e.id === activeExplainerId) || null : null;
  const activeBareAct = activeBareActId ? config.bareActProvisions.find(b => b.id === activeBareActId) || null : null;
  const activePractice = activePracticeId ? config.practiceModules.find(m => m.id === activePracticeId) || null : null;
  const activeMindMap = activeMindMapId ? config.mindMaps.find(m => m.id === activeMindMapId) || null : null;
  const activeCase = activeCaseId ? config.caseLaws.find(c => c.id === activeCaseId) || null : null;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#E8E2DA] border-t-4 border-t-[#166534] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#166534] font-bold">{config.breadcrumb}</div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1A365D] mt-0.5">{config.title}</h1>
            <p className="text-xs text-[#5F6368] mt-1">
              {config.explainers.length} Original Explainers • {config.bareActProvisions.length} Verified {config.bareActLabel} • {config.practiceModules.length} Timed Practice Modules • {config.mindMaps.length} Interactive Mind Maps • {config.caseLaws.length} SC Judgments • Zero external redirects.
            </p>
          </div>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-xs font-semibold text-[#1A365D] hover:bg-[#F0ECE6]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Library Subjects</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-[#E6F4EA]/70 border border-[#166534]/20">
            <div className="text-sm font-mono font-bold text-[#166534]">{stats.completed}/{stats.totalTopics}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Topics Done</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{stats.pending}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Pending</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{stats.totalMcqsAttempted}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">MCQs Tried</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#166534]">{stats.accuracy}%</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Accuracy</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{stats.avgScore}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Avg Score</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FEF7E0]/70 border border-[#F59E0B]/30">
            <div className="text-sm font-mono font-bold text-[#92400E]">{stats.bookmarkedCount}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Bookmarked</div>
          </div>
        </div>

        {/* Optional Legal Applicability Selector (e.g., BSA 2023 vs IEA 1872 vs Sec. 170 Transitional) */}
        {config.applicabilityModes && config.applicabilityModes.length > 0 && (() => {
          const activeMode =
            config.applicabilityModes.find(m => m.id === activeApplicabilityId) ||
            config.applicabilityModes[0];
          return (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold uppercase text-[#1A365D] mr-1">
                  Statute Applicability Selector:
                </span>
                {config.applicabilityModes.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveApplicabilityId(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      activeMode.id === m.id
                        ? 'bg-[#1A365D] text-white'
                        : 'bg-white border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="text-xs text-[#2D3748] leading-relaxed">
                <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold mr-2">
                  {activeMode.badge}
                </span>
                {activeMode.guidance}
                <div className="text-[11px] text-[#5F6368] mt-1">
                  <strong>Example:</strong> {activeMode.example}
                </div>
              </div>
            </div>
          );
        })()}

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#F0ECE6]">
          {(
            [
              { id: 'concept-library', label: `Concept Library (${config.explainers.length})`, icon: Layers },
              ...(config.parts ? [{ id: 'parts' as const, label: `${config.partsTabLabel || 'Parts I–XXII'} (${config.parts.length})`, icon: BookOpen }] : []),
              { id: 'bare-act', label: `${config.bareActLabel} (${config.bareActProvisions.length})`, icon: Scale },
              { id: 'explainers', label: 'Explainer Centre', icon: BookOpen },
              { id: 'practice', label: `Practice Centre (${config.practiceModules.length})`, icon: Play },
              { id: 'mind-maps', label: `Mind Maps (${config.mindMaps.length})`, icon: Network },
              { id: 'case-laws', label: `Case Laws (${config.caseLaws.length})`, icon: Gavel },
              { id: 'mains', label: `Mains Prep (${config.mainsQuestions.length})`, icon: PenTool },
              { id: 'revision', label: 'Revision Centre', icon: RotateCcw }
            ] as const
          ).map(tab => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveSection(tab.id);
                  setSearch('');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  active ? 'bg-[#166534] text-white' : 'bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] hover:bg-[#F0ECE6]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSection !== 'mains' && activeSection !== 'revision' && (
        <div className="bg-white border border-[#E8E2DA] rounded-xl p-3 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${config.shortLabel} articles, doctrines, topics, or cases...`}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E8E2DA] focus:outline-none focus:border-[#166534]"
            />
          </div>
          {(activeSection === 'concept-library' || activeSection === 'explainers') && (
            <div className="flex items-center gap-1">
              {(['all', 'statutory', 'concept'] as const).map(k => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setExplainerKind(k)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    explainerKind === k ? 'bg-[#166534] text-white' : 'bg-[#FAF8F5] border border-[#E8E2DA] text-[#4A5568]'
                  }`}
                >
                  {k === 'all' ? `All (${config.explainers.length})` : k === 'statutory' ? `${config.statutoryLabel} (${statutoryCount})` : `Doctrines (${conceptCount})`}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {(activeSection === 'concept-library' || activeSection === 'explainers') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredExplainers.map(exp => (
            <div key={exp.id} className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5 hover:border-[#166534]/60">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold">
                    {exp.kind === 'statutory' ? config.statutoryLabel : 'Doctrine'}
                  </span>
                  <div className="flex items-center gap-1">
                    {progress.completedTopicIds.includes(exp.id) && <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />}
                    {progress.bookmarkedTopicIds.includes(exp.id) && <Bookmark className="w-3.5 h-3.5 text-[#C05621] fill-[#C05621]" />}
                  </div>
                </div>
                <h3 className="font-serif font-bold text-sm text-[#1A365D]">{exp.title}</h3>
                <div className="text-[10px] font-mono text-[#5F6368] mt-0.5">{exp.relevantProvision}</div>
                <p className="text-xs text-[#4A5568] mt-1.5 line-clamp-2">{exp.shortDefinition}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
                <button type="button" onClick={() => openExplainer(exp.id)} className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#166534] text-white">
                  Open Explainer
                </button>
                {exp.relatedPracticeTopicId && (
                  <button type="button" onClick={() => openPractice(exp.relatedPracticeTopicId!)} className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]">
                    MCQs
                  </button>
                )}
                {exp.relatedMindMapId && (
                  <button type="button" onClick={() => openMindMap(exp.relatedMindMapId!)} className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]">
                    Mind Map
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeSection === 'parts' && config.parts && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {config.parts
            .filter(
              p =>
                !q ||
                p.part.toLowerCase().includes(q) ||
                p.title.toLowerCase().includes(q) ||
                p.articles.toLowerCase().includes(q) ||
                p.summary.toLowerCase().includes(q)
            )
            .map(p => (
              <div key={p.part} className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#166534]">{p.part} • {p.articles}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        p.status === 'Repealed'
                          ? 'bg-[#FCE8EF] text-[#C70234]'
                          : p.status === 'Inserted'
                          ? 'bg-[#FEF7E0] text-[#92400E]'
                          : 'bg-[#E6F4EA] text-[#166534]'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-1">{p.title}</h3>
                  <p className="text-xs text-[#4A5568] mt-1 leading-relaxed">{p.summary}</p>
                </div>
                {/* Optional Legal Applicability Selector (e.g., BSA 2023 vs IEA 1872 vs Sec. 170 Transitional) */}
        {config.applicabilityModes && config.applicabilityModes.length > 0 && (() => {
          const activeMode =
            config.applicabilityModes.find(m => m.id === activeApplicabilityId) ||
            config.applicabilityModes[0];
          return (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold uppercase text-[#1A365D] mr-1">
                  Statute Applicability Selector:
                </span>
                {config.applicabilityModes.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveApplicabilityId(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      activeMode.id === m.id
                        ? 'bg-[#1A365D] text-white'
                        : 'bg-white border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="text-xs text-[#2D3748] leading-relaxed">
                <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold mr-2">
                  {activeMode.badge}
                </span>
                {activeMode.guidance}
                <div className="text-[11px] text-[#5F6368] mt-1">
                  <strong>Example:</strong> {activeMode.example}
                </div>
              </div>
            </div>
          );
        })()}

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#F0ECE6]">
                  {p.relatedBareActIds.slice(0, 2).map(bid => (
                    <button
                      key={bid}
                      type="button"
                      onClick={() => openBareAct(bid)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#166534] text-white"
                    >
                      Article Popup
                    </button>
                  ))}
                  {p.relatedExplainerIds.slice(0, 1).map(eid => (
                    <button
                      key={eid}
                      type="button"
                      onClick={() => openExplainer(eid)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]"
                    >
                      Open Explainer
                    </button>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {activeSection === 'bare-act' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredBareAct.map(prov => (
            <button key={prov.id} type="button" onClick={() => openBareAct(prov.id)} className="text-left bg-white border border-[#E8E2DA] rounded-xl p-4 hover:border-[#166534] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#166534]">{prov.number}</span>
                {progress.bookmarkedProvisionIds.includes(prov.id) && <Bookmark className="w-3.5 h-3.5 text-[#C05621] fill-[#C05621]" />}
              </div>
              <div className="font-serif font-bold text-sm text-[#1A365D]">{prov.heading}</div>
              <p className="text-xs text-[#4A5568] line-clamp-2">{prov.statutoryText}</p>
            </button>
          ))}
        </div>
      )}

      {activeSection === 'practice' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredPractice.map((mod, idx) => {
            const last = progress.attempts[mod.id];
            return (
              <div key={mod.id} className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#5F6368]">
                    <span>Module #{idx + 1} • 20 Qs • 20 min</span>
                    {last && <span className="text-[#166534] font-bold">Last: {last.netScore}/{last.total}</span>}
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-1">{mod.title}</h3>
                  <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">{mod.cpcProvisions}</div>
                </div>
                <div className="flex items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
                  <button type="button" onClick={() => openPractice(mod.id)} className="flex-1 py-1.5 rounded-lg text-xs font-semibold bg-[#166534] text-white flex items-center justify-center gap-1">
                    <Play className="w-3.5 h-3.5" />
                    <span>Start In-App Test</span>
                  </button>
                  <button type="button" onClick={() => openExplainer(mod.relatedExplainerId)} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]">
                    Notes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeSection === 'mind-maps' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredMindMaps.map((mm, idx) => (
            <div key={mm.id} className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#166534] font-bold">Mind Map #{idx + 1}</span>
                <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-0.5">{mm.title}</h3>
                <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">{mm.cpcProvisions}</div>
                <p className="text-xs text-[#4A5568] mt-1.5 line-clamp-2">{mm.revisionNotes[0]}</p>
              </div>
              <button type="button" onClick={() => openMindMap(mm.id)} className="w-full py-2 rounded-lg text-xs font-semibold bg-[#166534] text-white flex items-center justify-center gap-1.5">
                <Network className="w-3.5 h-3.5" />
                <span>Open Interactive Map</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {activeSection === 'case-laws' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredCases.map(c => (
            <button key={c.id} type="button" onClick={() => openCase(c.id)} className="text-left bg-white border border-[#E8E2DA] rounded-xl p-4 hover:border-[#166534] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold">{c.citation}</span>
                <span className="text-[10px] font-mono text-[#718096]">{c.judgmentDate}</span>
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1A365D]">{c.caseName}</h3>
              <p className="text-xs text-[#4A5568] line-clamp-2">{c.ratioDecidendi}</p>
            </button>
          ))}
        </div>
      )}

      {activeSection === 'mains' && (
        <div className="space-y-3">
          {config.mainsQuestions.map((mq, idx) => (
            <div key={mq.id} className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#166534]">Mains Problem #{idx + 1} • {mq.marks} Marks</span>
                <button type="button" onClick={() => openExplainer(mq.relatedExplainerId)} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#E6F4EA] text-[#166534]">
                  Open Related Explainer
                </button>
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1A365D]">{mq.title}</h3>
              <p className="text-xs sm:text-sm text-[#2D3748] bg-[#FAF8F5] p-3 rounded-lg border border-[#E8E2DA]">{mq.question}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Issue Framing</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-[#4A5568]">
                    {mq.issueFraming.map((iss, i) => <li key={i}>{iss}</li>)}
                  </ul>
                </div>
                <div>
                  <span className="font-mono font-bold uppercase text-[#166534] block mb-1">Model Answer Points</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-[#2D3748]">
                    {mq.modelPoints.map((pt, i) => <li key={i}>{pt}</li>)}
                  </ul>
                </div>
              </div>
              <div className="text-[11px] font-mono text-[#5F6368] pt-1 border-t border-[#F0ECE6]">Cases: {mq.leadingCases.join(' • ')}</div>
            </div>
          ))}
        </div>
      )}

      {activeSection === 'revision' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-2">
            <h3 className="font-serif font-bold text-sm text-[#1A365D] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#166534]" />
              <span>{config.revisionLeftTitle}</span>
            </h3>
            <div className="divide-y divide-[#F0ECE6] text-xs">
              {config.revisionCheatsheet.timelines.map((t, i) => (
                <div key={i} className="py-2 flex items-center justify-between gap-3">
                  <span className="font-medium text-[#1A365D]">{t.item}</span>
                  <span className="font-mono text-[#166534] font-semibold text-right">{t.limit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-2">
            <h3 className="font-serif font-bold text-sm text-[#1A365D]">{config.revisionRightTitle}</h3>
            <div className="divide-y divide-[#F0ECE6] text-xs">
              {config.revisionCheatsheet.pecuniaryCaps.map((p, i) => (
                <div key={i} className="py-2 flex items-center justify-between gap-3">
                  <span className="font-medium text-[#1A365D]">{p.provision}</span>
                  <span className="font-mono text-[#92400E] font-semibold text-right">{p.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeExplainer && (
        <ExplainerPopupModal
          explainer={activeExplainer}
          isBookmarked={progress.bookmarkedTopicIds.includes(activeExplainer.id)}
          isCompleted={progress.completedTopicIds.includes(activeExplainer.id)}
          onToggleBookmark={() =>
            saveProgress(prev => ({
              ...prev,
              bookmarkedTopicIds: prev.bookmarkedTopicIds.includes(activeExplainer.id)
                ? prev.bookmarkedTopicIds.filter(x => x !== activeExplainer.id)
                : [...prev.bookmarkedTopicIds, activeExplainer.id]
            }))
          }
          onToggleComplete={() =>
            saveProgress(prev => ({
              ...prev,
              completedTopicIds: prev.completedTopicIds.includes(activeExplainer.id)
                ? prev.completedTopicIds.filter(x => x !== activeExplainer.id)
                : [...prev.completedTopicIds, activeExplainer.id]
            }))
          }
          onOpenExplainerById={openExplainer}
          onOpenBareActById={openBareAct}
          onOpenCaseById={openCase}
          onOpenMindMapById={openMindMap}
          onOpenPracticeById={openPractice}
          onClose={closeAll}
        />
      )}

      {activeBareAct && (
        <BareActPopupModal
          provision={activeBareAct}
          isBookmarked={progress.bookmarkedProvisionIds.includes(activeBareAct.id)}
          onToggleBookmark={() =>
            saveProgress(prev => ({
              ...prev,
              bookmarkedProvisionIds: prev.bookmarkedProvisionIds.includes(activeBareAct.id)
                ? prev.bookmarkedProvisionIds.filter(x => x !== activeBareAct.id)
                : [...prev.bookmarkedProvisionIds, activeBareAct.id]
            }))
          }
          onOpenExplainerById={openExplainer}
          onOpenCaseById={openCase}
          onOpenPracticeById={openPractice}
          onClose={closeAll}
        />
      )}

      {activePractice && (
        <McqTestPopupModal
          module={activePractice}
          subjectLabel={config.shortLabel}
          getQuestions={config.getQuestionsForModule}
          onCompleteAttempt={(modId, correct, total, netScore) =>
            saveProgress(prev => ({
              ...prev,
              attempts: { ...prev.attempts, [modId]: { correct, total, netScore } }
            }))
          }
          onOpenExplainerById={openExplainer}
          onClose={closeAll}
        />
      )}

      {activeMindMap && (
        <MindMapPopupModal
          mindMap={activeMindMap}
          subjectLabel={config.shortLabel}
          onOpenExplainerById={openExplainer}
          onOpenPracticeById={openPractice}
          onClose={closeAll}
        />
      )}

      {activeCase && <CaseLawPopupModal caseLaw={activeCase} onClose={closeAll} />}
    </div>
  );
};

const CONSTITUTION_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'constitution_learning_progress_v1',
  breadcrumb: 'Constitutional Law › Constitution of India (Subject 02)',
  title: 'Constitution of India Learning Centre (100% In-App Native Popups)',
  shortLabel: 'Constitution',
  bareActLabel: 'Articles & Schedules',
  statutoryLabel: 'Articles',
  revisionLeftTitle: 'Constitutional Timelines & Windows Cheat Sheet',
  revisionRightTitle: 'Landmark Constitutional Amendments (1st to 106th)',
  parts: CONSTITUTION_PARTS,
  explainers: CONSTITUTION_EXPLAINERS,
  bareActProvisions: CONSTITUTION_BARE_ACT_PROVISIONS,
  caseLaws: CONSTITUTION_CASE_LAWS,
  mindMaps: CONSTITUTION_MIND_MAPS,
  practiceModules: CONSTITUTION_PRACTICE_MODULES,
  mainsQuestions: CONSTITUTION_MAINS_QUESTIONS,
  revisionCheatsheet: CONSTITUTION_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForConstitutionModule
};

export const ConstitutionLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={CONSTITUTION_CONFIG} onBack={onBack} />
);

const EVIDENCE_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'evidence_learning_progress_v1',
  breadcrumb: 'Evidence Law › Indian Evidence Act, 1872 & Bharatiya Sakshya Adhiniyam, 2023 (Subject 03)',
  title: 'Evidence Law Learning Centre — BSA 2023 & IEA 1872 (100% In-App)',
  shortLabel: 'Evidence (BSA/IEA)',
  bareActLabel: 'BSA / IEA Provisions',
  statutoryLabel: 'Statutory',
  revisionLeftTitle: 'Evidence Law Key Timelines & Cut-Offs',
  revisionRightTitle: 'IEA 1872 → BSA 2023 Master Section Mapping',
  applicabilityModes: [
    {
      id: 'bsa-current',
      label: 'Current: BSA 2023 (w.e.f. 1 July 2024)',
      badge: 'Current Law',
      guidance: 'Applies to fresh trials, inquiries, investigations, and proceedings instituted on or after 1 July 2024, introducing digital primary evidence (Sec. 57 Expls. 4–7), Hash Value Schedule Certificates (Sec. 63), and consolidated confessions (Secs. 22–24).',
      example: 'A civil recovery suit or FIR-based criminal trial instituted on 15 August 2024 must admit WhatsApp/CCTV secondary outputs under BSA Sec. 63(4) Schedule.'
    },
    {
      id: 'iea-historical',
      label: 'Historical: IEA 1872',
      badge: 'Historical Law',
      guidance: 'Governs pre-1 July 2024 trials, inquiries, investigations, and appeals — essential for older pending dockets and comparative PYQ questions citing IEA Secs. 24–27, 32, 65B, 101–116.',
      example: 'An appeal arising from a 2022 sessions trial continues to evaluate Sec. 65B IEA certificates and Sec. 27 IEA discovery statements under IEA 1872.'
    },
    {
      id: 'bsa-sec170-transitional',
      label: 'Transitional: Sec. 170 BSA Savings',
      badge: 'Transitional Rule',
      guidance: 'Under Section 170(2) BSA, notwithstanding repeal of IEA 1872, ANY application, trial, inquiry, investigation, proceeding, or appeal PENDING immediately before 1 July 2024 continues to be governed by IEA 1872.',
      example: 'If an FIR/suit was pending on 30 June 2024 and witness examination occurs in October 2024, Section 170(2) BSA mandates applying IEA 1872, NOT BSA 2023.'
    }
  ],
  explainers: EVIDENCE_EXPLAINERS,
  bareActProvisions: EVIDENCE_BARE_ACT_PROVISIONS,
  caseLaws: EVIDENCE_CASE_LAWS,
  mindMaps: EVIDENCE_MIND_MAPS,
  practiceModules: EVIDENCE_PRACTICE_MODULES,
  mainsQuestions: EVIDENCE_MAINS_QUESTIONS,
  revisionCheatsheet: EVIDENCE_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForEvidenceModule
};

export const EvidenceLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={EVIDENCE_CONFIG} onBack={onBack} />
);

const CONTRACT_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'contract_learning_progress_v1',
  breadcrumb: 'Civil Law › Indian Contract Act, 1872 (Subject 04)',
  title: 'Indian Contract Act, 1872 Learning Centre (100% In-App Native Popups)',
  shortLabel: 'Contract Act',
  bareActLabel: 'Bare Act Sections',
  statutoryLabel: 'Sections',
  revisionLeftTitle: 'Contract Act Key Rules & Thresholds',
  revisionRightTitle: 'Landmark Contract Case Matrix (Secs. 2–238)',
  partsTabLabel: 'Chapters I–XI',
  parts: CONTRACT_CHAPTERS,
  explainers: CONTRACT_EXPLAINERS,
  bareActProvisions: CONTRACT_BARE_ACT_PROVISIONS,
  caseLaws: CONTRACT_CASE_LAWS,
  mindMaps: CONTRACT_MIND_MAPS,
  practiceModules: CONTRACT_PRACTICE_MODULES,
  mainsQuestions: CONTRACT_MAINS_QUESTIONS,
  revisionCheatsheet: CONTRACT_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForContractModule
};

export const ContractLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={CONTRACT_CONFIG} onBack={onBack} />
);

const TPA_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'tpa_learning_progress_v1',
  breadcrumb: 'Civil Law › Transfer of Property Act, 1882 (Subject 05)',
  title: 'Transfer of Property Act, 1882 Learning Centre (100% In-App Native Popups)',
  shortLabel: 'TPA 1882',
  bareActLabel: 'Bare Act Sections',
  statutoryLabel: 'Sections',
  revisionLeftTitle: 'TPA Registration Thresholds, Notice & Limitation Cheat Sheet',
  revisionRightTitle: 'Six Types of Mortgage (Sec. 58 TPA) Comparison Matrix',
  partsTabLabel: 'Chapters I–VIII',
  parts: TPA_CHAPTERS,
  explainers: TPA_EXPLAINERS,
  bareActProvisions: TPA_BARE_ACT_PROVISIONS,
  caseLaws: TPA_CASE_LAWS,
  mindMaps: TPA_MIND_MAPS,
  practiceModules: TPA_PRACTICE_MODULES,
  mainsQuestions: TPA_MAINS_QUESTIONS,
  revisionCheatsheet: TPA_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForTpaModule
};

export const TpaLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={TPA_CONFIG} onBack={onBack} />
);

const SRA_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'sra_learning_progress_v1',
  breadcrumb: 'Civil Law › Specific Relief Act, 1963 (Subject 06)',
  title: 'Specific Relief Act, 1963 Learning Centre — Post-2018 Regime (100% In-App)',
  shortLabel: 'SRA 1963',
  bareActLabel: 'Bare Act Sections',
  statutoryLabel: 'Sections',
  revisionLeftTitle: 'SRA Key Timelines & 2018 Amendment Shifts',
  revisionRightTitle: 'Injunction Comparison Matrix (Temporary, Perpetual, Mandatory & Negative)',
  partsTabLabel: 'Parts I–III',
  parts: SRA_PARTS,
  applicabilityModes: [
    {
      id: 'sra-post-2018',
      label: 'Current: Post-2018 Amendment (w.e.f. 1 Oct 2018)',
      badge: 'Current Law',
      guidance: 'Applies prospectively to contracts/suits post-1 Oct 2018 (Katta Sujatha Reddy 2022 SC): Sec. 10 Specific Performance is MANDATORY ("shall be enforced"); Sec. 20 introduces Substituted Performance (30-day notice); Sec. 20A & 41(ha) bar Infrastructure Project injunctions; Sec. 20C mandates 12+6m disposal.',
      example: 'In a 2023 real-estate or commercial contract suit, court MUST enforce specific performance u/s 10 unless barred by Secs. 11(2), 14, or 16.'
    },
    {
      id: 'sra-pre-2018',
      label: 'Historical: Pre-2018 Discretionary Regime',
      badge: 'Historical Law',
      guidance: 'Applies to pre-1 Oct 2018 agreements/suits: old Sec. 20 conferred broad judicial discretion to refuse specific performance on hardship, and old Sec. 14(1)(a) barred specific performance where money compensation was adequate.',
      example: 'A 2014 agreement-to-sell suit still pending in appeal continues to evaluate pre-2018 judicial discretion and "aver and prove" u/old Sec. 16(c).'
    }
  ],
  explainers: SRA_EXPLAINERS,
  bareActProvisions: SRA_BARE_ACT_PROVISIONS,
  caseLaws: SRA_CASE_LAWS,
  mindMaps: SRA_MIND_MAPS,
  practiceModules: SRA_PRACTICE_MODULES,
  mainsQuestions: SRA_MAINS_QUESTIONS,
  revisionCheatsheet: SRA_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForSraModule
};

export const SraLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={SRA_CONFIG} onBack={onBack} />
);

const LIMITATION_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'limitation_learning_progress_v1',
  breadcrumb: 'Civil Law › Limitation Act, 1963 (Subject 07)',
  title: 'Limitation Act, 1963 Learning Centre — Sections, Schedule & Calc Lab (100% In-App)',
  shortLabel: 'Limitation Act',
  bareActLabel: 'Sections & Schedule',
  statutoryLabel: 'Secs./Arts.',
  revisionLeftTitle: 'Master Schedule Timelines (Suits, Appeals & Applications)',
  revisionRightTitle: '7 Mandatory Legal Distinctions & TN Exam Traps',
  partsTabLabel: 'Parts I–V',
  parts: LIMITATION_PARTS,
  explainers: LIMITATION_EXPLAINERS,
  bareActProvisions: LIMITATION_BARE_ACT_PROVISIONS,
  caseLaws: LIMITATION_CASE_LAWS,
  mindMaps: LIMITATION_MIND_MAPS,
  practiceModules: LIMITATION_PRACTICE_MODULES,
  mainsQuestions: LIMITATION_MAINS_QUESTIONS,
  revisionCheatsheet: LIMITATION_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForLimitationModule
};

const LimitationCalcLabPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [presetId, setPresetId] = useState('art-54');
  const [accrualDate, setAccrualDate] = useState('2024-03-01');
  const [filingDate, setFilingDate] = useState('2027-02-15');
  const [excludedDays, setExcludedDays] = useState(0);
  const [ackDate, setAckDate] = useState('');
  const [courtClosed, setCourtClosed] = useState(false);

  const result = useMemo(
    () =>
      computeLimitation({
        presetId,
        accrualDate,
        filingDate,
        excludedDays,
        acknowledgmentDate: ackDate.trim() || undefined,
        courtClosedOnExpiry: courtClosed
      }),
    [presetId, accrualDate, filingDate, excludedDays, ackDate, courtClosed]
  );

  return (
    <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono font-bold uppercase text-[#166534]">
            Interactive Limitation Calculation Laboratory (Secs. 4, 12, 14 &amp; 18)
          </div>
          <p className="text-xs text-[#5F6368]">
            Test Schedule Articles, Sec. 12/14 excluded days, Sec. 18 written acknowledgments, and Sec. 4 court closure live in-app.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(v => !v)}
          className="px-3 py-1.5 rounded-xl bg-[#1A365D] hover:bg-[#2A4A7F] text-white text-xs font-semibold"
        >
          {open ? 'Hide Calculator' : 'Open Calculation Lab'}
        </button>
      </div>

      {open && (
        <div className="pt-3 border-t border-[#F0ECE6] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">Schedule Article</span>
              <select
                value={presetId}
                onChange={e => setPresetId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5]"
              >
                {SCHEDULE_PRESETS.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.article} — {p.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">Accrual / Decree Date</span>
              <input
                type="date"
                value={accrualDate}
                onChange={e => setAccrualDate(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">Filing Date</span>
              <input
                type="date"
                value={filingDate}
                onChange={e => setFilingDate(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">Excluded Days (Sec. 12 / 14 / 15)</span>
              <input
                type="number"
                min={0}
                value={excludedDays}
                onChange={e => setExcludedDays(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">Sec. 18 Acknowledgment Date (Optional)</span>
              <input
                type="date"
                value={ackDate}
                onChange={e => setAckDate(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
              />
            </label>
            <label className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                checked={courtClosed}
                onChange={e => setCourtClosed(e.target.checked)}
              />
              <span className="font-semibold text-[#1A365D]">Court Closed on Expiry (Sec. 4)</span>
            </label>
          </div>

          {result.valid ? (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded font-mono font-bold uppercase text-[10px] ${
                    result.status === 'barred'
                      ? 'bg-[#FCE8E6] text-[#C5221F]'
                      : 'bg-[#E6F4EA] text-[#166534]'
                  }`}
                >
                  {result.status === 'within'
                    ? 'Within Limitation'
                    : result.status === 'sec4-saved'
                    ? 'Saved by Sec. 4 Reopening Day'
                    : 'Barred u/s 3 Limitation Act'}
                </span>
                <span className="font-mono text-[#1A365D]">
                  Start (Sec. 12(1)): <strong>{result.startDateIso}</strong> | Final Deadline: <strong>{result.finalExpiryIso}</strong>
                </span>
              </div>
              <div className="text-[#2D3748]">
                <strong>Starting Point ({result.preset.article}):</strong> {result.preset.startingPoint}
              </div>
              <div className="text-[#4A5568]">{result.sec5Note}</div>
              {result.ackWarning && <div className="text-[#C5221F] font-semibold">{result.ackWarning}</div>}
              <div className="text-[11px] text-[#718096] italic pt-1 border-t border-[#E8E2DA]">
                Educational Simulation Notice: Simplified calendar calculation for exam training — actual court computation requires verifying local holiday notifications, special law ceilings (Sec. 29(2)), and certified copy endorsement stamps.
              </div>
            </div>
          ) : (
            <div className="text-xs text-[#C5221F]">{result.error}</div>
          )}
        </div>
      )}
    </div>
  );
};

export const LimitationLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <div className="space-y-4">
    <SubjectLearningCentreView config={LIMITATION_CONFIG} onBack={onBack} />
    <LimitationCalcLabPanel />
  </div>
);

const NI_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'ni_act_learning_progress_v1',
  breadcrumb: 'Commercial & Criminal Law › Negotiable Instruments Act, 1881 (Subject 08)',
  title: 'Negotiable Instruments Act, 1881 Learning Centre — Chapters I–XVII & Sec. 138 Lab (100% In-App)',
  shortLabel: 'NI Act 1881',
  bareActLabel: 'Bare Act Sections',
  statutoryLabel: 'Sections',
  revisionLeftTitle: 'Section 138 Timelines, Interest (18%) & Key Thresholds',
  revisionRightTitle: 'Master Conceptual Comparisons (Pronote/Bill/Cheque, HDC, 143A vs 148)',
  partsTabLabel: 'Chapters I–XVII',
  parts: NI_CHAPTERS,
  explainers: NI_EXPLAINERS,
  bareActProvisions: NI_BARE_ACT_PROVISIONS,
  caseLaws: NI_CASE_LAWS,
  mindMaps: NI_MIND_MAPS,
  practiceModules: NI_PRACTICE_MODULES,
  mainsQuestions: NI_MAINS_QUESTIONS,
  revisionCheatsheet: NI_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForNiModule
};

const Ni138TimelineLabPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [chequeDate, setChequeDate] = useState('2025-01-01');
  const [presentationDate, setPresentationDate] = useState('2025-02-10');
  const [bankMemoReceiptDate, setBankMemoReceiptDate] = useState('2025-02-12');
  const [demandNoticeDate, setDemandNoticeDate] = useState('2025-03-01');
  const [noticeServiceDate, setNoticeServiceDate] = useState('2025-03-05');
  const [complaintFilingDate, setComplaintFilingDate] = useState('2025-04-01');

  const res = useMemo(
    () =>
      computeNi138Timeline({
        chequeDate,
        presentationDate,
        bankMemoReceiptDate,
        demandNoticeDate,
        noticeServiceDate,
        complaintFilingDate
      }),
    [chequeDate, presentationDate, bankMemoReceiptDate, demandNoticeDate, noticeServiceDate, complaintFilingDate]
  );

  return (
    <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono font-bold uppercase text-[#166534]">
            Interactive Section 138 Statutory Timeline Calculator (3m → 30d → 15d → 1m)
          </div>
          <p className="text-xs text-[#5F6368]">
            Verify cheque validity (RBI 3m), non-condonable 30-day demand notice, 15-day drawer window, Day 16 cause of action (Econ Antri), and 1-month complaint deadline.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(v => !v)}
          className="px-3 py-1.5 rounded-xl bg-[#1A365D] hover:bg-[#2A4A7F] text-white text-xs font-semibold"
        >
          {open ? 'Hide Sec. 138 Lab' : 'Open Sec. 138 Timeline Lab'}
        </button>
      </div>

      {open && (
        <div className="pt-3 border-t border-[#F0ECE6] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">1. Date on Cheque</span>
              <input type="date" value={chequeDate} onChange={e => setChequeDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">2. Presentation Date</span>
              <input type="date" value={presentationDate} onChange={e => setPresentationDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">3. Bank Return Memo Receipt</span>
              <input type="date" value={bankMemoReceiptDate} onChange={e => setBankMemoReceiptDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">4. Demand Notice Dispatch</span>
              <input type="date" value={demandNoticeDate} onChange={e => setDemandNoticeDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">5. Notice Service / Deemed Service</span>
              <input type="date" value={noticeServiceDate} onChange={e => setNoticeServiceDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#1A365D]">6. Complaint Filing Date</span>
              <input type="date" value={complaintFilingDate} onChange={e => setComplaintFilingDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]" />
            </label>
          </div>

          {res.valid ? (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5 text-xs">
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                <span className={`px-2 py-0.5 rounded font-bold ${res.presentedWithinValidity ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#FCE8E6] text-[#C5221F]'}`}>
                  3m Validity Ends: {res.chequeExpiryIso}
                </span>
                <span className={`px-2 py-0.5 rounded font-bold ${res.noticeSentInTime ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#FCE8E6] text-[#C5221F]'}`}>
                  30d Notice By: {res.noticeDeadlineIso}
                </span>
                <span className="px-2 py-0.5 rounded bg-white border border-[#E8E2DA] text-[#1A365D]">
                  15d Ends: {res.paymentPeriodEndIso} → COA: {res.causeOfActionIso}
                </span>
                <span className={`px-2 py-0.5 rounded font-bold ${res.complaintStatus === 'within-time' ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#FEF7E0] text-[#92400E]'}`}>
                  1m Filing By: {res.complaintDeadlineIso}
                </span>
              </div>
              <div className="text-[#2D3748] font-medium">{res.summary}</div>
            </div>
          ) : (
            <div className="text-xs text-[#C5221F]">{res.error}</div>
          )}
        </div>
      )}
    </div>
  );
};

export const NiActLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <div className="space-y-4">
    <SubjectLearningCentreView config={NI_CONFIG} onBack={onBack} />
    <Ni138TimelineLabPanel />
  </div>
);

const BNS_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'bns_ipc_learning_progress_v1',
  breadcrumb: 'Criminal Substantive Law › IPC 1860 & BNS 2023 (Subject 09)',
  title: 'IPC 1860 & BNS 2023 Learning Centre — Chapters I–XX & Transition Matrix (100% In-App)',
  shortLabel: 'IPC / BNS 2023',
  bareActLabel: 'BNS / IPC Sections',
  statutoryLabel: 'BNS/IPC',
  revisionLeftTitle: 'BNS 2023 New Offences, Omissions & Commencement Rules',
  revisionRightTitle: 'Master IPC 1860 → BNS 2023 Section Mapping Matrix',
  partsTabLabel: 'Chapters I–XX',
  parts: BNS_CHAPTERS,
  applicabilityModes: [
    {
      id: 'bns-current',
      label: 'Current: BNS 2023 (w.e.f. 1 July 2024)',
      badge: 'Current Law',
      guidance: 'Governs all offences committed ON OR AFTER 1 July 2024 (358 sections, 20 chapters). Introduces Community Service (4(f)), Deceitful Sex (69), Mob Lynching (103(2)), Organised/Petty/Terrorist Acts (111–113), Sec. 152 Sovereignty, and Snatching (304). NOTE: Sec. 106(2) hit-and-run was kept on hold u/S.O. 850(E).',
      example: 'A chain-snatching committed on 15 August 2024 is charged under Sec. 304 BNS (not old IPC Sec. 379).'
    },
    {
      id: 'ipc-historical',
      label: 'Historical: IPC 1860 (Pre-1 July 2024)',
      badge: 'Historical Law',
      guidance: 'Under Article 20(1) Constitution (protection against ex post facto criminal law) & Sec. 358(2) BNS, ALL offences committed BEFORE 1 July 2024 remain governed substantively by the Indian Penal Code, 1860 (Secs. 1–511), even if the FIR is registered after 1 July 2024!',
      example: 'A cheating offence committed in May 2024 whose FIR is filed in September 2024 is substantively charged under Sec. 420 IPC, NOT Sec. 318 BNS.'
    },
    {
      id: 'bns-sec358-transitional',
      label: 'Transitional: Sec. 358 BNS Repeal & Savings',
      badge: 'Transitional Rule',
      guidance: 'Sec. 358(1) repeals IPC 1860, while Sec. 358(2) saves all prior rights, liabilities, penalties, punishments, investigations, and pending trials under IPC 1860. Classic IPC Supreme Court precedents (Virsa Singh, Punnayya, Nanavati, Bachan Singh, Palanitkar) remain authoritative wherever BNS retains the same ingredients.',
      example: 'A 2022 sessions trial for murder u/s 302 IPC continues under IPC 1860 until final judgment & appeal.'
    }
  ],
  explainers: BNS_EXPLAINERS,
  bareActProvisions: BNS_BARE_ACT_PROVISIONS,
  caseLaws: BNS_CASE_LAWS,
  mindMaps: BNS_MIND_MAPS,
  practiceModules: BNS_PRACTICE_MODULES,
  mainsQuestions: BNS_MAINS_QUESTIONS,
  revisionCheatsheet: BNS_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForBnsModule
};

export const BnsLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={BNS_CONFIG} onBack={onBack} />
);

const BNSS_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'bnss_crpc_learning_progress_v1',
  breadcrumb: 'Criminal Procedural Law › CrPC 1973 & BNSS 2023 (Subject 10)',
  title: 'CrPC 1973 & BNSS 2023 Learning Centre — Chapters I–XXXIX, Timelines & Sec. 531 Savings (100% In-App)',
  shortLabel: 'CrPC / BNSS 2023',
  bareActLabel: 'BNSS / CrPC Sections',
  statutoryLabel: 'BNSS/CrPC',
  revisionLeftTitle: 'BNSS 2023 Reforms, Timelines & High-Frequency Traps',
  revisionRightTitle: 'Master CrPC 1973 → BNSS 2023 Provision Mapping Matrix',
  partsTabLabel: 'Chapters I–XXXIX',
  parts: BNSS_CHAPTERS,
  applicabilityModes: [
    {
      id: 'bnss-current',
      label: 'Current: BNSS 2023 (w.e.f. 1 July 2024)',
      badge: 'Current Law',
      guidance: 'Governs all fresh FIRs, inquiries, trials, and proceedings initiated ON OR AFTER 1 July 2024 (531 sections, 39 chapters — S.O. 848(E)). Introduces Zero/e-FIR (173), 14-day PI (173(3)), Audio-Video Search (105), Staggered 15-day PC in 40/60d (187), Pre-Cognizance Accused Hearing (223), 120d Deemed Sanction (218), Trial in Absentia (356), 1/3rd First-Time Undertrial Bail (479), and e-Trials (530).',
      example: 'An FIR registered on 10 July 2024 for a ≥7-year offence requires a mandatory forensic expert visit u/s 176(3) BNSS and audio-video seizure recording u/s 105 BNSS.'
    },
    {
      id: 'crpc-historical',
      label: 'Historical: CrPC 1973 (Repealed w/ Sec. 531 Savings)',
      badge: 'Historical Law',
      guidance: 'Under Sec. 531(2)(a) BNSS, ANY appeal, application, trial, inquiry, or investigation PENDING immediately before 1 July 2024 continues to be governed by the Code of Criminal Procedure, 1973 (484 sections). Do NOT apply CrPC as default law to fresh post-1 July 2024 proceedings.',
      example: 'A criminal investigation registered on 20 June 2024 and its resulting trial continue under CrPC 1973 (including Anupam Kulkarni’s first-15-day PC rule u/s 167 CrPC).'
    },
    {
      id: 'bnss-sec531-transitional',
      label: 'Transitional: Sec. 531 BNSS Dual-Track Matrix',
      badge: 'Transitional Rule',
      guidance: 'Substantive law follows DATE OF OFFENCE (IPC u/Art. 20(1) & Sec. 358 BNS if before 1 July 2024), whereas procedural law follows DATE OF INITIATION / PENDENCY (BNSS if FIR registered on/after 1 July 2024; CrPC if already pending u/s 531(2)(a)). Classic SC precedents (Lalita Kumari, D.K. Basu, Arnesh Kumar, Sushila Aggarwal, Bhajan Lal) remain binding except where BNSS wording expressly modifies them (e.g., Sec. 173(3) PI & Sec. 187 staggered PC).',
      example: 'Offence committed in May 2024 + FIR filed in August 2024 → Substantive IPC 1860 + Procedural BNSS 2023!'
    }
  ],
  explainers: BNSS_EXPLAINERS,
  bareActProvisions: BNSS_BARE_ACT_PROVISIONS,
  caseLaws: BNSS_CASE_LAWS,
  mindMaps: BNSS_MIND_MAPS,
  practiceModules: BNSS_PRACTICE_MODULES,
  mainsQuestions: BNSS_MAINS_QUESTIONS,
  revisionCheatsheet: BNSS_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForBnssModule
};

export const BnssLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={BNSS_CONFIG} onBack={onBack} />
);

const CMA_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'cma_learning_progress_v1',
  breadcrumb: 'Criminal Special & Local Laws › Criminal Minor Acts (Subject 11)',
  title: 'Criminal Minor Acts Learning Centre — 16 Central & Tamil Nadu Statutes, 21 Cases & 205 MCQs (100% In-App)',
  shortLabel: 'Criminal Minor Acts',
  bareActLabel: 'Special Act Provisions',
  statutoryLabel: 'Minor Acts',
  revisionLeftTitle: 'Special Statute Timelines, Remand & Appeal Limits',
  revisionRightTitle: 'Special Bail Bars, IO Ranks, Sanctions & Overruled Traps',
  partsTabLabel: '16 Minor Acts',
  parts: CMA_STATUTE_CHAPTERS,
  applicabilityModes: [
    {
      id: 'cma-core-critical',
      label: 'Core Critical TN CJ Acts (10 Statutes)',
      badge: 'Core Syllabus',
      guidance: 'Highest Tamil Nadu Civil Judge Prelims & Mains priority: PCA 1988 (2018), POCSO 2012 (2019), SC/ST Act 1989, IT Act 2000 (Sec. 66A VOID), Dowry Prohibition 1961, PWDVA 2005 (Civil reliefs + Sec. 31 criminal), JJ Act 2015 (2021), Probation of Offenders 1958, TN Prohibition Act 1937 (2024), and TN Gaming Act 1930.',
      example: 'In SC/ST Act bail matters, appeal lies ONLY u/s 14A to the High Court (90d/180d) after victim notice u/s 15A — never general BNSS Sec. 483.'
    },
    {
      id: 'cma-high-medium',
      label: 'High & Medium Central Acts (6 Statutes)',
      badge: 'Special Central',
      guidance: 'UAPA 1967 (30d PC, 180d default bail, Sec. 43D(5) vs K.A. Najeeb Art. 21 override), PMLA 2002 (Sec. 19 written arrest grounds — Pankaj Bansal; Sec. 45 upheld — Vijay Madanlal), ITP Act 1956 (Inspector+ & ≥1 woman witness), PCMA 2006 (voidable vs void), Arms Act 1959 (Sec. 39 DM sanction), Explosive Substances Act 1908 (Sec. 7 DM consent).',
      example: 'If an accused is acquitted in the predicate Scheduled offence, the PMLA prosecution u/s 3 cannot continue (Vijay Madanlal Choudhary, 2022).'
    },
    {
      id: 'cma-tn-state',
      label: 'Tamil Nadu State Acts (2 Statutes)',
      badge: 'TN State Law',
      guidance: 'Tamil Nadu Prohibition Act, 1937 (amended by TN Act 27 of 2024: Sec. 4(1-A) spurious liquor death → up to LIFE + ₹10L fine; Sec. 14(4) vehicle confiscation w/ 1-month Sessions appeal) & Tamil Nadu Gaming Act, 1930 + 2022 Online Gambling Act (Madras HC Nov 2023: online chance banned; online Rummy & Poker protected as games of skill u/s 11).',
      example: 'A vehicle owner aggrieved by an Authorised Officer’s confiscation order u/s 14(4) TNPA appeals to the Court of Session within 1 month u/s 14(5).'
    }
  ],
  explainers: CMA_EXPLAINERS,
  bareActProvisions: CMA_BARE_ACT_PROVISIONS,
  caseLaws: CMA_CASE_LAWS,
  mindMaps: CMA_MIND_MAPS,
  practiceModules: CMA_PRACTICE_MODULES,
  mainsQuestions: CMA_MAINS_QUESTIONS,
  revisionCheatsheet: CMA_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForCmaModule
};

export const CmaLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={CMA_CONFIG} onBack={onBack} />
);

const TENANCY_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'tn_tenancy_learning_progress_v1',
  breadcrumb: 'Tamil Nadu State Property Law › TN Tenancy Laws 2017 (Subject 12)',
  title: 'Tamil Nadu Tenancy Laws Learning Centre — TN Act 42 of 2017, 2019 Rules, 1960 Historical Act, TPA & CPC (100% In-App)',
  shortLabel: 'TN Tenancy 2017',
  bareActLabel: '2017 Act / Rules / TPA',
  statutoryLabel: 'TN Tenancy',
  revisionLeftTitle: 'TN Act 42 of 2017 Statutory Timelines & Disposal Clocks',
  revisionRightTitle: 'TN Amendments, Forum Split, Double Rent & 1960 vs 2017 Traps',
  partsTabLabel: 'Chapters I–VIII',
  parts: TENANCY_CHAPTERS,
  applicabilityModes: [
    {
      id: 'tn-2017-current',
      label: 'Current: TN Act 42 of 2017 (w.e.f. 22 Feb 2019)',
      badge: 'Current Law',
      guidance: 'Governs all urban tenancies in Tamil Nadu (8 Chapters, 47 Sections, 3 Schedules + 2019 Rules). Mandatory written agreement & 90-day Rent Authority registration (Sec. 4); contractual agreed rent (Sec. 8 — NO fair rent); security deposit "as agreed" u/TN Act 39 of 2018; Rent Authority (4/10/14/20) vs Rent Court (21–24, 60d/90d summary trial) vs Rent Tribunal (30d appeal, FINAL u/38(5) — Art. 227 only!).',
      example: 'For a pre-2019 oral tenant who failed to sign a written agreement within 575 days, the landlord can seek eviction directly u/s 21(2)(a) before the Rent Court (Muruganandam v. J. Joseph, Madras HC 2022).'
    },
    {
      id: 'tn-1960-historical',
      label: 'Historical / Repealed: 1960 Rent Control Act',
      badge: 'Repealed w/ Savings',
      guidance: 'TN Buildings (Lease & Rent Control) Act, 1960 was REPEALED u/s 47(1) w.e.f. 22 Feb 2019. Saved u/s 47(2) ONLY for pre-22 Feb 2019 pending RCOP/RCA/CRP proceedings (which retain 9%/12% Fair Rent, Wilful Default, 15-day appeal, and Sec. 25 HC Revision). Never apply 1960 Act to new post-2019 filings!',
      example: 'An RCOP filed in 2018 for wilful default continues under the 1960 Act u/s 47(2) unless withdrawn within 270 days to re-file under the 2017 Act.'
    },
    {
      id: 'tn-tpa-cpc',
      label: 'TPA 1882 & CPC 1908 Integration (Exempt & Title Suits)',
      badge: 'TPA / CPC Bridge',
      guidance: 'Premises exempt u/s 3 (Govt, local authorities, Factories Act, notified trusts) and rural/agricultural leases follow TPA Secs. 105–117 (15-day notice u/s 106). Under Sec. 40(1), Civil Courts & Arbitration (Natraj Studios) are BARRED for covered urban evictions, while Sec. 40(2) EXPRESSLY SAVES Civil Court jurisdiction over Title & Ownership.',
      example: 'A landlord selling tenanted premises automatically transfers all lessor rights to the buyer u/s 109 TPA & Sec. 2(c) TN Act 42 of 2017.'
    }
  ],
  explainers: TENANCY_EXPLAINERS,
  bareActProvisions: TENANCY_BARE_ACT_PROVISIONS,
  caseLaws: TENANCY_CASE_LAWS,
  mindMaps: TENANCY_MIND_MAPS,
  practiceModules: TENANCY_PRACTICE_MODULES,
  mainsQuestions: TENANCY_MAINS_QUESTIONS,
  revisionCheatsheet: TENANCY_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForTenancyModule
};

export const TenancyLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <SubjectLearningCentreView config={TENANCY_CONFIG} onBack={onBack} />
);

const FAMILY_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'family_law_learning_progress_v1',
  breadcrumb: 'Personal & Family Laws › Family Laws (Subject 13)',
  title: 'Family Laws Learning Centre — Hindu, Muslim, Christian, SMA, FCA, Maintenance & Succession Lab (100% In-App)',
  shortLabel: 'Family Laws',
  bareActLabel: 'Personal Law Provisions',
  statutoryLabel: 'Family Laws',
  revisionLeftTitle: 'Family Law Timelines, Cooling-Off & Appeal Clocks',
  revisionRightTitle: 'Overrulings, Succession Rules, Witness Inversions & Traps',
  partsTabLabel: '12 Statutes & Tracks',
  parts: FAMILY_STATUTE_CHAPTERS,
  applicabilityModes: [
    {
      id: 'fam-hindu',
      label: 'Hindu Law (HMA, HSA 2005, HMGA, HAMA)',
      badge: 'Hindu Quartet',
      guidance: 'Governs Hindus, Buddhists, Jains & Sikhs. Key pillars: HMA Sec. 11/12/13B (Amardeep Singh; Shilpa Sailesh Art. 142), TN Sec. 7-A Suyamariyathai, HSA Sec. 6 birthright daughter coparcenary (Vineeta Sharma overruled Prakash v. Phulavati), Sec. 14(1) Tulasamma, HMGA Sec. 6 (Githa Hariharan) & Sec. 8(3) voidable vs Sec. 11 void, HAMA 21-yr gap.',
      example: 'A Hindu father dies in 2002 leaving ₹36L coparcenary land, widow, 1 son & 1 daughter. Under Vineeta Sharma (2020), daughter gets ₹16L (4/9), son ₹16L (4/9), widow ₹4L (1/9).'
    },
    {
      id: 'fam-muslim',
      label: 'Muslim Personal Law (Sunni / Shia & 2019 Act)',
      badge: 'Muslim Law',
      guidance: 'Nikah civil contract (Abdul Kadir); Sahih/Fasid/Batil; Prompt vs Deferred Mehr & Widow’s Retention Right; Triple Talaq VOID & 3-yr Crime (Shayara Bano + MWPRMA 2019); Shamim Ara Talaq proof; Lifetime fair provision (Danial Latifi) + concurrent Sec. 144 BNSS (Mohd. Abdul Samad 2024); Sunni Aul/Radd vs Shia; Oral Hiba (Sec. 129 TPA).',
      example: 'Sunni woman leaves Husband (1/2) + 2 Full Sisters (2/3) = 7/6 > 1 → Doctrine of Aul reduces shares to 3/7 & 4/7.'
    },
    {
      id: 'fam-secular-maint',
      label: 'Secular & Maintenance (SMA, Christian, FCA, GWA & Rajnesh)',
      badge: 'Secular / Unified',
      guidance: 'SMA 1954 (30d notice, 3 witnesses, Sec. 21 ISA vs 21A HSA); Christian Divorce Act (2001 reforms); Family Courts Act (Sec. 9 conciliation, Sec. 13/14, 30d HC Div. Bench appeal overriding 90d HMA!); GWA (ABC v. State unwed mother); Rajnesh v. Neha (2021) Asset Disclosure Affidavit, Date of Application & Set-Off.',
      example: 'An appeal from a Family Court divorce decree MUST be filed in the High Court within 30 days u/s 19(3) FCA (not 90 days u/s 28 HMA!).'
    }
  ],
  explainers: FAMILY_EXPLAINERS,
  bareActProvisions: FAMILY_BARE_ACT_PROVISIONS,
  caseLaws: FAMILY_CASE_LAWS,
  mindMaps: FAMILY_MIND_MAPS,
  practiceModules: FAMILY_PRACTICE_MODULES,
  mainsQuestions: FAMILY_MAINS_QUESTIONS,
  revisionCheatsheet: FAMILY_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForFamilyModule
};

const FamilySuccessionLabPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'hindu' | 'muslim'>('hindu');
  const [estateValue, setEstateValue] = useState(3600000);
  const [isCoparcenary, setIsCoparcenary] = useState(true);
  const [deceasedGender, setDeceasedGender] = useState<'male' | 'female'>('male');
  const [hasSpouse, setHasSpouse] = useState(true);
  const [hasFather, setHasFather] = useState(false);
  const [hasMother, setHasMother] = useState(false);
  const [sons, setSons] = useState(1);
  const [daughters, setDaughters] = useState(1);

  const res =
    mode === 'hindu'
      ? computeHinduSuccession({ estateValue, isCoparcenary, hasSpouse, hasMother, sons, daughters })
      : computeMuslimSunniSuccession({ estateValue, deceasedGender, hasSpouse, hasFather, hasMother, sons, daughters });

  return (
    <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-mono uppercase text-[#6B21A8] font-bold">
            Interactive In-App Tool • HSA Sec. 6 (Vineeta Sharma) &amp; Sunni Hanafi (Aul / Radd)
          </div>
          <h3 className="font-serif text-base font-bold text-[#1A365D]">
            Family Law Succession Share Calculator Lab
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setOpen(v => !v)}
          className="px-3 py-1.5 rounded-xl bg-[#6B21A8] text-white text-xs font-semibold hover:bg-[#581C87]"
        >
          {open ? 'Hide Calculator' : 'Open Succession Calculator'}
        </button>
      </div>
      {open && (
        <div className="mt-3 pt-3 border-t border-[#E8E2DA] space-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('hindu')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${mode === 'hindu' ? 'bg-[#166534] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'}`}
            >
              Hindu (HSA Post-2005)
            </button>
            <button
              type="button"
              onClick={() => setMode('muslim')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${mode === 'muslim' ? 'bg-[#0C4A6E] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'}`}
            >
              Muslim (Sunni Hanafi • Aul/Radd)
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-[#4A5568]">Estate Value (₹)</span>
              <input
                type="number"
                value={estateValue}
                onChange={e => setEstateValue(Number(e.target.value) || 0)}
                className="px-2 py-1 rounded border border-[#E8E2DA]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-[#4A5568]">Sons</span>
              <input
                type="number"
                min={0}
                max={10}
                value={sons}
                onChange={e => setSons(Math.max(0, Number(e.target.value) || 0))}
                className="px-2 py-1 rounded border border-[#E8E2DA]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-[#4A5568]">Daughters</span>
              <input
                type="number"
                min={0}
                max={10}
                value={daughters}
                onChange={e => setDaughters(Math.max(0, Number(e.target.value) || 0))}
                className="px-2 py-1 rounded border border-[#E8E2DA]"
              />
            </label>
            {mode === 'hindu' ? (
              <label className="flex items-center gap-1.5 pt-4 font-semibold text-[#2D3748]">
                <input type="checkbox" checked={isCoparcenary} onChange={e => setIsCoparcenary(e.target.checked)} />
                Coparcenary (Sec. 6)
              </label>
            ) : (
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[#4A5568]">Deceased</span>
                <select
                  value={deceasedGender}
                  onChange={e => setDeceasedGender(e.target.value as 'male' | 'female')}
                  className="px-2 py-1 rounded border border-[#E8E2DA]"
                >
                  <option value="male">Male (Leaves Wife)</option>
                  <option value="female">Female (Leaves Husband)</option>
                </select>
              </label>
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-1.5 font-semibold text-[#2D3748]">
              <input type="checkbox" checked={hasSpouse} onChange={e => setHasSpouse(e.target.checked)} />
              Surviving Spouse
            </label>
            <label className="flex items-center gap-1.5 font-semibold text-[#2D3748]">
              <input type="checkbox" checked={hasMother} onChange={e => setHasMother(e.target.checked)} />
              Mother
            </label>
            {mode === 'muslim' && (
              <label className="flex items-center gap-1.5 font-semibold text-[#2D3748]">
                <input type="checkbox" checked={hasFather} onChange={e => setHasFather(e.target.checked)} />
                Father
              </label>
            )}
          </div>
          {res.valid ? (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
              <div className="font-semibold text-[#1A365D]">{res.doctrineApplied}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {res.shares.map((s, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-white border border-[#E8E2DA]">
                    <div className="flex justify-between font-bold text-[#1A365D]">
                      <span>{s.heir}</span>
                      <span className="text-[#166534]">₹{s.amount.toLocaleString('en-IN')} ({s.fraction})</span>
                    </div>
                    <div className="text-[11px] text-[#5F6368]">{s.basis}</div>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-[#4A5568]">{res.summary}</div>
            </div>
          ) : (
            <div className="text-xs text-[#C5221F]">{res.error}</div>
          )}
        </div>
      )}
    </div>
  );
};

export const FamilyLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <div className="space-y-4">
    <SubjectLearningCentreView config={FAMILY_CONFIG} onBack={onBack} />
    <FamilySuccessionLabPanel />
  </div>
);

const GK_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'gk_lc_v1',
  breadcrumb: 'General Knowledge & Current Affairs › Subject 14',
  title: 'General Knowledge & Current Affairs Learning Centre — History, Polity, Geography, Economy, Science, TN & Current Affairs (100% In-App)',
  shortLabel: 'GK & Current Affairs',
  bareActLabel: 'GK Domain Reference',
  statutoryLabel: 'GK & Current Affairs',
  revisionLeftTitle: 'Key Dates, Timelines & Constitutional Milestones',
  revisionRightTitle: 'High-Frequency GK Facts, TN Milestones & Traps',
  partsTabLabel: '14 GK Domains',
  explainers: GK_EXPLAINERS,
  parts: GK_CHAPTERS,
  bareActProvisions: GK_BARE_ACT_PROVISIONS,
  caseLaws: GK_CASE_LAWS,
  mindMaps: GK_MIND_MAPS,
  practiceModules: GK_PRACTICE_MODULES,
  mainsQuestions: GK_MAINS_QUESTIONS,
  revisionCheatsheet: GK_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForGkModule
};

const GkCurrentAffairsHubPanel: React.FC = () => {
  const [hubTab, setHubTab] = useState<'feed' | 'indices' | 'schemes' | 'days'>('feed');
  const [catFilter, setCatFilter] = useState<'All' | CurrentAffairsCategory>('All');
  const [yearFilter, setYearFilter] = useState<'All' | '2025' | '2024' | '2023'>('All');
  const [query, setQuery] = useState('');

  const filteredFeed = GK_CURRENT_AFFAIRS_FEED.filter(item => {
    if (catFilter !== 'All' && item.category !== catFilter) return false;
    if (yearFilter !== 'All' && item.periodTag !== yearFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.headline.toLowerCase().includes(q) ||
      item.shortExplanation.toLowerCase().includes(q) ||
      item.relatedSubject.toLowerCase().includes(q)
    );
  });

  const categories: ('All' | CurrentAffairsCategory)[] = [
    'All',
    'Legal & Judiciary',
    'Tamil Nadu',
    'National',
    'Economy',
    'Science & Tech',
    'Environment',
    'Schemes & Indices'
  ];

  return (
    <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-mono uppercase text-[#0E7490] font-bold">
            Interactive In-App Hub • Verified Dates &amp; Official Sources (Zero External Redirects)
          </div>
          <h3 className="font-serif text-base font-bold text-[#1A365D]">
            Current Affairs Feed, Global Indices, Schemes &amp; Important Days
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'feed', label: `Current Affairs (${GK_CURRENT_AFFAIRS_FEED.length})` },
            { id: 'indices', label: `Indices (${GK_REPORTS_INDICES.length})` },
            { id: 'schemes', label: `Schemes (${GK_GOVT_SCHEMES.length})` },
            { id: 'days', label: `Days (${GK_IMPORTANT_DAYS.length})` }
          ].map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setHubTab(t.id as 'feed' | 'indices' | 'schemes' | 'days')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                hubTab === t.id ? 'bg-[#0E7490] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {hubTab === 'feed' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search headline, judgment, or topic..."
              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-[#E8E2DA] text-xs"
            />
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value as 'All' | CurrentAffairsCategory)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={yearFilter}
              onChange={e => setYearFilter(e.target.value as 'All' | '2025' | '2024' | '2023')}
              className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
            >
              <option value="All">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {filteredFeed.map(item => (
              <div key={item.id} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] font-bold">{item.category}</span>
                  <span className="text-[#5F6368]">Event: {item.eventDate} • Checked: {item.lastCheckedDate}</span>
                </div>
                <div className="font-serif font-bold text-xs sm:text-sm text-[#1A365D]">{item.headline}</div>
                <p className="text-xs text-[#2D3748]">{item.shortExplanation}</p>
                <div className="text-[11px] text-[#166534] bg-[#E6F4EA] rounded-lg px-2 py-1">
                  <strong>Exam Relevance:</strong> {item.examRelevance}
                </div>
                <div className="flex flex-wrap items-center justify-between text-[10px] text-[#5F6368]">
                  <span>Source: {item.sourceName}</span>
                  <span className="font-semibold text-[#0E7490]">{item.verificationStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hubTab === 'indices' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {GK_REPORTS_INDICES.map(idx => (
            <div key={idx.name} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-1">
              <div className="font-serif font-bold text-[#1A365D]">{idx.name}</div>
              <div className="text-[11px] text-[#5F6368]">{idx.publisher} • Edition: <strong>{idx.edition}</strong></div>
              <div className="text-xs font-semibold text-[#0E7490]">India Position: {idx.indiaRank}</div>
              <div className="text-[11px] text-[#2D3748]">{idx.tnNote}</div>
            </div>
          ))}
        </div>
      )}

      {hubTab === 'schemes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {GK_GOVT_SCHEMES.map(sc => (
            <div key={sc.name} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif font-bold text-[#1A365D]">{sc.name}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sc.level === 'Tamil Nadu' ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#EFF6FF] text-[#1E40AF]'}`}>
                  {sc.level}
                </span>
              </div>
              <div className="text-[11px] text-[#5F6368]">{sc.ministry} • Launch: {sc.launchYear}</div>
              <div className="text-xs text-[#2D3748]">{sc.objective}</div>
              <div className="text-[11px] text-[#0E7490]"><strong>Key Feature:</strong> {sc.keyFeature}</div>
            </div>
          ))}
        </div>
      )}

      {hubTab === 'days' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
          {GK_IMPORTANT_DAYS.map(d => (
            <div key={d.date + d.name} className="p-2.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]">
              <div className="text-[10px] font-mono font-bold text-[#0E7490]">{d.date} • {d.category}</div>
              <div className="font-semibold text-[#1A365D] mt-0.5">{d.name}</div>
              <div className="text-[11px] text-[#4A5568] mt-0.5">{d.significance}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const GkLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <div className="space-y-4">
    <SubjectLearningCentreView config={GK_CONFIG} onBack={onBack} />
    <GkCurrentAffairsHubPanel />
  </div>
);

const REASONING_CONFIG: SubjectLearningCentreConfig = {
  storageKey: 'rea_lc_v1',
  breadcrumb: 'Reasoning & Mental Ability › Subject 15',
  title: 'Reasoning & Mental Ability Learning Centre — Verbal, Analytical, Quant, DI, Non-Verbal & 510 Verified MCQs (100% In-App)',
  shortLabel: 'Reasoning & Aptitude',
  bareActLabel: 'Formula & Rule Ref',
  statutoryLabel: 'Reasoning & Aptitude',
  revisionLeftTitle: 'Target Solving Speeds & Two-Pass Allocation',
  revisionRightTitle: 'High-Yield Formulas, Ratios & Exam Traps',
  partsTabLabel: '15 Syllabus Domains',
  explainers: REASONING_EXPLAINERS,
  parts: REASONING_CHAPTERS,
  bareActProvisions: REASONING_BARE_ACT_PROVISIONS,
  caseLaws: REASONING_CASE_LAWS,
  mindMaps: REASONING_MIND_MAPS,
  practiceModules: REASONING_PRACTICE_MODULES,
  mainsQuestions: REASONING_MAINS_QUESTIONS,
  revisionCheatsheet: REASONING_REVISION_CHEATSHEET,
  getQuestionsForModule: getQuestionsForReasoningModule
};

const ReasoningInteractiveLabPanel: React.FC = () => {
  const [labTab, setLabTab] = useState<'formulas' | 'svg' | 'weakness'>('formulas');
  const [formulaSearch, setFormulaSearch] = useState('');
  const [formulaCat, setFormulaCat] = useState<string>('All');
  const [cubeN, setCubeN] = useState<number>(4);
  const [clockH, setClockH] = useState<number>(4);
  const [clockM, setClockM] = useState<number>(30);
  const [weaknessTags, setWeaknessTags] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('rea_weakness_tags_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const toggleWeaknessTag = (tag: string) => {
    setWeaknessTags(prev => {
      const next = prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag];
      try {
        localStorage.setItem('rea_weakness_tags_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const categories = ['All', ...Array.from(new Set(REASONING_FORMULAS_LIBRARY.map(f => f.category)))];
  const filteredFormulas = REASONING_FORMULAS_LIBRARY.filter(f => {
    if (formulaCat !== 'All' && f.category !== formulaCat) return false;
    const q = formulaSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      f.title.toLowerCase().includes(q) ||
      f.formula.toLowerCase().includes(q) ||
      f.explanation.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    );
  });

  const rawAngle = Math.abs(30 * clockH - 5.5 * clockM);
  const smallAngle = Math.min(rawAngle, 360 - rawAngle);

  const errorChecklist = [
    'Misreading the question',
    'Incorrect pattern identification',
    'Wrong assumption',
    'Calculation mistakes',
    'Incorrect diagram',
    'Poor time management',
    'Guessing without elimination',
    'Failure to verify final answer'
  ];

  return (
    <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-mono uppercase text-[#1D4ED8] font-bold">
            Interactive In-App Lab • Searchable Formulas, Native SVG Spatial Visualizer &amp; Error Diagnostics
          </div>
          <h3 className="font-serif text-base font-bold text-[#1A365D]">
            Formula &amp; Shortcut Library, Non-Verbal SVG Lab &amp; Mental Ability Weakness Tracker
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'formulas', label: `Formula Library (${REASONING_FORMULAS_LIBRARY.length})` },
            { id: 'svg', label: 'Non-Verbal SVG & Calc Lab' },
            { id: 'weakness', label: `Weakness Analysis (${weaknessTags.length})` }
          ].map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setLabTab(t.id as 'formulas' | 'svg' | 'weakness')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                labTab === t.id ? 'bg-[#1D4ED8] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {labTab === 'formulas' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={formulaSearch}
              onChange={e => setFormulaSearch(e.target.value)}
              placeholder="Search formula (e.g., CI-SI, clock, alligation, nCr)..."
              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-[#E8E2DA] text-xs"
            />
            <select
              value={formulaCat}
              onChange={e => setFormulaCat(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {filteredFormulas.map(f => (
              <div key={f.id} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#1A365D]">{f.title}</span>
                  <span className="px-2 py-0.5 rounded bg-[#DBEAFE] text-[#1E40AF] text-[10px] font-mono font-bold">{f.category}</span>
                </div>
                <div className="font-mono text-[11px] bg-white border border-[#E8E2DA] rounded-lg px-2.5 py-1.5 font-bold text-[#166534]">
                  {f.formula}
                </div>
                <div className="text-[11px] text-[#5F6368]"><strong>Variables:</strong> {f.variables}</div>
                <div className="text-[11px] text-[#2D3748]">{f.explanation}</div>
                <div className="text-[11px] bg-[#E6F4EA] text-[#166534] rounded-lg px-2 py-1">
                  <strong>Worked Example:</strong> {f.workedExample}
                </div>
                <div className="text-[11px] text-[#991B1B]">
                  <strong>Common Mistake:</strong> {f.commonMistake}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {labTab === 'svg' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Native SVG Cube Net + Painted Cube Calculator */}
          <div className="p-3.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="font-serif font-bold text-[#1A365D]">Cube Net (Opposite Faces) &amp; N×N×N Cut Calculator</div>
              <label className="flex items-center gap-1.5 font-mono text-[11px]">
                <span>N =</span>
                <input
                  type="number"
                  min={2}
                  max={10}
                  value={cubeN}
                  onChange={e => setCubeN(Math.max(2, Math.min(10, Number(e.target.value) || 3)))}
                  className="w-12 px-1.5 py-0.5 rounded border border-[#E8E2DA] bg-white text-center"
                />
              </label>
            </div>
            <div className="flex items-center gap-4">
              <svg viewBox="0 0 120 150" className="w-28 h-32 shrink-0" aria-label="Standard Cube Unfolded Net">
                {[
                  { x: 40, y: 5, label: '1', fill: '#DBEAFE' },
                  { x: 5, y: 40, label: '5', fill: '#FEF3C7' },
                  { x: 40, y: 40, label: '2', fill: '#E6F4EA' },
                  { x: 75, y: 40, label: '6', fill: '#FEF3C7' },
                  { x: 40, y: 75, label: '3', fill: '#DBEAFE' },
                  { x: 40, y: 110, label: '4', fill: '#E6F4EA' }
                ].map(cell => (
                  <g key={cell.label}>
                    <rect x={cell.x} y={cell.y} width="32" height="32" rx="4" fill={cell.fill} stroke="#1A365D" strokeWidth="1.5" />
                    <text x={cell.x + 16} y={cell.y + 21} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1A365D">
                      {cell.label}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="space-y-1 text-[11px]">
                <div className="font-semibold text-[#1A365D]">Opposite Pairs: 1↔3 (Blue), 2↔4 (Green), 5↔6 (Gold)</div>
                <div>Total Unit Cubes (N³): <strong>{cubeN * cubeN * cubeN}</strong></div>
                <div>3-Face Painted (Corners): <strong>8</strong></div>
                <div>2-Face Painted (12(N−2)): <strong>{12 * (cubeN - 2)}</strong></div>
                <div>1-Face Painted (6(N−2)²): <strong>{6 * (cubeN - 2) * (cubeN - 2)}</strong></div>
                <div>0-Face Painted ((N−2)³): <strong>{(cubeN - 2) * (cubeN - 2) * (cubeN - 2)}</strong></div>
              </div>
            </div>
          </div>

          {/* Native SVG Clock Angle Visualizer */}
          <div className="p-3.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-serif font-bold text-[#1A365D]">Live Clock Angle Visualizer (|30H − 5.5M|)</div>
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={clockH}
                  onChange={e => setClockH(Math.max(1, Math.min(12, Number(e.target.value) || 12)))}
                  className="w-12 px-1.5 py-0.5 rounded border border-[#E8E2DA] bg-white text-center"
                />
                <span>:</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={clockM}
                  onChange={e => setClockM(Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
                  className="w-12 px-1.5 py-0.5 rounded border border-[#E8E2DA] bg-white text-center"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              {(() => {
                const hrDeg = (clockH % 12) * 30 + clockM * 0.5 - 90;
                const minDeg = clockM * 6 - 90;
                const rad = (d: number) => (d * Math.PI) / 180;
                return (
                  <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0" aria-label="Clock Hand Angle SVG">
                    <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#1A365D" strokeWidth="2.5" />
                    <line x1="60" y1="60" x2={60 + 28 * Math.cos(rad(hrDeg))} y2={60 + 28 * Math.sin(rad(hrDeg))} stroke="#1A365D" strokeWidth="4" strokeLinecap="round" />
                    <line x1="60" y1="60" x2={60 + 40 * Math.cos(rad(minDeg))} y2={60 + 40 * Math.sin(rad(minDeg))} stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="60" cy="60" r="3.5" fill="#C5221F" />
                  </svg>
                );
              })()}
              <div className="space-y-1 text-[11px]">
                <div>Time: <strong>{clockH}:{String(clockM).padStart(2, '0')}</strong></div>
                <div>Raw Formula |30({clockH}) − 5.5({clockM})| = <strong>{rawAngle}°</strong></div>
                <div className="text-[#166534] font-bold">Smaller Angle: {smallAngle}°</div>
                <div>Reflex Angle: {360 - smallAngle}°</div>
                <div>Mirror Image Time: <strong>{(11 - (clockH % 12) + (clockM === 0 ? 1 : 0)) || 12}:{String((60 - clockM) % 60).padStart(2, '0')}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {labTab === 'weakness' && (
        <div className="space-y-2.5 text-xs">
          <p className="text-[#4A5568]">
            Tag recurring mental-ability error patterns after timed tests. Performance classifications require sufficient attempts (≥20 questions) before labelling any topic as weak.
          </p>
          <div className="flex flex-wrap gap-2">
            {errorChecklist.map(err => {
              const active = weaknessTags.includes(err);
              return (
                <button
                  key={err}
                  type="button"
                  onClick={() => toggleWeaknessTag(err)}
                  className={`px-3 py-1.5 rounded-xl font-semibold border transition-colors ${
                    active ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]' : 'bg-[#FAF8F5] text-[#2D3748] border-[#E8E2DA] hover:bg-white'
                  }`}
                >
                  {active ? '✓ ' : '+ '}
                  {err}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const ReasoningLearningCentreView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <div className="space-y-4">
    <SubjectLearningCentreView config={REASONING_CONFIG} onBack={onBack} />
    <ReasoningInteractiveLabPanel />
  </div>
);

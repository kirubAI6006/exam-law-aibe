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
import {
  CPC_EXPLAINERS,
  CPC_BARE_ACT_PROVISIONS,
  CPC_CASE_LAWS,
  CPC_MIND_MAPS,
  CPC_PRACTICE_MODULES,
  CPC_MAINS_QUESTIONS,
  CPC_REVISION_CHEATSHEET
} from '../../data/cpc-learning-centre';
import {
  ExplainerPopupModal,
  BareActPopupModal,
  McqTestPopupModal,
  MindMapPopupModal,
  CaseLawPopupModal
} from './CpcModals';

interface CpcProgressState {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  bookmarkedProvisionIds: string[];
  recentActivity: { label: string; kind: string; id: string }[];
  attempts: Record<string, { correct: number; total: number; netScore: number }>;
}

const STORAGE_KEY = 'cpc_learning_progress_v1';

function loadProgress(): CpcProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as CpcProgressState;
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

type CpcSection =
  | 'concept-library'
  | 'bare-act'
  | 'explainers'
  | 'practice'
  | 'mind-maps'
  | 'case-laws'
  | 'mains'
  | 'revision';

interface CpcLearningCentreViewProps {
  onBack?: () => void;
}

export const CpcLearningCentreView: React.FC<CpcLearningCentreViewProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState<CpcSection>('concept-library');
  const [search, setSearch] = useState('');
  const [bareActCat, setBareActCat] = useState<'All' | 'Section' | 'Order' | 'Schedule'>('All');
  const [explainerKind, setExplainerKind] = useState<'all' | 'statutory' | 'concept'>('all');

  const [progress, setProgress] = useState<CpcProgressState>(loadProgress);

  // Active native in-app popup modals (only one open at a time; cross-links switch seamlessly)
  const [activeExplainerId, setActiveExplainerId] = useState<string | null>(null);
  const [activeBareActId, setActiveBareActId] = useState<string | null>(null);
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);
  const [activeMindMapId, setActiveMindMapId] = useState<string | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);

  const saveProgress = (updater: (prev: CpcProgressState) => CpcProgressState) => {
    setProgress(prev => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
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

  const closeAllModals = () => {
    setActiveExplainerId(null);
    setActiveBareActId(null);
    setActivePracticeId(null);
    setActiveMindMapId(null);
    setActiveCaseId(null);
  };

  const openExplainer = (id: string) => {
    const found = CPC_EXPLAINERS.find(e => e.id === id);
    if (!found) return;
    closeAllModals();
    setActiveExplainerId(found.id);
    recordActivity(found.title, 'explainer', found.id);
  };

  const openBareAct = (id: string) => {
    const found = CPC_BARE_ACT_PROVISIONS.find(b => b.id === id);
    if (!found) return;
    closeAllModals();
    setActiveBareActId(found.id);
    recordActivity(`${found.number}: ${found.heading}`, 'bare-act', found.id);
  };

  const openPractice = (id: string) => {
    const found = CPC_PRACTICE_MODULES.find(m => m.id === id);
    if (!found) return;
    closeAllModals();
    setActivePracticeId(found.id);
    recordActivity(found.title, 'practice', found.id);
  };

  const openMindMap = (id: string) => {
    const found = CPC_MIND_MAPS.find(m => m.id === id);
    if (!found) return;
    closeAllModals();
    setActiveMindMapId(found.id);
    recordActivity(found.title, 'mind-map', found.id);
  };

  const openCase = (id: string) => {
    const found = CPC_CASE_LAWS.find(c => c.id === id);
    if (!found) return;
    closeAllModals();
    setActiveCaseId(found.id);
    recordActivity(found.caseName, 'case-law', found.id);
  };

  // Dashboard stats
  const dashboardStats = useMemo(() => {
    const totalTopics = CPC_EXPLAINERS.length;
    const completed = progress.completedTopicIds.length;
    const pending = totalTopics - completed;
    const attemptValues = Object.values(progress.attempts);
    const totalMcqsAttempted = attemptValues.reduce((acc, a) => acc + a.total, 0);
    const totalMcqsCorrect = attemptValues.reduce((acc, a) => acc + a.correct, 0);
    const accuracy = totalMcqsAttempted > 0 ? Math.round((totalMcqsCorrect / totalMcqsAttempted) * 100) : 0;
    const avgScore =
      attemptValues.length > 0
        ? (attemptValues.reduce((acc, a) => acc + a.netScore, 0) / attemptValues.length).toFixed(1)
        : '0.0';
    const weakModules = Object.entries(progress.attempts)
      .filter(([, a]) => a.total > 0 && a.correct / a.total < 0.6)
      .map(([id]) => CPC_PRACTICE_MODULES.find(m => m.id === id)?.title || id);
    return {
      totalTopics,
      completed,
      pending,
      totalMcqsAttempted,
      accuracy,
      avgScore,
      weakModules,
      bookmarkedCount: progress.bookmarkedTopicIds.length + progress.bookmarkedProvisionIds.length
    };
  }, [progress]);

  const q = search.trim().toLowerCase();

  const filteredExplainers = useMemo(
    () =>
      CPC_EXPLAINERS.filter(e => {
        if (explainerKind !== 'all' && e.kind !== explainerKind) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.relevantProvision.toLowerCase().includes(q) ||
          e.shortDefinition.toLowerCase().includes(q)
        );
      }),
    [explainerKind, q]
  );

  const filteredBareAct = useMemo(
    () =>
      CPC_BARE_ACT_PROVISIONS.filter(b => {
        if (bareActCat !== 'All' && b.category !== bareActCat) return false;
        if (!q) return true;
        return (
          b.number.toLowerCase().includes(q) ||
          b.heading.toLowerCase().includes(q) ||
          b.statutoryText.toLowerCase().includes(q)
        );
      }),
    [bareActCat, q]
  );

  const filteredPractice = useMemo(
    () =>
      CPC_PRACTICE_MODULES.filter(
        m => !q || m.title.toLowerCase().includes(q) || m.cpcProvisions.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredMindMaps = useMemo(
    () =>
      CPC_MIND_MAPS.filter(
        m => !q || m.title.toLowerCase().includes(q) || m.cpcProvisions.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredCases = useMemo(
    () =>
      CPC_CASE_LAWS.filter(
        c =>
          !q ||
          c.caseName.toLowerCase().includes(q) ||
          c.citation.toLowerCase().includes(q) ||
          c.cpcProvisions.some(p => p.toLowerCase().includes(q)) ||
          c.ratioDecidendi.toLowerCase().includes(q)
      ),
    [q]
  );

  const activeExplainer = activeExplainerId ? CPC_EXPLAINERS.find(e => e.id === activeExplainerId) || null : null;
  const activeBareAct = activeBareActId ? CPC_BARE_ACT_PROVISIONS.find(b => b.id === activeBareActId) || null : null;
  const activePractice = activePracticeId ? CPC_PRACTICE_MODULES.find(m => m.id === activePracticeId) || null : null;
  const activeMindMap = activeMindMapId ? CPC_MIND_MAPS.find(m => m.id === activeMindMapId) || null : null;
  const activeCase = activeCaseId ? CPC_CASE_LAWS.find(c => c.id === activeCaseId) || null : null;

  return (
    <div className="space-y-4">
      {/* Header + CPC Student Dashboard */}
      <div className="bg-white border border-[#E8E2DA] border-t-4 border-t-[#166534] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#166534] font-bold">
              <span>Civil Law › Code of Civil Procedure, 1908 (CPC)</span>
            </div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1A365D] mt-0.5">
              CPC Learning Centre (100% In-App Native Popups)
            </h1>
            <p className="text-xs text-[#5F6368] mt-1">
              35 Original Explainers • 29 Verified Bare Act Provisions • 30 Timed Practice Modules • 17 Interactive Mind Maps • 16 Supreme Court Judgments • Zero external redirects.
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

        {/* CPC Student Dashboard Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-[#E6F4EA]/70 border border-[#166534]/20">
            <div className="text-sm font-mono font-bold text-[#166534]">
              {dashboardStats.completed}/{dashboardStats.totalTopics}
            </div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Topics Done</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{dashboardStats.pending}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Pending</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{dashboardStats.totalMcqsAttempted}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">MCQs Tried</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#166534]">{dashboardStats.accuracy}%</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Accuracy</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
            <div className="text-sm font-mono font-bold text-[#1A365D]">{dashboardStats.avgScore}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Avg Score</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FEF7E0]/70 border border-[#F59E0B]/30">
            <div className="text-sm font-mono font-bold text-[#92400E]">{dashboardStats.bookmarkedCount}</div>
            <div className="text-[10px] font-mono uppercase text-[#5F6368]">Bookmarked</div>
          </div>
        </div>

        {/* Recent Activity & Weak Topics */}
        {(progress.recentActivity.length > 0 || dashboardStats.weakModules.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] pt-1">
            {progress.recentActivity.slice(0, 3).map(act => (
              <button
                key={`${act.kind}-${act.id}`}
                type="button"
                onClick={() => {
                  if (act.kind === 'explainer') openExplainer(act.id);
                  else if (act.kind === 'bare-act') openBareAct(act.id);
                  else if (act.kind === 'practice') openPractice(act.id);
                  else if (act.kind === 'mind-map') openMindMap(act.id);
                  else if (act.kind === 'case-law') openCase(act.id);
                }}
                className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:border-[#166534]"
              >
                Recent: {act.label}
              </button>
            ))}
            {dashboardStats.weakModules.slice(0, 2).map(w => (
              <span
                key={w}
                className="px-2.5 py-1 rounded-lg bg-[#FCE8EF] text-[#C70234] font-semibold"
              >
                Revise Weak Topic: {w}
              </span>
            ))}
          </div>
        )}

        {/* 8-Section Navigation Bar */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#F0ECE6]">
          {(
            [
              { id: 'concept-library', label: 'Concept Library (35)', icon: Layers },
              { id: 'bare-act', label: `Bare Act (${CPC_BARE_ACT_PROVISIONS.length})`, icon: Scale },
              { id: 'explainers', label: 'Explainer Centre', icon: BookOpen },
              { id: 'practice', label: `Practice Centre (${CPC_PRACTICE_MODULES.length})`, icon: Play },
              { id: 'mind-maps', label: `Mind Maps (${CPC_MIND_MAPS.length})`, icon: Network },
              { id: 'case-laws', label: `Case Laws (${CPC_CASE_LAWS.length})`, icon: Gavel },
              { id: 'mains', label: `Mains Prep (${CPC_MAINS_QUESTIONS.length})`, icon: PenTool },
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
                  active
                    ? 'bg-[#166534] text-white'
                    : 'bg-[#FAF8F5] text-[#1A365D] border border-[#E8E2DA] hover:bg-[#F0ECE6]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared In-Section Search Bar */}
      {activeSection !== 'mains' && activeSection !== 'revision' && (
        <div className="bg-white border border-[#E8E2DA] rounded-xl p-3 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search CPC sections, orders, topics, doctrines, or case laws..."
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
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize ${
                    explainerKind === k
                      ? 'bg-[#166534] text-white'
                      : 'bg-[#FAF8F5] border border-[#E8E2DA] text-[#4A5568]'
                  }`}
                >
                  {k === 'all' ? 'All (35)' : k === 'statutory' ? 'Statutory (10)' : 'Concepts (25)'}
                </button>
              ))}
            </div>
          )}
          {activeSection === 'bare-act' && (
            <div className="flex items-center gap-1">
              {(['All', 'Section', 'Order', 'Schedule'] as const).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBareActCat(cat)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    bareActCat === cat
                      ? 'bg-[#166534] text-white'
                      : 'bg-[#FAF8F5] border border-[#E8E2DA] text-[#4A5568]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 1 & 3: CONCEPT LIBRARY & EXPLAINER CENTRE */}
      {(activeSection === 'concept-library' || activeSection === 'explainers') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredExplainers.map(exp => {
            const done = progress.completedTopicIds.includes(exp.id);
            const saved = progress.bookmarkedTopicIds.includes(exp.id);
            return (
              <div
                key={exp.id}
                className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5 hover:border-[#166534]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold">
                      {exp.kind === 'statutory' ? 'Statutory' : 'Concept'}
                    </span>
                    <div className="flex items-center gap-1">
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />}
                      {saved && <Bookmark className="w-3.5 h-3.5 text-[#C05621] fill-[#C05621]" />}
                    </div>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#1A365D]">{exp.title}</h3>
                  <div className="text-[10px] font-mono text-[#5F6368] mt-0.5">{exp.relevantProvision}</div>
                  <p className="text-xs text-[#4A5568] mt-1.5 line-clamp-2">{exp.shortDefinition}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
                  <button
                    type="button"
                    onClick={() => openExplainer(exp.id)}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#166534] text-white"
                  >
                    Open Explainer
                  </button>
                  {exp.relatedPracticeTopicId && (
                    <button
                      type="button"
                      onClick={() => openPractice(exp.relatedPracticeTopicId!)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]"
                    >
                      MCQs
                    </button>
                  )}
                  {exp.relatedMindMapId && (
                    <button
                      type="button"
                      onClick={() => openMindMap(exp.relatedMindMapId!)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]"
                    >
                      Mind Map
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SECTION 2: BARE ACT NAVIGATOR */}
      {activeSection === 'bare-act' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredBareAct.map(prov => {
            const saved = progress.bookmarkedProvisionIds.includes(prov.id);
            return (
              <button
                key={prov.id}
                type="button"
                onClick={() => openBareAct(prov.id)}
                className="text-left bg-white border border-[#E8E2DA] rounded-xl p-4 hover:border-[#166534] transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#166534]">{prov.number}</span>
                  <div className="flex items-center gap-1">
                    {saved && <Bookmark className="w-3.5 h-3.5 text-[#C05621] fill-[#C05621]" />}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] text-[#5F6368]">
                      {prov.category}
                    </span>
                  </div>
                </div>
                <div className="font-serif font-bold text-sm text-[#1A365D]">{prov.heading}</div>
                <p className="text-xs text-[#4A5568] line-clamp-2">{prov.statutoryText}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* SECTION 4: PRACTICE CENTRE (30 TOPIC MODULES) */}
      {activeSection === 'practice' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredPractice.map((mod, idx) => {
            const last = progress.attempts[mod.id];
            return (
              <div
                key={mod.id}
                className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#5F6368]">
                    <span>Module #{idx + 1} • 20 Qs • 20 min</span>
                    {last && (
                      <span className="text-[#166534] font-bold">
                        Last: {last.netScore}/{last.total}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-1">{mod.title}</h3>
                  <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">{mod.cpcProvisions}</div>
                </div>
                <div className="flex items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
                  <button
                    type="button"
                    onClick={() => openPractice(mod.id)}
                    className="flex-1 py-1.5 rounded-lg text-xs font-semibold bg-[#166534] text-white hover:bg-[#14532D] flex items-center justify-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start In-App Test</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openExplainer(mod.relatedExplainerId)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]"
                  >
                    Notes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SECTION 5: MIND MAP CENTRE (17 MIND MAPS) */}
      {activeSection === 'mind-maps' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredMindMaps.map((mm, idx) => (
            <div
              key={mm.id}
              className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-2.5"
            >
              <div>
                <span className="text-[10px] font-mono uppercase text-[#166534] font-bold">
                  Mind Map #{idx + 1}
                </span>
                <h3 className="font-serif font-bold text-sm text-[#1A365D] mt-0.5">{mm.title}</h3>
                <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">{mm.cpcProvisions}</div>
                <p className="text-xs text-[#4A5568] mt-1.5 line-clamp-2">{mm.revisionNotes[0]}</p>
              </div>
              <button
                type="button"
                onClick={() => openMindMap(mm.id)}
                className="w-full py-2 rounded-lg text-xs font-semibold bg-[#166534] text-white hover:bg-[#14532D] flex items-center justify-center gap-1.5"
              >
                <Network className="w-3.5 h-3.5" />
                <span>Open Interactive Map</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 6: CASE LAW LIBRARY (16 VERIFIED SC JUDGMENTS) */}
      {activeSection === 'case-laws' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredCases.map(c => (
            <button
              key={c.id}
              type="button"
              onClick={() => openCase(c.id)}
              className="text-left bg-white border border-[#E8E2DA] rounded-xl p-4 hover:border-[#166534] transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold">
                  {c.citation}
                </span>
                <span className="text-[10px] font-mono text-[#718096]">{c.judgmentDate}</span>
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1A365D]">{c.caseName}</h3>
              <p className="text-xs text-[#4A5568] line-clamp-2">{c.ratioDecidendi}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {c.cpcProvisions.map(p => (
                  <span
                    key={p}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* SECTION 7: MAINS PREPARATION */}
      {activeSection === 'mains' && (
        <div className="space-y-3">
          {CPC_MAINS_QUESTIONS.map((mq, idx) => (
            <div key={mq.id} className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#166534]">
                  Mains Problem #{idx + 1} • {mq.marks} Marks
                </span>
                <button
                  type="button"
                  onClick={() => openExplainer(mq.relatedExplainerId)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#E6F4EA] text-[#166534]"
                >
                  Open Related Explainer
                </button>
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1A365D]">{mq.title}</h3>
              <p className="text-xs sm:text-sm text-[#2D3748] bg-[#FAF8F5] p-3 rounded-lg border border-[#E8E2DA]">
                {mq.question}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Issue Framing</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-[#4A5568]">
                    {mq.issueFraming.map((iss, i) => (
                      <li key={i}>{iss}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-mono font-bold uppercase text-[#166534] block mb-1">Model Answer Points</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-[#2D3748]">
                    {mq.modelPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="text-[11px] font-mono text-[#5F6368] pt-1 border-t border-[#F0ECE6]">
                Cases: {mq.leadingCases.join(' • ')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 8: REVISION CENTRE */}
      {activeSection === 'revision' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-2">
            <h3 className="font-serif font-bold text-sm text-[#1A365D] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#166534]" />
              <span>CPC High-Frequency Timelines Cheat Sheet</span>
            </h3>
            <div className="divide-y divide-[#F0ECE6] text-xs">
              {CPC_REVISION_CHEATSHEET.timelines.map((t, i) => (
                <div key={i} className="py-2 flex items-center justify-between gap-3">
                  <span className="font-medium text-[#1A365D]">{t.item}</span>
                  <span className="font-mono text-[#166534] font-semibold text-right">{t.limit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E8E2DA] rounded-xl p-4 space-y-3">
            <h3 className="font-serif font-bold text-sm text-[#1A365D]">
              CPC Pecuniary Thresholds &amp; Caps
            </h3>
            <div className="divide-y divide-[#F0ECE6] text-xs">
              {CPC_REVISION_CHEATSHEET.pecuniaryCaps.map((p, i) => (
                <div key={i} className="py-2 flex items-center justify-between gap-3">
                  <span className="font-medium text-[#1A365D]">{p.provision}</span>
                  <span className="font-mono text-[#92400E] font-semibold text-right">{p.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== NATIVE IN-APP POPUP MODALS ==================== */}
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
          onClose={closeAllModals}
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
          onClose={closeAllModals}
        />
      )}

      {activePractice && (
        <McqTestPopupModal
          module={activePractice}
          onCompleteAttempt={(modId, correct, total, netScore) =>
            saveProgress(prev => ({
              ...prev,
              attempts: { ...prev.attempts, [modId]: { correct, total, netScore } }
            }))
          }
          onOpenExplainerById={openExplainer}
          onClose={closeAllModals}
        />
      )}

      {activeMindMap && (
        <MindMapPopupModal
          mindMap={activeMindMap}
          onOpenExplainerById={openExplainer}
          onOpenPracticeById={openPractice}
          onClose={closeAllModals}
        />
      )}

      {activeCase && <CaseLawPopupModal caseLaw={activeCase} onClose={closeAllModals} />}
    </div>
  );
};

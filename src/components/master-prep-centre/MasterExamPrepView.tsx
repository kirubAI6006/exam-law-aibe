import React, { useMemo, useState } from 'react';
import type { MockQuestionCount } from '../../types';
import {
  computeMasterAnalytics,
  getAdminConfig,
  type MasterSubjectMeta,
  type ReadinessBand
} from '../../services/masterPrepService';
import { CpcLearningCentreView } from '../cpc-learning-centre/CpcLearningCentreView';
import {
  ConstitutionLearningCentreView,
  EvidenceLearningCentreView,
  ContractLearningCentreView,
  TpaLearningCentreView,
  SraLearningCentreView,
  LimitationLearningCentreView,
  NiActLearningCentreView,
  BnsLearningCentreView,
  BnssLearningCentreView,
  CmaLearningCentreView,
  TenancyLearningCentreView,
  FamilyLearningCentreView,
  GkLearningCentreView
} from '../cpc-learning-centre/SubjectLearningCentreView';
import { MasterMainsAndLabTab } from './MasterMainsAndLabTab';
import { MasterPyqAndRevisionTab } from './MasterPyqAndRevisionTab';
import { MasterPlannerMistakesAdminTab } from './MasterPlannerMistakesAdminTab';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  PenTool,
  Play,
  Scale,
  ShieldCheck,
  AlertTriangle,
  Calendar,
  BarChart2
} from 'lucide-react';

interface MasterExamPrepViewProps {
  onStartMockTest: (count?: MockQuestionCount, selectedSubjectIds?: string[]) => void;
  onStartExam: (examId: string) => void;
  onPracticeSubject: (subjectId: string, limit?: number) => void;
  onRetryMistakes: () => void;
  onOpenVisualSubject: (visualSubjectId: string) => void;
}

type MasterTab = 'dashboard' | 'prelims' | 'mains' | 'pyq' | 'revision' | 'planner' | 'admin';

function readinessBadgeClass(band: ReadinessBand): string {
  switch (band) {
    case 'Strong':
      return 'bg-[#166534] text-white';
    case 'Good':
      return 'bg-[#E6F4EA] text-[#166534]';
    case 'Moderate':
      return 'bg-[#EFF6FF] text-[#1E40AF]';
    case 'High Priority':
      return 'bg-[#FEF3C7] text-[#92400E]';
    case 'Critical':
      return 'bg-[#FEE2E2] text-[#991B1B]';
    default:
      return 'bg-[#F3F4F6] text-[#4B5563]';
  }
}

export const MasterExamPrepView: React.FC<MasterExamPrepViewProps> = ({
  onStartMockTest,
  onStartExam,
  onPracticeSubject,
  onRetryMistakes,
  onOpenVisualSubject
}) => {
  const [activeTab, setActiveTab] = useState<MasterTab>('dashboard');
  const [activeCentre, setActiveCentre] = useState<MasterSubjectMeta['centreKey'] | 'none'>('none');
  const [refreshTick, setRefreshTick] = useState(0);
  const [customCount, setCustomCount] = useState<MockQuestionCount>(25);
  const [customSubjectIds, setCustomSubjectIds] = useState<string[]>([]);

  const toggleCustomSubject = (id: string) => {
    setCustomSubjectIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const analytics = useMemo(() => {
    void refreshTick;
    void activeTab;
    void activeCentre;
    return computeMasterAnalytics();
  }, [refreshTick, activeTab, activeCentre]);
  const adminCfg = useMemo(() => {
    void refreshTick;
    void activeTab;
    return getAdminConfig();
  }, [refreshTick, activeTab]);

  const civilSubjectIds = useMemo(
    () => analytics.subjectRows.filter(r => r.meta.group === 'Civil').map(r => r.meta.subjectId),
    [analytics.subjectRows]
  );
  const criminalSubjectIds = useMemo(
    () => analytics.subjectRows.filter(r => r.meta.group === 'Criminal').map(r => r.meta.subjectId),
    [analytics.subjectRows]
  );

  // Embedded native subject centre views (Subjects 01–14) — zero external navigation
  if (activeCentre !== 'none' && activeCentre !== 'visual-reasoning') {
    const back = () => {
      setActiveCentre('none');
      setRefreshTick(t => t + 1);
    };
    const centreMap: Record<Exclude<MasterSubjectMeta['centreKey'], 'visual-reasoning'>, React.ReactNode> = {
      cpc: <CpcLearningCentreView onBack={back} />,
      constitution: <ConstitutionLearningCentreView onBack={back} />,
      evidence: <EvidenceLearningCentreView onBack={back} />,
      contract: <ContractLearningCentreView onBack={back} />,
      tpa: <TpaLearningCentreView onBack={back} />,
      sra: <SraLearningCentreView onBack={back} />,
      limitation: <LimitationLearningCentreView onBack={back} />,
      'ni-act': <NiActLearningCentreView onBack={back} />,
      bns: <BnsLearningCentreView onBack={back} />,
      bnss: <BnssLearningCentreView onBack={back} />,
      cma: <CmaLearningCentreView onBack={back} />,
      tenancy: <TenancyLearningCentreView onBack={back} />,
      family: <FamilyLearningCentreView onBack={back} />,
      gk: <GkLearningCentreView onBack={back} />
    };
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        {centreMap[activeCentre]}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 space-y-4">
      {/* Unified Header */}
      <div className="bg-white border border-[#E8E2DA] border-t-4 border-t-[#166534] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#166534] font-bold">
              Master Examination Preparation Centre • All 15 Subjects Integrated • 100% In-App
            </div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1A365D]">
              Tamil Nadu Civil Judge Examination 2027
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] mt-0.5">
              Unified Prelims, Mains Answer-Writing Lab, PYQ Trend Engine, Bare Act &amp; Case-Law Revision, Adaptive Study Planner, Mistake Notebook &amp; Current Affairs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-xl text-xs font-bold ${readinessBadgeClass(analytics.prelimsReadiness)}`}>
              Prelims: {analytics.prelimsReadiness}
            </span>
            <span className={`px-3 py-1 rounded-xl text-xs font-bold ${readinessBadgeClass(analytics.mainsReadiness)}`}>
              Mains: {analytics.mainsReadiness}
            </span>
            <button
              type="button"
              onClick={() => onStartMockTest(100)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Start Full Mock (100 Qs)</span>
            </button>
          </div>
        </div>

        {/* Navigation Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E8E2DA]">
          {[
            { id: 'dashboard', label: '15-Subject Dashboard', icon: Layers },
            { id: 'prelims', label: 'Prelims & Mock Engine', icon: ClipboardCheck },
            { id: 'mains', label: 'Mains & Writing Lab', icon: PenTool },
            { id: 'pyq', label: 'PYQ Library & Trends', icon: BarChart2 },
            { id: 'revision', label: 'Bare Acts & Case Laws', icon: Scale },
            { id: 'planner', label: 'Planner, Mistakes & CA', icon: Calendar },
            { id: 'admin', label: 'Admin Control Centre', icon: ShieldCheck }
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as MasterTab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#1A365D] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA] hover:bg-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: UNIFIED DASHBOARD & 15 SUBJECTS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-4">
          {/* Real Student KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { label: 'Overall Preparation', value: `${analytics.overallPreparationPct}%`, sub: 'Real progress' },
              { label: 'Subjects Active', value: `${analytics.subjectCompletionPct}%`, sub: 'Across 15 subjects' },
              { label: 'Questions Attempted', value: `${analytics.totalQuestionsAttempted}`, sub: `${analytics.totalCompletedTests} tests completed` },
              { label: 'Overall Accuracy', value: analytics.overallAccuracyPct !== null ? `${analytics.overallAccuracyPct}%` : '—', sub: analytics.isConsistent ? 'Consistent data' : 'Need ≥2 tests / 20 Qs' },
              { label: 'Avg Test Score', value: analytics.averageTestScorePct !== null ? `${analytics.averageTestScorePct}%` : '—', sub: 'Completed mocks' },
              { label: 'Mains & Revision', value: `${analytics.mainsEvaluatedCount} / ${analytics.revisionCompletedItems}`, sub: 'Evaluated / Topics' }
            ].map(kpi => (
              <div key={kpi.label} className="bg-white border border-[#E8E2DA] rounded-xl p-3">
                <div className="text-[10px] font-mono uppercase text-[#5F6368]">{kpi.label}</div>
                <div className="font-serif text-xl font-bold text-[#1A365D] mt-0.5">{kpi.value}</div>
                <div className="text-[10px] text-[#718096]">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl p-2.5 text-[11px] text-[#4A5568] flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Readiness Scale (Preparation Indicator — Not Official TNPSC Standard):</strong>{' '}
              Critical (&lt;40%) • High Priority (40–59%) • Moderate (60–74%) • Good (75–89%) • Strong (≥90%).
            </span>
            {!analytics.isConsistent && (
              <span className="font-semibold text-[#92400E]">
                Consistency Guard Active: Attempt at least 2 full/sectional tests (20+ Qs) for reliable readiness classification.
              </span>
            )}
          </div>

          {/* 15 Integrated Subject Cards */}
          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-base font-bold text-[#1A365D]">
                All 15 Integrated Tamil Nadu Civil Judge Subjects
              </h2>
              <span className="text-xs text-[#5F6368]">
                Weak Subjects: <strong>{analytics.weakSubjects.length}</strong> • Pending Subjects: <strong>{analytics.pendingSubjects.length}</strong>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {analytics.subjectRows.map(row => (
                <div key={row.meta.subjectId} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] flex flex-col justify-between gap-2.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                      <span className="font-bold text-[#166534]">#{String(row.meta.number).padStart(2, '0')} • {row.meta.group}</span>
                      <span className={`px-2 py-0.5 rounded font-bold ${readinessBadgeClass(row.readiness)}`}>
                        {row.accuracyPct !== null ? `${row.accuracyPct}% • ${row.readiness}` : 'Not Started'}
                      </span>
                    </div>
                    <div className="font-serif font-bold text-sm text-[#1A365D]">{row.meta.title}</div>
                    <div className="text-[11px] text-[#5F6368]">{row.meta.lawStatusNote}</div>
                    <div className="flex flex-wrap gap-2 text-[10px] font-mono text-[#4A5568] pt-1">
                      <span>MCQs: {row.attemptedQuestions}/{row.totalBankMcqs}</span>
                      <span>• Explainers: {row.completedExplainers}</span>
                      <span>• Mains: {row.mainsDraftsSubmitted}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        row.meta.centreKey === 'visual-reasoning'
                          ? onOpenVisualSubject('reasoning')
                          : setActiveCentre(row.meta.centreKey)
                      }
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#1A365D] text-white text-xs font-semibold hover:bg-[#2A4A7F] flex items-center justify-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{row.meta.centreKey === 'visual-reasoning' ? 'Open Visual Module' : 'Learning Centre'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onPracticeSubject(row.meta.subjectId, 20)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Practice</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRELIMS & INTEGRATED MOCK ENGINE */}
      {activeTab === 'prelims' && (
        <div className="space-y-4">
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#92400E]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Official TNPSC Notification Notice:</strong> {adminCfg.notificationNote} (Status: <strong>{adminCfg.notificationVerifiedDate}</strong> • Negative Marking: <strong>{adminCfg.negativeMarkingEnabled ? `-${adminCfg.negativeMarkValue}` : 'Disabled'}</strong>).
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { title: 'Full Prelims Mock', desc: `${adminCfg.prelimsQuestions} randomised Qs • Timer • Review marking.`, count: 100 as MockQuestionCount, subjects: undefined, badge: 'Full Simulation' },
              { title: 'Civil Law Mock', desc: '50 Qs across CPC, Constitution, Contract, TPA, SRA, Limitation, TN Tenancy & Family.', count: 50 as MockQuestionCount, subjects: civilSubjectIds, badge: 'Civil Track' },
              { title: 'Criminal Law Mock', desc: '50 Qs across Evidence/BSA, NI Act, IPC/BNS, CrPC/BNSS & Minor Acts.', count: 50 as MockQuestionCount, subjects: criminalSubjectIds, badge: 'Criminal Track' },
              { title: 'Mixed-Subject Mock', desc: '50 mixed Qs across Civil, Criminal & General Aptitude.', count: 50 as MockQuestionCount, subjects: undefined, badge: 'Mixed Subjects' },
              { title: 'Rapid Timed Sprint', desc: '25 Qs for speed, accuracy & negative-marking discipline.', count: 25 as MockQuestionCount, subjects: undefined, badge: 'Timed Practice' }
            ].map(m => (
              <div key={m.title} className="bg-white border border-[#E8E2DA] rounded-2xl p-3.5 flex flex-col justify-between gap-2.5">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534]">{m.badge}</span>
                  <h3 className="font-serif text-sm font-bold text-[#1A365D] mt-1">{m.title}</h3>
                  <p className="text-[11px] text-[#4A5568] mt-1">{m.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartMockTest(m.count, m.subjects)}
                  className="w-full py-1.5 rounded-xl bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Start ({m.count} Qs)</span>
                </button>
              </div>
            ))}
          </div>

          {/* Custom Multi-Subject Examination Builder */}
          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#1A365D]">Custom Multi-Subject Mock Builder</h3>
                <p className="text-[11px] text-[#5F6368]">Pick any combination of the 15 subjects + test size ({customCount} Qs).</p>
              </div>
              <button
                type="button"
                disabled={customSubjectIds.length === 0}
                onClick={() => onStartMockTest(customCount, customSubjectIds)}
                className="px-3 py-1.5 rounded-xl bg-[#1A365D] text-white text-xs font-semibold hover:bg-[#2A4A7F] disabled:opacity-40"
              >
                Launch Custom Test ({customSubjectIds.length} Subjects • {customCount} Qs)
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {analytics.subjectRows.map(row => {
                const picked = customSubjectIds.includes(row.meta.subjectId);
                return (
                  <button
                    key={row.meta.subjectId}
                    type="button"
                    onClick={() => toggleCustomSubject(row.meta.subjectId)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                      picked
                        ? 'bg-[#166534] text-white border-[#166534]'
                        : 'bg-[#FAF8F5] text-[#2D3748] border-[#E8E2DA] hover:bg-white'
                    }`}
                  >
                    {row.meta.number}. {row.meta.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-bold text-[#1A365D]">
                Subject-Wise Prelims Practice (Select Test Size)
              </h3>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[#5F6368]">Questions:</span>
                {([10, 20, 25, 50, 100] as MockQuestionCount[]).map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCustomCount(n)}
                    className={`px-2.5 py-1 rounded-lg font-mono font-semibold ${
                      customCount === n ? 'bg-[#1A365D] text-white' : 'bg-[#FAF8F5] border border-[#E8E2DA] text-[#2D3748]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {analytics.subjectRows.map(row => (
                <button
                  key={row.meta.subjectId}
                  type="button"
                  onClick={() => onPracticeSubject(row.meta.subjectId, customCount)}
                  className="p-2.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:bg-[#E6F4EA] hover:border-[#166534] text-left flex items-center justify-between gap-2 text-xs transition-colors"
                >
                  <div>
                    <div className="font-semibold text-[#1A365D]">{row.meta.number}. {row.meta.shortTitle}</div>
                    <div className="text-[10px] font-mono text-[#5F6368]">{row.totalBankMcqs} Bank MCQs • {row.readiness}</div>
                  </div>
                  <Award className="w-4 h-4 text-[#166534] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MAINS & ANSWER-WRITING LAB */}
      {activeTab === 'mains' && (
        <MasterMainsAndLabTab onDataChanged={() => setRefreshTick(t => t + 1)} />
      )}

      {/* TAB 4: PYQ LIBRARY & TRENDS */}
      {activeTab === 'pyq' && (
        <MasterPyqAndRevisionTab mode="pyq" onStartExam={onStartExam} />
      )}

      {/* TAB 5: BARE ACT & CASE-LAW REVISION */}
      {activeTab === 'revision' && (
        <MasterPyqAndRevisionTab mode="revision" />
      )}

      {/* TAB 6: STUDY PLANNER, MISTAKES & CURRENT AFFAIRS */}
      {activeTab === 'planner' && (
        <MasterPlannerMistakesAdminTab
          mode="student"
          analytics={analytics}
          onRetryMistakes={onRetryMistakes}
          onPracticeSubject={onPracticeSubject}
        />
      )}

      {/* TAB 7: ADMINISTRATOR CONTROL CENTRE */}
      {activeTab === 'admin' && (
        <MasterPlannerMistakesAdminTab mode="admin" analytics={analytics} />
      )}

      <div className="text-[11px] text-[#718096] flex items-center justify-center gap-1.5 pt-2">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />
        <span>All 15 subjects, Bare Acts, Case Laws, Mains rubrics, and Current Affairs open natively inside the application.</span>
      </div>
    </div>
  );
};

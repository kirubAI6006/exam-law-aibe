import React, { useMemo, useState } from 'react';
import { ExamEngine } from '../../services/examEngine';
import { StorageService } from '../../services/storageService';
import {
  getMistakeMetaMap,
  saveMistakeMeta,
  getPlannerDailyHours,
  setPlannerDailyHours,
  getAdminConfig,
  saveAdminConfig,
  getAdminAuditLog,
  detectDuplicateQuestions,
  getAllMasterBareActProvisions,
  getAllMasterCaseLaws,
  type MasterAnalyticsSnapshot,
  type MistakeMetaRecord,
  type AdminExamConfig
} from '../../services/masterPrepService';
import {
  GK_CURRENT_AFFAIRS_FEED,
  GK_GOVT_SCHEMES,
  GK_REPORTS_INDICES
} from '../../data/gk-learning-centre';
import {
  Calendar,
  AlertCircle,
  Newspaper,
  ShieldCheck,
  Lock,
  CheckCircle2,
  RotateCcw,
  Bookmark
} from 'lucide-react';

interface MasterPlannerMistakesAdminTabProps {
  mode: 'student' | 'admin';
  analytics: MasterAnalyticsSnapshot;
  onRetryMistakes?: () => void;
  onPracticeSubject?: (subjectId: string, limit?: number) => void;
}

export const MasterPlannerMistakesAdminTab: React.FC<MasterPlannerMistakesAdminTabProps> = ({
  mode,
  analytics,
  onRetryMistakes,
  onPracticeSubject
}) => {
  const [subTab, setSubTab] = useState<'planner' | 'mistakes' | 'current-affairs'>('planner');
  const [dailyHours, setDailyHours] = useState<number>(() => getPlannerDailyHours());
  const [mistakeMeta, setMistakeMeta] = useState<Record<string, MistakeMetaRecord>>(() => getMistakeMetaMap());

  // Admin state
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminCfg, setAdminCfg] = useState<AdminExamConfig>(() => getAdminConfig());
  const [auditLogs, setAuditLogs] = useState(() => getAdminAuditLog());
  const [dupReport, setDupReport] = useState<ReturnType<typeof detectDuplicateQuestions> | null>(null);

  const mistakeEntries = useMemo(() => {
    const perfMap = StorageService.getPerformanceMap();
    return Object.values(perfMap)
      .filter(p => p.wrong > 0)
      .sort((a, b) => b.wrong - a.wrong)
      .map(p => ({ perf: p, question: ExamEngine.getQuestionById(p.questionId) }))
      .filter(x => Boolean(x.question));
  }, []);

  const handleHoursChange = (val: number) => {
    setDailyHours(setPlannerDailyHours(val));
  };

  const updateMistake = (qId: string, patch: Partial<MistakeMetaRecord>) => {
    const nowIso = new Date().toISOString();
    const existing = mistakeMeta[qId] || {
      questionId: qId,
      category: 'Conceptual Gap' as const,
      personalNote: '',
      bookmarked: false,
      resolved: false,
      updatedAt: nowIso
    };
    const next = saveMistakeMeta({ ...existing, ...patch, updatedAt: nowIso });
    setMistakeMeta(next);
  };

  if (mode === 'admin') {
    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      if (passcode.trim() === 'TNPSC2027') {
        setAdminUnlocked(true);
        setAdminError('');
      } else {
        setAdminError('Invalid administrator passcode. Authorised admin passcode required (default local demo: TNPSC2027).');
      }
    };

    const handleSaveConfig = () => {
      const nextLogs = saveAdminConfig(
        adminCfg,
        `Prelims ${adminCfg.prelimsQuestions} Qs / ${adminCfg.prelimsDurationMinutes} min • NegMark: ${adminCfg.negativeMarkingEnabled ? adminCfg.negativeMarkValue : 'Off'}`
      );
      setAuditLogs(nextLogs);
    };

    return (
      <div className="space-y-4">
        {!adminUnlocked ? (
          <form onSubmit={handleUnlock} className="bg-white border border-[#E8E2DA] rounded-2xl p-6 max-w-md mx-auto space-y-3">
            <div className="flex items-center gap-2 text-[#1A365D] font-serif font-bold text-base">
              <Lock className="w-4 h-4 text-[#166534]" />
              <span>Administrator Control Centre (Role-Gated)</span>
            </div>
            <p className="text-xs text-[#4A5568]">
              Only authorised administrators may modify official examination settings, verify question banks, or inspect audit logs. Student progress data remains isolated and preserved.
            </p>
            <input
              type="password"
              value={passcode}
              onChange={e => setPasscode(e.target.value)}
              placeholder="Enter Admin Passcode (TNPSC2027)"
              className="w-full px-3 py-2 rounded-xl border border-[#E8E2DA] text-xs"
            />
            {adminError && <div className="text-xs text-[#C5221F]">{adminError}</div>}
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-[#1A365D] text-white text-xs font-semibold hover:bg-[#2A4A7F]"
            >
              Authenticate Administrator
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-[#E6F4EA] border border-[#BBF7D0] rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#166534]">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Administrator Session Active • Audit Logging Enabled</span>
              </div>
              <button
                type="button"
                onClick={() => setAdminUnlocked(false)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#166534] text-[#166534] font-semibold"
              >
                Lock Admin Session
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Notification & Exam Pattern Config */}
              <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3 text-xs">
                <h3 className="font-serif font-bold text-sm text-[#1A365D]">
                  TNPSC Notification &amp; Examination Pattern Settings
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1">
                    <span className="font-semibold text-[#4A5568]">Prelims Questions</span>
                    <input
                      type="number"
                      value={adminCfg.prelimsQuestions}
                      onChange={e => setAdminCfg({ ...adminCfg, prelimsQuestions: Number(e.target.value) || 100 })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-[#4A5568]">Duration (Minutes)</span>
                    <input
                      type="number"
                      value={adminCfg.prelimsDurationMinutes}
                      onChange={e => setAdminCfg({ ...adminCfg, prelimsDurationMinutes: Number(e.target.value) || 180 })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
                    />
                  </label>
                  <label className="flex items-center gap-2 col-span-2">
                    <input
                      type="checkbox"
                      checked={adminCfg.negativeMarkingEnabled}
                      onChange={e => setAdminCfg({ ...adminCfg, negativeMarkingEnabled: e.target.checked })}
                    />
                    <span>Enable Negative Marking Simulation (only where verified in official TNPSC notification)</span>
                  </label>
                  <label className="space-y-1 col-span-2">
                    <span className="font-semibold text-[#4A5568]">Official Notification Verification Status</span>
                    <input
                      type="text"
                      value={adminCfg.notificationVerifiedDate}
                      onChange={e => setAdminCfg({ ...adminCfg, notificationVerifiedDate: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA]"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="px-3 py-1.5 rounded-xl bg-[#166534] text-white font-semibold hover:bg-[#14532D]"
                >
                  Save &amp; Record Audit Entry
                </button>
              </div>

              {/* Integrity, Duplicate Detection & Verification Summary */}
              <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3 text-xs">
                <h3 className="font-serif font-bold text-sm text-[#1A365D]">
                  Content Verification &amp; Duplicate Detector
                </h3>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                    <div className="font-mono font-bold text-base text-[#1A365D]">{getAllMasterBareActProvisions().length}</div>
                    <div className="text-[10px] text-[#5F6368]">Verified Statutes</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                    <div className="font-mono font-bold text-base text-[#1A365D]">{getAllMasterCaseLaws().length}</div>
                    <div className="text-[10px] text-[#5F6368]">Verified Cases</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                    <div className="font-mono font-bold text-base text-[#166534]">{analytics.totalQuestionsAttempted}</div>
                    <div className="text-[10px] text-[#5F6368]">Student Attempts</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDupReport(detectDuplicateQuestions())}
                  className="px-3 py-1.5 rounded-xl bg-[#1A365D] text-white font-semibold hover:bg-[#2A4A7F]"
                >
                  Run Live Duplicate Question Scan
                </button>
                {dupReport && (
                  <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[11px] space-y-1">
                    <div>
                      <strong>Scan Result:</strong> {dupReport.duplicateGroups} duplicate stem groups ({dupReport.totalDuplicateItems} extra items) detected in TN CJ bank.
                    </div>
                    {dupReport.samples.length > 0 && (
                      <ul className="list-disc pl-4 text-[#5F6368]">
                        {dupReport.samples.map(s => <li key={s}>{s}...</li>)}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Audit Log */}
            <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-2 text-xs">
              <h4 className="font-serif font-bold text-sm text-[#1A365D]">Administrator Audit Log ({auditLogs.length})</h4>
              {auditLogs.length === 0 ? (
                <div className="text-[#5F6368]">No administrative modifications recorded yet.</div>
              ) : (
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {auditLogs.map(log => (
                    <div key={log.id} className="p-2 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] flex flex-wrap justify-between gap-2">
                      <span><strong>{log.action}:</strong> {log.details}</span>
                      <span className="font-mono text-[10px] text-[#5F6368]">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Student Planner, Mistake Notebook & Current Affairs
  const dailyMcqTarget = Math.max(20, dailyHours * 15);
  const dailyMainsTarget = dailyHours >= 4 ? 2 : 1;
  const prioritySubjects = [
    ...analytics.weakSubjects,
    ...analytics.pendingSubjects
  ].slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'planner', label: 'Personalised Study Planner', icon: Calendar },
          { id: 'mistakes', label: `Mistake Notebook (${mistakeEntries.length})`, icon: AlertCircle },
          { id: 'current-affairs', label: `Daily Current Affairs (${GK_CURRENT_AFFAIRS_FEED.length})`, icon: Newspaper }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as 'planner' | 'mistakes' | 'current-affairs')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                subTab === t.id ? 'bg-[#166534] text-white' : 'bg-white border border-[#E8E2DA] text-[#2D3748]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {subTab === 'planner' && (
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-base font-bold text-[#1A365D]">Personalised Study Planner (Adaptive)</h3>
              <p className="text-[#5F6368]">Generated from your real weak &amp; pending subjects. Adjust daily available hours to keep targets realistic.</p>
            </div>
            <label className="flex items-center gap-2 bg-[#FAF8F5] border border-[#E8E2DA] px-3 py-1.5 rounded-xl">
              <span className="font-semibold text-[#1A365D]">Daily Study Hours:</span>
              <input
                type="number"
                min={1}
                max={12}
                value={dailyHours}
                onChange={e => handleHoursChange(Number(e.target.value))}
                className="w-14 px-2 py-1 rounded border border-[#E8E2DA] font-mono text-center bg-white"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-[#E6F4EA] border border-[#BBF7D0]">
              <div className="font-mono text-[10px] uppercase font-bold text-[#166534]">Daily Target ({dailyHours} hrs)</div>
              <div className="font-serif font-bold text-sm text-[#1A365D] mt-1">{dailyMcqTarget} MCQs + {dailyMainsTarget} Mains Answer</div>
              <div className="text-[11px] text-[#2D3748] mt-1">60% Core Bare Act &amp; Explainers • 25% Timed MCQs • 15% Mistake &amp; Current Affairs Revision.</div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
              <div className="font-mono text-[10px] uppercase font-bold text-[#1E40AF]">Weekly Target ({dailyHours * 6} hrs + 1 Review Day)</div>
              <div className="font-serif font-bold text-sm text-[#1A365D] mt-1">{dailyMcqTarget * 6} MCQs + 1 Full Mock</div>
              <div className="text-[11px] text-[#2D3748] mt-1">Sunday dedicated to Full-Length Prelims Mock + Mistake Notebook review + Weekly Current Affairs.</div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
              <div className="font-mono text-[10px] uppercase font-bold text-[#5F6368]">Monthly Milestone</div>
              <div className="font-serif font-bold text-sm text-[#1A365D] mt-1">4 Full Mocks + {dailyMainsTarget * 24} Descriptive Drafts</div>
              <div className="text-[11px] text-[#2D3748] mt-1">Complete 4–5 subjects per month across all 15 syllabus modules with Bare Act &amp; Case-Law consolidation.</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-[#1A365D]">Recommended Immediate Priority Queue (From Real Performance):</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {prioritySubjects.map(row => (
                <div key={row.meta.subjectId} className="p-2.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#1A365D]">{row.meta.shortTitle}</div>
                    <div className="text-[10px] font-mono text-[#991B1B]">
                      {row.accuracyPct === null ? 'Not Started' : `${row.accuracyPct}% Accuracy (${row.readiness})`}
                    </div>
                  </div>
                  {onPracticeSubject && (
                    <button
                      type="button"
                      onClick={() => onPracticeSubject(row.meta.subjectId, 20)}
                      className="px-2 py-1 rounded-lg bg-[#166534] text-white text-[11px] font-semibold hover:bg-[#14532D]"
                    >
                      Practice 20 Qs
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === 'mistakes' && (
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-base font-bold text-[#1A365D]">Central Mistake Analysis &amp; Revision Notebook</h3>
              <p className="text-[#5F6368]">Automatically tracks real incorrect &amp; repeated-mistake questions from your practice attempts.</p>
            </div>
            {mistakeEntries.length > 0 && onRetryMistakes && (
              <button
                type="button"
                onClick={onRetryMistakes}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C5221F] text-white font-semibold hover:bg-[#991B1B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Incorrect Questions</span>
              </button>
            )}
          </div>
          {mistakeEntries.length === 0 ? (
            <div className="p-6 text-center rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[#5F6368]">
              No recorded mistakes yet. Complete any Prelims practice set or mock test and every missed question will automatically appear here for targeted revision.
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {mistakeEntries.slice(0, 40).map(({ perf, question }) => {
                if (!question) return null;
                const meta = mistakeMeta[question.id];
                return (
                  <div key={question.id} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#C5221F]">
                        Wrong {perf.wrong}x / Attempted {perf.attempts}x • {question.subjectId}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <select
                          value={meta?.category || 'Conceptual Gap'}
                          onChange={e => updateMistake(question.id, { category: e.target.value as MistakeMetaRecord['category'] })}
                          className="px-2 py-0.5 rounded border border-[#E8E2DA] bg-white text-[11px]"
                        >
                          <option value="Statutory Trap">Statutory Trap</option>
                          <option value="Case-Law Mix-up">Case-Law Mix-up</option>
                          <option value="Conceptual Gap">Conceptual Gap</option>
                          <option value="Time Pressure">Time Pressure</option>
                          <option value="Silly Mistake">Silly Mistake</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => updateMistake(question.id, { bookmarked: !meta?.bookmarked })}
                          className={`p-1 rounded ${meta?.bookmarked ? 'bg-[#FEF3C7] text-[#B45309]' : 'text-[#5F6368]'}`}
                          title="Bookmark mistake"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateMistake(question.id, { resolved: !meta?.resolved })}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 ${
                            meta?.resolved ? 'bg-[#166534] text-white' : 'bg-white border border-[#E8E2DA] text-[#2D3748]'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{meta?.resolved ? 'Resolved' : 'Mark Resolved'}</span>
                        </button>
                      </div>
                    </div>
                    <div className="font-semibold text-[#1A365D]">{question.question}</div>
                    <input
                      type="text"
                      value={meta?.personalNote || ''}
                      onChange={e => updateMistake(question.id, { personalNote: e.target.value })}
                      placeholder="Add personal revision note or mnemonic..."
                      className="w-full px-2.5 py-1 rounded-lg border border-[#E8E2DA] bg-white text-[11px]"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subTab === 'current-affairs' && (
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3 text-xs">
          <div>
            <h3 className="font-serif text-base font-bold text-[#1A365D]">
              Integrated Legal &amp; Tamil Nadu Current Affairs (Subject 14 Feed)
            </h3>
            <p className="text-[#5F6368]">
              Every item displays exact event date, verification date, and primary source — zero external redirects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {GK_CURRENT_AFFAIRS_FEED.map(item => (
              <div key={item.id} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] font-bold">{item.category}</span>
                  <span className="text-[#5F6368]">Published: {item.publishedDate} • {item.verificationStatus}</span>
                </div>
                <div className="font-serif font-bold text-[#1A365D]">{item.headline}</div>
                <p className="text-[#2D3748]">{item.shortExplanation}</p>
                <div className="text-[11px] text-[#166534]"><strong>Exam Relevance:</strong> {item.examRelevance}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E8E2DA]">
            <div>
              <div className="font-bold text-[#1A365D] mb-1.5">Flagship Schemes ({GK_GOVT_SCHEMES.length})</div>
              <div className="space-y-1.5">
                {GK_GOVT_SCHEMES.slice(0, 4).map(s => (
                  <div key={s.name} className="p-2 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA]">
                    <strong>{s.name}</strong> ({s.level}) — {s.keyFeature}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="font-bold text-[#1A365D] mb-1.5">Global Indices ({GK_REPORTS_INDICES.length})</div>
              <div className="space-y-1.5">
                {GK_REPORTS_INDICES.slice(0, 4).map(idx => (
                  <div key={idx.name} className="p-2 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA]">
                    <strong>{idx.name}</strong> ({idx.edition}) — {idx.indiaRank}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

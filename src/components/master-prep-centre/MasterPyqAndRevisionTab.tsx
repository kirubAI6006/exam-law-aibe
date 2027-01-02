import React, { useMemo, useState } from 'react';
import { TN_CJ_EXAMS } from '../../data/tnpsc-civil-judge-pyq';
import {
  computeExamTrends,
  getAllMasterBareActProvisions,
  getAllMasterCaseLaws,
  type MasterBareActItem,
  type MasterCaseLawItem
} from '../../services/masterPrepService';
import { BarChart2, BookOpen, Gavel, Play, Search, X, AlertTriangle, Scale } from 'lucide-react';

interface MasterPyqAndRevisionTabProps {
  mode: 'pyq' | 'revision';
  onStartExam?: (examId: string) => void;
}

export const MasterPyqAndRevisionTab: React.FC<MasterPyqAndRevisionTabProps> = ({ mode, onStartExam }) => {
  const trends = useMemo(() => computeExamTrends(), []);
  const allBareActs = useMemo(() => getAllMasterBareActProvisions(), []);
  const allCases = useMemo(() => getAllMasterCaseLaws(), []);

  const [revSubTab, setRevSubTab] = useState<'bare-acts' | 'case-laws'>('bare-acts');
  const [search, setSearch] = useState('');
  const [subjFilter, setSubjFilter] = useState('all');
  const [eraFilter, setEraFilter] = useState<'All' | 'Current' | 'Historical / Transitional'>('All');
  const [courtFilter, setCourtFilter] = useState<'All' | 'Supreme Court' | 'Madras High Court' | 'Privy Council / Other'>('All');

  const [activeBareAct, setActiveBareAct] = useState<MasterBareActItem | null>(null);
  const [activeCase, setActiveCase] = useState<MasterCaseLawItem | null>(null);

  const filteredBareActs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allBareActs.filter(p => {
      if (subjFilter !== 'all' && p.subjectId !== subjFilter) return false;
      if (eraFilter !== 'All' && p.lawEra !== eraFilter) return false;
      if (!q) return true;
      return (
        p.number.toLowerCase().includes(q) ||
        p.heading.toLowerCase().includes(q) ||
        p.explanation.toLowerCase().includes(q) ||
        p.subjectTitle.toLowerCase().includes(q)
      );
    });
  }, [allBareActs, subjFilter, eraFilter, search]);

  const filteredCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCases.filter(c => {
      if (subjFilter !== 'all' && c.subjectId !== subjFilter) return false;
      if (courtFilter !== 'All' && c.courtLevel !== courtFilter) return false;
      if (!q) return true;
      return (
        c.caseName.toLowerCase().includes(q) ||
        c.ratioDecidendi.toLowerCase().includes(q) ||
        c.cpcProvisions.some(p => p.toLowerCase().includes(q)) ||
        c.subjectTitle.toLowerCase().includes(q)
      );
    });
  }, [allCases, subjFilter, courtFilter, search]);

  const uniqueSubjects = useMemo(() => {
    const map = new Map<string, string>();
    allBareActs.forEach(p => map.set(p.subjectId, `${p.subjectNumber}. ${p.subjectTitle}`));
    return Array.from(map.entries());
  }, [allBareActs]);

  if (mode === 'pyq') {
    return (
      <div className="space-y-4">
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#92400E]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong>Evidence-Based Trend Analysis ({trends.papersAnalysed} Question Sets • {trends.totalQuestionsAnalysed} Verified Questions • Years {trends.yearsCovered}):</strong> Trends reflect verified historical &amp; syllabus banks only. Statutory transitions (IPC→BNS, CrPC→BNSS, IEA→BSA, 1960→2017 Tenancy) are explicitly flagged. Past frequency is an indicator, never a guarantee of future questions.
          </div>
        </div>

        {/* Previous-Year & Practice Paper Library */}
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-[#1A365D] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#166534]" />
              <span>Tamil Nadu Civil Judge Question Paper Library ({TN_CJ_EXAMS.length} Sets)</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {TN_CJ_EXAMS.map(exam => (
              <div key={exam.id} className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold">{exam.year}</span>
                    <span className="text-[#5F6368]">{exam.totalQuestions} Qs • {exam.durationMinutes} min</span>
                  </div>
                  <div className="font-serif font-bold text-xs sm:text-sm text-[#1A365D] mt-1">{exam.name}</div>
                  <div className="text-[11px] text-[#5F6368] mt-0.5">
                    Stage: Prelims Objective • Verified Key • Negative Marking Supported
                  </div>
                </div>
                {onStartExam && (
                  <button
                    type="button"
                    onClick={() => onStartExam(exam.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D]"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Attempt Paper Simulation</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Examination Trend Analysis Table */}
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
          <h3 className="font-serif text-base font-bold text-[#1A365D] flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#166534]" />
            <span>Subject-Wise Historical Distribution &amp; Statutory Transition Map</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E2DA] text-[11px] font-mono text-[#5F6368] uppercase">
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 px-2">Questions</th>
                  <th className="py-2 px-2">Share</th>
                  <th className="py-2 px-2">Confidence</th>
                  <th className="py-2 pl-2">Law Transition Flag</th>
                </tr>
              </thead>
              <tbody>
                {trends.rows.map(row => (
                  <tr key={row.subjectId} className="border-b border-[#F3F0EB] last:border-0">
                    <td className="py-2 pr-3 font-semibold text-[#1A365D]">{row.subjectTitle}</td>
                    <td className="py-2 px-2 font-mono">{row.questionCount}</td>
                    <td className="py-2 px-2 font-mono">{row.sharePct}%</td>
                    <td className="py-2 px-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.confidence === 'High'
                          ? 'bg-[#E6F4EA] text-[#166534]'
                          : row.confidence === 'Moderate'
                          ? 'bg-[#FEF3C7] text-[#92400E]'
                          : 'bg-[#F3F4F6] text-[#4B5563]'
                      }`}>
                        {row.confidence}
                      </span>
                    </td>
                    <td className="py-2 pl-2 text-[11px] text-[#991B1B]">
                      {row.statutoryTransitionFlag || <span className="text-[#5F6368]">Active Statute</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRevSubTab('bare-acts')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                revSubTab === 'bare-acts' ? 'bg-[#166534] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Bare Acts &amp; Statutes ({allBareActs.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setRevSubTab('case-laws')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                revSubTab === 'case-laws' ? 'bg-[#1A365D] text-white' : 'bg-[#FAF8F5] text-[#2D3748] border border-[#E8E2DA]'
              }`}
            >
              <Gavel className="w-3.5 h-3.5" />
              <span>Consolidated Case Laws ({allCases.length})</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#5F6368] absolute left-2.5 top-2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={revSubTab === 'bare-acts' ? 'Search section, act, rule...' : 'Search case name, ratio, section...'}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-[#E8E2DA] text-xs w-56"
              />
            </div>
            <select
              value={subjFilter}
              onChange={e => setSubjFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
            >
              <option value="all">All 14 Legal/GK Modules</option>
              {uniqueSubjects.map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
            {revSubTab === 'bare-acts' ? (
              <select
                value={eraFilter}
                onChange={e => setEraFilter(e.target.value as 'All' | 'Current' | 'Historical / Transitional')}
                className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
              >
                <option value="All">All Eras</option>
                <option value="Current">Current Law</option>
                <option value="Historical / Transitional">Historical / Transitional (IPC/CrPC/IEA/1960)</option>
              </select>
            ) : (
              <select
                value={courtFilter}
                onChange={e => setCourtFilter(e.target.value as 'All' | 'Supreme Court' | 'Madras High Court' | 'Privy Council / Other')}
                className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
              >
                <option value="All">All Courts</option>
                <option value="Supreme Court">Supreme Court of India</option>
                <option value="Madras High Court">Madras High Court</option>
                <option value="Privy Council / Other">Privy Council / Other</option>
              </select>
            )}
          </div>
        </div>

        {revSubTab === 'bare-acts' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[560px] overflow-y-auto pr-1">
            {filteredBareActs.slice(0, 60).map(p => (
              <button
                key={`${p.subjectId}-${p.id}`}
                type="button"
                onClick={() => setActiveBareAct(p)}
                className="text-left p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:bg-white hover:border-[#166534] transition-colors space-y-1"
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="font-bold text-[#166534]">{p.subjectTitle}</span>
                  <span className={`px-1.5 py-0.5 rounded font-semibold ${p.lawEra === 'Current' ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                    {p.lawEra}
                  </span>
                </div>
                <div className="font-serif font-bold text-xs text-[#1A365D]">{p.number} — {p.heading}</div>
                <p className="text-[11px] text-[#4A5568] line-clamp-2">{p.explanation}</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[560px] overflow-y-auto pr-1">
            {filteredCases.slice(0, 60).map(c => (
              <button
                key={`${c.subjectId}-${c.id}`}
                type="button"
                onClick={() => setActiveCase(c)}
                className="text-left p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:bg-white hover:border-[#1A365D] transition-colors space-y-1"
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="font-bold text-[#1A365D]">{c.subjectTitle}</span>
                  <span className="text-[#5F6368]">{c.judgmentDate} • {c.courtLevel}</span>
                </div>
                <div className="font-serif font-bold text-xs text-[#1A365D]">{c.caseName}</div>
                <p className="text-[11px] text-[#4A5568] line-clamp-2">{c.ratioDecidendi}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Native In-App Bare Act Modal */}
      {activeBareAct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 space-y-3 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase font-bold text-[#166534]">
                  {activeBareAct.subjectTitle} • {activeBareAct.lawEra} • Verified Against Primary Source
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A365D]">
                  {activeBareAct.number}: {activeBareAct.heading}
                </h3>
              </div>
              <button type="button" onClick={() => setActiveBareAct(null)} className="p-1.5 rounded-lg hover:bg-[#FAF8F5]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-xs space-y-1.5">
              <div className="font-bold text-[#1A365D]">Statutory Text &amp; Version ({activeBareAct.statuteVersion})</div>
              <p className="text-[#2D3748] leading-relaxed">{activeBareAct.statutoryText}</p>
            </div>
            <div className="text-xs text-[#2D3748]">
              <strong>Simplified Explanation:</strong> {activeBareAct.explanation}
            </div>
            <div className="text-[11px] bg-[#E6F4EA] text-[#166534] p-2.5 rounded-xl">
              <strong>Verification:</strong> {activeBareAct.verificationStatus} ({activeBareAct.category})
            </div>
          </div>
        </div>
      )}

      {/* Native In-App Case Law Modal */}
      {activeCase && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 space-y-3 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase font-bold text-[#1A365D]">
                  {activeCase.subjectTitle} • {activeCase.court} ({activeCase.judgmentDate}) • {activeCase.citation}
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A365D]">{activeCase.caseName}</h3>
              </div>
              <button type="button" onClick={() => setActiveCase(null)} className="p-1.5 rounded-lg hover:bg-[#FAF8F5]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-[#2D3748]">
              <div><strong>Material Facts:</strong> {activeCase.materialFacts}</div>
              <div><strong>Legal Issue:</strong> {activeCase.legalIssue}</div>
              <div><strong>Statutory Provisions:</strong> {activeCase.cpcProvisions.join(', ')}</div>
              <div><strong>Decision:</strong> {activeCase.decision}</div>
              <div className="p-3 rounded-xl bg-[#E6F4EA] text-[#166534]">
                <strong>Ratio Decidendi:</strong> {activeCase.ratioDecidendi}
              </div>
              <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <strong>Examination Relevance:</strong> {activeCase.examRelevance}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

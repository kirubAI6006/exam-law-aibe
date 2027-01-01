import React, { useState, useMemo } from 'react';
import type { ExamTrack } from '../../types';
import { VISUAL_SUBJECT_PACKAGES } from '../../data/visual-learning';
import {
  LEGAL_LIBRARY_EXPLAINERS,
  REFERENCE_INVENTORY_SUBJECTS,
  type LegalExplainer
} from '../../data/learning-library';
import { ExamEngine } from '../../services/examEngine';
import {
  BookOpen,
  Search,
  ExternalLink,
  CheckCircle2,
  Play,
  Network,
  Scale,
  AlertTriangle,
  Library,
  Bookmark,
  Layers,
  Info
} from 'lucide-react';

interface LegalLearningLibraryViewProps {
  examTrack?: ExamTrack;
  onOpenVisualSubject?: (visualSubjectId: string) => void;
  onPracticeSubject?: (subjectId: string, limit?: number) => void;
}

type LibraryTab = 'subjects' | 'explainers' | 'practice' | 'mindmaps';

export const LegalLearningLibraryView: React.FC<LegalLearningLibraryViewProps> = ({
  examTrack = 'tn-civil-judge',
  onOpenVisualSubject,
  onPracticeSubject
}) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('subjects');
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [selectedExplainer, setSelectedExplainer] = useState<LegalExplainer>(LEGAL_LIBRARY_EXPLAINERS[0]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ll_bookmarked_explainers_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const isCJ = examTrack === 'tn-civil-judge';
  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('ll_bookmarked_explainers_v1', JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const filteredExplainers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEGAL_LIBRARY_EXPLAINERS.filter(exp => {
      if (subjectFilter !== 'all' && exp.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        exp.title.toLowerCase().includes(q) ||
        exp.subjectLabel.toLowerCase().includes(q) ||
        exp.shortDefinition.toLowerCase().includes(q) ||
        exp.statutoryProvisions.some(p => p.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, subjectFilter]);

  const practiceSubjects = useMemo(() => {
    return VISUAL_SUBJECT_PACKAGES.map(pkg => {
      const appSubjId = isCJ ? (pkg.tnCjSubjectId || pkg.aibeSubjectId) : (pkg.aibeSubjectId || pkg.tnCjSubjectId);
      const count = appSubjId ? ExamEngine.getQuestionsBySubject(appSubjId).length : 0;
      return { pkg, appSubjId, count };
    });
  }, [isCJ]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-4 font-sans">
      {/* Header */}
      <div className={`bg-white rounded-xl border border-[#DADCE0] border-t-4 ${accentBorderTop} p-3.5 sm:p-5 shadow-xs space-y-3`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] border border-[#166534]/20 text-[11px] font-mono font-bold uppercase">
                <Library className="w-3 h-3" />
                Legal Learning Library
              </span>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40">
                15 Core Subjects + Law of Torts · Independently Authored
              </span>
            </div>
            <h1 className="font-serif text-lg sm:text-2xl font-bold text-[#202124] leading-snug">
              Structured Legal Explainers, Practice Centre &amp; Mind Map Hub
            </h1>
            <p className="text-[13px] sm:text-xs text-[#5F6368] leading-relaxed">
              Plain-English 16-section legal explainers integrated with your existing 3,040-MCQ Practice Engine and 15 Visual Learning Mind Maps — zero duplicate questions or copied third-party content.
            </p>
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-[#718096] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search explainer, statute, tort..."
              className="w-full pl-8 pr-3 py-1.5 text-[13px] sm:text-xs rounded-lg border border-[#DADCE0] bg-[#FAF8F5] focus:outline-none focus:border-[#166534]"
            />
          </div>
        </div>

        {/* 4 Primary Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 border-t border-[#F0ECE6] pt-2.5">
          {[
            { id: 'subjects' as LibraryTab, label: `1. Explore Subjects (16)`, icon: Layers },
            { id: 'explainers' as LibraryTab, label: `2. Explainers (${LEGAL_LIBRARY_EXPLAINERS.length})`, icon: BookOpen },
            { id: 'practice' as LibraryTab, label: `3. Practice Centre`, icon: Play },
            { id: 'mindmaps' as LibraryTab, label: `4. Mind Map Centre (15)`, icon: Network }
          ].map(t => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors ${
                  active
                    ? `${accentBg} text-white border-transparent shadow-xs`
                    : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0] hover:border-[#166534]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: EXPLORE SUBJECTS */}
      {activeTab === 'subjects' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* Law of Torts Gap-Bridge Card */}
            <div className="bg-white rounded-xl border border-[#DADCE0] border-l-4 border-l-[#D97706] p-3.5 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40">
                    NEW GAP-BRIDGE
                  </span>
                  <span className="font-mono text-[11px] text-[#5F6368]">2 Explainers</span>
                </div>
                <h2 className="font-serif text-[15px] font-bold text-[#202124]">Law of Torts</h2>
                <p className="text-[13px] sm:text-xs text-[#5F6368] leading-relaxed">
                  Absolute Liability (M.C. Mehta), Strict Liability (Rylands), Vicarious Liability &amp; State Sovereign Immunity (Art. 300).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubjectFilter('torts');
                  setSelectedExplainer(LEGAL_LIBRARY_EXPLAINERS[0]);
                  setActiveTab('explainers');
                }}
                className="w-full px-3 py-1.5 rounded-lg bg-[#FBBC05] hover:bg-[#F59E0B] text-[#202124] text-xs font-bold transition-colors"
              >
                Read Law of Torts Explainers
              </button>
            </div>

            {/* All 15 Existing Complete Subjects */}
            {practiceSubjects.map(({ pkg, appSubjId, count }) => {
              const expCount = LEGAL_LIBRARY_EXPLAINERS.filter(e => e.subjectId === pkg.id).length;
              return (
                <div key={pkg.id} className="bg-white rounded-xl border border-[#DADCE0] border-l-4 border-l-[#166534] p-3.5 space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534]">
                        {pkg.priority.toUpperCase()}
                      </span>
                      <span className="font-mono text-[11px] text-[#5F6368]">
                        {count} MCQs · {pkg.flowcharts?.length || 0} Flows
                      </span>
                    </div>
                    <h2 className="font-serif text-[15px] font-bold text-[#202124] leading-snug">{pkg.name}</h2>
                    <p className="text-[13px] sm:text-xs text-[#5F6368] leading-relaxed line-clamp-2">{pkg.overviewSummary}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {onOpenVisualSubject && (
                      <button
                        type="button"
                        onClick={() => onOpenVisualSubject(pkg.id)}
                        className={`flex-1 px-2.5 py-1.5 rounded-lg ${accentBg} text-white text-xs font-semibold`}
                      >
                        Mind Map
                      </button>
                    )}
                    {expCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSubjectFilter(pkg.id);
                          const first = LEGAL_LIBRARY_EXPLAINERS.find(e => e.subjectId === pkg.id);
                          if (first) setSelectedExplainer(first);
                          setActiveTab('explainers');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 text-xs font-semibold"
                      >
                        Explainer ({expCount})
                      </button>
                    )}
                    {appSubjId && count > 0 && onPracticeSubject && (
                      <button
                        type="button"
                        onClick={() => onPracticeSubject(appSubjId, Math.min(20, count))}
                        className="px-2.5 py-1.5 rounded-lg bg-[#F8F9FA] text-[#202124] border border-[#DADCE0] text-xs font-semibold hover:border-[#166534]"
                      >
                        Practise
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparent External Reference Inventory Summary */}
          <div className="bg-white rounded-xl border border-[#DADCE0] p-4 space-y-2.5">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
              <div className="text-[13px] sm:text-xs text-[#4A5568] leading-relaxed">
                <strong className="text-[#202124]">External Reference Inventory &amp; Attribution:</strong> Topic taxonomy cross-checked against public index metadata at{' '}
                <a
                  href="https://www.legalrepublic.in/student-corner/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A73E8] hover:underline font-semibold inline-flex items-center gap-0.5"
                >
                  LegalRepublic Student Corner
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                (12 subjects · 308 explainers · 237 MCQs · 160 mind maps indexed). Zero copyrighted content copied; all material here is independently authored and verified against India Code &amp; Supreme Court sources.
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {REFERENCE_INVENTORY_SUBJECTS.map(r => (
                <a
                  key={r.slug}
                  href={r.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] hover:border-[#1A73E8] text-[11px] font-mono text-[#4A5568] inline-flex items-center gap-1"
                >
                  <span>{r.name}</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXPLAINERS (16-SECTION READER) */}
      {activeTab === 'explainers' && (
        <div className="space-y-3">
          {/* Subject filter pills */}
          <div className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto sm:overflow-visible pb-1 -mx-1 px-1">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                subjectFilter === 'all' ? `${accentBg} text-white border-transparent` : 'bg-white text-[#4A5568] border-[#DADCE0]'
              }`}
            >
              All ({LEGAL_LIBRARY_EXPLAINERS.length})
            </button>
            {Array.from(new Set(LEGAL_LIBRARY_EXPLAINERS.map(e => e.subjectId))).map(sid => {
              const label = LEGAL_LIBRARY_EXPLAINERS.find(e => e.subjectId === sid)?.subjectLabel || sid;
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setSubjectFilter(sid)}
                  className={`shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    subjectFilter === sid ? `${accentBg} text-white border-transparent` : 'bg-white text-[#4A5568] border-[#DADCE0]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Explainer Selector List */}
            <div className="lg:col-span-4 space-y-2">
              {filteredExplainers.map(exp => {
                const active = selectedExplainer.id === exp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedExplainer(exp)}
                    className={`w-full text-left p-3 rounded-xl border transition-all space-y-1 ${
                      active
                        ? 'bg-[#E6F4EA]/70 border-[#166534] ring-1 ring-[#166534]'
                        : 'bg-white border-[#DADCE0] hover:border-[#166534]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-[#166534] uppercase">{exp.subjectLabel}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#FEF7E0] text-[#92400E]">{exp.category}</span>
                    </div>
                    <div className="font-serif font-bold text-[14px] text-[#202124] leading-snug break-words">
                      {bookmarkedIds.includes(exp.id) && <span className="text-[#D97706] mr-1">★</span>}
                      {exp.title}
                    </div>
                  </button>
                );
              })}
              {filteredExplainers.length === 0 && (
                <div className="bg-white rounded-xl border border-[#DADCE0] p-4 text-center text-xs text-[#5F6368]">
                  No explainers match your filter.
                </div>
              )}
            </div>

            {/* 16-Section Explainer Reader */}
            <article className="lg:col-span-8 bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 sm:p-5 space-y-4 text-[13px] sm:text-sm leading-relaxed">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F0ECE6]">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3 inline mr-0.5" />
                      {selectedExplainer.provenance.verificationStatus}
                    </span>
                    {selectedExplainer.examTags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] font-mono text-[10px] font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#202124] leading-snug">
                    {selectedExplainer.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => toggleBookmark(selectedExplainer.id)}
                  aria-label="Bookmark explainer"
                  className={`p-1.5 rounded-lg border shrink-0 ${
                    bookmarkedIds.includes(selectedExplainer.id)
                      ? 'bg-[#FEF7E0] text-[#D97706] border-[#F59E0B]/60'
                      : 'bg-white text-[#5F6368] border-[#DADCE0]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${bookmarkedIds.includes(selectedExplainer.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="p-3 rounded-lg bg-[#E6F4EA]/50 border border-[#166534]/20 space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Short Definition</div>
                <p className="font-medium text-[#202124]">{selectedExplainer.shortDefinition}</p>
              </div>

              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-[#5F6368]">Why This Concept Matters</div>
                <p className="text-[#2D3748] mt-0.5">{selectedExplainer.whyItMatters}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Relevant Statutory Provisions</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#202124] font-mono text-xs">
                    {selectedExplainer.statutoryProvisions.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Essential Ingredients</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
                    {selectedExplainer.essentialIngredients.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white border border-[#E8E2DA] space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#1A73E8]">Legal Requirements</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
                    {selectedExplainer.legalRequirements.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-[#FEF2F2]/70 border border-[#FECACA] space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#991B1B] flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Exceptions &amp; Limitations
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-[#7F1D1D]">
                    {selectedExplainer.exceptionsAndLimitations.map((ex, i) => <li key={i}>{ex}</li>)}
                  </ul>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#FEF7E0]/70 border border-[#F59E0B]/40 space-y-1.5">
                <div className="font-mono text-[10px] font-bold uppercase text-[#92400E] flex items-center gap-1">
                  <Scale className="w-3 h-3" />
                  Judicial Interpretation &amp; Landmark Judgments
                </div>
                <p className="text-[#78350F]">{selectedExplainer.judicialInterpretation}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedExplainer.landmarkJudgments.map((c, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white border border-[#F59E0B]/40 text-[#92400E] text-xs font-semibold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Practical Litigation Example</div>
                <p className="text-[#202124]">{selectedExplainer.practicalExample}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-[#FEF2F2]/50 border border-[#FECACA] space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#991B1B]">Common Exam Mistakes</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#7F1D1D]">
                    {selectedExplainer.commonExamMistakes.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>
                <div className="p-3 rounded-lg bg-[#E6F4EA]/40 border border-[#166534]/20 space-y-1.5">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Prelims Relevance</div>
                    <p className="text-[#2D3748]">{selectedExplainer.prelimsRelevance}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-[#166534]">Mains Relevance</div>
                    <p className="text-[#2D3748]">{selectedExplainer.mainsRelevance}</p>
                  </div>
                </div>
              </div>

              {/* Related Cross-Subject Visual Map Links */}
              {selectedExplainer.relatedTopics.length > 0 && onOpenVisualSubject && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#5F6368]">Jump to Visual Map:</span>
                  {selectedExplainer.relatedTopics.map((rt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => rt.visualSubjectId && onOpenVisualSubject(rt.visualSubjectId)}
                      className="px-2.5 py-1 rounded-lg bg-[#E8F0FE] text-[#1A73E8] border border-[#1A73E8]/30 text-xs font-semibold hover:bg-[#1A73E8] hover:text-white transition-colors"
                    >
                      {rt.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Discreet Source Attribution & Official Verification Footer */}
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] text-xs text-[#5F6368] space-y-1.5">
                <p>{selectedExplainer.provenance.attributionNotice}</p>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <a
                    href={selectedExplainer.provenance.officialStatuteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#166534] hover:underline font-semibold inline-flex items-center gap-1"
                  >
                    <span>Official Source: {selectedExplainer.provenance.officialStatuteName}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={selectedExplainer.provenance.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1A73E8] hover:underline inline-flex items-center gap-1"
                  >
                    <span>External Reference ({selectedExplainer.provenance.referencePageTitle})</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {/* TAB 3: PRACTICE CENTRE (REUSES EXISTING EXAM ENGINE — ZERO DUPLICATES) */}
      {activeTab === 'practice' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {practiceSubjects.map(({ pkg, appSubjId, count }) => (
            <div key={pkg.id} className="bg-white rounded-xl border border-[#DADCE0] p-3.5 space-y-2.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-serif font-bold text-[15px] ${accentText}`}>{pkg.shortName}</span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534]">
                    {count} Live MCQs
                  </span>
                </div>
                <p className="text-[13px] sm:text-xs text-[#5F6368] mt-1">{pkg.name}</p>
              </div>
              {appSubjId && count > 0 && onPracticeSubject ? (
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => onPracticeSubject(appSubjId, Math.min(10, count))}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] hover:border-[#166534] text-xs font-semibold"
                  >
                    10Q Drill
                  </button>
                  <button
                    type="button"
                    onClick={() => onPracticeSubject(appSubjId, Math.min(25, count))}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg ${accentBg} text-white text-xs font-semibold`}
                  >
                    25Q Timed
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono text-[#92400E]">Switch track or practise via Mock Test</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: MIND MAP CENTRE (REUSES EXISTING 15 VISUAL LEARNING MODULES) */}
      {activeTab === 'mindmaps' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {VISUAL_SUBJECT_PACKAGES.map(pkg => (
            <div key={pkg.id} className="bg-white rounded-xl border border-[#DADCE0] p-3.5 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534]">
                    {pkg.overviewMindMap?.children?.length || 0} Branches · {pkg.flowcharts?.length || 0} Flows
                  </span>
                  {pkg.interactiveMapPath && (
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#FEF7E0] text-[#92400E]">
                      + Radial SVG
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-bold text-[15px] text-[#202124]">{pkg.name}</h3>
                <p className="text-[13px] sm:text-xs text-[#5F6368] leading-relaxed line-clamp-2">{pkg.overviewSummary}</p>
              </div>
              {onOpenVisualSubject && (
                <button
                  type="button"
                  onClick={() => onOpenVisualSubject(pkg.id)}
                  className={`w-full px-3 py-1.5 rounded-lg ${accentBg} text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Open Interactive Mind Map</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

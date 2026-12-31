import React, { useState, useMemo } from 'react';
import type { ExamTrack } from '../types';
import {
  SUBJECT_MEMORY_TIPS,
  JUDGMENT_MEMORY_FORMULAS,
  CASE_MEMORY_PAIRS
} from '../data/memory-tips';
import {
  Brain,
  Gavel,
  Scale,
  Search,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface MemoryTipsViewProps {
  examTrack?: ExamTrack;
}

export const MemoryTipsView: React.FC<MemoryTipsViewProps> = ({
  examTrack = 'tn-civil-judge'
}) => {
  const [activeTab, setActiveTab] = useState<'subjects' | 'judgment' | 'cases'>('subjects');
  const [searchQuery, setSearchQuery] = useState('');
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const isCJ = examTrack === 'tn-civil-judge';
  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentSoft = isCJ ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/20' : 'bg-[#FCE8EF] text-[#C70234] border-[#C70234]/20';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SUBJECT_MEMORY_TIPS;
    return SUBJECT_MEMORY_TIPS.filter(
      s =>
        s.subject.toLowerCase().includes(q) ||
        s.mnemonic.toLowerCase().includes(q) ||
        s.mnemonicExpansion.toLowerCase().includes(q) ||
        s.quickRule.toLowerCase().includes(q) ||
        s.numberAnchors.some(n => n.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CASE_MEMORY_PAIRS;
    return CASE_MEMORY_PAIRS.filter(
      c =>
        c.caseName.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.memoryHook.toLowerCase().includes(q) ||
        c.provision.toLowerCase().includes(q) ||
        c.oneLineRule.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleReveal = (id: string) => {
    setRevealedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-4 font-sans">
      {/* Compact Header */}
      <div className={`bg-white rounded-xl border border-[#DADCE0] border-t-4 ${accentBorderTop} p-4 sm:p-5 shadow-xs space-y-3`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${accentSoft}`}>
              <Brain className="w-3 h-3" />
              <span>Rapid Retention & Exam Recall</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#202124]">
              Memory Tips & Tricks
            </h1>
            <p className="text-xs text-[#5F6368] font-serif">
              Mnemonics, number anchors, judgment writing acronyms, and active-recall case hooks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'subjects', label: `Subjects (${SUBJECT_MEMORY_TIPS.length})`, icon: Sparkles },
              { id: 'judgment', label: 'Judgment Formula', icon: Gavel },
              { id: 'cases', label: `Case Hooks (${CASE_MEMORY_PAIRS.length})`, icon: Scale }
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as 'subjects' | 'judgment' | 'cases')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                    active
                      ? `${accentBg} text-white border-transparent shadow-xs`
                      : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:bg-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search / Recall Controls */}
        {activeTab !== 'judgment' && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-[#F0ECE6]">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Filter by subject, section number, acronym, or case name..."
                className="w-full pl-8 pr-3 py-1.5 bg-[#F8F9FA] border border-[#DADCE0] rounded-lg text-xs text-[#202124] focus:outline-hidden focus:bg-white"
              />
            </div>

            {activeTab === 'cases' && (
              <button
                type="button"
                onClick={() => {
                  setRecallMode(!recallMode);
                  setRevealedIds({});
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1.5 shrink-0 transition-colors ${
                  recallMode
                    ? 'bg-[#FBBC05] text-[#202124] border-[#F59E0B]'
                    : 'bg-white text-[#202124] border-[#DADCE0] hover:bg-[#FEF7E0]'
                }`}
              >
                {recallMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{recallMode ? 'Recall Mode ON (Tap Card)' : 'Test Yourself (Hide Rules)'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* TAB 1: SUBJECT MNEMONICS & NUMBER ANCHORS */}
      {activeTab === 'subjects' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filteredSubjects.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-[#DADCE0] p-4 space-y-2.5 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#5F6368] font-bold">
                    {item.category}
                  </span>
                  <h2 className={`font-serif font-bold text-base ${accentText}`}>{item.subject}</h2>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#FEF7E0] border border-[#F59E0B]/40 text-[#92400E] font-mono text-[11px] font-bold shrink-0">
                  {item.mnemonic}
                </span>
              </div>

              <p className="text-xs text-[#202124] bg-[#F8F9FA] p-2.5 rounded-lg border border-[#E8E2DA] font-serif leading-relaxed">
                <strong>Decode:</strong> {item.mnemonicExpansion}
              </p>

              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#5F6368]">
                  Key Numbers & Sections to Lock In
                </span>
                <ul className="space-y-1 text-xs text-[#202124]">
                  {item.numberAnchors.map((n, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${accentText}`} />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-2.5 rounded-lg bg-[#FEF7E0]/60 border border-[#F59E0B]/30 space-y-1 text-[11px] text-[#78350F]">
                <span className="font-mono font-bold uppercase flex items-center gap-1 text-[#92400E]">
                  <AlertTriangle className="w-3 h-3" />
                  Exam Traps
                </span>
                {item.examTraps.map((t, i) => (
                  <p key={i}>• {t}</p>
                ))}
              </div>

              <div className="pt-1.5 border-t border-[#F0ECE6] text-[11px] font-mono text-[#5F6368]">
                <strong className={accentText}>1-Line Cheat:</strong> {item.quickRule}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: JUDGMENT WRITING MEMORY FORMULAS */}
      {activeTab === 'judgment' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {JUDGMENT_MEMORY_FORMULAS.map(f => (
            <div
              key={f.id}
              className="bg-white rounded-xl border border-[#DADCE0] p-4 space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F0ECE6]">
                <div>
                  <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${accentSoft}`}>
                    {f.track} Judgment
                  </span>
                  <h2 className="font-serif font-bold text-base text-[#202124] mt-1">{f.title}</h2>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#FBBC05] text-[#202124] font-mono text-xs font-extrabold shrink-0">
                  {f.acronym}
                </span>
              </div>

              <div className="space-y-1.5">
                {f.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA]"
                  >
                    <span className={`w-6 h-6 rounded-md ${accentBg} text-[#FBBC05] font-mono text-xs font-extrabold flex items-center justify-center shrink-0`}>
                      {st.code}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[#202124]">{st.name}</span>
                      <span className="block text-[11px] text-[#5F6368] leading-snug">{st.tip}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-lg bg-[#E6F4EA]/60 border border-[#166534]/20 space-y-1 text-[11px] text-[#166534]">
                <span className="font-mono font-bold uppercase block">Examiner Checklist</span>
                {f.goldenChecklist.map((g, i) => (
                  <p key={i}>✓ {g}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: CASE LAW MEMORY PAIRS (WITH RECALL MODE) */}
      {activeTab === 'cases' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredCases.map(c => {
            const hidden = recallMode && !revealedIds[c.id];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => recallMode && toggleReveal(c.id)}
                className="text-left bg-white rounded-xl border border-[#DADCE0] hover:border-[#166534]/50 p-3.5 space-y-2 shadow-2xs transition-all"
              >
                <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
                  <span className={`px-1.5 py-0.5 rounded font-bold border ${accentSoft}`}>
                    {c.subject}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#FEF7E0] text-[#92400E] font-bold">
                    {c.year} · {c.provision}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-sm text-[#202124] leading-snug">
                  {c.caseName}
                </h3>

                {hidden ? (
                  <div className="p-2.5 rounded-lg bg-[#F8F9FA] border border-dashed border-[#CBD5E1] text-center text-[11px] font-mono text-[#5F6368]">
                    Tap to reveal Memory Hook & Rule
                  </div>
                ) : (
                  <>
                    <div className="px-2 py-1 rounded-md bg-[#FEF7E0] border border-[#F59E0B]/30 text-[11px] font-mono font-bold text-[#92400E]">
                      Hook: {c.memoryHook}
                    </div>
                    <p className="text-xs text-[#4A5568] font-serif leading-snug">
                      {c.oneLineRule}
                    </p>
                  </>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

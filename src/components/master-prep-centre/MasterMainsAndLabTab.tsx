import React, { useMemo, useState } from 'react';
import {
  getAllMasterMainsQuestions,
  getMainsDrafts,
  saveMainsDraft,
  evaluateDescriptiveDraft,
  type MasterMainsItem,
  type MainsDraftRecord
} from '../../services/masterPrepService';
import { PenTool, CheckCircle2, FileText, Scale, AlertTriangle, Save, Send, Eye } from 'lucide-react';

interface MasterMainsAndLabTabProps {
  onDataChanged: () => void;
}

export const MasterMainsAndLabTab: React.FC<MasterMainsAndLabTabProps> = ({ onDataChanged }) => {
  const allMains = useMemo(() => getAllMasterMainsQuestions(), []);
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MasterMainsItem>(allMains[0]);
  const [drafts, setDrafts] = useState<Record<string, MainsDraftRecord>>(() => getMainsDrafts());
  const [editorText, setEditorText] = useState<string>(() => getMainsDrafts()[allMains[0]?.id]?.answerText || '');
  const [showModelComparison, setShowModelComparison] = useState(false);

  const subjects = useMemo(() => {
    const map = new Map<string, string>();
    allMains.forEach(m => map.set(m.subjectId, `${m.subjectNumber}. ${m.subjectTitle}`));
    return Array.from(map.entries());
  }, [allMains]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allMains.filter(m => {
      if (subjectFilter !== 'all' && m.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.question.toLowerCase().includes(q) ||
        m.subjectTitle.toLowerCase().includes(q) ||
        m.cpcProvisions.some(p => p.toLowerCase().includes(q))
      );
    });
  }, [allMains, subjectFilter, search]);

  const selectQuestion = (item: MasterMainsItem) => {
    setSelected(item);
    setEditorText(drafts[item.id]?.answerText || '');
    setShowModelComparison(false);
  };

  const currentDraft = drafts[selected.id];
  const wordCount = editorText.trim() ? editorText.trim().split(/\s+/).length : 0;

  const handleSaveDraft = () => {
    const next = saveMainsDraft({
      questionId: selected.id,
      subjectId: selected.subjectId,
      answerText: editorText,
      wordCount,
      updatedAt: new Date().toISOString(),
      submitted: currentDraft?.submitted || false,
      automatedScorePct: currentDraft?.automatedScorePct,
      criteria: currentDraft?.criteria
    });
    setDrafts(next);
    onDataChanged();
  };

  const handleEvaluate = () => {
    const evalRes = evaluateDescriptiveDraft(selected, editorText);
    const next = saveMainsDraft({
      questionId: selected.id,
      subjectId: selected.subjectId,
      answerText: editorText,
      wordCount,
      updatedAt: new Date().toISOString(),
      submitted: true,
      automatedScorePct: evalRes.automatedScorePct,
      criteria: evalRes.criteria
    });
    setDrafts(next);
    setShowModelComparison(true);
    onDataChanged();
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#92400E]">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <div>
          <strong>Mains Descriptive Workspace &amp; Answer-Writing Lab ({allMains.length} Questions across 14 Subjects):</strong> Automated 8-criterion rubric feedback is strictly for self-assessment and practice structure — it is <strong>NOT</strong> an official TNPSC human evaluation score.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Question Selector */}
        <div className="lg:col-span-4 bg-white border border-[#E8E2DA] rounded-2xl p-3 space-y-2.5">
          <div className="flex flex-col gap-2">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search Mains question or section..."
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8E2DA] text-xs"
            />
            <select
              value={subjectFilter}
              onChange={e => setSubjectFilter(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] text-xs bg-white"
            >
              <option value="all">All Subjects ({allMains.length} Questions)</option>
              {subjects.map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </div>
          <div className="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
            {filtered.map(item => {
              const d = drafts[item.id];
              const active = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectQuestion(item)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                    active
                      ? 'bg-[#E6F4EA] border-[#166534] text-[#1A365D]'
                      : 'bg-[#FAF8F5] border-[#E8E2DA] hover:bg-white text-[#2D3748]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                    <span className="font-bold text-[#166534]">{item.subjectTitle}</span>
                    <span className="text-[#5F6368]">{item.marks} Marks</span>
                  </div>
                  <div className="font-semibold text-xs mt-0.5 line-clamp-2">{item.title}</div>
                  <div className="flex items-center justify-between mt-1 text-[10px]">
                    <span className="text-[#5F6368]">{item.classification}</span>
                    {d?.submitted ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#166534] text-white font-semibold">
                        Evaluated ({d.automatedScorePct}%)
                      </span>
                    ) : d ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] font-semibold">Draft Saved</span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Answer Writing Lab + Model Comparison */}
        <div className="lg:col-span-8 space-y-3">
          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold">{selected.subjectTitle}</span>
                <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1E40AF] font-bold">{selected.classification}</span>
                <span className="px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] text-[#5F6368]">
                  {selected.marks} Marks • {selected.suggestedLength}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowModelComparison(v => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A365D] text-white text-xs font-semibold hover:bg-[#2A4A7F]"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showModelComparison ? 'Hide Model Answer' : 'View Model Answer'}</span>
              </button>
            </div>

            <h3 className="font-serif text-base font-bold text-[#1A365D]">{selected.title}</h3>
            <p className="text-xs sm:text-sm text-[#2D3748] bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2DA]">
              {selected.question}
            </p>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="font-semibold text-[#1A365D]">Key Provisions:</span>
              {selected.cpcProvisions.map(p => (
                <span key={p} className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#374151] font-mono text-[10px]">
                  {p}
                </span>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-[#1A365D] flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5 text-[#166534]" />
                  <span>Your Descriptive Answer Draft</span>
                </label>
                <span className="font-mono text-[11px] text-[#5F6368]">
                  {wordCount} words {currentDraft?.updatedAt ? `• Saved ${new Date(currentDraft.updatedAt).toLocaleTimeString()}` : ''}
                </span>
              </div>
              <textarea
                rows={8}
                value={editorText}
                onChange={e => setEditorText(e.target.value)}
                placeholder="Structure your answer: 1. Introduction & Issues  2. Relevant Statutory Provisions  3. Legal Principles & Case Law Application  4. Conclusion..."
                className="w-full p-3 rounded-xl border border-[#E8E2DA] text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-[#166534]"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#166534] text-[#166534] text-xs font-semibold hover:bg-[#E6F4EA]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Draft</span>
                </button>
                <button
                  type="button"
                  onClick={handleEvaluate}
                  disabled={wordCount < 10}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit for Automated 8-Criterion Feedback</span>
                </button>
              </div>
            </div>
          </div>

          {/* 8-Criterion Automated Evaluation */}
          {currentDraft?.submitted && currentDraft.criteria && (
            <div className="bg-white border border-[#166534] rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                  <h4 className="font-serif font-bold text-sm text-[#1A365D]">
                    Automated 8-Criterion Feedback (Self-Assessment: {currentDraft.automatedScorePct}%)
                  </h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E]">
                  Automated Rubric • Not Official TNPSC Score
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {currentDraft.criteria.map(c => (
                  <div key={c.criterion} className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                    <div className="flex items-center justify-between font-semibold text-[#1A365D]">
                      <span>{c.criterion}</span>
                      <span className="font-mono text-[#166534]">{c.scoreOutOf10}/10</span>
                    </div>
                    <p className="text-[11px] text-[#4A5568] mt-1">{c.feedback}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Side-by-side Model Answer & Examiner Rubric */}
          {showModelComparison && (
            <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 space-y-3 text-xs">
              <div className="flex items-center gap-2 font-serif font-bold text-sm text-[#1A365D]">
                <Scale className="w-4 h-4 text-[#166534]" />
                <span>Model Answer Structure, Key Points &amp; Case Law</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5">
                  <div className="font-bold text-[#1A365D] flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-[#166534]" />
                    <span>1. Issue Framing</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
                    {selected.issueFraming.map(i => <li key={i}>{i}</li>)}
                  </ul>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-1.5">
                  <div className="font-bold text-[#1A365D]">2. Leading Cases to Cite</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
                    {selected.leadingCases.map(c => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#E6F4EA] border border-[#BBF7D0] space-y-1.5">
                <div className="font-bold text-[#166534]">3. Key Points Expected in Model Answer</div>
                <ul className="list-disc pl-4 space-y-1 text-[#1A365D]">
                  {selected.modelPoints.map(pt => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-1">
                <div className="font-bold text-[#991B1B]">4. Common Mistakes to Avoid</div>
                <ul className="list-disc pl-4 space-y-1 text-[#7F1D1D]">
                  {selected.commonMistakes.map(cm => <li key={cm}>{cm}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

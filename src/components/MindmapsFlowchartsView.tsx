import React, { useState } from 'react';
import type { ExamTrack } from '../types';
import { SUBJECT_FLOWCHARTS, JUDGEMENT_CHAINS } from '../data/mindmaps';
import {
  GitBranch,
  Scale,
  ArrowDown,
  AlertTriangle,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface MindmapsFlowchartsViewProps {
  examTrack?: ExamTrack;
}

export const MindmapsFlowchartsView: React.FC<MindmapsFlowchartsViewProps> = ({
  examTrack = 'tn-civil-judge'
}) => {
  const [activeTab, setActiveTab] = useState<'subjects' | 'judgements'>('subjects');
  const [selectedFlowId, setSelectedFlowId] = useState<string>(SUBJECT_FLOWCHARTS[0].id);
  const [selectedChainId, setSelectedChainId] = useState<string>(JUDGEMENT_CHAINS[0].id);

  const isCJ = examTrack === 'tn-civil-judge';
  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentSoft = isCJ
    ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/20'
    : 'bg-[#FCE8EF] text-[#C70234] border-[#C70234]/20';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  const activeFlow =
    SUBJECT_FLOWCHARTS.find(f => f.id === selectedFlowId) || SUBJECT_FLOWCHARTS[0];
  const activeChain =
    JUDGEMENT_CHAINS.find(c => c.id === selectedChainId) || JUDGEMENT_CHAINS[0];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* Compact Header */}
      <div className={`bg-white rounded-xl border border-[#DADCE0] border-t-4 ${accentBorderTop} p-4 sm:p-5 shadow-xs space-y-3`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${accentSoft}`}>
              <GitBranch className="w-3 h-3" />
              <span>Visual Legal Maps & Process Flows</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#202124]">
              Mindmaps & Flowcharts
            </h1>
            <p className="text-xs text-[#5F6368] font-serif">
              Visual step-by-step lifecycles for every core subject and chronological Supreme Court judgement chains.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('subjects')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                activeTab === 'subjects'
                  ? `${accentBg} text-white border-transparent shadow-xs`
                  : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:bg-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Subjects ({SUBJECT_FLOWCHARTS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('judgements')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                activeTab === 'judgements'
                  ? `${accentBg} text-white border-transparent shadow-xs`
                  : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:bg-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Judgement Chains ({JUDGEMENT_CHAINS.length})</span>
            </button>
          </div>
        </div>

        {/* Selector Pills (2-Col Grid on Mobile, Wrapped on Tablet/Desktop) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
          {activeTab === 'subjects'
            ? SUBJECT_FLOWCHARTS.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFlowId(f.id)}
                  className={`px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-semibold border transition-colors text-left leading-tight ${
                    selectedFlowId === f.id
                      ? 'bg-[#FBBC05] text-[#202124] border-[#F59E0B] shadow-2xs'
                      : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:bg-white'
                  }`}
                >
                  {f.shortName} · {f.kind === 'flowchart' ? 'Flow' : 'Map'}
                </button>
              ))
            : JUDGEMENT_CHAINS.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChainId(c.id)}
                  className={`px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-semibold border transition-colors text-left leading-tight ${
                    selectedChainId === c.id
                      ? 'bg-[#FBBC05] text-[#202124] border-[#F59E0B] shadow-2xs'
                      : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:bg-white'
                  }`}
                >
                  {c.title}
                </button>
              ))}
        </div>
      </div>

      {/* TAB 1: SUBJECT FLOWCHART / MINDMAP VISUALIZER */}
      {activeTab === 'subjects' && (
        <div className="bg-white rounded-xl border border-[#DADCE0] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F0ECE6]">
            <div>
              <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${accentSoft}`}>
                {activeFlow.subject} · {activeFlow.kind}
              </span>
              <h2 className="font-serif font-bold text-lg text-[#202124] mt-1">
                {activeFlow.title}
              </h2>
              <p className="text-xs text-[#5F6368] font-serif">{activeFlow.subtitle}</p>
            </div>
            <span className="text-[11px] font-mono font-semibold text-[#5F6368] bg-[#F8F9FA] px-2.5 py-1 rounded-lg border border-[#DADCE0]">
              {activeFlow.nodes.length} Connected Nodes
            </span>
          </div>

          {/* Connected Flowchart / Mindmap Nodes */}
          <div className="max-w-4xl mx-auto">
            {activeFlow.nodes.map((node, idx) => (
              <React.Fragment key={node.step}>
                <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] hover:bg-white hover:border-[#166534]/40 p-3.5 transition-all flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg ${accentBg} text-[#FBBC05] font-mono text-xs font-extrabold flex items-center justify-center shrink-0`}>
                    {node.step}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                      <h3 className={`font-serif font-bold text-[15px] sm:text-base leading-snug break-words ${accentText}`}>
                        {node.title}
                      </h3>
                      {node.provision && (
                        <span className="self-start sm:self-auto px-2 py-0.5 rounded bg-[#FEF7E0] border border-[#F59E0B]/30 text-[#92400E] font-mono text-[11px] font-bold break-words">
                          {node.provision}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] sm:text-sm text-[#202124] font-serif leading-relaxed break-words">
                      {node.detail}
                    </p>
                    {node.trap && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#92400E] bg-[#FEF7E0]/80 px-2 py-0.5 rounded border border-[#F59E0B]/30 mt-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span>Trap: {node.trap}</span>
                      </div>
                    )}
                  </div>
                </div>

                {idx < activeFlow.nodes.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className={`w-4 h-4 ${accentText}`} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: LANDMARK JUDGEMENTS EVOLUTION FLOWCHART */}
      {activeTab === 'judgements' && (
        <div className="bg-white rounded-xl border border-[#DADCE0] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F0ECE6]">
            <div>
              <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${accentSoft}`}>
                {activeChain.subject}
              </span>
              <h2 className="font-serif font-bold text-lg text-[#202124] mt-1">
                {activeChain.title}
              </h2>
              <p className="text-xs text-[#5F6368] font-serif flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{activeChain.theme}</span>
              </p>
            </div>
            <span className="text-[11px] font-mono font-semibold text-[#5F6368] bg-[#F8F9FA] px-2.5 py-1 rounded-lg border border-[#DADCE0]">
              {activeChain.cases.length} Landmark Rulings
            </span>
          </div>

          <div className="max-w-4xl mx-auto">
            {activeChain.cases.map((c, idx) => (
              <React.Fragment key={`${activeChain.id}-${c.year}`}>
                <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] hover:bg-white p-3.5 flex items-start gap-3 transition-all">
                  <span className="px-2.5 py-1 rounded-lg bg-[#FBBC05] text-[#202124] font-mono text-xs font-extrabold shrink-0">
                    {c.year}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className={`font-serif font-bold text-sm sm:text-base ${accentText}`}>
                        {c.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold border ${accentSoft}`}>
                        {c.provision}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#202124] font-serif leading-snug">
                      {c.shift}
                    </p>
                  </div>
                </div>

                {idx < activeChain.cases.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className={`w-4 h-4 ${accentText}`} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

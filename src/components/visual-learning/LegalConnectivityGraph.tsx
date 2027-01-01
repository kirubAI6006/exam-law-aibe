import React from 'react';
import type { LegalConnectivityEdge } from '../../types/visualLearning';
import { ArrowRight, Link2 } from 'lucide-react';

interface LegalConnectivityGraphProps {
  edges: LegalConnectivityEdge[];
  onNavigateSubject: (subjectId: string, nodeId?: string) => void;
}

export const LegalConnectivityGraph: React.FC<LegalConnectivityGraphProps> = ({
  edges,
  onNavigateSubject
}) => {
  if (edges.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-[#DADCE0] p-6 text-center text-xs text-[#5F6368]">
        Cross-subject connectivity edges for this subject will appear as linked modules are enabled.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {edges.map(edge => (
        <div
          key={edge.id}
          className="bg-white rounded-xl border border-[#DADCE0] p-3.5 sm:p-4 space-y-2 hover:border-[#166534]/50 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-2 text-xs">
            <button
              type="button"
              onClick={() => onNavigateSubject(edge.fromSubjectId, edge.fromNodeId)}
              className="w-full sm:w-auto text-left break-words px-2.5 py-1.5 sm:py-1 rounded-lg bg-[#E6F4EA] text-[#166534] border border-[#166534]/30 font-semibold hover:bg-[#166534] hover:text-white transition-colors"
            >
              {edge.fromLabel}
            </button>

            <span className="self-start sm:self-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 font-mono text-[10px] font-bold shrink-0">
              <Link2 className="w-3 h-3" />
              {edge.relation}
              <ArrowRight className="w-3 h-3" />
            </span>

            <button
              type="button"
              onClick={() => onNavigateSubject(edge.toSubjectId, edge.toNodeId)}
              className="w-full sm:w-auto text-left break-words px-2.5 py-1.5 sm:py-1 rounded-lg bg-[#E8F0FE] text-[#1A73E8] border border-[#1A73E8]/30 font-semibold hover:bg-[#1A73E8] hover:text-white transition-colors"
            >
              {edge.toLabel}
            </button>
          </div>

          <p className="text-xs text-[#2D3748] leading-relaxed">{edge.legalExplanation}</p>
          <div className="text-[11px] font-mono text-[#5F6368]">
            Statutory Authority: {edge.sourceReference}
          </div>
        </div>
      ))}
    </div>
  );
};

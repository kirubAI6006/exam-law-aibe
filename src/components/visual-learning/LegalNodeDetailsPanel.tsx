import React from 'react';
import type { VisualMindNode, LegalConnectivityEdge } from '../../types/visualLearning';
import {
  BookOpen,
  Scale,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  Play,
  Link2,
  FileText,
  X,
  Bookmark
} from 'lucide-react';

interface LegalNodeDetailsPanelProps {
  node: VisualMindNode | null;
  connectedEdges: LegalConnectivityEdge[];
  relatedMcqCount: number;
  isBookmarked?: boolean;
  onToggleBookmark?: (nodeId: string) => void;
  onPracticeTopic?: () => void;
  onNavigateSubjectNode?: (subjectId: string, nodeId?: string) => void;
  onOpenNotesTab?: (tab: string) => void;
  onClose?: () => void;
}

export const LegalNodeDetailsPanel: React.FC<LegalNodeDetailsPanelProps> = ({
  node,
  connectedEdges,
  relatedMcqCount,
  isBookmarked = false,
  onToggleBookmark,
  onPracticeTopic,
  onNavigateSubjectNode,
  onOpenNotesTab,
  onClose
}) => {
  if (!node) {
    return (
      <div className="bg-white rounded-xl border border-[#DADCE0] p-4 text-center space-y-2">
        <BookOpen className="w-6 h-6 text-[#166534] mx-auto opacity-70" />
        <p className="text-xs font-serif text-[#5F6368]">
          Select any node in the mind map to inspect its statutory provision, ingredients, exceptions, case law, verification metadata, and linked MCQs.
        </p>
      </div>
    );
  }

  const statusColor =
    node.statutory.verificationStatus === 'Verified'
      ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
      : node.statutory.verificationStatus === 'Historical provision'
      ? 'bg-[#F1F3F4] text-[#4A5568] border-[#DADCE0]'
      : 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40';

  return (
    <aside
      aria-label="Legal node details"
      className="bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 space-y-3.5 text-[13px] sm:text-xs font-sans shadow-xs leading-relaxed"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#F0ECE6]">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold ${statusColor}`}>
              <CheckCircle2 className="w-3 h-3 inline mr-0.5" />
              {node.statutory.verificationStatus}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 font-mono text-[10px] font-bold">
              {node.examImportance} · {node.difficulty}
            </span>
          </div>
          <h3 className="font-serif text-base font-bold text-[#202124] leading-snug">
            {node.title}
          </h3>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(node.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark node'}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark for revision'}
              className={`p-1 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'bg-[#FEF7E0] text-[#D97706] border-[#F59E0B]/60'
                  : 'text-[#5F6368] border-transparent hover:bg-[#F1F3F4]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details panel"
              className="p-1 rounded-lg text-[#5F6368] hover:bg-[#F1F3F4]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Concept Explanation */}
      <div className="space-y-1">
        <div className="text-[10px] font-mono font-bold uppercase text-[#5F6368]">Concept Explanation</div>
        <p className="text-[#2D3748] leading-relaxed">{node.detailedExplanation}</p>
      </div>

      {/* 2. Statutory Provision & Version Control */}
      <div className="p-2.5 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] space-y-1">
        <div className="text-[10px] font-mono font-bold uppercase text-[#166534]">Statutory Provision &amp; Version</div>
        <div className="font-semibold text-[#202124]">{node.statutory.actName}</div>
        <div className="font-mono text-[11px] text-[#166534] font-bold">{node.statutory.provision}</div>
        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#5F6368] pt-1">
          <span>Version: {node.statutory.lawVersion} · Reviewed {node.statutory.lastReviewedDate}</span>
          <a
            href={node.statutory.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#1A73E8] hover:underline font-semibold"
          >
            <span>India Code</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 3. Essential Ingredients */}
      {node.ingredients && node.ingredients.length > 0 && (
        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold uppercase text-[#166534]">Essential Ingredients</div>
          <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
            {node.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. Exceptions & Traps */}
      {node.exceptions && node.exceptions.length > 0 && (
        <div className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] space-y-1">
          <div className="text-[10px] font-mono font-bold uppercase text-[#991B1B] flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Exceptions &amp; Exam Pitfalls</span>
          </div>
          <ul className="list-disc pl-4 space-y-1 text-[#7F1D1D]">
            {node.exceptions.map((ex, idx) => (
              <li key={idx}>{ex}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 5. Consequences / Remedies */}
      {((node.consequences && node.consequences.length > 0) || (node.remedies && node.remedies.length > 0)) && (
        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold uppercase text-[#B45309]">Consequences &amp; Remedies</div>
          <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
            {[...(node.consequences || []), ...(node.remedies || [])].map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 6. Related Case-Law Principles */}
      {node.caseLawPrinciples && node.caseLawPrinciples.length > 0 && (
        <div className="p-2.5 rounded-lg bg-[#FEF7E0]/70 border border-[#F59E0B]/40 space-y-1">
          <div className="text-[10px] font-mono font-bold uppercase text-[#92400E] flex items-center gap-1">
            <Scale className="w-3 h-3" />
            <span>Landmark Case-Law Principles</span>
          </div>
          <ul className="list-disc pl-4 space-y-1 text-[#78350F]">
            {node.caseLawPrinciples.map((c, idx) => (
              <li key={idx}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 7. Connected Cross-Subject Provisions */}
      {connectedEdges.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono font-bold uppercase text-[#1A73E8] flex items-center gap-1">
            <Link2 className="w-3 h-3" />
            <span>Connected Provisions</span>
          </div>
          <div className="space-y-1.5">
            {connectedEdges.map(edge => (
              <button
                key={edge.id}
                type="button"
                onClick={() => onNavigateSubjectNode?.(edge.toSubjectId, edge.toNodeId)}
                className="w-full text-left p-2 rounded-lg border border-[#E8E2DA] hover:border-[#1A73E8] bg-[#F8F9FA] transition-colors"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold text-[#1A73E8]">{edge.toLabel}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-[#DADCE0] text-[#5F6368]">
                    {edge.relation}
                  </span>
                </div>
                <p className="text-[11px] text-[#4A5568] mt-0.5">{edge.legalExplanation}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 8 & 9. Related MCQs + Study Notes Integration */}
      <div className="pt-2 border-t border-[#F0ECE6] flex flex-wrap items-center gap-2">
        {onPracticeTopic && relatedMcqCount > 0 && (
          <button
            type="button"
            onClick={onPracticeTopic}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-xs transition-colors"
          >
            <Play className="w-3.5 h-3.5 text-[#FBBC05]" />
            <span>Practise This Topic ({relatedMcqCount} MCQs)</span>
          </button>
        )}
        {node.noteLinkTab && onOpenNotesTab && (
          <button
            type="button"
            onClick={() => onOpenNotesTab(node.noteLinkTab!)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#FEF7E0] hover:bg-[#FBBC05] text-[#92400E] hover:text-[#202124] border border-[#F59E0B]/40 font-semibold text-xs transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Study Notes</span>
          </button>
        )}
      </div>
    </aside>
  );
};

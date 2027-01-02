import React from 'react';
import type { VisualFlowchart, FlowchartNodeShape } from '../../types/visualLearning';
import {
  AlertTriangle,
  ArrowDown,
  ExternalLink,
  Clock,
  Scale,
  CheckCircle2
} from 'lucide-react';

interface FlowchartViewerProps {
  flowcharts: VisualFlowchart[];
}

function shapeStyle(shape: FlowchartNodeShape): { wrapper: string; badge: string; label: string } {
  switch (shape) {
    case 'terminator':
      return {
        wrapper: 'rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#0F766E] text-white border-[#1E3A8A] px-4 py-3.5 shadow-xs',
        badge: 'bg-white/20 text-[#FDE047] border-white/30',
        label: 'START / TERMINATOR'
      };
    case 'decision':
      return {
        wrapper: 'rounded-xl bg-[#FEF7E0] text-[#1E293B] border-2 border-[#D97706] p-3.5 shadow-2xs',
        badge: 'bg-[#F59E0B] text-white border-[#D97706]',
        label: '◆ DECISION GATE'
      };
    case 'document':
      return {
        wrapper: 'rounded-xl rounded-tr-none bg-[#EFF6FF] text-[#1E293B] border-2 border-[#3B82F6]/60 p-3.5 shadow-2xs',
        badge: 'bg-[#1D4ED8] text-white border-[#1D4ED8]',
        label: 'DOCUMENT / PLEADING'
      };
    case 'exception':
      return {
        wrapper: 'rounded-xl bg-[#FFF1F2] text-[#881337] border-2 border-dashed border-[#E11D48] p-3.5 shadow-2xs',
        badge: 'bg-[#E11D48] text-white border-[#E11D48]',
        label: 'EXCEPTION / BAR'
      };
    case 'outcome':
      return {
        wrapper: 'rounded-2xl bg-[#ECFDF5] text-[#065F46] border-2 border-[#059669] p-3.5 shadow-2xs',
        badge: 'bg-[#059669] text-white border-[#059669]',
        label: 'OUTCOME / REMEDY'
      };
    default:
      return {
        wrapper: 'rounded-xl bg-[#F0F9FF] text-[#0F172A] border border-[#7DD3FC] p-3.5 shadow-2xs',
        badge: 'bg-[#0284C7] text-white border-[#0284C7]',
        label: 'PROCESS STEP'
      };
  }
}

export const FlowchartViewer: React.FC<FlowchartViewerProps> = ({ flowcharts }) => {
  if (flowcharts.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-[#DADCE0] p-6 text-center text-xs text-[#5F6368]">
        Procedural flowcharts for this subject are scheduled in the upcoming phase.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {flowcharts.map(flow => (
        <div key={flow.id} className="bg-white rounded-xl border border-[#DADCE0] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-[#F0ECE6]">
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#202124]">{flow.title}</h3>
              <p className="text-xs text-[#5F6368] mt-0.5">{flow.subtitle}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] border border-[#166534]/30 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                {flow.verificationStatus}
              </span>
              <a
                href={flow.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#1A73E8] hover:underline"
              >
                <span>Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {flow.localRuleNote && (
            <div className="p-2.5 rounded-lg bg-[#FEF7E0] border border-[#F59E0B]/50 text-xs text-[#78350F] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
              <div>
                <strong>Local Rules / State Notification Warning:</strong> {flow.localRuleNote}
              </div>
            </div>
          )}

          {/* Connected Flowchart Steps */}
          <div className="space-y-2.5">
            {flow.steps.map((step, idx) => {
              const st = shapeStyle(step.shape);
              return (
                <div key={step.id} className="space-y-2">
                  <div className={`border ${st.wrapper} space-y-1.5 overflow-hidden`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${st.badge}`}>
                          {st.label}
                        </span>
                        <h4 className="font-serif font-bold text-xs sm:text-sm break-words">{step.title}</h4>
                      </div>
                      <span className={`text-[10px] sm:text-[11px] font-mono break-words ${step.shape === 'terminator' ? 'text-white/90' : 'text-[#5F6368]'}`}>
                        {step.statutoryRef}
                      </span>
                    </div>

                    <p className={`text-xs leading-relaxed ${step.shape === 'terminator' ? 'text-white/90' : 'text-[#4A5568]'}`}>
                      {step.description}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px]">
                      {step.timeLimit && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/80 border border-[#DADCE0] text-[#202124] font-mono">
                          <Clock className="w-3 h-3 text-[#B45309]" />
                          {step.timeLimit}
                        </span>
                      )}
                      {step.remedyOrAppeal && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/80 border border-[#166534]/30 text-[#166534] font-semibold">
                          <Scale className="w-3 h-3" />
                          {step.remedyOrAppeal}
                        </span>
                      )}
                    </div>

                    {step.localRuleWarning && (
                      <div className="text-[11px] text-[#92400E] bg-white/75 px-2 py-1 rounded border border-[#F59E0B]/40">
                        <strong>Local Rule:</strong> {step.localRuleWarning}
                      </div>
                    )}

                    {/* Explicit Decision Branches */}
                    {step.branches && step.branches.length > 0 && (
                      <div className="pt-1.5 flex flex-wrap gap-1.5 sm:gap-2">
                        {step.branches.map((br, bIdx) => (
                          <span
                            key={bIdx}
                            className={`text-[10px] sm:text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg border break-words whitespace-normal ${
                              br.tone === 'positive'
                                ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/40'
                                : br.tone === 'negative'
                                ? 'bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]'
                                : 'bg-white text-[#202124] border-[#DADCE0]'
                            }`}
                          >
                            ↳ {br.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {idx < flow.steps.length - 1 && (
                    <div className="flex justify-center">
                      <ArrowDown className="w-4 h-4 text-[#A0AEC0]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

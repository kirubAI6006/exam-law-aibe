import React from 'react';
import type { JudicialDecisionTree as JudicialDecisionTreeModel } from '../../types/visualLearning';
import { Gavel, Scale, CheckCircle2, ExternalLink, AlertTriangle } from 'lucide-react';

interface JudicialDecisionTreeProps {
  trees: JudicialDecisionTreeModel[];
}

export const JudicialDecisionTree: React.FC<JudicialDecisionTreeProps> = ({ trees }) => {
  if (trees.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-[#DADCE0] p-6 text-center text-xs text-[#5F6368]">
        Judge-oriented decision trees for this subject are scheduled in the upcoming phase.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {trees.map(tree => (
        <div
          key={tree.id}
          className="bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 sm:p-5 space-y-4 text-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-2.5 border-b border-[#F0ECE6]">
            <div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold uppercase mb-1">
                <Gavel className="w-3 h-3" />
                Judge-Oriented Bench Analysis
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#202124]">{tree.title}</h3>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold">
                <CheckCircle2 className="w-3 h-3" />
                {tree.verificationStatus}
              </span>
              <a
                href={tree.statutorySourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#1A73E8] hover:underline"
              >
                <span>Statute</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#F8F9FA] border border-[#DADCE0] space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase text-[#5F6368]">1. Material Facts</div>
              <p className="text-[#202124] leading-relaxed">{tree.materialFacts}</p>
            </div>
            <div className="p-3 rounded-lg bg-[#FEF7E0]/60 border border-[#F59E0B]/40 space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase text-[#92400E]">2. Legal Issue &amp; 3. Applicable Statute</div>
              <p className="font-semibold text-[#202124]">{tree.legalIssue}</p>
              <p className="font-mono text-[11px] text-[#166534] font-bold pt-1">{tree.applicableProvision}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-white border border-[#E8E2DA] space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase text-[#166534]">4. Essential Statutory Ingredients</div>
              <ul className="list-disc pl-4 space-y-1 text-[#2D3748]">
                {tree.essentialIngredients.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-white border border-[#E8E2DA] space-y-1.5">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-[#1A73E8]">5. Burden of Proof</div>
                <p className="text-[#2D3748] mt-0.5">{tree.burdenOfProof}</p>
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-[#1A73E8]">6. Evidence Required</div>
                <ul className="list-disc pl-4 space-y-0.5 text-[#2D3748] mt-0.5">
                  {tree.evidenceRequired.map((ev, i) => <li key={i}>{ev}</li>)}
                </ul>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#FEF2F2]/60 border border-[#FECACA] space-y-1.5">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-[#991B1B] flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  <span>7. Defences &amp; 8. Exceptions</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-[#7F1D1D] mt-0.5">
                  {[...tree.availableDefences, ...tree.exceptions].map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* 9. Judicial Interpretation (explicitly separated from statutory text) */}
          <div className="p-3 rounded-lg bg-[#FEF7E0]/70 border border-[#F59E0B]/40 space-y-1">
            <div className="text-[10px] font-mono font-bold uppercase text-[#92400E] flex items-center gap-1">
              <Scale className="w-3 h-3" />
              <span>9. Judicial Interpretation (Case Law)</span>
            </div>
            <p className="text-[#78350F] leading-relaxed">{tree.judicialInterpretation}</p>
            {tree.academicNote && (
              <p className="text-[11px] text-[#5F6368] italic pt-1">Academic Distinction: {tree.academicNote}</p>
            )}
          </div>

          {/* 10 & 11. Possible Findings, Consequences & Remedies */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold uppercase text-[#166534]">10. Possible Findings &amp; 11. Legal Consequences / Remedies</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {tree.possibleFindings.map((pf, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#E6F4EA]/50 border border-[#166534]/30 space-y-1">
                  <div className="font-mono text-[11px] font-bold text-[#92400E]">IF: {pf.condition}</div>
                  <div className="font-semibold text-[#166534]">FINDING: {pf.finding}</div>
                  <div className="text-[#2D3748]">REMEDY: {pf.consequenceAndRemedy}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

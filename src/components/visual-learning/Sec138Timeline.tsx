import React, { useState } from 'react';
import { Clock, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

interface TimelineStage {
  id: string;
  step: string;
  title: string;
  period: string;
  provision: string;
  startingEvent: string;
  consequence: string;
  examTrap: string;
}

const STAGES: TimelineStage[] = [
  {
    id: 'st-1',
    step: '01',
    title: 'Cheque Presentation',
    period: 'Within 3 Months',
    provision: 'Sec. 138 Proviso (a) · RBI Circular (2012)',
    startingEvent: 'Date written on the cheque (or shorter validity period if specified).',
    consequence: 'Cheque may be presented any number of times within 3-month validity (MSR Leathers 2013).',
    examTrap: 'Statutory text says "6 months", but RBI reduced validity to 3 MONTHS w.e.f. 1 April 2012!'
  },
  {
    id: 'st-2',
    step: '02',
    title: 'Bank Dishonour & Return Memo',
    period: 'Trigger Event',
    provision: 'Sec. 138 & Sec. 146 NI Act',
    startingEvent: 'Receipt of bank return memo ("Funds Insufficient", "Exceeds Arrangement", "Account Closed", "Stop Payment", "Signature Mismatch").',
    consequence: 'Sec. 146 makes official bank slip with dishonour mark prima facie evidence of dishonour.',
    examTrap: 'Stop-payment (Modi Cements) & Account Closed (NEPC Micon) BOTH attract Sec. 138!'
  },
  {
    id: 'st-3',
    step: '03',
    title: 'Written Demand Notice',
    period: 'Within 30 Days',
    provision: 'Sec. 138 Proviso (b)',
    startingEvent: 'Date payee/holder receives information of dishonour from bank.',
    consequence: 'Must demand exact CHEQUE AMOUNT in writing; omnibus demand exceeding cheque amount without breakup invalidates notice (Suman Sethi).',
    examTrap: '30 days is STRICT and CANNOT be condoned under Sec. 142(b) (condonation applies ONLY to complaint filing, not notice)!'
  },
  {
    id: 'st-4',
    step: '04',
    title: 'Drawer’s Grace Period to Pay',
    period: '15 Clear Days',
    provision: 'Sec. 138 Proviso (c)',
    startingEvent: 'Date of RECEIPT of demand notice by drawer (not date of dispatch!).',
    consequence: 'If drawer pays within 15 days, NO offence is committed. Refusal/unclaimed at correct address = deemed service (C.C. Alavi Haji 2007).',
    examTrap: 'Premature complaint filed BEFORE expiry of full 15 days is NOT maintainable (Yogendra Pratap Singh 2014)!'
  },
  {
    id: 'st-5',
    step: '05',
    title: 'Cause of Action Arises',
    period: 'Day 16',
    provision: 'Sec. 138(c) r/w Sec. 142(1)(b)',
    startingEvent: 'Day immediately following expiry of 15-day payment window.',
    consequence: 'Offence under Sec. 138 is legally complete ONLY on expiry of the 15-day failure to pay.',
    examTrap: 'Exclude the date of receipt of notice & the 15th day when computing Day 1 of the 1-month window (Econ Antri Ltd. 2014).'
  },
  {
    id: 'st-6',
    step: '06',
    title: 'Filing Complaint (+ Condonation)',
    period: 'Within 1 Month',
    provision: 'Sec. 142(1)(b) Proviso & Sec. 142(2)',
    startingEvent: 'Date cause of action arose (Day 16).',
    consequence: 'Court may condone delay u/s 142(1)(b) Proviso on "sufficient cause". Jurisdiction u/s 142(2): Payee’s bank branch (account-payee cheque) or Drawee bank branch (over-the-counter).',
    examTrap: 'Note: "1 Month" (calendar month), NOT 30 days! And 2015 Amendment Sec. 142(2) superseded Dashrath Rupsingh Rathod.'
  }
];

export const Sec138Timeline: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(STAGES[0].id);
  const active = STAGES.find(s => s.id === selectedId) || STAGES[0];

  return (
    <div className="bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 sm:p-5 space-y-4 font-sans text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#F0ECE6]">
        <div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold uppercase mb-1">
            <Clock className="w-3 h-3" />
            Interactive Section 138 Statutory Clock
          </span>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#202124]">
            3 Months → 30 Days → 15 Days → 1 Month (+ Sec. 142 Condonation)
          </h3>
        </div>
        <span className="text-[11px] font-mono text-[#5F6368]">Click any stage below to inspect rules &amp; traps</span>
      </div>

      {/* Interactive Horizontal Stage Strip */}
      <div className="flex items-stretch gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => {
          const isSelected = st.id === active.id;
          return (
            <React.Fragment key={st.id}>
              <button
                type="button"
                onClick={() => setSelectedId(st.id)}
                className={`min-w-[140px] flex-1 text-left p-2.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-[#166534] text-white border-[#166534] shadow-xs'
                    : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:border-[#166534]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-[#FBBC05] text-[#202124]' : 'bg-white text-[#166534] border border-[#166534]/20'}`}>
                    {st.step}
                  </span>
                  <span className={`font-mono text-[10px] font-bold ${isSelected ? 'text-[#FBBC05]' : 'text-[#92400E]'}`}>
                    {st.period}
                  </span>
                </div>
                <div className="font-serif font-bold text-xs mt-1.5 leading-snug">{st.title}</div>
              </button>
              {idx < STAGES.length - 1 && (
                <div className="flex items-center shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 text-[#A0AEC0]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Stage Inspector */}
      <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif text-sm font-bold text-[#166534]">
            Stage {active.step}: {active.title} ({active.period})
          </h4>
          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#DADCE0] text-[#166534]">
            {active.provision}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-lg bg-white border border-[#DADCE0]">
            <div className="font-mono text-[10px] font-bold uppercase text-[#5F6368]">Starting Event</div>
            <p className="text-[#202124] mt-0.5">{active.startingEvent}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-white border border-[#DADCE0]">
            <div className="font-mono text-[10px] font-bold uppercase text-[#166534] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Legal Consequence</span>
            </div>
            <p className="text-[#202124] mt-0.5">{active.consequence}</p>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#7F1D1D] flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
          <div>
            <strong>Common Exam Trap:</strong> {active.examTrap}
          </div>
        </div>
      </div>
    </div>
  );
};

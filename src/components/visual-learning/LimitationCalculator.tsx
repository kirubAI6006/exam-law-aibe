import React, { useState, useMemo } from 'react';
import { SCHEDULE_PRESETS, computeLimitation } from '../../utils/limitationCalc';
import { Calculator, AlertTriangle, CheckCircle2, XCircle, Calendar } from 'lucide-react';

export const LimitationCalculator: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('art-54');
  const [accrualDate, setAccrualDate] = useState<string>('2023-03-01');
  const [filingDate, setFilingDate] = useState<string>('2026-02-20');
  const [excludedDays, setExcludedDays] = useState<number>(0);
  const [acknowledgmentDate, setAcknowledgmentDate] = useState<string>('');
  const [courtClosedOnExpiry, setCourtClosedOnExpiry] = useState<boolean>(false);

  const result = useMemo(
    () =>
      computeLimitation({
        presetId,
        accrualDate,
        filingDate,
        excludedDays,
        acknowledgmentDate,
        courtClosedOnExpiry
      }),
    [presetId, accrualDate, filingDate, excludedDays, acknowledgmentDate, courtClosedOnExpiry]
  );

  return (
    <div className="bg-white rounded-xl border border-[#DADCE0] border-t-4 border-t-[#166534] p-4 sm:p-5 space-y-4 text-xs font-sans">
      <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-[#F0ECE6]">
        <div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold uppercase mb-1">
            <Calculator className="w-3 h-3" />
            Educational Limitation Computation Engine
          </span>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#202124]">
            Interactive Schedule Article &amp; Date Calculator
          </h3>
        </div>
        <span className="text-[11px] font-mono text-[#5F6368]">Leap-Year Accurate · Sec. 3, 4, 12, 14, 18, 19</span>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="block font-mono text-[10px] font-bold uppercase text-[#5F6368] mb-1">
            1. Select Applicable Schedule Article (Mandatory)
          </label>
          <select
            value={presetId}
            onChange={e => setPresetId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#DADCE0] bg-[#FAF8F5] text-xs font-semibold text-[#202124]"
          >
            {SCHEDULE_PRESETS.map(p => (
              <option key={p.id} value={p.id}>
                {p.article} ({p.category.toUpperCase()}) — {p.title} [{p.years ? `${p.years} Yrs` : `${p.days} Days`}]
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-mono text-[10px] font-bold uppercase text-[#5F6368] mb-1">
            2. Date of Accrual of Right
          </label>
          <input
            type="date"
            value={accrualDate}
            onChange={e => setAccrualDate(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#DADCE0] bg-[#FAF8F5] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] font-bold uppercase text-[#5F6368] mb-1">
            3. Date of Institution / Filing
          </label>
          <input
            type="date"
            value={filingDate}
            onChange={e => setFilingDate(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#DADCE0] bg-[#FAF8F5] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] font-bold uppercase text-[#5F6368] mb-1">
            4. Excluded Days (Sec. 12 Copy / Sec. 14)
          </label>
          <input
            type="number"
            min={0}
            value={excludedDays}
            onChange={e => setExcludedDays(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3 py-1.5 rounded-lg border border-[#DADCE0] bg-[#FAF8F5] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] font-bold uppercase text-[#5F6368] mb-1">
            5. Optional Sec. 18/19 Ack. / Payment Date
          </label>
          <input
            type="date"
            value={acknowledgmentDate}
            onChange={e => setAcknowledgmentDate(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#DADCE0] bg-[#FAF8F5] font-mono text-xs"
          />
        </div>

        <div className="flex items-end pb-1">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-[#202124]">
            <input
              type="checkbox"
              checked={courtClosedOnExpiry}
              onChange={e => setCourtClosedOnExpiry(e.target.checked)}
              className="rounded accent-[#166534]"
            />
            <span>Court closed on expiry date (Sec. 4 reopening day)</span>
          </label>
        </div>
      </div>

      {/* Computation Result */}
      {result.valid ? (
        <div className="space-y-3 pt-2 border-t border-[#F0ECE6]">
          <div
            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              result.status === 'within' || result.status === 'sec4-saved'
                ? 'bg-[#E6F4EA] border-[#166534]/40 text-[#166534]'
                : 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
            }`}
          >
            <div className="flex items-center gap-2">
              {result.status === 'barred' ? (
                <XCircle className="w-5 h-5 shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 shrink-0" />
              )}
              <div>
                <div className="font-serif font-bold text-sm">
                  {result.status === 'within'
                    ? `PRELIMINARY RESULT: WITHIN LIMITATION (${result.daysRemaining} day(s) buffer)`
                    : result.status === 'sec4-saved'
                    ? 'PRELIMINARY RESULT: SAVED UNDER SECTION 4 (Filed on Court Reopening Day)'
                    : `PRELIMINARY RESULT: BARRED BY LIMITATION u/s 3 (${Math.abs(result.daysRemaining)} day(s) late)`}
                </div>
                <div className="text-[11px] opacity-90">{result.sec5Note}</div>
              </div>
            </div>
            <div className="font-mono text-[11px] font-bold shrink-0 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Expiry: {result.finalExpiryIso}</span>
            </div>
          </div>

          {result.ackWarning && (
            <div className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{result.ackWarning}</span>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
            <div className="p-2 rounded-lg bg-[#F8F9FA] border border-[#DADCE0]">
              <span className="text-[#5F6368] block text-[10px]">Start (Sec. 12(1))</span>
              <span className="font-bold text-[#202124]">{result.startDateIso}</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F8F9FA] border border-[#DADCE0]">
              <span className="text-[#5F6368] block text-[10px]">Base Expiry</span>
              <span className="font-bold text-[#202124]">{result.baseExpiryIso}</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F8F9FA] border border-[#DADCE0]">
              <span className="text-[#5F6368] block text-[10px]">Adjusted Expiry</span>
              <span className="font-bold text-[#166534]">{result.finalExpiryIso}</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F8F9FA] border border-[#DADCE0]">
              <span className="text-[#5F6368] block text-[10px]">Filing Date</span>
              <span className="font-bold text-[#202124]">{result.filingDateIso}</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#FEF7E0]/70 border border-[#F59E0B]/40 text-[11px] text-[#78350F] space-y-1">
            <div className="font-mono font-bold uppercase text-[10px] text-[#92400E]">Legal Assumptions &amp; Judicial Caution</div>
            <ul className="list-disc pl-4 space-y-0.5">
              {result.assumptions.map((a, i) => <li key={i}>{a}</li>)}
              <li><strong>Judicial Warning:</strong> Where date of knowledge, fraud (Sec. 17), or bona fide diligence (Sec. 14) is disputed, limitation is a mixed question of fact and law — this tool is educational and does not substitute judicial determination.</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-lg bg-[#FEF2F2] text-[#991B1B]">{result.error}</div>
      )}
    </div>
  );
};

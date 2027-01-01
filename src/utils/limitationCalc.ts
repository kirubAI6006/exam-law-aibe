export interface SchedulePreset {
  id: string;
  article: string;
  category: 'suit' | 'appeal' | 'application';
  title: string;
  years?: number;
  months?: number;
  days?: number;
  startingPoint: string;
  sec5Applicable: boolean;
}

export const SCHEDULE_PRESETS: SchedulePreset[] = [
  { id: 'art-54', article: 'Art. 54', category: 'suit', title: 'Specific Performance of Contract', years: 3, startingPoint: 'Date fixed for performance, or if no date fixed, when plaintiff has notice performance is refused.', sec5Applicable: false },
  { id: 'art-55', article: 'Art. 55', category: 'suit', title: 'Compensation for Breach of Contract', years: 3, startingPoint: 'When the contract is broken (or successive/ceasing breach).', sec5Applicable: false },
  { id: 'art-58', article: 'Art. 58', category: 'suit', title: 'Obtain Any Other Declaration', years: 3, startingPoint: 'When the right to sue FIRST accrues.', sec5Applicable: false },
  { id: 'art-59', article: 'Art. 59', category: 'suit', title: 'Cancel or Set Aside Instrument / Decree', years: 3, startingPoint: 'When facts entitling plaintiff first become known to him.', sec5Applicable: false },
  { id: 'art-61a', article: 'Art. 61(a)', category: 'suit', title: 'Redemption / Recovery of Mortgaged Property', years: 30, startingPoint: 'When the right to redeem or recover possession accrues.', sec5Applicable: false },
  { id: 'art-62', article: 'Art. 62', category: 'suit', title: 'Enforce Payment of Money Secured by Mortgage', years: 12, startingPoint: 'When the money sued for becomes due.', sec5Applicable: false },
  { id: 'art-64', article: 'Art. 64', category: 'suit', title: 'Possession Based on Previous Possession (Not Title)', years: 12, startingPoint: 'Date of dispossession.', sec5Applicable: false },
  { id: 'art-65', article: 'Art. 65', category: 'suit', title: 'Possession Based on Title (Adverse Possession)', years: 12, startingPoint: 'When possession of defendant becomes adverse to plaintiff.', sec5Applicable: false },
  { id: 'art-67', article: 'Art. 67', category: 'suit', title: 'Landlord Recovering Possession from Tenant', years: 12, startingPoint: 'When the tenancy is determined.', sec5Applicable: false },
  { id: 'art-112', article: 'Art. 112', category: 'suit', title: 'Any Suit by Central or State Government', years: 30, startingPoint: 'When the period of limitation would begin to run for a private person.', sec5Applicable: false },
  { id: 'art-113', article: 'Art. 113', category: 'suit', title: 'Residual Suit (No Period Provided Elsewhere)', years: 3, startingPoint: 'When the right to sue accrues.', sec5Applicable: false },
  { id: 'art-116a', article: 'Art. 116(a)', category: 'appeal', title: 'First Appeal under CPC to High Court', days: 90, startingPoint: 'Date of the decree or order.', sec5Applicable: true },
  { id: 'art-116b', article: 'Art. 116(b)', category: 'appeal', title: 'First Appeal under CPC to Any Other Court', days: 30, startingPoint: 'Date of the decree or order.', sec5Applicable: true },
  { id: 'art-124', article: 'Art. 124', category: 'application', title: 'Review of Judgment (Other than SC)', days: 30, startingPoint: 'Date of the decree or order.', sec5Applicable: true },
  { id: 'art-131', article: 'Art. 131', category: 'application', title: 'Revision to High Court / Sessions (CPC/CrPC)', days: 90, startingPoint: 'Date of the decree or order or sentence sought to be revised.', sec5Applicable: true },
  { id: 'art-136', article: 'Art. 136', category: 'application', title: 'Execution of Any Decree (Except Mandatory Injunction)', years: 12, startingPoint: 'When the decree or order becomes enforceable.', sec5Applicable: false }
];

export interface LimitationCalcInput {
  presetId: string;
  accrualDate: string; // YYYY-MM-DD
  filingDate: string; // YYYY-MM-DD
  excludedDays: number; // Sec. 12 / Sec. 14 verified excluded days
  acknowledgmentDate?: string; // Optional Sec. 18 / 19 date
  courtClosedOnExpiry?: boolean; // Sec. 4 reopening day adjustment
}

export interface LimitationCalcResult {
  valid: boolean;
  error?: string;
  preset: SchedulePreset;
  startDateIso: string; // Day after accrual (Sec. 12(1) excludes accrual day)
  baseExpiryIso: string;
  ackApplied: boolean;
  ackWarning?: string;
  finalExpiryIso: string;
  filingDateIso: string;
  daysRemaining: number; // >= 0 means within limitation
  status: 'within' | 'barred' | 'sec4-saved';
  sec5Note: string;
  assumptions: string[];
}

function parseIsoDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function formatIsoDate(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addCalendarPeriod(base: Date, years = 0, months = 0, days = 0): Date {
  // Exact calendar arithmetic handling leap years (e.g., Feb 29 + 3 yrs -> Feb 28)
  const targetYear = base.getUTCFullYear() + years;
  const targetMonth = base.getUTCMonth() + months;
  const desiredDay = base.getUTCDate();
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(desiredDay, lastDayOfTargetMonth);
  const res = new Date(Date.UTC(targetYear, targetMonth, clampedDay));
  if (days !== 0) {
    res.setUTCDate(res.getUTCDate() + days);
  }
  return res;
}

export function computeLimitation(input: LimitationCalcInput): LimitationCalcResult {
  const preset = SCHEDULE_PRESETS.find(p => p.id === input.presetId) || SCHEDULE_PRESETS[0];
  const accrual = parseIsoDate(input.accrualDate);
  const filing = parseIsoDate(input.filingDate);

  if (!accrual || !filing) {
    return {
      valid: false,
      error: 'Enter valid YYYY-MM-DD dates for both Accrual Date and Filing Date.',
      preset,
      startDateIso: '',
      baseExpiryIso: '',
      ackApplied: false,
      finalExpiryIso: '',
      filingDateIso: '',
      daysRemaining: 0,
      status: 'barred',
      sec5Note: '',
      assumptions: []
    };
  }

  // Sec. 12(1): Day from which period is to be reckoned is excluded
  const startDate = addCalendarPeriod(accrual, 0, 0, 1);
  const baseExpiry = addCalendarPeriod(accrual, preset.years || 0, preset.months || 0, preset.days || 0);

  let effectiveBaseExpiry = baseExpiry;
  let ackApplied = false;
  let ackWarning: string | undefined;

  if (input.acknowledgmentDate && input.acknowledgmentDate.trim()) {
    const ack = parseIsoDate(input.acknowledgmentDate);
    if (!ack) {
      ackWarning = 'Invalid Acknowledgment / Part-Payment date ignored.';
    } else if (ack.getTime() < accrual.getTime()) {
      ackWarning = 'Acknowledgment date cannot precede the date of accrual; ignored.';
    } else if (ack.getTime() > baseExpiry.getTime()) {
      ackWarning = `Sec. 18/19 Bar: Acknowledgment on ${formatIsoDate(ack)} occurred AFTER expiry (${formatIsoDate(baseExpiry)}) — DOES NOT extend limitation! (Check Sec. 25(3) Contract Act for fresh written promise.)`;
    } else {
      ackApplied = true;
      effectiveBaseExpiry = addCalendarPeriod(ack, preset.years || 0, preset.months || 0, preset.days || 0);
    }
  }

  const excluded = Math.max(0, Math.floor(input.excludedDays || 0));
  const finalExpiry = addCalendarPeriod(effectiveBaseExpiry, 0, 0, excluded);

  const msPerDay = 86_400_000;
  const diffDays = Math.round((finalExpiry.getTime() - filing.getTime()) / msPerDay);

  let status: 'within' | 'barred' | 'sec4-saved' = diffDays >= 0 ? 'within' : 'barred';
  if (diffDays === -1 && input.courtClosedOnExpiry) {
    status = 'sec4-saved';
  }

  const sec5Note = preset.sec5Applicable
    ? 'Sec. 5 Applicable: This is an Appeal/Application (not O.21 execution) — court may condone delay upon proof of "sufficient cause".'
    : 'Sec. 5 NOT Applicable: Sec. 5 NEVER applies to original Suits (or Order XXI CPC execution applications)!';

  const assumptions = [
    `Applied ${preset.article} (${preset.title}) — Starting point: ${preset.startingPoint}`,
    'Sec. 12(1) applied: Accrual date excluded from computation (leap years handled via UTC calendar dates).',
    excluded > 0
      ? `Excluded ${excluded} day(s) under Sec. 12/14 (strictly distinguished from Sec. 5 extension).`
      : 'No Sec. 12/14 exclusion days entered.',
    ackApplied
      ? `Fresh period computed from verified pre-expiry Sec. 18/19 date (${input.acknowledgmentDate}).`
      : 'No valid pre-expiry Sec. 18/19 acknowledgment/part-payment applied.'
  ];

  return {
    valid: true,
    preset,
    startDateIso: formatIsoDate(startDate),
    baseExpiryIso: formatIsoDate(baseExpiry),
    ackApplied,
    ackWarning,
    finalExpiryIso: formatIsoDate(finalExpiry),
    filingDateIso: formatIsoDate(filing),
    daysRemaining: diffDays,
    status,
    sec5Note,
    assumptions
  };
}

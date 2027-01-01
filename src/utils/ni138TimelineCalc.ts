export interface Ni138TimelineInput {
  chequeDate: string; // YYYY-MM-DD
  presentationDate: string; // YYYY-MM-DD
  bankMemoReceiptDate: string; // YYYY-MM-DD
  demandNoticeDate: string; // YYYY-MM-DD
  noticeServiceDate: string; // YYYY-MM-DD
  complaintFilingDate: string; // YYYY-MM-DD
}

export interface Ni138TimelineResult {
  valid: boolean;
  error?: string;
  chequeExpiryIso: string; // +3 months (RBI circular w.e.f. 01.04.2012)
  presentedWithinValidity: boolean;
  noticeDeadlineIso: string; // +30 days from bank memo receipt (Sec. 138(b))
  noticeSentInTime: boolean;
  paymentPeriodEndIso: string; // +15 days from notice service (Sec. 138(c))
  causeOfActionIso: string; // Day 16 (next day after 15-day window)
  complaintDeadlineIso: string; // +1 month from cause of action (Sec. 142(1)(b))
  complaintStatus: 'premature' | 'within-time' | 'delayed-needs-proviso';
  summary: string;
}

function parseIso(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) return null;
  return dt;
}

function fmtIso(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dt: Date, days: number): Date {
  return new Date(dt.getTime() + days * 86400000);
}

function addMonths(dt: Date, months: number): Date {
  const targetYear = dt.getUTCFullYear();
  const targetMonth = dt.getUTCMonth() + months;
  const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const day = Math.min(dt.getUTCDate(), maxDay);
  return new Date(Date.UTC(targetYear, targetMonth, day));
}

export function computeNi138Timeline(input: Ni138TimelineInput): Ni138TimelineResult {
  const chq = parseIso(input.chequeDate);
  const pres = parseIso(input.presentationDate);
  const memo = parseIso(input.bankMemoReceiptDate);
  const notice = parseIso(input.demandNoticeDate);
  const service = parseIso(input.noticeServiceDate);
  const comp = parseIso(input.complaintFilingDate);

  if (!chq || !pres || !memo || !notice || !service || !comp) {
    return {
      valid: false,
      error: 'Please enter valid YYYY-MM-DD dates for all 6 timeline stages.',
      chequeExpiryIso: '',
      presentedWithinValidity: false,
      noticeDeadlineIso: '',
      noticeSentInTime: false,
      paymentPeriodEndIso: '',
      causeOfActionIso: '',
      complaintDeadlineIso: '',
      complaintStatus: 'delayed-needs-proviso',
      summary: ''
    };
  }

  // 1. Cheque validity: 3 months from date on cheque (RBI Notification w.e.f. 01.04.2012)
  const chequeExpiry = addMonths(chq, 3);
  const presentedWithinValidity = pres.getTime() >= chq.getTime() && pres.getTime() <= chequeExpiry.getTime();

  // 2. Statutory demand notice: within 30 days of receipt of bank return memo (Sec. 138(b))
  const noticeDeadline = addDays(memo, 30);
  const noticeSentInTime = notice.getTime() >= memo.getTime() && notice.getTime() <= noticeDeadline.getTime();

  // 3. Drawer's 15-day payment opportunity from receipt/deemed service of notice (Sec. 138(c))
  const paymentPeriodEnd = addDays(service, 15);

  // 4. Cause of action arises on Day 16 (Sec. 142(1)(b); Econ Antri Ltd. v. Rom Industries 2013 SC CB)
  const causeOfAction = addDays(paymentPeriodEnd, 1);

  // 5. Complaint filing window: 1 month from date cause of action arises (excluding COA day u/Econ Antri)
  const complaintDeadline = addMonths(causeOfAction, 1);

  let complaintStatus: 'premature' | 'within-time' | 'delayed-needs-proviso' = 'within-time';
  if (comp.getTime() < causeOfAction.getTime()) {
    complaintStatus = 'premature';
  } else if (comp.getTime() > complaintDeadline.getTime()) {
    complaintStatus = 'delayed-needs-proviso';
  }

  const summary =
    !presentedWithinValidity
      ? 'Defect at Stage 1: Cheque was NOT presented within its 3-month RBI validity period (Sec. 138 Proviso (a)).'
      : !noticeSentInTime
      ? 'Defect at Stage 2: Statutory demand notice exceeded the mandatory 30-day window from receipt of bank return memo (Sec. 138 Proviso (b)) — NOT condonable!'
      : complaintStatus === 'premature'
      ? 'Defect at Stage 4: Complaint filed BEFORE expiry of the 15-day payment window — PREMATURE and non-maintainable (Yogendra Pratap Singh v. Savitri Pandey 2014 SC 3-Judge Bench)!'
      : complaintStatus === 'within-time'
      ? 'All 4 statutory stages satisfied: Complaint is validly filed within the 1-month window u/s 142(1)(b) NI Act.'
      : 'Complaint filed AFTER 1-month window u/s 142(1)(b) — Magistrate may condone delay ONLY upon sufficient cause u/s 142(1)(b) Proviso!';

  return {
    valid: true,
    chequeExpiryIso: fmtIso(chequeExpiry),
    presentedWithinValidity,
    noticeDeadlineIso: fmtIso(noticeDeadline),
    noticeSentInTime,
    paymentPeriodEndIso: fmtIso(paymentPeriodEnd),
    causeOfActionIso: fmtIso(causeOfAction),
    complaintDeadlineIso: fmtIso(complaintDeadline),
    complaintStatus,
    summary
  };
}

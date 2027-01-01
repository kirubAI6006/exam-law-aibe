import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const LIM_URL = 'https://www.indiacode.nic.in/handle/123456789/1565';
export const LIM_REVIEW_DATE = '2026-12-31';

const limMeta = (provision: string, lawVersion = 'Limitation Act 1963 (Current)'): StatutoryMeta => ({
  actName: 'Limitation Act, 1963',
  provision,
  lawVersion,
  sourceUrl: LIM_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: LIM_REVIEW_DATE
});

export const LIMITATION_OVERVIEW_MAP: VisualMindNode = {
  id: 'lim-root',
  title: 'Limitation Act, 1963 (Complete 6-Branch Architecture)',
  level: 'subject',
  shortExplanation: 'A–F Master Map: Preliminary (1–9) → Computation (12–24) → Prescription & Extinguishment (25–27) → Schedule Suits → Appeals & Apps → Special Laws (29(2)).',
  detailedExplanation:
    'Based on Interest Reipublicae Ut Sit Finis Litium (public policy demands an end to litigation) and Vigilantibus Non Dormientibus Jura Subveniunt. Bars the REMEDY, not the underlying right (EXCEPT Sec. 27 immovable property title extinguishment).',
  statutory: limMeta('Sections 1–32 & Schedule (Articles 1–137)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'lim-a-prelim',
      title: 'A. Preliminary, Mandatory Bar & Legal Disability (Secs. 1–9)',
      level: 'chapter',
      shortExplanation: 'Sec. 3 Mandatory Court Duty · Sec. 4 Court Closed · Sec. 5 Condonation (Appeals/Apps ONLY) · Sec. 6–8 Legal Disability · Sec. 9 Continuous Running.',
      detailedExplanation:
        'Sec. 3 mandates dismissal of time-barred suits even if limitation is NOT pleaded as a defence! Sec. 5 NEVER applies to suits or Order XXI execution applications. Sec. 9: Once time begins to run, no subsequent disability or inability stops it.',
      statutory: limMeta('Sections 1–9'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Section 5'
    },
    {
      id: 'lim-b-compute',
      title: 'B. Computation, Exclusions & Extensions (Secs. 12–24)',
      level: 'chapter',
      shortExplanation: 'Sec. 12 Certified Copy · Sec. 13 Pauper · Sec. 14 Wrong Court · Sec. 15 Stay/Notice · Sec. 17 Fraud/Mistake · Sec. 18 Ack. · Sec. 19 Part-Payment · Sec. 21 New Party · Sec. 22 Continuing Breach.',
      detailedExplanation:
        'Strictly distinguish EXCLUSIONS of time (Secs. 12–15 — subtracting blocked periods) from FRESH PERIOD EXTENSIONS (Secs. 18–19 — resetting clock before expiry).',
      statutory: limMeta('Sections 12–24'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Section 14'
    },
    {
      id: 'lim-c-extinguish',
      title: 'C. Acquisition of Easements & Extinguishment of Property Right (Secs. 25–27)',
      level: 'chapter',
      shortExplanation: 'Sec. 25 Easement by Prescription (20 yrs private / 30 yrs Govt.) · Sec. 26 Reversioner · Sec. 27 Extinguishment of Right to Property.',
      detailedExplanation:
        'Sec. 27 is the SOLE substantive exception in the Limitation Act: upon expiry of 12 years for suing for possession of immovable property (Art. 65), not only is the remedy barred — the owner’s substantive TITLE itself is extinguished (adverse possession perfected).',
      statutory: limMeta('Sections 25–27'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Section 27'
    },
    {
      id: 'lim-d-suits',
      title: 'D. Schedule Part I: Limitation Periods for Suits (Arts. 1–113)',
      level: 'chapter',
      shortExplanation: 'Contracts/Money/SP/Decl./Canc. = 3 Yrs · Immovable Possession/Mortgage Money = 12 Yrs · Mortgage Redemption/Foreclosure & Govt. Suits (112) = 30 Yrs · Residual (113) = 3 Yrs.',
      detailedExplanation:
        'Covers 10 divisions: Accounts (1–5), Contracts (6–55), Declarations (56–58), Decrees/Instruments (59–60), Immovable Property & Mortgages (61–67), Movable Property (68–71), Torts (72–91), Trusts (92–96), Miscellaneous (97–112), Residual (113).',
      statutory: limMeta('Schedule First Division: Articles 1–113'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Article 65'
    },
    {
      id: 'lim-e-appeals-apps',
      title: 'E. Schedule Parts II & III: Appeals (114–117) & Applications (118–137)',
      level: 'chapter',
      shortExplanation: 'CPC Appeal: HC 90d (116a) / Other Court 30d (116b) · Review 30d (124) · Revision 90d (131) · Execution 12 Yrs (136) · Residual App. 3 Yrs (137).',
      detailedExplanation:
        'Sec. 5 condonation applies to Appeals (114–117) and Applications (118–137) EXCEPT Order XXI CPC execution applications!',
      statutory: limMeta('Schedule Second & Third Divisions: Articles 114–137'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Article 116'
    },
    {
      id: 'lim-f-special',
      title: 'F. Special & Local Laws (Sec. 29(2))',
      level: 'chapter',
      shortExplanation: 'Special law period overrides Schedule · Secs. 4–24 apply UNLESS expressly excluded (or excluded by necessary implication — e.g., Sec. 34(3) Arbitration Act 3m+30d!).',
      detailedExplanation:
        'Where a special/local law prescribes a different period, Sec. 3 applies as if it were in the Schedule, and Secs. 4–24 apply unless expressly excluded (Hukumdev Narain Yadav; Consolidated Engineering 2008).',
      statutory: limMeta('Section 29(2)'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Section 29'
    }
  ]
};

export const LIMITATION_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'lim-topic-schedule',
    title: 'High-Frequency Schedule Articles Map (Suits, Appeals & Applications)',
    level: 'subject',
    shortExplanation: 'Verified periods, exact starting points & common exam traps for the most tested Schedule Articles.',
    detailedExplanation: 'Covers Arts. 54, 55, 58, 59, 61–63, 64, 65, 67, 112, 113, 116, 124, 131, 136 & 137.',
    statutory: limMeta('Schedule to Limitation Act, 1963'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'sch-54-55', title: 'Art. 54 (Specific Performance — 3 Yrs) & Art. 55 (Contract Breach — 3 Yrs)', level: 'provision', shortExplanation: 'Art. 54: From fixed date OR notice of refusal · Art. 55: From breach (or successive/ceasing breach).', detailedExplanation: 'Trap: Under Art. 54, if NO date is fixed, limitation runs from date plaintiff has NOTICE of refusal, not date of agreement!', statutory: limMeta('Articles 54 & 55'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'sch-58-59', title: 'Art. 58 (Declaration — 3 Yrs) & Art. 59 (Cancellation — 3 Yrs)', level: 'provision', shortExplanation: 'Art. 58: When right to sue FIRST accrues · Art. 59: When facts first become known (Prem Singh v. Birbal 2006).', detailedExplanation: 'Trap: Art. 58 uses word "FIRST" accrues — subsequent threats do NOT give fresh starting point!', statutory: limMeta('Articles 58 & 59'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'sch-64-65-67', title: 'Art. 64 (Prior Possession — 12 Yrs), Art. 65 (Title — 12 Yrs) & Art. 67 (Tenant — 12 Yrs)', level: 'provision', shortExplanation: 'Art. 64: From dispossession · Art. 65: From when possession becomes ADVERSE · Art. 67: From determination of tenancy.', detailedExplanation: 'Under Art. 65, once plaintiff proves title, burden shifts to defendant to prove open, continuous, hostile adverse possession for 12 years.', statutory: limMeta('Articles 64, 65 & 67'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'sch-61-112-113', title: 'Art. 61 (Redemption 30 Yrs), Art. 62 (Mortgage Money 12 Yrs), Art. 112 (Govt. 30 Yrs) & Art. 113 (Residual 3 Yrs)', level: 'provision', shortExplanation: 'Govt. gets 30 yrs (Art. 112 — applies to Central/State Govt., NOT statutory corporations/municipalities!) · Residual Suit = 3 yrs (Art. 113).', detailedExplanation: 'Art. 113 applies ONLY when no specific article fits.', statutory: limMeta('Articles 61, 62, 112 & 113'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'sch-appeals-exec', title: 'Art. 116 (Appeal 90d HC / 30d Other), Art. 124 (Review 30d), Art. 131 (Revision 90d), Art. 136 (Execution 12 Yrs) & Art. 137 (Residual App. 3 Yrs)', level: 'provision', shortExplanation: 'Art. 136 Execution = 12 yrs (note: Mandatory Injunction execution = ONLY 3 yrs u/Art. 135!; Perpetual Injunction = NO limitation!).', detailedExplanation: 'Art. 136 Proviso: Perpetual prohibitory injunction decree is NOT subject to any limitation period!', statutory: limMeta('Articles 116, 124, 131, 135, 136 & 137'), examImportance: 'Critical', difficulty: 'Moderate' }
    ]
  }
];

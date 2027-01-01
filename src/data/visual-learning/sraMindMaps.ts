import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const SRA_URL = 'https://www.indiacode.nic.in/handle/123456789/1583';
export const SRA_REVIEW_DATE = '2026-12-31';

const sraMeta = (provision: string, lawVersion = 'SRA 1963 (As Amended in 2018)'): StatutoryMeta => ({
  actName: 'Specific Relief Act, 1963',
  provision,
  lawVersion,
  sourceUrl: SRA_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: SRA_REVIEW_DATE
});

export const SRA_OVERVIEW_MAP: VisualMindNode = {
  id: 'sra-root',
  title: 'Specific Relief Act, 1963 (Complete 8-Branch Post-2018 Architecture)',
  level: 'subject',
  shortExplanation: 'A–H Master Map: General Principles → Recovery of Possession (5–8) → Specific Performance (9–25) → Rectification (26) → Rescission (27–30) → Cancellation (31–33) → Declaration (34–35) → Injunctions (36–42).',
  detailedExplanation:
    'Provides civil equitable & statutory remedies to enforce individual civil rights — NEVER for the mere purpose of enforcing a penal law (Sec. 4). The 2018 Amendment transformed Specific Performance from discretionary exception to general statutory rule (subject strictly to Sec. 11(2), 14 & 16 bars).',
  statutory: sraMeta('Sections 1–42 & Schedule (2018 Infrastructure Projects)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'sra-a-prelim',
      title: 'A. Preliminary & General Principles (Secs. 1–4)',
      level: 'chapter',
      shortExplanation: 'Individual Civil Rights Only (Sec. 4) · Remedial vs Preventive Relief · Post-2018 Statutory Rule · Contract Act Linkage (Sec. 2(e)).',
      detailedExplanation:
        'Specific relief compels exact performance or prevents breach where monetary damages are inadequate or statutory right applies. Words defined in Indian Contract Act, 1872 carry the same meaning (Sec. 2(e)).',
      statutory: sraMeta('Sections 1–4'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Section 4'
    },
    {
      id: 'sra-b-possession',
      title: 'B. Recovery of Possession of Property (Secs. 5–8)',
      level: 'chapter',
      shortExplanation: 'Sec. 5 Title-Based Immovable (CPC, 12 yrs) · Sec. 6 Summary Dispossession (6 months, NO Appeal/Review, NO Suit vs Govt.) · Sec. 7–8 Movable.',
      detailedExplanation:
        'Sec. 5 follows regular CPC suit based on title/prior possessory title. Sec. 6 protects settled possession summarily without investigating title — aggrieved party can only file Revision (Sec. 115 CPC) or regular title suit u/s 6(4). Sec. 8 compels delivery of special/unique movable goods (not owner) where money is inadequate.',
      statutory: sraMeta('Sections 5–8'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Section 6'
    },
    {
      id: 'sra-c-sp',
      title: 'C. Specific Performance of Contracts (Secs. 9–25 — Post-2018)',
      level: 'chapter',
      shortExplanation: 'Sec. 10 Mandatory Rule · Sec. 12 Part Performance · Sec. 14 Non-Enforceable · Sec. 16 Personal Bars · Sec. 19(b) Bona Fide Purchaser · Sec. 20 Substituted Performance · Sec. 20A Infrastructure Bar.',
      detailedExplanation:
        'Post-2018 Amendment: Court "shall" enforce specific performance subject to Sec. 11(2), 14 & 16 (B. Santoshamma 2020). Plaintiff must STILL prove continuous readiness & willingness (Sec. 16(c) — "aver and prove" relaxed to "prove" in 2018). Sec. 20A bars injunctions delaying scheduled infrastructure projects.',
      statutory: sraMeta('Sections 9–25 (2018 Amendment)'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Specific performance'
    },
    {
      id: 'sra-d-rectification',
      title: 'D. Rectification of Instruments (Sec. 26)',
      level: 'chapter',
      shortExplanation: 'Fraud OR Mutual Mistake causing written instrument not to express real intention · Must be specifically pleaded · Protects bona fide 3rd parties.',
      detailedExplanation:
        'Unilateral mistake (without fraud) is NOT ground for rectification u/s 26. Court may simultaneously rectify AND specifically enforce the contract in the same suit (Sec. 26(3)).',
      statutory: sraMeta('Section 26'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Rectification'
    },
    {
      id: 'sra-e-rescission',
      title: 'E. Rescission of Contracts (Secs. 27–30)',
      level: 'chapter',
      shortExplanation: 'Voidable/terminable or unlawful contract (27) · Rescission of decree for SP on buyer’s default (28) · Alternative prayer (29) · Restitution/Equity (30).',
      detailedExplanation:
        'Refused if plaintiff ratified contract, status quo cannot be restored, or bona fide third-party rights intervened. Sec. 28 allows vendor to seek rescission in the SAME suit if purchaser fails to deposit purchase money after SP decree.',
      statutory: sraMeta('Sections 27–30'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Rescission'
    },
    {
      id: 'sra-f-cancellation',
      title: 'F. Cancellation of Instruments (Secs. 31–33)',
      level: 'chapter',
      shortExplanation: 'Void or Voidable instrument causing reasonable apprehension of serious injury (31) · Court sends copy to Sub-Registrar (31(2)) · Partial Cancellation (32) · Restoration (33).',
      detailedExplanation:
        'Applies to BOTH void and voidable written instruments (whereas Rescission applies to contracts). Registered deeds can ONLY be cancelled by Civil Court decree u/s 31, never unilaterally (Thota Ganga Laxmi).',
      statutory: sraMeta('Sections 31–33'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Cancellation'
    },
    {
      id: 'sra-g-declaration',
      title: 'G. Declaratory Decrees (Secs. 34–35)',
      level: 'chapter',
      shortExplanation: 'Legal Character or Right to Property denied (34) · PROVISO BAR: No declaration if plaintiff omits available further relief! · Binds parties/privies ONLY (Sec. 35 — Judgment in Personam).',
      detailedExplanation:
        'Discretionary relief. Proviso to Sec. 34 prevents multiplicity of suits — if plaintiff is out of possession and seeks bare declaration without possession, suit fails (Venkataraja 2013; Anathula Sudhakar 2008).',
      statutory: sraMeta('Sections 34–35'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Declaratory'
    },
    {
      id: 'sra-h-injunctions',
      title: 'H. Preventive Relief & Injunctions (Secs. 36–42)',
      level: 'chapter',
      shortExplanation: 'Temporary (37 → O.39 CPC) · Perpetual (38) · Mandatory (39) · Damages in lieu (40) · 10 Statutory Bars (41 incl. 41(ha) Infrastructure) · Negative Covenant (42).',
      detailedExplanation:
        'Temporary injunctions are governed procedurally by Order XXXIX CPC (Dalpat Kumar triple test). Perpetual & Mandatory injunctions are final decrees governed by SRA Secs. 38–42. Sec. 42 allows enforcing an express/implied negative covenant even when affirmative part cannot be specifically enforced (Gujarat Bottling 1995).',
      statutory: sraMeta('Sections 36–42'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Injunction'
    }
  ]
};

export const SRA_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'sra-topic-sp-deep',
    title: 'Specific Performance Post-2018 Deep Map (Secs. 9–25)',
    level: 'subject',
    shortExplanation: '5 Sub-Maps: Enforceability (10–12) · Rights & Personal Bars (13–16) · Transferees (17–19) · Substituted Performance & Damages (20–21) · Possession/Refund (22–25).',
    detailedExplanation: 'Granular statutory structure of Specific Performance after the 2018 Amendment Act (effective 1 Oct 2018).',
    statutory: sraMeta('Sections 9–25 (2018 Amendment)'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      { id: 'sp-10-12', title: 'Secs. 10–12: Enforceability, Trusts & Part Performance', level: 'chapter', shortExplanation: 'Sec. 10 Mandatory rule (subject to 11(2), 14, 16) · Sec. 12(1) General bar on part performance; 12(2) small unperformed part; 12(3) large part (relinquish claim); 12(4) severable independent part.', detailedExplanation: 'Even post-2018, specific performance is NOT unconditionally automatic — court MUST check Sec. 11(2) (trust breach), Sec. 14 (non-enforceable) & Sec. 16 (personal bars).', statutory: sraMeta('Sections 10–12'), examImportance: 'Critical', difficulty: 'Difficult' },
      { id: 'sp-13-16', title: 'Secs. 13–16: Defective Title, Non-Enforceable Contracts & Personal Bars', level: 'chapter', shortExplanation: 'Sec. 14 (4 Non-Enforceable: Substituted Perf. opted, Continuous duty, Personal qualification, Determinable) · Sec. 15 Who may sue · Sec. 16 Personal Bars (16(a) Substituted perf., 16(b) Incapable/violated term, 16(c) Readiness & Willingness).', detailedExplanation: 'Sec. 16(c) post-2018: Plaintiff must PROVE readiness (financial capacity) & willingness (conduct/intention) continuously from contract date to decree (N.P. Thirugnanam; J.P. Builders; Shenbagam 2022).', statutory: sraMeta('Sections 13–16'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'sp-17-19', title: 'Secs. 17–19: Vendor Without Title & Subsequent Bona Fide Purchaser', level: 'chapter', shortExplanation: 'Sec. 17 Vendor knowing no title cannot sue · Sec. 19(b) Subsequent transferee for VALUE in GOOD FAITH & WITHOUT NOTICE is protected! (Durga Prasad v. Deep Chand).', detailedExplanation: 'In Durga Prasad (1954), SC held proper form of decree against subsequent transferee WITH notice is to direct BOTH original vendor and subsequent purchaser to join in conveying title.', statutory: sraMeta('Sections 17–19'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'sp-20-21', title: 'Secs. 20–21: Substituted Performance, Infrastructure Bar & Compensation', level: 'chapter', shortExplanation: 'Sec. 20: 30-day written notice → perform via 3rd party/own agency → recover expenses (bars SP!) · Sec. 20A: No injunction delaying infrastructure · Sec. 20B: Special Courts · Sec. 20C: 12m (+6m) disposal · Sec. 21: Compensation MUST be specifically claimed.', detailedExplanation: 'Sec. 21(5): Court cannot award compensation unless plaintiff specifically claimed it in plaint (amendment allowed at any stage u/s 21(5) Proviso).', statutory: sraMeta('Sections 20, 20A–20C, 21'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'sp-22-25', title: 'Secs. 22–25: Possession, Partition, Refund & Liquidated Damages', level: 'chapter', shortExplanation: 'Sec. 22: Possession/partition/refund of earnest money MUST be claimed (amendable anytime) · Sec. 23: Liquidated damages clause does NOT bar SP · Sec. 24: Dismissal of SP bars damages suit.', detailedExplanation: 'Sec. 25 applies SP provisions to awards & testamentary directions to execute settlements.', statutory: sraMeta('Sections 22–25'), examImportance: 'High', difficulty: 'Easy' }
    ]
  },
  {
    id: 'sra-topic-injunctions',
    title: 'Injunctions & Section 41 Bars Deep Map (Secs. 36–42 SRA vs O.39 CPC)',
    level: 'subject',
    shortExplanation: 'Temporary (O.39 CPC) vs Perpetual (38) vs Mandatory (39) · 10 Statutory Bars (41) · Negative Covenant (42).',
    detailedExplanation: 'Strict separation between interim procedural injunctions (Order XXXIX CPC) and final substantive injunctions (SRA Secs. 38–42).',
    statutory: sraMeta('Sections 36–42 SRA r/w Order XXXIX CPC'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'inj-types', title: '5-Way Injunction Matrix (Temp, Perpetual, Mandatory, Prohibitory, Quia Timet)', level: 'chapter', shortExplanation: 'Temporary (O.39 CPC — status quo pending suit) · Perpetual (Sec. 38 — final decree) · Mandatory (Sec. 39 — positive act to undo breach; higher standard: Dorab Cawasji Warden) · Prohibitory (restrain act).', detailedExplanation: 'Interim mandatory injunction requires stronger-than-prima-facie case (Dorab Cawasji Warden 1990).', statutory: sraMeta('Sections 36–39 SRA & O.39 CPC'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'inj-sec41', title: 'Section 41 Statutory Bars (When Injunction MUST Be Refused)', level: 'provision', shortExplanation: '41(a) Restrain judicial proceeding · 41(b) Restrain superior/coordinate court (Cotton Corp.) · 41(e) Non-enforceable contract · 41(h) Equally efficacious alternative remedy · 41(ha) Infrastructure project · 41(i) Unclean hands · 41(j) No personal interest.', detailedExplanation: 'Cotton Corporation of India (1983): Sec. 41(b) bars civil court from restraining a party from instituting proceedings in a court NOT subordinate to it.', statutory: sraMeta('Section 41(a)–(j)'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'inj-sec42', title: 'Section 42 Negative Agreement Exception', level: 'provision', shortExplanation: 'Where contract has affirmative + negative covenant, inability to enforce affirmative does NOT bar injunction for negative (provided plaintiff performed own part — Gujarat Bottling 1995).', detailedExplanation: 'Classic example: Singer agreeing to sing at X’s theatre and NOT elsewhere during the season.', statutory: sraMeta('Section 42'), examImportance: 'High', difficulty: 'Easy' }
    ]
  }
];

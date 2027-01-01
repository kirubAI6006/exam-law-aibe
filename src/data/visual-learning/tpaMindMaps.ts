import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const TPA_URL = 'https://www.indiacode.nic.in/handle/123456789/2338';
export const TPA_REVIEW_DATE = '2026-12-31';

const tpaMeta = (provision: string, lawVersion = 'TPA 1882 (Current)'): StatutoryMeta => ({
  actName: 'Transfer of Property Act, 1882',
  provision,
  lawVersion,
  sourceUrl: TPA_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: TPA_REVIEW_DATE
});

export const TPA_OVERVIEW_MAP: VisualMindNode = {
  id: 'tpa-root',
  title: 'Transfer of Property Act, 1882 (Complete 9-Part Architecture)',
  level: 'subject',
  shortExplanation: 'A–I Master Map: Preliminary → Inter Vivos Transfers → General Doctrines → Sale → Mortgage → Lease → Exchange → Gift → Actionable Claims.',
  detailedExplanation:
    'Governs transfers of property by ACT OF PARTIES (inter vivos), NOT transfers by operation of law (intestate/testamentary succession, insolvency, court auction). Applies primarily to immovable property; Chapter II general principles apply to both movable & immovable property.',
  statutory: tpaMeta('Sections 1–137 (Chapters I–VIII)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'tpa-a-prelim',
      title: 'A. Preliminary & Definitions (Secs. 1–4)',
      level: 'chapter',
      shortExplanation: 'Immovable Property (excludes standing timber, growing crops, grass) · Attested (2+ witnesses) · Actionable Claim · Actual & Constructive Notice.',
      detailedExplanation:
        'Sec. 3 defines Immovable Property negatively (excludes standing timber, growing crops, grass; read with Sec. 3(26) General Clauses Act). Attestation requires 2+ witnesses signing animo attestandi. Constructive notice includes wilful abstention, gross negligence, registration (Expl. I), actual possession (Expl. II), and notice to agent (Expl. III).',
      statutory: tpaMeta('Sections 1–4'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Immovable property'
    },
    {
      id: 'tpa-b-transfers',
      title: 'B. Transfers by Act of Parties (Secs. 5–9)',
      level: 'chapter',
      shortExplanation: 'Inter Vivos (5) · Non-Transferable Rights (6: Spes Successionis, Mere Right to Sue) · Competency (7) · Operation (8) · Oral Transfer (9).',
      detailedExplanation:
        'Sec. 5: Living person conveying property in present or future to living person(s) or himself. Sec. 6 lists 10 non-transferable items (e.g., Spes Successionis 6(a), Mere right of re-entry 6(b), Easement apart from dominant heritage 6(c), Mere right to sue 6(e), Public office 6(f)). Sec. 9 permits oral transfer wherever writing is not expressly mandated by law.',
      statutory: tpaMeta('Sections 5–9'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Section 6'
    },
    {
      id: 'tpa-c-doctrines',
      title: 'C. General Rules & Doctrines of Transfer (Secs. 10–53A)',
      level: 'chapter',
      shortExplanation: 'Restraints (10–12) · Unborn (13) · Perpetuity (14) · Vested/Contingent (19/21) · Election (35) · Ostensible Owner (41) · Estoppel (43) · Lis Pendens (52) · Fraudulent (53) · Part Performance (53A).',
      detailedExplanation:
        'Core property doctrines protecting free alienability, bona fide purchasers, pending litigation, creditors, and transferees in possession.',
      statutory: tpaMeta('Sections 10–53A'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Lis Pendens'
    },
    {
      id: 'tpa-d-sale',
      title: 'D. Sale of Immovable Property (Secs. 54–57)',
      level: 'chapter',
      shortExplanation: 'Ownership transfer for price (54) · ≥₹100 Registered Deed · Contract for Sale creates NO interest/charge · Seller/Buyer Rights (55).',
      detailedExplanation:
        'Sec. 54 clearly separates completed Sale (transfers ownership) from Contract for Sale (creates only personal right to specific performance, NO title/interest — Suraj Lamp 2011). Sec. 55 enumerates seller’s duty to disclose material latent defects & buyer’s duty to pay price.',
      statutory: tpaMeta('Sections 54–57'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Sale'
    },
    {
      id: 'tpa-e-mortgage',
      title: 'E. Mortgage & Charges (Secs. 58–104)',
      level: 'chapter',
      shortExplanation: 'Transfer of interest as security · 6 Types (S-C-U-E-T-A) · Redemption (60) · Foreclosure/Sale (67) · Marshalling (81) · Contribution (82) · Subrogation (92) · Charge (100).',
      detailedExplanation:
        'Priority topic for TN Civil Judge Prelims & Mains. Sec. 60 Right of Redemption ("Once a mortgage, always a mortgage") cannot be clogged. Sec. 100 Charge creates security without transferring interest (no enforcement against bona fide purchaser without notice).',
      statutory: tpaMeta('Sections 58–104'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Mortgage'
    },
    {
      id: 'tpa-f-lease',
      title: 'F. Lease of Immovable Property (Secs. 105–117)',
      level: 'chapter',
      shortExplanation: 'Transfer of right to enjoy (105) · Notice (106: 6m agri/mfg; 15d other) · Registration >1 yr (107) · Determination (111) · Waiver (112) · Relief (114) · Holding Over (116).',
      detailedExplanation:
        'Lease transfers exclusive possession/interest (unlike Licence u/s 52 Easements Act — Associated Hotels v. R.N. Kapoor 1959). Agricultural leases exempted unless notified (Sec. 117). In Tamil Nadu urban tenancies, TN RRLT Act 2017 overrides TPA eviction/notice rules!',
      statutory: tpaMeta('Sections 105–117'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Lease'
    },
    {
      id: 'tpa-g-exchange',
      title: 'G. Exchange (Secs. 118–121)',
      level: 'chapter',
      shortExplanation: 'Mutual transfer of ownership of one thing for another (neither or both being money) · Mode same as Sale · Defective Title Remedy (119).',
      detailedExplanation:
        'If money is exchanged for goods/land = Sale; if property for property (or money for money) = Exchange. Sec. 119 grants return of property or compensation if party is deprived due to defect in other party’s title.',
      statutory: tpaMeta('Sections 118–121'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Exchange'
    },
    {
      id: 'tpa-h-gift',
      title: 'H. Gift (Secs. 122–129)',
      level: 'chapter',
      shortExplanation: 'Voluntary transfer of EXISTING property without consideration · Acceptance in donor’s lifetime · Registered + 2 Witnesses (123) · Revocation (126) · Onerous (127) · Universal Donee (128).',
      detailedExplanation:
        'Gift of future property is VOID (Sec. 124). Immovable gift of ANY value (even <₹100!) MUST be registered & attested by 2 witnesses (Sec. 123); delivery of possession is NOT essential for Hindu gift (Renikuntla Rajamma 2014). Sec. 129 exempts Muslim Hiba.',
      statutory: tpaMeta('Sections 122–129'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Gift'
    },
    {
      id: 'tpa-i-actionable',
      title: 'I. Actionable Claims (Secs. 130–137)',
      level: 'chapter',
      shortExplanation: 'Unsecured debt / beneficial interest in movable property not in possession (Sec. 3) · Written signed instrument (130) · Notice to debtor (131) · Officer/Judge Bar (136).',
      detailedExplanation:
        'Examples: Unsecured debt, arrears of rent, life insurance policy claim, partner’s share in dissolved firm. NOT actionable claims: Secured mortgage debt, decree debt, right to sue for unliquidated tort/contract damages.',
      statutory: tpaMeta('Sections 3 & 130–137'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Actionable claim'
    }
  ]
};

export const TPA_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'tpa-topic-general',
    title: 'General Principles of Transfer Map (Secs. 5–37)',
    level: 'subject',
    shortExplanation: 'Restraints (10–12), Unborn (13), Perpetuity (14), Accumulation (17), Vested/Contingent (19–24), Conditions (25–34), Election (35), Apportionment (36–37).',
    detailedExplanation: 'Every statutory condition governing validity and operation of inter vivos transfers.',
    statutory: tpaMeta('Sections 5–37'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'tp-restraints', title: 'Restraints on Alienation & Enjoyment (Secs. 10–12)', level: 'provision', shortExplanation: 'Absolute restraint VOID (10; partial valid; Exception: Lease & Married non-Hindu woman) · Repugnant restriction VOID (11) · Insolvency forfeiture VOID (12).', detailedExplanation: 'Transfer itself remains VALID; only the void restraining condition is ignored.', statutory: tpaMeta('Sections 10–12'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'tp-unborn-perp', title: 'Unborn Person (13), Rule Against Perpetuity (14) & Accumulation (17)', level: 'provision', shortExplanation: 'Sec. 13: Prior life interest + ABSOLUTE interest to unborn (Girjesh Dutt) · Sec. 14: Life(s) in being + 18 yrs minority · Sec. 17: Max life of transferor or 18 yrs · Sec. 18: Public benefit exempt.', detailedExplanation: 'Double possibility rule: cannot give life estate to unborn person (must vest whole remaining interest).', statutory: tpaMeta('Sections 13–18'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'tp-vested-cont', title: 'Vested (19, 20) vs Contingent Interest (21–24)', level: 'provision', shortExplanation: 'Vested: Immediate/certain event, heritable & transferable (unborn vests on birth u/s 20) · Contingent: Uncertain event, fails if transferee dies before contingency.', detailedExplanation: 'Postponement of enjoyment does NOT make a vested interest contingent (Sec. 19 Explanation).', statutory: tpaMeta('Sections 19–24'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'tp-conditions', title: 'Conditional Transfers (Secs. 25–34)', level: 'provision', shortExplanation: 'Impossible/immoral condition precedent voids transfer (25) · Substantial compliance suffices for Precedent (26) vs Strict compliance for Subsequent (29).', detailedExplanation: 'Sec. 27 (Acceleration on failure of prior disposition) · Sec. 28 (Ulterior transfer) · Sec. 30 (Invalid ulterior leaves prior valid).', statutory: tpaMeta('Sections 25–34'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'tp-elec-app', title: 'Election (35) & Apportionment (36–37)', level: 'provision', shortExplanation: 'Sec. 35: Cannot approbate & reprobate (accept benefit + reject burden in same instrument) · Sec. 36: Time apportionment (day-to-day) · Sec. 37: Estate severance apportionment.', detailedExplanation: 'Under Sec. 35, disappointed transferee receives compensation from transferor’s estate if transfer was gratuitous and transferor died/incapable, or always if transfer was for consideration.', statutory: tpaMeta('Sections 35–37'), examImportance: 'High', difficulty: 'Moderate' }
    ]
  },
  {
    id: 'tpa-topic-mortgage',
    title: 'Complete Mortgage Map (Secs. 58–104)',
    level: 'subject',
    shortExplanation: '6 Statutory Mortgages (S-C-U-E-T-A), Redemption (60), Foreclosure/Sale (67), Marshalling (81), Contribution (82) & Subrogation (92).',
    detailedExplanation: 'Comprehensive statutory map covering creation, rights, liabilities, priorities, and enforcement of mortgages.',
    statutory: tpaMeta('Sections 58–104'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      { id: 'm-types', title: '6 Types of Mortgage (Sec. 58(b)–(g))', level: 'chapter', shortExplanation: 'Simple (58b) · Conditional Sale (58c — condition MUST be in same deed!) · Usufructuary (58d) · English (58e) · Deposit of Title Deeds (58f — notified towns, no registration needed!) · Anomalous (58g).', detailedExplanation: 'Mnemonic S-C-U-E-T-A. Proviso to Sec. 58(c) strictly mandates that condition of resale must be embodied in the SAME document to be a mortgage by conditional sale.', statutory: tpaMeta('Section 58(a)–(g) & Sec. 59'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'm-mortgagor', title: 'Mortgagor’s Rights (Secs. 60–66)', level: 'chapter', shortExplanation: 'Redemption (60 — No Clog!) · Transfer to 3rd Party (60A) · Inspection (60B) · Accession (63) · Improvements (63A) · Lease (65A) · Waste Limit (66).', detailedExplanation: 'Right of redemption is statutory & cannot be defeated by oppressive/unconscionable long-term postponement or collateral advantage clogs (Seth Ganga Dhar; Pomal Kanji).', statutory: tpaMeta('Sections 60–66'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'm-mortgagee', title: 'Mortgagee’s Rights & Enforcement (Secs. 67–77)', level: 'chapter', shortExplanation: 'Foreclosure OR Sale (67) · Suit for Money (68 — 4 cases) · Power of Sale without Court (69 — 3 narrow cases!) · Receiver (69A) · Accession (70).', detailedExplanation: 'Foreclosure (debarring redemption) is available ONLY for Mortgage by Conditional Sale and Anomalous Mortgage providing for it — NEVER for Simple or Usufructuary mortgage!', statutory: tpaMeta('Sections 67–77'), examImportance: 'Critical', difficulty: 'Difficult' },
      { id: 'm-priority', title: 'Priority (78), Marshalling (81), Contribution (82), Subrogation (92) & Tacking Bar (93)', level: 'chapter', shortExplanation: 'Sec. 78 fraud/gross negligence postpones prior mortgagee · Sec. 81 Marshalling (puisne mortgagee) · Sec. 82 Rateable Contribution · Sec. 92 Subrogation (standing in shoes of redeemed mortgagee) · Sec. 93 Tacking ABOLISHED.', detailedExplanation: 'Distinguish Legal Subrogation (Sec. 92 para 1 — co-mortgagor/puisne mortgagee redeeming) vs Conventional Subrogation (Sec. 92 para 3 — registered agreement).', statutory: tpaMeta('Sections 78–96'), examImportance: 'High', difficulty: 'Difficult' }
    ]
  },
  {
    id: 'tpa-topic-lease-gift',
    title: 'Lease (105–117), Gift (122–129) & Actionable Claims (130–137) Map',
    level: 'subject',
    shortExplanation: 'Lease Determination & TN RRLT Act 2017 · Gift Attestation/Revocation · Actionable Claims Written Assignment.',
    detailedExplanation: 'Side-by-side map of non-mortgage property transfers and state tenancy law interface.',
    statutory: tpaMeta('Sections 105–137'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'lg-lease', title: 'Lease Creation (107), Determination (111), Waiver (112), Relief (114) & Holding Over (116)', level: 'chapter', shortExplanation: 'Year-to-year / >1 yr / yearly rent MUST be registered (107; Anthony v. Ittoop) · 8 modes of determination (111) · Accepting rent waives forfeiture (112) · Holding over needs landlord’s assent (116).', detailedExplanation: 'TN Civil Judge Distinction: Under TN RRLT Act 2017, written registered tenancy agreement is mandatory (Sec. 4), eviction goes to Rent Court u/s 21, and Civil Court is barred u/s 40 — TPA Sec. 106 notice alone does not override TN RRLT where Act applies!', statutory: tpaMeta('Sections 105–117 TPA r/w TN RRLT Act 2017'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'lg-gift', title: 'Gift Validity (122–123), Revocation (126), Onerous (127) & Universal Donee (128)', level: 'chapter', shortExplanation: 'Acceptance during donor’s lifetime (122) · Immovable = Registered + 2 Witnesses (123) · Unilateral cancellation VOID (Thota Ganga Laxmi 2010) · Universal donee liable for donor’s debts up to gifted estate (128).', detailedExplanation: 'Sec. 126 allows revocation ONLY on agreed contingency not depending solely on donor’s will, or grounds vitiating a contract (fraud/coercion/undue influence).', statutory: tpaMeta('Sections 122–129'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'lg-actionable', title: 'Actionable Claims Transfer & Restrictions (Secs. 130–137)', level: 'chapter', shortExplanation: 'Written signed instrument transfers complete rights immediately (130) · Notice (131) protects against debtor paying assignor · Judge/Legal Practitioner/Court Officer barred from buying actionable claims (136).', detailedExplanation: 'Transferee takes subject to all equities & liabilities of transferor at date of transfer (Sec. 132).', statutory: tpaMeta('Sections 130–137'), examImportance: 'High', difficulty: 'Easy' }
    ]
  }
];

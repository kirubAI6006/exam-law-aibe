import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const NI_URL = 'https://www.indiacode.nic.in/handle/123456789/2189';
export const NI_REVIEW_DATE = '2026-12-31';

const niMeta = (provision: string, lawVersion = 'NI Act 1881 (As Amended in 2015 & 2018)'): StatutoryMeta => ({
  actName: 'Negotiable Instruments Act, 1881',
  provision,
  lawVersion,
  sourceUrl: NI_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: NI_REVIEW_DATE
});

export const NI_OVERVIEW_MAP: VisualMindNode = {
  id: 'ni-root',
  title: 'Negotiable Instruments Act, 1881 (Complete 7-Branch Architecture)',
  level: 'subject',
  shortExplanation: 'A–G Master Map: Definitions (1–20) → Parties & Negotiation (26–60) → Presentment (61–81) → Dishonour/Notice (82–98) → Presumptions (118–122) → Cheque Dishonour (138–148) → Crossing & Foreign Bills (123–137).',
  detailedExplanation:
    'Governs Promissory Notes (Sec. 4), Bills of Exchange (Sec. 5) & Cheques (Sec. 6 — incl. truncated/electronic cheques), combining commercial transferability (Holder in Due Course) with criminal accountability for cheque dishonour (Chapter XVII Secs. 138–148).',
  statutory: niMeta('Sections 1–148 (Chapters I–XVII)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'ni-a-prelim',
      title: 'A. Preliminary & Core Definitions (Secs. 1–20)',
      level: 'chapter',
      shortExplanation: 'Promissory Note (4) · Bill of Exchange (5) · Cheque (6) · Holder (8) · HDC (9) · Payment in Due Course (10) · Inland/Foreign (11–12) · Words Prevail (18) · Inchoate Stamped (20).',
      detailedExplanation:
        'Sec. 4 P-Note (2 parties: Maker + Payee; unconditional undertaking to pay). Sec. 5 Bill (3 parties: Drawer, Drawee, Payee; unconditional order). Sec. 6 Cheque (Bill drawn ONLY on specified banker, ALWAYS payable on demand). Sec. 18: Words prevail over figures if different. Sec. 20: Signing blank stamped instrument gives prima facie authority to fill up.',
      statutory: niMeta('Sections 1–20'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Holder in due course'
    },
    {
      id: 'ni-b-parties',
      title: 'B. Parties, Liability & Negotiation (Secs. 26–60)',
      level: 'chapter',
      shortExplanation: 'Capacity & Minor (26 — binds all EXCEPT himself!) · Agent (27–28) · Drawer/Acceptor/Endorser Liability (30–35) · HDC Privileges (36, 42–46) · Bearer vs Order Negotiation (47–48).',
      detailedExplanation:
        'Sec. 26: Minor may draw/endorse/deliver to bind all other parties except himself. Negotiation transfers instrument to make transferee Holder (Sec. 14): Bearer by delivery alone (47), Order by endorsement + delivery (48).',
      statutory: niMeta('Sections 26–60'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Endorsement'
    },
    {
      id: 'ni-c-presentment',
      title: 'C. Presentment, Payment & Interest (Secs. 61–81)',
      level: 'chapter',
      shortExplanation: 'Presentment for Acceptance (61) · Payment (64) · Excuses (76) · Interest @ 18% p.a. when no rate specified (Sec. 80)! · Discharge.',
      detailedExplanation:
        'Sec. 80: Where no interest rate is specified in instrument, statutory interest is 18% per annum (amended from 6% in 1988!).',
      statutory: niMeta('Sections 61–81'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Section 80'
    },
    {
      id: 'ni-d-dishonour',
      title: 'D. Discharge, Material Alteration, Dishonour & Protest (Secs. 82–104A)',
      level: 'chapter',
      shortExplanation: 'Discharge (82) · Material Alteration VOIDS instrument against non-consenting parties (87) · Dishonour by Non-Acceptance (91) vs Non-Payment (92) · Notice (93–98) · Noting (99) · Protest (100).',
      detailedExplanation:
        'Sec. 87: Material alteration (changing date, amount, payee) renders instrument void against prior non-consenting parties (Exception: filling blank u/s 20 or crossing u/s 125). Foreign bills MUST be protested on dishonour (Sec. 104).',
      statutory: niMeta('Sections 82–104A'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Material alteration'
    },
    {
      id: 'ni-e-presumptions',
      title: 'E. Statutory Presumptions & Estoppels (Secs. 118–122)',
      level: 'chapter',
      shortExplanation: '7 Rebuttable Presumptions u/s 118(a)–(g) (Consideration, Date, Acceptance, Transfer, Order, Stamp, HDC) · Estoppels (120–122).',
      detailedExplanation:
        'Sec. 118 creates mandatory rebuttable presumptions ("shall be presumed until the contrary is proved") — NOT conclusive proof. Sec. 120 bars drawer/maker from denying original validity; Sec. 121 bars denying payee’s capacity to endorse.',
      statutory: niMeta('Sections 118–122'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Section 118'
    },
    {
      id: 'ni-f-sec138',
      title: 'F. Cheque Dishonour & Criminal Prosecution (Secs. 138–148 — Chapter XVII)',
      level: 'chapter',
      shortExplanation: 'Offence (138) · Presumption (139) · No Good-Faith Defence (140) · Companies (141) · Cognizance & Jurisdiction (142–142A) · Summary Trial (143) · Interim 20% (143A) · Affidavit (145) · Bank Slip (146) · Compoundable (147) · Appeal 20% (148).',
      detailedExplanation:
        'Highest-weightage chapter for TN Civil Judge Prelims, Mains & Judgment Writing. Punishment u/s 138: Up to 2 years imprisonment OR fine up to TWICE the cheque amount OR both. See dedicated Secs. 138–148 Deep Map & Interactive Timeline.',
      statutory: niMeta('Sections 138–148 (Chapter XVII)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Section 138'
    },
    {
      id: 'ni-g-crossing',
      title: 'G. Cheque Crossing, Banker Protection & Foreign Bills (Secs. 123–137)',
      level: 'chapter',
      shortExplanation: 'General (123) · Special (124) · Not Negotiable (130 — transferee gets NO better title!) · Collecting Banker Protection (131) · Foreign Bills (132–137).',
      detailedExplanation:
        'Sec. 131 shields collecting banker receiving payment of crossed cheque in good faith & without negligence. "Account Payee" crossing is recognized by banking practice/RBI restricting credit solely to payee’s account.',
      statutory: niMeta('Sections 123–137'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Crossing'
    }
  ]
};

export const NI_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'ni-topic-138-148',
    title: 'Chapter XVII Complete Section-by-Section Map (Secs. 138–148)',
    level: 'subject',
    shortExplanation: 'Every single provision from Sec. 138 to Sec. 148 including 2015 Jurisdiction & 2018 Interim/Appellate Deposit Amendments.',
    detailedExplanation: 'Granular judicial map for Magistrates trying cheque dishonour complaints.',
    statutory: niMeta('Sections 138–148 NI Act'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'ch17-138-140', title: 'Secs. 138, 139 & 140: Offence, Presumption & Barred Defence', level: 'provision', shortExplanation: '138: Up to 2 yrs / 2x fine · 139: Rebuttable presumption of debt (Rangappa) · 140: Drawer cannot plead "had no reason to believe cheque would dishonour".', detailedExplanation: 'Strict statutory offence — mens rea / lack of belief of dishonour is barred as a defence u/s 140.', statutory: niMeta('Sections 138–140'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'ch17-141', title: 'Sec. 141: Offences by Companies, Firms & Vicarious Liability', level: 'provision', shortExplanation: 'Company MUST be arrayed as accused (Aneeta Hada 2012) · Specific averment of in-charge & responsible role required (SMS Pharma 2005) · MD/Signatory auto-covered.', detailedExplanation: 'Non-executive/independent directors or directors who resigned before issuance are NOT liable merely by designation.', statutory: niMeta('Section 141'), examImportance: 'Critical', difficulty: 'Difficult' },
      { id: 'ch17-142-142a', title: 'Secs. 142 & 142A: Cognizance, Condonation & Territorial Jurisdiction', level: 'provision', shortExplanation: '142(1): Written complaint by payee/HDC within 1 month (+ sufficient cause condonation) · Not below JMFC/MM · 142(2) (2015): Payee’s bank branch (crossed/account) or Drawee bank (over-the-counter).', detailedExplanation: '2015 Amendment (Sec. 142(2) & 142A) superseded Dashrath Rupsingh Rathod (2014) — affirmed in Bridgestone India (2015).', statutory: niMeta('Sections 142 & 142A (2015 Amendment)'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'ch17-143-143a', title: 'Secs. 143 & 143A: Summary Trial & Interim Compensation (Up to 20%)', level: 'provision', shortExplanation: '143: Summary trial (up to 1 yr jail / ₹5,000 fine unless converted to summons trial; 6-month target) · 143A (2018): Up to 20% interim compensation (DISCRETIONARY — Rakesh Ranjan Shrivastava 2024!), payable in 60d (+30d), refundable with RBI rate if acquitted.', detailedExplanation: 'Rakesh Ranjan Shrivastava v. State of Jharkhand (2024 SC): Sec. 143A is DIRECTORY/DISCRETIONARY (not mandatory); court must evaluate prima facie case & financial distress.', statutory: niMeta('Sections 143 & 143A (2018 Amendment)'), examImportance: 'Critical', difficulty: 'Difficult' },
      { id: 'ch17-144-148', title: 'Secs. 144–148: Summons, Affidavit, Bank Slip, Compounding & Appeal 20%', level: 'provision', shortExplanation: '144 Speed post/courier · 145 Affidavit evidence · 146 Bank slip prima facie · 147 Compoundable (Damodar S. Prabhu; JIK Industries needs complainant consent!) · 148 Appellate min 20% deposit (60d + 30d; exceptional waiver — Jamboo Bhandari 2023).', detailedExplanation: 'Distinguish Sec. 143A (Trial stage, MAX 20%, discretionary) vs Sec. 148 (Appellate stage post-conviction, MIN 20%, ordinarily mandatory unless exceptional case per Jamboo Bhandari 2023)!', statutory: niMeta('Sections 144–148'), examImportance: 'Critical', difficulty: 'Moderate' }
    ]
  },
  {
    id: 'ni-topic-crossing-endorsement',
    title: 'Cheque Crossing (Secs. 123–131) & Endorsement (Secs. 15–16, 50–52) Map',
    level: 'subject',
    shortExplanation: 'General, Special, Not Negotiable, Account Payee Crossing + Blank, Full, Restrictive, Sans Recourse & Facultative Endorsements.',
    detailedExplanation: 'High-yield Prelims distinction map for commercial banking instruments.',
    statutory: niMeta('Sections 15–16, 50–52 & 123–131'),
    examImportance: 'High',
    difficulty: 'Easy',
    children: [
      { id: 'ce-crossing', title: '4 Types of Cheque Crossing & Banker Protection (Secs. 123–131)', level: 'chapter', shortExplanation: 'General (2 parallel lines → any bank) · Special (named bank) · Not Negotiable (130 — still transferable, but NO HDC better-title shield!) · Account Payee (payee’s own account only) · Sec. 131 Collecting Banker shield.', detailedExplanation: 'Trap: "Not Negotiable" crossing u/s 130 does NOT stop transferability — it only strips the transferee of Holder in Due Course better-title protection!', statutory: niMeta('Sections 123–131'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'ce-endorse', title: '6 Types of Endorsement (Secs. 15–16, 50–52)', level: 'chapter', shortExplanation: 'Blank (signature only → bearer) · Full (names endorsee) · Restrictive (50: "Pay X only" stops further negotiation) · Conditional (52) · Sans Recourse (52: excludes endorser’s own liability) · Facultative (waives notice of dishonour).', detailedExplanation: 'Forged endorsement conveys NO title (even HDC gets nothing under forged endorsement on order instrument!).', statutory: niMeta('Sections 15–16, 50–52'), examImportance: 'High', difficulty: 'Easy' }
    ]
  }
];

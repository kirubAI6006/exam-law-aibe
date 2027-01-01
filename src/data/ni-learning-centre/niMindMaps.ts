import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Negotiable Instruments Act, 1881',
    provision,
    lawVersion: 'NI Act 1881 (Chapters I–XVII — incl. 2002, 2015 & 2018 Amendments)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/2189',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-01'
  };
}

function leaf(
  id: string,
  title: string,
  provision: string,
  shortExplanation: string,
  examImportance: 'Critical' | 'High' | 'Medium' = 'High'
): VisualMindNode {
  return {
    id,
    title,
    level: 'concept',
    shortExplanation,
    detailedExplanation: shortExplanation,
    statutory: stat(provision),
    examImportance,
    difficulty: 'Moderate'
  };
}

function makeMap(
  id: string,
  title: string,
  cpcProvisions: string,
  relatedExplainerId: string,
  relatedPracticeTopicId: string,
  summary: string,
  branches: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes: [summary, ...branches.map(b => `${b.title}: ${b.shortExplanation}`)],
    rootNode: {
      id: `${id}-root`,
      title,
      level: 'subject',
      shortExplanation: summary,
      detailedExplanation: summary,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children: branches
    }
  };
}

export const NI_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('ni-mm-1', '1. Negotiable Instruments Act at a Glance (Chapters I–XVII)', 'Secs. 1–148 NI Act', 'ni-exp-instruments', 'ni-prac-instruments', 'Verified 17-chapter statutory architecture of the NI Act, 1881.', [
    leaf('ni-mm1-a', 'Chs. I–VII: Instruments, Parties, Negotiation & Discharge', 'Secs. 1–90', 'Pronote/Bill/Cheque (4–6), HDC (9), Endorsement (46–60), Presentment (61–77), 18% Interest (80), Material Alteration (87).'),
    leaf('ni-mm1-b', 'Chs. VIII–XVI: Dishonour, Evidence & Crossed Cheques', 'Secs. 91–137', 'Dishonour/Protest (91–104A), 7 Presumptions (118–122), Crossed Cheques (123–131A), International Law (134–137).'),
    leaf('ni-mm1-c', 'Ch. XVII: Cheque Dishonour Criminal Regime', 'Secs. 138–148', 'Offence (138), Presumption (139), Company (141), 2015 Jurisdiction (142(2)), Summary Trial & 143A/148 (2018).')
  ]),
  makeMap('ni-mm-2', '2. Types of Negotiable Instruments', 'Secs. 4, 5, 6 & 13', 'ni-exp-instruments', 'ni-prac-instruments', 'Comparing Promissory Notes, Bills of Exchange, and Cheques.', [
    leaf('ni-mm2-a', 'Statutory Triad (Sec. 13)', 'Sec. 13', 'Only Promissory Notes, Bills of Exchange & Cheques are statutory negotiable instruments under NI Act.'),
    leaf('ni-mm2-b', 'Inland vs Foreign & Ambiguous', 'Secs. 11, 12, 17, 18', 'Sec. 18: Words prevail over figures; Sec. 20: Inchoate stamped instruments; Sec. 25: Holiday = preceding day.'),
    leaf('ni-mm2-c', 'Days of Grace & Acceptance', 'Secs. 22 & 61', 'Bills/Notes get 3 days of grace (unless on demand); Cheques NEVER need acceptance & get NO days of grace.')
  ]),
  makeMap('ni-mm-3', '3. Promissory Note (Sec. 4)', 'Sec. 4 NI Act', 'ni-exp-instruments', 'ni-prac-instruments', 'Two-party unconditional written undertaking to pay money.', [
    leaf('ni-mm3-a', 'Essential Elements', 'Sec. 4', 'In writing + signed by maker + unconditional PROMISE + certain sum of money + certain payee.'),
    leaf('ni-mm3-b', 'Exclusions & RBI Act Trap', 'Sec. 4 & Sec. 31 RBI Act', 'Excludes bank/currency notes & mere IOUs; private bearer demand pronotes barred by Sec. 31 RBI Act.'),
    leaf('ni-mm3-c', 'Maker Liability', 'Secs. 32 & 37', 'Maker is the primary principal debtor liable according to apparent tenor.')
  ]),
  makeMap('ni-mm-4', '4. Bill of Exchange (Sec. 5)', 'Sec. 5 NI Act', 'ni-exp-instruments', 'ni-prac-instruments', 'Three-party unconditional order directing drawee to pay.', [
    leaf('ni-mm4-a', 'Three Parties', 'Secs. 5 & 7', 'Drawer (maker of order), Drawee (becomes Acceptor upon signing), and Payee.'),
    leaf('ni-mm4-b', 'Acceptance & 48-Hr Rule', 'Secs. 33, 61, 63, 83', 'Only drawee can accept; 48 hours deliberation (allowing >48 hrs discharges non-consenting prior parties).'),
    leaf('ni-mm4-c', 'Dishonour & Foreign Protest', 'Secs. 91 & 104', 'Can be dishonoured by non-acceptance OR non-payment; foreign bills require Notary protest u/s 104.')
  ]),
  makeMap('ni-mm-5', '5. Cheque & Crossed Cheques (Secs. 6 & 123–131A)', 'Secs. 6 & 123–131A', 'ni-exp-dishonour-crossing', 'ni-prac-dishonour', 'Banker-drawn demand instrument, electronic/truncated cheques & crossing.', [
    leaf('ni-mm5-a', 'Definition & Electronic/Truncated', 'Sec. 6 (2002 Amend)', 'Always drawn on specified banker, always payable on demand, valid 3 months (RBI 2012), includes electronic/truncated cheques.'),
    leaf('ni-mm5-b', 'General vs Special Crossing', 'Secs. 123–125', 'General (2 lines) = through any bank; Special (bank name) = through named bank only.'),
    leaf('ni-mm5-c', '"Not Negotiable" & Sec. 131 Protection', 'Secs. 130–131', 'Sec. 130 strips HDC better-title shield while keeping transferable; Sec. 131 shields good-faith collecting banker.')
  ]),
  makeMap('ni-mm-6', '6. Parties to Negotiable Instruments', 'Secs. 26–45A', 'ni-exp-parties-liability', 'ni-prac-parties', 'Capacity, minor\'s special position, agency & principal-debtor hierarchy.', [
    leaf('ni-mm6-a', 'Minor & Agent Capacity', 'Secs. 26–29', 'Minor binds ALL parties except himself; Agent/LR personally liable unless representative capacity stated.'),
    leaf('ni-mm6-b', 'Principal Debtor vs Surety', 'Secs. 30–39', 'Maker/Acceptor/Drawer (of cheque) = principal debtors; Endorsers = sureties with prior-party recourse.'),
    leaf('ni-mm6-c', 'Banker\'s Liability (Sec. 31)', 'Sec. 31', 'Wrongful dishonour despite sufficient funds makes banker liable in damages to DRAWER only (never payee).')
  ]),
  makeMap('ni-mm-7', '7. Holder & Holder in Due Course (HDC)', 'Secs. 8, 9, 10, 36, 53, 58', 'ni-exp-holder-hdc', 'ni-prac-hdc', 'Four cumulative HDC pillars, Shelter Rule, and Fraud vs Forgery.', [
    leaf('ni-mm7-a', '4 Pillars of HDC (Sec. 9)', 'Sec. 9', 'Holder + Lawful Consideration + Before Maturity + Good Faith without sufficient cause to believe defect.'),
    leaf('ni-mm7-b', 'HDC Privileges & Shelter Rule', 'Secs. 36, 43, 53, 58', 'All prior parties liable (36); cures fraud/no consideration (43/58); transferee from HDC gets HDC rights (53).'),
    leaf('ni-mm7-c', 'Forgery Exception', 'Sec. 58', 'Forgery confers ZERO title — even a bona fide HDC cannot enforce a forged drawer signature!')
  ]),
  makeMap('ni-mm-8', '8. Negotiation & Endorsement', 'Secs. 14–16 & 46–60', 'ni-exp-negotiation', 'ni-prac-negotiation', 'Bearer vs Order transfer, 5 endorsement types & Assignment contrast.', [
    leaf('ni-mm8-a', 'Delivery & Bearer/Order Modes', 'Secs. 46–48', 'Delivery mandatory (46); Bearer = delivery (47); Order = endorsement + delivery (48).'),
    leaf('ni-mm8-b', 'Kinds of Endorsement', 'Secs. 16, 50, 52, 56', 'Blank (bearer), Full (order), Restrictive (50), Sans Recours (52); Partial endorsement VOID u/s 56!'),
    leaf('ni-mm8-c', 'Negotiation vs TPA Assignment', 'Sec. 14 NI vs Sec. 130 TPA', 'Negotiation passes title free of equities without notice; Assignment takes subject to equities (Sec. 132 TPA).')
  ]),
  makeMap('ni-mm-9', '9. Presentment, Payment, 18% Interest & Discharge', 'Secs. 61–90', 'ni-exp-presentment-discharge', 'ni-prac-presentment', 'Presentment rules, Sec. 80 statutory interest & Sec. 87 Material Alteration.', [
    leaf('ni-mm9-a', 'Presentment & 18% Interest', 'Secs. 61–81', '48 hrs acceptance deliberation (63); 18% p.a. statutory interest when rate unspecified (Sec. 80).'),
    leaf('ni-mm9-b', 'Modes of Discharge', 'Secs. 82–86', 'Cancellation, release, payment in due course (82); >48 hrs acceptance (83); delayed cheque bank failure (84).'),
    leaf('ni-mm9-c', 'Material Alteration (Secs. 87–89)', 'Secs. 87–89', 'Unconsented material alteration voids instrument vs prior non-consenting parties; Sec. 20/49/125 exempt.')
  ]),
  makeMap('ni-mm-10', '10. Dishonour, Notice, Noting & Protest', 'Secs. 91–104A', 'ni-exp-dishonour-crossing', 'ni-prac-dishonour', 'Non-acceptance vs non-payment, notice exceptions & Notary protest.', [
    leaf('ni-mm10-a', 'Two Modes of Dishonour', 'Secs. 91–92', 'Non-acceptance (Sec. 91 — bills only) vs Non-payment (Sec. 92 — pronotes, bills, cheques).'),
    leaf('ni-mm10-b', 'Notice of Dishonour & 7 Exceptions', 'Secs. 93–98', 'Notice required to charge prior parties; dispensed with in 7 cases u/s 98 (contrast mandatory Sec. 138(b)!).'),
    leaf('ni-mm10-c', 'Noting & Compulsory Foreign Protest', 'Secs. 99–104A & 119', 'Notary Public noting (99) & protest (100); compulsory for foreign bills (104); raises Sec. 119 presumption.')
  ]),
  makeMap('ni-mm-11', '11. Presumptions (Secs. 118 & 139) & Rebuttal', 'Secs. 118–122, 139, 140, 146', 'ni-exp-presumptions', 'ni-prac-presumptions', 'Mandatory "shall presume" legal burden vs preponderance-of-probabilities rebuttal.', [
    leaf('ni-mm11-a', 'Sec. 118 (7 Presumptions) & Sec. 139', 'Secs. 118 & 139', 'Rangappa (2010 SC CB) & Hiten P. Dalal (2001): Mandatory presumption of legally enforceable debt on admitted signature.'),
    leaf('ni-mm11-b', 'Rebuttal Standard (Accused)', 'Sec. 139', 'Preponderance of probabilities (Basalingappa 2019; Kumar Exports 2009; Narayana Menon 2006) — need NOT testify!'),
    leaf('ni-mm11-c', 'Sec. 140 Bar & Sec. 146 Bank Slip', 'Secs. 140 & 146', 'No defence of lacking reason to believe dishonour (140); stamped bank slip = prima facie evidence (146).')
  ]),
  makeMap('ni-mm-12', '12. Section 138 Complete Process & 2015 Jurisdiction', 'Secs. 138, 142 & 142A', 'ni-exp-sec138-timeline', 'ni-prac-timeline', 'End-to-end 4-stage statutory timeline, deemed service & payee-branch jurisdiction.', [
    leaf('ni-mm12-a', '4-Stage Statutory Timeline', 'Secs. 138 & 142(1)(b)', '3m validity → 30d notice (NON-condonable) → 15d payment → 1m from Day 16 (condonable u/Proviso; Econ Antri 2013 CB).'),
    leaf('ni-mm12-b', 'Deemed Service & Premature Bar', 'Sec. 138(b)–(c)', 'C.C. Alavi Haji (2007): Registered post deemed served + 15d summons payment; Yogendra Pratap (2014): Premature complaint invalid.'),
    leaf('ni-mm12-c', 'Current Jurisdiction (2015 Amend)', 'Secs. 142(2) & 142A', 'Bridgestone India (2015): Account cheque = PAYEE\'S home bank branch (superseding Dashrath Rupsingh & Bhaskaran).')
  ]),
  makeMap('ni-mm-13', '13. Section 141 Company & Director Liability', 'Sec. 141 NI Act & Sec. 14 IBC', 'ni-exp-sec141-company', 'ni-prac-sec141', 'Vicarious corporate liability, mandatory company impleadment & IBC split.', [
    leaf('ni-mm13-a', 'Company Mandatory Accused', 'Sec. 141', 'Aneeta Hada (2012 SC CB): Cannot prosecute director/signatory without arraying company/firm as accused!'),
    leaf('ni-mm13-b', 'Specific Averment Rule', 'Sec. 141(1)–(2)', 'Must aver director was "in charge of & responsible for business" (except MD, Joint MD & cheque signatory).'),
    leaf('ni-mm13-c', 'IBC Moratorium Split (2021)', 'Sec. 141 NI / Sec. 14 IBC', 'P. Mohanraj (2021 SC CB): IBC Sec. 14 halts company ONLY; natural-person directors still face Sec. 138 trial!')
  ]),
  makeMap('ni-mm-14', '14. Sections 143A, 147 & 148 (2018 Amendment & Trial)', 'Secs. 143–148', 'ni-exp-sec143a-148', 'ni-prac-sec142-148', 'Interim compensation vs appellate deposit, compounding & CB trial directions.', [
    leaf('ni-mm14-a', 'Sec. 143A vs Sec. 148 Split', 'Secs. 143A & 148', '143A: Trial, Max 20%, Prospective (G.J. Raja), Directory (Rakesh Ranjan 2024) | 148: Appeal, Min 20%, Retrospective (Deswal/Jamboo 2023).'),
    leaf('ni-mm14-b', 'Summary Trial & POA Holder', 'Secs. 143–145', '6m target; In Re: Expeditious Trial (2021 CB) Sec. 202 affidavit inquiry & no recall power; A.C. Narayanan POA personal knowledge.'),
    leaf('ni-mm14-c', 'Compounding (Sec. 147)', 'Sec. 147', 'Compoundable at any stage overriding BNSS/CrPC; Damodar S. Prabhu graded costs.')
  ]),
  makeMap('ni-mm-15', '15. Top 20 Supreme Court Landmarks & Cross-Subject Bridges', 'NI Act + CPC + BNS + BSA', 'ni-exp-cross-bridges', 'ni-prac-cases', 'Quick-revision case cluster & CPC/BNS/Contract/BSA intersections.', [
    leaf('ni-mm15-a', 'Debt & Dishonour Landmarks', 'Sec. 138', 'Laxmi Dyechem (signature mismatch), Sampelly & Sunil Todi (security cheque valid), Indus Airways (aborted advance ≠ debt).'),
    leaf('ni-mm15-b', 'Presumption & Trial Landmarks', 'Secs. 139, 141–145', 'Rangappa, Basalingappa, Bir Singh, Alavi Haji, Aneeta Hada, P. Mohanraj, In Re: Expeditious Trial (2021 CB).'),
    leaf('ni-mm15-c', 'CPC, Contract, BSA & BNS Bridges', 'O.XXXVII CPC / Sec. 318 BNS', 'Simultaneous O.XXXVII civil suit OK; Sec. 138 (no mens rea) ≠ Sec. 318 BNS (no double jeopardy — Sangeetaben 2012 SC).')
  ])
];

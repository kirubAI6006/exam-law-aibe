import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Bharatiya Nagarik Suraksha Sanhita, 2023 & CrPC, 1973',
    provision,
    lawVersion: 'BNSS 2023 (w.e.f. 01.07.2024) | CrPC 1973 (Saved u/s 531)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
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
  revisionNotes: string[],
  rootTitle: string,
  rootSub: string,
  children: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes,
    rootNode: {
      id: `${id}-root`,
      title: rootTitle,
      level: 'chapter',
      shortExplanation: rootSub,
      detailedExplanation: rootSub,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children
    }
  };
}

export const BNSS_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('bnss-mm-01', '1. CrPC 1973 and BNSS 2023 at a Glance', 'Secs. 1–531 BNSS (CrPC 1–484)', 'bnss-exp-01', 'bnss-pm-01', ['531 sections, 39 chapters (w.e.f. 1 July 2024)', 'Sec. 531(2)(a) saves pending pre-1 July 2024 CrPC proceedings'], 'CrPC 1973 → BNSS 2023', '39-Chapter Procedural Architecture & Sec. 531 Transition', [
    leaf('bnss-m1-1', 'Commencement & Savings', 'Sec. 1 & 531 BNSS', 'Pending pre-1 July 2024 proceedings continue under CrPC 1973; fresh FIRs follow BNSS.', 'Critical'),
    leaf('bnss-m1-2', 'Digital Transformation', 'Sec. 530 BNSS', 'End-to-end electronic trials, summons (63), e-FIR (173), and AV search (105).', 'High'),
    leaf('bnss-m1-3', 'Abolitions & Upgrades', 'Secs. 6, 23, 25 BNSS', 'Metropolitan Magistrates & Asst. Sessions Judges abolished; JMFC fine ₹50k; consecutive cap 20 yrs.', 'Critical'),
    leaf('bnss-m1-4', 'Section-Shift Traps', 'Secs. 144 & 163 BNSS', 'BNSS 144 = Maintenance (old CrPC 125) | BNSS 163 = Prohibitory Order (old CrPC 144)!', 'Critical')
  ]),
  makeMap('bnss-mm-02', '2. Criminal Court Hierarchy & Sentencing Powers', 'Secs. 6–25 BNSS (CrPC 6–31)', 'bnss-exp-02', 'bnss-pm-01', ['4 classes u/s 6 BNSS (no Metropolitan Magistrate)', 'JMFC ₹50k + Community Service; JMSC ₹10k + CS'], 'Criminal Courts (Sec. 6)', '4 Classes & Enhanced Sentencing Limits', [
    leaf('bnss-m2-1', 'High Court & Sessions', 'Sec. 22 BNSS', 'HC: any sentence; Sessions/Addl. Sessions: death requires HC confirmation u/s 407.', 'High'),
    leaf('bnss-m2-2', 'CJM & JMFC', 'Sec. 23(1)–(2) BNSS', 'CJM ≤7 yrs; JMFC ≤3 yrs / ₹50,000 fine (was ₹10k) / Community Service.', 'Critical'),
    leaf('bnss-m2-3', 'JMSC', 'Sec. 23(3) BNSS', '≤1 yr / ₹10,000 fine (was ₹5k) / Community Service.', 'High'),
    leaf('bnss-m2-4', 'Consecutive Cap', 'Sec. 25(2)(a) BNSS', 'Aggregate consecutive sentence at one trial raised from 14 years to 20 years.', 'Critical')
  ]),
  makeMap('bnss-mm-03', '3. Arrest Procedure & Constitutional Safeguards', 'Secs. 35–62 BNSS (CrPC 41–60A)', 'bnss-exp-03', 'bnss-pm-03', ['Sec. 35 merges CrPC 41 + 41A', 'Sec. 35(7) >60/infirm DSP shield; Sec. 43(3) handcuffs'], 'Arrest Procedure (Ch. V)', 'Power ≠ Obligation (Joginder & Arnesh Kumar)', [
    leaf('bnss-m3-1', '≤7-Year Offences', 'Sec. 35(1)(b) & (3)', 'Written necessity checklist OR Notice of Appearance (Arnesh Kumar).', 'Critical'),
    leaf('bnss-m3-2', 'Elderly / Infirm Shield', 'Sec. 35(7) BNSS NEW', 'No arrest without prior DSP permission if offence <3 yrs AND person >60 yrs/infirm.', 'Critical'),
    leaf('bnss-m3-3', 'Handcuffs & Women', 'Sec. 43(3) & (5) BNSS', 'Handcuffs: specified grave/habitual offences; Women: no sunset-to-sunrise arrest without JMFC order.', 'High'),
    leaf('bnss-m3-4', 'Post-Arrest Rights', 'Secs. 47, 48, 53, 58', 'Grounds (47), inform relative (48), medical exam (53), 24-hour Magistrate production (58).', 'Critical')
  ]),
  makeMap('bnss-mm-04', '4. FIR Registration, Zero FIR, e-FIR & Preliminary Inquiry', 'Secs. 173–175 BNSS (CrPC 154–156)', 'bnss-exp-05', 'bnss-pm-02', ['e-FIR signed within 3 days (173(1))', '14-day PI with DSP approval for 3–7 yr offences (173(3))'], 'FIR Registration (Sec. 173)', 'Lalita Kumari + BNSS Statutory Innovations', [
    leaf('bnss-m4-1', 'Zero FIR & e-FIR', 'Sec. 173(1) BNSS', 'Any station irrespective of area; e-FIR signed by informant within 3 days.', 'Critical'),
    leaf('bnss-m4-2', '14-Day Preliminary Inquiry', 'Sec. 173(3) BNSS NEW', '3 to <7-yr cognizable offences: PI within 14 days with prior DSP approval.', 'Critical'),
    leaf('bnss-m4-3', 'Refusal Remedy', 'Secs. 173(4) & 175(3)', 'Approach SP → Magistrate investigation order with affidavit (Priyanka Srivastava).', 'High'),
    leaf('bnss-m4-4', 'Second FIR Bar', 'T.T. Antony (2001)', 'No second FIR for same occurrence; cross-FIR for rival version allowed (Upkar Singh).', 'High')
  ]),
  makeMap('bnss-mm-05', '5. Investigation Process & Final Report Pipeline', 'Secs. 176–193 BNSS (CrPC 157–173)', 'bnss-exp-06', 'bnss-pm-02', ['Forensic visit mandatory ≥7 yrs (176(3))', '90-day victim progress update (193(3)(ii))'], 'Investigation Pipeline', 'FIR → Forensics → Statements → Final Report', [
    leaf('bnss-m5-1', 'Forensic Mandate', 'Sec. 176(3) BNSS NEW', 'Mandatory forensic expert visit & crime-scene videography for ≥7-year offences.', 'Critical'),
    leaf('bnss-m5-2', 'Witness & Confession', 'Secs. 179–183 BNSS', 'Sec. 179 (>60 exempt); Sec. 180–181 unsigned statements; Sec. 183 Magistrate confession.', 'High'),
    leaf('bnss-m5-3', 'Case Diary & Report', 'Secs. 192 & 193 BNSS', 'Paginated Case Diary (192); 90-day victim update & electronic charge-sheet (193).', 'High'),
    leaf('bnss-m5-4', 'Further Investigation', 'Sec. 193(9) BNSS', 'Post-cognizance (Vinubhai); during trial needs Court leave + 90-day cap.', 'Critical')
  ]),
  makeMap('bnss-mm-06', '6. Search, Seizure & Proceeds-of-Crime Attachment', 'Secs. 94–110 BNSS (CrPC 91–105)', 'bnss-exp-04', 'bnss-pm-04', ['Mandatory AV search recording (Sec. 105)', 'Proceeds-of-crime attachment & victim restoration (Sec. 107)'], 'Search & Seizure (Ch. VII)', 'Videography Transparency & Asset Recovery', [
    leaf('bnss-m6-1', 'Production Summons', 'Sec. 94 BNSS', 'Documents & digital devices (cannot compel accused — Art. 20(3), Shyamlal).', 'High'),
    leaf('bnss-m6-2', 'Panchnama Witnesses', 'Sec. 103 BNSS', '2 independent respectable locality witnesses for closed-place search.', 'Medium'),
    leaf('bnss-m6-3', 'Audio-Video Mandate', 'Sec. 105 BNSS NEW', 'Mandatory AV recording of search & seizure list forwarded to Magistrate.', 'Critical'),
    leaf('bnss-m6-4', 'Proceeds of Crime', 'Sec. 107 BNSS NEW', 'SP-approved application → 14-day show cause → attachment & victim distribution.', 'Critical')
  ]),
  makeMap('bnss-mm-07', '7. Police Custody vs Judicial Custody (Sec. 187 BNSS)', 'Sec. 187 BNSS (CrPC 167)', 'bnss-exp-07', 'bnss-pm-03', ['Supersedes Anupam Kulkarni first-15-day PC bar', '15 days PC split across first 40/60 days'], 'Police Custody vs Judicial Custody', 'Staggered Police Custody Reform in BNSS', [
    leaf('bnss-m7-1', 'Old CrPC 167 Rule', 'CrPC 167 (Hist.)', 'Anupam Kulkarni (1992): 15-day PC allowed ONLY in first 15 days of arrest.', 'High'),
    leaf('bnss-m7-2', 'New BNSS 187 Rule', 'Sec. 187(2)–(3) BNSS', '15-day PC in whole OR IN PARTS during initial 40 days (of 60) or 60 days (of 90).', 'Critical'),
    leaf('bnss-m7-3', 'Judicial Custody', 'Sec. 187(4) BNSS', 'Prison custody; accused produced physically or via audio-video electronic means.', 'High'),
    leaf('bnss-m7-4', 'Magistrate Safeguard', 'Arnesh Kumar (2014)', 'No rubber-stamp remand; Magistrate must verify arrest checklist & medical exam.', 'High')
  ]),
  makeMap('bnss-mm-08', '8. Remand Procedure Flowchart (24h → 15d PC → 60/90d)', 'Secs. 58 & 187 BNSS', 'bnss-exp-07', 'bnss-pm-03', ['24h production excluding travel time', 'Summons-case investigation stops at 6 months (187(6))'], 'Remand Flowchart', '24h Production → Custody Spells → Default Bail', [
    leaf('bnss-m8-1', 'Stage 1: Within 24h', 'Sec. 58 BNSS', 'Produce accused + Case Diary before nearest Magistrate (Art. 22(2)).', 'Critical'),
    leaf('bnss-m8-2', 'Stage 2: Initial Window', 'Sec. 187(2) BNSS', 'Up to 15 days PC (staggered in first 40d/60d) + JC in 15-day spells.', 'Critical'),
    leaf('bnss-m8-3', 'Stage 3: Outer Ceiling', 'Sec. 187(3) BNSS', '90 days (death/life/≥10y minimum) OR 60 days (all others).', 'Critical'),
    leaf('bnss-m8-4', 'Stage 4: Summons Cap', 'Sec. 187(6) BNSS', 'Stop investigation at 6 months unless special reasons recorded.', 'High')
  ]),
  makeMap('bnss-mm-09', '9. Bail Classification & Undertrial Relief (Ch. XXXV)', 'Secs. 478–496 BNSS (CrPC 436–450)', 'bnss-exp-08', 'bnss-pm-05', ['Sec. 479: 1/3rd first-time undertrial bond release', 'Sec. 479(2): Barred if >1 pending case!'], 'Bail Architecture (Ch. XXXV)', 'Bail is Rule, Jail Exception (Balchand)', [
    leaf('bnss-m9-1', 'Bailable Offence', 'Sec. 478 BNSS', 'Absolute right; indigent released on personal bond after 1 week (Moti Ram).', 'High'),
    leaf('bnss-m9-2', 'Undertrial Relief', 'Sec. 479 BNSS NEW', '1/3rd max term (first-time offender); 1/2 (others); BARRED if >1 pending case.', 'Critical'),
    leaf('bnss-m9-3', 'Non-Bailable Bail', 'Secs. 480 & 483 BNSS', 'Magistrate (480) + child/woman/sick proviso; Sessions/HC concurrent (483).', 'High'),
    leaf('bnss-m9-4', 'Special Act Overrides', 'Sec. 5 BNSS', 'NDPS 37, UAPA 43D(5), PMLA 45, SC/ST 18 impose strict twin bars.', 'Critical')
  ]),
  makeMap('bnss-mm-10', '10. Anticipatory Bail (Sec. 482 BNSS / CrPC 438)', 'Sec. 482 BNSS (CrPC 438)', 'bnss-exp-08', 'bnss-pm-05', ['No fixed duration — continues till end of trial (Sushila Aggarwal)', 'Barred u/s 482(4) for BNS 65 & 70(2)'], 'Anticipatory Bail (Sec. 482)', 'Pre-Arrest Liberty Shield', [
    leaf('bnss-m10-1', 'Forum & Trigger', 'Sibbia (1980)', 'Sessions Court or High Court; FIR not mandatory — reasonable apprehension suffices.', 'Critical'),
    leaf('bnss-m10-2', 'Duration Rule', 'Sushila Aggarwal (2020)', '5-Judge Bench: no fixed expiry; ordinarily continues till END OF TRIAL.', 'Critical'),
    leaf('bnss-m10-3', 'Statutory Bars', 'Sec. 482(4) BNSS', 'Barred for BNS Secs. 65 & 70(2) (child rape) and SC/ST Act Sec. 18.', 'High'),
    leaf('bnss-m10-4', 'Economic Offences', 'P. Chidambaram (2019)', 'Extraordinary power weighed against custodial interrogation necessity.', 'High')
  ]),
  makeMap('bnss-mm-11', '11. Default / Statutory Bail Decision Tree', 'Sec. 187(3) BNSS (CrPC 167(2))', 'bnss-exp-07', 'bnss-pm-05', ['Rakesh Kumar Paul: "up to 10 yrs" = 60 days', 'Remand date included (Kapil Wadhawan)'], 'Default Bail (Sec. 187(3))', 'Indefeasible Statutory Right on IO Delay', [
    leaf('bnss-m11-1', '90-Day Bucket', 'Sec. 187(3)(i) BNSS', 'Death, life, or imprisonment NOT LESS THAN 10 years (minimum 10 yrs).', 'Critical'),
    leaf('bnss-m11-2', '60-Day Bucket', 'Sec. 187(3)(ii) BNSS', 'All other offences (including "up to 10 years" without 10-yr minimum).', 'Critical'),
    leaf('bnss-m11-3', 'Accrual & Exercise', 'Kapil Wadhawan (2023)', 'Remand date included; accused must apply before charge-sheet is filed.', 'High'),
    leaf('bnss-m11-4', 'Incomplete Report Trap', 'Ritu Chhabaria (2023)', 'Incomplete charge-sheet cannot defeat accrued default bail right.', 'High')
  ]),
  makeMap('bnss-mm-12', '12. Cognizance, Sanction & Limitation (Ch. XV & XXXVIII)', 'Secs. 210–222 & 514 BNSS', 'bnss-exp-09', 'bnss-pm-06', ['120-day deemed sanction u/s 218 proviso', 'Sec. 514 Explanation codifies Sarah Mathew'], 'Cognizance & Bars', 'Judicial Notice of Offence (Not Offender)', [
    leaf('bnss-m12-1', '3 Modes (Sec. 210)', 'Sec. 210(1) BNSS', '(a) Complaint | (b) Police Report (electronic) | (c) Information / Suo motu.', 'High'),
    leaf('bnss-m12-2', '120-Day Deemed Sanction', 'Sec. 218 Proviso NEW', 'Public servant prosecution sanction deemed granted if Govt fails to decide in 120 days.', 'Critical'),
    leaf('bnss-m12-3', 'Court Complaint Bar', 'Secs. 215 & 379 BNSS', 'Perjury/contempt requires written court complaint u/s 215 & 379.', 'High'),
    leaf('bnss-m12-4', 'Limitation (Sec. 514)', 'Sec. 514 BNSS', '6m (fine) | 1y (≤1y) | 3y (1–3y) | None (>3y); date of FIR/complaint governs.', 'Critical')
  ]),
  makeMap('bnss-mm-13', '13. Private Complaint Procedure (NEW Pre-Cognizance Hearing)', 'Secs. 223–227 BNSS (CrPC 200–204)', 'bnss-exp-09', 'bnss-pm-06', ['NEW Sec. 223(1) proviso: Accused MUST be heard before cognizance!'], 'Complaint Case Flow (Ch. XVI)', 'Major Departure from CrPC Sec. 200', [
    leaf('bnss-m13-1', 'Step 1: Oath Exam', 'Sec. 223(1) BNSS', 'Examine complainant & present witnesses on oath (signed).', 'High'),
    leaf('bnss-m13-2', 'Step 2: Accused Hearing', 'Sec. 223(1) Proviso NEW', 'NO cognizance shall be taken without giving accused an opportunity of being heard!', 'Critical'),
    leaf('bnss-m13-3', 'Step 3: Sec. 225 Inquiry', 'Sec. 225 BNSS', 'Mandatory postponement/inquiry if accused resides outside jurisdiction.', 'High'),
    leaf('bnss-m13-4', 'Step 4: Dismiss or Process', 'Secs. 226–227 BNSS', 'Dismiss with recorded reasons (226) OR Issue Summons/Warrant (227).', 'High')
  ]),
  makeMap('bnss-mm-14', '14. Framing, Alteration & Joinder of Charges (Ch. XVIII)', 'Secs. 234–247 BNSS (CrPC 211–224)', 'bnss-exp-10', 'bnss-pm-06', ['Alteration anytime before judgment (Sec. 239)', '3 same-kind offences in 12 months (Sec. 242)'], 'The Charge (Ch. XVIII)', 'Notice of Exact Accusation & Joinder Rules', [
    leaf('bnss-m14-1', 'Contents & Error', 'Secs. 234–238 BNSS', 'Offence, section, time, place; error curable unless failure of justice (238).', 'High'),
    leaf('bnss-m14-2', 'Alteration Power', 'Secs. 239–240 BNSS', 'Court may alter/add charge ANYTIME BEFORE JUDGMENT + recall witnesses.', 'Critical'),
    leaf('bnss-m14-3', 'General Rule', 'Sec. 241 BNSS', 'One distinct offence = one separate charge & separate trial.', 'High'),
    leaf('bnss-m14-4', 'Joinder Exceptions', 'Secs. 242–246 BNSS', '3 same-kind in 12m (242) | Same transaction (243) | Joint accused (246).', 'Critical')
  ]),
  makeMap('bnss-mm-15', '15. Sessions Trial Flowchart (Time-Bound Ch. XIX)', 'Secs. 248–260 BNSS (CrPC 225–237)', 'bnss-exp-11', 'bnss-pm-07', ['60d discharge (250) | 60d charge (251) | 30/45d judgment (258)'], 'Sessions Trial (Ch. XIX)', 'Conducted by Public Prosecutor with Statutory Clocks', [
    leaf('bnss-m15-1', 'Open & Discharge (60d)', 'Secs. 249–250 BNSS', 'PP opens (249) → Accused discharge application within 60 days (250).', 'Critical'),
    leaf('bnss-m15-2', 'Charge (60d) & Plea', 'Secs. 251–254 BNSS', 'Frame charge within 60d (251) → Guilty plea (252) or Prosecution Evidence (254).', 'Critical'),
    leaf('bnss-m15-3', 'No-Evidence Acquittal / DE', 'Secs. 255–256 BNSS', 'Acquit if zero evidence (255) → Else Sec. 351 exam → Defence Evidence (256).', 'High'),
    leaf('bnss-m15-4', 'Judgment (30d/45d)', 'Secs. 257–258 BNSS', 'Arguments (257) → Judgment in 30d (max 45d) + Sentence hearing (258).', 'Critical')
  ]),
  makeMap('bnss-mm-16', '16. Warrant Trial: Police Report vs Private Complaint', 'Secs. 261–273 BNSS (CrPC 238–250)', 'bnss-exp-11', 'bnss-pm-07', ['Police report = no pre-charge evidence; Complaint = pre-charge evidence u/s 267'], 'Warrant Trial (Ch. XX)', 'Offences > 2 Years / Life / Death', [
    leaf('bnss-m16-1', 'Track A: Police Report', 'Secs. 261–266 BNSS', '14d copies (230) → 60d Discharge (262) → 60d Charge (263) → PE → DE → Judgment.', 'Critical'),
    leaf('bnss-m16-2', 'Track B: Complaint Case', 'Secs. 267–270 BNSS', 'Pre-Charge Evidence (267) → Discharge (268) → Charge (269) → Cross-exam & DE.', 'Critical'),
    leaf('bnss-m16-3', 'Complainant Absence', 'Sec. 272 BNSS', 'Discharge BEFORE charge only in compoundable / non-cognizable case.', 'High'),
    leaf('bnss-m16-4', 'Compensation', 'Sec. 273 BNSS', 'Compensation for accusation without reasonable cause.', 'Medium')
  ]),
  makeMap('bnss-mm-17', '17. Summons Trial Flowchart (Ch. XXI)', 'Secs. 274–282 BNSS (CrPC 251–259)', 'bnss-exp-12', 'bnss-pm-07', ['No formal charge; NEW discharge proviso u/s 274', 'Complainant absence = ACQUITTAL after 30d (279)'], 'Summons Trial (Ch. XXI)', 'Offences ≤ 2 Years | Substance of Accusation', [
    leaf('bnss-m17-1', 'Substance of Accusation', 'Sec. 274 BNSS', 'State particulars (no formal charge) + NEW discharge proviso if groundless.', 'Critical'),
    leaf('bnss-m17-2', 'Plea & Evidence', 'Secs. 275–278 BNSS', 'Guilty plea (275/276 petty) OR hear prosecution & defence evidence (277).', 'High'),
    leaf('bnss-m17-3', 'Complainant Absence', 'Sec. 279 BNSS', '30-day opportunity to appear → ACQUITTAL if absent.', 'Critical'),
    leaf('bnss-m17-4', 'Conversion to Warrant', 'Sec. 282 BNSS', 'Magistrate may convert (>6m offence) to Warrant Trial in interest of justice.', 'High')
  ]),
  makeMap('bnss-mm-18', '18. Summary Trial & Plea Bargaining (Ch. XXII–XXIII)', 'Secs. 283–300 BNSS (CrPC 260–265L)', 'bnss-exp-12', 'bnss-pm-07', ['Summary: ≤3-yr offences (theft ₹20k) — max sentence 3 MONTHS!', 'Plea Bargaining: file in 30 days; 1/4th & 1/6th discounts'], 'Summary & Plea Bargaining', 'Fast-Track Criminal Disposal', [
    leaf('bnss-m18-1', 'Summary Eligibility', 'Sec. 283 BNSS', '≤2 yrs (theft ≤₹20,000) + NEW ≤3 yrs after hearing accused (Sec. 283(2)).', 'Critical'),
    leaf('bnss-m18-2', 'Summary Sentence Cap', 'Sec. 285(2) BNSS', 'Maximum imprisonment in summary trial = 3 MONTHS only!', 'Critical'),
    leaf('bnss-m18-3', 'Plea Bargaining Window', 'Secs. 289–290 BNSS', '≤7-yr offences (no women/child <14/socio-economic); apply within 30d of charge.', 'Critical'),
    leaf('bnss-m18-4', 'Discounts & Finality', 'Secs. 293 & 295 BNSS', 'First-timer: 1/4th min or 1/6th; NO regular appeal (only Art. 136/226/227).', 'High')
  ]),
  makeMap('bnss-mm-19', '19. Appeals, Revision, Transfer & HC Inherent Powers', 'Secs. 413–452 & 528 BNSS', 'bnss-exp-15', 'bnss-pm-09', ['Revision bars: interlocutory, 2nd revision, acquittal→conviction', 'Sec. 528 inherent powers in HIGH COURT ONLY'], 'Appeals, Revision & Sec. 528', 'Supervisory & Appellate Remedies', [
    leaf('bnss-m19-1', 'Appeals (Ch. XXXI)', 'Secs. 413–430 BNSS', 'Victim proviso (413) | Conviction (415) | Acquittal (419) | Suspension (430).', 'Critical'),
    leaf('bnss-m19-2', 'Revision Bars (Ch. XXXII)', 'Secs. 438 & 442 BNSS', 'No interlocutory (438(2)); no 2nd revision (438(3)); no acquittal→conviction (442(3)).', 'Critical'),
    leaf('bnss-m19-3', 'Transfer (Ch. XXXIII)', 'Secs. 446–448 BNSS', 'SC inter-State (446) | HC intra-State (447) | Sessions intra-division (448).', 'High'),
    leaf('bnss-m19-4', 'Inherent Powers (HC Only)', 'Sec. 528 BNSS', 'Bhajan Lal 7 grounds & Neeharika Infrastructure caution against cryptic stays.', 'Critical')
  ]),
  makeMap('bnss-mm-20', '20. Judgment, Death Confirmation & Execution / Remission', 'Secs. 392–412 & 453–477 BNSS', 'bnss-exp-14', 'bnss-pm-08', ['45d judgment + 7d upload; NO criminal review (403)', '30d Mercy Petition (472); 14-yr remission floor (475)'], 'Judgment & Execution', 'Ch. XXIX, XXX & XXXIV BNSS', [
    leaf('bnss-m20-1', 'Judgment & No Review', 'Secs. 392–403 BNSS', '45d pronouncement, 7d upload (392); Witness Protection (398); NO review (403).', 'Critical'),
    leaf('bnss-m20-2', 'Death Confirmation', 'Secs. 407–410 BNSS', 'Mandatory reference to HC (407); heard & confirmed by ≥2 HC Judges (410).', 'Critical'),
    leaf('bnss-m20-3', 'Mercy Petition (NEW)', 'Sec. 472 BNSS NEW', 'File within 30 days of SC dismissal/HC confirmation; President decision final.', 'High'),
    leaf('bnss-m20-4', 'Remission & Set-Off', 'Secs. 468 & 475 BNSS', 'Undertrial set-off (468); 14-year actual floor (475 — leaves Art. 72/161 intact).', 'Critical')
  ])
];

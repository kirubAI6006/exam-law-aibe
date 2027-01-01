import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'TN Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017 & 2019 Rules',
    provision,
    lawVersion: 'TN Act 42 of 2017 (w.e.f. 22.02.2019) | 1960 Act (Repealed u/s 47)',
    sourceUrl: 'https://www.indiacode.nic.in/',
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

export const TENANCY_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('tn-mm-01', '1. Tamil Nadu Tenancy Law at a Glance', 'TN Act 42 of 2017 (w.e.f. 22 Feb 2019) & 1960 Act (Repealed)', 'tn-exp-01', 'tn-pm-01', ['8 Chapters, 47 Sections, 3 Schedules + 2019 Rules', 'Contractual rent & written registration replace 1960 fair rent'], 'TN Tenancy Law', 'Current 2017 Act vs Historical 1960 Act & TPA/CPC', [
    leaf('tn-m1-1', 'Current Law (2017 Act)', 'TN Act 42 of 2017', 'Commenced 22 Feb 2019 (G.O.Ms. No. 37) across TN urban areas; 8 Chapters, 47 Secs.', 'Critical'),
    leaf('tn-m1-2', 'Repealed Law (1960 Act)', 'Sec. 47(2) Saving', 'TN Act 18 of 1960 repealed — saved ONLY for pending pre-22 Feb 2019 RCOPs.', 'Critical'),
    leaf('tn-m1-3', 'Three-Tier Machinery', 'Secs. 30–39', 'Rent Authority (Deputy Collector) → Rent Court (Civil Judge) → Rent Tribunal (District Judge).', 'Critical'),
    leaf('tn-m1-4', 'TPA & CPC Bridges', 'Sec. 40 & TPA 105–117', 'Sec. 40(1) bars Civil Courts; Sec. 40(2) saves Title suits; TPA governs exempt/rural leases.', 'High')
  ]),
  makeMap('tn-mm-02', '2. 2017 Act Structure (8 Chapters & 3 Schedules)', 'Secs. 1–47 & Schedules I–III', 'tn-exp-01', 'tn-pm-01', ['First Schedule = Form | Second Schedule = Repairs | Third Schedule = Special Landlords'], 'TN Act 42 of 2017', 'Complete Statutory Blueprint', [
    leaf('tn-m2-1', 'Ch. I–II (Secs. 1–7)', 'Preliminary & Tenancy', 'Exemptions (3), written agreement & registration (4/4A), succession (6), subletting bar (7).', 'Critical'),
    leaf('tn-m2-2', 'Ch. III–IV (Secs. 8–20)', 'Rent, Repairs & Services', 'Agreed rent (8), TN deposit rule (11), Second Schedule repairs (15), essential services (20).', 'High'),
    leaf('tn-m2-3', 'Ch. V (Secs. 21–29)', 'Eviction & Double Rent', '8 eviction grounds (21(2)), special landlords (22), double rent (23), 3-yr bar (24).', 'Critical'),
    leaf('tn-m2-4', 'Ch. VI–VIII (Secs. 30–47)', 'Forums, Bar & Repeal', 'Rent Authority/Court/Tribunal (30–39), Civil Court bar (40), Repeal of 1960 Act (47).', 'Critical')
  ]),
  makeMap('tn-mm-03', '3. Tenancy Agreement, Succession & Subletting', 'Secs. 4, 4A, 5, 6 & 7', 'tn-exp-02', 'tn-pm-02', ['Written agreement mandatory post-22 Feb 2019 (4(1))', 'Subletting barred without supplementary written agreement (7)'], 'Tenancy Agreement (Ch. II)', 'Contract Autonomy & Mandatory Writing', [
    leaf('tn-m3-1', 'Mandatory Writing', 'Sec. 4(1) & (2)', 'All new tenancies in writing; 575-day window for pre-2019 oral tenancies (TN Act 22/2019).', 'Critical'),
    leaf('tn-m3-2', 'Sec. 4A Evidentiary Bar', 'Sec. 4A (TN Act 39/2018)', 'Unregistered agreement cannot affect property or be received in evidence (save 21(2)(a)).', 'Critical'),
    leaf('tn-m3-3', 'Inheritable Tenancy', 'Sec. 6', 'Devolves on spouse/children/parents ordinarily living/working for remaining term.', 'High'),
    leaf('tn-m3-4', 'Subletting Bar', 'Sec. 7 & 21(2)(c)', 'Strictly prohibited without supplementary written agreement; ground for eviction.', 'High')
  ]),
  makeMap('tn-mm-04', '4. Registration Process with Rent Authority (2019 Rules)', 'Sec. 4(3) & Rules 3–5 of 2019 Rules', 'tn-exp-02', 'tn-pm-02', ['90-day registration deadline; unique T.R. Number issued online'], 'Registration Process', 'Step-by-Step Portal Workflow (tenancy.tn.gov.in)', [
    leaf('tn-m4-1', 'Step 1: Execute Writing', 'Sec. 4(1)', 'Landlord and tenant sign written tenancy agreement with agreed rent & terms.', 'High'),
    leaf('tn-m4-2', 'Step 2: Apply Within 90d', 'Sec. 4(3) & Form I', 'Submit agreement online/offline to Rent Authority within 90 days of execution.', 'Critical'),
    leaf('tn-m4-3', 'Step 3: T.R. Number', '2019 Rules', 'Rent Authority verifies and issues unique Tenancy Registration (T.R.) Number.', 'High'),
    leaf('tn-m4-4', 'Step 4: Non-Compliance', 'Muruganandam (2022)', 'Failure to execute u/s 4(2) empowers eviction u/s 21(2)(a) before Rent Court.', 'Critical')
  ]),
  makeMap('tn-mm-05', '5. Landlord’s Rights and Duties', 'Secs. 8–24 TN Act 42 of 2017', 'tn-exp-04', 'tn-pm-03', ['24-hour written entry notice (7AM–8PM); 3-year own-use re-letting bar'], 'Landlord Rights & Duties', 'Balanced Statutory Obligations', [
    leaf('tn-m5-1', 'Core Rights', 'Secs. 8, 9, 21 & 23', 'Agreed rent, 3-month revision notice, Sec. 21(2) eviction, Sec. 23 double rent on overstay.', 'High'),
    leaf('tn-m5-2', 'Structural Repairs', 'Sec. 15 & 2nd Sch. Part A', 'Whitewashing, external painting, structural/plumbing/wiring pipe replacement.', 'High'),
    leaf('tn-m5-3', 'Entry & Receipts', 'Secs. 13 & 17', 'Mandatory rent receipt; 24-hour written notice before inspection (7 AM–8 PM only).', 'Critical'),
    leaf('tn-m5-4', 'Restrictions', 'Secs. 11(2), 20 & 24', 'Refund deposit on vacation; never cut essential services; 3-yr re-letting bar after own-use eviction.', 'Critical')
  ]),
  makeMap('tn-mm-06', '6. Tenant’s Rights and Duties', 'Secs. 11–20 TN Act 42 of 2017', 'tn-exp-04', 'tn-pm-03', ['50% monthly rent repair deduction; Sec. 14 deposit on landlord refusal'], 'Tenant Rights & Duties', 'Protections & Contractual Discipline', [
    leaf('tn-m6-1', 'Core Protections', 'Secs. 11(2), 12, 14 & 20', 'Original agreement copy, deposit refund on vacation, Sec. 14 rent deposit, Sec. 20 essential services.', 'Critical'),
    leaf('tn-m6-2', 'Self-Help Repair Deduction', 'Sec. 15(3)', 'Carry out landlord-neglected structural repairs & deduct up to 50% of monthly rent.', 'High'),
    leaf('tn-m6-3', 'Day-to-Day Duties', 'Sec. 16 & 2nd Sch. Part B', 'Tap washers, switches, glass, drain cleaning; report structural damage; no unauthorised alterations.', 'High'),
    leaf('tn-m6-4', 'Strict Bars', 'Secs. 7 & 21(2)(b)-(d)', 'No 2-month rent default, no unauthorised subletting, no misuse/nuisance.', 'Critical')
  ]),
  makeMap('tn-mm-07', '7. Rent, Revision & Security Deposit (TN 2018 Rule)', 'Secs. 8–11 & 14 TN Act 42 of 2017', 'tn-exp-03', 'tn-pm-03', ['TN Act 39 of 2018 omitted rigid 3-month deposit cap in Sec. 11(1)!'], 'Rent & Security Deposit', 'Market Rent Replacing 1960 Fair Rent', [
    leaf('tn-m7-1', 'Agreed Rent (No Fair Rent)', 'Sec. 8', 'Rent is purely contractual; old 1960 Act 9%/12% fair rent formula abolished.', 'Critical'),
    leaf('tn-m7-2', 'Rent Revision Notice', 'Sec. 9 & 10', '3 months’ prior written notice; Rent Authority decides disputes during tenancy u/s 10.', 'High'),
    leaf('tn-m7-3', 'TN Deposit Amendment', 'Sec. 11(1) (TN Act 39/2018)', 'Deposit is "as agreed between landlord & tenant" (rigid 3-month cap omitted in TN!).', 'Critical'),
    leaf('tn-m7-4', 'Refund & Deposit u/s 14', 'Secs. 11(2) & 14', 'Refund deposit on vacation date; deposit rent with Rent Authority if landlord refuses.', 'High')
  ]),
  makeMap('tn-mm-08', '8. Repairs & Maintenance (Second Schedule Split)', 'Sec. 15 & Second Schedule', 'tn-exp-04', 'tn-pm-03', ['Part A = Landlord structural | Part B = Tenant day-to-day | 50% deduction cap'], 'Repairs & Maintenance', 'Statutory Second Schedule Allocation', [
    leaf('tn-m8-1', 'Landlord (Part A)', 'Second Schedule Part A', 'Structural repairs, external walls, whitewashing, main plumbing & electrical conduit replacement.', 'High'),
    leaf('tn-m8-2', 'Tenant (Part B)', 'Second Schedule Part B', 'Taps, washers, sockets, switches, drain cleaning, window glass, routine upkeep.', 'High'),
    leaf('tn-m8-3', 'Default Remedies', 'Sec. 15(3) & (4)', 'Tenant deducts up to 50% monthly rent; Landlord deducts tenant-caused damage from security deposit.', 'Critical'),
    leaf('tn-m8-4', 'Uninhabitable Premises', 'Sec. 15(5)', 'Tenant may vacate with 15 days’ notice if landlord refuses to repair uninhabitable premises.', 'Medium')
  ]),
  makeMap('tn-mm-09', '9. Essential Services Restoration (Sec. 20)', 'Sec. 20 TN Act 42 of 2017', 'tn-exp-05', 'tn-pm-04', ['Forum = Rent Authority (NOT Rent Court or Civil Court); interim order + 2m penalty'], 'Essential Services (Sec. 20)', 'Anti-Harassment Protection', [
    leaf('tn-m9-1', 'Covered Services', 'Sec. 20 Explanation', 'Water, electricity, piped gas, passage lights, lifts, conservancy, sanitary services.', 'High'),
    leaf('tn-m9-2', 'Proper Forum', 'Sec. 20 & Sec. 30', 'Application lies exclusively before the RENT AUTHORITY (Deputy Collector).', 'Critical'),
    leaf('tn-m9-3', 'Interim Restoration', 'Sec. 20(3)', 'Rent Authority may pass immediate interim order restoring supply pending inquiry.', 'Critical'),
    leaf('tn-m9-4', 'Compensation / Penalty', 'Sec. 20(4)-(5)', 'Up to 2 months’ rent compensation against landlord (or penalty on tenant for frivolous plea).', 'High')
  ]),
  makeMap('tn-mm-10', '10. Rent Authority (Composition, Powers & Appeals)', 'Secs. 30–31 TN Act 42 of 2017', 'tn-exp-05', 'tn-pm-04', ['Deputy Collector rank; NO eviction power; appeal goes to Rent Court'], 'Rent Authority (Sec. 30)', 'Registration & Administrative-Quasi-Judicial Forum', [
    leaf('tn-m10-1', 'Rank & Appointment', 'Sec. 30', 'Appointed by State Government; officer not below Deputy Collector rank.', 'Critical'),
    leaf('tn-m10-2', '4 Statutory Functions', 'Secs. 4, 10, 14 & 20', 'Tenancy registration (4), rent dispute (10), rent deposit (14), essential services (20).', 'Critical'),
    leaf('tn-m10-3', 'No Eviction Power', 'Sec. 21 & 34', 'Cannot order eviction or possession (exclusive domain of Rent Court).', 'Critical'),
    leaf('tn-m10-4', 'Appellate Forum', 'Sec. 34 / 38', 'Appeal against Rent Authority order lies to the RENT COURT within 30 days.', 'High')
  ]),
  makeMap('tn-mm-11', '11. Rent Court (Summary Procedure & 30-Day Execution)', 'Secs. 32–34, 36–37 & 39', 'tn-exp-06', 'tn-pm-04', ['Not bound by strict CPC; discretionary cross-exam (Shanmugam); 60d/90d disposal'], 'Rent Court (Sec. 32)', 'Fast-Track Summary Eviction Forum', [
    leaf('tn-m11-1', 'Presiding Officer', 'Sec. 32', 'Judicial Officer (District Munsif / Civil Judge Jr. Div.) with Madras HC concurrence.', 'High'),
    leaf('tn-m11-2', 'Summary Procedure', 'Sec. 36(1)-(2)', 'Natural justice (not strict CPC); affidavit evidence; discretionary cross-exam (Shanmugam 2022).', 'Critical'),
    leaf('tn-m11-3', 'Disposal Clocks', 'Sec. 36(6)', '60 days for repairs/demolition (21(2)(e)/(f)) | 90 days for all other eviction grounds.', 'Critical'),
    leaf('tn-m11-4', 'Summary Execution', 'Sec. 39', 'Executes own orders within 30 days (delivery of possession, bank attachment, police aid).', 'High')
  ]),
  makeMap('tn-mm-12', '12. Rent Tribunal & Art. 227 High Court Supervision', 'Secs. 35 & 38 TN Act 42 of 2017', 'tn-exp-07', 'tn-pm-04', ['30d appeal | 120d disposal | FINAL u/s 38(5) — ONLY Art. 227 lies to Madras HC!'], 'Rent Tribunal (Sec. 35)', 'Final Statutory Appellate Tier', [
    leaf('tn-m12-1', 'Presiding Officer', 'Sec. 35', 'District Judge / Principal District Judge appointed with Madras HC concurrence.', 'High'),
    leaf('tn-m12-2', 'Appeal Timeline', 'Sec. 38(1) & (4)', 'Appeal from Rent Court final order within 30 days; disposal endeavour within 120 days.', 'Critical'),
    leaf('tn-m12-3', 'Statutory Finality', 'Sec. 38(5)', 'NO second appeal & NO Sec. 25-style statutory HC revision under 2017 Act!', 'Critical'),
    leaf('tn-m12-4', 'Art. 227 & Stay Deposit', 'Art. 227 & Atma Ram', 'Only narrow Art. 227 supervisory review; market-rate deposit for stay (Atma Ram / Super Max).', 'Critical')
  ]),
  makeMap('tn-mm-13', '13. Eviction & Recovery of Possession Flowchart', 'Secs. 21–24 & Third Schedule', 'tn-exp-08', 'tn-pm-05', ['8 grounds u/21(2)(a)-(h); NO wilful default; DOUBLE rent on overstay (23)'], 'Eviction Flowchart (Sec. 21)', 'Notice → RLTOP → Summary Order → 30d Execution', [
    leaf('tn-m13-1', 'Non-Agreement & Arrears', 'Sec. 21(2)(a) & (b)', 'No written deed u/4(2) (Muruganandam) OR 2 consecutive months’ arrears (1-time cure u/21(3)).', 'Critical'),
    leaf('tn-m13-2', 'Fault Grounds', 'Sec. 21(2)(c) & (d)', 'Unauthorised subletting (c) OR misuse/nuisance/damage despite notice (d).', 'High'),
    leaf('tn-m13-3', 'Landlord Need & Special', 'Sec. 21(2)(e)-(g) & 22', 'Repairs/demolition/own use (3-yr bar u/24) + Third Schedule special landlords (22).', 'High'),
    leaf('tn-m13-4', 'Overstay Penalty', 'Sec. 23', 'Tenant failing to vacate after termination pays DOUBLE monthly rent.', 'Critical')
  ]),
  makeMap('tn-mm-14', '14. Historical 1960 Act vs Current 2017 Act Comparison', 'TN Act 18 of 1960 (Repealed) vs TN Act 42 of 2017', 'tn-exp-10', 'tn-pm-06', ['Fair Rent → Agreed Rent | Wilful Default → 2m Arrears | Sec. 25 Revision → Art. 227'], '1960 Act vs 2017 Act', 'Complete Legislative Shift Matrix', [
    leaf('tn-m14-1', 'Rent Concept', '1960 Sec. 4 vs 2017 Sec. 8', '9%/12% Statutory Fair Rent (Repealed) → Contractual Agreed Rent (Current).', 'Critical'),
    leaf('tn-m14-2', 'Default Ground', '1960 10(2)(i) vs 2017 21(2)(b)', 'Subjective "Wilful Default" → Objective 2 consecutive months’ arrears.', 'Critical'),
    leaf('tn-m14-3', 'Appeal & Revision', '1960 23/25 vs 2017 38(5)', '15d appeal + Sec. 25 HC Revision (Dilbahar Singh) → 30d appeal + Final (Art. 227 only).', 'Critical'),
    leaf('tn-m14-4', 'Transitional Saving', 'Sec. 47(2) 2017 Act', 'Pending pre-22 Feb 2019 RCOPs stay under 1960 Act; all fresh cases = RLTOP under 2017 Act.', 'Critical')
  ]),
  makeMap('tn-mm-15', '15. TPA Lease Provisions & CPC Jurisdiction Integration', 'TPA Secs. 105–117 | CPC Sec. 9 | TN Act Sec. 40', 'tn-exp-11', 'tn-pm-07', ['Sec. 40(1) bars Civil Courts & Arbitration; Sec. 40(2) saves Title suits'], 'TPA & CPC Integration', 'Statutory Boundaries & Interlocking Rules', [
    leaf('tn-m15-1', 'When TPA Governs', 'Sec. 3 TN Act & TPA 105–117', 'Exempt Govt/trust premises, rural areas, & agricultural leases (Sec. 117) follow TPA 106 notice.', 'High'),
    leaf('tn-m15-2', 'Holding Over & Sale', 'TPA Secs. 109 & 116', 'Purchaser becomes landlord automatically (109); holding over needs assent (Bhupal Prasad).', 'Critical'),
    leaf('tn-m15-3', 'Civil Court Bar & Title', 'Sec. 40(1)-(2) & CPC 9', 'Eviction barred in Civil Court (East India Corp.); Title/ownership saved for Civil Court (40(2)).', 'Critical'),
    leaf('tn-m15-4', 'Non-Arbitrability', 'Natraj Studios (1981)', 'Statutory Rent Court eviction is non-arbitrable (Vidya Drolia confirms for special Rent Acts).', 'Critical')
  ])
];

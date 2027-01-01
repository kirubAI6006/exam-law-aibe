import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const TNRRRLT_URL = 'https://www.indiacode.nic.in/handle/123456789/13214';
export const TPA_URL = 'https://www.indiacode.nic.in/handle/123456789/2338';
export const TN_TENANCY_REVIEW_DATE = '2026-12-31';

const tnMeta = (
  provision: string,
  lawVersion = 'TNRRRLT Act, 2017 (Current w.e.f. 22.02.2019) & Rules, 2019',
  verificationStatus: StatutoryMeta['verificationStatus'] = 'Verified'
): StatutoryMeta => ({
  actName: 'Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017',
  provision,
  lawVersion,
  sourceUrl: TNRRRLT_URL,
  verificationStatus,
  lastReviewedDate: TN_TENANCY_REVIEW_DATE
});

export const TN_TENANCY_OVERVIEW_MAP: VisualMindNode = {
  id: 'tnt-root',
  title: 'Tamil Nadu Tenancy Laws: TNRRRLT Act, 2017 & Rules, 2019 (10-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–J Master Map: 2017 Act vs Historical 1960 Act · Definitions & Exemptions · Mandatory Written Agreement (Sec. 4/4A) · Landlord/Tenant Rights · Rent & Security Deposit · Sec. 21 Eviction · Rent Authority → Rent Court → Rent Tribunal · Sec. 40 Bar · Historical 1960 Act (Separate).',
  detailedExplanation:
    'Tamil Nadu Act 42 of 2017 (as amended by TN Act 39 of 2018 & Act 22 of 2019) came into force on 22 February 2019 along with TNRRRLT Rules, 2019, repealing the TN Buildings (Lease and Rent Control) Act, 1960 (Sec. 47). Replaces "fair rent" & "wilful default" with contract-based written agreements, Rent Authority registration & expedited summary Rent Court adjudication.',
  statutory: tnMeta('Secs. 1–47 TNRRRLT Act, 2017 & TNRRRLT Rules, 2019 (w.e.f. 22.02.2019)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'tnt-a-framework',
      title: 'A. Historical (1960) vs Current (2017) Framework, Repeal & Savings (Sec. 47)',
      level: 'chapter',
      shortExplanation:
        'Commenced 22 Feb 2019 · Sec. 47 Repeals 1960 Act · Savings (47(2)): ONLY proceedings pending before 22.02.2019 continue under 1960 Act (unless withdrawn & refiled under 2017 Act) · Interaction with TPA 1882 & Contract Act.',
      detailedExplanation:
        'CRITICAL DISTINCTION: Never apply 1960 Act "fair rent" or "wilful default" to post-2019 disputes! Pre-Act tenancies without a fresh written agreement are governed by Sec. 4(2) & Sec. 21(2)(a) TNRRRLT Act (S. Muruganandam v. J. Joseph 2022 Mad HC).',
      statutory: tnMeta('Secs. 1, 4(2) & 47 TNRRRLT Act, 2017'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Repeal'
    },
    {
      id: 'tnt-b-definitions',
      title: 'B. Definitions, Applicability, Exemptions (Sec. 3) & Lease vs Licence',
      level: 'chapter',
      shortExplanation:
        'Landlord 2(c) · Premises 2(f) (excludes hotels, inns, industrial use) · Property Manager 2(h) · Tenant 2(n) · Sec. 3 Exemptions (Govt, Local Authority, Public Religious/Charitable Trusts, Wakf, Factories) · Tenant vs Licensee.',
      detailedExplanation:
        'Applies to residential and non-residential urban premises across Tamil Nadu unless exempted u/s 3. Ownership, possession and tenancy are distinct legal concepts; exclusive possession + interest in immovable property = Lease/Tenancy (Associated Hotels v. R.N. Kapoor), whereas mere permissive use = Licence.',
      statutory: tnMeta('Secs. 2 & 3 TNRRRLT Act, 2017 · Sec. 105 TPA · Sec. 52 Easements Act'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Premises'
    },
    {
      id: 'tnt-c-agreement',
      title: 'C. Mandatory Written Tenancy Agreement & Registration (Secs. 4, 4A, 5–7)',
      level: 'chapter',
      shortExplanation:
        'Written Agreement MANDATORY (Sec. 4(1)) · Register with Rent Authority within 90 Days (4(3)) · Non-Registration Bar (Sec. 4A) · Lifecycle: Agreement → Occupation → Rent → Renewal/Termination → Vacant Possession → Settlement.',
      detailedExplanation:
        'Every post-22.02.2019 tenancy MUST be in writing and registered with Rent Authority (Form I under 2019 Rules) to obtain Tenancy Registration (T.R.) Number. Under Sec. 4A, an unregistered agreement cannot be received in evidence to confer rights under the Act, though Madras HC clarified Sec. 21(2)(a) eviction remains maintainable where parties failed to execute/register!',
      statutory: tnMeta('Secs. 4, 4A, 5–7 TNRRRLT Act, 2017 · Rules 3–4 TNRRRLT Rules, 2019'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Registration'
    },
    {
      id: 'tnt-d-landlord',
      title: 'D. Rights & Responsibilities of Landlord (Secs. 12–20, 23)',
      level: 'chapter',
      shortExplanation:
        'Rights: Agreed Rent, Security Deposit, Inspection with 24-Hr Notice (17), Recovery of Possession (21), Enhanced Overstay Compensation 2x/4x (23) · Duties: Structural Repairs (15 & Sch. II), Written Receipts (13), No Unlawful Eviction or Cutting Essential Services (20).',
      detailedExplanation:
        'Landlord cannot forcibly evict or disconnect water/electricity/lift/passage u/s 20. Must hand over original signed agreement (Sec. 12) and issue written/electronic receipts immediately upon payment (Sec. 13).',
      statutory: tnMeta('Secs. 12–20, 23 & Second Schedule TNRRRLT Act, 2017'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Landlord'
    },
    {
      id: 'tnt-e-tenant',
      title: 'E. Rights & Responsibilities of Tenant (Secs. 6, 7, 13–16, 20)',
      level: 'chapter',
      shortExplanation:
        'Rights: Peaceful Occupation, Rent Receipts (13), Deposit Rent with Rent Authority on Refusal (14), Essential Services Restoration (20), Security Deposit Refund (11), Inheritability of Tenancy (6) · Duties: Timely Rent, Day-to-Day Maintenance (15), No Unauthorised Subletting (7) or Structural Changes.',
      detailedExplanation:
        'On death of tenant, tenancy devolves on specified successors living/working with tenant u/s 6. Tenant must surrender vacant possession upon lawful termination or face 2x/4x rent compensation u/s 23.',
      statutory: tnMeta('Secs. 6, 7, 11, 13–16, 20 TNRRRLT Act, 2017'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Tenant'
    },
    {
      id: 'tnt-f-rent-deposit',
      title: 'F. Rent, Revision & Security Deposit Cap (Secs. 8–11, 14, 23)',
      level: 'chapter',
      shortExplanation:
        'Agreed Rent u/s 8 (NO Fair Rent fixation!) · Revision u/s 9 (agreement terms / 3 months prior notice) · Rent Authority Dispute Determination (10) · Security Deposit Capped at Max 3 Months Rent (Sec. 11, as amended 2018) · Refund on Vacating.',
      detailedExplanation:
        'Sec. 11(1) caps security deposit at NOT exceeding 3 times the monthly rent (check exact current TN Gazette status for any later amendment). Landlord must refund deposit on handing over vacant possession after lawful deductions for arrears/damages.',
      statutory: tnMeta('Secs. 8–11, 14, 23 TNRRRLT Act, 2017 (as amended by TN Act 39 of 2018)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Security deposit'
    },
    {
      id: 'tnt-g-eviction',
      title: 'G. Termination & Recovery of Possession Grounds (Secs. 21–29)',
      level: 'chapter',
      shortExplanation:
        '8 Statutory Grounds u/s 21(2): (a) Failure to Execute Written Agreement · (b) 2 Consecutive Months Rent Arrears (NO "wilful" test!) · (c) Unauthorised Subletting · (d) Misuse · (e) Structural Repair/Demolition · (f) Govt Work · (g) Bona Fide Personal Need · (h) Tenant\'s Vacate Notice.',
      detailedExplanation:
        'Major shift from 1960 Act: Sec. 21(2)(b) drops the subjective "wilful default" test — non-payment for 2 consecutive months triggers repossession. Sec. 21(2)(a) is the top Madras HC litigation ground for pre-2019 oral/expired tenancies.',
      statutory: tnMeta('Secs. 21–29 TNRRRLT Act, 2017'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Repossession'
    },
    {
      id: 'tnt-h-hierarchy',
      title: 'H. Three-Tier Hierarchy: Rent Authority → Rent Court → Rent Tribunal & Sec. 40 Bar',
      level: 'chapter',
      shortExplanation:
        'Rent Authority (Deputy Collector, Sec. 30: Registration, Rent Revision, Deposit, Essential Services) → Rent Court (Civil Judge, Sec. 32: Eviction, Compensation, Summary Trial Sec. 36, Execution Sec. 39) → Rent Tribunal (District Judge, Sec. 35: Final Appeal within 30d u/s 38) · Civil Court Bar (Sec. 40).',
      detailedExplanation:
        'Summary procedure u/s 36: Rent Court is NOT bound by CPC technicalities; decides on affidavits & documents (cross-exam only if necessary with leave of court!). Rent Tribunal decision is FINAL (no statutory second appeal; only Art. 227 HC supervisory jurisdiction).',
      statutory: tnMeta('Secs. 30–40 TNRRRLT Act, 2017'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Rent Court'
    },
    {
      id: 'tnt-i-remedies',
      title: 'I. Special Proceedings, Interim Orders, Execution & Compensation',
      level: 'chapter',
      shortExplanation:
        'Rent Deposit (14) · Restoration of Essential Services + Penalty (20) · Summary Eviction Timelines (36(6): 90d for 21(2)(a)-(d)/(g), 30d for 21(2)(e)-(f)) · Execution within 30d via Police Aid / Attachment / Warrant (39) · 2x/4x Overstay Compensation (23).',
      detailedExplanation:
        'Sec. 36(6) prescribes strict disposal targets (90 days / 30 days) and limits adjournments to max 3. Execution u/s 39 empowers Rent Court to deliver possession, attach bank accounts/property, and seek police assistance.',
      statutory: tnMeta('Secs. 14, 20, 23, 36, 39 TNRRRLT Act, 2017'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Execution'
    },
    {
      id: 'tnt-j-historical',
      title: 'J. [HISTORICAL ONLY] TN Buildings (Lease and Rent Control) Act, 1960',
      level: 'chapter',
      shortExplanation:
        'REPEALED u/s 47 TNRRRLT Act 2017 (w.e.f. 22.02.2019)! Applies ONLY to saved proceedings pending before 22.02.2019: Fair Rent (Sec. 4), Rent Controller, Wilful Default (Sec. 10(2)(i)), Own Occupation (10(3)), Demolition (14(1)(b)), Appeal (23) & HC Revision (25).',
      detailedExplanation:
        'HISTORICAL STATUTORY FRAMEWORK: Apply ONLY where Sec. 47(2) savings or historical comparison questions make it relevant. Do NOT apply 1960 Act "fair rent" or "wilful default" to new post-2019 tenancies!',
      statutory: tnMeta(
        'Secs. 4, 10, 14, 23, 25 TN Buildings (Lease & Rent Control) Act, 1960 (REPEALED)',
        'Historical Act (Repealed w.e.f. 22.02.2019 — Saved ONLY u/s 47(2))',
        'Historical provision'
      ),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Fair rent'
    }
  ]
};

export const TN_TENANCY_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'tnt-topic-forums',
    title: 'Topic Map 1: Forum Jurisdiction Matrix (Rent Authority vs Rent Court vs Rent Tribunal vs Civil Court)',
    level: 'chapter',
    shortExplanation: 'Exact statutory forum routing — prevents the #1 Civil Judge jurisdictional error u/s 40!',
    detailedExplanation: 'Not every tenancy dispute begins in Rent Court! Administrative/service disputes go to Rent Authority first; eviction & compensation go to Rent Court; exempt premises go to Civil Court under TPA 1882.',
    statutory: tnMeta('Secs. 3, 4, 10, 14, 20, 21, 30–40 TNRRRLT Act, 2017'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      {
        id: 'tnt-fm-ra',
        title: '1. Rent Authority (Deputy Collector — Sec. 30)',
        level: 'concept',
        shortExplanation: 'Tenancy Registration (Sec. 4) · Revised Rent Determination (10) · Deposit of Rent on Refusal (14) · Restoration of Essential Services (20) · Appeal to Rent Court within 30d.',
        detailedExplanation: 'Executive officer not below rank of Deputy Collector. Handles registration, T.R. Number issuance, rent deposit & urgent restoration of water/electricity.',
        statutory: tnMeta('Secs. 4, 10, 14, 20, 30–31 TNRRRLT Act'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'tnt-fm-rc',
        title: '2. Rent Court (Civil Judge — Sec. 32)',
        level: 'concept',
        shortExplanation: 'Eviction/Repossession (Sec. 21) · Overstay Compensation (23) · Appeals from Rent Authority · Summary Trial (36) · Execution (39) · Appeal to Rent Tribunal within 30d (38).',
        detailedExplanation: 'Presided over by Judicial Officer. Cross-examination is NOT a matter of right — allowed only on justified application (J. Thennarasu v. Anita Nalliah 2022 Mad HC).',
        statutory: tnMeta('Secs. 21, 23, 32, 36, 38, 39 TNRRRLT Act'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'tnt-fm-rt',
        title: '3. Rent Tribunal (District Judge — Sec. 35) & HC Art. 227',
        level: 'concept',
        shortExplanation: 'Final Appellate Authority (30-day appeal window u/s 38) · Dispose within 120 days · NO statutory second appeal (only Art. 227 supervisory revision in Madras HC).',
        detailedExplanation: 'Order of Rent Tribunal is final u/s 38(5). High Court exercises supervisory check strictly under Art. 227 Constitution (not Sec. 25 of repealed 1960 Act!).',
        statutory: tnMeta('Secs. 35, 38 TNRRRLT Act · Art. 227 Constitution'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'tnt-fm-civil',
        title: '4. Regular Civil Court (Sec. 40 Bar vs Sec. 3 Exempt Premises & Title Disputes)',
        level: 'concept',
        shortExplanation: 'Sec. 40 bars Civil Court on covered tenancy matters; Civil Court retains jurisdiction ONLY for Sec. 3 exempt premises (Govt/Trust/Wakf), title suits & pure licences.',
        detailedExplanation: 'If landlord-tenant relationship itself is genuinely disputed on title or premises are exempt u/s 3, ordinary Civil Court under CPC + TPA 1882 exercises jurisdiction.',
        statutory: tnMeta('Secs. 3 & 40 TNRRRLT Act · Sec. 9 CPC · Sec. 106 TPA'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      }
    ]
  },
  {
    id: 'tnt-topic-lifecycle',
    title: 'Topic Map 2: Tenancy Lifecycle & Sec. 21(2)(a)–(h) Eviction Checklist',
    level: 'chapter',
    shortExplanation: 'Agreement → Registration (90d) → Occupation & Receipts → Renewal/Termination → Eviction/Repossession → Deposit Refund / 2x–4x Compensation.',
    detailedExplanation: 'Maps every practical step a Civil Judge sitting as Rent Court examines when adjudicating a landlord-tenant dispute.',
    statutory: tnMeta('Secs. 4–23 TNRRRLT Act, 2017 & Rules, 2019'),
    examImportance: 'High',
    difficulty: 'Moderate',
    children: [
      {
        id: 'tnt-lc-1',
        title: 'Stage 1: Written Agreement & 90-Day Rent Authority Registration (Secs. 4 & 4A)',
        level: 'concept',
        shortExplanation: 'Form I filing → T.R. Number issued → Pre-2019 oral/expired tenancies without fresh agreement trigger Sec. 21(2)(a) repossession!',
        detailedExplanation: 'S. Muruganandam v. J. Joseph (2022 Mad HC) classified all 6 permutations of pre-Act and post-Act unregistered/expired tenancies.',
        statutory: tnMeta('Secs. 4 & 4A TNRRRLT Act'),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      },
      {
        id: 'tnt-lc-2',
        title: 'Stage 2: Rent Payment, 2-Month Arrears Default & Deposit Refund',
        level: 'concept',
        shortExplanation: 'Agreed rent (8) · Written receipt (13) · Max 3-month security deposit (11) · 2 consecutive months unpaid rent = Sec. 21(2)(b) eviction.',
        detailedExplanation: 'No requirement to prove "wilful" default under the 2017 Act — objective 2-month default suffices (subject to Rent Authority deposit defence u/s 14).',
        statutory: tnMeta('Secs. 8, 11, 13, 14, 21(2)(b) TNRRRLT Act'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      }
    ]
  }
];
